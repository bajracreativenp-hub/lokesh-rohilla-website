"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkle,
  X,
} from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion } from "motion/react";

import { Progress } from "@/components/ui/progress";

/**
 * BUSINESS HEALTH CHECKER (Business Doctor Diagnostic)
 *
 * Ten-question operational self-assessment covering Strategy, Operations,
 * Systems, Sales, Marketing, Structure, Communication, Performance, and
 * Culture. Each answer scores 1 to 4; the lowest scoring area is surfaced as
 * the primary diagnostic focus.
 */

type Option = { label: string; sublabel: string; score: number };
type Question = {
  id: string;
  area: string;
  stageIndex: number; // 0 to 3 for the 4-stage segmented bar
  prompt: string;
  why: string;
  options: Option[];
};

const BUSINESS_STAGES = [
  "1. Strategy",
  "2. Systems",
  "3. Revenue",
  "4. Culture",
] as const;

const BUSINESS_QUESTIONS: Question[] = [
  {
    id: "clarity",
    area: "Strategy",
    stageIndex: 0,
    prompt:
      "If asked what this business is for, would three different people give three different answers?",
    why: "Strategy. A business that cannot be described consistently cannot be steered consistently.",
    options: [
      {
        label: "Aligned & Unified",
        sublabel: "No, we would all say the exact same thing",
        score: 4,
      },
      {
        label: "Mostly Aligned",
        sublabel: "Close, with some argument about near-term priorities",
        score: 3,
      },
      {
        label: "Fragmented Direction",
        sublabel: "Yes, different answers — and it is uncomfortable to admit",
        score: 2,
      },
      {
        label: "No Shared Clarity",
        sublabel: "There is no shared answer or written strategy at all",
        score: 1,
      },
    ],
  },
  {
    id: "decisions",
    area: "Strategy",
    stageIndex: 0,
    prompt: "When a key decision needs making, is it clear who decides?",
    why: "Decision rights. Unclear ownership of a decision is the most common cause of delay.",
    options: [
      {
        label: "Clear & Documented",
        sublabel: "Decision ownership is explicit and written down",
        score: 4,
      },
      {
        label: "Usually Clear",
        sublabel: "Understood in practice, but figured out case by case",
        score: 3,
      },
      {
        label: "Driven by Push",
        sublabel: "It gets made, eventually, by whoever pushes hardest",
        score: 2,
      },
      {
        label: "Stalled by Default",
        sublabel: "Decisions bottleneck at the top or get made by default",
        score: 1,
      },
    ],
  },
  {
    id: "operations",
    area: "Operations",
    stageIndex: 1,
    prompt:
      "Could a competent new hire do the core work well after a written process and some support?",
    why: "Operations. Work that only one person can do is a single point of failure wearing a job title.",
    options: [
      {
        label: "Fully Systematized",
        sublabel: "Yes, and we have the core playbooks written and tested",
        score: 4,
      },
      {
        label: "Partially Documented",
        sublabel: "Mostly, with tribal-knowledge gaps we paper over",
        score: 3,
      },
      {
        label: "Slow Onboarding",
        sublabel: "It takes months of shadowing longer than it should",
        score: 2,
      },
      {
        label: "Key-Person Dependent",
        sublabel: "No. If that specific person is absent, the work stops",
        score: 1,
      },
    ],
  },
  {
    id: "systems",
    area: "Systems",
    stageIndex: 1,
    prompt:
      "How much of the business relies on someone remembering to do something?",
    why: "Systems. Memory is not a system, however dependable the person holding it.",
    options: [
      {
        label: "Process-Driven",
        sublabel: "Very little — checklists and workflows trigger the work",
        score: 4,
      },
      {
        label: "Predictable Gaps",
        sublabel: "Some reliance on memory, mostly in known places",
        score: 3,
      },
      {
        label: "Memory-Heavy",
        sublabel: "A fair amount, and we all feel the friction when things slip",
        score: 2,
      },
      {
        label: "Manual & Heroic",
        sublabel: "Almost all of it lives inside people's heads",
        score: 1,
      },
    ],
  },
  {
    id: "sales",
    area: "Sales",
    stageIndex: 2,
    prompt:
      "Do you know where deals are lost between initial interest and signature?",
    why: "Sales. Pipeline problems are invisible until they are counted.",
    options: [
      {
        label: "Tracked & Actioned",
        sublabel: "Yes, with conversion stages, reasons, and active fixes",
        score: 4,
      },
      {
        label: "Informal Impression",
        sublabel: "Roughly, based on the sales team's gut feel",
        score: 3,
      },
      {
        label: "Totals Only",
        sublabel: "We know the final revenue numbers but not why deals drop",
        score: 2,
      },
      {
        label: "Blind Pipeline",
        sublabel: "No. Deals vanish quietly and we find out too late",
        score: 1,
      },
    ],
  },
  {
    id: "promise",
    area: "Marketing",
    stageIndex: 2,
    prompt:
      "If a customer described what they bought, would that match what you promised?",
    why: "Marketing. The gap between promise and delivery is where reputation is spent.",
    options: [
      {
        label: "Exact Match",
        sublabel: "Promise and delivery match tightly, and we measure it",
        score: 4,
      },
      {
        label: "Consistent in Most Cases",
        sublabel: "They match for the majority of clients and engagements",
        score: 3,
      },
      {
        label: "Unspoken Gap",
        sublabel: "There is a delivery gap we are careful not to advertise",
        score: 2,
      },
      {
        label: "Visible Friction",
        sublabel: "There is a clear mismatch and customers have noticed",
        score: 1,
      },
    ],
  },
  {
    id: "structure",
    area: "Organizational Structure",
    stageIndex: 3,
    prompt:
      "Does each person know what they are accountable for, rather than just tasks?",
    why: "Structure. Accountability is the difference between being given tasks and owning outcomes.",
    options: [
      {
        label: "Explicit Outcome Ownership",
        sublabel: "Yes, every role has clear, measurable accountabilities",
        score: 4,
      },
      {
        label: "Broadly Inferred",
        sublabel: "Mostly understood, though inferred from job titles",
        score: 3,
      },
      {
        label: "Shifting by Project",
        sublabel: "Not really — ownership blurs and changes week to week",
        score: 2,
      },
      {
        label: "Shared Blur",
        sublabel: "No. Everyone is responsible for everything, so no one owns it",
        score: 1,
      },
    ],
  },
  {
    id: "communication",
    area: "Communication",
    stageIndex: 3,
    prompt:
      "How many meetings could be removed this month without losing anything?",
    why: "Communication. Most organizations have a communication load problem, not a willingness problem.",
    options: [
      {
        label: "Lean & High-Signal",
        sublabel: "Very few — every meeting has a clear purpose and decision",
        score: 4,
      },
      {
        label: "Minor Bloat",
        sublabel: "A few status calls could be replaced if we were honest",
        score: 3,
      },
      {
        label: "Meeting Overload",
        sublabel: "A lot of them, honestly — we talk more than we execute",
        score: 2,
      },
      {
        label: "Calendar Is the Plan",
        sublabel: "Most of them. Constant meetings substitute for real systems",
        score: 1,
      },
    ],
  },
  {
    id: "performance",
    area: "Performance",
    stageIndex: 3,
    prompt:
      "Could you state what good performance looks like in any role, in checkable terms?",
    why: "Performance. Expectations held privately by the person who set them are not expectations.",
    options: [
      {
        label: "Written & Agreed",
        sublabel: "Yes, defined with clear standards agreed with each person",
        score: 4,
      },
      {
        label: "Shared Understanding",
        sublabel: "Roughly defined, and the team would mostly agree",
        score: 3,
      },
      {
        label: "Subjective Judgment",
        sublabel: "Not precisely — it depends on who is judging that week",
        score: 2,
      },
      {
        label: "Matter of Opinion",
        sublabel: "No objective scorecard exists for good performance",
        score: 1,
      },
    ],
  },
  {
    id: "culture",
    area: "Organizational Culture",
    stageIndex: 3,
    prompt:
      "If you wrote down what this organization actually rewards, would it match its stated values?",
    why: "Culture. The gap between the two documents is the culture. Everything else is branding.",
    options: [
      {
        label: "Values Match Rewards",
        sublabel: "Yes, who gets promoted and praised matches what we preach",
        score: 4,
      },
      {
        label: "Mostly Consistent",
        sublabel: "Broadly aligned, with a few uncomfortable exceptions",
        score: 3,
      },
      {
        label: "Noticeable Drift",
        sublabel: "Not really — we reward firefighting over system building",
        score: 2,
      },
      {
        label: "Stated vs. Actual Opposites",
        sublabel: "What we say we value and what we reward are opposites",
        score: 1,
      },
    ],
  },
];

