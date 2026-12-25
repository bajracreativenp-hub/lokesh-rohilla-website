"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { SUMMIT_EVENT } from "@/components/sites/summit-landing/data";

// Unslop tokens: single ease-out curve for all purposeful motion.
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const DOSSIER_ITEMS = [
  {
    index: 1,
    label: "Three full days of live diagnosis",
    detail:
      "Work directly on your own bottlenecks, numbers, and team structure with Lokesh Rohilla",
  },
  {
    index: 2,
    label: "Lunch and refreshments at Crowne Plaza",
    detail:
      "Full hospitality across all three days at Crowne Plaza Kathmandu Pulchowk by IHG",
  },
  {
    index: 3,
    label: "Summit Growth Workbook and templates",
    detail:
      "Printed diagnostic sheets, SOP templates, and review scorecards included with your seat",
  },
  {
    index: 4,
    label: "Every workshop material at your table",
    detail:
      "Stationery and working packs prepared in advance so sessions start on execution",
  },
  {
    index: 5,
    label: "A room of working founders across Nepal",
    detail:
      "Focused peer conversations with owners running active teams, sales, and operations",
  },
] as const;

const SUMMIT_DAYS = [
  { day: 1, label: "Day 1", focus: "Diagnose bottlenecks" },
  { day: 2, label: "Day 2", focus: "Architect systems" },
  { day: 3, label: "Day 3", focus: "Transfer ownership" },
] as const;

const MUST_ATTEND_PILLARS = [
  {
    num: 1,
    tag: "Methodology",
    dayIndex: 0,
    title: "Root-cause diagnosis, not stage hype",
    body: "Temporary motivation fades by Monday morning. Drawing from 19+ years across aviation, hospitality, healthcare, and consulting in 10+ sectors, Lokesh Rohilla diagnoses what is actually stalling your company.",
    takeaway: "A written diagnostic map of the constraints holding back revenue and margins",
  },
  {
    num: 2,
    tag: "Execution",
    dayIndex: 1,
    title: "Built inside the room, not after",
    body: "You do not sit back and collect notes for later. Each session turns directly into working workflows built around your own staff, reporting lines, and daily handoffs.",
    takeaway: "Ready-to-use operating checklists tailored to your company",
  },
  {
    num: 3,
    tag: "Bottlenecks",
    dayIndex: 0,
    title: "Direct fixes for cash, sales, and delegation",
    body: "Whether margins are thinning, collections lag behind invoices, or growth leans on one key manager, you work through practical remedies tested inside operating businesses.",
    takeaway: "Step-by-step plans for cash discipline, sales cadence, and delegation",
  },
  {
    num: 4,
    tag: "Founder role",
    dayIndex: 2,
    title: "Define what belongs on the founder’s desk",
    body: "Separate decisions only the owner can make from routine operational approvals. Reclaim your calendar for strategy, senior hires, and long-term enterprise value.",
    takeaway: "A personal founder scorecard dividing leadership work from daily firefighting",
  },
  {
    num: 5,
    tag: "Roadmap",
    dayIndex: 1,
    title: "A twelve-month execution plan",
    body: "Leave with quarterly milestones and named ownership you can introduce to your team the Monday after the summit, built to hold steady when market conditions shift.",
    takeaway: "A quarterly milestone plan with named owners and review dates",
  },
  {
    num: 6,
    tag: "Operating rhythm",
    dayIndex: 2,
    title: "One repeatable operating rhythm",
    body: "Connect your sales pipeline, weekly team reviews, and financial controls into one cadence so profit grows steadily without demanding longer hours from you.",
    takeaway: "Weekly and monthly review agendas your leadership team can run independently",
  },
] as const;

