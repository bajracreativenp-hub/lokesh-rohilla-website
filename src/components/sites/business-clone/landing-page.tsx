"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Star,
} from "@phosphor-icons/react/dist/ssr";

import type { TestimonialVideoOverride } from "@/components/sections/testimonials";
import { ConsultationModal } from "@/components/sites/business-clone/consultation-modal";
import {
  CLONE_FINAL_CTA,
  CLONE_HERO,
  CLONE_MARQUEE,
  CLONE_MEET,
  CLONE_MID_CTA,
  CLONE_PROOF,
  resolveYouTubeEmbed,
} from "@/components/sites/business-clone/data";
import { clientLogos } from "@/lib/content";

function PrimaryConsultButton({
  onClick,
  label,
  className = "",
}: {
  onClick: () => void;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex min-h-14 w-full max-w-xl cursor-pointer items-center justify-center gap-2.5 rounded-[5px] bg-[var(--kc-primary)] px-8 py-4 text-base font-bold whitespace-normal text-white shadow-[0_20px_25px_-5px_rgba(0,86,210,0.22),0_8px_10px_-6px_rgba(0,86,210,0.2)] transition-all duration-200 hover:bg-[var(--kc-primary-hover)] active:scale-[0.99] ${className}`}
    >
      <span>{label}</span>
      <ArrowRight aria-hidden="true" weight="bold" className="size-4 shrink-0" />
    </button>
  );
}

export function ClonedLandingPage({
  heroArtworkSrc,
  heroVideoUrl,
  meetPortraitSrc,
  videoOverrides,
}: {
  heroArtworkSrc: string;
  heroVideoUrl?: string;
  meetPortraitSrc: string;
  videoOverrides: TestimonialVideoOverride[];
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [heroPlaying, setHeroPlaying] = useState(false);
  const [heroBriefOpen, setHeroBriefOpen] = useState(false);
  const [activeCardVideo, setActiveCardVideo] = useState<string | null>(null);

  const heroEmbed = resolveYouTubeEmbed(heroVideoUrl);

  const marqueeDimensions = (spec: string) => {
    const [w, h] = spec.split("x").map(Number);
    return {
      w: Number.isFinite(w) && w > 0 ? w : 140,
      h: Number.isFinite(h) && h > 0 ? h : 48,
    };
  };

  const logoStrip = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
    >
      {clientLogos.map((logo) => {
        const { w, h } = marqueeDimensions(logo.spec);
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
                  className="h-auto max-h-12 w-auto max-w-full object-contain"
                />
              ) : (
                <span className="text-xs font-extrabold tracking-tight text-[var(--kc-muted)]">
                  {logo.name}
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="landing-clone bg-white text-black">
      {/* ===================================================================
          SECTION 1: HERO VSL
         =================================================================== */}
      <section
        aria-labelledby="hero-headline"
        className="bg-white px-4 pt-6 pb-8 text-center sm:px-5 sm:pt-7 sm:pb-11"
      >
        <div className="mx-auto max-w-5xl">
          {/* Pill Badge */}
          <p className="mx-auto mb-4 w-fit rounded-full border border-[#0056d2]/20 bg-[#0056d2]/10 px-5 py-2 text-sm font-bold uppercase leading-relaxed tracking-wide text-[var(--kc-primary)] sm:mb-5 sm:px-7 sm:text-lg">
            {CLONE_HERO.pill}
          </p>

          {/* Headline H1 */}
          <h1
            id="hero-headline"
            className="mx-auto max-w-5xl text-3xl font-extrabold leading-[1.1] text-black sm:text-[52px]"
          >
            {CLONE_HERO.headlineLead}
            <span className="text-[var(--kc-primary)]">
              {CLONE_HERO.headlineAccent}
            </span>
          </h1>

          {/* Authority Proof Sub-Box */}
          <div className="mx-auto mt-4 max-w-3xl rounded-[10.4px] border border-[#0056d2]/25 bg-[#0056d2]/5 px-4 py-4 sm:mt-5 sm:px-6 sm:py-5">
            <p className="text-sm font-semibold leading-relaxed text-black sm:text-base">
              {CLONE_HERO.authorityPrefix}
              <strong className="font-extrabold text-[var(--kc-primary)]">
                Hyatt
              </strong>
              ,{" "}
              <strong className="font-extrabold text-[var(--kc-primary)]">
                Qatar Airways
              </strong>
              ,{" "}
              <strong className="font-extrabold text-[var(--kc-primary)]">
                Hard Rock Hotel India
              </strong>{" "}
              &amp;{" "}
              <strong className="font-extrabold text-[var(--kc-primary)]">
                SCI Hospital
              </strong>
              {CLONE_HERO.authoritySuffix}
            </p>

            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-5 sm:gap-8">
              {CLONE_HERO.authorityLogos.map((brand) => (
                <div
                  key={brand.name}
                  className="flex h-7 items-center justify-center sm:h-8"
                >
                  <Image
                    src={brand.src}
                    alt={brand.name}
                    width={120}
                    height={36}
                    className="h-full w-auto max-w-[100px] object-contain sm:max-w-[120px]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 16:9 VSL Player Box */}
          <div
            data-asset-slot="Hero artwork"
            data-asset-spec="1920x1080"
            className="mx-auto mt-6 max-w-[820px] overflow-hidden rounded-[6.4px] border border-[var(--kc-border)] bg-[#0b1320] p-1 shadow-[0_25px_50px_-12px_rgba(0,86,210,0.16)] sm:mt-7"
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-[4px] bg-[#0d1c2e]">
              {heroEmbed && heroPlaying ? (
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
                    title={CLONE_HERO.videoTitle}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                )
              ) : heroBriefOpen ? (
                <div className="flex h-full w-full flex-col justify-between bg-[#0B1730] p-6 text-left text-white sm:p-10">
                  <div>
                    <p className="text-xs font-bold tracking-widest text-[#93A9F5] uppercase">
                      BUSINESS DOCTOR &amp; THE BOOKWISHES CLUB
                    </p>
                    <h2 className="mt-2 text-xl font-extrabold text-white sm:text-3xl">
                      Listen. Understand. Simplify. Transform.
                    </h2>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-lg border border-white/15 bg-white/5 p-3.5">
                        <p className="text-xs font-bold text-[#93A9F5]">01. DIAGNOSIS BEFORE PRESCRIPTION</p>
                        <p className="mt-1 text-xs leading-relaxed text-white/85 sm:text-sm">
                          Organizations rarely fail from lack of effort—they stall when solutions get chosen before root causes are clear.
                        </p>
                      </div>
                      <div className="rounded-lg border border-white/15 bg-white/5 p-3.5">
                        <p className="text-xs font-bold text-[#93A9F5]">02. OPERATIONS THAT NEED NO HEROICS</p>
                        <p className="mt-1 text-xs leading-relaxed text-white/85 sm:text-sm">
                          Repeatable systems, defined decision rights, and articulate leaders across Kathmandu Valley and Delhi NCR.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setModalOpen(true)}
                      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md bg-[var(--kc-primary)] px-5 text-xs font-bold text-white hover:bg-[var(--kc-primary-hover)] sm:text-sm"
                    >
                      <span>{CLONE_HERO.ctaLabel}</span>
                      <ArrowRight weight="bold" className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroBriefOpen(false)}
                      className="inline-flex h-10 cursor-pointer items-center rounded-md border border-white/25 px-4 text-xs font-semibold text-white/85 hover:bg-white/10"
                    >
                      Close preview
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => (heroEmbed ? setHeroPlaying(true) : setHeroBriefOpen(true))}
                  aria-label={`Play briefing: ${CLONE_HERO.videoTitle}`}
                  className="group relative flex h-full w-full cursor-pointer items-center justify-start overflow-hidden bg-[#0a2236] text-left"
                >
                  {/* Lokesh's real studio portrait framed cleanly on the right */}
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-[56%] sm:w-[56%]">
                    <Image
                      src={heroArtworkSrc || "/hero-artwork.jpg"}
                      alt="Lokesh Rohilla — Business Doctor operational briefing"
                      fill
                      priority
                      sizes="(min-width: 1024px) 480px, 56vw"
                      className="object-cover object-[52%_20%]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to right, #0a2236 0%, rgba(10,34,54,0.68) 26%, rgba(10,34,54,0) 62%)",
                      }}
                    />
                  </div>

                  {/* Bold Thumbnail Copy pinned left of center Play button */}
                  <div className="pointer-events-none relative z-10 flex h-full w-[40%] flex-col items-start justify-center bg-[#0a2236] pl-3.5 pr-1.5 sm:w-[41%] sm:pl-9 sm:pr-3">
                    <span className="font-serif text-xs font-medium text-white/95 italic sm:text-2xl">
                      Listen. Understand.
                    </span>
                    <span className="mt-0.5 text-lg leading-[0.95] font-extrabold tracking-tight text-[#FACC15] uppercase sm:text-4xl">
                      SIMPLIFY
                    </span>
                    <span className="mt-1.5 inline-block bg-white px-2 py-0.5 text-[9.5px] leading-tight font-extrabold text-[#071928] uppercase sm:px-2.5 sm:text-base">
                      DIAGNOSIS BEFORE PRESCRIPTION
                    </span>
                    <span className="mt-1 inline-block bg-white px-2 py-0.5 text-[9px] leading-tight font-extrabold text-[#0056d2] uppercase sm:px-2.5 sm:text-xs">
                      BUSINESS DOCTOR • LOKESH ROHILLA
                    </span>
                  </div>

                  {/* Centered Circular Royal-Blue Play Button */}
                  <span className="absolute top-1/2 left-1/2 z-20 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--kc-primary)] text-white shadow-xl ring-4 ring-white/25 transition-transform duration-200 group-hover:scale-110 sm:size-20">
                    <Play weight="fill" className="ml-0.5 size-5 sm:ml-1 sm:size-8" />
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Primary Hero CTA Button */}
          <div className="mt-6 flex flex-col items-center sm:mt-7">
            <PrimaryConsultButton
              onClick={() => setModalOpen(true)}
              label={CLONE_HERO.ctaLabel}
            />
            <p className="mt-2.5 text-xs font-semibold text-[var(--kc-muted)]">
              {CLONE_HERO.ctaCaption}
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 2: LOGO MARQUEE STRIP
         =================================================================== */}
      <section
        aria-label={CLONE_MARQUEE.label}
        className="border-y border-[var(--kc-border)] bg-white py-5 sm:py-6"
      >
        <div className="mx-auto max-w-5xl px-4 text-center">
          <p className="text-xs font-bold tracking-wider text-[var(--kc-muted)] uppercase">
            {CLONE_MARQUEE.label}
          </p>

          <div
            role="group"
            aria-label="Organizations Lokesh Rohilla has worked with"
            data-marquee=""
            data-a11y-rest="strip-filters"
            className="marquee mt-3 py-1"
          >
            <div className="marquee-track">
              {logoStrip(false)}
              {logoStrip(true)}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 3: 6-CARD VIDEO / OUTCOME PROOF GRID
         =================================================================== */}
      <section
        aria-labelledby="proof-grid-headline"
        className="bg-white px-4 py-10 sm:px-5 sm:py-14"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="proof-grid-headline"
            className="mx-auto max-w-4xl text-center text-3xl font-extrabold leading-[1.15] text-black sm:text-5xl"
          >
            {CLONE_PROOF.headline}
          </h2>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2">
            {CLONE_PROOF.cards.map((card, idx) => {
              const override =
                card.videoIndex !== undefined
                  ? videoOverrides[card.videoIndex]
                  : undefined;
              const embed = resolveYouTubeEmbed(override?.videoUrl);
              const isPlaying = activeCardVideo === card.id && Boolean(embed);

              return (
                <article
                  key={card.id}
                  className="flex flex-col justify-between overflow-hidden rounded-[6.4px] border border-[var(--kc-border)] bg-white shadow-sm"
                >
                  {/* Top Header Block */}
                  <div className="p-4 sm:p-5">
                    <h3 className="text-lg font-extrabold text-black sm:text-xl">
                      {card.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[var(--kc-muted)] sm:text-sm">
                      {card.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--kc-ink-soft)] sm:text-[15px]">
                      &ldquo;{card.quote}&rdquo;
                    </p>
                  </div>

                  {/* Bottom 16:9 Media / Lower-Third Proof Frame */}
                  <div
                    className={`relative aspect-video w-full overflow-hidden border-t border-[var(--kc-border)] ${
                      idx % 2 === 0 ? "bg-[#0e344e]" : "bg-[#12314d]"
                    }`}
                  >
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
                          title={`${card.name} story`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                          className="absolute inset-0 h-full w-full border-0"
                        />
                      )
                    ) : (
                      <>
                        {/* Optional custom CMS poster if uploaded */}
                        {override?.src ? (
                          <Image
                            src={override.src}
                            alt={card.name}
                            fill
                            sizes="(min-width: 768px) 560px, 100vw"
                            className="object-cover"
                          />
                        ) : (
                          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 pb-12 text-center">
                            {card.logoSrc ? (
                              <div className="mb-3 flex h-12 items-center justify-center rounded-lg bg-white px-4 py-2 shadow-sm">
                                <Image
                                  src={card.logoSrc}
                                  alt={card.name}
                                  width={120}
                                  height={40}
                                  className="h-full w-auto object-contain"
                                />
                              </div>
                            ) : (
                              <div className="mb-2 flex items-center gap-1 text-[#FBBF24]">
                                {[...Array(5)].map((_, s) => (
                                  <Star key={s} weight="fill" className="size-4" />
                                ))}
                              </div>
                            )}

                            <p className="text-xs font-bold tracking-wider text-white/90 uppercase">
                              {card.badge}
                            </p>

                            {embed ? (
                              <button
                                type="button"
                                onClick={() => setActiveCardVideo(card.id)}
                                aria-label={`Play video: ${card.name}`}
                                className="mt-3 grid size-14 cursor-pointer place-items-center rounded-full bg-[var(--kc-primary)] text-white shadow-lg ring-4 ring-white/25 transition-transform duration-200 hover:scale-110"
                              >
                                <Play weight="fill" className="ml-0.5 size-6" />
                              </button>
                            ) : card.external ? (
                              <a
                                href={card.ctaHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#1a496a] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#225a82]"
                              >
                                <span>{card.ctaLabel}</span>
                                <ArrowUpRight weight="bold" className="size-3.5" />
                              </a>
                            ) : (
                              <Link
                                href={card.ctaHref}
                                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#1a496a] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#225a82]"
                              >
                                <span>{card.ctaLabel}</span>
                                <ArrowRight weight="bold" className="size-3.5" />
                              </Link>
                            )}
                          </div>
                        )}

                        {/* Lower-Third Solid Teal Nameplate Banner (matching reference screenshots) */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-[#174a67] px-4 py-2 text-center text-white">
                          <p className="text-xs font-extrabold tracking-wide uppercase">
                            {card.plateTitle}
                          </p>
                          <p className="text-[11px] font-medium text-white/85">
                            {card.plateSubtitle}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 4: MID-PAGE CTA BAND
         =================================================================== */}
      <section
        id="diagnostic"
        aria-label="Apply for consultation"
        className="border-y border-[var(--kc-border)] bg-[#0056d2]/5 px-4 py-8 text-center sm:py-10"
      >
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <p className="text-lg font-extrabold text-black sm:text-2xl">
            {CLONE_MID_CTA.headline}
          </p>

          <div className="mt-5 w-full max-w-xl">
            <PrimaryConsultButton
              onClick={() => setModalOpen(true)}
              label={CLONE_MID_CTA.ctaLabel}
            />
          </div>

          <p className="mt-2.5 text-xs font-semibold text-[var(--kc-muted)]">
            {CLONE_MID_CTA.caption}
          </p>
        </div>
      </section>

      {/* ===================================================================
          SECTION 5: MEET LOKESH ROHILLA (4:5 PORTRAIT + CREDIBILITY BIO)
         =================================================================== */}
      <section
        aria-labelledby="meet-lokesh-headline"
        className="border-b border-[var(--kc-border)] bg-white px-4 py-10 sm:px-5 sm:py-14"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12 lg:gap-16">
          {/* Left Portrait */}
          <div className="mx-auto w-full max-w-md overflow-hidden rounded-[6.4px] border border-[var(--kc-border)] bg-[#f7f9fd]">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={meetPortraitSrc || "/hero-artwork.jpg"}
                alt={CLONE_MEET.portraitAlt}
                fill
                loading="eager"
                sizes="(min-width: 768px) 420px, 100vw"
                className="object-cover object-[50%_18%]"
              />
            </div>
          </div>

          {/* Right Bio Copy */}
          <div>
            <p className="text-sm font-bold tracking-wider text-[var(--kc-primary)] uppercase">
              {CLONE_MEET.eyebrow}
            </p>

            <h2
              id="meet-lokesh-headline"
              className="mt-2 text-3xl font-extrabold leading-[1.15] text-black sm:text-4xl lg:text-[44px]"
            >
              {CLONE_MEET.headlineLead}
              <span className="text-[var(--kc-primary)]">
                {CLONE_MEET.headlineAccent}
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[var(--kc-ink-soft)]">
              {CLONE_MEET.bioParagraph}
            </p>

            <blockquote className="mt-6 border-l-4 border-[var(--kc-primary)] pl-4 text-lg font-bold leading-snug text-black sm:text-xl">
              {CLONE_MEET.quoteLead}
              <span className="text-[var(--kc-primary)]">
                {CLONE_MEET.quoteAccent}
              </span>
            </blockquote>

            <div className="mt-6 flex flex-wrap gap-4 text-sm font-bold text-[var(--kc-primary)]">
              <Link href="/about" className="hover:underline">
                Read Lokesh&apos;s full story &rarr;
              </Link>
              <Link href="/services/business-consultation#health-checker" className="hover:underline">
                Run Business Health Check &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 6: CLOSING CTA
         =================================================================== */}
      <section
        aria-labelledby="closing-cta-headline"
        className="bg-white px-4 py-12 text-center sm:px-5 sm:py-16"
      >
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <h2
            id="closing-cta-headline"
            className="text-3xl font-extrabold leading-[1.15] text-black sm:text-5xl"
          >
            {CLONE_FINAL_CTA.headline}
          </h2>
          <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-[var(--kc-muted)] sm:text-base">
            {CLONE_FINAL_CTA.subtext}
          </p>

          <div className="mt-7 w-full max-w-xl">
            <PrimaryConsultButton
              onClick={() => setModalOpen(true)}
              label={CLONE_FINAL_CTA.ctaLabel}
            />
          </div>
        </div>
      </section>

      {/* Private Consultation Application Modal */}
      <ConsultationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