type Band = {
  floor: number;
  headline: string;
  body: string;
  cta: { label: string; href: string };
};

const BUSINESS_BANDS: Band[] = [
  {
    floor: 34,
    headline: "Almost all of it is working.",
    body: "On a self assessment, this usually means either the business is genuinely well run, or the answers are optimistic. Both are worth acting on, in opposite directions. Either way, look at the lowest area below rather than at the total.",
    cta: { label: "Book a consultation", href: "/contact#book-a-consultation" },
  },
  {
    floor: 24,
    headline: "Most of this is already working.",
    body: "This is a real result, and worth noticing which answers scored lowest rather than looking only at the total. Averages reward consistency, so a single genuine weak point can hide inside a good number.",
    cta: { label: "Book a consultation", href: "/contact#book-a-consultation" },
  },
  {
    floor: 14,
    headline: "The foundations hold. The load is on the middle.",
    body: "The basics work, which means this is usually a prioritization problem rather than a capability one. That is a better position than it sounds: you are choosing what to fix, not deciding whether the business works.",
    cta: { label: "Book a consultation", href: "/contact#book-a-consultation" },
  },
  {
    floor: 0,
    headline: "Several of these are structural, which is good news.",
    body: "Low scores here usually mean the problem is in a system rather than in the people, and systems can be changed once they are visible. Starting with the lowest area below is faster than starting where it feels most obvious.",
    cta: { label: "Book a consultation", href: "/contact#book-a-consultation" },
  },
];

