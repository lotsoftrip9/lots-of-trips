import type { StateInfo } from "@/types/destination";

export const states: StateInfo[] = [
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    epithet: "Devbhoomi — Land of the Gods",
    intro: "Ganga ghats, lake towns, deodar ridges and tiger country.",
    description:
      "From the evening aarti in Haridwar and Rishikesh to the lakes of Nainital, the misty ridges of Mussoorie and Dhanaulti, and jeep safaris in Jim Corbett — Uttarakhand packs a lot into a short trip.",
    heroImage: { destination: "rishikesh", index: 0 },
    stats: [
      { label: "Destinations", value: "6" },
      { label: "Ideal trip", value: "4–7 days" },
      { label: "Best for", value: "Families" },
    ],
    faqs: [
      {
        question: "What is the best Uttarakhand tour package for 5 to 7 days?",
        answer:
          "For 5 days, pair Nainital with Jim Corbett, or Haridwar and Rishikesh with Mussoorie. With 7 days you can combine the Ganga towns, Mussoorie and Dhanaulti, or add Corbett to a Nainital trip. We tailor the route to your dates and pace.",
      },
      {
        question: "What is the best time to visit Uttarakhand?",
        answer:
          "March to June suits the hill stations, October and November bring the clearest mountain views, and December to February brings snow to Dhanaulti and occasionally Mussoorie and Nainital. Corbett's core zones open from mid-November to mid-June.",
      },
      {
        question: "Is Uttarakhand good for a family trip from Delhi?",
        answer:
          "Yes. Haridwar, Rishikesh, Mussoorie, Nainital and Corbett are all 5–8 hours from Delhi at comfortable altitudes, with good hotels and short driving days, which makes them ideal for children and older parents.",
      },
      {
        question: "Do you plan Uttarakhand trips from Delhi and Dehradun?",
        answer:
          "Yes. We are based in Dehradun and arrange private cabs from Delhi, Dehradun, Haridwar, Kathgodam or any airport and railway station along your route.",
      },
    ],
  },
  {
    slug: "himachal",
    name: "Himachal Pradesh",
    epithet: "Snow peaks and cedar valleys",
    intro: "Toy trains, snow days, river valleys and Tibetan monasteries.",
    description:
      "Shimla's colonial ridges, Manali's snow, the Parvati and Tirthan valleys, Dharamshala's monasteries and Dalhousie's meadows — easily combined with the Golden Temple in Amritsar.",
    heroImage: { destination: "manali", index: 0 },
    stats: [
      { label: "Destinations", value: "7" },
      { label: "Ideal trip", value: "6–10 days" },
      { label: "Best for", value: "Couples" },
    ],
    faqs: [
      {
        question: "What is the best Himachal tour package for 6 to 8 days?",
        answer:
          "The classic choice is Shimla and Manali in 6 days. With 7–8 days, add Kasol or Jibhi for quieter valleys, or follow Amritsar, Dharamshala and Dalhousie for a route that mixes the Golden Temple with the hills.",
      },
      {
        question: "When is the best time for snowfall in Himachal?",
        answer:
          "Late December to February brings snow to Shimla, Kufri, Manali and Dalhousie. Solang Valley and the far side of Atal Tunnel often have snow from November to March.",
      },
      {
        question: "Is Himachal good for a honeymoon?",
        answer:
          "Yes. Manali, Shimla, Dalhousie and the Tirthan valley around Jibhi are the most popular honeymoon picks, with cosy cottages, snow in winter and orchards in autumn. Every trip we plan is private.",
      },
      {
        question: "How do you plan Himachal trips from Delhi or Chandigarh?",
        answer:
          "Most trips start with a private cab from Delhi or Chandigarh, or an overnight Volvo to Manali. We can also pick you up from Bhuntar, Gaggal or Amritsar airports and Kalka or Pathankot railway stations.",
      },
    ],
  },
];
