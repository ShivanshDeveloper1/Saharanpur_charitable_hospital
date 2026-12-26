// lib/site.ts  – ONE place for your business details.

export const SITE_URL = "https://www.schari.in";

export const SITE = {
  name: "Saharanpur Charitable Hospital And Research Institute",
  url: "https://www.schari.in",
  phone: "+918928872030", // used in tel: links
  phoneDisplay: "+91 89288 72030",
  email: "saharanpurcharitablehospital@gmail.com",
  address: {
    street: "Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh",
    locality: "Saharanpur",
    region: "Uttar Pradesh",
    postalCode: "247001",
    country: "IN",
  },
  // Right-click your hospital on Google Maps to copy the exact coordinates
  geo: { lat: 29.9651914, lng: 77.5644512 },
  social: ["https://share.google/UxFLqflDo4IQGqR4S"] as string[], // Facebook, Instagram, YouTube, Google Maps profile URLs
};
