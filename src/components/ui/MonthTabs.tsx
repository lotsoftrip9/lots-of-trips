"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import { useCenterActiveChild } from "@/hooks/useCenterActiveChild";
import { CUBIC } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils/cn";
import { MONTHS, monthShort } from "@/lib/utils/format";

interface MonthTabsProps {
  value: number | null;
  onChange: (month: number | null) => void;
  allLabel: string;
  layoutId: string;
  className?: string;
}

export function MonthTabs({ value, onChange, allLabel, layoutId, className }: MonthTabsProps) {
  const listRef = useRef<HTMLDivElement>(null);
  useCenterActiveChild(listRef, value ?? 0);

  const options = [
    { value: null, short: allLabel, name: allLabel },
    ...MONTHS.map((name, index) => ({ value: index + 1, short: monthShort(index + 1), name })),
  ];

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Months"
      className={cn(
        "flex max-w-full gap-1 overflow-x-auto rounded-full bg-surface p-1 ring-1 ring-line ring-inset scrollbar-none",
        className,
      )}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.name}
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={option.name}
            onClick={() => onChange(option.value)}
            className={cn(
              "relative shrink-0 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 md:px-4",
              active ? "text-snow" : "text-slate hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: 0.45, ease: CUBIC.outExpo }}
                className="absolute inset-0 rounded-full bg-ink"
              />
            )}
            <span className="relative">{option.short}</span>
          </button>
        );
      })}
    </div>
  );
}
