"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Play } from "@phosphor-icons/react/dist/ssr";

import { Container } from "@/components/ui/layout";
import { hero } from "@/lib/content";

const IGNORED_CMS_HEADLINES = new Set([
  "lokesh",
  "practical systems to lead, speak & transform",
  "systems to lead & speak with clarity",
]);

const IGNORED_CMS_LEDES = new Set([
  "18+ years turning operational chaos into self-running business systems through Business Doctor, and helping individuals conquer the stage through The Bookwishes Club.",
  "Sign up to receive Lokesh Rohilla's free operational diagnostic checklist and executive field notes.",
]);

function resolveVideoEmbed(rawUrl?: string): {
  embedUrl: string;
  isDirectVideo: boolean;
} | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.includes("youtube.com")) {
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
    // Fall through to direct video check
  }

  return {
    embedUrl: trimmed,
    isDirectVideo: /\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed),
  };
}

export function Hero({
  wordmark,
  lede,
  videoUrl,
}: {
  artworkSrc?: string;
  wordmark?: string;
  lede?: string;
  videoUrl?: string;
} = {}) {
  const [playing, setPlaying] = useState(false);

  const resolvedVideo = resolveVideoEmbed(videoUrl);

  const trimmedWordmark = wordmark?.trim();
  const useBlueprintHeadline =
    !trimmedWordmark || IGNORED_CMS_HEADLINES.has(trimmedWordmark.toLowerCase());

  const trimmedLede = lede?.trim();
  const finalLede =
    !trimmedLede || IGNORED_CMS_LEDES.has(trimmedLede) ? hero.lede : trimmedLede;

  return (
    <section
      aria-labelledby="hero-wordmark"
      className="relative isolate overflow-hidden border-b border-white/10 bg-[#080A0F] text-white"
    >
      {/* Subtle warm gold ambient glow + architectural blueprint wireframe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 16% 18%, rgba(213, 180, 110, 0.09) 0%, transparent 44%), radial-gradient(circle at 82% 50%, rgba(59, 95, 204, 0.08) 0%, transparent 48%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-[0.07] lg:w-3/5"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <Container className="relative z-10 flex min-h-[calc(100svh_-_var(--header-h))] items-center py-10 sm:py-14 lg:py-16">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.14fr_0.86fr] lg:items-stretch lg:gap-12 xl:gap-14">
          {/* Left Column: Business Blueprint Mockup */}
          <div id="hero-left-col" className="flex flex-col justify-between">
            <div className="flex flex-col items-start">
              {/* Gold Live Event Pill */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D5B46E]/30 bg-[#D5B46E]/[0.08] px-4 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-[#E6D5B8] uppercase shadow-[0_0_24px_rgba(213,180,110,0.12)] sm:text-xs">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full bg-[#D5B46E]"
                />
                <span>{hero.eyebrow}</span>
              </div>

              {/* Headline */}
              <h1
                id="hero-wordmark"
                style={{ fontFamily: "var(--font-sans)", fontWeight: 700 }}
                className="mt-6 text-[clamp(1.9rem,1.2rem+1.85vw,2.75rem)] leading-[1.12] tracking-[-0.025em] text-white"
              >
                {useBlueprintHeadline ? (
                  <>
                    <span className="block">The Business Blueprint:</span>
                    <span className="block">Build a Company That</span>
                    <span className="block">
                      <em
                        style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                        className="pr-1 text-[#D5B46E] italic"
                      >
                        Scales
                      </em>{" "}
                      Without Breaking You
                    </span>
                  </>
                ) : (
                  <span className="text-balance">{trimmedWordmark}</span>
                )}
              </h1>

              {/* Supporting Lede */}
              <p className="mt-5 max-w-[50ch] text-[0.95rem] leading-[1.62] text-[#94A3B8] sm:text-[1.05rem]">
                {finalLede}
              </p>

              {/* Primary Gold CTA + Outlined Agenda CTA */}
              <div className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center">
                <Link
                  href={hero.primary.href}
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[#D5B46E] px-6 text-[0.95rem] font-semibold text-[#0B0D12] shadow-[0_10px_28px_-8px_rgba(213,180,110,0.4)] transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:bg-[#E1C382] active:translate-y-0"
                >
                  <span>{hero.primary.label}</span>
                  <ArrowRight
                    aria-hidden="true"
                    weight="bold"
                    className="size-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5"
                  />
                </Link>

                <Link
                  href={hero.secondary.href}
                  aria-label={hero.secondary.ariaLabel}
                  className="inline-flex h-12 items-center justify-center rounded-[10px] border border-white/15 bg-white/[0.03] px-6 text-[0.95rem] font-medium text-white/90 transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.08] active:translate-y-0"
                >
                  {hero.secondary.label}
                </Link>
              </div>
            </div>

            {/* Scarcity & Inclusion Footnote */}
            <p className="mt-6 text-xs leading-relaxed text-[#64748B] sm:text-[0.8rem]">
              {hero.footnote}
            </p>
          </div>

          {/* Right Column: Flush-Aligned Video Placeholder Box */}
          <div className="flex w-full">
            <div
              data-asset-slot="Hero artwork"
              data-asset-spec={hero.artwork.spec}
              className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/12 bg-[#04060A] shadow-[0_24px_60px_-14px_rgba(0,0,0,0.75)] lg:aspect-auto lg:h-full lg:min-h-[400px]"
            >
              {resolvedVideo && playing ? (
                resolvedVideo.isDirectVideo ? (
                  <video
                    src={resolvedVideo.embedUrl}
                    controls
                    autoPlay
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <iframe
                    src={resolvedVideo.embedUrl}
                    title="The Business Blueprint Trailer"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                )
              ) : resolvedVideo ? (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="Play featured video"
                  className="group absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center bg-[#04060A]"
                >
                  <span className="grid size-16 place-items-center rounded-full border border-[#D5B46E]/35 bg-[#D5B46E]/15 text-[#E6D5B8] backdrop-blur-sm transition-transform duration-200 ease-brand group-hover:scale-110 group-hover:bg-[#D5B46E]/25">
                    <Play weight="fill" className="ml-0.5 size-6" />
                  </span>
                </button>
              ) : (
                <div
                  aria-label="Video placeholder"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#04060A]"
                >
                  <span className="grid size-14 place-items-center rounded-full border border-white/12 bg-white/[0.05] text-white/45">
                    <Play weight="fill" className="ml-0.5 size-5" />
                  </span>
                  <span className="text-xs font-semibold tracking-wider text-white/35 uppercase">
                    Video Coming Soon
                  </span>

                  {/* Subtle Frosted Authority Chip in Bottom-Left matching mockup */}
                  <div className="pointer-events-none absolute bottom-4 left-4 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-2.5 backdrop-blur-md">
                    <p className="text-base font-bold leading-none text-white">18+ Years</p>
                    <p className="mt-1 text-[11px] text-white/60">
                      Industry &amp; Turnaround Experience
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
