"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { CaretLeft, CaretRight, Play, Star } from "@phosphor-icons/react/dist/ssr";

import type { TestimonialVideoOverride } from "@/components/sections/testimonials";
import { Container } from "@/components/ui/layout";

type ReelItem = {
  id: string;
  tag: string;
  author: string;
  role: string;
  quote: string;
  stars?: number;
  posterSrc?: string;
  videoUrl?: string;
};

const BASE_REELS: ReelItem[] = [
  {
    id: "reel-anit",
    tag: "Member Reel",
    author: "Anit Shakya",
    role: "Public Speaking • The Bookwishes Club",
    quote:
      "Well-structured, engaging sessions full of practical exercises that transformed my stage confidence.",
    stars: 5,
  },
  {
    id: "reel-bivan",
    tag: "Member Reel",
    author: "Bivan Tulachan",
    role: "Articulation Cohort • The Bookwishes Club",
    quote:
      "Improved my speaking ability and made me confident speaking clearly in front of any room.",
    stars: 5,
  },
  {
    id: "reel-chandani",
    tag: "Member Reel",
    author: "Chandani Shah",
    role: "Self-Development • The Bookwishes Club",
    quote:
      "Joining these classes was one of the best decisions I have made—gained real, lasting confidence.",
    stars: 5,
  },
  {
    id: "reel-nirakar",
    tag: "Member Reel",
    author: "Nirakar God",
    role: "Mindset & Presence • The Bookwishes Club",
    quote:
      "Gave me a clear vision of how to handle high-pressure situations with calm conviction.",
    stars: 5,
  },
  {
    id: "reel-hardrock",
    tag: "Client Case Reel",
    author: "Hard Rock Hotel India",
    role: "Hospitality Launch • Business Doctor",
    quote:
      "Supported pre-opening readiness, departmental SOPs, and service standards from the ground up.",
  },
  {
    id: "reel-citymall",
    tag: "Client Case Reel",
    author: "CityMall",
    role: "Commercial Retail • Business Doctor",
    quote:
      "Led pre-opening operational architecture, tenant coordination workflows, and facility systems.",
  },
  {
    id: "reel-siddharth",
    tag: "Leadership Reel",
    author: "Siddharth Hospitality",
    role: "Executive Alignment • Leaders & Teams",
    quote:
      "Aligned property heads and managers around clear decision rights and cross-team ownership.",
  },
];

