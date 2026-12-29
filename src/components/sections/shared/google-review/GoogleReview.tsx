import { FcGoogle } from "react-icons/fc";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { googleReviewCopy } from "@/content/googleReview";
import { siteConfig } from "@/content/site";
import { ReviewCard } from "./ReviewCard";
import { ReviewQrCode } from "./ReviewQrCode";

export function GoogleReview() {
  const { label, title, emphasis, description, cta, note } = googleReviewCopy;

  return (
    <section className="container-x pb-section">
      <Reveal className="relative overflow-hidden rounded-xl bg-night text-white dark:ring-1 dark:ring-white/10">
        <div className="pointer-events-none absolute -top-40 -right-32 size-112 rounded-full bg-accent-light/10 blur-[140px]" />
        <div className="relative grid gap-10 p-8 md:p-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent-light">{label}</p>
            <h2 className="mt-3 text-display-lg">
              {title} <em className="text-accent-light">{emphasis}</em>
            </h2>
            <p className="mt-5 max-w-xl text-lead text-white/60">{description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <ButtonLink
                href={siteConfig.reviews.googleUrl}
                external
                variant="light"
                icon={<FcGoogle className="size-4" />}
              >
                {cta}
              </ButtonLink>
              <p className="text-[13px] text-white/45">{note}</p>
            </div>
            <ReviewQrCode className="mt-8 hidden border-t border-white/10 pt-8 md:flex" />
          </div>
          <ReviewCard className="lg:col-span-5" />
        </div>
      </Reveal>
    </section>
  );
}
