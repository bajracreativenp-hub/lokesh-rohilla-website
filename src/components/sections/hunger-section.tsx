"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CaretLeft, CaretRight, Play, Star } from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { CountUp } from "@/components/ui/count-up";
import { Container } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { VideoModal } from "@/components/ui/video-modal";
import { impactMetrics } from "@/lib/content";

const SLIDES = [
  {
    copy: "From international aviation and five-star hospitality to hospitals, retail malls, and manufacturing floors—every Business Doctor engagement begins with a root-cause audit before recommending a single change.",
    stat1: { value: "18+", label: "years across hospitality, retail, healthcare, manufacturing & advisory" },
    stat2: { value: "9+", label: "named enterprise pre-openings, turnarounds, and operational setups" },
  },
  {
    copy: "Founded in 2021 in Lalitpur, Kathmandu, The Bookwishes Club trains professionals, founders, and students to replace stage anxiety with structured, calm articulation that holds under real pressure.",
    stat1: { value: "4.6★", label: "verified Google rating across 318+ member reviews" },
    stat2: { value: "18–20", label: "maximum cohort size so every participant practices on their feet" },
  },
  {
    copy: "Most transformations stall because solutions get funded before anyone agrees on the problem. Reversing that sequence eliminates wasted budget and builds systems your team owns after the engagement ends.",
    stat1: { value: "4 Steps", label: "Listen, Understand, Simplify, Transform—always in that order" },
    stat2: { value: "2–3 Wks", label: "focused diagnostic audit before scoping any 90-day implementation" },
  },
];

