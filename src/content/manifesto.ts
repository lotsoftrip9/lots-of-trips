export interface ManifestoStat {
  value: string;
  label: string;
}

export const manifestoCopy = {
  label: "Who we are",
  statement: "A small team from Dehradun who believe the Himalaya should be travelled slowly —",
  aside: "on foot where possible, with locals always, and never in a hurry.",
  ratingLabel: (reviews: string) => `Google rating from ${reviews}`,
  fallbackStat: { value: "1,200+", label: "Happy travellers" } satisfies ManifestoStat,
  stats: [
    { value: "13", label: "Destinations we know by heart" },
    { value: "24×7", label: "On-trip support" },
    { value: "Local", label: "Trip leads from Dehradun" },
  ] satisfies ManifestoStat[],
};
