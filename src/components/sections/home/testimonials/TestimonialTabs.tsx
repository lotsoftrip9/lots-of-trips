import { ReviewerAvatar } from "@/components/ui/ReviewerAvatar";
import { reviewsCopy } from "@/content/googleReview";
import { cn } from "@/lib/utils/cn";
import { formatMonthYear } from "@/lib/utils/format";
import type { Review } from "@/types/review";
import styles from "./Testimonials.module.css";

interface TestimonialTabsProps {
  items: Review[];
  activeIndex: number;
  panelId: string;
  onSelect: (index: number) => void;
  onComplete: () => void;
  className?: string;
}

export function TestimonialTabs({ items, activeIndex, panelId, onSelect, onComplete, className }: TestimonialTabsProps) {
  return (
    <div
      role="tablist"
      aria-label={reviewsCopy.label}
      className={cn(
        "grid scrollbar-none auto-cols-[7.5rem] grid-flow-col gap-3 overflow-x-auto sm:auto-cols-[10rem] sm:gap-6",
        className,
      )}
    >
      {items.map((item, index) => {
        const active = index === activeIndex;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={panelId}
            onClick={() => onSelect(index)}
            className="group min-w-0 py-2 text-left"
          >
            <span className="relative block h-0.5 overflow-hidden rounded-full bg-line">
              <span
                data-active={active || undefined}
                onAnimationEnd={active ? onComplete : undefined}
                className={cn("absolute inset-0 rounded-full bg-ink", styles.progress)}
              />
            </span>
            <span className="mt-3 flex min-w-0 items-center gap-2 sm:mt-4">
              <ReviewerAvatar name={item.name} src={item.photoUrl} size="sm" className="hidden sm:grid" />
              <span
                className={cn(
                  "truncate text-[13px] font-medium transition-colors duration-300 sm:text-[14px]",
                  active ? "text-ink" : "text-slate group-hover:text-ink",
                )}
              >
                {item.name}
              </span>
            </span>
            <span className="mt-0.5 hidden truncate text-[13px] text-slate sm:block">
              {formatMonthYear(item.createdAt)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
