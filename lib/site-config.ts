export const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://cafeperch.in"
).replace(/\/+$/, "");

export const BUSINESS_INFO = {
  name: "Cafe Perch",
  category: "Cafe / Coffee Shop / Specialty Cafe",
  tagline: "Artisanal Coffee & Cozy Hangout Cafe in Lucknow",
  city: "Lucknow",
  state: "Uttar Pradesh",
  stateShort: "UP",
  country: "India",
  countryCode: "IN",
  postalCode: "226024",
  streetAddress:
    "B-34, Sector j aliganj, next to kapda kothi, Sector P, Sector L, Aliganj",
  fullAddress:
    "B-34, Sector j aliganj, next to kapda kothi, Sector P, Sector L, Aliganj, Lucknow, Uttar Pradesh 226024",
  phoneDisplay: "078809 31148",
  phoneHref: "tel:+917880931148",
  whatsappNumber: "917880931148",
  whatsappHref:
    "https://wa.me/917880931148?text=Hi%20Cafe%20Perch%20Lucknow%2C%20I%20would%20like%20to%20book%20a%20table.",
  openingHours: "Daily 11:00 AM - 11:00 PM",
  googleMapsUrl: "https://share.google/rW4RPXGy2eAKAxOF8",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Cafe+Perch+B-34+Sector+J+Aliganj+Lucknow+226024&output=embed",
  priceRange: "₹₹",
  geo: {
    latitude: 26.8948,
    longitude: 80.9462,
  },
  keywords: {
    primary: "Best Cafe in Lucknow",
    secondary: [
      "Cafe Perch Lucknow",
      "Specialty Coffee in Lucknow",
      "Best Hangout Cafe in Aliganj Lucknow",
      "Artisanal Bakery and Cafe Lucknow",
    ],
  },
} as const;

export interface CafePhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  category: "Ambience" | "Coffee & Drinks" | "Artisanal Food" | "Courtyard";
  caption: string;
}

export const CAFE_PHOTOS: CafePhoto[] = [
  {
    id: "outdoor-evening",
    src: "/images/cafe-perch-outdoor-evening.webp",
    width: 1024,
    height: 768,
    alt: "Cafe Perch Lucknow outdoor garden courtyard lit with warm fairy lights at night in Aliganj",
    title: "Starlit Garden Courtyard",
    category: "Courtyard",
    caption:
      "Evening fairy lights over our breezy open-air courtyard in Sector J, Aliganj.",
  },
  {
    id: "courtyard-mural",
    src: "/images/cafe-perch-courtyard-mural.webp",
    width: 765,
    height: 1020,
    alt: "Cafe Perch Aliganj Lucknow patio seating with artistic floral wall mural and menu board",
    title: "Art Mural & Patio Lounge",
    category: "Ambience",
    caption:
      "Hand-painted floral mural, high-top perches, and lush greenery for relaxed evenings.",
  },
  {
    id: "iced-coffee",
    src: "/images/cafe-perch-iced-coffee.webp",
    width: 574,
    height: 1020,
    alt: "Signature whipped iced coffee served at Cafe Perch specialty coffee shop in Lucknow",
    title: "Whipped Iced Espresso",
    category: "Coffee & Drinks",
    caption:
      "Velvety micro-foamed espresso over chilled milk — crafted fresh for Lucknow afternoons.",
  },
  {
    id: "noodles-menu",
    src: "/images/cafe-perch-noodles-menu.webp",
    width: 765,
    height: 1020,
    alt: "Freshly tossed artisanal Hakka noodles beside Cafe Perch Aliganj Lucknow menu book",
    title: "Wok-Tossed Artisanal Noodles",
    category: "Artisanal Food",
    caption:
      "Crisp seasonal vegetables and wok-tossed noodles served hot at your table.",
  },
  {
    id: "indoor-seating",
    src: "/images/cafe-perch-indoor-seating.webp",
    width: 593,
    height: 1024,
    alt: "Work-friendly indoor seating at Cafe Perch Lucknow with natural daylight and indoor plants",
    title: "Sunlit Indoor Workspace",
    category: "Ambience",
    caption:
      "Floor-to-ceiling daylight, checkered floors, and calm indoor tables ideal for remote work.",
  },
  {
    id: "patio-daytime",
    src: "/images/cafe-perch-patio-daytime.webp",
    width: 765,
    height: 1020,
    alt: "Daytime open-air seating under tree shade at The Cafe Perch B-34 Sector J Aliganj Lucknow",
    title: "Shaded Daytime Patio",
    category: "Courtyard",
    caption:
      "Breezy afternoon seating under our heritage tree canopy at B-34, Sector J, Aliganj.",
  },
  {
    id: "aesthetic-corner",
    src: "/images/cafe-perch-aesthetic-corner.webp",
    width: 576,
    height: 1024,
    alt: "Aesthetic wall frames, mirror corner, and sunflowers inside Cafe Perch cafe in Lucknow",
    title: "The Evolution Mirror Corner",
    category: "Ambience",
    caption:
      "Minimalist framed art, sunlit mirror corner, and fresh blooms for memorable hangout snaps.",
  },
];
