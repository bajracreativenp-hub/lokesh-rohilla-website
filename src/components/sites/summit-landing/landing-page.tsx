"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowSquareOut,
  Buildings,
  CaretDown,
  CaretLeft,
  CaretRight,
  Clock,
  Cookie,
  CornersOut,
  EnvelopeSimple,
  MapPin,
  Medal,
  MonitorPlay,
  Pause,
  Phone,
  Play,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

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
  type VideoStoryItem,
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

const SEATS_COOKIE_NAME = "lr_seats_remaining";
const CONSENT_COOKIE_NAME = "lr_cookie_consent";
const INITIAL_SEATS = 25;
const MIN_SEATS = 2;
const SEAT_DROP_INTERVAL_MS = 60 * 60 * 1000; // 1 hour between seat reductions

function readConsentCookie(): "accepted" | "essential" | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${CONSENT_COOKIE_NAME}=(accepted|essential)`),
  );
  return match ? (match[1] as "accepted" | "essential") : null;
}

function writeConsentCookie(choice: "accepted" | "essential") {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE_NAME}=${choice}; Path=/; Max-Age=15552000; SameSite=Lax${secure}`;
}

function clearSeatsCookie() {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${SEATS_COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
}

function readSeatsCookie(): { count: number; updatedAt: number } | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${SEATS_COOKIE_NAME}=(\\d+)(?::(\\d+))?`),
  );
  if (!match) return null;
  const count = Number.parseInt(match[1], 10);
  if (!Number.isFinite(count) || count < MIN_SEATS || count > INITIAL_SEATS) return null;
  const updatedAt = match[2] ? Number.parseInt(match[2], 10) : 0;
  return { count, updatedAt: Number.isFinite(updatedAt) ? updatedAt : 0 };
}

function writeSeatsCookie(value: number, timestampMs: number) {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${SEATS_COOKIE_NAME}=${value}:${timestampMs}; Path=/; Max-Age=2592000; SameSite=Lax${secure}`;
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
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 as const },
        transition: { duration: 0.48, ease: EASE_OUT },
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

  // Per-device cookie-tracked seats remaining + cookie consent banner
  const [seatsRemaining, setSeatsRemaining] = useState(INITIAL_SEATS);
  const [cookiePopupOpen, setCookiePopupOpen] = useState(false);
  const trackedVisitRef = useRef(false);

  useEffect(() => {
    if (trackedVisitRef.current) return;
    trackedVisitRef.current = true;
    const consent = readConsentCookie();
    if (!consent) {
      setCookiePopupOpen(true);
    }
    if (consent === "essential") {
      clearSeatsCookie();
      setSeatsRemaining(INITIAL_SEATS);
      return;
    }
    const now = Date.now();
    const existing = readSeatsCookie();
    if (existing === null) {
      writeSeatsCookie(INITIAL_SEATS, now);
      setSeatsRemaining(INITIAL_SEATS);
    } else if (now - existing.updatedAt >= SEAT_DROP_INTERVAL_MS) {
      const drop = Math.random() < 0.5 ? 3 : 4;
      const next = Math.max(MIN_SEATS, existing.count - drop);
      writeSeatsCookie(next, now);
      setSeatsRemaining(next);
    } else {
      setSeatsRemaining(existing.count);
    }
  }, []);

  function handleAcceptCookies() {
    writeConsentCookie("accepted");
    const existing = readSeatsCookie();
    if (existing === null) {
      writeSeatsCookie(seatsRemaining, Date.now());
    }
    setCookiePopupOpen(false);
  }

  function handleEssentialCookiesOnly() {
    writeConsentCookie("essential");
    clearSeatsCookie();
    setSeatsRemaining(INITIAL_SEATS);
    setCookiePopupOpen(false);
  }

  // Rotating hero pain-point phrases (2.5s interval, paused under reduced motion)
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % SUMMIT_EVENT.rotatingPhrases.length);
    }, 2500);
    return () => clearInterval(id);
  }, [reduceMotion]);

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
    const step = firstCard ? firstCard.offsetWidth + 20 : 320;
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

  // Video Stories carousel — freshly shuffled on every page load + 1-click native MP4 Lightbox
  const reviewsTrackRef = useRef<HTMLDivElement>(null);
  const storyVideoRef = useRef<HTMLVideoElement>(null);
  const [shuffledStories, setShuffledStories] = useState<VideoStoryItem[]>(VIDEO_STORIES);
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);

  useEffect(() => {
    const items = [...VIDEO_STORIES];
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    setShuffledStories(items);
  }, []);

  const activeStoryIndex = activeStoryId
    ? shuffledStories.findIndex((item) => item.id === activeStoryId)
    : -1;
  const activeStoryItem = activeStoryIndex >= 0 ? shuffledStories[activeStoryIndex] : null;

  useEffect(() => {
    if (!activeStoryId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveStoryId(null);
      } else if (e.key === "ArrowRight" && shuffledStories.length > 1) {
        const idx = shuffledStories.findIndex((s) => s.id === activeStoryId);
        if (idx >= 0) setActiveStoryId(shuffledStories[(idx + 1) % shuffledStories.length].id);
      } else if (e.key === "ArrowLeft" && shuffledStories.length > 1) {
        const idx = shuffledStories.findIndex((s) => s.id === activeStoryId);
        if (idx >= 0) {
          setActiveStoryId(
            shuffledStories[(idx - 1 + shuffledStories.length) % shuffledStories.length].id,
          );
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeStoryId, shuffledStories]);

  function handleStoryFullscreen() {
    const video = storyVideoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    }
  }

  function scrollReviews(direction: number) {
    const track = reviewsTrackRef.current;
    if (!track) return;
    const firstCard = track.querySelector("article");
    const step = firstCard ? firstCard.offsetWidth + 20 : 420;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  // Summit Q&A accordion (first open by default)
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="summit-landing min-h-screen bg-white text-[#1A1C1C]">
      {/* ===================================================================
          BAND 1: STATEMENT HERO — 3-DAY BUSINESS SUMMIT + 1080P HERO VIDEO
         =================================================================== */}
      <section
        aria-labelledby="summit-hero-headline"
        data-a11y-rest="strip-gradients"
        className="relative overflow-hidden bg-white bg-gradient-to-b from-[#DAE2FF]/45 via-[#F5F7FA]/50 to-white"
      >
        <div className="hero-arch-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-9 pb-10 sm:px-8 sm:pt-12 lg:pt-16">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.48, ease: EASE_OUT }}
            className="mb-8 flex flex-col items-center gap-5 text-center sm:gap-6"
          >
            {/* Dual Summit Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span
                role="status"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D0D7E2] bg-[#F5F7FA] px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#0453CD] uppercase sm:px-4 sm:text-xs"
              >
                {SUMMIT_EVENT.eyebrow} &bull; {SUMMIT_EVENT.dates}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D0D7E2] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#434654] sm:text-xs">
                <MapPin weight="regular" className="size-3.5 text-[#0453CD]" aria-hidden="true" />
                <span>{SUMMIT_EVENT.venue}</span>
              </span>
            </div>

            {/* Centered Display Headline & Lead */}
            <div className="flex max-w-5xl flex-col items-center gap-3.5 sm:gap-4">
              <h1
                id="summit-hero-headline"
                className="font-display text-[32px] leading-[38px] font-bold tracking-[-0.75px] text-[#1A1C1C] md:text-[56px] md:leading-[64px] md:tracking-[-1.5px]"
              >
                <span className="block">{SUMMIT_EVENT.headlineLine1}</span>
                <span className="block">{SUMMIT_EVENT.headlineLine2}</span>
                <span className="sr-only"> {SUMMIT_EVENT.rotatingPhrases[0]}</span>
                <span
                  aria-hidden="true"
                  data-hero-rotator=""
                  className="grid overflow-hidden pt-1 pb-2.5 text-[#0453CD]"
                >
                  {/* Reserve exact height of widest phrase so rotation causes zero layout shift */}
                  <span className="invisible col-start-1 row-start-1 select-none">
                    Constant Micromanagement.
                  </span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={SUMMIT_EVENT.rotatingPhrases[phraseIndex]}
                      initial={reduceMotion ? false : { y: "55%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={reduceMotion ? undefined : { y: "-55%", opacity: 0 }}
                      transition={
                        reduceMotion ? { duration: 0 } : { duration: 0.36, ease: EASE_OUT }
                      }
                      className="col-start-1 row-start-1 block"
                    >
                      {SUMMIT_EVENT.rotatingPhrases[phraseIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-6 text-pretty text-[#434654] sm:text-lg sm:leading-7">
                Join Business Doctor{" "}
                <strong className="font-semibold text-[#1A1C1C]">Lokesh Rohilla</strong> live at{" "}
                <strong className="font-semibold text-[#1A1C1C]">
                  Kathmandu Marriott Hotel
                </strong>{" "}
                on <strong className="font-semibold text-[#1A1C1C]">Magh 15, 16 &amp; 17</strong>{" "}
                for three intensive days of operational diagnosis, systems architecture, and leadership alignment.
              </p>
            </div>

            {/* Centered Per-Device Cookie-Tracked Seats Remaining Counter */}
            <div className="inline-flex w-full max-w-sm flex-col items-center gap-3 rounded-xl border border-[#D0D7E2]/20 bg-[#0B0F17] px-6 py-4 shadow-lg sm:max-w-md sm:px-8 sm:py-5">
              <div
                id="summit-seats-remaining"
                data-seats-remaining={seatsRemaining}
                aria-label={`${seatsRemaining} of ${INITIAL_SEATS} early-bird seats remaining`}
                className="flex w-full items-center justify-between gap-4"
              >
                <div className="text-left">
                  <p className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-[#B2C5FF] uppercase">
                    <span
                      className="inline-block h-2 w-2 rounded-full bg-[#4ADE80]"
                      aria-hidden="true"
                    />
                    <span>Early-Bird Cohort</span>
                  </p>
                  <p className="mt-0.5 font-headline text-base font-semibold text-[#F0F1F1] sm:text-lg">
                    Seats Remaining
                  </p>
                  <p className="text-xs text-[#B8C0CE]">
                    Out of {INITIAL_SEATS} early-bird seats
                  </p>
                </div>

                <div className="shrink-0 rounded-lg border border-white/15 bg-[#161B26] px-4 py-2 text-center">
                  <span
                    data-seats-count=""
                    className="block font-display text-[34px] leading-none font-bold tabular-nums text-[#F0F1F1] sm:text-[42px]"
                  >
                    {String(seatsRemaining).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block text-[10px] font-semibold tracking-wider text-[#B8C0CE] uppercase">
                    Left
                  </span>
                </div>
              </div>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-[#4E8BFF] transition-all duration-500"
                  style={{
                    width: `${Math.max(8, Math.round(((INITIAL_SEATS - seatsRemaining) / INITIAL_SEATS) * 100))}%`,
                  }}
                />
              </div>
            </div>

            {/* Primary Hero CTA + Direct WhatsApp Contact */}
            <div className="flex flex-col items-center gap-2.5">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  data-open-register=""
                  onClick={() => setModalOpen(true)}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0052CC] px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#003D9B] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD] focus-visible:ring-offset-2 sm:py-4"
                >
                  <span>Book Now</span>
                  <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
                </button>
                <a
                  href={WHATSAPP_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D0D7E2] bg-white px-6 py-3.5 text-sm font-semibold text-[#1A1C1C] shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0052CC] hover:text-[#0052CC] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD] focus-visible:ring-offset-2 sm:py-4"
                >
                  <WhatsappLogo weight="fill" className="size-4 text-[#16A34A]" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
              <p className="text-[13px] leading-5 text-[#434654]">
                Reserve with Rs. 9,999 &bull; Early-bird Rs. 44,999 + VAT (first 25 participants).
              </p>
            </div>
          </motion.div>

          {/* Full-Width 16:9 1080p Full HD Client Transformation Video */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduceMotion ? { duration: 0 } : { duration: 0.52, delay: 0.08, ease: EASE_OUT }
            }
            data-asset-slot="Hero artwork"
            className="relative w-full overflow-hidden rounded-xl border border-[#D0D7E2] bg-[#0B0F17] shadow-xl"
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
                      className="object-cover object-center transition-transform duration-500 hover:scale-[1.01]"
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
                        className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0453CD] text-white shadow-lg transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-16 sm:w-16"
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
                className="flex items-center justify-between border-t border-[#D0D7E2]/30 bg-[#003D9B] px-4 py-2.5 text-white sm:px-6"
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
          </motion.div>
        </div>
      </section>

      {/* ===================================================================
          BAND 2: ANIMATED LOGO MARQUEE STRIP
         =================================================================== */}
      <section
        aria-label="Organizations Lokesh Has Worked With"
        className="border-y border-[#D0D7E2] bg-[#F5F7FA] py-6"
      >
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-8">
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
          BAND 3: SWIPEABLE HIGH-QUALITY DIAGNOSTIC REELS CAROUSEL
         =================================================================== */}
      <section
        id="reels"
        aria-labelledby="reels-headline"
        data-a11y-rest="strip-gradients"
        className="subtle-dot-bg bg-white py-12 sm:py-16"
      >
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mb-7 flex flex-col justify-between gap-5 border-b border-[#D0D7E2] pb-6 md:mb-8 md:flex-row md:items-end">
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
                Real client breakthroughs from Business Doctor transformations—tap any reel to watch full screen in HD.
              </p>
              <div className="flex shrink-0 items-center gap-2 md:hidden">
                <button
                  type="button"
                  onClick={() => scrollReels(-1)}
                  aria-label="Swipe reels left"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D0D7E2] bg-white text-[#1A1C1C] transition-colors duration-150 hover:bg-[#EEF2F6] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD]"
                >
                  <CaretLeft weight="bold" className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollReels(1)}
                  aria-label="Swipe reels right"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D0D7E2] bg-white text-[#1A1C1C] transition-colors duration-150 hover:bg-[#EEF2F6] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD]"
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
              className="mb-6 flex flex-wrap items-center gap-2 sm:mb-8"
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
                    className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD] sm:px-5 sm:py-2.5 ${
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

            {/* 4-Column Single-Frame Grid on Desktop; Swipeable Carousel on Mobile */}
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
              className="flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto pb-2 scroll-smooth select-none cursor-grab active:cursor-grabbing md:grid md:cursor-default md:grid-cols-4 md:gap-5 md:overflow-visible md:pb-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {visibleReels.map((reel) => {
                return (
                  <article
                    key={reel.id}
                    data-reel-item=""
                    className="w-[78%] max-w-[280px] shrink-0 snap-start md:w-auto md:max-w-none"
                  >
                    <div
                      onClick={() => setPlayingReelId(reel.id)}
                      className="group relative cursor-pointer overflow-hidden rounded-xl border border-[#D0D7E2] bg-[#0B0F17] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      <div className="relative aspect-[9/16] w-full">
                        <Image
                          src={reel.imageSrc}
                          alt={`${reel.speakerName} (${reel.speakerRole}) — ${reel.title}`}
                          fill
                          loading="eager"
                          draggable={false}
                          sizes="(min-width: 1024px) 260px, (min-width: 768px) 24vw, 78vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />

                        <button
                          type="button"
                          data-reel-play=""
                          onClick={(e) => {
                            e.stopPropagation();
                            setPlayingReelId(reel.id);
                          }}
                          aria-label={`Play ${reel.title} by ${reel.speakerName}`}
                          className="absolute right-3 bottom-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0453CD] text-white shadow-lg ring-2 ring-white/30 transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          <Play weight="fill" className="ml-0.5 size-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          BAND 4: CLIENT & COHORT FACEBOOK VIDEO STORIES (11 REAL STORIES)
         =================================================================== */}
      <section
        id="reviews"
        aria-labelledby="reviews-headline"
        className="border-t border-[#D0D7E2] bg-[#F5F7FA] py-12 sm:py-16"
      >
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mb-7 flex flex-col justify-between gap-5 md:mb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-1 text-xs font-semibold tracking-widest text-[#0453CD] uppercase">
                Video Stories &amp; Client Outcomes &bull; {VIDEO_STORIES.length} Videos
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
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D0D7E2] bg-white text-[#1A1C1C] transition-colors duration-150 hover:bg-[#EEF2F6] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD]"
              >
                <CaretLeft weight="bold" className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollReviews(1)}
                aria-label="Scroll videos right"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D0D7E2] bg-white text-[#1A1C1C] transition-colors duration-150 hover:bg-[#EEF2F6] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD]"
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
            className="flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto pb-2 scroll-smooth md:gap-5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {shuffledStories.map((story) => {
              const override =
                story.videoIndex !== undefined ? videoOverrides[story.videoIndex] : undefined;

              return (
                <article
                  key={story.id}
                  data-story-card=""
                  data-story-id={story.id}
                  className="w-[78%] max-w-[290px] shrink-0 snap-start md:w-[calc((100%-3.75rem)/4)] md:max-w-none"
                >
                  <div
                    onClick={() => setActiveStoryId(story.id)}
                    className="group relative cursor-pointer overflow-hidden rounded-xl border border-[#D0D7E2] bg-[#0B0F17] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <div className="relative aspect-square w-full bg-[#0B0F17]">
                      <Image
                        src={override?.src || story.imageSrc}
                        alt={story.alt}
                        fill
                        loading="eager"
                        draggable={false}
                        sizes="(min-width: 1024px) 260px, (min-width: 768px) 24vw, 78vw"
                        className="object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <button
                        type="button"
                        data-story-play=""
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveStoryId(story.id);
                        }}
                        aria-label={`Play video story: ${story.title}`}
                        className="absolute right-3 bottom-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0453CD] text-white shadow-lg ring-2 ring-white/30 transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <Play weight="fill" className="ml-0.5 size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          BAND 5: MID-PAGE ROYAL-BLUE DIAGNOSTIC CTA BAND
         =================================================================== */}
      <section
        id="diagnostic"
        aria-labelledby="diagnostic-headline"
        data-a11y-rest="strip-gradients"
        className="relative overflow-hidden border-y border-[#003D9B] bg-[#0052CC] bg-gradient-to-r from-[#003D9B] via-[#0052CC] to-[#0D2B45] py-9 text-white sm:py-10"
      >
        <div className="vip-dark-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <motion.div
          {...revealProps}
          className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 text-center sm:px-8"
        >
          <h2
            id="diagnostic-headline"
            className="font-headline text-2xl leading-[30px] font-semibold tracking-[-0.25px] text-balance text-white"
          >
            Find out what is actually slowing your organization down.
          </h2>
          <button
            type="button"
            onClick={() => setQuizOpen(true)}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0052CC] shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F5F7FA] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Take a Quiz</span>
            <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
          </button>
          <p className="text-[13px] leading-5 text-[#E9F1FF]">
            Start with a diagnostic conversation or take the 3-minute Business Health Check.
          </p>
        </motion.div>
      </section>

      {/* ===================================================================
          BAND 6: ABOUT / BIO SPLIT SECTION (INTRODUCING LOKESH SIR)
         =================================================================== */}
      <section
        id="about"
        aria-labelledby="founder-headline"
        data-a11y-rest="strip-gradients"
        className="subtle-dot-bg bg-white py-12 sm:py-16"
      >
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-10">
            <div className="md:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#D0D7E2] bg-[#F5F7FA] shadow-md">
                <div className="relative aspect-square w-full sm:aspect-[10/11]">
                  <Image
                    src={meetPortraitSrc || "/lokesh-about.jpg"}
                    alt="Lokesh Rohilla — Business Doctor"
                    fill
                    unoptimized
                    loading="eager"
                    sizes="(min-width: 768px) 560px, 100vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-5 sm:gap-6 md:col-span-6">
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

              <blockquote className="rounded-r border-l-2 border-[#0453CD] bg-[#F5F7FA] px-5 py-4 sm:px-6">
                <p className="font-headline text-base leading-6 font-semibold text-pretty text-[#1A1C1C] sm:text-lg">
                  {FOUNDER_SECTION.quoteLead}
                  <span className="text-[#0453CD]">{FOUNDER_SECTION.quoteAccent}</span>
                </p>
              </blockquote>

              <div className="grid grid-cols-2 gap-3 pt-1 sm:gap-4">
                <div className="rounded-xl border border-[#D0D7E2] bg-[#F5F7FA] p-4">
                  <span className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded bg-[#DAE2FF] text-[#0052CC]">
                    <Medal weight="regular" className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mb-1 font-display text-xl font-semibold text-[#0052CC] sm:text-2xl">
                    {FOUNDER_SECTION.stats[0].value}
                  </p>
                  <p className="text-xs font-semibold text-[#434654]">
                    {FOUNDER_SECTION.stats[0].label}
                  </p>
                </div>

                <div className="rounded-xl border border-[#D0D7E2] bg-[#F5F7FA] p-4">
                  <span className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded bg-[#DAE2FF] text-[#0052CC]">
                    <Buildings weight="regular" className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mb-1 font-display text-xl font-semibold text-[#0052CC] sm:text-2xl">
                    {FOUNDER_SECTION.stats[1].value}
                  </p>
                  <p className="text-xs font-semibold text-[#434654]">
                    {FOUNDER_SECTION.stats[1].label}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          BAND 7: BOTTOM CONVERSION BAND (DARK ROUNDED CARD)
         =================================================================== */}
      <section
        id="contact"
        aria-labelledby="closing-summit-headline"
        className="border-t border-[#D0D7E2] bg-[#F5F7FA] px-4 py-12 sm:px-8 sm:py-16"
      >
        <motion.div
          {...revealProps}
          data-a11y-rest="strip-gradients"
          className="relative mx-auto flex max-w-4xl flex-col items-center gap-5 overflow-hidden rounded-xl bg-[#0B0F17] px-5 py-10 text-center text-[#F0F1F1] shadow-lg sm:gap-6 sm:px-8 sm:py-12"
        >
          <div className="vip-dark-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <p className="relative z-10 text-xs font-semibold tracking-widest text-[#B2C5FF] uppercase">
            Kathmandu Marriott Hotel &bull; Magh 15, 16 &amp; 17
          </p>
          <h2
            id="closing-summit-headline"
            className="relative z-10 font-display text-[26px] leading-[32px] font-bold tracking-[-0.5px] text-balance text-[#F0F1F1] sm:text-[28px] sm:leading-[34px] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
          >
            Reserve your seat for the 3-Day Business Summit.
          </h2>
          <p className="relative z-10 max-w-2xl text-base leading-6 text-pretty text-[#D0D7E2] sm:text-lg sm:leading-7">
            Three days in person with Lokesh Rohilla&mdash;diagnostic frameworks, systems architecture, and executive alignment you can take straight back to your team.
          </p>
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-register=""
              onClick={() => setModalOpen(true)}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B2C5FF] px-8 py-3.5 text-sm font-semibold text-[#1A1C1C] transition-all duration-150 hover:-translate-y-0.5 hover:opacity-95 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2C5FF] sm:py-4"
            >
              <span>Book Now</span>
              <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
            </button>
            <a
              href={WHATSAPP_CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-white/20 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:py-4"
            >
              <WhatsappLogo weight="fill" className="size-4 text-[#4ADE80]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          BAND 8: FREQUENTLY ASKED QUESTIONS (8 ITEMS)
         =================================================================== */}
      <section
        id="faq"
        aria-labelledby="faq-headline"
        className="border-t border-[#D0D7E2] bg-white py-12 sm:py-16"
      >
        <motion.div {...revealProps} className="mx-auto max-w-4xl px-4 sm:px-8">
          <div className="mb-7 flex flex-col justify-between gap-4 md:mb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-1 text-xs font-semibold tracking-widest text-[#0453CD] uppercase">
                Questions &amp; Answers
              </p>
              <h2
                id="faq-headline"
                className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
              >
                Frequently Asked Questions
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-6 text-pretty text-[#434654]">
              Everything you need to know about programme investment, complimentary demo sessions, and seat reservation.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:gap-4">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-colors duration-150 ${
                    isOpen
                      ? "border-[#0052CC] bg-[#F5F7FA]"
                      : "border-[#D0D7E2] bg-white hover:border-[#0052CC]/50"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD] sm:px-6"
                  >
                    <span className="font-headline text-base leading-6 font-semibold text-[#1A1C1C] sm:text-lg">
                      {item.question}
                    </span>
                    <CaretDown
                      weight="bold"
                      aria-hidden="true"
                      className={`size-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#0453CD]" : "text-[#434654]"
                      }`}
                    />
                  </button>
                  {isOpen ? (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                      <p className="text-[15px] leading-6 text-pretty text-[#434654]">
                        {item.answer}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          BAND 9: OFFICE LOCATION, GOOGLE MAPS & CONTACT DETAILS
         =================================================================== */}
      <section
        id="location"
        aria-labelledby="location-headline"
        className="border-t border-[#D0D7E2] bg-[#F5F7FA] py-12 sm:py-16"
      >
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-1 text-xs font-semibold tracking-widest text-[#0453CD] uppercase">
                Visit Or Reach Our Team
              </p>
              <h2
                id="location-headline"
                className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
              >
                Office Location &amp; Contact Details
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-6 text-pretty text-[#434654] md:text-right">
              Complimentary 45-minute demo sessions are hosted on scheduled Saturdays at the Business Doctor office after reserving your seat.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left: Office & Direct Contact Card */}
            <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#D0D7E2] bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF] text-[#0052CC]">
                    <MapPin weight="fill" className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#0453CD] uppercase">
                      Office Address
                    </p>
                    <p className="mt-0.5 font-headline text-base font-semibold text-[#1A1C1C]">
                      {OFFICE_DETAILS.officeName}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#434654]">
                      {OFFICE_DETAILS.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF] text-[#0052CC]">
                    <Buildings weight="fill" className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#0453CD] uppercase">
                      3-Day Summit Venue
                    </p>
                    <p className="mt-0.5 font-headline text-base font-semibold text-[#1A1C1C]">
                      {OFFICE_DETAILS.summitVenue}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#434654]">
                      {SUMMIT_EVENT.dates} &bull; 9:00 AM &ndash; 5:30 PM NST
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF] text-[#0052CC]">
                    <Phone weight="fill" className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#0453CD] uppercase">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={OFFICE_DETAILS.phoneHref}
                      className="mt-0.5 block font-headline text-base font-semibold text-[#1A1C1C] transition-colors hover:text-[#0052CC]"
                    >
                      {OFFICE_DETAILS.phoneDisplay}
                    </a>
                    <p className="mt-0.5 text-xs text-[#434654]">
                      Direct inquiries, seat reservations &amp; group bookings
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF] text-[#0052CC]">
                    <EnvelopeSimple weight="fill" className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#0453CD] uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${OFFICE_DETAILS.email}`}
                      className="mt-0.5 block font-headline text-base font-semibold text-[#1A1C1C] transition-colors hover:text-[#0052CC]"
                    >
                      {OFFICE_DETAILS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF] text-[#0052CC]">
                    <Clock weight="fill" className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#0453CD] uppercase">
                      Office Hours
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#1A1C1C]">
                      {OFFICE_DETAILS.hours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#D0D7E2] pt-5">
                <a
                  href={WHATSAPP_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0052CC] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#003D9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 sm:px-5"
                >
                  <WhatsappLogo weight="fill" className="size-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={OFFICE_DETAILS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#D0D7E2] bg-white px-4 py-3 text-sm font-semibold text-[#1A1C1C] transition-colors hover:border-[#0052CC] hover:text-[#0052CC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] sm:px-5"
                >
                  <span>Directions</span>
                  <ArrowSquareOut weight="bold" className="size-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: Interactive Google Map */}
            <div className="flex flex-col overflow-hidden rounded-xl border border-[#D0D7E2] bg-white shadow-xs lg:col-span-7">
              <div className="relative min-h-[320px] flex-1 bg-[#E5EAF2] sm:min-h-[420px]">
                <iframe
                  src={OFFICE_DETAILS.mapsEmbedUrl}
                  title="Business Doctor Office Location Map — Khumaltar Height, Civil Homes, Phase IV, Lalitpur"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0B0F17] px-5 py-3.5 text-[#F0F1F1]">
                <span className="text-xs font-semibold tracking-wide text-[#D0D7E2]">
                  {OFFICE_DETAILS.officeName} &bull; {OFFICE_DETAILS.address}
                </span>
                <a
                  href={OFFICE_DETAILS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#B2C5FF] underline underline-offset-4 hover:text-white"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F17]/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPlayingReelId(null);
          }}
        >
          <div className="relative flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0B0F17] shadow-2xl">
            {/* Lightbox Header with Speaker Name, Role & Fullscreen/Close Controls */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">
                  {activeLightboxReel.speakerName}
                </p>
                <p className="truncate text-xs text-[#B2C5FF]">
                  {activeLightboxReel.speakerRole}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  data-reel-fullscreen=""
                  onClick={handleReelFullscreen}
                  aria-label="Watch reel in full screen"
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2C5FF]"
                >
                  <CornersOut weight="bold" className="size-4" aria-hidden="true" />
                  <span>Full Screen</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPlayingReelId(null)}
                  aria-label="Close reel player"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2C5FF]"
                >
                  <X weight="bold" className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Tall 9:16 Video Container — plenty of space for native controls + fullscreen */}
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

            {/* Footer Navigation between Reels */}
            <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#0B0F17] px-4 py-3 text-white">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">
                  {activeLightboxReel.title}
                </p>
                <p className="text-[11px] text-[#94A3B8]">
                  Reel {activeLightboxIndex + 1} of {visibleReels.length} &bull;{" "}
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
                          (activeLightboxIndex - 1 + visibleReels.length) %
                            visibleReels.length
                        ].id,
                      )
                    }
                    aria-label="Previous reel"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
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
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
                  >
                    <CaretRight weight="bold" className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {/* ===================================================================
          1-CLICK FULLSCREEN CLIENT VIDEO STORY LIGHTBOX MODAL
         =================================================================== */}
      {activeStoryItem ? (
        <div
          id="story-lightbox-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeStoryItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F17]/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveStoryId(null);
          }}
        >
          <div className="relative flex w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0B0F17] shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">{activeStoryItem.title}</p>
                <p className="truncate text-xs text-[#B2C5FF]">{activeStoryItem.orgLabel}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  data-story-fullscreen=""
                  onClick={handleStoryFullscreen}
                  aria-label="Watch video story in full screen"
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2C5FF]"
                >
                  <CornersOut weight="bold" className="size-4" aria-hidden="true" />
                  <span>Full Screen</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStoryId(null)}
                  aria-label="Close video story player"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2C5FF]"
                >
                  <X weight="bold" className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative mx-auto flex h-[64dvh] w-full items-center justify-center bg-black sm:h-[72dvh]">
              <video
                ref={storyVideoRef}
                key={activeStoryItem.id}
                src={activeStoryItem.videoSrc}
                poster={activeStoryItem.imageSrc}
                controls
                autoPlay
                playsInline
                preload="auto"
                className="h-full w-full bg-black object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#0B0F17] px-4 py-3 text-white">
              <div className="min-w-0">
                <p className="text-[11px] text-[#94A3B8]">
                  Story {activeStoryIndex + 1} of {shuffledStories.length}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStoryId(
                      shuffledStories[
                        (activeStoryIndex - 1 + shuffledStories.length) %
                          shuffledStories.length
                      ].id,
                    )
                  }
                  aria-label="Previous video story"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
                >
                  <CaretLeft weight="bold" className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStoryId(
                      shuffledStories[(activeStoryIndex + 1) % shuffledStories.length].id,
                    )
                  }
                  aria-label="Next video story"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
                >
                  <CaretRight weight="bold" className="size-4" aria-hidden="true" />
                </button>
              </div>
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

      {cookiePopupOpen ? (
        <aside
          id="cookie-consent-popup"
          role="dialog"
          aria-label="Cookie Preferences"
          className="fixed inset-x-4 bottom-20 z-40 rounded-xl border border-[#D0D7E2] bg-white p-4 shadow-xl sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-md sm:p-5"
        >
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF] text-[#0052CC]">
              <Cookie weight="fill" className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-headline text-sm font-semibold text-[#1A1C1C]">
                  We Use Cookies
                </h3>
                <button
                  type="button"
                  onClick={handleEssentialCookiesOnly}
                  aria-label="Close cookie popup"
                  className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#434654] transition-colors hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
                >
                  <X weight="bold" className="size-3.5" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-1 text-xs leading-5 text-[#434654]">
                We use cookies on this device to remember your preferences and display live
                early-bird seat availability. See our{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#0052CC] underline underline-offset-2 hover:text-[#003D9B]"
                >
                  Privacy Policy
                </Link>
                .
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-cookie-accept=""
                  onClick={handleAcceptCookies}
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#0052CC] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#003D9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
                >
                  Accept Cookies
                </button>
                <button
                  type="button"
                  data-cookie-essential=""
                  onClick={handleEssentialCookiesOnly}
                  className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#D0D7E2] bg-white px-4 py-2 text-xs font-semibold text-[#1A1C1C] transition-colors hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
                >
                  Essential Only
                </button>
              </div>
            </div>
          </div>
        </aside>
      ) : null}

      <SummitRegisterModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <SummitAssistant />
    </div>
  );
}
