"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import { UNSPLASH } from "@/lib/content";

export type PastEventCard = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
};

const DEFAULT_PAST_EVENTS: PastEventCard[] = [
  {
    id: "past-1",
    category: "EXECUTIVE DIAGNOSTIC FORUM • NEW DELHI",
    title: "Diagnosing Structural Bottlenecks Before Scaling Operations",
    excerpt:
      "Working session with founders and unit heads on clarifying decision rights, removing single-person dependencies, and designing repeatable weekly scorecards.",
    image: `${UNSPLASH}1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=85`,
    alt: "Conference auditorium set up for an executive diagnostic session",
  },
  {
    id: "past-2",
    category: "THE BOOKWISHES CLUB • KATHMANDU",
    title: "Say the Point First: Public Speaking & Impromptu Articulation Cohort",
    excerpt:
      "Multi-week in-person cohort practicing opening hooks, composure under scrutiny, and clear answers to unscripted questions.",
    image: `${UNSPLASH}1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=85`,
    alt: "Workshop participants seated around tables during a live speaking session",
  },
  {
    id: "past-3",
    category: "CORPORATE LEADERSHIP WORKSHOP • HOSPITALITY & RETAIL",
    title: "Cross-Departmental Handoffs & Service Consistency Standards",
    excerpt:
      "Aligning property managers and department heads around clear escalation boundaries and zero-ambiguity operational execution.",
    image: `${UNSPLASH}1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=85`,
    alt: "Speaker presenting operational frameworks on stage",
  },
  {
    id: "past-4",
    category: "ACADEMIC & EMERGING LEADERS • INSTITUTIONAL SEMINAR",
    title: "Structured Thinking & Communication Under Pressure",
    excerpt:
      "Interactive leadership seminar delivered for institutional faculty and emerging leaders on decision discipline and articulation.",
    image: `${UNSPLASH}1517048676732-d65bc937f952?auto=format&fit=crop&w=1000&q=85`,
    alt: "Small group collaborating over printed frameworks at a workshop table",
  },
];

export function PastEventsCarousel({ items }: { items?: PastEventCard[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cards =
    items && items.length > 0 ? [...items, ...DEFAULT_PAST_EVENTS].slice(0, 6) : DEFAULT_PAST_EVENTS;

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 440, behavior: "smooth" });
  };

  return (
    <section
      id="past-events"
      aria-labelledby="past-events-heading"
      className="scroll-mt-[96px] bg-[#060911] py-16 text-white md:py-20"
    >
      <div id="event-photos" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <h2
              id="past-events-heading"
              className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl"
            >
              Past Sessions &amp; Cohorts
            </h2>
            <Link
              href="/gallery"
              prefetch={false}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/75 transition-colors hover:text-white"
            >
              <span>View session gallery &rarr;</span>
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous past events"
              className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/20 active:scale-95"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next past events"
              className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/20 active:scale-95"
            >
              &rarr;
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth md:mt-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {cards.map((card) => (
            <article
              key={card.id}
              className="group flex w-[300px] shrink-0 snap-start flex-col sm:w-[370px] md:w-[420px]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white/5">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 370px, 300px"
                  className="object-cover object-center transition-transform duration-500 ease-brand group-hover:scale-[1.03]"
                />
              </div>

              <span className="mt-5 text-[11px] font-semibold tracking-[0.12em] text-white/60 uppercase">
                {card.category}
              </span>

              <h3 className="mt-2 line-clamp-2 text-lg font-bold leading-snug text-white md:text-xl">
                {card.title}
              </h3>

              <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-white/65">
                {card.excerpt}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
