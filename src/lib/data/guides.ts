import { destinationGuides } from "@/content/destinationGuides";
import { buildDestinationFaqs, tourFaqs } from "@/content/faqs";
import { gettingThere } from "@/content/gettingThere";
import { policies } from "@/content/policies";
import type { Destination } from "@/types/destination";
import type { DestinationGuide } from "@/types/guide";

export const getGettingThere = (slug: string) => gettingThere[slug] ?? [];

export const getDestinationGuide = (slug: string): DestinationGuide | undefined => destinationGuides[slug];

export const getDestinationFaqs = (destination: Destination) =>
  buildDestinationFaqs(destination, getGettingThere(destination.slug), getDestinationGuide(destination.slug));

export const getTourFaqs = () => tourFaqs;

export const getPolicies = () => policies;

export const getPolicy = (slug: string) => policies.find((policy) => policy.slug === slug);
