import type { Metadata } from "next";
import {
  Bodoni_Moda,
  Pinyon_Script,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { AmbientMesh } from "@/components/AmbientMesh";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { MotionProvider } from "@/components/MotionPrimitives";
import { BASE_URL, BUSINESS_INFO } from "@/lib/site-config";
import { getCafeJsonLd } from "@/lib/seo";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
  weight: ["400"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Cafe Perch — Best Cafe in Lucknow | Specialty Coffee",
  description:
    "Visit Cafe Perch in Aliganj, Lucknow for specialty coffee, artisanal bakery treats, and cozy garden seating. Open daily 11 AM–11 PM. Book your table!",
  applicationName: BUSINESS_INFO.name,
  authors: [{ name: BUSINESS_INFO.name }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cafeJsonLd = getCafeJsonLd();

  return (
    <html
      lang="en-IN"
      className={`${bodoniModa.variable} ${pinyonScript.variable} ${plusJakartaSans.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cafeJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased selection:bg-[#C8A27B] selection:text-[#120E0B]">
        <MotionProvider>
          <AmbientMesh />
          <Navbar />
          <main id="main-content" className="min-h-[calc(100vh-4rem)]">
            {children}
          </main>
          <Footer />
          <MobileStickyBar />
        </MotionProvider>
      </body>
    </html>
  );
}
