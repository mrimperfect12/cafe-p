import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Coffee,
  Laptop,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  Utensils,
} from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroReveal, Reveal } from "@/components/MotionPrimitives";
import { SIGNATURE_ITEMS, TESTIMONIALS } from "@/lib/menu-data";
import { buildPageMetadata, getFaqJsonLd } from "@/lib/seo";
import { BUSINESS_INFO, CAFE_PHOTOS } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Cafe Perch — Best Cafe in Lucknow | Specialty Coffee",
  description:
    "Visit Cafe Perch in Aliganj, Lucknow for specialty coffee, artisanal bakery treats, and cozy garden seating. Open daily 11 AM–11 PM. Book your table!",
  path: "/",
});

export default function HomePage() {
  const faqJsonLd = getFaqJsonLd();
  const heroPhoto = CAFE_PHOTOS[0];
  const icedCoffeePhoto = CAFE_PHOTOS[2];
  const indoorPhoto = CAFE_PHOTOS[4];
  const muralPhoto = CAFE_PHOTOS[1];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* HERO SECTION */}
      <section className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <HeroReveal delay={0.04} className="space-y-3">
              <p className="script-accent">Artisanal Roastery &amp; Courtyard</p>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A27B]/35 bg-[#F5EFE6]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1C1612] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#C8A27B]" aria-hidden="true" />
                Best Cafe in Lucknow • Sector J, Aliganj
              </div>
            </HeroReveal>

            <HeroReveal delay={0.12}>
              <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#120E0B] sm:text-5xl lg:text-6xl">
                Cafe Perch — Artisanal Coffee &amp; Cozy Hangout Cafe in{" "}
                <span className="bg-gradient-to-r from-[#120E0B] via-[#1C1612] to-[#C8A27B] bg-clip-text text-transparent">
                  Lucknow
                </span>
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.2}>
              <p className="max-w-2xl text-base leading-relaxed text-[#1C1612]/85 sm:text-lg">
                Welcome to{" "}
                <strong className="text-[#120E0B]">Cafe Perch Lucknow</strong> —
                your sunlit indoor workspace by day and starlit garden retreat
                by night. Crafted for lovers of{" "}
                <strong className="text-[#120E0B]">
                  Specialty Coffee in Lucknow
                </strong>
                , eggless artisanal bakery treats, and unhurried conversations
                in the heart of Aliganj.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.28}>
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/contact" className="btn-primary">
                  Book a Table
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <MapPin className="h-4 w-4 text-[#C8A27B]" aria-hidden="true" />
                  Get Directions
                </a>

                <Link
                  href="/menu"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#120E0B] underline decoration-[#C8A27B] decoration-2 underline-offset-4 transition-all duration-200 hover:text-[#1C1612] active:scale-[0.98]"
                >
                  Explore Full Menu
                  <ArrowRight className="h-4 w-4 text-[#C8A27B]" aria-hidden="true" />
                </Link>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.35}>
              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                <div className="glass-card p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C8A27B]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    Open Daily
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#120E0B]">
                    11:00 AM – 11:00 PM
                  </p>
                </div>
                <div className="glass-card p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C8A27B]">
                    <Laptop className="h-4 w-4" aria-hidden="true" />
                    Work Friendly
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#120E0B]">
                    High-Speed Wi-Fi &amp; Power
                  </p>
                </div>
                <div className="glass-card p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C8A27B]">
                    <Utensils className="h-4 w-4" aria-hidden="true" />
                    Kitchen Craft
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#120E0B]">
                    100% Veg &amp; Eggless Bakes
                  </p>
                </div>
              </div>
            </HeroReveal>
          </div>

          <div className="lg:col-span-5">
            <HeroReveal delay={0.18} scale={0.96}>
              <div className="glass-card-interactive group overflow-hidden p-3">
                <div className="relative overflow-hidden rounded-xl border border-[#C8A27B]/25">
                  <Image
                    src={heroPhoto.src}
                    width={heroPhoto.width}
                    height={heroPhoto.height}
                    alt={heroPhoto.alt}
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120E0B] via-[#120E0B]/75 to-transparent p-5">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#C8A27B]">
                      B-34, Sector J, Aliganj
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-[#F5EFE6]">
                      Fairy-Lit Courtyard &amp; Indoor Lounge
                    </p>
                  </div>
                </div>
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* SIGNATURE MENU HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <p className="script-accent">Crafted Daily</p>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#120E0B] sm:text-4xl">
                Signature Coffee &amp; Artisanal Menu Highlights
              </h2>
            </div>
            <Link href="/menu" className="btn-secondary shrink-0">
              View Complete Menu
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_ITEMS.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="flex">
              <article className="glass-card-interactive flex w-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-[#C8A27B]/40 bg-[#D9C3B0]/35 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#120E0B]">
                      {item.categoryTitle}
                    </span>
                    <span className="font-sans text-xl font-bold text-[#120E0B]">
                      {item.price}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold tracking-tight text-[#120E0B]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1C1612]/80">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#C8A27B]/20 pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[#C8A27B]/30 bg-[#F5EFE6]/80 px-2.5 py-1 text-[11px] font-medium text-[#1C1612]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* AMBIENCE & STORY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-card overflow-hidden p-6 sm:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="grid grid-cols-2 gap-4 lg:col-span-6">
                <div className="space-y-4">
                  <div className="group overflow-hidden rounded-2xl border border-[#C8A27B]/25">
                    <Image
                      src={icedCoffeePhoto.src}
                      width={icedCoffeePhoto.width}
                      height={icedCoffeePhoto.height}
                      alt={icedCoffeePhoto.alt}
                      sizes="(max-width: 1024px) 45vw, 22vw"
                      className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="group overflow-hidden rounded-2xl border border-[#C8A27B]/25">
                    <Image
                      src={indoorPhoto.src}
                      width={indoorPhoto.width}
                      height={indoorPhoto.height}
                      alt={indoorPhoto.alt}
                      sizes="(max-width: 1024px) 45vw, 22vw"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="pt-8">
                  <div className="group overflow-hidden rounded-2xl border border-[#C8A27B]/25">
                    <Image
                      src={muralPhoto.src}
                      width={muralPhoto.width}
                      height={muralPhoto.height}
                      alt={muralPhoto.alt}
                      sizes="(max-width: 1024px) 45vw, 22vw"
                      className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-6">
                <div className="space-y-1.5">
                  <p className="script-accent">Our Vibe &amp; Story</p>
                  <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#120E0B] sm:text-4xl">
                    Designed as the Best Hangout Cafe in Aliganj, Lucknow
                  </h2>
                </div>
                <p className="text-base leading-relaxed text-[#1C1612]/85">
                  Nestled next to Kapda Kothi in Sector J, Aliganj, Cafe Perch
                  blends calm, plant-filled indoor tables for remote creators
                  and students with an open-air courtyard draped in warm string
                  lights. Whether you arrive for a single-origin pour-over at
                  noon or late-evening conversations over cheesecake, every
                  corner feels personal.
                </p>
                <ul className="space-y-3 text-sm text-[#1C1612]">
                  <li className="flex items-center gap-3">
                    <Coffee
                      className="h-4 w-4 shrink-0 text-[#C8A27B]"
                      aria-hidden="true"
                    />
                    <span>
                      Locally roasted 100% Arabica espresso &amp; slow 18-hour
                      cold brews
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Sparkles
                      className="h-4 w-4 shrink-0 text-[#C8A27B]"
                      aria-hidden="true"
                    />
                    <span>
                      Hand-painted courtyard art mural &amp; shaded garden
                      seating
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Utensils
                      className="h-4 w-4 shrink-0 text-[#C8A27B]"
                      aria-hidden="true"
                    />
                    <span>
                      Artisanal Bakery and Cafe Lucknow — fresh eggless bakes
                      daily
                    </span>
                  </li>
                </ul>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link href="/about" className="btn-primary">
                    Read Our Story
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href="/gallery" className="btn-secondary">
                    View Photo Gallery
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-1.5">
            <p className="script-accent">Loved by Lucknow Locals</p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#120E0B] sm:text-4xl">
              Why Guests Call Us the Best Cafe in Lucknow
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((review, index) => (
            <Reveal key={review.id} delay={index * 0.08} className="flex">
              <article className="glass-card-interactive flex w-full flex-col justify-between p-6">
                <div>
                  <div
                    className="flex items-center gap-1 text-[#C8A27B]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#C8A27B] text-[#C8A27B]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-[#1C1612]/85">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>
                <div className="mt-6 border-t border-[#C8A27B]/20 pt-4">
                  <p className="font-serif text-base font-semibold text-[#120E0B]">
                    {review.author}
                  </p>
                  <p className="text-xs font-medium text-[#C8A27B]">
                    {review.role}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LOCATION & HOURS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-card overflow-hidden p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-6">
                <div className="space-y-1.5">
                  <p className="script-accent">Find Us in Aliganj</p>
                  <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#120E0B] sm:text-4xl">
                    Location, Hours &amp; Instant Reservations
                  </h2>
                </div>
                <address className="space-y-4 not-italic text-sm leading-relaxed text-[#1C1612]/85">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-1 h-5 w-5 shrink-0 text-[#C8A27B]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#120E0B]">
                        Exact Street Address
                      </p>
                      <p>{BUSINESS_INFO.fullAddress}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-1 h-5 w-5 shrink-0 text-[#C8A27B]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#120E0B]">
                        Opening Hours
                      </p>
                      <p>{BUSINESS_INFO.openingHours}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-1 h-5 w-5 shrink-0 text-[#C8A27B]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#120E0B]">
                        Phone &amp; WhatsApp
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-semibold text-[#120E0B] underline decoration-[#C8A27B] underline-offset-4 transition-colors hover:text-[#1C1612]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </address>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={BUSINESS_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Book via WhatsApp
                  </a>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <MapPin className="h-4 w-4 text-[#C8A27B]" aria-hidden="true" />
                    Google Maps Directions
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#C8A27B]/30 bg-[#F5EFE6]">
                  <iframe
                    title="Cafe Perch Aliganj Lucknow Google Map"
                    src={BUSINESS_INFO.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-80 w-full border-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ SECTION */}
      <section className="mx-auto max-w-4xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 space-y-1.5 text-center">
            <p className="script-accent">Frequently Asked Questions</p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#120E0B] sm:text-4xl">
              Everything to Know Before You Visit Cafe Perch
            </h2>
          </div>
        </Reveal>

        <FaqAccordion />
      </section>
    </>
  );
}
