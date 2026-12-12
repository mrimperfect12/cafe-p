"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee, MapPin, Menu, X } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/site-config";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 glass-nav">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-xl transition-transform duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A27B]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8A27B]/50 bg-[#120E0B] text-[#C8A27B] shadow-[0_6px_18px_rgba(18,14,11,0.16)] transition-all duration-300 group-hover:bg-[#1C1612] group-hover:shadow-[0_8px_22px_rgba(200,162,123,0.28)]">
            <Coffee className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-lg font-semibold tracking-tight text-[#120E0B] sm:text-xl">
              {BUSINESS_INFO.name}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C8A27B]">
              Aliganj • Lucknow
            </span>
          </span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`nav-link-slide active:scale-[0.98] ${
                  isActive
                    ? "font-semibold text-[#120E0B] after:scale-x-100"
                    : "text-[#1C1612]/80"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#C8A27B]/35 bg-[#F5EFE6]/80 px-3.5 py-2 text-xs font-semibold text-[#120E0B] transition-all duration-300 hover:border-[#C8A27B] hover:bg-[#D9C3B0]/40 active:scale-[0.98]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#C8A27B]" aria-hidden="true" />
            Directions
          </a>
          <Link href="/contact" className="btn-primary py-2.5 px-5 text-xs sm:text-sm">
            Book a Table
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-xl border border-[#C8A27B]/35 bg-[#F5EFE6]/80 p-2.5 text-[#120E0B] transition-all duration-200 hover:border-[#C8A27B] active:scale-[0.98] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`border-t border-[#C8A27B]/20 bg-[#F5EFE6]/95 backdrop-blur-xl md:hidden ${
          mobileOpen ? "block" : "hidden"
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${
                  isActive
                    ? "border border-[#C8A27B]/50 bg-[#D9C3B0]/35 font-semibold text-[#120E0B]"
                    : "text-[#1C1612]/80 hover:bg-[#D9C3B0]/25 hover:text-[#120E0B]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="mt-2 grid grid-cols-2 gap-2.5 border-t border-[#C8A27B]/20 pt-3">
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary py-2.5 text-xs"
            >
              Get Directions
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-primary py-2.5 text-xs"
            >
              Book a Table
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
