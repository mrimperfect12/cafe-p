import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Coffee,
  Laptop,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HeroReveal, Reveal } from "@/components/MotionPrimitives";
import { buildPageMetadata } from "@/lib/seo";
import { BUSINESS_INFO, CAFE_PHOTOS } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "About Cafe Perch | Best Hangout Cafe in Aliganj Lucknow",
  description:
    "Discover Cafe Perch in Aliganj, Lucknow—locally roasted specialty coffee, strict kitchen hygiene, and work-friendly garden seating. Plan your visit today!",
  path: "/about",
  image: "/images/cafe-perch-patio-daytime.webp",
});

const PILLARS = [
  {
    icon: Coffee,
    title: "Small-Batch Indian Estate Roasts",
    description:
      "We partner with ethical roasters sourcing high-elevation Chikmagalur Arabica beans, dialed in every morning for sweet, balanced espresso and clean pour-overs.",
  },
  {
    icon: Laptop,
    title: "Aesthetic Workspace & Hangout Dual Vibe",
    description:
      "Calm, daylight-filled indoor tables with reliable Wi-Fi and power access transition seamlessly into a fairy-lit open courtyard for evening catch-ups.",
  },
  {
    icon: ShieldCheck,
    title: "Strict Hygiene & Fresh Eggless Craft",
    description:
      "Every espresso portafilter, milk pitcher, and bakery tray follows rigorous sanitization protocols, with 100% vegetarian plates and eggless artisanal desserts.",
  },
  {
    icon: Award,
    title: "Rooted in Sector J, Aliganj Hospitality",
    description:
      "Located right next to Kapda Kothi at B-34 Sector J, Cafe Perch was built for Lucknow locals seeking genuine warmth without rushing your table.",
  },
];

export default function AboutPage() {
  const patioPhoto = CAFE_PHOTOS[5];
  const cornerPhoto = CAFE_PHOTOS[6];

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      {/* Intro Hero */}
      <section className="glass-card p-6 sm:p-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <HeroReveal delay={0.04} className="space-y-3">
              <p className="script-accent">The Cafe Perch Story</p>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A27B]/35 bg-[#F5EFE6]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1C1612]">
                <Sparkles className="h-3.5 w-3.5 text-[#C8A27B]" aria-hidden="true" />
                Est. 2024 • Aliganj, Lucknow
              </div>
            </HeroReveal>

            <HeroReveal delay={0.12}>
              <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#120E0B] sm:text-5xl">
                About Cafe Perch — Best Hangout Cafe in Aliganj, Lucknow
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.2}>
              <div className="space-y-4">
                <p className="text-base leading-relaxed text-[#1C1612]/85">
                  Born in 2024 at B-34, Sector J, Aliganj,{" "}
                  <strong className="text-[#120E0B]">Cafe Perch</strong> started
                  with a simple wish: give Lucknow a neighborhood sanctuary
                  where craft coffee meets unhurried hospitality. Whether you
                  are deep in a design sprint indoors or unwinding beneath the
                  courtyard trees with friends, our space adapts to your rhythm.
                </p>

                <p className="text-base leading-relaxed text-[#1C1612]/85">
                  Every cup reflects our dedication to{" "}
                  <strong className="text-[#120E0B]">
                    Specialty Coffee in Lucknow
                  </strong>
                  , paired with fresh kitchen plates and our{" "}
                  <strong className="text-[#120E0B]">
                    Artisanal Bakery and Cafe Lucknow
                  </strong>{" "}
                  desserts made 100% eggless in-house.
                </p>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.28}>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link href="/menu" className="btn-primary">
                  Explore Our Menu
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Reserve Your Seat
                </Link>
              </div>
            </HeroReveal>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <HeroReveal delay={0.16}>
              <div className="group overflow-hidden rounded-2xl border border-[#C8A27B]/25">
                <Image
                  src={patioPhoto.src}
                  width={patioPhoto.width}
                  height={patioPhoto.height}
                  alt={patioPhoto.alt}
                  sizes="(max-width: 1024px) 45vw, 22vw"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </HeroReveal>
            <HeroReveal delay={0.24} className="pt-8">
              <div className="group overflow-hidden rounded-2xl border border-[#C8A27B]/25">
                <Image
                  src={cornerPhoto.src}
                  width={cornerPhoto.width}
                  height={cornerPhoto.height}
                  alt={cornerPhoto.alt}
                  sizes="(max-width: 1024px) 45vw, 22vw"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="mt-16">
        <Reveal>
          <div className="max-w-2xl space-y-1.5">
            <p className="script-accent">Quality &amp; Craftsmanship</p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#120E0B] sm:text-4xl">
              How We Craft Every Cup &amp; Corner
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={index * 0.08} className="flex">
                <article className="glass-card-interactive w-full p-6 sm:p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C8A27B]/50 bg-[#120E0B] text-[#C8A27B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold tracking-tight text-[#120E0B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#1C1612]/80">
                    {pillar.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Visit Banner */}
      <Reveal>
        <section className="mt-16 glass-card p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2">
              <p className="script-accent">Welcome to Sector J</p>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#120E0B] sm:text-3xl">
                Experience the Best Cafe in Lucknow in Person
              </h2>
              <p className="text-sm leading-relaxed text-[#1C1612]/85">
                {BUSINESS_INFO.fullAddress} • {BUSINESS_INFO.openingHours} •{" "}
                {BUSINESS_INFO.phoneDisplay}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Get Directions
              </a>
              <Link href="/contact" className="btn-primary">
                Book a Table
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
