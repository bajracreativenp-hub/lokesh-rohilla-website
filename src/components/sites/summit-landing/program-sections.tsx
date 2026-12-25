"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
} from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { SUMMIT_EVENT } from "@/components/sites/summit-landing/data";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const DOSSIER_ITEMS = [
  {
    index: "01",
    label: "3-Day Live Diagnosis",
    detail: "Three full days of practical, diagnosis-first sessions led in person by Lokesh Rohilla.",
  },
  {
    index: "02",
    label: "Crowne Plaza Hospitality",
    detail: "Curated lunch and premium refreshments throughout all three days at Crowne Plaza Pulchowk.",
  },
  {
    index: "03",
    label: "Implementation Workbook",
    detail: "Complete Summit Growth Workbook and operational diagnostic templates included with your seat.",
  },
  {
    index: "04",
    label: "All Workshop Materials",
    detail: "Every toolkit, checklist, and piece of stationery prepared at your table—arrive ready to build.",
  },
  {
    index: "05",
    label: "Founder Peer Room",
    detail: "Focused conversations and networking with serious business owners and leaders across Nepal.",
  },
] as const;

const MUST_ATTEND_PILLARS = [
  {
    num: "01",
    tag: "Methodology",
    title: "Diagnosis, Not Hype",
    body: "We don't sell temporary motivation—we diagnose root operational causes. Backed by 19+ years of hands-on work across 10+ sectors, Lokesh Rohilla teaches systems that hold up under real market pressure.",
    takeaway: "A clear diagnostic map of what is actually holding your company back.",
  },
  {
    num: "02",
    tag: "Execution",
    title: "Built for Immediate Action",
    body: "This is a working summit, not a passive seminar. You design practical workflows right inside the room so your business can operate and grow without leaning on you for every approval.",
    takeaway: "Ready-to-deploy operational checklists built around your own company.",
  },
  {
    num: "03",
    tag: "Problem Solving",
    title: "Fix Your Real Bottlenecks",
    body: "Whether you're dealing with shrinking margins, delayed collections, key-person dependency, or flat sales, leave with step-by-step fixes grounded in everyday business realities.",
    takeaway: "Targeted action plans for cash flow, margins, sales, and delegation.",
  },
  {
    num: "04",
    tag: "Founder Role",
    title: "Step Into Your True Role",
    body: "Get sharp clarity on where a founder should actually spend their week. Move out of daily firefighting and redirect your energy toward the high-leverage decisions that multiply enterprise value.",
    takeaway: "A personal founder scorecard separating CEO work from operational noise.",
  },
  {
    num: "05",
    tag: "Strategy",
    title: "A Clear Growth Roadmap",
    body: "Build a practical, adaptable 12-month execution plan you can run the Monday after the summit—keeping your brand differentiated and resilient regardless of market shifts.",
    takeaway: "A quarterly milestone blueprint with measurable owner accountability.",
  },
  {
    num: "06",
    tag: "Scale",
    title: "Systems That Scale Fast",
    body: "Align your sales engine, team cadence, and financial controls into one repeatable operating rhythm—unlocking predictable profit growth without sacrificing your sanity.",
    takeaway: "Repeatable weekly review rhythms your leadership team can run without you.",
  },
] as const;

const SHIFT_PAIRS = [
  {
    axis: "Founder Time",
    before: "The business depends entirely on you—long hours, constant firefighting, and zero personal freedom.",
    after: "Your business runs on documented systems, freeing your time for strategic leadership and clarity.",
  },
  {
    axis: "Team Culture",
    before: "Low accountability, endless follow-ups, internal friction, and heavy reliance on key individuals.",
    after: "A culture of ownership where teams execute independently with clear roles and measurable standards.",
  },
  {
    axis: "Sales Engine",
    before: "Unpredictable sales, missed targets, heavy discounting, and weak market positioning.",
    after: "A structured sales and marketing engine delivering consistent leads, confident pricing, and hit targets.",
  },
  {
    axis: "Cash & Margins",
    before: "Cash flow pressure, delayed collections, and constant financial stress behind the scenes.",
    after: "Strong cash flow discipline, tighter collections, and healthy reserves ensuring lasting stability.",
  },
  {
    axis: "Trajectory",
    before: "Stagnant growth, shrinking margins, and no clear long-term direction despite relentless effort.",
    after: "Sustained profit growth, a focused roadmap, and scalable systems built to expand without burnout.",
  },
] as const;

