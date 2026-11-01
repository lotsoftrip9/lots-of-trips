import { StarRating } from "@/components/ui/StarRating";
import { reviewsCopy } from "@/content/googleReview";

export function ReviewRatingSlide({ rating }: { rating: number }) {
  return (
    <div>
      <StarRating rating={rating} className="gap-1.5 sm:gap-2" starClassName="size-9 sm:size-11 lg:size-12" />
      <p className="mt-4 text-[15px] text-slate sm:text-[16px]">{reviewsCopy.ratingOnly(rating)}</p>
    </div>
  );
}
