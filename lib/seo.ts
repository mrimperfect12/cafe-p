import type { Metadata } from "next";
import { BASE_URL, BUSINESS_INFO } from "./site-config";
import { HOME_FAQS } from "./menu-data";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/images/cafe-perch-outdoor-evening.webp",
}: PageSeoOptions): Metadata {
  const normalizedPath = path === "/" ? "" : path;
  const canonicalUrl = `${BASE_URL}${normalizedPath}`;
  const ogImageUrl = image.startsWith("http") ? image : `${BASE_URL}${image}`;

  return {
    title,
    description,
    keywords: [
      BUSINESS_INFO.keywords.primary,
      ...BUSINESS_INFO.keywords.secondary,
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: BUSINESS_INFO.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1024,
          height: 768,
          alt: `${BUSINESS_INFO.name} — ${BUSINESS_INFO.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function getCafeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: BUSINESS_INFO.name,
    description:
      "Specialty coffee shop, artisanal bakery, and aesthetic indoor-outdoor hangout cafe in Sector J, Aliganj, Lucknow.",
    url: BASE_URL,
    image: `${BASE_URL}/images/cafe-perch-outdoor-evening.webp`,
    telephone: "+91-78809-31148",
    priceRange: BUSINESS_INFO.priceRange,
    servesCuisine: ["Coffee", "Cafe", "Continental", "Bakery"],
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.streetAddress,
      addressLocality: BUSINESS_INFO.city,
      addressRegion: BUSINESS_INFO.stateShort,
      postalCode: BUSINESS_INFO.postalCode,
      addressCountry: BUSINESS_INFO.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_INFO.geo.latitude,
      longitude: BUSINESS_INFO.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "11:00",
        closes: "23:00",
      },
    ],
    sameAs: [BUSINESS_INFO.googleMapsUrl],
  };
}

export function getFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
