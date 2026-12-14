"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Buildings,
  CaretDown,
  CaretLeft,
  CaretRight,
  MapPin,
  Medal,
  MonitorPlay,
  Pause,
  Play,
  PlayCircle,
} from "@phosphor-icons/react/dist/ssr";

import { BusinessHealthChecker } from "@/components/pages/health-checker";
import type { TestimonialVideoOverride } from "@/components/sections/testimonials";
import {
  FAQ_ITEMS,
  FOUNDER_SECTION,
  REEL_ITEMS,
  REEL_TABS,
  resolveYouTubeEmbed,
  SUMMIT_EVENT,
  VIDEO_STORIES,
  type ReelCategory,
} from "@/components/sites/summit-landing/data";
import { SummitRegisterModal } from "@/components/sites/summit-landing/register-modal";
import { SummitAssistant } from "@/components/sites/summit-landing/summit-assistant";
import { clientLogos } from "@/lib/content";

type Props = {
  heroArtworkSrc?: string;
  heroVideoUrl?: string;
  meetPortraitSrc?: string;
  videoOverrides?: TestimonialVideoOverride[];
};

const TARGET_MS = new Date(SUMMIT_EVENT.targetIso).getTime();

function computeCountdown() {
  const diff = Math.max(0, TARGET_MS - Date.now());
  return {
    days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0"),
    hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
    mins: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0"),
    secs: String(Math.floor((diff / 1000) % 60)).padStart(2, "0"),
  };
}