export function HungerSection({
  portraitSrc,
  videoThumbSrc,
  videoUrl,
}: {
  portraitSrc?: string;
  videoThumbSrc?: string;
  videoUrl?: string;
} = {}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const reduce = useReducedMotion();
  const hasVideo = Boolean(videoUrl?.trim());

  const prevSlide = () => {
    setSlideIndex((i) => (i === 0 ? SLIDES.length - 1 : i - 1));
  };

  const nextSlide = () => {
    setSlideIndex((i) => (i === SLIDES.length - 1 ? 0 : i + 1));
  };

  const activeSlide = SLIDES[slideIndex];

  return (
    <section aria-label="Operational diagnosis and personal calibration" className="hairline-y bg-canvas">
      <Container className="section-y">
        <Reveal>
          {/* Main Top Headline */}
          <h2 className="text-display-2 max-w-[22ch] leading-display-2 text-balance text-ink mb-10 sm:mb-14">
            Operational clarity for businesses. Calm conviction for the people leading them.
          </h2>

          {/* Interconnected Bento Section */}
          <div className="relative">
            {/* Row 1: Photo on Left (2/3), Text on Right (1/3) */}
            <div className="flex flex-col md:flex-row">
              <div className="relative flex w-full items-end overflow-visible md:w-2/3">
                <div
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 hidden h-20 w-20 translate-x-1/2 translate-y-1/2 md:block pointer-events-none z-0 bg-[#1e5ae6]"
                >
                  <div className="absolute h-20 w-20 translate-x-1/2 -translate-y-1/2 rounded-full bg-canvas" />
                  <div className="absolute h-20 w-20 -translate-x-1/2 translate-y-1/2 rounded-full bg-canvas" />
                </div>

                <div className="group relative z-10 flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl md:aspect-video bg-[#1e5ae6] shadow-none border-0">
                  <Image
                    src={portraitSrc || "/lokesh-hunger.png"}
                    alt="Lokesh Rohilla, founder of Business Doctor and The Bookwishes Club"
                    fill
                    sizes="(min-width: 768px) 66vw, 100vw"
                    className="object-cover object-left-top sm:object-center transition-transform duration-700 ease-brand group-hover:scale-[1.02]"
                    priority
                  />
                </div>
              </div>

              {/* Top-Right: Text container */}
              <div className="relative z-10 w-full py-6 md:w-1/3 md:p-8 lg:p-12 flex flex-col justify-center gap-6">
                <p className="text-base sm:text-lg leading-relaxed text-ink-muted">
                  Organizations rarely stall from a lack of effort. They stall because a solution was chosen
                  before the real bottleneck was understood. Eighteen years inside Hyatt International, Qatar Airways,
                  and cross-sector turnarounds shaped a simpler rule: diagnosis before prescription.
                </p>
                <div>
                  <Link
                    href="/about"
                    className="group inline-flex h-11 items-center gap-2 rounded-pill border border-hairline-strong bg-surface px-6 text-sm font-bold text-ink transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:border-ink hover:bg-surface-sunk hover:shadow-xs active:translate-y-0 active:scale-[0.98]"
                  >
                    <span>Read Lokesh&apos;s Story</span>
                    <ArrowRight
                      aria-hidden="true"
                      weight="bold"
                      className="size-3.5 transition-transform duration-200 ease-brand group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* Mobile connector bridge */}
            <div
              aria-hidden="true"
              className="grid h-5 grid-cols-5 md:hidden pointer-events-none bg-[#1e5ae6]"
            >
              <div className="col-span-2 rounded-r-full bg-canvas" />
              <div />
              <div className="col-span-2 rounded-l-full bg-canvas" />
            </div>

            {/* Row 2: Impact Metrics on Left (2/3), Media Frame on Right (1/3) */}
            <div className="flex flex-col items-stretch md:flex-row">
              <div className="flex h-auto w-full md:w-1/3 relative z-10">
                <div
                  role={hasVideo ? "button" : undefined}
                  tabIndex={hasVideo ? 0 : undefined}
                  onClick={hasVideo ? () => setVideoOpen(true) : undefined}
                  onKeyDown={
                    hasVideo
                      ? (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setVideoOpen(true);
                          }
                        }
                      : undefined
                  }
                  className={`group relative flex aspect-video w-full translate-x-0 items-center justify-center overflow-hidden rounded-2xl bg-neutral-900 shadow-none border-0 px-6 py-10 ${
                    hasVideo ? "cursor-pointer" : ""
                  }`}
                >
                  <Image
                    src={
                      videoThumbSrc ||
                      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80"
                    }
                    alt="Conference auditorium prepared for an executive leadership forum"
                    fill
                    sizes="(min-width: 768px) 34vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-brand group-hover:scale-105 opacity-80"
                  />
                  <div
                    className="absolute inset-0 hidden md:block pointer-events-none"
                    style={{
                      background: "radial-gradient(circle at 0% 0%, #1e5ae6 0%, #1e5ae6 25%, transparent 65%)",
                    }}
                  />
                  <div
                    className="absolute inset-0 block md:hidden pointer-events-none"
                    style={{
                      background: "linear-gradient(to top, transparent 50%, #1e5ae6 100%)",
                    }}
                  />

                  {hasVideo ? (
                    <div className="relative z-10 inline-flex items-center gap-2 rounded-pill bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-md border border-white/20 shadow-lift transition-all duration-200 ease-brand group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:bg-white/20">
                      <Play weight="fill" className="size-4 text-white" />
                      <span>Watch video</span>
                    </div>
                  ) : (
                    <div className="relative z-10 inline-flex items-center gap-2 rounded-pill bg-black/55 px-4 py-2 text-xs font-semibold tracking-wide text-white/95 backdrop-blur-md border border-white/15">
                      <span>Keynotes, Offsites & Live Cohorts</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Impact Metrics on desktop is on the left (2/3) */}
              <div className="relative z-10 order-last flex w-full flex-col justify-center md:order-first md:w-2/3 py-6 pr-4 sm:pr-8 md:pr-10 lg:pr-12">
                <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-6 lg:grid-cols-4 lg:gap-6">
                  {impactMetrics.map((item, index) => (
                    <div
                      key={item.label}
                      className={`flex flex-col gap-1.5 ${
                        index % 2 === 1
                          ? "border-l border-hairline pl-3 sm:pl-4 lg:pl-5"
                          : index > 0
                          ? "lg:border-l lg:border-hairline lg:pl-5"
                          : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                        <span className="tabular-nums text-2xl sm:text-3xl lg:text-3xl font-extrabold tracking-tight text-ink">
                          {item.value === "18+" ? (
                            <CountUp from={1} to={18} suffix="+" duration={1.5} delay={0.15} />
                          ) : (
                            item.value
                          )}
                        </span>
                        {"isRating" in item && item.isRating ? (
                          <span className="flex items-center text-amber-500" aria-label="Rating out of 5 stars">
                            <Star weight="fill" className="size-4 sm:size-5 text-amber-500" />
                          </span>
                        ) : (
                          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-accent">
                            {item.unit}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xs font-bold text-ink leading-snug sm:text-sm">
                        {item.label}
                      </h3>

                      <p className="text-[11px] leading-relaxed text-ink-muted">
                        {item.sub}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Evidence & Method Carousel */}
          <div className="mt-16 sm:mt-24 pt-12 sm:pt-16 border-t border-hairline">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <h3 className="text-display-2 leading-display-2 text-ink tracking-tight font-extrabold text-balance">
                  Diagnosis <br />
                  before action
                </h3>

                <div className="flex items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous evidence slide"
                    className="group inline-flex size-10 items-center justify-center rounded-full border border-hairline-strong bg-canvas text-ink transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:border-ink hover:bg-surface hover:shadow-2xs active:translate-y-0 active:scale-95"
                  >
                    <CaretLeft weight="bold" className="size-4 transition-transform duration-200 ease-brand group-hover:-translate-x-0.5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next evidence slide"
                    className="group inline-flex size-10 items-center justify-center rounded-full border border-hairline-strong bg-canvas text-ink transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:border-ink hover:bg-surface hover:shadow-2xs active:translate-y-0 active:scale-95"
                  >
                    <CaretRight weight="bold" className="size-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
                  </button>
                  <div className="ml-2 flex items-center gap-1.5">
                    {SLIDES.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSlideIndex(i)}
                        aria-label={`Evidence slide ${i + 1} of ${SLIDES.length}`}
                        aria-current={i === slideIndex ? "true" : undefined}
                        className={`h-2 rounded-pill transition-all duration-300 ease-brand ${
                          i === slideIndex
                            ? "w-6 bg-ink"
                            : "w-2 bg-hairline-strong hover:bg-ink/40"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slideIndex}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -10 }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
                    }
                    className="flex flex-col gap-6"
                  >
                    <p className="text-base sm:text-lg leading-relaxed text-ink-muted">
                      {activeSlide.copy}
                    </p>

                    <div className="grid grid-cols-2 gap-6 sm:gap-10 pt-2">
                      <div className="flex flex-col gap-1.5">
                        <span className="text-display-2 font-extrabold text-ink tracking-tight">
                          {activeSlide.stat1.value}
                        </span>
                        <span className="text-xs sm:text-sm text-ink-muted leading-snug">
                          {activeSlide.stat1.label}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <span className="text-display-2 font-extrabold text-ink tracking-tight">
                          {activeSlide.stat2.value}
                        </span>
                        <span className="text-xs sm:text-sm text-ink-muted leading-snug">
                          {activeSlide.stat2.label}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-2">
                  <Link
                    href="/services/business-consultation"
                    className="group inline-flex h-11 items-center gap-2 rounded-pill border border-hairline-strong bg-surface px-6 text-sm font-bold text-ink transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:border-ink hover:bg-surface-sunk hover:shadow-xs active:translate-y-0 active:scale-[0.98]"
                  >
                    <span>Explore Business Consultation</span>
                    <ArrowRight
                      aria-hidden="true"
                      weight="bold"
                      className="size-3.5 transition-transform duration-200 ease-brand group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      {hasVideo ? (
        <VideoModal
          isOpen={videoOpen}
          onClose={() => setVideoOpen(false)}
          title="Lokesh Rohilla — Keynote & Executive Session"
          videoSrc={videoUrl}
        />
      ) : null}
    </section>
  );
}
