import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { BlockView } from "@/components/pages/block-view";
import { EventCountdown } from "@/components/pages/event-countdown";
import { EventTestimonialsCarousel } from "@/components/pages/event-testimonials-carousel";
import {
  CompetitionAwardIcon,
  CompetitiveMedalIcon,
  FinancePiggyBankIcon,
  FutureMapPinIcon,
  GrowthTrendIcon,
  SellingBriefcaseIcon,
} from "@/components/pages/growth-trend-icon";
import { LeadForm } from "@/components/pages/leads/generic-form";
import { PastEventsCarousel, type PastEventCard } from "@/components/pages/past-events-carousel";
import { Container, PendingNote } from "@/components/ui/layout";
import { extractTextFromLexical, getLiveEvents, type LiveEvent } from "@/lib/cms";
import { UNSPLASH } from "@/lib/content";
import { formPresets } from "@/lib/forms";
import { buildPageMetadata } from "@/lib/site";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = buildPageMetadata({
  title: "Events, Masterclasses & Live Cohorts",
  description:
    "Live operational diagnostic masterclasses, corporate leadership workshops, and public speaking cohorts led by Lokesh Rohilla.",
  path: "/events",
});

const DEFAULT_EVENT: LiveEvent = {
  id: "default-upcoming-masterclass",
  title: "Operational Diagnostic & Scale Masterclass",
  slug: "operational-diagnostic-scale-masterclass",
  date: "2027-01-16T10:00:00+05:30",
  locationType: "virtual",
  venue: "Online (Live Zoom Cohort)",
  timezone: "IST / NPT",
  status: "upcoming",
  featured: true,
  description:
    "A focused working session for founders and managing directors on diagnosing structural bottlenecks, clarifying decision rights, and building systems that hold without founder heroics.",
  registrationUrl: "#event-registration",
};

const KEY_BENEFITS = [
  {
    animated: "growth" as const,
    title: "Diagnose before prescribing",
    body: "Pinpoint the real structural constraint before committing budget, headcount, or new software.",
  },
  {
    animated: "selling" as const,
    title: "Fix sales-to-delivery handoffs",
    body: "Eliminate the quiet gaps between what is promised in the pitch and what operations actually deliver.",
  },
  {
    animated: "edge" as const,
    title: "Clarify decision rights",
    body: "Define explicit ownership so routine operational decisions stop escalating to the founder's desk.",
  },
  {
    animated: "finance" as const,
    title: "Protect margin & cash discipline",
    body: "Spot operational rework, inventory friction, and unmeasured leakage across departments.",
  },
  {
    animated: "competition" as const,
    title: "Command high-stakes rooms",
    body: "Apply structured speaking frameworks to lead town halls, board reviews, and negotiations without scripts.",
  },
  {
    animated: "future" as const,
    title: "Leave with a 90-day sequence",
    body: "Walk out with a prioritized, realistic execution sequence your existing team can actually hold.",
  },
] as const;

