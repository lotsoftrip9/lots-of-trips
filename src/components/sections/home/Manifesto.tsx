import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { manifestoCopy, type ManifestoStat } from "@/content/manifesto";
import { pluralize } from "@/lib/utils/format";
import type { ReviewSummary } from "@/types/review";

type ManifestoRating = Pick<ReviewSummary, "averageRating" | "totalCount">;

const toRatingStat = ({ averageRating, totalCount }: ManifestoRating): ManifestoStat => ({
  value: `${averageRating.toFixed(1)}★`,
  label: manifestoCopy.ratingLabel(pluralize(totalCount, "review")),
});

export function Manifesto({ rating }: { rating?: ManifestoRating | null }) {
  const stats = [rating ? toRatingStat(rating) : manifestoCopy.fallbackStat, ...manifestoCopy.stats];

  return (
    <section className="container-x py-section text-center">
      <Reveal>
        <p className="eyebrow text-saffron">{manifestoCopy.label}</p>
        <p className="mx-auto mt-6 max-w-4xl font-serif-display text-display-md text-balance">
          {manifestoCopy.statement} <span className="text-slate">{manifestoCopy.aside}</span>
        </p>
      </Reveal>

      <Reveal stagger className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-xl bg-line md:mt-20 md:grid-cols-4">
        {stats.map((stat) => (
          <RevealItem key={stat.label} className="bg-paper px-6 py-8">
            <p className="font-serif-display text-display-md tabular-nums">{stat.value}</p>
            <p className="mt-2 text-[14px] text-slate">{stat.label}</p>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
