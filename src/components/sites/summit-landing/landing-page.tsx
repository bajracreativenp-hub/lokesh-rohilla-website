"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowSquareOut,
  CaretDown,
  CaretLeft,
  CaretRight,
  CornersOut,
  Pause,
  Play,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion } from "motion/react";

import { BusinessHealthChecker } from "@/components/pages/health-checker";
import type { TestimonialVideoOverride } from "@/components/sections/testimonials";
import {
  FAQ_ITEMS,
  FOUNDER_SECTION,
  HERO_VIDEO_1080P_URL,
  OFFICE_DETAILS,
  REEL_ITEMS,
  REEL_TABS,
  resolveYouTubeEmbed,
  SUMMIT_EVENT,
  VIDEO_STORIES,
  WHATSAPP_CONTACT_URL,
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

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function SummitLandingPage({
  heroArtworkSrc = "/videos/summit-testimonial-cover.jpg",
  heroVideoUrl = HERO_VIDEO_1080P_URL,
  meetPortraitSrc = "/lokesh-about.jpg",
  videoOverrides = [],
}: Props) {
  const reduceMotion = useReducedMotion();
  const [modalOpen, setModalOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);

  const revealProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.1 as const },
        transition: { duration: 0.44, ease: EASE_OUT },
      };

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

  // Hero 1080p Testimonial video state
  const heroEmbed = resolveYouTubeEmbed(heroVideoUrl);
  const heroCoverSrc =
    heroVideoUrl === HERO_VIDEO_1080P_URL
      ? "/videos/summit-testimonial-cover.jpg"
      : heroArtworkSrc || "/videos/summit-testimonial-cover.jpg";
  const [heroPlaying, setHeroPlaying] = useState(false);

  // Interactive Reel Tabs & Fullscreen Cinema Lightbox Player
  const [activeTab, setActiveTab] = useState<ReelCategory>("all");
  const [playingReelId, setPlayingReelId] = useState<string | null>(null);
  const reelsTrackRef = useRef<HTMLDivElement>(null);
  const lightboxVideoRef = useRef<HTMLVideoElement>(null);
  const reelDragRef = useRef<{ dragging: boolean; startX: number; scrollLeft: number }>({
    dragging: false,
    startX: 0,
    scrollLeft: 0,
  });

  const visibleReels =
    activeTab === "all"
      ? REEL_ITEMS
      : REEL_ITEMS.filter((item) => item.category === activeTab);

  const activeLightboxIndex = playingReelId
    ? visibleReels.findIndex((item) => item.id === playingReelId)
    : -1;
  const activeLightboxReel =
    activeLightboxIndex >= 0 ? visibleReels[activeLightboxIndex] : null;

  useEffect(() => {
    if (!playingReelId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPlayingReelId(null);
      } else if (e.key === "ArrowRight" && visibleReels.length > 1) {
        const idx = visibleReels.findIndex((r) => r.id === playingReelId);
        if (idx >= 0) setPlayingReelId(visibleReels[(idx + 1) % visibleReels.length].id);
      } else if (e.key === "ArrowLeft" && visibleReels.length > 1) {
        const idx = visibleReels.findIndex((r) => r.id === playingReelId);
        if (idx >= 0) {
          setPlayingReelId(
            visibleReels[(idx - 1 + visibleReels.length) % visibleReels.length].id,
          );
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [playingReelId, visibleReels]);

  function handleReelFullscreen() {
    const video = lightboxVideoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    }
  }

  function handleSelectTab(tab: ReelCategory) {
    setActiveTab(tab);
    setPlayingReelId(null);
    reelsTrackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }

  function scrollReels(direction: number) {
    const track = reelsTrackRef.current;
    if (!track) return;
    const firstCard = track.querySelector("article");
    const step = firstCard ? firstCard.offsetWidth + 24 : 320;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  function onReelsMouseDown(e: React.MouseEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest("button, video")) return;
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

  // Video Stories carousel & active Facebook video playback
  const reviewsTrackRef = useRef<HTMLDivElement>(null);
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);

  function scrollReviews(direction: number) {
    const track = reviewsTrackRef.current;
    if (!track) return;
    const firstCard = track.querySelector("article");
    const step = firstCard ? firstCard.offsetWidth + 24 : 420;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  // Summit Q&A accordion (first open by default)
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="summit-landing min-h-screen bg-white text-[#0B1730]">
      {/* ===================================================================
          BAND 1: ASYMMETRIC EDITORIAL HERO + FULL-WIDTH 1080P CASE STUDY
         =================================================================== */}
      <section aria-labelledby="summit-hero-headline" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-16 lg:pt-16">
          {/* Top Editorial Metadata Rule */}
          <div
            role="status"
            className="mb-7 flex flex-wrap items-center justify-between gap-2 border-b border-[#0B1730]/12 pb-3.5 text-[11px] font-semibold tracking-[0.14em] text-[#4B5568] uppercase sm:mb-9 sm:text-xs"
          >
            <span className="text-[#0052CC]">
              {SUMMIT_EVENT.eyebrow} &middot; {SUMMIT_EVENT.dates}
            </span>
            <span>{SUMMIT_EVENT.venue}</span>
          </div>

          {/* 12-Column Asymmetric Hero Header */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.45, ease: EASE_OUT }}
            className="mb-10 grid grid-cols-1 items-end gap-8 sm:mb-12 lg:grid-cols-12 lg:gap-10"
          >
            {/* Left 7 Cols: Editorial Headline, Lead & Actions */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <h1
                id="summit-hero-headline"
                className="font-display text-[36px] leading-[1.08] font-medium tracking-[-0.025em] text-balance text-[#0B1730] sm:text-[48px] lg:text-[56px]"
              >
                {SUMMIT_EVENT.headlineLead}
                <em className="italic text-[#0052CC]">{SUMMIT_EVENT.headlineAccent}</em>
              </h1>

              <p className="max-w-[56ch] text-[15px] leading-[1.65] text-pretty text-[#4B5568] sm:text-[17px]">
                Join Business Doctor{" "}
                <strong className="font-semibold text-[#0B1730]">Lokesh Rohilla</strong> live at{" "}
                <strong className="font-semibold text-[#0B1730]">
                  Kathmandu Marriott Hotel
                </strong>{" "}
                on <strong className="font-semibold text-[#0B1730]">Magh 15, 16 &amp; 17</strong>{" "}
                for three intensive days of operational diagnosis, systems architecture, and
                leadership alignment.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  data-open-register=""
                  onClick={() => setModalOpen(true)}
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0052CC] px-7 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#003D9B] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
                >
                  <span>Book Now</span>
                  <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
                </button>
                <a
                  href={WHATSAPP_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#0B1730]/18 bg-white px-5 text-sm font-semibold text-[#0B1730] transition-colors duration-150 hover:border-[#0B1730]/45 hover:bg-[#F6F8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
                >
                  <WhatsappLogo weight="fill" className="size-4 text-[#15803D]" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              <p className="text-[13px] leading-5 text-[#4B5568]">
                Reserve with <strong className="font-semibold text-[#0B1730]">Rs. 9,999</strong>{" "}
                &middot; Early-bird{" "}
                <strong className="font-semibold text-[#0B1730]">Rs. 44,999 + VAT</strong> (first 25
                participants).
              </p>
            </div>

            {/* Right 5 Cols: Architectural Countdown & Cohort Briefing Ledger */}
            <div className="rounded-lg border border-[#0B1730]/12 bg-[#F6F8FB] p-5 sm:p-6 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[#0B1730]/10 pb-3">
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#4B5568] uppercase">
                  Summit Countdown
                </span>
                <span className="text-[11px] font-semibold text-[#0052CC]">
                  Magh 15&ndash;17
                </span>
              </div>

              <div
                id="summit-countdown"
                aria-label="Countdown to 3-Day Business Summit"
                className="grid grid-cols-4 divide-x divide-[#0B1730]/10 py-5 text-center"
              >
                <div className="px-1">
                  <span className="block font-display text-[30px] leading-none font-medium tabular-nums text-[#0B1730] sm:text-[36px]">
                    {countdown.days}
                  </span>
                  <span className="mt-1.5 block text-[11px] font-medium tracking-wider text-[#4B5568] uppercase">
                    Days
                  </span>
                </div>
                <div className="px-1">
                  <span className="block font-display text-[30px] leading-none font-medium tabular-nums text-[#0B1730] sm:text-[36px]">
                    {countdown.hours}
                  </span>
                  <span className="mt-1.5 block text-[11px] font-medium tracking-wider text-[#4B5568] uppercase">
                    Hours
                  </span>
                </div>
                <div className="px-1">
                  <span className="block font-display text-[30px] leading-none font-medium tabular-nums text-[#0B1730] sm:text-[36px]">
                    {countdown.mins}
                  </span>
                  <span className="mt-1.5 block text-[11px] font-medium tracking-wider text-[#4B5568] uppercase">
                    Mins
                  </span>
                </div>
                <div className="px-1">
                  <span className="block font-display text-[30px] leading-none font-medium tabular-nums text-[#0B1730] sm:text-[36px]">
                    {countdown.secs}
                  </span>
                  <span className="mt-1.5 block text-[11px] font-medium tracking-wider text-[#4B5568] uppercase">
                    Secs
                  </span>
                </div>
              </div>

              <dl className="divide-y divide-[#0B1730]/10 border-t border-[#0B1730]/10 text-[13px]">
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-[#4B5568]">Seat Reservation</dt>
                  <dd className="font-semibold tabular-nums text-[#0B1730]">Rs. 9,999</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-[#4B5568]">Early-Bird (First 25)</dt>
                  <dd className="font-semibold tabular-nums text-[#0052CC]">Rs. 44,999 + VAT</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-2.5">
                  <dt className="text-[#4B5568]">Demo Guarantee</dt>
                  <dd className="text-right font-semibold text-[#0B1730]">100% Refundable</dd>
                </div>
              </dl>
            </div>
          </motion.div>

          {/* Clean Unobstructed 16:9 1080p Client Transformation Film */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduceMotion ? { duration: 0 } : { duration: 0.48, delay: 0.06, ease: EASE_OUT }
            }
            data-asset-slot="Hero artwork"
            className="overflow-hidden rounded-lg border border-[#0B1730]/12 bg-[#0B1730]"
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
                    className="absolute inset-0 h-full w-full bg-[#0B1730] object-contain"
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
                  <Image
                    src={heroCoverSrc}
                    alt="Transforming a 21-Year-Old Brand — Business Doctor client case study"
                    fill
                    priority
                    sizes="(min-width: 1024px) 1152px, 100vw"
                    className="object-cover object-center transition-transform duration-500 hover:scale-[1.01]"
                  />

                  {/* Minimal unobstructed play affordance */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1730]/55 via-transparent to-transparent" />

                  <div className="absolute right-4 bottom-4 z-10 sm:right-6 sm:bottom-6">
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
                      className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg bg-[#0B1730] px-4 py-3 text-xs font-semibold text-white shadow-lg ring-1 ring-white/20 transition-colors duration-150 hover:bg-[#0052CC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-5 sm:py-3.5 sm:text-sm"
                    >
                      {heroPlaying ? (
                        <Pause weight="fill" className="size-4" aria-hidden="true" />
                      ) : (
                        <Play weight="fill" className="size-4" aria-hidden="true" />
                      )}
                      <span>Watch Case Study &middot; {SUMMIT_EVENT.briefingDuration}</span>
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Architectural Editorial Caption Bar (Cleanly Separated From Media) */}
            <div className="flex flex-col justify-between gap-2 border-t border-white/10 bg-[#0B1730] px-5 py-4 text-[#F4F6FA] sm:flex-row sm:items-center sm:px-6">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#9DB8FF] uppercase">
                  Client Case Study &middot; Mandip Bhusal, Managing Director
                </p>
                <p className="mt-0.5 font-headline text-base font-semibold text-white sm:text-lg">
                  Transforming a 21-Year-Old Brand
                </p>
              </div>
              {heroPlaying ? (
                <button
                  id="hero-video-status"
                  type="button"
                  onClick={() => setHeroPlaying(false)}
                  className="self-start cursor-pointer text-xs font-semibold text-[#9DB8FF] underline underline-offset-4 hover:text-white sm:self-auto"
                >
                  Close Video
                </button>
              ) : (
                <span className="text-xs font-medium text-[#B6C2D6]">
                  Systems &middot; Leadership &middot; Business Doctor
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================
          BAND 2: CLIENT ORGANIZATIONS MARQUEE STRIP
         =================================================================== */}
      <section
        aria-label="Organizations Lokesh Has Worked With"
        className="border-y border-[#0B1730]/10 bg-[#F6F8FB] py-7"
      >
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-8">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4B5568] uppercase">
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
                            <span className="text-xs font-bold tracking-tight text-[#4B5568]">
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
          BAND 3: DIAGNOSTIC REELS (MEDIA SEPARATED FROM METADATA)
         =================================================================== */}
      <section id="reels" aria-labelledby="reels-headline" className="bg-white py-14 sm:py-20">
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-6 border-b border-[#0B1730]/10 pb-6 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-[#0052CC] uppercase">
                Field Notes In Motion
              </p>
              <h2
                id="reels-headline"
                className="font-display text-[32px] leading-[1.12] font-medium tracking-[-0.02em] text-[#0B1730] md:text-[42px]"
              >
                Diagnostic Reels
              </h2>
            </div>

            <div className="flex flex-col gap-4 md:items-end">
              <p className="max-w-md text-[15px] leading-relaxed text-pretty text-[#4B5568] md:text-right">
                Real client breakthroughs from Business Doctor transformations—swipe left or right
                and tap any reel to watch full screen in HD.
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollReels(-1)}
                  aria-label="Swipe reels left"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#0B1730]/15 bg-white text-[#0B1730] transition-colors duration-150 hover:border-[#0B1730]/40 hover:bg-[#F6F8FB] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
                >
                  <CaretLeft weight="bold" className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollReels(1)}
                  aria-label="Swipe reels right"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#0B1730]/15 bg-white text-[#0B1730] transition-colors duration-150 hover:border-[#0B1730]/40 hover:bg-[#F6F8FB] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
                >
                  <CaretRight weight="bold" className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Understated Editorial Underline Tabs (Zero Pill Clutter) */}
          <div
            role="tablist"
            aria-label="Reel categories"
            className="mb-8 flex flex-wrap items-center gap-6 border-b border-[#0B1730]/10"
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
                  className={`relative -mb-px cursor-pointer border-b-2 pb-3 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] ${
                    selected
                      ? "border-[#0052CC] text-[#0052CC]"
                      : "border-transparent text-[#4B5568] hover:text-[#0B1730]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Horizontal Swipeable 9:16 HD Reels — Clean Unobstructed Frame + Editorial Caption Below */}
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
            className="flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto pb-2 scroll-smooth select-none cursor-grab active:cursor-grabbing sm:gap-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {visibleReels.map((reel) => (
              <article
                key={reel.id}
                data-reel-item=""
                className="flex w-[78%] max-w-[290px] shrink-0 snap-start flex-col sm:w-[272px] sm:max-w-none md:w-[282px]"
              >
                <div
                  onClick={() => setPlayingReelId(reel.id)}
                  className="group relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-lg border border-[#0B1730]/12 bg-[#0B1730]"
                >
                  <Image
                    src={reel.imageSrc}
                    alt={`${reel.speakerName} (${reel.speakerRole}) — ${reel.title}`}
                    fill
                    loading="eager"
                    draggable={false}
                    sizes="(min-width: 768px) 282px, 78vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  <span className="absolute top-3 right-3 z-10 rounded bg-[#0B1730] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-white">
                    {reel.duration}
                  </span>

                  <button
                    type="button"
                    data-reel-play=""
                    onClick={(e) => {
                      e.stopPropagation();
                      setPlayingReelId(reel.id);
                    }}
                    aria-label={`Play ${reel.title} by ${reel.speakerName}`}
                    className="absolute right-3 bottom-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0B1730] text-white shadow-lg ring-1 ring-white/25 transition-all duration-150 group-hover:bg-[#0052CC] hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Play weight="fill" className="ml-0.5 size-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Editorial Speaker Attribution & Title Cleanly Below the Frame */}
                <div className="pt-3.5">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#0052CC] uppercase">
                    {reel.categoryLabel}
                  </p>
                  <h3 className="mt-1 font-headline text-[16px] leading-snug font-semibold text-[#0B1730]">
                    <button
                      type="button"
                      onClick={() => setPlayingReelId(reel.id)}
                      className="cursor-pointer text-left transition-colors hover:text-[#0052CC] focus-visible:outline-none focus-visible:underline"
                    >
                      {reel.title}
                    </button>
                  </h3>
                  <p
                    data-reel-speaker=""
                    className="mt-1.5 text-[13px] font-semibold text-[#0B1730]"
                  >
                    {reel.speakerName}
                  </p>
                  <p className="text-xs text-[#4B5568]">{reel.speakerRole}</p>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          BAND 4: CLIENT & COHORT FACEBOOK VIDEO STORIES (11 REAL STORIES)
         =================================================================== */}
      <section
        id="reviews"
        aria-labelledby="reviews-headline"
        className="border-t border-[#0B1730]/10 bg-[#F6F8FB] py-14 sm:py-20"
      >
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-[#0052CC] uppercase">
                Video Stories &amp; Client Outcomes &middot; {VIDEO_STORIES.length} Videos
              </p>
              <h2
                id="reviews-headline"
                className="font-display text-[32px] leading-[1.12] font-medium tracking-[-0.02em] text-balance text-[#0B1730] md:text-[42px]"
              >
                Stories From People &amp; Organizations I&apos;ve Worked With
              </h2>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => scrollReviews(-1)}
                aria-label="Scroll videos left"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#0B1730]/15 bg-white text-[#0B1730] transition-colors duration-150 hover:border-[#0B1730]/40 hover:bg-[#EDF1F7] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
              >
                <CaretLeft weight="bold" className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollReviews(1)}
                aria-label="Scroll videos right"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#0B1730]/15 bg-white text-[#0B1730] transition-colors duration-150 hover:border-[#0B1730]/40 hover:bg-[#EDF1F7] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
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
            className="flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto pb-2 scroll-smooth sm:gap-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {VIDEO_STORIES.map((story) => {
              const override =
                story.videoIndex !== undefined ? videoOverrides[story.videoIndex] : undefined;
              const embed = resolveYouTubeEmbed(override?.videoUrl || story.facebookUrl);
              const isPlaying = activeStoryId === story.id;

              return (
                <article
                  key={story.id}
                  data-story-card=""
                  className="flex w-[85%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-lg border border-[#0B1730]/10 bg-white sm:w-[66%] md:w-[44%] lg:w-[37%]"
                >
                  <div>
                    <div className="relative aspect-video w-full overflow-hidden bg-[#0B1730]">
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
                            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                            className="absolute inset-0 h-full w-full border-0 bg-[#0B1730]"
                          />
                        )
                      ) : (
                        <>
                          <Image
                            src={override?.src || story.imageSrc}
                            alt={story.alt}
                            fill
                            loading="eager"
                            sizes="(min-width: 1024px) 420px, (min-width: 768px) 44vw, 85vw"
                            className="object-cover object-center"
                          />
                          <button
                            type="button"
                            onClick={() => setActiveStoryId(isPlaying ? null : story.id)}
                            aria-label={`${isPlaying ? "Close" : "Play"} video story: ${story.title}`}
                            className="absolute right-3 bottom-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0B1730] text-white shadow-lg ring-1 ring-white/25 transition-colors duration-150 hover:bg-[#0052CC] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                          >
                            {isPlaying ? (
                              <Pause weight="fill" className="size-4" aria-hidden="true" />
                            ) : (
                              <Play weight="fill" className="ml-0.5 size-4" aria-hidden="true" />
                            )}
                          </button>
                        </>
                      )}
                    </div>

                    <div className="p-5 sm:p-6">
                      <p className="text-[11px] font-semibold tracking-[0.12em] text-[#0052CC] uppercase">
                        {story.badge}
                      </p>
                      <h3 className="mt-1.5 font-headline text-[17px] leading-snug font-semibold text-[#0B1730]">
                        {story.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-[13.5px] leading-[1.6] text-pretty text-[#4B5568]">
                        {story.summary}
                      </p>
                    </div>
                  </div>

                  {/* Clean Hairline Editorial Action Row (No Heavy Dark Slab) */}
                  <div className="flex items-center justify-between gap-3 border-t border-[#0B1730]/10 px-5 py-3.5 sm:px-6">
                    <button
                      type="button"
                      onClick={() => setActiveStoryId(isPlaying ? null : story.id)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[#0B1730] transition-colors hover:text-[#0052CC]"
                    >
                      <Play weight="fill" className="size-3.5 text-[#0052CC]" aria-hidden="true" />
                      <span>{isPlaying ? "Close Player" : "Play Here"}</span>
                    </button>
                    <a
                      href={story.shareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#4B5568] transition-colors hover:text-[#0052CC]"
                    >
                      <span>Facebook</span>
                      <ArrowSquareOut weight="bold" className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          BAND 5: QUIET ARCHITECTURAL DIAGNOSTIC ASSESSMENT BAND
         =================================================================== */}
      <section
        id="diagnostic"
        aria-labelledby="diagnostic-headline"
        className="border-t border-[#0B1730]/10 bg-white py-12 sm:py-16"
      >
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-lg border border-[#0B1730]/12 border-l-[3px] border-l-[#0052CC] bg-[#F6F8FB] p-6 sm:p-9 lg:flex-row lg:items-center lg:gap-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#0052CC] uppercase">
                Diagnostic Assessment &middot; 3 Minutes
              </p>
              <h2
                id="diagnostic-headline"
                className="mt-2 font-display text-[26px] leading-[1.18] font-medium tracking-[-0.02em] text-balance text-[#0B1730] sm:text-[34px]"
              >
                Find out what is actually slowing your organization down.
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#4B5568]">
                Answer 10 focused operational questions to score your systems, delegation, and
                leadership clarity out of 40.
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
              <button
                type="button"
                onClick={() => setQuizOpen(true)}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0B1730] px-7 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0052CC] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
              >
                <span>Take a Quiz</span>
                <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
              </button>
              <span className="text-xs font-medium text-[#4B5568]">
                Complimentary &middot; Instant score out of 40
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          BAND 6: MEET LOKESH ROHILLA (#about — EDITORIAL PROFILE)
         =================================================================== */}
      <section
        id="about"
        aria-labelledby="founder-headline"
        className="border-t border-[#0B1730]/10 bg-white py-14 sm:py-20"
      >
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 lg:gap-12">
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-lg border border-[#0B1730]/12 bg-[#F6F8FB]">
                <div className="relative aspect-[4/3] w-full sm:aspect-[4/4]">
                  <Image
                    src={meetPortraitSrc || "/lokesh-about.jpg"}
                    alt="Lokesh Rohilla — Business Doctor"
                    fill
                    loading="eager"
                    sizes="(min-width: 768px) 440px, 100vw"
                    className="object-cover object-[50%_20%]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 md:col-span-7">
              <div>
                <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-[#0052CC] uppercase">
                  {FOUNDER_SECTION.eyebrow}
                </p>
                <h2
                  id="founder-headline"
                  className="font-display text-[32px] leading-[1.12] font-medium tracking-[-0.02em] text-balance text-[#0B1730] md:text-[42px]"
                >
                  {FOUNDER_SECTION.headlineLead}
                  <em className="italic text-[#0052CC]">{FOUNDER_SECTION.headlineAccent}</em>
                </h2>
              </div>

              <p className="max-w-[60ch] text-[15.5px] leading-[1.7] text-pretty text-[#4B5568]">
                {FOUNDER_SECTION.bio}
              </p>

              {/* Editorial Pull-Quote (No Heavy Box) */}
              <blockquote className="border-l-2 border-[#0052CC] pl-5">
                <p className="font-display text-[20px] leading-[1.4] font-normal italic text-pretty text-[#0B1730] sm:text-[22px]">
                  &ldquo;{FOUNDER_SECTION.quoteLead}
                  <span className="not-italic font-medium text-[#0052CC]">
                    {FOUNDER_SECTION.quoteAccent}
                  </span>
                  &rdquo;
                </p>
              </blockquote>

              {/* Hairline-Divided Editorial Stat Ledger (Zero Nested Boxes / Icon Tiles) */}
              <div className="grid grid-cols-2 divide-x divide-[#0B1730]/12 border-y border-[#0B1730]/12 py-5">
                <div className="pr-5">
                  <p className="font-display text-[32px] leading-none font-medium tabular-nums text-[#0B1730] sm:text-[38px]">
                    {FOUNDER_SECTION.stats[0].value}
                  </p>
                  <p className="mt-2 text-xs font-medium leading-relaxed text-[#4B5568] sm:text-[13px]">
                    {FOUNDER_SECTION.stats[0].label}
                  </p>
                </div>
                <div className="pl-5 sm:pl-7">
                  <p className="font-display text-[32px] leading-none font-medium tabular-nums text-[#0B1730] sm:text-[38px]">
                    {FOUNDER_SECTION.stats[1].value}
                  </p>
                  <p className="mt-2 text-xs font-medium leading-relaxed text-[#4B5568] sm:text-[13px]">
                    {FOUNDER_SECTION.stats[1].label}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          BAND 7: FULL-BLEED DEEP-INK SUMMIT INVITATION & INVESTMENT LEDGER
         =================================================================== */}
      <section
        id="contact"
        aria-labelledby="closing-summit-headline"
        className="bg-[#0B1730] py-16 text-[#F4F6FA] sm:py-20"
      >
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 6 Cols: Editorial Invitation & Direct Actions */}
            <div className="flex flex-col gap-5 lg:col-span-6">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9DB8FF] uppercase">
                Kathmandu Marriott Hotel &middot; Magh 15, 16 &amp; 17
              </p>
              <h2
                id="closing-summit-headline"
                className="font-display text-[32px] leading-[1.1] font-medium tracking-[-0.02em] text-balance text-white sm:text-[42px]"
              >
                Reserve your seat for the{" "}
                <em className="italic text-[#9DB8FF]">3-Day Business Summit.</em>
              </h2>
              <p className="max-w-[52ch] text-[15.5px] leading-[1.65] text-pretty text-[#C7D2E4]">
                Three days in person with Lokesh Rohilla—diagnostic frameworks, systems
                architecture, and executive alignment you can take straight back to your team.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  data-open-register=""
                  onClick={() => setModalOpen(true)}
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-white px-7 text-sm font-semibold text-[#0B1730] transition-colors duration-150 hover:bg-[#E8EEFC] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8FF]"
                >
                  <span>Book Now</span>
                  <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
                </button>
                <a
                  href={WHATSAPP_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-[#122242] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/50 hover:bg-[#192D56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <WhatsappLogo weight="fill" className="size-4 text-[#4ADE80]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right 6 Cols: Transparent Programme Investment & Refund Ledger */}
            <div className="rounded-lg border border-white/15 bg-[#122242] p-6 sm:p-8 lg:col-span-6">
              <p className="border-b border-white/15 pb-3.5 text-[11px] font-semibold tracking-[0.16em] text-[#9DB8FF] uppercase">
                Programme Investment &amp; Seat Policy
              </p>
              <dl className="divide-y divide-white/10 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                  <div>
                    <dt className="font-semibold text-white">Seat Reservation</dt>
                    <dd className="mt-0.5 text-xs text-[#C7D2E4]">
                      Locks your seat &amp; scheduled Saturday demo invite
                    </dd>
                  </div>
                  <dd className="font-display text-2xl font-medium tabular-nums text-white">
                    Rs. 9,999
                  </dd>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                  <div>
                    <dt className="font-semibold text-white">Early-Bird Investment</dt>
                    <dd className="mt-0.5 text-xs text-[#C7D2E4]">
                      Exclusive to the first 25 participants
                    </dd>
                  </div>
                  <dd className="font-display text-2xl font-medium tabular-nums text-[#9DB8FF]">
                    Rs. 44,999 + VAT
                  </dd>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                  <div>
                    <dt className="font-semibold text-white">Regular Investment</dt>
                    <dd className="mt-0.5 text-xs text-[#C7D2E4]">
                      Full 3-day Kathmandu Marriott cohort
                    </dd>
                  </div>
                  <dd className="font-display text-xl font-medium tabular-nums text-[#E2E8F5]">
                    Rs. 59,999 + VAT
                  </dd>
                </div>

                <div className="pt-4">
                  <dt className="text-xs font-semibold tracking-wider text-[#9DB8FF] uppercase">
                    100% Full Refund Guarantee
                  </dt>
                  <dd className="mt-1 text-[13px] leading-relaxed text-[#C7D2E4]">
                    Attend your complimentary 45-minute demo session at our office on a scheduled
                    Saturday. If you choose not to continue, we refund your Rs. 9,999 in full—no
                    questions asked.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          BAND 8: FREQUENTLY ASKED QUESTIONS (2-COLUMN EDITORIAL ACCORDION)
         =================================================================== */}
      <section
        id="faq"
        aria-labelledby="faq-headline"
        className="border-t border-[#0B1730]/10 bg-white py-14 sm:py-20"
      >
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 4 Cols: Sticky Editorial Title & Fallback */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-[#0052CC] uppercase">
                  Questions &amp; Answers
                </p>
                <h2
                  id="faq-headline"
                  className="font-display text-[32px] leading-[1.12] font-medium tracking-[-0.02em] text-[#0B1730] md:text-[40px]"
                >
                  Frequently Asked Questions
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-pretty text-[#4B5568]">
                  Everything you need to know about programme investment, scheduled demo sessions,
                  and seat reservation.
                </p>
                <a
                  href={WHATSAPP_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] underline underline-offset-4 transition-colors hover:text-[#003D9B]"
                >
                  <span>Have another question? Message us</span>
                  <ArrowRight weight="bold" className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right 8 Cols: Clean Hairline-Divided Editorial Accordion */}
            <div className="divide-y divide-[#0B1730]/12 border-y border-[#0B1730]/12 lg:col-span-8">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#0052CC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
                    >
                      <span className="font-headline text-[16px] leading-snug font-semibold text-[#0B1730] sm:text-[17px]">
                        {item.question}
                      </span>
                      <CaretDown
                        weight="bold"
                        aria-hidden="true"
                        className={`size-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#0052CC]" : "text-[#4B5568]"
                        }`}
                      />
                    </button>
                    {isOpen ? (
                      <div className="pb-5 pr-8">
                        <p className="text-[15px] leading-[1.68] text-pretty text-[#4B5568]">
                          {item.answer}
                        </p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          BAND 9: OFFICE LOCATION, GOOGLE MAPS & CONTACT DETAILS
         =================================================================== */}
      <section
        id="location"
        aria-labelledby="location-headline"
        className="border-t border-[#0B1730]/10 bg-[#F6F8FB] py-14 sm:py-20"
      >
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-[#0052CC] uppercase">
                Visit Or Reach Our Team
              </p>
              <h2
                id="location-headline"
                className="font-display text-[32px] leading-[1.12] font-medium tracking-[-0.02em] text-[#0B1730] md:text-[42px]"
              >
                Office Location &amp; Contact Details
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-pretty text-[#4B5568] md:text-right">
              Complimentary 45-minute demo sessions are hosted on scheduled Saturdays at the
              Business Doctor office after reserving your seat.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left 5 Cols: Clean Hairline-Divided Contact Directory (Zero Icon-Tile Costume) */}
            <div className="flex flex-col justify-between rounded-lg border border-[#0B1730]/12 bg-white p-6 sm:p-8 lg:col-span-5">
              <dl className="divide-y divide-[#0B1730]/10">
                <div className="pb-4">
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#0052CC] uppercase">
                    Office Address
                  </dt>
                  <dd className="mt-1 font-headline text-[15px] font-semibold text-[#0B1730]">
                    {OFFICE_DETAILS.officeName}
                  </dd>
                  <dd className="mt-0.5 text-sm leading-relaxed text-[#4B5568]">
                    {OFFICE_DETAILS.address}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#0052CC] uppercase">
                    3-Day Summit Venue
                  </dt>
                  <dd className="mt-1 font-headline text-[15px] font-semibold text-[#0B1730]">
                    {OFFICE_DETAILS.summitVenue}
                  </dd>
                  <dd className="mt-0.5 text-sm text-[#4B5568]">
                    {SUMMIT_EVENT.dates} &middot; 9:00 AM &ndash; 5:30 PM NST
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#0052CC] uppercase">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={OFFICE_DETAILS.phoneHref}
                      className="font-headline text-[15px] font-semibold text-[#0B1730] transition-colors hover:text-[#0052CC]"
                    >
                      {OFFICE_DETAILS.phoneDisplay}
                    </a>
                  </dd>
                  <dd className="mt-0.5 text-xs text-[#4B5568]">
                    Direct inquiries, seat reservations &amp; group bookings
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#0052CC] uppercase">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${OFFICE_DETAILS.email}`}
                      className="font-headline text-[15px] font-semibold text-[#0B1730] transition-colors hover:text-[#0052CC]"
                    >
                      {OFFICE_DETAILS.email}
                    </a>
                  </dd>
                </div>

                <div className="pt-4">
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#0052CC] uppercase">
                    Office Hours
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#0B1730]">
                    {OFFICE_DETAILS.hours}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex items-center gap-3 border-t border-[#0B1730]/10 pt-5">
                <a
                  href={WHATSAPP_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0052CC] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#003D9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
                >
                  <WhatsappLogo
                    weight="fill"
                    className="size-4 shrink-0 text-[#4ADE80]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={OFFICE_DETAILS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#0B1730]/18 bg-white px-4 text-sm font-semibold text-[#0B1730] transition-colors hover:border-[#0B1730]/45 hover:bg-[#F6F8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
                >
                  <span>Directions</span>
                  <ArrowSquareOut weight="bold" className="size-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right 7 Cols: Interactive Google Map */}
            <div className="flex flex-col overflow-hidden rounded-lg border border-[#0B1730]/12 bg-white lg:col-span-7">
              <div className="relative min-h-[340px] flex-1 bg-[#E5EAF2] sm:min-h-[440px]">
                <iframe
                  src={OFFICE_DETAILS.mapsEmbedUrl}
                  title="Business Doctor Office Location Map — Mahalaxmisthan, Lalitpur"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0B1730]/10 bg-white px-5 py-3.5 text-[#0B1730]">
                <span className="text-xs font-medium text-[#4B5568]">
                  {OFFICE_DETAILS.officeName} &middot; {OFFICE_DETAILS.address}
                </span>
                <a
                  href={OFFICE_DETAILS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#0052CC] underline underline-offset-4 hover:text-[#003D9B]"
                >
                  <span>Open in Google Maps</span>
                  <ArrowSquareOut weight="bold" className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          FULLSCREEN-CAPABLE CINEMA REEL LIGHTBOX MODAL
         =================================================================== */}
      {activeLightboxReel ? (
        <div
          id="reel-lightbox-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeLightboxReel.title} — ${activeLightboxReel.speakerName}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1730]/92 p-3 backdrop-blur-sm sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPlayingReelId(null);
          }}
        >
          <div className="relative flex w-full max-w-md flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0B1730] shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {activeLightboxReel.speakerName}
                </p>
                <p className="truncate text-xs text-[#9DB8FF]">
                  {activeLightboxReel.speakerRole}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  data-reel-fullscreen=""
                  onClick={handleReelFullscreen}
                  aria-label="Watch reel in full screen"
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8FF]"
                >
                  <CornersOut weight="bold" className="size-4" aria-hidden="true" />
                  <span>Full Screen</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPlayingReelId(null)}
                  aria-label="Close reel player"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8FF]"
                >
                  <X weight="bold" className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative mx-auto flex h-[66dvh] w-full items-center justify-center bg-black sm:h-[74dvh]">
              <video
                ref={lightboxVideoRef}
                key={activeLightboxReel.id}
                src={activeLightboxReel.videoSrc}
                poster={activeLightboxReel.imageSrc}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="h-full w-full bg-black object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#0B1730] px-4 py-3 text-white">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">
                  {activeLightboxReel.title}
                </p>
                <p className="text-[11px] text-[#B6C2D6]">
                  Reel {activeLightboxIndex + 1} of {visibleReels.length} &middot;{" "}
                  {activeLightboxReel.duration}
                </p>
              </div>
              {visibleReels.length > 1 ? (
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setPlayingReelId(
                        visibleReels[
                          (activeLightboxIndex - 1 + visibleReels.length) % visibleReels.length
                        ].id,
                      )
                    }
                    aria-label="Previous reel"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20"
                  >
                    <CaretLeft weight="bold" className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setPlayingReelId(
                        visibleReels[(activeLightboxIndex + 1) % visibleReels.length].id,
                      )
                    }
                    aria-label="Next reel"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20"
                  >
                    <CaretRight weight="bold" className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {quizOpen ? (
        <div
          id="quiz-modal"
          role="dialog"
          aria-modal="true"
          aria-label="3-Minute Business Health Check"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1730]/70 p-3 backdrop-blur-[2px] sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuizOpen(false);
          }}
        >
          <div className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-lg">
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
