import {
  Car,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { HeroReveal, Reveal } from "@/components/MotionPrimitives";
import { buildPageMetadata } from "@/lib/seo";
import { BUSINESS_INFO } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Contact & Table Booking | Cafe Perch Aliganj Lucknow",
  description:
    "Reserve a table at Cafe Perch, B-34 Sector J Aliganj, Lucknow. Call 078809 31148, chat on WhatsApp, or get Google Maps directions. Open 11 AM–11 PM daily!",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      {/* Header */}
      <section className="glass-card mb-10 p-6 sm:p-10">
        <div className="max-w-3xl space-y-4">
          <HeroReveal delay={0.04} className="space-y-3">
            <p className="script-accent">Reservations &amp; Events</p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A27B]/35 bg-[#F5EFE6]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1C1612]">
              <MapPin className="h-3.5 w-3.5 text-[#C8A27B]" aria-hidden="true" />
              Table Reservations &amp; Event Inquiries
            </div>
          </HeroReveal>

          <HeroReveal delay={0.12}>
            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#120E0B] sm:text-5xl">
              Visit &amp; Book a Table at Cafe Perch — Specialty Cafe in
              Aliganj, Lucknow
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.2}>
            <p className="text-base leading-relaxed text-[#1C1612]/85">
              Planning a quiet work afternoon, a coffee date, or a group
              celebration at the{" "}
              <strong className="text-[#120E0B]">
                Best Hangout Cafe in Aliganj Lucknow
              </strong>
              ? Send your booking inquiry below or reach us instantly on
              WhatsApp.
            </p>
          </HeroReveal>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Form */}
        <section className="lg:col-span-7" aria-label="Table Booking Form">
          <Reveal>
            <ContactForm />
          </Reveal>
        </section>

        {/* Direct Contact & Location Details */}
        <aside className="space-y-6 lg:col-span-5">
          <Reveal delay={0.08}>
            <div className="glass-card space-y-5 p-6 sm:p-7">
              <div className="space-y-1">
                <p className="script-accent text-2xl">Visit Us Daily</p>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#120E0B]">
                  Direct Contact &amp; Hours
                </h2>
              </div>

              <address className="space-y-4 not-italic text-sm text-[#1C1612]/85">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A27B]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#120E0B]">Address</p>
                    <p className="mt-0.5 leading-relaxed">
                      {BUSINESS_INFO.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A27B]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#120E0B]">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-0.5 inline-block font-semibold text-[#120E0B] underline decoration-[#C8A27B] underline-offset-4 transition-colors hover:text-[#1C1612]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A27B]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#120E0B]">
                      Opening Hours
                    </p>
                    <p className="mt-0.5">{BUSINESS_INFO.openingHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Car
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A27B]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#120E0B]">
                      Parking &amp; Landmark
                    </p>
                    <p className="mt-0.5 leading-relaxed">
                      Located right next to Kapda Kothi in Sector J, Aliganj
                      with easy two-wheeler and car street parking outside the
                      cafe.
                    </p>
                  </div>
                </div>
              </address>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1"
                >
                  <ExternalLink
                    className="h-4 w-4 text-[#C8A27B]"
                    aria-hidden="true"
                  />
                  Google Maps
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="glass-card overflow-hidden p-3">
              <div className="overflow-hidden rounded-xl border border-[#C8A27B]/30 bg-[#F5EFE6]">
                <iframe
                  title="Cafe Perch Aliganj Lucknow Location Map"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0"
                />
              </div>
            </div>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
