export const destinationGalleryCopy = {
  label: "Destinations",
  title: (total: number) => `${total} places, each with`,
  emphasis: "its season.",
  description: "Pick a month to see where the mountains are at their best.",
  action: "View all destinations",
  allMonths: "All",
  summaryAll: (count: string) => `Showing all ${count}`,
  summaryMonth: (count: string, month: string) => `${count} at their best in ${month}`,
};
