import { readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SCRIPT_DIR = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, "$1");
const PROJECT_ROOT = path.resolve(SCRIPT_DIR, "..", "..");
const PUBLIC_DIR = path.join(PROJECT_ROOT, "public");
const MANIFEST_PATH = path.join(PROJECT_ROOT, "src", "content", "generated", "images.json");

export const MAX_WIDTH = 2400;
export const WEBP_QUALITY = 68;
const JPEG_QUALITY = 75;
const PNG_QUALITY = 80;

const encoders = {
  ".webp": (image) => image.webp({ quality: WEBP_QUALITY, effort: 6, smartSubsample: true }),
  ".jpg": (image) => image.jpeg({ quality: JPEG_QUALITY, mozjpeg: true }),
  ".jpeg": (image) => image.jpeg({ quality: JPEG_QUALITY, mozjpeg: true }),
  ".png": (image) => image.png({ palette: true, quality: PNG_QUALITY, compressionLevel: 9, effort: 10 }),
};

async function listImages(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return listImages(full);
      return encoders[path.extname(entry.name).toLowerCase()] ? [full] : [];
    }),
  );
  return nested.flat();
}

async function compress(file) {
  const before = (await stat(file)).size;
  const input = await readFile(file);
  const encode = encoders[path.extname(file).toLowerCase()];
  const { data, info } = await encode(sharp(input).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true }))
    .toBuffer({ resolveWithObject: true });

  if (data.length >= before) return { file, before, after: before, width: null, height: null };
  await writeFile(file, data);
  return { file, before, after: data.length, width: info.width, height: info.height };
}

async function syncManifest(results) {
  const manifest = JSON.parse(await readFile(MANIFEST_PATH, "utf8"));
  const bySrc = new Map(
    results.filter((result) => result.width).map((result) => [`/${path.relative(PUBLIC_DIR, result.file).split(path.sep).join("/")}`, result]),
  );

  for (const images of Object.values(manifest)) {
    for (const image of images) {
      const result = bySrc.get(image.src);
      if (!result) continue;
      image.width = result.width;
      image.height = result.height;
    }
  }

  await writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
}

const files = await listImages(PUBLIC_DIR);
const results = [];
for (const file of files) results.push(await compress(file));
await syncManifest(results);

const kb = (bytes) => `${Math.round(bytes / 1024)}KB`;
const totalBefore = results.reduce((sum, result) => sum + result.before, 0);
const totalAfter = results.reduce((sum, result) => sum + result.after, 0);
for (const result of results) {
  if (result.after < result.before) console.log(`${path.relative(PUBLIC_DIR, result.file)}  ${kb(result.before)} → ${kb(result.after)}`);
}
console.log(`\n${files.length} images: ${kb(totalBefore)} → ${kb(totalAfter)}`);
