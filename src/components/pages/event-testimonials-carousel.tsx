"use client";

import { useRef } from "react";
import { Star } from "@phosphor-icons/react/dist/ssr";

type VerifiedFeedback = {
  id: string;
  author: string;
  context: string;
  quote: string;
  source: string;
};

const VERIFIED_ATTENDEE_FEEDBACK: VerifiedFeedback[] = [
  {
    id: "verified-1",
    author: "Anit Shakya",
    context: "Public Speaking Cohort • The Bookwishes Club",
    quote:
      "Attending the public speaking classes at The Bookwishes Club has been a transformative experience! The sessions are well-structured, engaging, and full of practical exercises that really helped boost my confidence.",
    source: "Verified Google Review (5★)",
  },
  {
    id: "verified-2",
    author: "Bivan Tulachan",
    context: "Live Speaking & Articulation Cohort",
    quote:
      "Joining Book Wishes Club has been very rewarding. It improved my speaking ability and made me more confident. The classes are fun and encouraging, and the instructors are very helpful and friendly.",
    source: "Verified Google Review (5★)",
  },
  {
    id: "verified-3",
    author: "Chandani Shah",
    context: "Self-Development & Stage Practice",
    quote:
      "I am truly grateful for the incredible classes. Joining these sessions was one of the best decisions I have made and now, I am proud to say I have gained real confidence.",
    source: "Verified Google Review (5★)",
  },
  {
    id: "verified-4",
    author: "Nirakar God",
    context: "Mindset & Executive Presence",
    quote:
      "After joining I have a clear vision about what it takes to be a successful person who is able to handle any situation. I genuinely suggest people to be a member of Bookwishes Club.",
    source: "Verified Google Review (5★)",
  },
];

export function EventTestimonialsCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 380, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="event-testimonials-heading"
      className="bg-canvas py-16 text-ink md:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">Verified Participant Feedback</p>
            <h2
              id="event-testimonials-heading"
              className="text-display-2 max-w-[18ch] leading-display-2 text-balance"
            >
              What participants say after the room.
            </h2>
          </div>

          <div className="flex items-center gap-2.5 pb-1">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous participant reviews"
              className="inline-flex size-10 items-center justify-center rounded-full border border-hairline-strong bg-surface text-ink transition-colors duration-200 hover:border-accent hover:text-accent active:scale-95"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next participant reviews"
              className="inline-flex size-10 items-center justify-center rounded-full border border-hairline-strong bg-surface text-ink transition-colors duration-200 hover:border-accent hover:text-accent active:scale-95"
            >
              &rarr;
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {VERIFIED_ATTENDEE_FEEDBACK.map((item) => (
            <article
              key={item.id}
              className="flex w-[300px] shrink-0 snap-start flex-col justify-between gap-6 rounded-panel border border-hairline bg-surface p-6 sm:w-[360px]"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-amber-500" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} weight="fill" className="size-3.5" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-ink-muted">{item.source}</span>
                </div>
                <p className="text-sm leading-relaxed text-ink">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 border-t border-hairline pt-4">
                <div className="grid size-9 shrink-0 place-items-center rounded-pill bg-sunk text-xs font-bold text-accent">
                  {item.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">{item.author}</p>
                  <p className="text-xs text-ink-muted">{item.context}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
