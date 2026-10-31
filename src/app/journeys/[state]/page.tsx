import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DestinationGrid } from "@/components/sections/destinations/DestinationGrid";
import { FaqSection } from "@/components/sections/shared/FaqSection";
import { PlanCta } from "@/components/sections/shared/PlanCta";
import { TourGrid } from "@/components/sections/shared/TourGrid";
import { StateHero } from "@/components/sections/state/StateHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { getDestinationsByState, getState, getStateHeroImage, getStates } from "@/lib/data/destinations";
import { getTours } from "@/lib/data/tours";
import { truncateAtWord } from "@/lib/utils/format";
import { buildBreadcrumbSchema, buildFaqSchema, buildItemListSchema } from "@/lib/utils/schema";
import { getSiteUrl } from "@/lib/utils/siteUrl";

export function generateStaticParams() {
  return getStates().map((state) => ({ state: state.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journeys/[state]">): Promise<Metadata> {
  const { state: slug } = await params;
  const state = getState(slug);
  if (!state) return {};

  const heroImage = getStateHeroImage(state.slug);
  const title = `${state.name} Tour Packages — Places to Visit & Itineraries`;
  const placeNames = getDestinationsByState(state.slug).map((item) => item.name);
  const description = truncateAtWord(
    `${state.name} tour packages from Delhi for families and couples — ${placeNames.join(", ")}. Places to visit, best time and custom itineraries.`,
    160,
  );

  return {
    title,
    description,
    keywords: [
      `${state.name} tour packages`,
      `${state.name} tour packages from Delhi`,
      `${state.name} tour package for family`,
      `${state.name} tour package for couple`,
      `${state.name} tour package 7 days`,
      `${state.name} tourism`,
      `places to visit in ${state.name}`,
      `best time to visit ${state.name}`,
      `${state.name} road trip itinerary`,
      `${state.name} holiday packages`,
    ],
    alternates: { canonical: `/journeys/${state.slug}` },
    openGraph: {
      type: "website",
      title: `${state.name} — ${state.epithet}`,
      description,
      url: `/journeys/${state.slug}`,
      images: [
        {
          url: heroImage.src,
          width: 1200,
          height: 800,
          alt: `${state.name} - ${state.epithet}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${state.name} — ${state.epithet}`,
      description,
      images: [heroImage.src],
    },
  };
}

export default async function StatePage({ params }: PageProps<"/journeys/[state]">) {
  const { state: slug } = await params;
  const state = getState(slug);
  if (!state) notFound();

  const destinations = getDestinationsByState(state.slug);
  const slugs = new Set(destinations.map((item) => item.slug));
  const tours = getTours().filter((tour) => tour.destinations.some((item) => slugs.has(item)));
  const heroImage = getStateHeroImage(state.slug);
  const siteUrl = getSiteUrl();

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "TouristDestination",
      name: state.name,
      description: state.description,
      url: `${siteUrl}/journeys/${state.slug}`,
      image: `${siteUrl}${heroImage.src}`,
      containedInPlace: {
        "@type": "Country",
        name: "India",
      },
    },
    buildBreadcrumbSchema(siteUrl, [{ name: state.name, path: `/journeys/${state.slug}` }]),
    buildItemListSchema(
      siteUrl,
      `Places to visit in ${state.name}`,
      destinations.map((item) => ({ name: item.name, path: `/destinations/${item.slug}` })),
    ),
    buildFaqSchema(state.faqs),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <StateHero state={state} image={heroImage} />
      <section className="container-x py-section">
        <h2 className="text-display-md">Places to visit in {state.name}</h2>
        <div className="mt-8">
          <DestinationGrid destinations={destinations} />
        </div>
      </section>
      {tours.length > 0 && (
        <section className="container-x pb-section">
          <h2 className="text-display-md">{state.name} tour packages</h2>
          <div className="mt-8">
            <TourGrid tours={tours} />
          </div>
        </section>
      )}
      <FaqSection title={`Planning a trip to ${state.name}`} faqs={state.faqs} subject={`a trip to ${state.name}`} />
      <PlanCta image={destinations[1]?.images[0] ?? destinations[0].images[0]} subject={`a trip to ${state.name}`} />
    </>
  );
}
