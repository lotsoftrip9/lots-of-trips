import { Quote } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ReviewerAvatar } from "@/components/ui/ReviewerAvatar";
import { StarRating } from "@/components/ui/StarRating";
import { reviewsCopy } from "@/content/googleReview";
import { formatMonthYear } from "@/lib/utils/format";
import type { Review } from "@/types/review";

export function TourReview({ review }: { review: Review }) {
  return (
    <section className="container-x pb-section">
      <Reveal>
        <figure className="mx-auto max-w-3xl text-center">
          <Quote className="mx-auto size-7 text-accent" aria-hidden />
          <blockquote className="mt-5 text-[clamp(1.25rem,2.4vw,1.75rem)] leading-snug font-medium tracking-tight text-ink">
            {review.comment}
          </blockquote>
          <figcaption className="mt-8 flex flex-col items-center gap-3 text-[14px] text-slate">
            <ReviewerAvatar name={review.name} src={review.photoUrl} size="lg" />
            <span className="font-semibold text-ink">{review.name}</span>
            <span className="flex items-center gap-2 text-[13px]">
              <StarRating rating={review.rating} />
              {reviewsCopy.source} · {formatMonthYear(review.createdAt)}
            </span>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
