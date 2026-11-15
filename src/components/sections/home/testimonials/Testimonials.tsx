"use client";

import { motion, useInView, type PanInfo } from "motion/react";
import { useId, useRef, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { googleReviewCopy, reviewsCopy } from "@/content/googleReview";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils/cn";
import type { ReviewSummary } from "@/types/review";
import { ReviewSummaryCard } from "./ReviewSummaryCard";
import { TestimonialAttribution } from "./TestimonialAttribution";
import { TestimonialQuote } from "./TestimonialQuote";
import { TestimonialTabs } from "./TestimonialTabs";
import styles from "./Testimonials.module.css";

const SWIPE_THRESHOLD = 48;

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
        action={
          <ButtonLink
            href={siteConfig.reviews.googleUrl}
            external
            variant="outline"
            icon={<FcGoogle className="size-4" />}
          >
            {googleReviewCopy.cta}
          </ButtonLink>
        }
      />

      <Reveal className={cn("mt-10 lg:mt-14", styles.stage)}>
        <motion.div
          onPanEnd={handleSwipe}
          className="grid touch-pan-y gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16"
        >
          <ReviewSummaryCard summary={summary} className="lg:order-last lg:col-span-5" />
          <div className="flex flex-col lg:col-span-7">
            <div id={panelId} role={hasTabs ? "tabpanel" : undefined}>
              <TestimonialAttribution review={reviews[activeIndex]} />
              <TestimonialQuote reviews={reviews} activeIndex={activeIndex} className="mt-6 lg:mt-8" />
            </div>
            {hasTabs && (
              <TestimonialTabs
                items={reviews}
                activeIndex={activeIndex}
                panelId={panelId}
                onSelect={setActiveIndex}
                onComplete={() => step(1)}
                className="mt-10 lg:mt-auto lg:pt-12"
              />
            )}
          </div>
        </motion.div>
      </Reveal>
    </section>
  );
}