const OPTION_KEYS = ["A", "B", "C", "D"] as const;

export function BusinessHealthChecker({
  onClose,
  onBookNow,
}: {
  onClose?: () => void;
  onBookNow?: () => void;
} = {}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);

  const questions = BUSINESS_QUESTIONS;
  const maxScore = questions.length * 4;

  const total = useMemo(
    () => Object.values(answers).reduce((n, v) => n + v, 0),
    [answers],
  );

  /** Per area, so the result can name a concrete focus area rather than only a total. */
  const byArea = useMemo(() => {
    const map = new Map<string, { sum: number; n: number }>();
    for (const q of questions) {
      const score = answers[q.id];
      if (score === undefined) continue;
      const entry = map.get(q.area) ?? { sum: 0, n: 0 };
      entry.sum += score;
      entry.n += 1;
      map.set(q.area, entry);
    }
    return [...map.entries()]
      .map(([area, { sum, n }]) => ({ area, average: sum / n }))
      .sort((a, b) => a.average - b.average);
  }, [answers, questions]);

  const band =
    BUSINESS_BANDS.find((b) => total >= b.floor) ??
    BUSINESS_BANDS[BUSINESS_BANDS.length - 1];

  const question = questions[index];
  const selected = question ? answers[question.id] : undefined;
  const currentStage = done ? 3 : (question?.stageIndex ?? 0);
  const answeredCount = Object.keys(answers).length;
  const progressPercent = done
    ? 100
    : Math.round(((index + (selected !== undefined ? 1 : 0)) / questions.length) * 100);

  const headerBand = (
    <div
      data-a11y-rest="strip-gradients"
      className="relative overflow-hidden bg-[#0B0F17] px-6 py-5 text-[#F0F1F1] sm:px-8 sm:py-6"
    >
      <div className="vip-dark-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-[#B2C5FF] uppercase">
              <Sparkle aria-hidden="true" className="size-3.5 shrink-0" weight="fill" />
              <span>Business Doctor Diagnostic</span>
            </p>
            <h2 className="font-display text-xl leading-tight font-bold tracking-[-0.02em] text-white sm:text-2xl">
              {done ? "Your Business Health Snapshot" : "3-Minute Business Health Check"}
            </h2>
          </div>

          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Business Health Check"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2C5FF]"
            >
              <X weight="bold" className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {/* 4-Stage Segmented Progress Bar */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {BUSINESS_STAGES.map((stageLabel, idx) => {
            const isReached = done || idx <= currentStage;
            const isCurrent = !done && idx === currentStage;
            return (
              <div key={stageLabel} className="flex flex-col gap-1.5">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                  <motion.div
                    initial={false}
                    animate={{ scaleX: isReached ? 1 : 0 }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
                    }
                    className={`h-full w-full origin-left rounded-full ${
                      isCurrent ? "bg-[#B2C5FF]" : "bg-[#3B82F6]"
                    }`}
                  />
                </div>
                <span
                  className={`truncate text-[10px] font-semibold tracking-wider uppercase sm:text-[11px] ${
                    isCurrent || done
                      ? "text-white"
                      : isReached
                        ? "text-[#D0D7E2]"
                        : "text-[#94A3B8]"
                  }`}
                >
                  {stageLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (done) {
    const weakest = byArea[0];
    const strongest = byArea[byArea.length - 1];
    const allAreasTied = Boolean(
      weakest && strongest && Math.abs(weakest.average - strongest.average) < 0.001,
    );
    const percent = Math.round((total / maxScore) * 100);

    return (
      <div
        id="health-checker"
        className="overflow-hidden rounded-xl border border-[#D0D7E2] bg-white text-[#1A1C1C] shadow-2xl"
      >
        {headerBand}

        <motion.div
          key="quiz-results"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduce ? { duration: 0 } : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
          }
          className="flex flex-col gap-4 p-5 sm:p-6"
        >
          {/* Score Overview */}
          <div className="flex flex-col gap-2.5 rounded-xl border border-[#D0D7E2] bg-[#F5F7FA] p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-xs font-bold tracking-[0.14em] text-[#0453CD] uppercase">
                Your result
              </p>
              <span className="rounded-full bg-[#0052CC] px-3 py-0.5 text-xs font-semibold tabular-nums text-white">
                {percent}% readiness
              </span>
            </div>
            <p className="font-display text-3xl leading-none font-bold tracking-tight tabular-nums text-[#1A1C1C]">
              {total} out of {maxScore}
            </p>
            <Progress value={percent} label="Diagnostic assessment score" />
            <h3 className="mt-0.5 font-headline text-lg leading-snug font-semibold text-balance text-[#1A1C1C] sm:text-xl">
              {band.headline}
            </h3>
            <p className="text-sm leading-relaxed text-[#434654]">
              {band.body}
            </p>
          </div>

          {/* Primary Focus & Strongest Area */}
          {weakest && strongest ? (
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="flex flex-col gap-1 rounded-xl border border-[#0052CC]/35 bg-[#EEF4FF] p-4">
                <p className="text-xs font-bold tracking-[0.14em] text-[#0052CC] uppercase">
                  Look here first
                </p>
                {allAreasTied ? (
                  <>
                    <p className="font-display text-lg font-bold text-[#1A1C1C]">
                      No clear weak spot
                    </p>
                    <p className="text-sm leading-relaxed text-[#434654]">
                      Every area scored the same, so there is nothing to single out.
                      Usually that means the answers were uniform rather than that the
                      business is uniform.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-lg font-bold text-[#1A1C1C]">
                      {weakest.area}
                    </p>
                    <p className="text-sm leading-relaxed text-[#434654]">
                      Your lowest scoring area. This is where targeted diagnosis or
                      systems work will create the fastest relief.
                    </p>
                  </>
                )}
              </div>

              <div className="flex flex-col gap-1 rounded-xl border border-[#D0D7E2] bg-[#F5F7FA] p-4">
                <p className="text-xs font-bold tracking-[0.14em] text-[#434654] uppercase">
                  Strongest area
                </p>
                <p className="font-display text-lg font-bold text-[#1A1C1C]">
                  {allAreasTied ? "Also no clear leader" : strongest.area}
                </p>
                <p className="text-sm leading-relaxed text-[#434654]">
                  {allAreasTied
                    ? "For the same reason, no area stands out as working better than the rest."
                    : "Working well. Worth protecting rather than spending all your attention on."}
                </p>
              </div>
            </div>
          ) : null}

          {/* Honest Disclaimer + Actions */}
          <div className="flex flex-col gap-3 border-t border-[#D0D7E2] pt-4">
            <p className="text-xs leading-relaxed text-[#434654]">
              This is a self assessment of your own answers. It is not an audit and not
              a benchmark against any industry. A genuine transformation involves
              examining the actual practice, not asking you to grade it.
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              {onBookNow ? (
                <button
                  type="button"
                  onClick={onBookNow}
                  className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0052CC] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#003D9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 sm:w-auto"
                >
                  <span>Book Your Summit Seat</span>
                  <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
                </button>
              ) : (
                <Link
                  href={band.cta.href}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0052CC] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#003D9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 sm:w-auto"
                >
                  <span>{band.cta.label}</span>
                  <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setIndex(0);
                  setDone(false);
                }}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full border border-[#D0D7E2] bg-white px-5 text-sm font-semibold text-[#1A1C1C] transition-colors hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] sm:w-auto"
              >
                Start again
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!question) return null;

  const isLast = index === questions.length - 1;

  return (
    <div
      id="health-checker"
      className="overflow-hidden rounded-xl border border-[#D0D7E2] bg-white text-[#1A1C1C] shadow-2xl"
    >
      {headerBand}

      {/* Question Panel */}
      <div className="p-6 sm:p-8">
        <motion.div
          key={question.id}
          initial={reduce ? false : { opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={
            reduce ? { duration: 0 } : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
          }
          className="flex flex-col gap-5"
        >
          {/* Question Eyebrow & Progress Pill */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-semibold tracking-wider text-[#0052CC] uppercase">
              {question.area}
            </span>
            <span className="text-xs font-semibold tabular-nums text-[#434654]">
              Question {index + 1} of {questions.length} &middot; {progressPercent}%
            </span>
          </div>

          <fieldset className="flex flex-col gap-5">
            <legend className="mb-1 flex flex-col gap-1.5">
              <span className="font-display text-xl leading-snug font-bold tracking-[-0.015em] text-balance text-[#1A1C1C] sm:text-2xl">
                {question.prompt}
              </span>
              <span className="text-sm leading-relaxed text-[#434654]">
                {question.why}
              </span>
            </legend>

            {/* Tactile Option Cards */}
            <div className="flex flex-col gap-2.5">
              {question.options.map((option, optIdx) => {
                const id = `hc-${question.id}-${option.score}`;
                const isSelected = selected === option.score;
                return (
                  <label
                    key={option.score}
                    htmlFor={id}
                    className={`group flex cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3.5 transition-all duration-150 ${
                      isSelected
                        ? "border-[#0052CC] bg-[#EEF4FF] ring-1 ring-[#0052CC]"
                        : "border-[#D0D7E2] bg-white hover:border-[#0052CC]/60 hover:bg-[#F5F7FA]"
                    }`}
                  >
                    <input
                      id={id}
                      type="radio"
                      name={`hc-${question.id}`}
                      checked={isSelected}
                      onChange={() =>
                        setAnswers((a) => ({ ...a, [question.id]: option.score }))
                      }
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`grid size-7 shrink-0 place-items-center rounded-lg text-xs font-bold transition-colors ${
                        isSelected
                          ? "bg-[#0052CC] text-white"
                          : "bg-[#F5F7FA] text-[#434654] group-hover:bg-[#DAE2FF] group-hover:text-[#0052CC]"
                      }`}
                    >
                      {OPTION_KEYS[optIdx]}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="text-[15px] leading-snug font-semibold text-[#1A1C1C]">
                        {option.label}
                      </span>
                      <span className="text-xs leading-relaxed text-[#434654] sm:text-[13px]">
                        {option.sublabel}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid size-5 shrink-0 place-items-center rounded-full border transition-all duration-150 ${
                        isSelected
                          ? "border-[#0052CC] bg-[#0052CC] text-white"
                          : "border-[#CBD5E1] bg-white text-transparent group-hover:border-[#0052CC]/60"
                      }`}
                    >
                      <Check weight="bold" className="size-3" />
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </motion.div>
      </div>

      {/* Footer Navigation Bar */}
      <div className="flex items-center justify-between gap-4 border-t border-[#D0D7E2] bg-[#F5F7FA] px-6 py-4 sm:px-8">
        {index > 0 ? (
          <button
            type="button"
            onClick={() => setIndex((i) => i - 1)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D0D7E2] bg-white px-4 py-2 text-xs font-semibold text-[#1A1C1C] transition-colors hover:bg-[#EEF2F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" weight="bold" />
            <span className="sr-only">Previous </span>
            Back
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D0D7E2] bg-white px-4 py-2 text-xs font-semibold text-[#434654] opacity-40 select-none"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" weight="bold" />
            Back
          </button>
        )}

        <div className="flex items-center gap-3">
          <span className="hidden text-xs font-semibold tabular-nums text-[#434654] sm:inline">
            {answeredCount} of {questions.length} answered
          </span>

          <button
            type="button"
            disabled={selected === undefined}
            onClick={() => (isLast ? setDone(true) : setIndex((i) => i + 1))}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0052CC] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#003D9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40"
          >
            <span>{isLast ? "See the result" : "Next question"}</span>
            <ArrowRight aria-hidden="true" className="size-4" weight="bold" />
          </button>
        </div>
      </div>
    </div>
  );
}

export {
  BusinessHealthChecker as GrowthPathTool,
  BusinessHealthChecker as TransformationDiagnostic,
};
