export const googleReviewCopy = {
  label: "Travelled with us?",
  title: "Add your story",
  emphasis: "to theirs.",
  description:
    "A few honest lines on Google help the next family, couple or solo traveller pick the right trip — and tell us what to keep doing.",
  cta: "Write a Google review",
  note: "Takes under a minute · needs a Google account",
  qrTitle: "Scan to review",
  qrDescription: "Point your phone camera at the code to open our Google review page.",
  qrAlt: "QR code that opens the Lots of Trips Google review page",
  cardTitle: "Rate your trip",
  cardMeta: "Lots of Trips · Dehradun",
  steps: ["Tap a star to open Google", "Pick your rating", "Share a line about your trip"],
};

export const reviewsCopy = {
  label: "Traveller stories",
  title: "In their",
  emphasis: "own words.",
  summaryLabel: "Google reviews",
  source: "Google review",
  readAll: "Read all reviews",
  ratingOnly: (rating: number) => `Rated us ${rating} out of 5 on Google`,
  mediaLabel: (name: string) => `Photos from ${name}'s review on Google`,
  basedOn: (count: string) => `Based on ${count} on Google`,
};
