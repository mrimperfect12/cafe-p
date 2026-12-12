import Link from "next/link";
import { ArrowRight, Camera, MapPin } from "lucide-react";
import { GalleryGrid } from "@/components/GalleryGrid";
import { HeroReveal } from "@/components/MotionPrimitives";
import { buildPageMetadata } from "@/lib/seo";
import { BUSINESS_INFO, CAFE_PHOTOS } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Gallery | Ambience & Coffee Photos — Cafe Perch Lucknow",
  description:
    "Browse photos of Cafe Perch Lucknow: starlit courtyard seating, floral wall murals, whipped iced coffee, and artisanal plates in Aliganj. Book your table!",
  path: "/gallery",
  image: "/images/cafe-perch-courtyard-mural.webp",
});

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <section className="glass-card mb-12 p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-4">
            <HeroReveal delay={0.04} className="space-y-3">
              <p className="script-accent">Captured Moments</p>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A27B]/35 bg-[#F5EFE6]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1C1612]">
                <Camera className="h-3.5 w-3.5 text-[#C8A27B]" aria-hidden="true" />
                Real Moments at B-34, Sector J
              </div>
            </HeroReveal>

            <HeroReveal delay={0.12}>
              <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#120E0B] sm:text-5xl">
                Inside Cafe Perch Lucknow — Ambience, Coffee &amp; Courtyard
                Gallery
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.2}>
              <p className="text-base leading-relaxed text-[#1C1612]/85">
                Step inside our sunlit indoor lounge, hand-painted courtyard
                mural, fairy-lit garden tables, and freshly crafted plates at{" "}
                <strong className="text-[#120E0B]">Cafe Perch Lucknow</strong>.
              </p>
            </HeroReveal>
          </div>

          <HeroReveal delay={0.24}>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <MapPin className="h-4 w-4 text-[#C8A27B]" aria-hidden="true" />
                Directions
              </a>
              <Link href="/contact" className="btn-primary">
                Book This Vibe
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </HeroReveal>
        </div>
      </section>

      <section aria-label="Cafe Perch Photo Gallery">
        <GalleryGrid photos={CAFE_PHOTOS} />
      </section>
    </div>
  );
}
