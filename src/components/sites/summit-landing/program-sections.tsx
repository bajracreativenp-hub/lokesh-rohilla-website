"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle,
  XCircle,
} from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion } from "motion/react";

import { SUMMIT_EVENT } from "@/components/sites/summit-landing/data";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PROGRAM_EXPERIENCE = [
  "3 full days of intensive, diagnosis-first training led by Lokesh Rohilla",
  "Curated lunch and premium refreshments at Crowne Plaza Kathmandu Pulchowk by IHG",
  "Complete Summit Implementation Workbook and ready-to-use frameworks included",
  "All workshop materials and stationery provided—just bring your focus",
  "High-value networking with ambitious founders and business leaders across Nepal",
] as const;

const MUST_ATTEND_PILLARS = [
  {
    num: "01",
    title: "Diagnosis, Not Hype",
    body: "We don't sell motivation—we diagnose root causes. Backed by 19+ years of hands-on experience across 10+ sectors, Lokesh Rohilla brings proven systems that drive real results.",
  },
  {
    num: "02",
    title: "Built for Immediate Action",
    body: "This is a working summit, not a passive seminar. You'll map out practical systems right inside the room so your business can grow without leaning on you for every decision.",
  },
  {
    num: "03",
    title: "Fix Your Real Bottlenecks",
    body: "Whether you're dealing with shrinking margins, delayed collections, team dependency, or stagnant sales, leave with step-by-step solutions you can apply right away.",
  },
  {
    num: "04",
    title: "Step Into Your True Role",
    body: "Get crystal clear on where a founder should actually spend their time. Move out of daily firefighting and focus on the high-leverage decisions that accelerate growth.",
  },
  {
    num: "05",
    title: "A Clear Growth Roadmap",
    body: "Build a practical, adaptable plan you can execute immediately after the summit—keeping your brand differentiated and ahead of competitors in any market condition.",
  },
  {
    num: "06",
    title: "Systems That Scale Fast",
    body: "Streamline your core sales, operations, and accountability processes to unlock predictable, sustainable growth without sacrificing margins or personal time.",
  },
] as const;

const BEFORE_POINTS = [
  "The business depends entirely on you—long hours, constant firefighting, and zero personal freedom.",
  "Low accountability, endless follow-ups, internal friction, and heavy reliance on a few key individuals.",
  "Unpredictable sales, missed targets, heavy discounting, and weak market positioning.",
  "Cash flow pressure, delayed collections, and rising financial stress behind the scenes.",
  "Stagnant growth, shrinking margins, and no clear long-term direction despite hard work.",
] as const;

const AFTER_POINTS = [
  "Your business runs on documented systems, freeing your time for strategic leadership and peace of mind.",
  "A culture of ownership where teams execute independently with clear roles and measurable accountability.",
  "A structured sales and marketing engine delivering consistent leads, confident pricing, and hit targets.",
  "Strong cash flow discipline, tighter collections, and healthier reserves ensuring lasting stability.",
  "Sustained profit growth, a focused roadmap, and scalable systems built for expansion without burnout.",
] as const;

type CountdownParts = { days: string; hours: string; minutes: string; seconds: string };

