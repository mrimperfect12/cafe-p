"use client";

import { useState } from "react";
import Image from "next/image";
import type { CafePhoto } from "@/lib/site-config";
import { Reveal } from "@/components/MotionPrimitives";

const FILTER_CATEGORIES = [
  "All",
  "Courtyard",
  "Ambience",
  "Coffee & Drinks",
  "Artisanal Food",
] as const;

type FilterCategory = (typeof FILTER_CATEGORIES)[number];

export function GalleryGrid({ photos }: { photos: CafePhoto[] }) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter Cafe Perch gallery photos"
        className="flex flex-wrap items-center gap-2.5"
      >
        {FILTER_CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 active:scale-[0.98] sm:text-sm ${
                isSelected
                  ? "bg-[#C8A27B] text-[#120E0B] shadow-[0_6px_20px_rgba(200,162,123,0.3)]"
                  : "border border-[#C8A27B]/30 bg-[#F5EFE6]/75 text-[#1C1612] hover:border-[#C8A27B] hover:text-[#120E0B]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => {
          const isVisible =
            activeCategory === "All" || photo.category === activeCategory;
          return (
            <Reveal
              key={photo.id}
              delay={index * 0.08}
              className={isVisible ? "flex" : "hidden"}
            >
              <article className="glass-card-interactive group flex w-full flex-col overflow-hidden">
                <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#C8A27B]/20 bg-[#120E0B]">
                  <Image
                    src={photo.src}
                    width={photo.width}
                    height={photo.height}
                    alt={photo.alt}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-[#C8A27B]/45 bg-[#120E0B]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C8A27B] backdrop-blur-md">
                    {photo.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="font-serif text-xl font-semibold tracking-tight text-[#120E0B]">
                      {photo.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#1C1612]/80">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
