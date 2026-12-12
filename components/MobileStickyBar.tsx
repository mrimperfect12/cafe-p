import Link from "next/link";
import { Coffee, MapPin, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/site-config";

export function MobileStickyBar() {
  return (
    <div
      role="region"
      aria-label="Quick Cafe Actions"
      className="fixed inset-x-0 bottom-0 z-40 glass-mobile-bar px-3 py-2.5 md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <Link
          href="/menu"
          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[#C8A27B]/30 bg-[#F5EFE6]/80 px-2 py-2 text-[11px] font-semibold text-[#120E0B] transition-all duration-200 hover:border-[#C8A27B] active:scale-[0.98]"
        >
          <Coffee className="h-4 w-4 text-[#C8A27B]" aria-hidden="true" />
          <span>View Menu</span>
        </Link>

        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[#C8A27B]/30 bg-[#F5EFE6]/80 px-2 py-2 text-[11px] font-semibold text-[#120E0B] transition-all duration-200 hover:border-[#C8A27B] active:scale-[0.98]"
        >
          <MapPin className="h-4 w-4 text-[#C8A27B]" aria-hidden="true" />
          <span>Directions</span>
        </a>

        <a
          href={BUSINESS_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-[#C8A27B] px-2 py-2 text-[11px] font-semibold text-[#120E0B] shadow-[0_6px_20px_rgba(200,162,123,0.3)] transition-all duration-200 hover:bg-[#D9C3B0] active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4 text-[#120E0B]" aria-hidden="true" />
          <span>Book / Chat</span>
        </a>
      </div>
    </div>
  );
}
