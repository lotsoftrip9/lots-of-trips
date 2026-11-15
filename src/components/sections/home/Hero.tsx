import { Reveal } from "@/components/motion/Reveal";
import { heroCopy } from "@/content/hero";
import { HeroSlideshow, type HeroSlide } from "./HeroSlideshow";
import { TripFinder } from "./trip-finder/TripFinder";
import type { FinderDestination } from "./trip-finder/types";

interface HeroProps {
  slides: HeroSlide[];
  destinations: FinderDestination[];
}

export function Hero({ slides, destinations }: HeroProps) {
  return (
    <HeroSlideshow slides={slides}>
      <Reveal onLoad>
        <p className="eyebrow text-champagne [text-shadow:0_1px_12px_rgb(0_0_0/0.5)]">{heroCopy.eyebrow}</p>
      </Reveal>
      <Reveal onLoad delay={0.1}>
        <h1 className="mt-3 max-w-4xl text-display-2xl sm:mt-5 [text-shadow:0_2px_24px_rgb(0_0_0/0.45)]">
          {heroCopy.title} <em className="text-champagne">{heroCopy.emphasis}</em>
        </h1>
      </Reveal>
      <Reveal onLoad delay={0.2}>
        <p className="mt-4 max-w-md text-lead text-white/85 [text-shadow:0_1px_16px_rgb(0_0_0/0.45)] sm:mt-6">
          {heroCopy.intro}
        </p>
      </Reveal>

      <Reveal onLoad delay={0.35} className="mt-8 sm:mt-12 md:mt-14">
        <TripFinder destinations={destinations} />
      </Reveal>
    </HeroSlideshow>
  );
}
