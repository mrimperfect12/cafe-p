import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Coffee, MessageCircle, Sparkles } from "lucide-react";
import { HeroReveal, Reveal } from "@/components/MotionPrimitives";
import { MENU_CATEGORIES } from "@/lib/menu-data";
import { buildPageMetadata } from "@/lib/seo";
import { BUSINESS_INFO, CAFE_PHOTOS } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Menu | Specialty Coffee & Bakery — Cafe Perch Lucknow",
  description:
    "Explore Cafe Perch Lucknow's menu: specialty coffee, cold brews, all-day breakfast, artisanal bites, and eggless desserts in Aliganj. Reserve a table!",
  path: "/menu",
  image: "/images/cafe-perch-noodles-menu.webp",
});

export default function MenuPage() {
  const noodlesPhoto = CAFE_PHOTOS[3];
  const icedPhoto = CAFE_PHOTOS[2];

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      {/* Page Header */}
      <section className="glass-card p-6 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <HeroReveal delay={0.04} className="space-y-3">
              <p className="script-accent">Artisanal Selections</p>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A27B]/35 bg-[#F5EFE6]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1C1612]">
                <Coffee className="h-3.5 w-3.5 text-[#C8A27B]" aria-hidden="true" />
                Curated Cafe Perch Menu
              </div>
            </HeroReveal>

            <HeroReveal delay={0.12}>
              <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#120E0B] sm:text-5xl">
                Specialty Coffee, All-Day Breakfast &amp; Artisanal Bakery Menu
                in Lucknow
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.2}>
              <p className="text-base leading-relaxed text-[#1C1612]/85">
                From precision-pulled 100% Arabica espressos and 18-hour cold
                brews to comforting wok-tossed noodles, wood-fired flatbreads,
                and freshly baked eggless cheesecakes — every item at{" "}
                <strong className="text-[#120E0B]">Cafe Perch Lucknow</strong> is
                prepared fresh to order.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.28}>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {MENU_CATEGORIES.map((category) => (
                  <a
                    key={category.id}
                    href={`#${category.id}`}
                    className="rounded-xl border border-[#C8A27B]/30 bg-[#F5EFE6]/80 px-3.5 py-2 text-xs font-semibold text-[#1C1612] transition-all duration-300 hover:border-[#C8A27B] hover:bg-[#D9C3B0]/40 hover:text-[#120E0B] active:scale-[0.98]"
                  >
                    {category.title}
                  </a>
                ))}
              </div>
            </HeroReveal>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <HeroReveal delay={0.16}>
              <div className="group overflow-hidden rounded-2xl border border-[#C8A27B]/25">
                <Image
                  src={icedPhoto.src}
                  width={icedPhoto.width}
                  height={icedPhoto.height}
                  alt={icedPhoto.alt}
                  sizes="(max-width: 1024px) 45vw, 20vw"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </HeroReveal>
            <HeroReveal delay={0.24}>
              <div className="group overflow-hidden rounded-2xl border border-[#C8A27B]/25">
                <Image
                  src={noodlesPhoto.src}
                  width={noodlesPhoto.width}
                  height={noodlesPhoto.height}
                  alt={noodlesPhoto.alt}
                  sizes="(max-width: 1024px) 45vw, 20vw"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <div className="mt-14 space-y-16">
        {MENU_CATEGORIES.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="scroll-mt-24 space-y-6"
          >
            <Reveal>
              <div className="border-b border-[#C8A27B]/25 pb-4">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#120E0B] sm:text-3xl">
                  {category.title}
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-[#1C1612]/80">
                  {category.subtitle}
                </p>
              </div>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-2">
              {category.items.map((item, itemIdx) => (
                <Reveal key={item.id} delay={itemIdx * 0.08} className="flex">
                  <article className="glass-card-interactive flex w-full flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-serif text-xl font-semibold tracking-tight text-[#120E0B]">
                          {item.name}
                        </h3>
                        <span className="shrink-0 rounded-xl border border-[#C8A27B]/45 bg-[#D9C3B0]/35 px-3 py-1 font-sans text-base font-bold text-[#120E0B]">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#1C1612]/80">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#C8A27B]/20 pt-3">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                            tag === "Chef Special"
                              ? "border border-[#C8A27B] bg-[#C8A27B]/25 text-[#120E0B]"
                              : "border border-[#C8A27B]/30 bg-[#F5EFE6]/80 text-[#1C1612]"
                          }`}
                        >
                          {tag === "Chef Special" && (
                            <Sparkles className="h-3 w-3 text-[#C8A27B]" aria-hidden="true" />
                          )}
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Bottom CTA */}
      <Reveal>
        <section className="mt-16 glass-card p-6 text-center sm:p-10">
          <p className="script-accent">Evening &amp; All-Day Dining</p>
          <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#120E0B] sm:text-3xl">
            Craving Specialty Coffee in Lucknow Tonight?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#1C1612]/85">
            Drop by {BUSINESS_INFO.fullAddress} ({BUSINESS_INFO.openingHours})
            or reserve your courtyard table in seconds.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order / Reserve on WhatsApp
            </a>
            <Link href="/contact" className="btn-secondary">
              Book a Group Table
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