function computeCountdown(targetMs: number): CountdownParts {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

export function ProgramHighlightsSections({ onBookNow }: { onBookNow: () => void }) {
  const reduceMotion = useReducedMotion();
  const [countdown, setCountdown] = useState<CountdownParts>({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  useEffect(() => {
    const targetMs = new Date(SUMMIT_EVENT.targetIso).getTime();
    const update = () => setCountdown(computeCountdown(targetMs));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const revealProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 as const },
        transition: { duration: 0.48, ease: EASE_OUT },
      };

  return (
    <>
      {/* ===================================================================
          SECTION A: NOW IS THE TIME — PROGRAM EXPERIENCE SPLIT
         =================================================================== */}
      <section
        id="now-is-the-time"
        aria-labelledby="now-is-the-time-headline"
        className="scroll-mt-[72px] border-t border-[#D0D7E2] bg-[#F5F7FA] py-12 sm:py-16"
      >
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Checklist */}
            <div className="flex flex-col gap-5 lg:col-span-6">
              <div>
                <p className="mb-1.5 text-xs font-semibold tracking-widest text-[#0453CD] uppercase">
                  Limited Early-Bird Cohort
                </p>
                <h2
                  id="now-is-the-time-headline"
                  className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
                >
                  Now Is The Time
                </h2>
              </div>

              <p className="text-[15px] leading-6 text-pretty text-[#434654] sm:text-base sm:leading-7">
                In an uncertain market, business owners{" "}
                <strong className="font-semibold text-[#1A1C1C]">need clarity, not noise.</strong>{" "}
                The {SUMMIT_EVENT.eyebrow} gives you the systems and diagnosis to stay in control,
                stabilize operations, and grow profitably while others stay stuck firefighting.
              </p>

              <div className="flex flex-col gap-2.5 pt-1">
                <p className="text-xs font-semibold tracking-wider text-[#1A1C1C] uppercase">
                  What&rsquo;s Included in the 3-Day Experience:
                </p>
                <ul className="flex flex-col gap-3">
                  {PROGRAM_EXPERIENCE.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle
                        weight="fill"
                        className="mt-0.5 size-5 shrink-0 text-[#0052CC]"
                        aria-hidden="true"
                      />
                      <span className="text-[15px] leading-6 text-[#1A1C1C]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onBookNow}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0052CC] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#003D9B] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD] focus-visible:ring-offset-2"
                >
                  <span>Reserve My Seat</span>
                  <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
                </button>
                <span className="text-xs font-medium text-[#5D6679]">
                  Rs. 4,999 reservation &bull; Early-bird Rs. 29,999 + VAT
                </span>
              </div>
            </div>

            {/* Right Authentic Branded Showcase Card */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#D0D7E2] bg-[#0B0F17] shadow-xl">
                <div className="relative aspect-[16/10] w-full bg-[#0B0F17]">
                  <Image
                    src="/hero-artwork.jpg"
                    alt="Lokesh Rohilla — Business Doctor, 3-Days Business Growth Summit"
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 1024px) 540px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="grid grid-cols-2 divide-x divide-y divide-white/10 border-t border-white/10 bg-[#0B0F17] text-center sm:grid-cols-4 sm:divide-y-0">
                  {[
                    { value: "3 Days", label: "Intensive" },
                    { value: "25 Seats", label: "Early-Bird" },
                    { value: "19+ Yrs", label: "Experience" },
                    { value: "10+", label: "Sectors" },
                  ].map((stat) => (
                    <div key={stat.label} className="px-3 py-4">
                      <p className="font-display text-lg font-bold text-[#B2C5FF] tabular-nums">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium tracking-wider text-[#D0D7E2] uppercase">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          SECTION B: WHAT MAKES THIS SUMMIT A MUST-ATTEND (6 CARDS)
         =================================================================== */}
      <section
        id="why-attend"
        aria-labelledby="why-attend-headline"
        className="subtle-dot-bg scroll-mt-[72px] border-t border-[#D0D7E2] bg-white py-12 sm:py-16"
      >
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-1.5 text-xs font-semibold tracking-widest text-[#0453CD] uppercase">
              Why Business Owners Attend
            </p>
            <h2
              id="why-attend-headline"
              className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-balance text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
            >
              What Makes This Summit a Must-Attend
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {MUST_ATTEND_PILLARS.map((pillar) => (
              <article
                key={pillar.num}
                className="group flex flex-col gap-3 rounded-2xl border border-[#D0D7E2] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0052CC]/40 hover:shadow-md"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0052CC] font-display text-sm font-bold text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
                  {pillar.num}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold tracking-[-0.2px] text-[#1A1C1C]">
                  {pillar.title}
                </h3>
                <p className="text-[15px] leading-6 text-pretty text-[#434654]">{pillar.body}</p>
              </article>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          SECTION C: OWN YOUR BUSINESS — BEFORE VS AFTER COMPARISON
         =================================================================== */}
      <section
        id="before-after"
        aria-labelledby="before-after-headline"
        className="scroll-mt-[72px] border-t border-[#D0D7E2] bg-[#F5F7FA] py-12 sm:py-16"
      >
        <motion.div {...revealProps} className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-1.5 text-xs font-semibold tracking-widest text-[#0453CD] uppercase">
              The Transformation
            </p>
            <h2
              id="before-after-headline"
              className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-balance text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
            >
              Own Your Business,{" "}
              <span className="text-[#0453CD]">Don&rsquo;t Let It Own You</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Before */}
            <div className="flex flex-col rounded-2xl border border-[#D0D7E2] border-t-4 border-t-[#94A3B8] bg-white p-6 shadow-xs sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-[#EEF2F6] pb-4">
                <h3 className="font-display text-xl font-bold tracking-[-0.25px] text-[#1A1C1C] sm:text-2xl">
                  Before the Summit
                </h3>
                <span className="rounded-full bg-[#F1F5F9] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#5D6679] uppercase">
                  Status Quo
                </span>
              </div>
              <ul className="flex flex-col gap-4">
                {BEFORE_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <XCircle
                      weight="fill"
                      className="mt-0.5 size-5 shrink-0 text-[#BA1A1A]/75"
                      aria-hidden="true"
                    />
                    <span className="text-[15px] leading-6 text-[#434654]">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After */}
            <div className="vip-dark-grid relative flex flex-col overflow-hidden rounded-2xl border border-[#0052CC]/40 border-t-4 border-t-[#0052CC] bg-[#0B0F17] p-6 text-[#F0F1F1] shadow-xl sm:p-8">
              <div className="relative z-10 mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-display text-xl font-bold tracking-[-0.25px] text-white sm:text-2xl">
                  After the Summit
                </h3>
                <span className="rounded-full bg-[#0052CC] px-3 py-1 text-[11px] font-semibold tracking-wider text-white uppercase">
                  System-Driven
                </span>
              </div>
              <ul className="relative z-10 flex flex-col gap-4">
                {AFTER_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle
                      weight="fill"
                      className="mt-0.5 size-5 shrink-0 text-[#B2C5FF]"
                      aria-hidden="true"
                    />
                    <span className="text-[15px] leading-6 text-[#E2E8F0]">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================
          SECTION D: DARK COUNTDOWN URGENCY STRIP
         =================================================================== */}
      <section
        id="summit-countdown"
        aria-labelledby="summit-countdown-headline"
        className="vip-dark-grid relative scroll-mt-[72px] overflow-hidden bg-[#0B0F17] py-10 text-[#F0F1F1] sm:py-12"
      >
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-7 px-4 text-center sm:px-8 lg:flex-row lg:text-left">
          <div className="max-w-sm">
            <p className="mb-1 text-xs font-semibold tracking-widest text-[#B2C5FF] uppercase">
              {SUMMIT_EVENT.dates} &bull; Crowne Plaza Pulchowk
            </p>
            <h2
              id="summit-countdown-headline"
              className="font-display text-2xl leading-tight font-bold tracking-[-0.5px] text-white sm:text-[28px]"
            >
              {SUMMIT_EVENT.eyebrow} Starts In
            </h2>
          </div>

          <div
            aria-label="Countdown to 3-Days Business Growth Summit"
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          >
            {[
              { value: countdown.days, label: "Days" },
              { value: countdown.hours, label: "Hours" },
              { value: countdown.minutes, label: "Minutes" },
              { value: countdown.seconds, label: "Seconds" },
            ].map((unit) => (
              <div
                key={unit.label}
                className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#B2C5FF]/25 bg-white/[0.06] sm:h-24 sm:w-24"
              >
                <span className="font-display text-2xl leading-none font-bold text-white tabular-nums sm:text-3xl">
                  {unit.value}
                </span>
                <span className="mt-1 text-[10px] font-semibold tracking-widest text-[#B2C5FF] uppercase">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onBookNow}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B2C5FF] px-7 py-3.5 text-sm font-semibold text-[#1A1C1C] shadow-lg transition-all duration-150 hover:-translate-y-0.5 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2C5FF]"
          >
            <span>Reserve My Seat</span>
            <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
}
