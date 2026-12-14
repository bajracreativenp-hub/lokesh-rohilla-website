"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CaretDown,
  CaretLeft,
  CaretRight,
  MonitorPlay,
  Pause,
  Play,
} from "@phosphor-icons/react/dist/ssr";

import type { TestimonialVideoOverride } from "@/components/sections/testimonials";
import {
  EXPERIENCE_ORGS,
  FAQ_ITEMS,
  FOUNDER_SECTION,
  HEALTH_CHECK_STEPS,
  REEL_ITEMS,
  REEL_TABS,
  resolveYouTubeEmbed,
  SUMMIT_EVENT,
  VIDEO_STORIES,
  type ReelCategory,
} from "@/components/sites/summit-landing/data";
import { SummitRegisterModal } from "@/components/sites/summit-landing/register-modal";
import { SummitAssistant } from "@/components/sites/summit-landing/summit-assistant";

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
  heroArtworkSrc = "/lokesh-hunger.png",
  heroVideoUrl,
  meetPortraitSrc = "/hero-artwork.jpg",
  videoOverrides = [],
}: Props) {
  const [modalOpen, setModalOpen] = useState(false);

  // Live countdown timer — deterministic SSR defaults then updated on client mount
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
  const [heroPlaying, setHeroPlaying] = useState(false);

  // Interactive Reel Tabs & Active Vertical Player
  const [activeTab, setActiveTab] = useState<ReelCategory>("all");
  const [selectedReelId, setSelectedReelId] = useState(REEL_ITEMS[0].id);
  const [reelPlaying, setReelPlaying] = useState(false);

  const visibleReels =
    activeTab === "all"
      ? REEL_ITEMS
      : REEL_ITEMS.filter((item) => item.category === activeTab);

  const activeReel =
    visibleReels.find((item) => item.id === selectedReelId) ?? visibleReels[0];

  function handleSelectTab(tab: ReelCategory) {
    setActiveTab(tab);
    const filtered =
      tab === "all"
        ? REEL_ITEMS
        : REEL_ITEMS.filter((item) => item.category === tab);
    if (filtered.length && !filtered.some((item) => item.id === selectedReelId)) {
      setSelectedReelId(filtered[0].id);
      setReelPlaying(false);
    }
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
          BAND 1: ASYMMETRIC EDITORIAL SPLIT HERO
         =================================================================== */}
      <section
        aria-labelledby="summit-hero-headline"
        className="border-b border-[#D0D7E2] bg-white"
      >
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Column: Thesis, Actions, Live Countdown */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#0052CC] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0052CC]" aria-hidden="true" />
                  {SUMMIT_EVENT.eyebrow}
                </span>
                <span className="text-[#D0D7E2]" aria-hidden="true">
                  /
                </span>
                <span className="text-xs font-semibold tracking-wider text-[#434654] uppercase">
                  {SUMMIT_EVENT.dates}
                </span>
                <span className="text-[#D0D7E2]" aria-hidden="true">
                  /
                </span>
                <span className="text-xs font-semibold tracking-wider text-[#434654] uppercase">
                  {SUMMIT_EVENT.venue}
                </span>
              </div>

              <h1
                id="summit-hero-headline"
                className="font-display text-[32px] leading-[38px] font-bold tracking-[-0.75px] text-balance text-[#1A1C1C] md:text-[56px] md:leading-[62px] md:tracking-[-1.5px]"
              >
                {SUMMIT_EVENT.headlineLead}
                <span className="text-[#0052CC]">{SUMMIT_EVENT.headlineAccent}</span>
              </h1>

              <p className="max-w-xl text-lg leading-7 text-pretty text-[#434654]">
                {SUMMIT_EVENT.ledePrefix}
                <strong className="font-semibold text-[#1A1C1C]">
                  {SUMMIT_EVENT.ledeStrong}
                </strong>
                {SUMMIT_EVENT.ledeSuffix}
              </p>

              {/* Primary & Secondary CTA Row */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  data-open-register=""
                  onClick={() => setModalOpen(true)}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded bg-[#0052CC] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#003D9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
                >
                  <span>Register Now</span>
                  <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
                </button>
                <Link
                  href="/services/business-consultation#health-checker"
                  className="inline-flex items-center justify-center gap-2 rounded border border-[#D0D7E2] bg-white px-5 py-3.5 text-sm font-semibold text-[#1A1C1C] transition-colors duration-150 hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
                >
                  <span>Run 3-Min Diagnostic</span>
                </Link>
              </div>

              {/* Integrated Architectural Countdown Strip */}
              <div className="mt-2 border-t border-[#D0D7E2] pt-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#434654] uppercase">
                      Summit Doors Open In
                    </p>
                    <p className="text-[13px] leading-5 text-[#5D6679]">
                      Limited seats &middot; Executive &amp; VIP Pass
                    </p>
                  </div>

                  <div className="inline-flex w-fit items-center rounded bg-[#0B0F17] px-5 py-3 text-[#F0F1F1]">
                    <div
                      id="summit-countdown"
                      className="flex items-center gap-4 text-center"
                      aria-label="Countdown to 3-Day Business Summit"
                    >
                      <div>
                        <span className="block font-display text-2xl font-semibold tabular-nums text-[#F0F1F1]">
                          {countdown.days}
                        </span>
                        <span className="block text-xs font-semibold text-[#B8C0CE]">
                          days
                        </span>
                      </div>
                      <span className="mb-4 font-display text-lg text-[#788296]" aria-hidden="true">
                        :
                      </span>
                      <div>
                        <span className="block font-display text-2xl font-semibold tabular-nums text-[#F0F1F1]">
                          {countdown.hours}
                        </span>
                        <span className="block text-xs font-semibold text-[#B8C0CE]">
                          hrs
                        </span>
                      </div>
                      <span className="mb-4 font-display text-lg text-[#788296]" aria-hidden="true">
                        :
                      </span>
                      <div>
                        <span className="block font-display text-2xl font-semibold tabular-nums text-[#F0F1F1]">
                          {countdown.mins}
                        </span>
                        <span className="block text-xs font-semibold text-[#B8C0CE]">
                          min
                        </span>
                      </div>
                      <span className="mb-4 font-display text-lg text-[#788296]" aria-hidden="true">
                        :
                      </span>
                      <div>
                        <span className="block font-display text-2xl font-semibold tabular-nums text-[#F0F1F1]">
                          {countdown.secs}
                        </span>
                        <span className="block text-xs font-semibold text-[#B8C0CE]">
                          sec
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Editorial Summit Briefing Frame */}
            <div className="lg:col-span-5">
              <div
                data-asset-slot="Hero artwork"
                className="overflow-hidden rounded border border-[#D0D7E2] bg-[#0B0F17]"
              >
                {/* Top Architectural Briefing Header */}
                <div className="flex items-center justify-between border-b border-[#434654]/30 bg-[#0B0F17] px-5 py-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#F0F1F1] uppercase">
                    <MonitorPlay weight="regular" className="size-4 text-[#B2C5FF]" aria-hidden="true" />
                    <span>Summit Briefing</span>
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-[#D0D7E2]">
                    {SUMMIT_EVENT.briefingDuration}
                  </span>
                </div>

                <div className="relative flex aspect-[4/5] w-full flex-col justify-end">
                  {heroPlaying && heroEmbed ? (
                    heroEmbed.isDirectVideo ? (
                      <video
                        src={heroEmbed.embedUrl}
                        controls
                        autoPlay
                        playsInline
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : (
                      <iframe
                        src={heroEmbed.embedUrl}
                        title="Lokesh Rohilla 3-Day Business Summit briefing"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full border-0"
                      />
                    )
                  ) : (
                    <>
                      <Image
                        src={heroArtworkSrc || "/lokesh-hunger.png"}
                        alt="Lokesh Rohilla 3-Day Business Summit briefing"
                        fill
                        priority
                        sizes="(min-width: 1024px) 420px, 100vw"
                        className="object-cover object-[22%_top]"
                      />

                      {/* Bottom Solid Architectural Plate */}
                      <div className="relative z-10 mt-auto bg-[#0B0F17] px-5 py-4">
                        <div className="flex items-end justify-between gap-4">
                          <div>
                            <p className="mb-1 text-[13px] leading-5 text-[#D0D7E2]">
                              Listen. Understand.
                            </p>
                            <p className="font-display text-[28px] leading-[34px] font-bold tracking-tight text-[#F0F1F1] sm:text-[32px] sm:leading-[38px]">
                              SIMPLIFY
                            </p>
                          </div>

                          <button
                            id="hero-play-btn"
                            type="button"
                            onClick={() => setHeroPlaying((v) => !v)}
                            aria-label={
                              heroPlaying
                                ? "Pause 3-Day Business Summit briefing video"
                                : "Play 3-Day Business Summit briefing video"
                            }
                            className="inline-flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0052CC] text-white transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                          >
                            {heroPlaying ? (
                              <Pause weight="fill" className="size-6" aria-hidden="true" />
                            ) : (
                              <Play weight="fill" className="ml-0.5 size-6" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {heroPlaying ? (
                  <div
                    id="hero-video-status"
                    className="flex items-center justify-between border-t border-[#434654]/40 bg-[#003D9B] px-4 py-2 text-white"
                  >
                    <span className="text-xs font-semibold tracking-wider uppercase">
                      Playing: Summit Briefing (00:14 / {SUMMIT_EVENT.briefingDuration})
                    </span>
                    <button
                      type="button"
                      onClick={() => setHeroPlaying(false)}
                      className="cursor-pointer text-xs font-semibold underline underline-offset-4 hover:opacity-80"
                    >
                      Pause
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          BAND 2: ORGANIZATIONS STRIP
         =================================================================== */}
      <section
        aria-label="Organizations Lokesh Rohilla has worked with"
        className="border-b border-[#D0D7E2] bg-[#F5F7FA] py-6"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 sm:px-8 md:flex-row md:items-center">
          <p className="shrink-0 text-xs font-semibold tracking-widest text-[#434654] uppercase">
            Experience Across
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {EXPERIENCE_ORGS.map((org) => (
              <span
                key={org}
                className="font-headline text-sm font-semibold tracking-wider text-[#1A1C1C] uppercase"
              >
                {org}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          BAND 3: INTERACTIVE REEL TABS SHOWCASE
         =================================================================== */}
      <section id="reels" aria-labelledby="reels-headline" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-6 border-b border-[#D0D7E2] pb-6 md:flex-row md:items-end">
            <div>
              <p className="mb-1 text-xs font-semibold tracking-widest text-[#0052CC] uppercase">
                01 / Field Notes In Motion
              </p>
              <h2
                id="reels-headline"
                className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
              >
                Diagnostic Reels
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-6 text-pretty text-[#434654]">
              Short, unscripted breakdowns from operational turnarounds, pre-opening systems, and executive leadership engagements.
            </p>
          </div>

          {/* Architectural Underline Tabs */}
          <div>
            <div
              role="tablist"
              aria-label="Reel categories"
              className="mb-8 flex flex-wrap items-center gap-6 border-b border-[#D0D7E2]"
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
                    className={`-mb-px cursor-pointer border-b-2 pb-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none ${
                      selected
                        ? "border-[#0052CC] text-[#0052CC]"
                        : "border-transparent text-[#434654] hover:text-[#1A1C1C]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tabbed Split Reel Player Stage */}
            <div
              id="reel-player-stage"
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              tabIndex={0}
              className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
            >
              {/* Left: Featured 9:16 Vertical Reel Player */}
              <div className="flex justify-center lg:col-span-5 lg:justify-start">
                <div className="relative w-full max-w-sm overflow-hidden rounded border border-[#D0D7E2] bg-[#0B0F17]">
                  <div className="relative flex aspect-[9/16] w-full flex-col justify-between">
                    <Image
                      src={activeReel.imageSrc}
                      alt={`Diagnostic Reel: ${activeReel.title}`}
                      fill
                      loading="eager"
                      sizes="(min-width: 1024px) 384px, 100vw"
                      className="object-cover"
                    />

                    {/* Top Pills */}
                    <div className="relative z-10 flex items-center justify-between p-4">
                      <span className="rounded bg-[#0B0F17] px-2.5 py-1 text-xs font-semibold tracking-wider text-[#F0F1F1] uppercase">
                        {activeReel.categoryLabel}
                      </span>
                      <span className="rounded bg-[#0B0F17] px-2.5 py-1 text-xs font-semibold tabular-nums text-[#F0F1F1]">
                        {activeReel.duration}
                      </span>
                    </div>

                    {/* Bottom Solid Caption Area */}
                    <div className="relative z-10 mt-auto bg-[#0B0F17] p-5 text-[#F0F1F1]">
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <h3 className="mb-1 font-headline text-2xl leading-[30px] font-semibold text-[#F0F1F1]">
                            {activeReel.title}
                          </h3>
                          <p className="text-[13px] leading-5 text-pretty text-[#D0D7E2]">
                            {reelPlaying
                              ? `Playing reel (${activeReel.duration}) — ${activeReel.desc}`
                              : activeReel.desc}
                          </p>
                        </div>
                        <button
                          id="reel-play-toggle"
                          type="button"
                          onClick={() => setReelPlaying((v) => !v)}
                          aria-label={reelPlaying ? "Pause selected reel" : "Play selected reel"}
                          className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0052CC] text-white transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          {reelPlaying ? (
                            <Pause weight="fill" className="size-5" aria-hidden="true" />
                          ) : (
                            <Play weight="fill" className="ml-0.5 size-5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Hairline-Indexed Reel Queue */}
              <div className="flex flex-col lg:col-span-7">
                <div className="flex items-center justify-between border-b border-[#D0D7E2] pb-2">
                  <span className="text-xs font-semibold tracking-wider text-[#434654] uppercase">
                    Select A Reel To Preview
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-[#434654]">
                    Showing {visibleReels.length}{" "}
                    {visibleReels.length === 1 ? "reel" : "reels"}
                  </span>
                </div>

                <div className="divide-y divide-[#D0D7E2] border-b border-[#D0D7E2]">
                  {visibleReels.map((reel) => {
                    const isActive = reel.id === activeReel.id;
                    return (
                      <button
                        key={reel.id}
                        type="button"
                        data-reel-item=""
                        onClick={() => {
                          setSelectedReelId(reel.id);
                          setReelPlaying(false);
                        }}
                        className={`flex w-full cursor-pointer items-center gap-4 border-l-2 px-4 py-4 text-left transition-colors duration-150 ${
                          isActive
                            ? "border-[#0052CC] bg-[#F5F7FA]"
                            : "border-transparent bg-white hover:bg-[#F5F7FA]"
                        }`}
                      >
                        <span
                          className={`text-xs font-semibold tabular-nums ${
                            isActive ? "text-[#0052CC]" : "text-[#434654]"
                          }`}
                        >
                          {reel.index}
                        </span>
                        <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded bg-[#0B0F17]">
                          <Image
                            src={reel.imageSrc}
                            alt={`${reel.title} thumbnail`}
                            fill
                            loading="eager"
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="mb-0.5 flex items-center justify-between gap-2">
                            <span
                              className={`text-xs font-semibold tracking-wider uppercase ${
                                isActive ? "text-[#0052CC]" : "text-[#434654]"
                              }`}
                            >
                              {reel.categoryLabel}
                            </span>
                            <span className="text-xs font-semibold tabular-nums text-[#434654]">
                              {reel.duration}
                            </span>
                          </div>
                          <h4 className="font-headline text-lg leading-6 font-semibold text-[#1A1C1C]">
                            {reel.title}
                          </h4>
                          <p className="text-[13px] leading-5 text-[#434654]">
                            {reel.queueSummary}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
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
              <p className="mb-1 text-xs font-semibold tracking-widest text-[#0052CC] uppercase">
                02 / Video Stories &amp; Outcomes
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
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded border border-[#D0D7E2] bg-white text-[#1A1C1C] transition-colors duration-150 hover:bg-[#EEF2F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
              >
                <CaretLeft weight="bold" className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollReviews(1)}
                aria-label="Scroll videos right"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded border border-[#D0D7E2] bg-white text-[#1A1C1C] transition-colors duration-150 hover:bg-[#EEF2F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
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
                  className="flex w-[86%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded border border-[#D0D7E2] bg-white sm:w-[68%] md:w-[44%]"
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
                            <span className="rounded bg-[#0B0F17] px-2.5 py-1 text-xs font-semibold tracking-wider text-[#F0F1F1] uppercase">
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
                            className="absolute right-3 bottom-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0052CC] text-white transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
                      <p className="mb-1 text-xs font-semibold tracking-wider text-[#0052CC] uppercase">
                        {story.orgLabel}
                      </p>
                      <h3 className="mb-1 font-headline text-lg leading-6 font-semibold text-[#1A1C1C]">
                        {story.title}
                      </h3>
                      <p className="text-[13px] leading-5 text-pretty text-[#434654]">
                        {story.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#D0D7E2] px-6 py-2.5">
                    <span className="text-xs font-semibold text-[#434654]">
                      Case Video &bull; {isPlaying ? "Playing" : "Ready"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveStoryId(isPlaying ? null : story.id)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-[13px] font-medium text-[#0052CC] underline-offset-4 hover:underline"
                    >
                      <span>{isPlaying ? "Pause Video" : "Watch Video"}</span>
                      <ArrowRight weight="bold" className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          BAND 5: ARCHITECTURAL DIAGNOSTIC SPLIT BAND
         =================================================================== */}
      <section
        id="diagnostic"
        aria-labelledby="diagnostic-headline"
        className="border-y border-[#D0D7E2] bg-white py-16"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest text-[#0052CC] uppercase">
                03 / 3-Minute Business Health Check
              </p>
              <h2
                id="diagnostic-headline"
                className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-balance text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
              >
                Find out what is actually slowing your organization down.
              </h2>
              <p className="max-w-xl text-[15px] leading-6 text-pretty text-[#434654]">
                Before the 3-Day Business Summit, benchmark your team across founder dependency, operational handoffs, and SOP readiness.
              </p>
              <div className="pt-1">
                <Link
                  href="/services/business-consultation#health-checker"
                  className="inline-flex items-center justify-center gap-2 rounded bg-[#0052CC] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#003D9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
                >
                  <span>Take a Quiz</span>
                  <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="divide-y divide-[#D0D7E2] rounded border border-[#D0D7E2] bg-[#F5F7FA]">
                {HEALTH_CHECK_STEPS.map((step) => (
                  <div key={step.index} className="flex items-start gap-4 p-4">
                    <span className="pt-0.5 text-xs font-semibold tabular-nums text-[#0052CC]">
                      {step.index}
                    </span>
                    <div>
                      <p className="font-headline text-lg leading-6 font-semibold text-[#1A1C1C]">
                        {step.title}
                      </p>
                      <p className="text-[13px] leading-5 text-[#434654]">{step.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          BAND 6: ABOUT / BIO SPLIT SECTION
         =================================================================== */}
      <section
        id="about"
        aria-labelledby="founder-headline"
        className="bg-[#F5F7FA] py-16"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded border border-[#D0D7E2] bg-white">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={meetPortraitSrc || "/hero-artwork.jpg"}
                    alt="Lokesh Rohilla — Business Doctor"
                    fill
                    loading="eager"
                    sizes="(min-width: 768px) 420px, 100vw"
                    className="object-cover object-[50%_18%]"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#D0D7E2] px-4 py-2.5">
                  <span className="text-xs font-semibold tracking-wider text-[#1A1C1C] uppercase">
                    Lokesh Rohilla
                  </span>
                  <span className="text-[13px] leading-5 text-[#434654]">Business Doctor</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 md:col-span-7">
              <div>
                <p className="mb-2 text-xs font-semibold tracking-widest text-[#0052CC] uppercase">
                  {FOUNDER_SECTION.eyebrow}
                </p>
                <h2
                  id="founder-headline"
                  className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-balance text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
                >
                  {FOUNDER_SECTION.headlineLead}
                  <span className="text-[#0052CC]">{FOUNDER_SECTION.headlineAccent}</span>
                </h2>
              </div>

              <p className="text-[15px] leading-6 text-pretty text-[#434654]">
                {FOUNDER_SECTION.bio}
              </p>

              <blockquote className="border-l-2 border-[#0052CC] py-1 pl-6">
                <p className="font-headline text-lg leading-6 font-semibold text-pretty text-[#1A1C1C]">
                  {FOUNDER_SECTION.quoteLead}
                  <span className="text-[#0052CC]">{FOUNDER_SECTION.quoteAccent}</span>
                </p>
              </blockquote>

              <div className="grid grid-cols-1 gap-6 border-t border-[#D0D7E2] pt-6 sm:grid-cols-2">
                {FOUNDER_SECTION.stats.map((stat) => (
                  <div key={stat.value}>
                    <p className="mb-1 font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-[#1A1C1C]">
                      {stat.value}
                    </p>
                    <p className="text-[13px] leading-5 text-[#434654]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          BAND 7: SUMMIT Q&A ACCORDION
         =================================================================== */}
      <section
        id="faq"
        aria-labelledby="faq-headline"
        className="border-t border-[#D0D7E2] bg-white py-16"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-1 text-xs font-semibold tracking-widest text-[#0052CC] uppercase">
                05 / Questions &amp; Answers
              </p>
              <h2
                id="faq-headline"
                className="mb-2 font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
              >
                Summit Q&amp;A
              </h2>
              <p className="text-[15px] leading-6 text-pretty text-[#434654]">
                Everything you need to know before reserving your seat at Kathmandu Marriott Hotel on Magh 15, 16 &amp; 17.
              </p>
            </div>

            <div className="divide-y divide-[#D0D7E2] border-y border-[#D0D7E2] lg:col-span-8">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={isOpen ? "bg-[#F5F7FA]/75" : "bg-transparent"}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
                    >
                      <span className="font-headline text-lg leading-6 font-semibold text-[#1A1C1C]">
                        {item.question}
                      </span>
                      <CaretDown
                        weight="bold"
                        aria-hidden="true"
                        className={`size-4 shrink-0 transition-transform duration-150 ${
                          isOpen ? "rotate-180 text-[#0052CC]" : "text-[#434654]"
                        }`}
                      />
                    </button>
                    {isOpen ? (
                      <div className="px-4 pb-6">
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
        </div>
      </section>

      {/* ===================================================================
          BAND 8: UNIFIED DARK ARCHITECTURAL CLOSING INVITATION
         =================================================================== */}
      <section
        aria-labelledby="closing-summit-headline"
        className="border-b border-[#434654]/30 bg-[#0B0F17] py-16 text-[#F0F1F1]"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 sm:px-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold tracking-widest text-[#B2C5FF] uppercase">
              Kathmandu Marriott Hotel &bull; Magh 15, 16 &amp; 17
            </p>
            <h2
              id="closing-summit-headline"
              className="mb-4 font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-balance text-[#F0F1F1] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
            >
              Reserve your seat for the 3-Day Business Summit.
            </h2>
            <p className="text-lg leading-7 text-pretty text-[#D0D7E2]">
              Three days in person with Lokesh Rohilla&mdash;diagnostic frameworks, systems architecture, and executive alignment you can take straight back to your team.
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              data-open-register=""
              onClick={() => setModalOpen(true)}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded bg-[#B2C5FF] px-7 py-4 text-sm font-semibold text-[#1A1C1C] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2C5FF]"
            >
              <span>Register Now</span>
              <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <SummitRegisterModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <SummitAssistant />
    </div>
  );
}
