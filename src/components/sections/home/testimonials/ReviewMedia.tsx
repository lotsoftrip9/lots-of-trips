import Image from "next/image";
import { reviewsCopy } from "@/content/googleReview";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils/cn";

const MAX_VISIBLE = 4;

interface ReviewMediaProps {
  name: string;
  media: string[];
  className?: string;
}

export function ReviewMedia({ name, media, className }: ReviewMediaProps) {
  if (!media.length) return null;

  const visible = media.slice(0, MAX_VISIBLE);
  const hiddenCount = media.length - visible.length;

  return (
    <a
      href={siteConfig.reviews.listUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={reviewsCopy.mediaLabel(name)}
      className={cn("group flex gap-2 sm:gap-2.5", className)}
    >
      {visible.map((src, index) => (
        <span
          key={src}
          className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-paper ring-1 ring-line sm:size-16"
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="64px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {hiddenCount > 0 && index === visible.length - 1 && (
            <span className="absolute inset-0 grid place-items-center bg-black/50 text-[14px] font-medium text-white">
              +{hiddenCount}
            </span>
          )}
        </span>
      ))}
    </a>
  );
}
