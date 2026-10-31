import type { DestinationGuide } from "@/types/guide";

export const destinationGuides: Record<string, DestinationGuide> = {
  rishikesh: {
    seoTitle: "Rishikesh Trip Package — Rafting, Camping & Places to Visit",
    seoDescription:
      "Plan a Rishikesh trip from Delhi: river rafting at Shivpuri, riverside camps, Ganga Aarti at Triveni Ghat and the best places to visit. Custom quote on WhatsApp.",
    idealDays: "2–3 days",
    placesToVisit: [
      { name: "Triveni Ghat", description: "The town's main ghat, where the evening Ganga Aarti draws the biggest crowd." },
      { name: "Parmarth Niketan", description: "One of Rishikesh's largest ashrams, known for its riverside aarti and morning yoga." },
      { name: "Ram Jhula", description: "The suspension bridge linking the ashrams of Swarg Ashram with the town's busy side." },
      { name: "The Beatles Ashram", description: "The graffiti-covered ruins of Chaurasi Kutia, where the band stayed in 1968." },
      { name: "Shivpuri", description: "The starting point for white-water rafting and the stretch where most riverside camps sit." },
      { name: "Neer Garh Waterfall", description: "A short forest walk to a series of pools a few kilometres up the Badrinath road." },
      { name: "Kunjapuri Devi Temple", description: "A hilltop shrine about 25 km away with a sunrise view over the Garhwal peaks." },
      { name: "Neelkanth Mahadev Temple", description: "A revered Shiva temple in the forest, about an hour's drive from town." },
    ],
    faqs: [
      {
        question: "When is river rafting open in Rishikesh?",
        answer:
          "Rafting usually runs from mid-September to the end of June. It is suspended during the monsoon, roughly July to mid-September, when the Ganga runs too high. October, November, March and April have the best water and weather.",
      },
      {
        question: "Is Rishikesh good for a weekend trip from Delhi?",
        answer:
          "Yes. Rishikesh is about 240 km from Delhi, a 6–7 hour drive, so a Friday-night departure gives you two full days of rafting, camping and the evening aarti before heading back on Sunday.",
      },
    ],
  },
  haridwar: {
    seoTitle: "Haridwar Tour Package — Ganga Aarti & Places to Visit",
    seoDescription:
      "Haridwar tour package with Ganga Aarti at Har Ki Pauri, Mansa Devi and Chandi Devi ropeways, and an easy add-on to Rishikesh. Planned by Dehradun locals.",
    idealDays: "1–2 days",
    placesToVisit: [
      { name: "Har Ki Pauri", description: "The sacred ghat where the evening Ganga Aarti sends thousands of lamps down the river." },
      { name: "Mansa Devi Temple", description: "A hilltop temple reached by ropeway, with views over the town and the Ganga." },
      { name: "Chandi Devi Temple", description: "A second hilltop shrine across the river, also served by its own ropeway." },
      { name: "Maya Devi Temple", description: "One of the city's oldest temples and one of its Shakti Peethas." },
      { name: "Bharat Mata Mandir", description: "An eight-storey temple dedicated to Mother India, each floor themed differently." },
      { name: "Daksh Mahadev Temple", description: "An ancient Shiva temple in Kankhal, a quiet old quarter south of the main ghats." },
      { name: "Rajaji National Park", description: "The Chilla range on the edge of the city, home to elephants and leopards." },
    ],
    faqs: [
      {
        question: "What time is the Ganga Aarti at Har Ki Pauri?",
        answer:
          "The aarti is held at sunset every evening — around 6 pm in winter and closer to 7 pm in summer. Arrive at least 45 minutes early to find a good spot on the ghat.",
      },
      {
        question: "How far is Rishikesh from Haridwar?",
        answer:
          "About 25 km, which takes 45 minutes to an hour by road. Most travellers combine the two in a single trip, with a night in each.",
      },
    ],
  },
  mussoorie: {
    seoTitle: "Mussoorie Trip Package — Places to Visit, Landour & Best Time",
    seoDescription:
      "Mussoorie trip from Delhi or Dehradun: Mall Road, Kempty Falls, Gun Hill and the quiet lanes of Landour. Best time to visit, snowfall months and custom stays.",
    idealDays: "2–3 days",
    placesToVisit: [
      { name: "Mall Road", description: "The town's promenade of cafés, shops and viewpoints over the Doon valley." },
      { name: "Landour", description: "The quiet cantonment above town — Char Dukan, Lal Tibba and old colonial cottages." },
      { name: "Kempty Falls", description: "Mussoorie's best-known waterfall, about 15 km out on the Yamunotri road." },
      { name: "Gun Hill", description: "The town's second-highest point, reached by a short ropeway from Mall Road." },
      { name: "Camel's Back Road", description: "A gentle 3 km walk around the hill, best at sunset." },
      { name: "George Everest's House", description: "The restored home and lab of the Surveyor General, with wide Himalayan views." },
      { name: "Company Garden", description: "Landscaped gardens and a small lake, an easy outing with children." },
    ],
    faqs: [
      {
        question: "Does it snow in Mussoorie?",
        answer:
          "Mussoorie gets light snowfall in some winters, usually between late December and February. Landour and nearby Dhanaulti are higher and see snow more reliably, so we often pair them when snow is the goal.",
      },
      {
        question: "How far is Mussoorie from Dehradun?",
        answer:
          "About 35 km, roughly an hour to an hour and a half uphill. Dehradun is the nearest railway station and airport, so most trips begin there.",
      },
    ],
  },
  dhanaulti: {
    seoTitle: "Dhanaulti Trip — Places to Visit, Snowfall & Surkanda Devi",
    seoDescription:
      "Dhanaulti trip near Mussoorie: Eco Parks, Surkanda Devi Temple, Kanatal and winter snowfall. Quiet deodar forest stays, planned by Dehradun locals.",
    idealDays: "1–2 days",
    placesToVisit: [
      { name: "Eco Parks", description: "Amber and Dhara, two deodar forest parks with walking trails and play areas." },
      { name: "Surkanda Devi Temple", description: "A hilltop shrine above Kaddukhal with a 360° view of the snow peaks." },
      { name: "Kanatal", description: "A quieter ridge village about 15 km away, known for camps and apple orchards." },
      { name: "Tehri Lake", description: "A large reservoir an easy day trip away, with boating and water sports." },
      { name: "Himalayan viewpoints", description: "On clear mornings the Garhwal range, from Bandarpoonch to Chaukhamba, lines the horizon." },
    ],
    faqs: [
      {
        question: "Does Dhanaulti get snowfall?",
        answer:
          "Yes. Dhanaulti is one of the closest places to Dehradun and Mussoorie that sees regular snow, usually between late December and February. Heavy falls can close the road for a day or two.",
      },
      {
        question: "How far is Dhanaulti from Mussoorie?",
        answer: "About 25 km, roughly an hour's drive along a forested ridge road.",
      },
    ],
  },
  nainital: {
    seoTitle: "Nainital Tour Package — Places to Visit & Best Time",
    seoDescription:
      "Nainital tour package from Delhi: boating on Naini Lake, Snow View Point, Tiffin Top, and the lakes of Bhimtal and Sattal. Custom stays and private cabs.",
    idealDays: "2–3 days",
    placesToVisit: [
      { name: "Naini Lake", description: "The town's emerald lake, best seen from a rowing boat in the morning." },
      { name: "Naina Devi Temple", description: "The revered temple on the lake's northern shore that gives the town its name." },
      { name: "Mall Road", description: "The lakeside promenade linking Mallital and Tallital, busy in the evenings." },
      { name: "Snow View Point", description: "A cable car ride up to views of Nanda Devi and the Kumaon peaks." },
      { name: "Tiffin Top", description: "A short forest walk to Dorothy's Seat, with the lake laid out below." },
      { name: "Bhimtal", description: "A larger, quieter lake about 22 km away, with an island in the middle." },
      { name: "Sattal and Naukuchiatal", description: "A cluster of forest lakes popular with birdwatchers and kayakers." },
      { name: "Kainchi Dham", description: "Neem Karoli Baba's ashram, about 17 km away on the Almora road." },
    ],
    faqs: [
      {
        question: "Is there snowfall in Nainital?",
        answer:
          "Nainital sees occasional snowfall, usually in late December and January. It is not guaranteed every year, so if snow matters most, we will suggest dates or nearby higher spots.",
      },
      {
        question: "Can I combine Nainital with Jim Corbett?",
        answer:
          "Yes, it is one of our most popular pairings. Corbett is about 65 km from Nainital, so a 4–5 day trip covers the lakes and a jungle safari comfortably.",
      },
    ],
  },
  "jim-corbett": {
    seoTitle: "Jim Corbett Safari & Tour Package — Zones, Timings, Best Time",
    seoDescription:
      "Jim Corbett tour package with jeep safari booking in Dhikala, Bijrani, Jhirna and Dhela zones. Best time to spot tigers, jungle resorts and transfers from Delhi.",
    idealDays: "2–3 days",
    placesToVisit: [
      { name: "Dhikala zone", description: "The park's heart, with grasslands along the Ramganga and forest lodges inside the reserve." },
      { name: "Bijrani zone", description: "Close to Ramnagar, with mixed forest and some of the best tiger sightings." },
      { name: "Jhirna zone", description: "Open all year, known for elephants, sloth bears and dry deciduous forest." },
      { name: "Dhela zone", description: "A newer zone, also open all year, good for birds and big cats." },
      { name: "Durga Devi zone", description: "Hilly terrain along the Ramganga, a favourite with birdwatchers." },
      { name: "Garjia Devi Temple", description: "A temple perched on a rock in the middle of the Kosi river." },
      { name: "Corbett Falls", description: "A 20 m waterfall in the forest near Kaladhungi." },
      { name: "Corbett Museum", description: "Jim Corbett's own house at Kaladhungi, now a small museum." },
    ],
    faqs: [
      {
        question: "Which Jim Corbett safari zone is best?",
        answer:
          "Dhikala is the most rewarding for wildlife and the only zone with overnight stays inside the park. Bijrani has excellent tiger sightings and is easier to reach. Jhirna and Dhela are open all year, so they are the choice in monsoon.",
      },
      {
        question: "When is Jim Corbett open for safari?",
        answer:
          "Dhikala usually opens from mid-November to mid-June and Bijrani from mid-October to June. Jhirna and Dhela stay open year-round, though rain can close them for a few days. March to June gives the best chance of seeing a tiger.",
      },
      {
        question: "How do I book a Jim Corbett safari?",
        answer:
          "Safari permits are issued only through the official Corbett Tiger Reserve booking portal and sell out fast for weekends and holidays. We book permits, jeeps and naturalists for you as part of your trip.",
      },
    ],
  },
  shimla: {
    seoTitle: "Shimla Tour Package — Places to Visit, Snowfall & Toy Train",
    seoDescription:
      "Shimla tour package from Delhi or Chandigarh: The Ridge, Mall Road, Kufri, Jakhu Temple and the Kalka–Shimla toy train. Best snowfall months and custom stays.",
    idealDays: "2–3 days",
    placesToVisit: [
      { name: "The Ridge", description: "The open square at the heart of town, with Christ Church and mountain views." },
      { name: "Mall Road", description: "Shimla's colonial high street of cafés, bookshops and Tudor-style buildings." },
      { name: "Christ Church", description: "The second-oldest church in north India, lit up beautifully at night." },
      { name: "Jakhu Temple", description: "A Hanuman temple on Shimla's highest hill, reached by a steep walk or ropeway." },
      { name: "Kufri", description: "A snow point about 16 km away with yak rides and winter sledging." },
      { name: "Kalka–Shimla toy train", description: "A UNESCO-listed narrow-gauge railway through 100+ tunnels and bridges." },
      { name: "Viceregal Lodge", description: "The former summer residence of the Viceroy, now the Indian Institute of Advanced Study." },
      { name: "Mashobra and Naldehra", description: "Quiet pine forests and a golf course a short drive from town." },
    ],
    faqs: [
      {
        question: "When does it snow in Shimla?",
        answer:
          "Shimla usually gets snow between late December and February, with January the most likely month. Kufri and Narkanda, higher up, see snow more often, so we plan a day there when snow is the priority.",
      },
      {
        question: "Is the Kalka–Shimla toy train worth it?",
        answer:
          "For most travellers, yes. The 96 km ride takes about five hours through tunnels, bridges and pine forest. Book early in peak season, and we can have your cab meet you at Shimla station.",
      },
    ],
  },
  manali: {
    seoTitle: "Manali Tour Package from Delhi — Places to Visit & Best Time",
    seoDescription:
      "Manali tour package from Delhi: Solang Valley, Atal Tunnel, Old Manali and Hadimba Temple. Best time for snowfall, honeymoon and family trips, with private cabs.",
    idealDays: "3–4 days",
    placesToVisit: [
      { name: "Solang Valley", description: "Snow slopes in winter and paragliding, ropeway and ATV rides the rest of the year." },
      { name: "Atal Tunnel and Sissu", description: "The 9 km tunnel to Lahaul, with snowfields and a waterfall at Sissu on the other side." },
      { name: "Rohtang Pass", description: "A high pass open roughly May to November, with a daily permit cap for vehicles." },
      { name: "Hadimba Devi Temple", description: "A 16th-century wooden temple in a cedar forest above town." },
      { name: "Old Manali", description: "The original village, now full of riverside cafés and guesthouses." },
      { name: "Vashisht", description: "A village of stone houses and natural hot springs across the Beas." },
      { name: "Jogini Falls", description: "An easy walk from Vashisht through orchards to a tall waterfall." },
      { name: "Naggar Castle", description: "A stone-and-timber castle on the way from Kullu, with the Roerich gallery nearby." },
    ],
    faqs: [
      {
        question: "When does it snow in Manali?",
        answer:
          "Manali town usually gets snow between late December and February. Solang Valley and the north end of Atal Tunnel often have snow from November to March, so even an early-winter trip usually finds some.",
      },
      {
        question: "Do I need a permit for Rohtang Pass or Atal Tunnel?",
        answer:
          "Rohtang Pass needs an online vehicle permit, issued in limited numbers each day, and is closed in winter. Atal Tunnel and Sissu need no permit. We arrange the Rohtang permit when it fits your dates.",
      },
      {
        question: "Is Manali good for a honeymoon?",
        answer:
          "Yes. Snow in winter, apple orchards in autumn and riverside cottages in Old Manali make it the most popular honeymoon destination in Himachal. We usually pair it with Shimla or Kasol.",
      },
    ],
  },
  kasol: {
    seoTitle: "Kasol Trip Package — Kheerganga Trek, Tosh & Places to Visit",
    seoDescription:
      "Kasol trip from Delhi: the Kheerganga trek, Tosh and Chalal villages, Manikaran Sahib and Parvati valley cafés. Itineraries, trek tips and custom quotes.",
    idealDays: "3–4 days",
    placesToVisit: [
      { name: "Chalal", description: "A riverside village a short forest walk from Kasol, with quiet cafés." },
      { name: "Kheerganga trek", description: "A 12 km trail from Barshaini to a meadow with a natural hot spring." },
      { name: "Manikaran Sahib", description: "A gurdwara and temple town built around steaming hot springs." },
      { name: "Tosh", description: "A village at the head of the valley with wide views of snow peaks." },
      { name: "Pulga", description: "A small village with a fairy-tale deodar forest above Barshaini." },
      { name: "Grahan", description: "A remote village reached by a forest trek from Kasol." },
    ],
    faqs: [
      {
        question: "How difficult is the Kheerganga trek?",
        answer:
          "It is a moderate trek of about 12 km each way from Barshaini, taking 5–6 hours up. The trail is well marked and doable for most active beginners. Avoid it in heavy monsoon rain.",
      },
      {
        question: "What is the best time to visit Kasol?",
        answer:
          "March to June and September to November. Summer is pleasant for treks, and autumn has the clearest skies. Winter is cold with occasional snow, and the Kheerganga trail can be icy.",
      },
    ],
  },
  jibhi: {
    seoTitle: "Jibhi Trip — Jalori Pass, Serolsar Lake & Tirthan Valley",
    seoDescription:
      "Jibhi trip from Delhi: Jibhi waterfall, Jalori Pass, the Serolsar Lake trail and Tirthan valley homestays. Itinerary ideas, best time and custom quotes.",
    idealDays: "3–4 days",
    placesToVisit: [
      { name: "Jibhi Waterfall", description: "A short walk from the village to a waterfall hidden in the forest." },
      { name: "Jalori Pass", description: "A 3,120 m pass on the Shimla–Kullu road with views across the ranges." },
      { name: "Serolsar Lake", description: "A 5 km forest walk from Jalori to a small sacred lake and temple." },
      { name: "Raghupur Fort", description: "A meadow-top ruin reached by a trail from Jalori, with sweeping views." },
      { name: "Chehni Kothi", description: "A centuries-old stone-and-timber tower in a village above Jibhi." },
      { name: "Tirthan Valley", description: "Trout streams and the gateway to the UNESCO-listed Great Himalayan National Park." },
    ],
    faqs: [
      {
        question: "Is Jalori Pass open in winter?",
        answer:
          "Jalori Pass often closes after heavy snowfall, usually between late December and February. Jibhi itself stays accessible, and the snow makes it beautiful, so winter trips simply skip the pass on snowy days.",
      },
      {
        question: "Can I combine Jibhi with Kasol?",
        answer:
          "Yes. The two are about 3 hours apart via Aut, so a 5–6 day trip covers the Parvati valley and the Tirthan valley comfortably.",
      },
    ],
  },
  dharamshala: {
    seoTitle: "Dharamshala & McLeod Ganj Trip — Triund Trek & Places to Visit",
    seoDescription:
      "Dharamshala and McLeod Ganj trip: the Triund trek, Dalai Lama Temple, Bhagsu waterfall and Dharamkot cafés. Best time to visit and custom itineraries.",
    idealDays: "3 days",
    placesToVisit: [
      { name: "McLeod Ganj", description: "The Tibetan quarter above Dharamshala, home to the Dalai Lama's residence." },
      { name: "Tsuglagkhang Complex", description: "The main temple and monastery where the Dalai Lama gives teachings." },
      { name: "Triund trek", description: "A ridge-top meadow about 9 km from McLeod Ganj, facing the Dhauladhar range." },
      { name: "Bhagsunag Temple and Waterfall", description: "An old Shiva temple and a waterfall a short walk from McLeod Ganj." },
      { name: "Dharamkot", description: "A hillside village of cafés, yoga schools and forest trails." },
      { name: "St. John in the Wilderness", description: "A stone church from 1852 among the deodars near Forsyth Ganj." },
      { name: "HPCA Stadium", description: "One of the world's most scenic cricket grounds, with snow peaks behind." },
      { name: "Norbulingka Institute", description: "A centre for Tibetan art and craft set in Japanese-style gardens." },
    ],
    faqs: [
      {
        question: "How difficult is the Triund trek?",
        answer:
          "Triund is an easy-to-moderate trek of about 9 km each way from McLeod Ganj via Galu Devi, taking 4–5 hours up. It is one of the best first treks in Himachal. Avoid it in heavy monsoon rain and after fresh snow.",
      },
      {
        question: "Is Dharamshala the same as McLeod Ganj?",
        answer:
          "They are neighbours. Lower Dharamshala is the administrative town, and McLeod Ganj sits about 9 km uphill. Most travellers stay in McLeod Ganj or Dharamkot for the views and cafés.",
      },
    ],
  },
  dalhousie: {
    seoTitle: "Dalhousie & Khajjiar Tour Package — Places to Visit & Best Time",
    seoDescription:
      "Dalhousie and Khajjiar tour package: the Khajjiar meadow, Dainkund Peak, Kalatop forest and colonial churches. Best time, snowfall months and custom stays.",
    idealDays: "2–3 days",
    placesToVisit: [
      { name: "Khajjiar", description: "A wide meadow and lake ringed by deodars, about 22 km from Dalhousie." },
      { name: "Dainkund Peak", description: "Dalhousie's highest point, with a short walk to Pohlani Mata temple." },
      { name: "Kalatop Wildlife Sanctuary", description: "Dense forest on the road to Khajjiar, good for walks and birdwatching." },
      { name: "Panchpula", description: "Five small bridges over a stream, with a memorial to Sardar Ajit Singh." },
      { name: "St. John's Church", description: "The town's oldest church, built in 1863, at Gandhi Chowk." },
      { name: "Gandhi Chowk", description: "The main square and start of the town's two colonial walking loops." },
      { name: "Chamba", description: "A historic town on the Ravi with old temples and a fine museum." },
    ],
    faqs: [
      {
        question: "How far is Khajjiar from Dalhousie?",
        answer: "About 22 km, under an hour by road through the Kalatop forest. Most visitors spend half a day or a full day there.",
      },
      {
        question: "Does Dalhousie get snowfall?",
        answer:
          "Yes, usually in January and February. Dainkund Peak and Khajjiar often get more snow than the town itself.",
      },
    ],
  },
  amritsar: {
    seoTitle: "Amritsar Tour Package — Golden Temple, Wagah Border & More",
    seoDescription:
      "Amritsar tour package: the Golden Temple at dawn and night, the Wagah border ceremony, Jallianwala Bagh and Amritsari food. Easy to add to a Himachal trip.",
    idealDays: "1–2 days",
    placesToVisit: [
      { name: "Golden Temple", description: "Harmandir Sahib, the holiest Sikh shrine, beautiful at dawn and after dark." },
      { name: "Jallianwala Bagh", description: "The memorial garden of the 1919 massacre, a short walk from the temple." },
      { name: "Attari–Wagah Border", description: "The daily Beating Retreat ceremony at the India–Pakistan border." },
      { name: "Partition Museum", description: "A moving museum of personal stories from the 1947 Partition." },
      { name: "Gobindgarh Fort", description: "A restored 18th-century fort with evening light and sound shows." },
      { name: "Durgiana Temple", description: "A Hindu temple whose architecture echoes the Golden Temple." },
      { name: "Heritage Street", description: "The pedestrian approach to the Golden Temple, lined with food stalls." },
    ],
    faqs: [
      {
        question: "What time is the Wagah border ceremony?",
        answer:
          "The Beating Retreat ceremony starts shortly before sunset, so the time shifts through the year. Reach the border at least two hours early, especially on weekends, to get a seat in the gallery.",
      },
      {
        question: "Is the Golden Temple open at night?",
        answer:
          "Yes, the temple complex is open round the clock, and the langar serves free meals all day. The night view, when the gold reflects on the sacred pool, is one of the highlights of any trip.",
      },
    ],
  },
};
