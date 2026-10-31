import { ArrowUpRight, Star } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { googleReviewCopy } from "@/content/googleReview";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils/cn";
import styles from "./GoogleReview.module.css";

const STAR_COUNT = 5;

export function ReviewCard({ className }: { className?: string }) {
  const { cardTitle, cardMeta, cta, steps } = googleReviewCopy;

  return (
    <a
      href={siteConfig.reviews.googleUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${cta} for ${siteConfig.name}`}
      className={cn(
        "group block rounded-xl bg-white/4 p-6 ring-1 ring-white/10 transition-colors duration-300 ring-inset hover:bg-white/7 sm:p-8",
        styles.card,
        className,
      )}
    >
      <div className="flex items-center gap-3.5">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white">
          <FcGoogle className="size-6" aria-hidden />
        </span>
        <span className="min-w-0">
          <span className="block text-[15px] font-medium">{cardTitle}</span>
          <span className="block truncate text-[13px] text-white/50">{cardMeta}</span>
        </span>
        <ArrowUpRight
          aria-hidden
          className="ml-auto size-5 shrink-0 text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
        />
      </div>

      <Reveal stagger delay={0.2} className={cn("mt-8 flex gap-2 sm:gap-3", styles.stars)}>
        {Array.from({ length: STAR_COUNT }, (_, index) => (
          <RevealItem key={index}>
            <Star
              aria-hidden
              strokeWidth={1.25}
              className={cn("size-9 fill-current text-accent-light sm:size-11", styles.star)}
            />
          </RevealItem>
        ))}
      </Reveal>

      <ol className="mt-8 space-y-3 border-t border-white/10 pt-6">
        {steps.map((step, index) => (
          <li key={step} className="flex items-center gap-3 text-[14px] text-white/70">
            <span className="grid size-6 shrink-0 place-items-center rounded-full text-[12px] text-white/80 tabular-nums ring-1 ring-white/20">
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </a>
  );
}
