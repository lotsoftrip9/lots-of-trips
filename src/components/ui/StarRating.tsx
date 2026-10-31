import { Star } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const STAR_COUNT = 5;

interface StarRatingProps {
  rating: number;
  className?: string;
  starClassName?: string;
}

export function StarRating({ rating, className, starClassName }: StarRatingProps) {
  const filled = Math.round(rating);

  return (
    <span role="img" aria-label={`Rated ${rating} out of ${STAR_COUNT}`} className={cn("flex gap-0.5", className)}>
      {Array.from({ length: STAR_COUNT }, (_, index) => (
        <Star
          key={index}
          aria-hidden
          strokeWidth={1.5}
          className={cn("size-3.5", index < filled ? "fill-current text-accent" : "text-line", starClassName)}
        />
      ))}
    </span>
  );
}