export default async function EventsPage() {
  const liveEvents = await getLiveEvents();

  const activeEvents = liveEvents.filter(
    (e) => e.status !== "completed" && new Date(e.date).getTime() > Date.now(),
  );
  const completedEvents = liveEvents.filter(
    (e) => e.status === "completed" || new Date(e.date).getTime() <= Date.now(),
  );

  const sortedEvents =
    activeEvents.length > 0
      ? [...activeEvents].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
      : [DEFAULT_EVENT];

  const pastEventCards: PastEventCard[] = completedEvents.map((event) => ({
    id: String(event.id),
    category: [
      event.locationType === "in-person"
        ? "IN-PERSON"
        : event.locationType === "hybrid"
          ? "HYBRID"
          : "VIRTUAL",
      event.venue,
    ]
      .filter(Boolean)
      .join(" • "),
    title: event.title,
    excerpt:
      (typeof event.description === "string"
        ? event.description.trim()
        : extractTextFromLexical(event.description)) ||
      "Executive session and diagnostic workshop led by Lokesh Rohilla.",
    image:
      (event.bannerImage &&
        typeof event.bannerImage === "object" &&
        event.bannerImage.url) ||
      `${UNSPLASH}1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85`,
    alt:
      (event.bannerImage &&
        typeof event.bannerImage === "object" &&
        event.bannerImage.alt) ||
      `${event.title} — session banner`,
  }));

  return (
    <div className="flex flex-col bg-canvas">
      <div id="masterclasses" className="flex flex-col gap-6 px-3 py-4 md:px-6 md:py-6">
        {sortedEvents.map((event, index) => {
          const badge =
            event.locationType === "in-person"
              ? "IN-PERSON"
              : event.locationType === "hybrid"
                ? "HYBRID"
                : "VIRTUAL";

          const lede =
            (typeof event.description === "string"
              ? event.description.trim()
              : extractTextFromLexical(event.description)) ||
            DEFAULT_EVENT.description as string;

          const targetDateIso = event.date || "2027-01-16T10:00:00+05:30";

          const dateLabel = event.date
            ? new Date(event.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
            : "Jan 16, 2027";

          const placeLabel =
            event.venue ||
            (event.locationType === "in-person"
              ? "Kathmandu / New Delhi"
              : event.locationType === "hybrid"
                ? "Hybrid (In-Person + Live Zoom)"
                : "Online (Live Zoom Cohort)");

          const timezoneLabel = event.timezone?.trim() || "IST / NPT";
          const ctaHref = event.registrationUrl?.trim() || "#event-registration";

          const bgImage =
            (event.bannerImage &&
              typeof event.bannerImage === "object" &&
              event.bannerImage.url) ||
            `${UNSPLASH}1505373877841-8d25f7d46678?auto=format&fit=crop&w=2000&q=85`;

          const bgAlt =
            (event.bannerImage &&
              typeof event.bannerImage === "object" &&
              event.bannerImage.alt) ||
            `${event.title} — live workshop banner`;

          const HeadingTag = index === 0 ? "h1" : "h2";

          return (
            <section
              key={event.id}
              aria-label={event.title}
              className="relative isolate mx-auto flex min-h-[540px] w-full max-w-[1520px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#060d18] p-6 sm:p-10 md:min-h-[620px] md:p-14 lg:p-16"
            >
              <Image
                src={bgImage}
                alt={bgAlt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="-z-20 object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/30"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
              />

              <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
                <div className="flex max-w-2xl flex-col gap-5">
                  <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-white/90 uppercase">
                    <span aria-hidden="true" className="size-2 rounded-full bg-white" />
                    <span>{badge}</span>
                  </div>

                  <HeadingTag className="text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl lg:leading-[1.06]">
                    {event.title}
                  </HeadingTag>

                  <p className="max-w-[50ch] text-base leading-relaxed text-white/85 md:text-lg">
                    {lede}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-x-10 gap-y-5 pt-2">
                    <Link
                      href={ctaHref}
                      className="inline-flex h-12 items-center justify-center rounded-pill bg-white px-7 text-sm font-bold text-neutral-950 transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:bg-white/90 active:translate-y-0 active:scale-[0.98]"
                    >
                      Reserve Your Seat
                    </Link>

                    <div className="flex flex-wrap items-center gap-x-8 gap-y-4 sm:gap-x-10">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] font-semibold tracking-[0.12em] text-white/60 uppercase">
                          Date
                        </span>
                        <span className="text-base font-bold text-white md:text-lg">
                          {dateLabel}
                        </span>
                      </div>

                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] font-semibold tracking-[0.12em] text-white/60 uppercase">
                          Place
                        </span>
                        <span className="text-base font-bold text-white md:text-lg">
                          {placeLabel}
                        </span>
                      </div>

                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] font-semibold tracking-[0.12em] text-white/60 uppercase">
                          Timezone
                        </span>
                        <span className="text-base font-bold text-white md:text-lg">
                          {timezoneLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="self-start lg:self-end">
                  <EventCountdown targetDate={targetDateIso} />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Section 2: Key Benefits / Workshops & Corporate Formats */}
      <section
        id="workshops"
        aria-labelledby="key-benefits-heading"
        className="scroll-mt-[96px] hairline-y bg-surface section-y text-ink"
      >
        <div id="corporate-training" className="sr-only" aria-hidden="true" />
        <Container>
          <div className="flex flex-col items-center text-center">
            <p className="eyebrow">What We Work On</p>
            <h2
              id="key-benefits-heading"
              className="mt-3 text-display-2 max-w-[20ch] leading-display-2 text-balance text-ink"
            >
              Practical frameworks built to survive Monday morning.
            </h2>
          </div>

          <div className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
            {KEY_BENEFITS.map((item) => (
              <div key={item.title} className="flex flex-col items-start">
                {item.animated === "growth" ? (
                  <GrowthTrendIcon />
                ) : item.animated === "selling" ? (
                  <SellingBriefcaseIcon />
                ) : item.animated === "edge" ? (
                  <CompetitiveMedalIcon />
                ) : item.animated === "finance" ? (
                  <FinancePiggyBankIcon />
                ) : item.animated === "competition" ? (
                  <CompetitionAwardIcon />
                ) : (
                  <FutureMapPinIcon />
                )}
                <h3 className="mt-5 text-xl font-bold tracking-[-0.015em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-[34ch] text-base leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 3: Verified Participant Feedback */}
      <EventTestimonialsCarousel />

      {/* Section 4: Past Events */}
      <PastEventsCarousel items={pastEventCards} />

      {/* Section 5: Event Registration Form */}
      <section
        id="event-registration"
        aria-labelledby="event-registration-heading"
        className="scroll-mt-[96px] hairline-t bg-surface section-y"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-16">
            <div className="flex flex-col gap-4">
              <p className="eyebrow">Registration &amp; Priority Waitlist</p>
              <h2
                id="event-registration-heading"
                className="text-display-2 max-w-[18ch] leading-display-2 text-balance"
              >
                Reserve your seat for an upcoming session.
              </h2>
              <p className="measure text-base leading-relaxed text-ink-muted">
                Choose an open masterclass, speaking cohort, or leadership forum. Our office confirms
                joining links, venue details, and pre-session worksheets directly by email within two
                business days.
              </p>
              <p className="text-sm text-ink-muted">
                Bringing Lokesh into your organization for a private workshop?{" "}
                <Link
                  href="/services/leaders-teams#enquiry"
                  className="font-bold text-accent underline underline-offset-4"
                >
                  Request a corporate workshop scope &rarr;
                </Link>
              </p>
            </div>

            <div className="flex flex-col gap-5 rounded-panel border border-hairline bg-canvas p-7 md:p-10 shadow-card">
              <LeadForm fields={formPresets.event.fields} formType="workshop_booking" />
              <PendingNote>{formPresets.event.pending}</PendingNote>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 6: Event FAQs */}
      <section id="faqs" className="scroll-mt-[96px] hairline-t section-y">
        <Container>
          <div className="flex flex-col gap-8">
            <h2 className="text-display-2 max-w-[20ch] leading-display-2 text-balance">
              Event &amp; cohort FAQs.
            </h2>
            <BlockView
              dark={false}
              block={{
                kind: "cards",
                title: "Before you register",
                items: [
                  {
                    title: "Are sessions theory lectures or working rooms?",
                    body: "Every session is structured around applied exercises—you map your own operational bottlenecks or rehearse live speaking drills in the room.",
                  },
                  {
                    title: "Where do in-person cohorts take place?",
                    body: "Weekly public speaking and self-development cohorts run in Kathmandu (The Bookwishes Club Center), while enterprise workshops run on-site across Nepal and India.",
                  },
                  {
                    title: "What if my schedule shifts after registering?",
                    body: "Seat reservations can be transferred once to the next scheduled cohort or refunded up to 48 hours prior to Session 1.",
                  },
                ],
              }}
            />
          </div>
        </Container>
      </section>
    </div>
  );
}