const SHIFT_PAIRS = [
  {
    index: 1,
    axis: "Founder time",
    before:
      "The business depends on you for every approval, creating long hours and daily firefighting",
    after:
      "Documented systems carry daily operations, freeing your calendar for strategic decisions",
  },
  {
    index: 2,
    axis: "Team ownership",
    before:
      "Low accountability, constant follow-ups, internal friction, and reliance on key individuals",
    after:
      "Teams execute independently against clear role scorecards and measurable weekly standards",
  },
  {
    index: 3,
    axis: "Sales engine",
    before:
      "Unpredictable sales, missed monthly targets, reactive discounting, and unclear positioning",
    after:
      "A structured sales and marketing cadence delivering steady leads and disciplined pricing",
  },
  {
    index: 4,
    axis: "Cash and margins",
    before:
      "Cash flow pressure, delayed collections, and quiet financial stress behind the scenes",
    after:
      "Tighter collection rules, visible unit margins, and working reserves that protect stability",
  },
  {
    index: 5,
    axis: "Growth trajectory",
    before:
      "Stagnant growth, shrinking margins, and no clear long-term plan despite relentless effort",
    after:
      "Consistent profit growth backed by a quarterly roadmap built to scale without burnout",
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
    <span className="relative inline-flex h-[1.15em] min-w-[2ch] items-center justify-center overflow-hidden tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={reduceMotion ? false : { y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduceMotion ? undefined : { y: 8, opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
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
  const [activeDossier, setActiveDossier] = useState(0);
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
          SECTION A: NOW IS THE TIME — CLINICAL DIAGNOSTIC DOSSIER
         =================================================================== */}
      <section
        id="now-is-the-time"
        aria-labelledby="now-is-the-time-headline"
        className="scroll-mt-[72px] border-t border-[#111827]/[0.08] bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.36, ease: EASE_OUT }}
            className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
          >
            {/* Left narrative + softly integrated founder visual */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="flex flex-col gap-3">
                <p className="font-mono text-xs leading-4 font-normal tracking-[0.01em] text-[#6B7487]">
                  {SUMMIT_EVENT.dates} &middot; Crowne Plaza Pulchowk
                </p>
                <h2
                  id="now-is-the-time-headline"
                  className="font-display text-[32px] leading-[36px] font-medium! tracking-[-0.02em] text-[#111827] sm:text-[40px] sm:leading-[44px]"
                >
                  Three days to fix how your business runs
                </h2>
              </div>

              <p className="text-[15px] leading-6 font-normal text-[#4B5565]">
                When a market turns unpredictable, effort alone stops working. Join Lokesh Rohilla
                in person to diagnose where time, cash, and accountability leak—and leave with
                operating systems your team can run without you.
              </p>

              {/* Softly integrated founder visual (no boxed caption frame) */}
              <div className="flex flex-col gap-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F5F7FA]">
                  <Image
                    src="/hero-artwork.jpg"
                    alt="Lokesh Rohilla leading Business Doctor diagnostic sessions"
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 1024px) 440px, 100vw"
                    className="object-cover object-top"
                  />
                  {/* Soft bottom edge blend into the white page surface */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/40 to-transparent"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-[#111827]/[0.08] pb-3 text-xs leading-4">
                  <span className="font-medium text-[#111827]">
                    Lokesh Rohilla &middot; Business Doctor
                  </span>
                  <span className="font-mono font-normal tabular-nums text-[#6B7487]">
                    19+ years &middot; 10+ sectors
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onBookNow}
                    className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#0052CC] px-6 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#0041A3] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
                  >
                    <span>Reserve your seat</span>
                    <ArrowRight weight="regular" className="size-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="text-xs leading-4 font-normal tabular-nums text-[#6B7487]">
                  Rs. 4,999 to reserve &middot; Early-bird Rs. 29,999 + VAT for first 25 seats
                </p>
              </div>
            </div>

            {/* Right operational dossier ledger */}
            <div className="flex flex-col lg:col-span-7">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#111827]/[0.12] pb-4">
                <span className="text-sm leading-5 font-medium text-[#111827]">
                  What your three-day seat includes
                </span>
                <span className="font-mono text-xs leading-4 font-normal tabular-nums text-[#6B7487]">
                  5 inclusions
                </span>
              </div>

              <ol className="divide-y divide-[#111827]/[0.08] border-b border-[#111827]/[0.08]">
                {DOSSIER_ITEMS.map((item, idx) => {
                  const active = activeDossier === idx;
                  return (
                    <li
                      key={item.index}
                      onMouseEnter={() => setActiveDossier(idx)}
                      onFocus={() => setActiveDossier(idx)}
                      className={`relative px-4 py-6 transition-colors duration-150 sm:px-6 ${
                        active ? "bg-[#F5F7FA]" : "bg-transparent"
                      }`}
                    >
                      {/* Signature detail: 1px diagnostic registration tick */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-6 left-0 h-5 w-[2px] transition-colors duration-150 ${
                          active ? "bg-[#0052CC]" : "bg-transparent"
                        }`}
                      />
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                        <span
                          className={`font-mono text-xs leading-4 font-normal tabular-nums transition-colors duration-150 sm:col-span-1 ${
                            active ? "text-[#111827]" : "text-[#6B7487]"
                          }`}
                        >
                          {item.index}
                        </span>
                        <div className="sm:col-span-11">
                          <h3 className="font-display text-base leading-6 font-medium! tracking-normal text-[#111827]">
                            {item.label}
                          </h3>
                          <p className="mt-1 text-sm leading-5 font-normal text-[#4B5565]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================
          SECTION B: 6-POINT DIAGNOSTIC BLUEPRINT (DARK INK BAND)
         =================================================================== */}
      <section
        id="why-attend"
        aria-labelledby="why-attend-headline"
        className="scroll-mt-[72px] bg-[#0B0D14] py-20 text-[#EEF0F5] sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-6 border-b border-[#EEF0F5]/[0.08] pb-6 md:flex-row md:items-end lg:mb-12">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs leading-4 font-normal text-[#7A8296]">
                Six reasons founders set aside three days
              </p>
              <h2
                id="why-attend-headline"
                className="font-display text-[28px] leading-[34px] font-medium! tracking-[-0.02em] text-[#EEF0F5] sm:text-[36px] sm:leading-[42px]"
              >
                What makes this summit different
              </h2>
            </div>

            {/* Quiet keyboard-accessible stepper */}
            <div className="hidden items-center gap-2 lg:flex">
              <span className="mr-2 font-mono text-xs leading-4 font-normal tabular-nums text-[#7A8296]">
                {currentPillar.num} of {MUST_ATTEND_PILLARS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActivePillar(
                    (prev) => (prev - 1 + MUST_ATTEND_PILLARS.length) % MUST_ATTEND_PILLARS.length,
                  )
                }
                aria-label="Previous summit pillar"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#EEF0F5]/[0.08] bg-[#11141C] text-[#A3A9B8] transition-[background-color,color,transform] duration-150 hover:bg-[#1A1E28] hover:text-[#EEF0F5] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF0F5]/40"
              >
                <ArrowLeft weight="regular" className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActivePillar((prev) => (prev + 1) % MUST_ATTEND_PILLARS.length)}
                aria-label="Next summit pillar"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#EEF0F5]/[0.08] bg-[#11141C] text-[#A3A9B8] transition-[background-color,color,transform] duration-150 hover:bg-[#1A1E28] hover:text-[#EEF0F5] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF0F5]/40"
              >
                <ArrowRight weight="regular" className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Desktop split blueprint */}
          <div className="hidden items-stretch gap-8 lg:grid lg:grid-cols-12">
            <div
              role="tablist"
              aria-label="Summit pillars"
              className="flex flex-col border-t border-[#EEF0F5]/[0.08] lg:col-span-5"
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
                    className={`relative flex h-16 cursor-pointer items-center justify-between gap-4 border-b border-[#EEF0F5]/[0.08] px-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF0F5]/40 ${
                      selected
                        ? "bg-[#1A1E28] text-[#EEF0F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                        : "bg-transparent text-[#A3A9B8] hover:bg-[#11141C] hover:text-[#EEF0F5]"
                    }`}
                  >
                    {/* Signature 1px diagnostic registration tick */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-3 left-0 w-[2px] transition-colors duration-150 ${
                        selected ? "bg-[#4C8BFF]" : "bg-transparent"
                      }`}
                    />
                    <span className="flex items-center gap-4">
                      <span
                        className={`w-4 font-mono text-xs leading-4 font-normal tabular-nums ${
                          selected ? "text-[#EEF0F5]" : "text-[#7A8296]"
                        }`}
                      >
                        {pillar.num}
                      </span>
                      <span className="text-[15px] leading-5 font-medium">{pillar.title}</span>
                    </span>
                    <span className="font-mono text-xs leading-4 font-normal text-[#7A8296]">
                      {SUMMIT_DAYS[pillar.dayIndex].label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Pillar Diagnostic Card */}
            <div
              id="pillar-feature-panel"
              role="tabpanel"
              aria-labelledby={`pillar-tab-${currentPillar.num}`}
              className="flex min-h-[384px] flex-col justify-between rounded-2xl border border-[#EEF0F5]/[0.08] bg-[#11141C] p-8 lg:col-span-7"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.num}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="flex h-full flex-col justify-between gap-8"
                >
                  <div className="flex flex-col gap-4">
                    <p className="font-mono text-xs leading-4 font-normal tabular-nums text-[#7A8296]">
                      {currentPillar.num} &middot; {currentPillar.tag}
                    </p>
                    <h3 className="font-display text-[28px] leading-[34px] font-medium! tracking-[-0.02em] text-[#EEF0F5]">
                      {currentPillar.title}
                    </h3>
                    <p className="max-w-[56ch] text-[15px] leading-6 font-normal text-[#A3A9B8]">
                      {currentPillar.body}
                    </p>
                  </div>

                  {/* Product-native moment: 3-Day Summit Progression Track */}
                  <div className="flex flex-col gap-6">
                    <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#EEF0F5]/[0.08] bg-[#0B0D14] p-2">
                      {SUMMIT_DAYS.map((step, idx) => {
                        const isFocusDay = currentPillar.dayIndex === idx;
                        return (
                          <div
                            key={step.day}
                            className={`rounded-lg px-3 py-3 transition-colors duration-150 ${
                              isFocusDay
                                ? "bg-[#1A1E28] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                                : "bg-transparent"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`font-mono text-xs leading-4 font-normal tabular-nums ${
                                  isFocusDay ? "text-[#EEF0F5]" : "text-[#7A8296]"
                                }`}
                              >
                                {step.label}
                              </span>
                              <span
                                aria-hidden="true"
                                className={`h-1.5 w-1.5 rounded-full transition-colors duration-150 ${
                                  isFocusDay ? "bg-[#4C8BFF]" : "bg-[#EEF0F5]/15"
                                }`}
                              />
                            </div>
                            <p
                              className={`mt-1 text-xs leading-4 font-normal ${
                                isFocusDay ? "text-[#EEF0F5]" : "text-[#7A8296]"
                              }`}
                            >
                              {step.focus}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="border-t border-[#EEF0F5]/[0.08] pt-5">
                      <p className="text-xs leading-4 font-normal text-[#7A8296]">
                        What you leave with
                      </p>
                      <p className="mt-2 border-l-2 border-[#4C8BFF] pl-3 text-sm leading-5 font-medium text-[#EEF0F5]">
                        {currentPillar.takeaway}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile / Tablet disclosure index (no height:auto layout animation) */}
          <div className="divide-y divide-[#EEF0F5]/[0.08] border-b border-[#EEF0F5]/[0.08] lg:hidden">
            {MUST_ATTEND_PILLARS.map((pillar, idx) => {
              const open = idx === activePillar;
              return (
                <div key={pillar.num}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setActivePillar(idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF0F5]/40"
                  >
                    <span className="flex items-center gap-4">
                      <span className="w-4 font-mono text-xs leading-4 font-normal tabular-nums text-[#7A8296]">
                        {pillar.num}
                      </span>
                      <span className="text-[15px] leading-5 font-medium text-[#EEF0F5]">
                        {pillar.title}
                      </span>
                    </span>
                    <span className="font-mono text-xs leading-4 text-[#7A8296]">
                      {open ? "−" : "+"}
                    </span>
                  </button>
                  {open ? (
                    <div className="flex flex-col gap-4 pb-6 pl-8">
                      <p className="text-sm leading-6 font-normal text-[#A3A9B8]">{pillar.body}</p>
                      <p className="border-l-2 border-[#4C8BFF] pl-3 text-xs leading-5 font-medium text-[#EEF0F5]">
                        {pillar.takeaway}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION C: OWN YOUR BUSINESS — OPERATING SHIFT LEDGER
         =================================================================== */}
      <section
        id="before-after"
        aria-labelledby="before-after-headline"
        className="scroll-mt-[72px] border-t border-[#111827]/[0.08] bg-[#F5F7FA] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs leading-4 font-normal text-[#6B7487]">
                Before and after the summit
              </p>
              <h2
                id="before-after-headline"
                className="font-display text-[28px] leading-[34px] font-medium! tracking-[-0.02em] text-[#111827] sm:text-[36px] sm:leading-[42px]"
              >
                Own your business instead of running inside it
              </h2>
            </div>

            {/* Quiet nested-radius segmented switcher (outer 10px - padding 4px = inner 6px) */}
            <div
              role="group"
              aria-label="Comparison view"
              className="inline-flex w-fit rounded-[10px] border border-[#111827]/[0.08] bg-[#ECEFF4] p-1"
            >
              {(
                [
                  { id: "both", label: "Side by side" },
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
                    className={`h-8 cursor-pointer rounded-[6px] px-3 text-xs leading-4 font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] ${
                      active
                        ? "bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                        : "text-[#4B5565] hover:text-[#111827]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Operating Shift Ledger */}
          <div className="overflow-hidden rounded-2xl border border-[#111827]/[0.08] bg-white">
            {/* Table header row (sentence case, muted role) */}
            <div className="hidden grid-cols-12 gap-6 border-b border-[#111827]/[0.08] bg-[#F5F7FA]/60 px-6 py-3 text-xs leading-4 font-normal text-[#6B7487] lg:grid">
              <span className="col-span-3">Operating area</span>
              {shiftView !== "after" ? (
                <span className={shiftView === "both" ? "col-span-4" : "col-span-9"}>
                  Before the summit
                </span>
              ) : null}
              {shiftView !== "before" ? (
                <span className={shiftView === "both" ? "col-span-5" : "col-span-9"}>
                  After the summit
                </span>
              ) : null}
            </div>

            <div className="divide-y divide-[#111827]/[0.08]">
              {SHIFT_PAIRS.map((pair) => (
                <div
                  key={pair.index}
                  className="grid grid-cols-1 gap-4 px-6 py-6 transition-colors duration-150 hover:bg-[#F5F7FA]/60 lg:grid-cols-12 lg:items-start lg:gap-6"
                >
                  <div className="flex items-baseline gap-4 lg:col-span-3">
                    <span className="w-4 shrink-0 font-mono text-xs leading-4 font-normal tabular-nums text-[#6B7487]">
                      {pair.index}
                    </span>
                    <span className="text-sm leading-5 font-medium text-[#111827]">
                      {pair.axis}
                    </span>
                  </div>

                  {shiftView !== "after" ? (
                    <div className={shiftView === "both" ? "lg:col-span-4" : "lg:col-span-9"}>
                      <span className="mb-1 block text-xs leading-4 text-[#6B7487] lg:hidden">
                        Before
                      </span>
                      <p className="text-sm leading-6 font-normal text-[#4B5565]">{pair.before}</p>
                    </div>
                  ) : null}

                  {shiftView !== "before" ? (
                    <div
                      className={`border-l-2 border-[#0052CC]/60 pl-4 ${
                        shiftView === "both" ? "lg:col-span-5" : "lg:col-span-9"
                      }`}
                    >
                      <span className="mb-1 block text-xs leading-4 text-[#6B7487] lg:hidden">
                        After
                      </span>
                      <p className="text-sm leading-6 font-normal text-[#111827]">{pair.after}</p>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION D: QUIET PRECISION COUNTDOWN BAR (DARK INK BAND)
         =================================================================== */}
      <section
        id="summit-countdown"
        aria-labelledby="summit-countdown-headline"
        className="scroll-mt-[72px] border-y border-[#EEF0F5]/[0.08] bg-[#0B0D14] py-12 text-[#EEF0F5] sm:py-16"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-6 text-center sm:px-8 lg:flex-row lg:text-left">
          <div className="max-w-sm">
            <p className="mb-2 font-mono text-xs leading-4 font-normal tracking-[0.01em] text-[#7A8296]">
              {SUMMIT_EVENT.dates} &middot; Crowne Plaza Pulchowk
            </p>
            <h2
              id="summit-countdown-headline"
              className="font-display text-2xl leading-8 font-medium! tracking-[-0.02em] text-[#EEF0F5] sm:text-[28px] sm:leading-[34px]"
            >
              {SUMMIT_EVENT.eyebrow} starts in
            </h2>
          </div>

          {/* Precision rolling-digit chronometer */}
          <div
            aria-label="Countdown to 3-Days Business Growth Summit"
            className="grid grid-cols-4 divide-x divide-[#EEF0F5]/[0.08] overflow-hidden rounded-xl border border-[#EEF0F5]/[0.08] bg-[#11141C]"
          >
            {[
              { value: countdown.days, label: "Days" },
              { value: countdown.hours, label: "Hours" },
              { value: countdown.minutes, label: "Minutes" },
              { value: countdown.seconds, label: "Seconds" },
            ].map((unit) => (
              <div
                key={unit.label}
                className="flex w-20 flex-col items-center justify-center px-3 py-4 sm:w-24 sm:px-4"
              >
                <span className="font-display text-2xl leading-none font-medium! tabular-nums text-[#EEF0F5] sm:text-[32px]">
                  <RollingDigit value={unit.value} reduceMotion={reduceMotion} />
                </span>
                <span className="mt-2 font-mono text-xs leading-4 font-normal text-[#7A8296]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onBookNow}
            className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#EEF0F5] px-6 text-sm font-medium text-[#0B0D14] transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EEF0F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D14]"
          >
            <span>Reserve your seat</span>
            <ArrowRight weight="regular" className="size-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
}
