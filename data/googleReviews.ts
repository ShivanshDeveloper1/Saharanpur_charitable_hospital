// data/googleReviews.ts
// Reviews copied manually from the hospital's Google Business Profile (no API).
// Dates are stored as real dates (YYYY-MM-DD) so "Yesterday", "2 days ago" etc.
// stay correct over time instead of freezing at the day they were copied.
// TODO: replace the truncated texts (ending in "…") with the full review / reply text.

export const GOOGLE_PROFILE_URL = "https://share.google/MHAm7aISvpIkw1jXX";
export const BUSINESS_NAME = "Saharanpur Charitable Hospital & Research Institute";

// Set these to the exact values shown on your Google profile.
// Leave as null to hide the rating summary.
export const GOOGLE_RATING: number | null = null; // e.g. 4.9
export const GOOGLE_REVIEW_COUNT: number | null = null; // e.g. 312

export interface GoogleReview {
  id: string;
  author: string;
  authorUrl: string;
  authorReviews: number;
  authorPhotos: number;
  rating: number;
  date: string; // YYYY-MM-DD
  text: string;
  reply?: {
    date: string; // YYYY-MM-DD
    text: string;
  };
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "mestsre999",
    author: "Mestsre999",
    authorUrl: "https://www.google.com/maps/contrib/110557140854896940383/reviews?hl=en-GB",
    authorReviews: 0,
    authorPhotos: 0,
    rating: 5,
    date: "2026-12-18",
    text: "Mera nam Parveen h mujhe suger ki problem thi fir dr rajendran pillai sir ko dikhaya to unki medi se bhut hi aram h sugar bhi cantrol label pr h ab me sir ka or all staff ka thanks krta hu bhut suport krte h sab",
    reply: {
      date: "2026-12-19T11:30:00+05:30",
      text: "Thank you so much Parveen ji aapke is pyaare feedback ke liye!…",
    },
  },
  {
    id: "jyoti-rani",
    author: "Jyoti Rani",
    authorUrl: "https://www.google.com/maps/contrib/116416060459454855051/reviews?hl=en-GB",
    authorReviews: 0,
    authorPhotos: 0,
    rating: 5,
    date: "2026-12-18",
    text: "Meri sister ki dilivery hui h cheritable hospital me dr javeriya fatima mam ne bhut hi ache se sab sambhal liya case…",
    reply: {
      date: "2026-12-19T11:30:00+05:30",
      text: "Aapke is pyare feedback ke liye dil se shukriya! Aapko aur aapke poore parivar ko nanhe mehman ke aane ki bahut-bahut…",
    },
  },
  {
    id: "labh-chand",
    author: "labh Chand",
    authorUrl: "https://www.google.com/maps/contrib/109785067718253455313/reviews?hl=en-GB",
    authorReviews: 0,
    authorPhotos: 0,
    rating: 5,
    date: "2026-12-18",
    text: "Best hospital",
    reply: {
      date: "2026-12-19T11:30:00+05:30",
      text: "Thank you so much…",
    },
  },
  {
    id: "sameena-gulzar",
    author: "Sameena Gulzar",
    authorUrl: "https://www.google.com/maps/contrib/109693778686341315952/reviews?hl=en-GB",
    authorReviews: 0,
    authorPhotos: 0,
    rating: 5,
    date: "2026-12-18",
    text: "Mera pit ki theli ka operation Hua h yha mujhe bhut Acha lga staff bhut hi Acha h sabne bhut Dhyan rkha Mera koi dikkat…",
    reply: {
      date: "2026-12-19T11:30:00+05:30",
      text: "आपकी इस सराहना और स्नेह भरे शब्दों के लिए हम तहे दिल से धन्यवाद करते हैं। हमें यह जानकर बेहद खुशी हुई कि आपके पित्ताशय…",
    },
  },
  {
    id: "mohdguljar00",
    author: "Mohdguljar00",
    authorUrl: "https://www.google.com/maps/contrib/118021769297946417416/reviews?hl=en-GB",
    authorReviews: 0,
    authorPhotos: 0,
    rating: 5,
    date: "2026-12-18",
    text: "Mera nam gulzar h meri wife ka pit ki theli ka opretion hua, h cheritable hospital me ab thik h wo hospital me sari…",
    reply: {
      date: "2026-12-19T11:30:00+05:30",
      text: "प्रिय गुलज़ार जी,…",
    },
  },
  {
    id: "sahendra-singh",
    author: "Sahendra Singh",
    authorUrl: "https://www.google.com/maps/contrib/110959491597005484722/reviews?hl=en-GB",
    authorReviews: 1,
    authorPhotos: 0,
    rating: 5,
    date: "2026-12-17",
    text: "Best hospital h cheritable yha har trh ki suvidha h mera bhi opretion hua h yha golbleder ka staff or dr bhut hi ache h saf safai bhut h duty dr ne tym se round liya me duty dr or staff ka dhynvad krta hu",
    reply: {
      date: "2026-12-18",
      text: "आपके इस प्यारे और हौसला बढ़ाने वाले रिव्यू के लिए बहुत-बहुत धन्यवाद! हमें यह जानकर बेहद खुशी हुई कि हमारे अस्पताल में…",
    },
  },
  {
    id: "mahipal-kashyap",
    author: "Mahipal Kashyap",
    authorUrl: "https://www.google.com/maps/contrib/103207903285819871500/reviews?hl=en-GB",
    authorReviews: 1,
    authorPhotos: 0,
    rating: 5,
    date: "2026-12-16",
    text: "Mere baby ka janm samay se pehle (Premature) hua tha. Baby ko gambhir saans lene mein pareshani aur tez saans chalne ki…",
    reply: {
      date: "2026-12-16",
      text: "Thank you so much for your kind words and trust in Saharanpur Charitable Hospital. Having a premature baby and seeing…",
    },
  },
];
