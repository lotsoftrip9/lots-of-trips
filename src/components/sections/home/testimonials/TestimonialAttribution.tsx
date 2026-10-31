"use client";

import { AnimatePresence, motion } from "motion/react";
import { ReviewerAvatar } from "@/components/ui/ReviewerAvatar";
import { StarRating } from "@/components/ui/StarRating";
import { reviewsCopy } from "@/content/googleReview";
import { CUBIC } from "@/lib/motion/tokens";
import { formatMonthYear } from "@/lib/utils/format";
import type { Review } from "@/types/review";

export function TestimonialAttribution({ review }: { review: Review }) {
  const { id, name, photoUrl, rating, createdAt } = review;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 0.45, duration: 0.7, ease: CUBIC.outExpo } }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        className="mt-10 flex items-center gap-3.5 lg:mt-12"
      >
        <ReviewerAvatar name={name} src={photoUrl} />
        <span>
          <span className="block text-[15px] font-medium">{name}</span>
          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-slate">
            <StarRating rating={rating} />
            {reviewsCopy.source} · {formatMonthYear(createdAt)}
          </span>
        </span>
      </motion.div>
    </AnimatePresence>
  );
}
