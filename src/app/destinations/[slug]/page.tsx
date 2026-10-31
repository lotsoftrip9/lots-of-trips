import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AskTripzy } from "@/components/ai/AskTripzy";
import { DestinationHero } from "@/components/sections/destination/DestinationHero";
import { DestinationLocation } from "@/components/sections/destination/DestinationLocation";
import { DestinationOverview } from "@/components/sections/destination/DestinationOverview";
import { GettingThere } from "@/components/sections/destination/GettingThere";
import { LiveWeather } from "@/components/sections/destination/LiveWeather";
import { NextDestination } from "@/components/sections/destination/NextDestination";
import { PhotoGrid } from "@/components/sections/destination/PhotoGrid";
import { PlacesToVisit } from "@/components/sections/destination/PlacesToVisit";
import { SeasonBar } from "@/components/sections/destination/SeasonBar";
import { FaqSection } from "@/components/sections/shared/FaqSection";
import { PlanCta } from "@/components/sections/shared/PlanCta";
import { TourGrid } from "@/components/sections/shared/TourGrid";
import { JsonLd } from "@/components/ui/JsonLd";
import { destinationQuestions } from "@/content/tripzy";
import { getAdjacentDestination, getDestination, getDestinations } from "@/lib/data/destinations";
import { getDestinationFaqs, getDestinationGuide, getGettingThere } from "@/lib/data/guides";
import { getToursForDestination } from "@/lib/data/tours";
import { stateLabel, tripTypeLabel, truncateAtWord } from "@/lib/utils/format";
import { destinationMapHref } from "@/lib/utils/maps";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/utils/schema";
import { getSiteUrl } from "@/lib/utils/siteUrl";

export function generateStaticParams() {
  return getDestinations().map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) return {};

  const coverImage = destination.images[0]?.src;
  const stateName = stateLabel(destination.state);
  const guide = getDestinationGuide(destination.slug);
  const title = guide?.seoTitle ?? `${destination.name} Tour Package — Places to Visit & Best Time`;
  const description =
    guide?.seoDescription ??
    `${truncateAtWord(destination.description, 110)} Places to visit, best time and live weather in ${destination.name}, ${stateName}.`;

  return {
    title: guide ? { absolute: title } : title,
    description,
    keywords: [
      `${destination.name} tour package`,
      `${destination.name} tour package from Delhi`,
      `${destination.name} trip`,
      `${destination.name} trip plan`,
      `${destination.name} tour package for couple`,
      `${destination.name} tour package for family`,
      `places to visit in ${destination.name}`,
      `best time to visit ${destination.name}`,
      `how to reach ${destination.name}`,
      `${destination.name} weather`,
      ...(guide?.placesToVisit.map((place) => place.name) ?? destination.highlights),
    ],
    alternates: { canonical: `/destinations/${destination.slug}` },
    openGraph: {
      type: "website",
      title,
      description,
      url: `/destinations/${destination.slug}`,
      images: coverImage
        ? [
            {
              url: coverImage,
              width: 1200,
              height: 800,
              alt: `${destination.name} in ${stateName}`,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: coverImage ? [coverImage] : undefined,
    },
  };
}

export default async function DestinationPage({ params }: PageProps<"/destinations/[slug]">) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) notFound();

  const tours = getToursForDestination(destination.slug);
  const faqs = getDestinationFaqs(destination);
  const guide = getDestinationGuide(destination.slug);
  const places = guide?.placesToVisit ?? [];
  const siteUrl = getSiteUrl();

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "TouristDestination",
      name: destination.name,
      description: destination.description,
      url: `${siteUrl}/destinations/${destination.slug}`,
      image: destination.images.map((img) => `${siteUrl}${img.src}`),
      geo: {
        "@type": "GeoCoordinates",
        latitude: destination.coordinates.lat,
        longitude: destination.coordinates.lng,
      },
      touristType: destination.types.map(tripTypeLabel),
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: stateLabel(destination.state),
      },
      includesAttraction: places.map((place) => ({
        "@type": "TouristAttraction",
        name: place.name,
        description: place.description,
      })),
      hasMap: `${siteUrl}${destinationMapHref(destination.slug)}`,
    },
    buildBreadcrumbSchema(siteUrl, [
      { name: "Destinations", path: "/destinations" },
      { name: destination.name, path: `/destinations/${destination.slug}` },
    ]),
    buildFaqSchema(faqs),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <DestinationHero destination={destination} />
      <DestinationOverview destination={destination} idealDays={guide?.idealDays} />
      <PlacesToVisit name={destination.name} places={places} />
      <div className="container-x pb-section">
        <AskTripzy questions={destinationQuestions(destination.name)} />
      </div>
      <LiveWeather destination={destination} />
      <DestinationLocation destination={destination} />
      <GettingThere name={destination.name} legs={getGettingThere(destination.slug)} />
      <PhotoGrid images={destination.images.slice(1)} title={`${destination.name} in pictures`} />
      <SeasonBar months={destination.bestMonths} name={destination.name} />
      {tours.length > 0 && (
        <section className="container-x pb-section">
          <h2 className="text-display-md">Journeys that include {destination.name}</h2>
          <div className="mt-8">
            <TourGrid tours={tours} />
          </div>
        </section>
      )}
      <FaqSection title={`Planning a trip to ${destination.name}`} faqs={faqs} subject={destination.name} />
      <NextDestination destination={getAdjacentDestination(destination.slug)} />
      <PlanCta image={destination.images[1] ?? destination.images[0]} subject={destination.name} />
    </>
  );
}
