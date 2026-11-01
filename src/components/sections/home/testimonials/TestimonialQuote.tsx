"use client";

import { AnimatePresence, motion, type Variants } from "motion/react";
import { Fragment } from "react";
import { CUBIC } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils/cn";
import { truncateAtWord } from "@/lib/utils/format";
import type { Review } from "@/types/review";
import { ReviewMedia } from "./ReviewMedia";
import { ReviewRatingSlide } from "./ReviewRatingSlide";

const QUOTE_MAX_LENGTH = 200;
const SLOT_CLASS = "col-start-1 row-start-1";
const QUOTE_CLASS =
  "text-[1.2rem] leading-[1.45] tracking-[-0.015em] text-pretty sm:text-[1.5rem] lg:text-[1.75rem]";
const MEDIA_CLASS = "mt-6 lg:mt-8";

const slideVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.022 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: "0.3em", filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: CUBIC.outExpo } },
};

const formatQuote = (comment: string) => `“${truncateAtWord(comment, QUOTE_MAX_LENGTH)}”`;

interface TestimonialQuoteProps {
  reviews: Review[];
  activeIndex: number;
  className?: string;
}

export function TestimonialQuote({ reviews, activeIndex, className }: TestimonialQuoteProps) {
  const active = reviews[activeIndex];

  return (
    <div className={cn("grid", className)}>
      {reviews.map((review) => (
        <div key={review.id} aria-hidden className={cn(SLOT_CLASS, "invisible")}>
          {review.comment ? (
            <p className={QUOTE_CLASS}>{formatQuote(review.comment)}</p>
          ) : (
            <ReviewRatingSlide rating={review.rating} />
          )}
          <ReviewMedia name={review.name} media={review.media} className={MEDIA_CLASS} />
        </div>
      ))}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          variants={slideVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={SLOT_CLASS}
        >
          {active.comment ? (
            <blockquote className={QUOTE_CLASS}>
              {formatQuote(active.comment)
                .split(" ")
                .map((word, index) => (
                  <Fragment key={index}>
                    <motion.span variants={wordVariants} className="inline-block">
                      {word}
                    </motion.span>{" "}
                  </Fragment>
                ))}
            </blockquote>
          ) : (
            <motion.div variants={wordVariants}>
              <ReviewRatingSlide rating={active.rating} />
            </motion.div>
          )}
          <motion.div variants={wordVariants}>
            <ReviewMedia name={active.name} media={active.media} className={MEDIA_CLASS} />
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
