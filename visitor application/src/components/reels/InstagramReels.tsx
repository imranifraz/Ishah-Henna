"use client";

import { useRef } from "react";
import { Play } from "lucide-react";

const reels = [
  { id: 1, title: "Bridal Mehndi Night", views: "12.4K", gradient: "from-emerald/40 to-dark-forest" },
  { id: 2, title: "Cone Crafting ASMR", views: "8.7K", gradient: "from-olive-gold/40 to-emerald/30" },
  { id: 3, title: "Stain Transformation", views: "24.1K", gradient: "from-dark-forest to-emerald/50" },
  { id: 4, title: "Behind the Brand", views: "5.2K", gradient: "from-emerald/30 to-olive-gold/30" },
  { id: 5, title: "Henna Art Tutorial", views: "18.9K", gradient: "from-olive-gold/50 to-dark-forest" },
  { id: 6, title: "Wedding Day Reveal", views: "31.5K", gradient: "from-emerald/40 to-olive-gold/40" },
  { id: 7, title: "Organic Process", views: "7.3K", gradient: "from-dark-forest to-emerald/40" },
  { id: 8, title: "Client Reactions", views: "15.8K", gradient: "from-olive-gold/30 to-emerald/50" },
];

const duplicated = [...reels, ...reels];

export default function InstagramReels() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section id="reels" className="noise-overlay relative overflow-hidden bg-soft-beige text-dark-forest section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <span className="font-sans text-[11px] tracking-[0.4em] text-olive-gold uppercase">
              @ishahhenna
            </span>
            <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl">
              Follow the <span className="italic text-emerald">art</span>
            </h2>
          </div>
          <a
            href="https://instagram.com/ishahhenna"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 font-sans text-xs tracking-wider text-dark-forest/50 uppercase transition-colors hover:text-emerald md:flex"
            data-cursor="pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
            </svg>
            View Profile
          </a>
        </div>
      </div>

      <div className="relative">
        <div
          ref={scrollRef}
          className="scrollbar-hide flex gap-4 overflow-x-auto px-6 pb-4 md:px-10"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {reels.map((reel) => (
            <ReelCard key={reel.id} reel={reel} />
          ))}
        </div>

        {/* Auto-scrolling marquee row */}
        <div className="mt-4 overflow-hidden">
          <div className="marquee-track">
            {[...duplicated, ...duplicated].map((reel, i) => (
              <ReelCard key={`${reel.id}-${i}`} reel={reel} compact />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReelCard({
  reel,
  compact = false,
}: {
  reel: (typeof reels)[0];
  compact?: boolean;
}) {
  return (
    <div
      className={`group relative flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.02] ${
        compact ? "h-48 w-28" : "h-80 w-48 md:h-96 md:w-56"
      }`}
      style={{ scrollSnapAlign: "start" }}
      data-cursor="pointer"
    >
      <div
        className={`absolute inset-0 bg-gradient-to-b ${reel.gradient}`}
      />
      <div className="noise-overlay absolute inset-0" />

      {/* Play overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white-smoke/20 backdrop-blur-md">
          <Play className="h-5 w-5 fill-white-smoke text-white-smoke" />
        </div>
      </div>

      <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-dark-forest/80 to-transparent p-4">
        {!compact && (
          <p className="font-sans text-xs text-white-smoke">{reel.title}</p>
        )}
        <p className="font-sans text-[10px] text-white-smoke/50">{reel.views} views</p>
      </div>
    </div>
  );
}