function resolveReelEmbed(rawUrl?: string): {
  embedUrl: string;
  isDirectVideo: boolean;
} | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.includes("youtube.com")) {
      const shortsMatch = parsed.pathname.match(/^\/shorts\/([^/?]+)/);
      if (shortsMatch?.[1]) {
        return {
          embedUrl: `https://www.youtube.com/embed/${shortsMatch[1]}?autoplay=1&rel=0`,
          isDirectVideo: false,
        };
      }
      const v = parsed.searchParams.get("v");
      if (v) {
        return {
          embedUrl: `https://www.youtube.com/embed/${v}?autoplay=1&rel=0`,
          isDirectVideo: false,
        };
      }
      if (parsed.pathname.startsWith("/embed/")) {
        return {
          embedUrl: `${trimmed}${trimmed.includes("?") ? "&" : "?"}autoplay=1`,
          isDirectVideo: false,
        };
      }
    }
    if (parsed.hostname === "youtu.be") {
      const id = parsed.pathname.slice(1).split("/")[0];
      if (id) {
        return {
          embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
          isDirectVideo: false,
        };
      }
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      if (id && /^\d+$/.test(id)) {
        return {
          embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1`,
          isDirectVideo: false,
        };
      }
    }
  } catch {
    // Fall through to direct file check
  }

  return {
    embedUrl: trimmed,
    isDirectVideo: /\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed),
  };
}

export function TestimonialReels({
  videoOverrides,
}: {
  videoOverrides?: TestimonialVideoOverride[];
} = {}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const dragState = useRef<{
    active: boolean;
    startX: number;
    scrollLeft: number;
    moved: boolean;
  }>({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const reels: ReelItem[] = BASE_REELS.map((reel, idx) => {
    const override = videoOverrides?.[idx];
    if (!override) return reel;
    return {
      ...reel,
      posterSrc: override.src?.trim() || reel.posterSrc,
      videoUrl: override.videoUrl?.trim() || reel.videoUrl,
    };
  });

  const updateScrollBounds = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateScrollBounds();
    const ro = new ResizeObserver(updateScrollBounds);
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateScrollBounds]);

  const scrollByCards = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 560, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="testimonial-reels-heading"
      className="border-b border-hairline bg-canvas py-12 sm:py-16"
    >
      <Container>
        {/* Header Row + Scroll Arrows */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <p className="eyebrow">Stories &amp; Reels</p>
            <h2
              id="testimonial-reels-heading"
              className="text-display-3 leading-tight text-ink"
            >
              Real transformations, in 60 seconds.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              disabled={!canScrollLeft}
              aria-label="Scroll testimonial reels left"
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-surface text-ink transition-all duration-200 hover:border-ink hover:bg-sunk active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <CaretLeft weight="bold" className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              disabled={!canScrollRight}
              aria-label="Scroll testimonial reels right"
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-surface text-ink transition-all duration-200 hover:border-ink hover:bg-sunk active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <CaretRight weight="bold" className="size-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable 9:16 Reels Track */}
        <div
          ref={scrollerRef}
          onScroll={updateScrollBounds}
          onMouseDown={(e) => {
            const el = scrollerRef.current;
            if (!el) return;
            dragState.current = {
              active: true,
              startX: e.pageX - el.offsetLeft,
              scrollLeft: el.scrollLeft,
              moved: false,
            };
          }}
          onMouseLeave={() => {
            dragState.current.active = false;
          }}
          onMouseUp={() => {
            dragState.current.active = false;
          }}
          onMouseMove={(e) => {
            const el = scrollerRef.current;
            if (!el || !dragState.current.active) return;
            const x = e.pageX - el.offsetLeft;
            const walk = x - dragState.current.startX;
            if (Math.abs(walk) > 6) {
              dragState.current.moved = true;
              el.scrollLeft = dragState.current.scrollLeft - walk;
            }
          }}
          className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 select-none sm:mt-8 sm:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reels.map((reel, index) => {
            const resolved = resolveReelEmbed(reel.videoUrl);
            const isPlaying = playingId === reel.id && Boolean(resolved);

            return (
              <article
                key={reel.id}
                className="group relative aspect-[9/16] w-[224px] shrink-0 snap-start overflow-hidden rounded-2xl border border-hairline bg-[#060911] shadow-[0_18px_40px_-16px_rgba(11,23,48,0.28)] sm:w-[248px] md:w-[264px]"
              >
                {isPlaying && resolved ? (
                  resolved.isDirectVideo ? (
                    <video
                      src={resolved.embedUrl}
                      controls
                      autoPlay
                      playsInline
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <iframe
                      src={resolved.embedUrl}
                      title={`${reel.author} testimonial reel`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  )
                ) : (
                  <>
                    {/* Optional custom poster image if uploaded in CMS */}
                    {reel.posterSrc ? (
                      <Image
                        src={reel.posterSrc}
                        alt={`${reel.author} — ${reel.role}`}
                        fill
                        sizes="264px"
                        className="object-cover opacity-80 transition-transform duration-500 ease-brand group-hover:scale-[1.03]"
                      />
                    ) : (
                      /* Subtle dark ambient gradient for video placeholder */
                      <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{
                          background:
                            index % 2 === 0
                              ? "radial-gradient(circle at 50% 32%, rgba(59, 85, 230, 0.18) 0%, rgba(6, 9, 17, 0.96) 70%)"
                              : "radial-gradient(circle at 50% 32%, rgba(30, 58, 138, 0.22) 0%, rgba(6, 9, 17, 0.96) 70%)",
                        }}
                      />
                    )}

                    {/* Top Reel Progress Bar + Pill Badge */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-col gap-2.5 p-3.5">
                      <div className="h-0.5 w-full overflow-hidden rounded-full bg-white/15">
                        <div className="h-full w-1/3 rounded-full bg-white/55" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center rounded-full border border-white/12 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white/85 uppercase backdrop-blur-xs">
                          {reel.tag}
                        </span>
                        <span className="font-mono text-[10px] font-bold text-white/40">
                          0{index + 1}
                        </span>
                      </div>
                    </div>

                    {/* Center Video Play Trigger / Placeholder */}
                    {resolved ? (
                      <button
                        type="button"
                        aria-label={`Play ${reel.author} testimonial reel`}
                        onClick={() => {
                          if (!dragState.current.moved) setPlayingId(reel.id);
                        }}
                        className="absolute inset-0 z-10 flex cursor-pointer flex-col items-center justify-center gap-2 pb-16"
                      >
                        <span className="grid size-13 place-items-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition-transform duration-200 ease-brand group-hover:scale-110 group-hover:bg-[#3B55E6]">
                          <Play weight="fill" className="ml-0.5 size-5" />
                        </span>
                      </button>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 pb-16"
                      >
                        <span className="grid size-12 place-items-center rounded-full border border-white/12 bg-white/[0.06] text-white/45">
                          <Play weight="fill" className="ml-0.5 size-4" />
                        </span>
                        <span className="text-[10px] font-semibold tracking-widest text-white/35 uppercase">
                          Reel Placeholder
                        </span>
                      </div>
                    )}

                    {/* Bottom Reel Caption & Author Overlay */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col gap-2.5 bg-gradient-to-t from-black/95 via-black/75 to-transparent p-4 pt-12">
                      {reel.stars ? (
                        <div
                          className="flex items-center gap-0.5 text-amber-400"
                          aria-label={`${reel.stars} out of 5 stars`}
                        >
                          {[...Array(reel.stars)].map((_, s) => (
                            <Star key={s} weight="fill" className="size-3" />
                          ))}
                        </div>
                      ) : null}

                      <p className="line-clamp-3 text-xs leading-relaxed text-white/90">
                        &ldquo;{reel.quote}&rdquo;
                      </p>

                      <div className="flex items-center gap-2.5 border-t border-white/12 pt-2.5">
                        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#3B55E6] text-[11px] font-extrabold text-white">
                          {reel.author.charAt(0)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-white">
                            {reel.author}
                          </p>
                          <p className="truncate text-[10px] text-white/65">
                            {reel.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
