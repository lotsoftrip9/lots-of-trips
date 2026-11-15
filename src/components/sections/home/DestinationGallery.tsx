"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Carousel } from "@/components/ui/Carousel";
import { MonthTabs } from "@/components/ui/MonthTabs";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { destinationGalleryCopy as copy } from "@/content/destinationGallery";
import { CUBIC } from "@/lib/motion/tokens";
import { MONTHS, pluralize } from "@/lib/utils/format";
import type { Destination } from "@/types/destination";
import type { CurrentWeather } from "@/types/weather";

interface DestinationGalleryProps {
  destinations: Destination[];
  weather: Record<string, CurrentWeather | null>;
}

export function DestinationGallery({ destinations, weather }: DestinationGalleryProps) {
  const [month, setMonth] = useState<number | null>(null);
  const matches = month ? destinations.filter((item) => item.bestMonths.includes(month)) : destinations;
  const count = pluralize(matches.length, "destination");

  return (
    <section className="py-section">
      <div className="container-x">
        <SectionIntro
          label={copy.label}
          title={
            <>
              {copy.title(destinations.length)} <em>{copy.emphasis}</em>
            </>
          }
          description={copy.description}
          action={
            <ButtonLink href="/destinations" variant="link">
              {copy.action}
            </ButtonLink>
          }
        />
        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <MonthTabs value={month} onChange={setMonth} allLabel={copy.allMonths} layoutId="gallery-month-pill" />
          <p aria-live="polite" className="shrink-0 text-[15px] text-slate">
            {month ? copy.summaryMonth(count, MONTHS[month - 1]) : copy.summaryAll(count)}
          </p>
        </div>
      </div>
      <motion.div
        key={month ?? "all"}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: CUBIC.outExpo }}
      >
        <Carousel label="Featured destinations" className="mt-10">
          {matches.map((destination) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
              weather={weather[destination.slug]}
              sizes="(min-width: 1024px) 22rem, (min-width: 640px) 40vw, 78vw"
            />
          ))}
        </Carousel>
      </motion.div>
    </section>
  );
}
