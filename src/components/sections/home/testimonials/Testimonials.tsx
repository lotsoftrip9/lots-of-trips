"use client";

import { motion, useInView, type PanInfo } from "motion/react";
import { useId, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { reviewsCopy } from "@/content/googleReview";
import { cn } from "@/lib/utils/cn";
import { truncateAtWord } from "@/lib/utils/format";
import type { ReviewSummary } from "@/types/review";
import { ReviewSummaryCard } from "./ReviewSummaryCard";
import { TestimonialAttribution } from "./TestimonialAttribution";
import { TestimonialQuote } from "./TestimonialQuote";
import { TestimonialTabs } from "./TestimonialTabs";
import styles from "./Testimonials.module.css";

const SWIPE_THRESHOLD = 48;
const QUOTE_MAX_LENGTH = 220;

export function Testimonials({ summary }: { summary: ReviewSummary }) {
  const { reviews } = summary;
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const panelId = useId();
  const hasTabs = reviews.length > 1;

  const step = (direction: 1 | -1) =>
    setActiveIndex((index) => (index + direction + reviews.length) % reviews.length);

  const handleSwipe = (event: PointerEvent, { offset }: PanInfo) => {
    if (!hasTabs || event.pointerType !== "touch") return;
    if (Math.abs(offset.x) < SWIPE_THRESHOLD || Math.abs(offset.x) < Math.abs(offset.y)) return;
    step(offset.x < 0 ? 1 : -1);
  };

  return (
    <section
      ref={sectionRef}
      data-paused={!inView || undefined}
      className={cn("container-x pb-section", styles.root)}
    >
      <SectionIntro
        label={reviewsCopy.label}
        title={
          <>
            {reviewsCopy.title} <em>{reviewsCopy.emphasis}</em>
          </>
        }
      />

      <Reveal className={cn("mt-10 lg:mt-16", styles.stage)}>
        <motion.div
          onPanEnd={handleSwipe}
          className="grid touch-pan-y gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-16"
        >
          <ReviewSummaryCard summary={summary} className="lg:order-last lg:col-span-5" />
          <div id={panelId} role={hasTabs ? "tabpanel" : undefined} className="lg:col-span-7">
            <TestimonialQuote
              quotes={reviews.map((review) => truncateAtWord(review.comment, QUOTE_MAX_LENGTH))}
              activeIndex={activeIndex}
            />
            <TestimonialAttribution review={reviews[activeIndex]} />
          </div>
        </motion.div>
      </Reveal>

      {hasTabs && (
        <TestimonialTabs
          items={reviews}
          activeIndex={activeIndex}
          panelId={panelId}
          onSelect={setActiveIndex}
          onComplete={() => step(1)}
          className="mt-10 lg:mt-16"
        />
      )}
    </section>
  );
}
