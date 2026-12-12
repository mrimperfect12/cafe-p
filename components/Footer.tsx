import Link from "next/link";
import { Clock, Coffee, ExternalLink, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-[#D9C3B0]/10 bg-[#120E0B]/85 backdrop-blur-xl pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & SEO Summary */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 transition-transform duration-200 active:scale-[0.98]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C8A27B]/40 bg-[#1C1612]/80 text-[#C8A27B]">
                <Coffee className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-serif text-xl font-semibold tracking-tight text-[#F5EFE6]">
                {BUSINESS_INFO.name}
              </span>
            </Link>
            <p className="script-accent text-2xl">Artisanal Roastery &amp; Garden</p>
            <p className="text-sm leading-relaxed text-[#BCA896]">
              Rated among the{" "}
              <strong className="text-[#F5EFE6]">Best Cafe in Lucknow</strong>{" "}
              destinations for{" "}
              <strong className="text-[#F5EFE6]">
                Specialty Coffee in Lucknow
              </strong>
              , all-day artisanal plates, and starlit garden hangouts in Sector
              J, Aliganj.
            </p>
            <p className="text-xs font-medium text-[#D9C3B0]">
              {BUSINESS_INFO.category}
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h2 className="font-serif text-lg font-semibold tracking-tight text-[#F5EFE6]">
              Explore Cafe Perch
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#BCA896]">
              <li>
                <Link
                  href="/"
                  className="transition-colors duration-200 hover:text-[#C8A27B]"
                >
                  Home — Cafe Perch Lucknow
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="transition-colors duration-200 hover:text-[#C8A27B]"
                >
                  Specialty Coffee &amp; Bakery Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors duration-200 hover:text-[#C8A27B]"
                >
                  Our Story &amp; Quality Standards
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="transition-colors duration-200 hover:text-[#C8A27B]"
                >
                  Ambience &amp; Courtyard Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors duration-200 hover:text-[#C8A27B]"
                >
                  Table Reservations &amp; Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Exact NAP Details */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg font-semibold tracking-tight text-[#F5EFE6]">
              Visit Us in Aliganj, Lucknow
            </h2>
            <address className="mt-4 space-y-3 not-italic text-sm text-[#BCA896]">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A27B]"
                  aria-hidden="true"
                />
                <span>{BUSINESS_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#C8A27B]"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-medium text-[#F5EFE6] transition-colors hover:text-[#C8A27B]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <span className="text-[#D9C3B0]/40">|</span>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#C8A27B] transition-colors hover:text-[#F5EFE6]"
                >
                  WhatsApp Chat
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock
                  className="h-4 w-4 shrink-0 text-[#C8A27B]"
                  aria-hidden="true"
                />
                <span>{BUSINESS_INFO.openingHours}</span>
              </div>
              <div className="pt-1">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8A27B] transition-colors hover:text-[#F5EFE6]"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#D9C3B0]/10 pt-6 text-xs text-[#BCA896] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}, Lucknow, Uttar
            Pradesh. All rights reserved.
          </p>
          <p className="text-[#D9C3B0]">
            Artisanal Bakery and Cafe Lucknow • Best Hangout Cafe in Aliganj
            Lucknow
          </p>
        </div>
      </div>
    </footer>
  );
}