export function SummitLandingPage({
  heroArtworkSrc = "/videos/summit-testimonial-cover.jpg",
  heroVideoUrl = "/videos/summit-testimonial.mp4",
  meetPortraitSrc = "/lokesh-hunger.png",
  videoOverrides = [],
}: Props) {
  const [modalOpen, setModalOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);

  useEffect(() => {
    const onOpenBooking = () => setModalOpen(true);
    window.addEventListener("summit:open-booking", onOpenBooking);
    return () => window.removeEventListener("summit:open-booking", onOpenBooking);
  }, []);

  useEffect(() => {
    if (!quizOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuizOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [quizOpen]);

  // Live countdown timer — deterministic SSR initial values updated on client mount
  const [countdown, setCountdown] = useState({
    days: "46",
    hours: "15",
    mins: "16",
    secs: "53",
  });

  useEffect(() => {
    setCountdown(computeCountdown());
    const id = setInterval(() => setCountdown(computeCountdown()), 1000);
    return () => clearInterval(id);
  }, []);

  // Hero Briefing video state
  const heroEmbed = resolveYouTubeEmbed(heroVideoUrl);
  const heroCoverSrc =
    heroVideoUrl === "/videos/summit-testimonial.mp4"
      ? "/videos/summit-testimonial-cover.jpg"
      : heroArtworkSrc || "/videos/summit-testimonial-cover.jpg";
  const [heroPlaying, setHeroPlaying] = useState(false);

  // Interactive Reel Tabs & Left-to-Right Swipeable Carousel
  const [activeTab, setActiveTab] = useState<ReelCategory>("all");
  const [playingReelId, setPlayingReelId] = useState<string | null>(null);
  const reelsTrackRef = useRef<HTMLDivElement>(null);
  const reelDragRef = useRef<{ dragging: boolean; startX: number; scrollLeft: number }>({
    dragging: false,
    startX: 0,
    scrollLeft: 0,
  });

  const visibleReels =
    activeTab === "all"
      ? REEL_ITEMS
      : REEL_ITEMS.filter((item) => item.category === activeTab);

  function handleSelectTab(tab: ReelCategory) {
    setActiveTab(tab);
    setPlayingReelId(null);
    reelsTrackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }

  function scrollReels(direction: number) {
    const track = reelsTrackRef.current;
    if (!track) return;
    const firstCard = track.querySelector("article");
    const step = firstCard ? firstCard.offsetWidth + 20 : 320;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  function onReelsMouseDown(e: React.MouseEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest("button")) return;
    const track = reelsTrackRef.current;
    if (!track) return;
    reelDragRef.current = {
      dragging: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
    };
  }

  function onReelsMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!reelDragRef.current.dragging) return;
    const track = reelsTrackRef.current;
    if (!track) return;
    const x = e.pageX - track.offsetLeft;
    const walk = x - reelDragRef.current.startX;
    if (Math.abs(walk) > 6) {
      e.preventDefault();
      track.scrollLeft = reelDragRef.current.scrollLeft - walk;
    }
  }

  function onReelsMouseEnd() {
    reelDragRef.current.dragging = false;
  }

  // Video Stories carousel & active card playback
  const reviewsTrackRef = useRef<HTMLDivElement>(null);
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);

  function scrollReviews(direction: number) {
    const track = reviewsTrackRef.current;
    if (!track) return;
    const firstCard = track.querySelector("article");
    const step = firstCard ? firstCard.offsetWidth + 24 : 460;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  // Summit Q&A accordion (first open by default)
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="summit-landing min-h-screen bg-white text-[#1A1C1C]">
      {/* ===================================================================
          BAND 1: STATEMENT HERO — 3-DAY BUSINESS SUMMIT + 16:9 VIDEO
         =================================================================== */}
      <section
        aria-labelledby="summit-hero-headline"
        data-a11y-rest="strip-gradients"
        className="relative overflow-hidden bg-white bg-gradient-to-b from-[#DAE2FF]/45 via-[#F5F7FA]/50 to-white"
      >
        <div className="hero-arch-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-10 sm:px-8 lg:pt-16">
          <div className="mb-8 flex flex-col items-center gap-6 text-center">
            {/* Dual Summit Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span
                role="status"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D0D7E2] bg-[#F5F7FA] px-4 py-1.5 text-xs font-semibold tracking-wider text-[#0453CD] uppercase"
              >
                {SUMMIT_EVENT.eyebrow} &bull; {SUMMIT_EVENT.dates}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D0D7E2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#434654]">
                <MapPin weight="regular" className="size-3.5 text-[#0453CD]" aria-hidden="true" />
                <span>{SUMMIT_EVENT.venue}</span>
              </span>
            </div>

            {/* Centered Display Headline & Lead */}
            <div className="flex max-w-4xl flex-col items-center gap-4">
              <h1
                id="summit-hero-headline"
                className="font-display text-[32px] leading-[38px] font-bold tracking-[-0.75px] text-balance text-[#1A1C1C] md:text-[56px] md:leading-[62px] md:tracking-[-1.5px]"
              >
                {SUMMIT_EVENT.headlineLead}
                <span className="text-[#0453CD]">{SUMMIT_EVENT.headlineAccent}</span>
              </h1>

              <p className="max-w-2xl text-lg leading-7 text-pretty text-[#434654]">
                Join Business Doctor{" "}
                <strong className="font-semibold text-[#1A1C1C]">Lokesh Rohilla</strong> live at{" "}
                <strong className="font-semibold text-[#1A1C1C]">
                  Kathmandu Marriott Hotel
                </strong>{" "}
                on <strong className="font-semibold text-[#1A1C1C]">Magh 15, 16 &amp; 17</strong>{" "}
                for three intensive days of operational diagnosis, systems architecture, and leadership alignment.
              </p>
            </div>

            {/* Centered Live Summit Countdown Timer */}
            <div className="inline-flex items-center justify-center rounded-xl border border-[#D0D7E2]/20 bg-[#0B0F17] px-6 py-5 shadow-lg sm:px-8 sm:py-6">
              <div
                id="summit-countdown"
                className="flex items-center justify-center gap-4 text-center md:gap-6"
                aria-label="Countdown to 3-Day Business Summit"
              >
                <div className="min-w-[52px]">
                  <span className="block font-display text-[28px] leading-[34px] font-bold tabular-nums text-[#F0F1F1] md:text-[40px] md:leading-[46px]">
                    {countdown.days}
                  </span>
                  <span className="mt-1 block text-[13px] leading-5 text-[#B8C0CE]">days</span>
                </div>
                <span className="mb-5 font-display text-2xl text-[#788296]" aria-hidden="true">
                  :
                </span>
                <div className="min-w-[52px]">
                  <span className="block font-display text-[28px] leading-[34px] font-bold tabular-nums text-[#F0F1F1] md:text-[40px] md:leading-[46px]">
                    {countdown.hours}
                  </span>
                  <span className="mt-1 block text-[13px] leading-5 text-[#B8C0CE]">hours</span>
                </div>
                <span className="mb-5 font-display text-2xl text-[#788296]" aria-hidden="true">
                  :
                </span>
                <div className="min-w-[52px]">
                  <span className="block font-display text-[28px] leading-[34px] font-bold tabular-nums text-[#F0F1F1] md:text-[40px] md:leading-[46px]">
                    {countdown.mins}
                  </span>
                  <span className="mt-1 block text-[13px] leading-5 text-[#B8C0CE]">minutes</span>
                </div>
                <span className="mb-5 font-display text-2xl text-[#788296]" aria-hidden="true">
                  :
                </span>
                <div className="min-w-[52px]">
                  <span className="block font-display text-[28px] leading-[34px] font-bold tabular-nums text-[#F0F1F1] md:text-[40px] md:leading-[46px]">
                    {countdown.secs}
                  </span>
                  <span className="mt-1 block text-[13px] leading-5 text-[#B8C0CE]">seconds</span>
                </div>
              </div>
            </div>

            {/* Primary Hero CTA */}
            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                data-open-register=""
                onClick={() => setModalOpen(true)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0052CC] px-8 py-4 text-sm font-semibold text-white shadow-md transition-colors duration-150 hover:bg-[#003D9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD] focus-visible:ring-offset-2"
              >
                <span>Book Now</span>
                <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
              </button>
              <p className="text-[13px] leading-5 text-[#434654]">
                Limited seats at Kathmandu Marriott Hotel. Magh 15, 16 &amp; 17.
              </p>
            </div>
          </div>

          {/* Full-Width 16:9 YouTube Ratio Summit Video */}
          <div
            data-asset-slot="Hero artwork"
            className="relative w-full overflow-hidden rounded-lg border border-[#D0D7E2] bg-[#0B0F17] shadow-xl"
          >
            <div
              className={`relative aspect-video w-full ${!heroPlaying ? "cursor-pointer" : ""}`}
              onClick={!heroPlaying ? () => setHeroPlaying(true) : undefined}
            >
              {heroPlaying && heroEmbed ? (
                heroEmbed.isDirectVideo ? (
                  <video
                    src={heroEmbed.embedUrl}
                    poster="/videos/summit-testimonial-cover.jpg"
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 h-full w-full bg-[#0B0F17] object-contain"
                  />
                ) : (
                  <iframe
                    src={heroEmbed.embedUrl}
                    title="Transforming a 21-Year-Old Brand — Client Transformation Story"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                )
              ) : (
                <>
                  {/* Full-bleed real video cover frame */}
                  <div className="absolute inset-0">
                    <Image
                      src={heroCoverSrc}
                      alt="Transforming a 21-Year-Old Brand — Business Doctor client case study"
                      fill
                      priority
                      sizes="(min-width: 1024px) 1080px, 100vw"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Editorial Overlay Copy — solid dark panels behind text for deterministic WCAG contrast */}
                  <div className="relative z-10 flex h-full flex-col justify-between p-3 text-left sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#003D9B] px-3 py-1 text-[10px] font-semibold tracking-wider text-white uppercase sm:gap-2 sm:px-4 sm:py-1.5 sm:text-xs">
                        <MonitorPlay weight="regular" className="size-3.5 sm:size-4" aria-hidden="true" />
                        <span>Client Transformation &bull; {SUMMIT_EVENT.briefingDuration}</span>
                      </span>
                    </div>

                    <div className="flex items-end justify-end gap-3 sm:justify-between sm:gap-4">
                      <div className="hidden rounded-lg bg-[#0B0F17] p-5 sm:block sm:max-w-lg">
                        <p className="mb-1 text-sm font-medium text-[#B2C5FF]">
                          Client Case Study &bull; Mandip Bhusal, Managing Director
                        </p>
                        <p className="mb-2.5 font-display text-[26px] leading-[32px] font-bold tracking-tight text-[#F0F1F1] md:text-[32px] md:leading-[38px]">
                          Transforming a 21-Year-Old Brand
                        </p>
                        <div className="inline-block rounded bg-white px-3 py-1 text-[#1A1C1C]">
                          <span className="font-headline text-xs font-semibold tracking-wider uppercase">
                            Systems &bull; Leadership &bull; Business Doctor
                          </span>
                        </div>
                      </div>

                      <button
                        id="hero-play-btn"
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setHeroPlaying((v) => !v);
                        }}
                        aria-label={
                          heroPlaying
                            ? "Pause Transforming a 21-Year-Old Brand video"
                            : "Play Transforming a 21-Year-Old Brand video"
                        }
                        className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0453CD] text-white shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-16 sm:w-16"
                      >
                        {heroPlaying ? (
                          <Pause weight="fill" className="size-5 sm:size-7" aria-hidden="true" />
                        ) : (
                          <Play weight="fill" className="ml-0.5 size-5 sm:size-7" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {!heroPlaying ? (
              <div
                onClick={() => setHeroPlaying(true)}
                className="cursor-pointer border-t border-white/10 bg-[#0B0F17] px-4 py-3 text-left sm:hidden"
              >
                <p className="text-[11px] font-medium text-[#B2C5FF]">
                  Client Case Study &bull; Mandip Bhusal, Managing Director
                </p>
                <p className="mt-0.5 font-display text-lg leading-snug font-bold text-[#F0F1F1]">
                  Transforming a 21-Year-Old Brand
                </p>
                <span className="mt-1.5 inline-block rounded bg-white px-2 py-0.5 font-headline text-[10px] font-semibold tracking-wider text-[#1A1C1C] uppercase">
                  Systems &bull; Leadership &bull; Business Doctor
                </span>
              </div>
            ) : null}

            {heroPlaying ? (
              <div
                id="hero-video-status"
                className="flex items-center justify-between border-t border-[#D0D7E2]/30 bg-[#003D9B] px-6 py-2.5 text-white"
              >
                <span className="text-xs font-semibold tracking-wider uppercase">
                  Playing: Transforming a 21-Year-Old Brand ({SUMMIT_EVENT.briefingDuration})
                </span>
                <button
                  type="button"
                  onClick={() => setHeroPlaying(false)}
                  className="cursor-pointer text-xs font-semibold underline underline-offset-4 hover:opacity-80"
                >
                  Close Video
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* ===================================================================
          BAND 2: ANIMATED LOGO MARQUEE STRIP
         =================================================================== */}
      <section
        aria-label="Organizations Lokesh Has Worked With"
        className="border-y border-[#D0D7E2] bg-[#F5F7FA] py-6"
      >
        <div className="mx-auto max-w-6xl px-6 text-center sm:px-8">
          <p className="text-xs font-semibold tracking-widest text-[#434654] uppercase">
            Organizations Lokesh Has Worked With
          </p>

          <div
            role="group"
            aria-label="Organizations Lokesh Rohilla has worked with"
            data-marquee=""
            data-a11y-rest="strip-filters"
            className="marquee mt-4 py-1"
          >
            <div className="marquee-track">
              {[false, true].map((hidden) => (
                <ul
                  key={hidden ? "dup" : "main"}
                  aria-hidden={hidden || undefined}
                  className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
                >
                  {clientLogos.map((logo) => {
                    const [wRaw, hRaw] = logo.spec.split("x");
                    const w = Number(wRaw) || 240;
                    const h = Number(hRaw) || 120;
                    return (
                      <li key={logo.name} className="group shrink-0">
                        <div
                          data-asset-slot="client-logo"
                          data-asset-spec={logo.spec}
                          title={logo.name}
                          className="flex h-14 w-32 items-center justify-center grayscale transition-[filter,transform] duration-300 group-hover:grayscale-0 motion-reduce:transition-none sm:w-36"
                        >
                          {logo.src ? (
                            <Image
                              src={logo.src}
                              alt={`${logo.name} logo`}
                              width={w}
                              height={h}
                              loading="eager"
                              className="h-auto max-h-12 w-auto max-w-full object-contain"
                            />
                          ) : (
                            <span className="text-xs font-bold tracking-tight text-[#434654]">
                              {logo.name}
                            </span>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          BAND 3: SWIPEABLE DIAGNOSTIC REELS CAROUSEL
         =================================================================== */}
      <section
        id="reels"
        aria-labelledby="reels-headline"
        data-a11y-rest="strip-gradients"
        className="subtle-dot-bg bg-white py-16"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-6 border-b border-[#D0D7E2] pb-6 md:flex-row md:items-end">
            <div>
              <p className="mb-1 text-xs font-semibold tracking-widest text-[#0453CD] uppercase">
                Field Notes In Motion
              </p>
              <h2
                id="reels-headline"
                className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
              >
                Diagnostic Reels
              </h2>
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              <p className="max-w-md text-[15px] leading-6 text-pretty text-[#434654] md:text-right">
                Short, unscripted breakdowns from operational turnarounds, pre-opening systems, and executive leadership engagements.
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollReels(-1)}
                  aria-label="Swipe reels left"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D0D7E2] bg-white text-[#1A1C1C] transition-colors duration-150 hover:bg-[#EEF2F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD]"
                >
                  <CaretLeft weight="bold" className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollReels(1)}
                  aria-label="Swipe reels right"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D0D7E2] bg-white text-[#1A1C1C] transition-colors duration-150 hover:bg-[#EEF2F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD]"
                >
                  <CaretRight weight="bold" className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Pill Category Tabs */}
          <div>
            <div
              role="tablist"
              aria-label="Reel categories"
              className="mb-8 flex flex-wrap items-center gap-2"
            >
              {REEL_TABS.map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls="reel-player-stage"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => handleSelectTab(tab.id)}
                    className={`cursor-pointer rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD] ${
                      selected
                        ? "bg-[#0052CC] text-white"
                        : "border border-[#D0D7E2] bg-white text-[#1A1C1C] hover:bg-[#F5F7FA]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Horizontal Left-to-Right Swipeable 9:16 Reels Track */}
            <div
              ref={reelsTrackRef}
              id="reel-player-stage"
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              tabIndex={0}
              onMouseDown={onReelsMouseDown}
              onMouseMove={onReelsMouseMove}
              onMouseUp={onReelsMouseEnd}
              onMouseLeave={onReelsMouseEnd}
              className="flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto pb-3 scroll-smooth select-none cursor-grab active:cursor-grabbing [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {visibleReels.map((reel) => {
                const isPlaying = playingReelId === reel.id;
                return (
                  <article
                    key={reel.id}
                    data-reel-item=""
                    className="w-[78%] max-w-[290px] shrink-0 snap-start sm:w-[280px] sm:max-w-none md:w-[300px]"
                  >
                    <div className="relative overflow-hidden rounded-lg border border-[#D0D7E2] bg-[#0B0F17] shadow-sm">
                      <div className="relative flex aspect-[9/16] w-full flex-col justify-between">
                        <Image
                          src={reel.imageSrc}
                          alt={`Diagnostic Reel: ${reel.title}`}
                          fill
                          loading="eager"
                          draggable={false}
                          sizes="(min-width: 768px) 300px, 78vw"
                          className="object-cover"
                        />

                        {/* Top Metadata Pills */}
                        <div className="relative z-10 flex items-center justify-between p-3.5">
                          <span className="rounded-full bg-[#003D9B] px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase">
                            {reel.categoryLabel}
                          </span>
                          <span className="rounded bg-[#0B0F17] px-2.5 py-1 text-xs font-semibold tabular-nums text-[#F0F1F1]">
                            {reel.duration}
                          </span>
                        </div>

                        {/* Bottom Solid Plate */}
                        <div className="relative z-10 mt-auto bg-[#0B0F17] p-4 text-[#F0F1F1]">
                          <div className="flex items-end justify-between gap-3">
                            <div className="min-w-0">
                              <h3 className="mb-1 font-headline text-lg leading-6 font-semibold text-[#F0F1F1]">
                                {reel.title}
                              </h3>
                              <p className="text-[13px] leading-5 text-pretty text-[#D0D7E2]">
                                {isPlaying
                                  ? `Playing reel (${reel.duration}) — ${reel.desc}`
                                  : reel.desc}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setPlayingReelId(isPlaying ? null : reel.id)}
                              aria-label={isPlaying ? `Pause ${reel.title}` : `Play ${reel.title}`}
                              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0453CD] text-white transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                              {isPlaying ? (
                                <Pause weight="fill" className="size-4" aria-hidden="true" />
                              ) : (
                                <Play weight="fill" className="ml-0.5 size-4" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          BAND 4: CLIENT & COHORT VIDEO STORIES
         =================================================================== */}
      <section
        id="reviews"
        aria-labelledby="reviews-headline"
        className="border-t border-[#D0D7E2] bg-[#F5F7FA] py-16"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-1 text-xs font-semibold tracking-widest text-[#0453CD] uppercase">
                Video Stories &amp; Client Outcomes
              </p>
              <h2
                id="reviews-headline"
                className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-balance text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
              >
                Stories From People &amp; Organizations I&apos;ve Worked With
              </h2>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => scrollReviews(-1)}
                aria-label="Scroll videos left"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D0D7E2] bg-white text-[#1A1C1C] transition-colors duration-150 hover:bg-[#EEF2F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD]"
              >
                <CaretLeft weight="bold" className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollReviews(1)}
                aria-label="Scroll videos right"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D0D7E2] bg-white text-[#1A1C1C] transition-colors duration-150 hover:bg-[#EEF2F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD]"
              >
                <CaretRight weight="bold" className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={reviewsTrackRef}
            role="region"
            aria-label="Client video stories"
            tabIndex={0}
            className="flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto pb-2 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {VIDEO_STORIES.map((story) => {
              const override =
                story.videoIndex !== undefined ? videoOverrides[story.videoIndex] : undefined;
              const embed = resolveYouTubeEmbed(override?.videoUrl);
              const isPlaying = activeStoryId === story.id;

              return (
                <article
                  key={story.id}
                  data-story-card=""
                  className="flex w-[86%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded border border-[#D0D7E2] bg-white sm:w-[68%] md:w-[45%]"
                >
                  <div>
                    <div className="relative aspect-video w-full overflow-hidden bg-[#0B0F17]">
                      {isPlaying && embed ? (
                        embed.isDirectVideo ? (
                          <video
                            src={embed.embedUrl}
                            controls
                            autoPlay
                            playsInline
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        ) : (
                          <iframe
                            src={embed.embedUrl}
                            title={story.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                            className="absolute inset-0 h-full w-full border-0"
                          />
                        )
                      ) : (
                        <>
                          <Image
                            src={override?.src || story.imageSrc}
                            alt={story.alt}
                            fill
                            loading="eager"
                            sizes="(min-width: 768px) 480px, 86vw"
                            className="object-cover object-center"
                          />
                          <div className="relative z-10 flex items-center justify-between p-3">
                            <span className="rounded-full bg-[#003D9B] px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase">
                              {story.badge}
                            </span>
                            <span className="rounded bg-[#0B0F17] px-2.5 py-1 text-xs font-semibold tabular-nums text-[#F0F1F1]">
                              {story.duration}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveStoryId(isPlaying ? null : story.id)
                            }
                            aria-label={`${isPlaying ? "Pause" : "Play"} video story on ${story.orgLabel}`}
                            className="absolute right-3 bottom-3 z-10 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#0453CD] text-white transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                          >
                            {isPlaying ? (
                              <Pause weight="fill" className="size-5" aria-hidden="true" />
                            ) : (
                              <Play weight="fill" className="ml-0.5 size-5" aria-hidden="true" />
                            )}
                          </button>
                        </>
                      )}
                    </div>

                    <div className="p-6">
                      <h3 className="mb-1 font-headline text-lg leading-6 font-semibold text-[#1A1C1C]">
                        {story.title}
                      </h3>
                      <p className="mb-2 text-[13px] font-medium text-[#0453CD]">
                        {story.orgLabel}
                      </p>
                      <p className="text-[13px] leading-5 text-pretty text-[#434654]">
                        {story.summary}
                      </p>
                    </div>
                  </div>

                  {/* Deep Navy Architectural Card Footer */}
                  <div className="flex items-center justify-between gap-4 bg-[#0D2B45] px-6 py-4 text-[#E9F1FF]">
                    <span className="text-xs font-semibold tracking-wider uppercase">
                      Case Video &bull; {isPlaying ? "Playing" : "Ready"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveStoryId(isPlaying ? null : story.id)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[#E9F1FF] underline underline-offset-4 hover:opacity-80"
                    >
                      <span>{isPlaying ? "Pause Video" : "Watch Video"}</span>
                      <PlayCircle weight="regular" className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          BAND 5: MID-PAGE ROYAL-BLUE DIAGNOSTIC CTA BAND
         =================================================================== */}
      <section
        id="diagnostic"
        aria-labelledby="diagnostic-headline"
        data-a11y-rest="strip-gradients"
        className="relative overflow-hidden border-y border-[#003D9B] bg-[#0052CC] bg-gradient-to-r from-[#003D9B] via-[#0052CC] to-[#0D2B45] py-8 text-white"
      >
        <div className="vip-dark-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-4 px-6 text-center sm:px-8">
          <h2
            id="diagnostic-headline"
            className="font-headline text-2xl leading-[30px] font-semibold tracking-[-0.25px] text-balance text-white"
          >
            Find out what is actually slowing your organization down.
          </h2>
          <button
            type="button"
            onClick={() => setQuizOpen(true)}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0052CC] shadow-md transition-colors duration-150 hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Take a Quiz</span>
            <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
          </button>
          <p className="text-[13px] leading-5 text-[#E9F1FF]">
            Start with a diagnostic conversation or take the 3-minute Business Health Check.
          </p>
        </div>
      </section>

      {/* ===================================================================
          BAND 6: ABOUT / BIO SPLIT SECTION
         =================================================================== */}
      <section
        id="about"
        aria-labelledby="founder-headline"
        data-a11y-rest="strip-gradients"
        className="subtle-dot-bg bg-white py-16"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-lg border border-[#D0D7E2] bg-[#F5F7FA] shadow-md">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={meetPortraitSrc || "/lokesh-hunger.png"}
                    alt="Lokesh Rohilla — Business Doctor"
                    fill
                    loading="eager"
                    sizes="(min-width: 768px) 420px, 100vw"
                    className="object-cover object-[22%_top]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 md:col-span-7">
              <div>
                <p className="mb-2 text-xs font-semibold tracking-widest text-[#0453CD] uppercase">
                  {FOUNDER_SECTION.eyebrow}
                </p>
                <h2
                  id="founder-headline"
                  className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-balance text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
                >
                  {FOUNDER_SECTION.headlineLead}
                  <span className="text-[#0453CD]">{FOUNDER_SECTION.headlineAccent}</span>
                </h2>
              </div>

              <p className="text-[15px] leading-6 text-pretty text-[#434654]">
                {FOUNDER_SECTION.bio}
              </p>

              <blockquote className="rounded-r border-l-2 border-[#0453CD] bg-[#F5F7FA] px-6 py-4">
                <p className="font-headline text-lg leading-6 font-semibold text-pretty text-[#1A1C1C]">
                  {FOUNDER_SECTION.quoteLead}
                  <span className="text-[#0453CD]">{FOUNDER_SECTION.quoteAccent}</span>
                </p>
              </blockquote>

              <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
                <div className="rounded-lg border border-[#D0D7E2] bg-[#F5F7FA] p-4">
                  <span className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded bg-[#DAE2FF] text-[#0052CC]">
                    <Medal weight="regular" className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mb-1 font-display text-2xl font-semibold text-[#0052CC]">
                    {FOUNDER_SECTION.stats[0].value}
                  </p>
                  <p className="text-xs font-semibold text-[#434654]">
                    {FOUNDER_SECTION.stats[0].label}
                  </p>
                </div>

                <div className="rounded-lg border border-[#D0D7E2] bg-[#F5F7FA] p-4">
                  <span className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded bg-[#DAE2FF] text-[#0052CC]">
                    <Buildings weight="regular" className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mb-1 font-display text-2xl font-semibold text-[#0052CC]">
                    {FOUNDER_SECTION.stats[1].value}
                  </p>
                  <p className="text-xs font-semibold text-[#434654]">
                    {FOUNDER_SECTION.stats[1].label}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          BAND 7: BOTTOM CONVERSION BAND (DARK ROUNDED CARD)
         =================================================================== */}
      <section
        id="contact"
        aria-labelledby="closing-summit-headline"
        className="border-t border-[#D0D7E2] bg-[#F5F7FA] px-6 py-16 sm:px-8"
      >
        <div
          data-a11y-rest="strip-gradients"
          className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 overflow-hidden rounded-lg bg-[#0B0F17] px-6 py-12 text-center text-[#F0F1F1] shadow-lg sm:px-8"
        >
          <div className="vip-dark-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <p className="relative z-10 text-xs font-semibold tracking-widest text-[#B2C5FF] uppercase">
            Kathmandu Marriott Hotel &bull; Magh 15, 16 &amp; 17
          </p>
          <h2
            id="closing-summit-headline"
            className="relative z-10 font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-balance text-[#F0F1F1] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
          >
            Reserve your seat for the 3-Day Business Summit.
          </h2>
          <p className="relative z-10 max-w-2xl text-lg leading-7 text-pretty text-[#D0D7E2]">
            Three days in person with Lokesh Rohilla&mdash;diagnostic frameworks, systems architecture, and executive alignment you can take straight back to your team.
          </p>
          <button
            type="button"
            data-open-register=""
            onClick={() => setModalOpen(true)}
            className="relative z-10 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B2C5FF] px-8 py-4 text-sm font-semibold text-[#1A1C1C] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2C5FF]"
          >
            <span>Book Now</span>
            <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* ===================================================================
          BAND 8: SUMMIT Q&A SECTION (SINGLE-COLUMN STACKED CARDS)
         =================================================================== */}
      <section
        id="faq"
        aria-labelledby="faq-headline"
        className="border-t border-[#D0D7E2] bg-white py-16"
      >
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-1 text-xs font-semibold tracking-widest text-[#0453CD] uppercase">
                Questions &amp; Answers
              </p>
              <h2
                id="faq-headline"
                className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
              >
                Summit Q&amp;A
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-6 text-pretty text-[#434654]">
              Everything you need to know before reserving your seat at Kathmandu Marriott Hotel.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded border transition-colors duration-150 ${
                    isOpen
                      ? "border-[#0052CC] bg-[#F5F7FA]"
                      : "border-[#D0D7E2] bg-white"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD]"
                  >
                    <span className="font-headline text-lg leading-6 font-semibold text-[#1A1C1C]">
                      {item.question}
                    </span>
                    <CaretDown
                      weight="bold"
                      aria-hidden="true"
                      className={`size-4 shrink-0 transition-transform duration-150 ${
                        isOpen ? "rotate-180 text-[#0453CD]" : "text-[#434654]"
                      }`}
                    />
                  </button>
                  {isOpen ? (
                    <div className="px-6 pb-6">
                      <p className="text-[15px] leading-6 text-pretty text-[#434654]">
                        {item.answer}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {quizOpen ? (
        <div
          id="quiz-modal"
          role="dialog"
          aria-modal="true"
          aria-label="3-Minute Business Health Check"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F17]/65 p-3 backdrop-blur-[2px] sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuizOpen(false);
          }}
        >
          <div className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-xl">
            <BusinessHealthChecker
              onClose={() => setQuizOpen(false)}
              onBookNow={() => {
                setQuizOpen(false);
                setModalOpen(true);
              }}
            />
          </div>
        </div>
      ) : null}

      <SummitRegisterModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <SummitAssistant />
    </div>
  );
}
