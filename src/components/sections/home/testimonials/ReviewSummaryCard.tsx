import { FcGoogle } from "react-icons/fc";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { StarRating } from "@/components/ui/StarRating";
import { reviewsCopy } from "@/content/googleReview";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils/cn";
import { pluralize } from "@/lib/utils/format";
import type { ReviewSummary } from "@/types/review";

interface ReviewSummaryCardProps {
  summary: ReviewSummary;
  className?: string;
}

export function ReviewSummaryCard({ summary, className }: ReviewSummaryCardProps) {
  const { averageRating, totalCount } = summary;

  return (
    <div className={cn("flex flex-col rounded-xl bg-paper p-6 sm:p-8", className)}>
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white ring-1 ring-line">
          <FcGoogle className="size-5" aria-hidden />
        </span>
        <span className="text-[14px] font-medium">{reviewsCopy.summaryLabel}</span>
      </div>

      <div className="mt-6 flex items-end gap-5 lg:mt-auto lg:block lg:pt-10">
        <p className="text-[3.5rem] leading-none font-medium tracking-[-0.04em] tabular-nums lg:text-[4.5rem]">
          {averageRating.toFixed(1)}
        </p>
        <div className="pb-1 lg:mt-4 lg:pb-0">
          <StarRating rating={averageRating} starClassName="size-4" />
          <p className="mt-2 text-[14px] text-slate">{reviewsCopy.basedOn(pluralize(totalCount, "review"))}</p>
        </div>
      </div>

      <ButtonLink
        href={siteConfig.reviews.listUrl}
        external
        variant="outline"
        className="mt-6 self-start lg:mt-8"
      >
        {reviewsCopy.readAll}
      </ButtonLink>
    </div>
  );
}
