import manifest from "@/content/generated/images.json";
import type { ImageAsset } from "@/types/image";
import type { ImageRef } from "@/types/tour";

type ManifestEntry = Omit<ImageAsset, "alt">;

const imageManifest = manifest as Record<string, ManifestEntry[]>;

const cleanCreditTitle = (title: string) =>
  title
    .replace(/\s+photo by .*$/i, "")
    .replace(/\s+on explore$/i, "")
    .replace(/^\d+\s+/, "")
    .replace(/\s*\(\d+\)$/, "")
    .replace(/\s+\d+$/, "")
    .replace(/(\w)-(?=\w)/g, "$1 ")
    .replace(/\s*,\s*/g, ", ")
    .replace(/[,\s]+$/, "");

function buildAlt(title: string, placeName: string) {
  const description = cleanCreditTitle(title);
  if (description.toLowerCase().includes(placeName.toLowerCase())) return description;
  return `${placeName} — ${description}`;
}

const toAsset = (entry: ManifestEntry, placeName: string): ImageAsset => ({
  ...entry,
  alt: buildAlt(entry.credit.title, placeName),
});

export function getImagesFor(destinationSlug: string, placeName: string): ImageAsset[] {
  return (imageManifest[destinationSlug] ?? []).map((entry) => toAsset(entry, placeName));
}

export function resolveImage(ref: ImageRef, placeName = ""): ImageAsset {
  const entries = imageManifest[ref.destination];
  if (!entries?.length) {
    throw new Error(`No images found for destination "${ref.destination}"`);
  }
  const entry = entries[ref.index] ?? entries[0];
  return toAsset(entry, placeName || ref.destination);
}

export function getAllCredits() {
  return Object.entries(imageManifest).flatMap(([destination, entries]) =>
    entries.map((entry) => ({ destination, src: entry.src, ...entry.credit })),
  );
}
