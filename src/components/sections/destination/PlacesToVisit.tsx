import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { padIndex } from "@/lib/utils/format";
import type { PlaceToVisit } from "@/types/guide";

interface PlacesToVisitProps {
  name: string;
  places: PlaceToVisit[];
}

export function PlacesToVisit({ name, places }: PlacesToVisitProps) {
  if (!places.length) return null;

  return (
    <section className="container-x pb-section">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-saffron">Sightseeing</p>
        <h2 className="mt-3 text-display-md">Places to visit in {name}</h2>
      </Reveal>
      <Reveal stagger className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {places.map((place, index) => (
          <RevealItem key={place.name} className="flex gap-5 border-t border-line py-6">
            <span className="pt-0.5 text-[13px] font-semibold text-accent tabular-nums">{padIndex(index)}</span>
            <div>
              <h3 className="text-[17px] leading-snug font-semibold">{place.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">{place.description}</p>
            </div>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