type ShiftView = "both" | "before" | "after";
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

function RollingDigit({ value, reduceMotion }: { value: string; reduceMotion: boolean }) {
  return (
    <span className="relative inline-flex h-[1.15em] min-w-[1.6ch] items-center justify-center overflow-hidden tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={reduceMotion ? false : { y: "-55%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={reduceMotion ? undefined : { y: "55%", opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE_OUT }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function ProgramHighlightsSections({ onBookNow }: { onBookNow: () => void }) {
  const reduceMotion = Boolean(useReducedMotion());
  const [hoveredDossier, setHoveredDossier] = useState(0);
  const [activePillar, setActivePillar] = useState(0);
  const [shiftView, setShiftView] = useState<ShiftView>("both");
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

  const currentPillar = MUST_ATTEND_PILLARS[activePillar];

  return (
    <>
      {/* ===================================================================
          SECTION A: NOW IS THE TIME — ARCHITECTURAL EXECUTIVE DOSSIER
         =================================================================== */}
      <section
        id="now-is-the-time"
        aria-labelledby="now-is-the-time-headline"
        className="scroll-mt-[72px] border-t border-[#D0D7E2] bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Editorial Statement + Framed Studio Portrait */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="flex flex-col gap-6 lg:sticky lg:top-24 lg:col-span-5"
            >
              <div className="flex flex-col gap-3">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#0453CD] uppercase">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#0052CC]" aria-hidden="true" />
                  <span>{SUMMIT_EVENT.dates} &bull; Crowne Plaza Pulchowk</span>
                </p>
                <h2
                  id="now-is-the-time-headline"
                  className="font-display text-[30px] leading-[36px] font-bold tracking-[-0.75px] text-[#1A1C1C] md:text-[42px] md:leading-[48px] md:tracking-[-1.2px]"
                >
                  Clarity beats noise.
                  <span className="block text-[#0453CD]">Now is the time.</span>
                </h2>
                <motion.div
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, ease: EASE_OUT }}
                  style={{ transformOrigin: "left" }}
                  className="mt-1 h-[2px] w-16 bg-[#0052CC]"
                  aria-hidden="true"
                />
              </div>

              <p className="text-[15px] leading-6 text-pretty text-[#434654] sm:text-base sm:leading-7">
                In an unpredictable market, founders don&rsquo;t need another motivational talk—they
                need systems that hold. Three focused days with{" "}
                <strong className="font-semibold text-[#1A1C1C]">Lokesh Rohilla</strong> to regain
                control, stabilize margins, and scale without burnout.
              </p>

              {/* Editorial Framed Portrait Strip */}
              <div className="overflow-hidden rounded-lg border border-[#D0D7E2] bg-[#F5F7FA]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/hero-artwork.jpg"
                    alt="Lokesh Rohilla — Business Doctor, 3-Days Business Growth Summit"
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 1024px) 440px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#D0D7E2] bg-white px-4 py-2.5 text-xs">
                  <span className="font-semibold text-[#1A1C1C]">Lokesh Rohilla &middot; Business Doctor</span>
                  <span className="font-mono font-semibold text-[#0453CD]">19+ YRS &middot; 10+ SECTORS</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={onBookNow}
                  className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0052CC] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#003D9B] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD] focus-visible:ring-offset-2"
                >
                  <span>Reserve My Seat</span>
                  <ArrowRight
                    weight="bold"
                    className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
                <span className="text-xs font-medium text-[#5D6679]">
                  Rs. 4,999 to reserve &bull; Early-bird Rs. 29,999 + VAT
                </span>
              </div>
            </motion.div>

            {/* Right Interactive Architectural Dossier Rows */}
            <div className="flex flex-col lg:col-span-7">
              <div className="mb-4 flex items-baseline justify-between border-b border-[#1A1C1C] pb-3">
                <span className="text-xs font-bold tracking-widest text-[#1A1C1C] uppercase">
                  Program Experience Dossier
                </span>
                <span className="font-mono text-xs text-[#5D6679]">25 EARLY-BIRD SEATS</span>
              </div>

              <ol className="divide-y divide-[#D0D7E2] border-b border-[#D0D7E2]">
                {DOSSIER_ITEMS.map((item, idx) => {
                  const active = hoveredDossier === idx;
                  return (
                    <motion.li
                      key={item.index}
                      initial={reduceMotion ? false : { opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.42, delay: idx * 0.06, ease: EASE_OUT }}
                      onMouseEnter={() => setHoveredDossier(idx)}
                      onFocus={() => setHoveredDossier(idx)}
                      className={`relative py-5 pr-3 pl-5 transition-colors duration-200 sm:py-6 sm:pl-6 ${
                        active ? "bg-[#F5F7FA]" : "bg-transparent"
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="dossier-accent-bar"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-y-0 left-0 w-[3px] bg-[#0052CC]"
                          aria-hidden="true"
                        />
                      ) : null}
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                        <span
                          className={`font-mono text-xs font-bold tracking-wider transition-colors sm:col-span-2 ${
                            active ? "text-[#0052CC]" : "text-[#5D6679]"
                          }`}
                        >
                          {item.index} /
                        </span>
                        <div className="sm:col-span-10">
                          <h3 className="font-display text-lg font-bold tracking-[-0.2px] text-[#1A1C1C]">
                            {item.label}
                          </h3>
                          <p className="mt-1 text-[15px] leading-6 text-[#434654]">{item.detail}</p>
                        </div>
                      </div>
                    </motion.li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION B: INTERACTIVE 6-POINT DIAGNOSTIC BLUEPRINT (DARK INK BAND)
         =================================================================== */}
      <section
        id="why-attend"
        aria-labelledby="why-attend-headline"
        className="vip-dark-grid relative scroll-mt-[72px] overflow-hidden bg-[#0B0F17] py-14 text-[#F0F1F1] sm:py-20"
      >
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-1.5 text-xs font-semibold tracking-widest text-[#B2C5FF] uppercase">
                Six Reasons Founders Commit 3 Days
              </p>
              <h2
                id="why-attend-headline"
                className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-white md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
              >
                What Makes This Summit a Must-Attend
              </h2>
            </div>

            {/* Stepper Controls */}
            <div className="hidden items-center gap-2 lg:flex">
              <span className="mr-2 font-mono text-xs tracking-wider text-[#B2C5FF]">
                {currentPillar.num} / 06
              </span>
              <button
                type="button"
                onClick={() =>
                  setActivePillar(
                    (prev) => (prev - 1 + MUST_ATTEND_PILLARS.length) % MUST_ATTEND_PILLARS.length,
                  )
                }
                aria-label="Previous summit pillar"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#B2C5FF] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2C5FF]"
              >
                <ArrowLeft weight="bold" className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActivePillar((prev) => (prev + 1) % MUST_ATTEND_PILLARS.length)}
                aria-label="Next summit pillar"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#B2C5FF] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2C5FF]"
              >
                <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Desktop Interactive Split Blueprint */}
          <div className="hidden gap-8 lg:grid lg:grid-cols-12">
            <div
              role="tablist"
              aria-label="Summit must-attend pillars"
              className="flex flex-col border-t border-white/10 lg:col-span-5"
            >
              {MUST_ATTEND_PILLARS.map((pillar, idx) => {
                const selected = idx === activePillar;
                return (
                  <button
                    key={pillar.num}
                    type="button"
                    role="tab"
                    id={`pillar-tab-${pillar.num}`}
                    aria-selected={selected}
                    aria-controls="pillar-feature-panel"
                    onClick={() => setActivePillar(idx)}
                    onMouseEnter={() => setActivePillar(idx)}
                    className={`relative flex cursor-pointer items-center justify-between gap-4 border-b border-white/10 px-4 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2C5FF] ${
                      selected ? "text-white" : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="active-pillar-bg"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute inset-0 border-l-2 border-l-[#B2C5FF] bg-white/[0.06]"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10 flex items-center gap-3.5">
                      <span
                        className={`font-mono text-xs font-bold ${
                          selected ? "text-[#B2C5FF]" : "text-white/40"
                        }`}
                      >
                        {pillar.num}
                      </span>
                      <span className="font-display text-base font-semibold">{pillar.title}</span>
                    </span>
                    <ArrowRight
                      weight="bold"
                      className={`relative z-10 size-4 transition-transform duration-200 ${
                        selected ? "translate-x-0 text-[#B2C5FF] opacity-100" : "-translate-x-1 opacity-0"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Pillar Editorial Stage */}
            <div
              id="pillar-feature-panel"
              role="tabpanel"
              aria-labelledby={`pillar-tab-${currentPillar.num}`}
              className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#101624] p-8 lg:col-span-7 xl:p-10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.num}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EASE_OUT }}
                  className="relative z-10 flex h-full flex-col justify-between gap-8"
                >
                  {/* Large Background Architectural Numeral */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-6 right-0 font-display text-[132px] leading-none font-extrabold text-white/[0.04] select-none"
                  >
                    {currentPillar.num}
                  </span>

                  <div className="flex flex-col gap-4">
                    <span className="inline-flex w-fit items-center gap-2 rounded border border-[#B2C5FF]/30 bg-[#0052CC]/25 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#B2C5FF] uppercase">
                      {currentPillar.num} &middot; {currentPillar.tag}
                    </span>
                    <h3 className="font-display text-3xl leading-tight font-bold tracking-[-0.5px] text-white">
                      {currentPillar.title}
                    </h3>
                    <p className="max-w-xl text-base leading-7 text-[#D0D7E2]">
                      {currentPillar.body}
                    </p>
                  </div>

                  <div className="border-t border-white/10 pt-5">
                    <p className="text-[11px] font-semibold tracking-widest text-[#B2C5FF] uppercase">
                      What You Leave With
                    </p>
                    <p className="mt-1.5 flex items-start gap-2.5 text-sm leading-6 font-medium text-white">
                      <Check weight="bold" className="mt-1 size-4 shrink-0 text-[#B2C5FF]" aria-hidden="true" />
                      <span>{currentPillar.takeaway}</span>
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile / Tablet Interactive Accordion Index */}
          <div className="divide-y divide-white/10 border-y border-white/10 lg:hidden">
            {MUST_ATTEND_PILLARS.map((pillar, idx) => {
              const open = idx === activePillar;
              return (
                <div key={pillar.num}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setActivePillar(idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-[#B2C5FF]">{pillar.num}</span>
                      <span className="font-display text-base font-bold text-white">
                        {pillar.title}
                      </span>
                    </span>
                    <span className="font-mono text-xs text-[#B2C5FF]">{open ? "—" : "+"}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-3 pb-5 pl-7">
                          <p className="text-sm leading-6 text-[#D0D7E2]">{pillar.body}</p>
                          <p className="flex items-start gap-2 rounded border border-white/10 bg-white/5 px-3 py-2 text-xs leading-5 text-[#B2C5FF]">
                            <Check weight="bold" className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                            <span>{pillar.takeaway}</span>
                          </p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION C: OWN YOUR BUSINESS — PAIRED TRANSFORMATION LEDGER
         =================================================================== */}
      <section
        id="before-after"
        aria-labelledby="before-after-headline"
        className="scroll-mt-[72px] border-t border-[#D0D7E2] bg-[#F5F7FA] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-1.5 text-xs font-semibold tracking-widest text-[#0453CD] uppercase">
                The Operating Shift
              </p>
              <h2
                id="before-after-headline"
                className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-balance text-[#1A1C1C] md:text-[40px] md:leading-[46px] md:tracking-[-1px]"
              >
                Own Your Business,{" "}
                <span className="text-[#0453CD]">Don&rsquo;t Let It Own You</span>
              </h2>
            </div>

            {/* Interactive View Switcher with Sliding Pill */}
            <div
              role="group"
              aria-label="Transformation comparison view"
              className="inline-flex w-fit rounded-full border border-[#D0D7E2] bg-white p-1"
            >
              {(
                [
                  { id: "both", label: "Side-by-Side" },
                  { id: "before", label: "Before" },
                  { id: "after", label: "After" },
                ] as const
              ).map((tab) => {
                const active = shiftView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setShiftView(tab.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0453CD] ${
                      active ? "text-white" : "text-[#434654] hover:text-[#1A1C1C]"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="shift-view-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0052CC]"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column Labels on Desktop Side-by-Side */}
          {shiftView === "both" ? (
            <div className="mb-3 hidden grid-cols-12 gap-4 px-5 text-[11px] font-bold tracking-widest uppercase lg:grid">
              <span className="col-span-2 text-[#5D6679]">Area</span>
              <span className="col-span-4 text-[#5D6679]">Before the Summit</span>
              <span className="col-span-1" />
              <span className="col-span-5 text-[#0453CD]">After the Summit</span>
            </div>
          ) : null}

          {/* Paired Transformation Rows */}
          <div className="divide-y divide-[#D0D7E2] overflow-hidden rounded-xl border border-[#D0D7E2] bg-white">
            {SHIFT_PAIRS.map((pair, idx) => (
              <motion.div
                key={pair.axis}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT }}
                className="group grid grid-cols-1 gap-4 p-5 transition-colors duration-200 hover:bg-[#FAFBFD] sm:p-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex items-center gap-2.5 lg:col-span-2">
                  <span className="font-mono text-xs font-bold text-[#0453CD]">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-sm font-bold tracking-[-0.1px] text-[#1A1C1C]">
                    {pair.axis}
                  </span>
                </div>

                {shiftView !== "after" ? (
                  <div
                    className={`flex items-start gap-2.5 ${
                      shiftView === "both" ? "lg:col-span-4" : "lg:col-span-10"
                    }`}
                  >
                    <Minus
                      weight="bold"
                      className="mt-1 size-4 shrink-0 text-[#BA1A1A]/70"
                      aria-hidden="true"
                    />
                    <p className="text-[14px] leading-6 text-[#5D6679] sm:text-[15px]">
                      {pair.before}
                    </p>
                  </div>
                ) : null}

                {shiftView === "both" ? (
                  <div
                    className="hidden items-center justify-center lg:col-span-1 lg:flex"
                    aria-hidden="true"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D0D7E2] bg-[#F5F7FA] text-[#0052CC] transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#0052CC] group-hover:bg-[#0052CC] group-hover:text-white">
                      <ArrowRight weight="bold" className="size-3.5" />
                    </span>
                  </div>
                ) : null}

                {shiftView !== "before" ? (
                  <div
                    className={`flex items-start gap-2.5 rounded-lg border border-[#0052CC]/15 bg-[#EEF4FF]/65 px-4 py-3 transition-colors duration-200 group-hover:border-[#0052CC]/35 group-hover:bg-[#EEF4FF] ${
                      shiftView === "both" ? "lg:col-span-5" : "lg:col-span-10"
                    }`}
                  >
                    <Check
                      weight="bold"
                      className="mt-1 size-4 shrink-0 text-[#0052CC]"
                      aria-hidden="true"
                    />
                    <p className="text-[14px] leading-6 font-medium text-[#1A1C1C] sm:text-[15px]">
                      {pair.after}
                    </p>
                  </div>
                ) : null}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION D: PRECISION ROLLING-DIGIT CHRONOMETER COUNTDOWN BAR
         =================================================================== */}
      <section
        id="summit-countdown"
        aria-labelledby="summit-countdown-headline"
        className="relative scroll-mt-[72px] overflow-hidden border-y border-white/10 bg-[#0B0F17] py-10 text-[#F0F1F1] sm:py-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,82,204,0.28),transparent_60%)]"
        />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-7 px-4 text-center sm:px-8 lg:flex-row lg:text-left">
          <div className="max-w-sm">
            <p className="mb-1.5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest text-[#B2C5FF] uppercase">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B2C5FF] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B2C5FF]" />
              </span>
              <span>{SUMMIT_EVENT.dates} &bull; Crowne Plaza Pulchowk</span>
            </p>
            <h2
              id="summit-countdown-headline"
              className="font-display text-2xl leading-tight font-bold tracking-[-0.5px] text-white sm:text-[28px]"
            >
              {SUMMIT_EVENT.eyebrow} Starts In
            </h2>
          </div>

          {/* Precision Rolling-Digit Chronometer */}
          <div
            aria-label="Countdown to 3-Days Business Growth Summit"
            className="grid grid-cols-4 divide-x divide-white/15 overflow-hidden rounded-xl border border-white/15 bg-white/[0.04]"
          >
            {[
              { value: countdown.days, label: "Days" },
              { value: countdown.hours, label: "Hrs" },
              { value: countdown.minutes, label: "Min" },
              { value: countdown.seconds, label: "Sec" },
            ].map((unit) => (
              <div
                key={unit.label}
                className="flex min-w-[74px] flex-col items-center justify-center px-3 py-3.5 sm:min-w-[92px] sm:px-5 sm:py-4"
              >
                <span className="font-display text-2xl leading-none font-bold text-white sm:text-3xl">
                  <RollingDigit value={unit.value} reduceMotion={reduceMotion} />
                </span>
                <span className="mt-1.5 font-mono text-[10px] font-semibold tracking-widest text-[#B2C5FF] uppercase">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onBookNow}
            className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B2C5FF] px-7 py-3.5 text-sm font-semibold text-[#1A1C1C] transition-all duration-150 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2C5FF]"
          >
            <span>Reserve My Seat</span>
            <ArrowRight
              weight="bold"
              className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </section>
    </>
  );
}
