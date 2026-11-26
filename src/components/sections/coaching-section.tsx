"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Play } from "@phosphor-icons/react/dist/ssr";

import { Container } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { VideoModal } from "@/components/ui/video-modal";

export function CoachingSection({
  videoThumbSrc,
  videoUrl,
}: {
  videoThumbSrc?: string;
  videoUrl?: string;
} = {}) {
  const [videoOpen, setVideoOpen] = useState(false);
  const hasVideo = Boolean(videoUrl?.trim());

  return (
    <section aria-label="Founder-led consulting and mentorship" className="bg-[#050811] text-white">
      <Container className="section-y">
        <Reveal>
          <div className="relative">
            {/* Row 1: Amber Badge on Left (5/12), Headline on Right (7/12) */}
            <div className="flex flex-col md:flex-row">
              <div className="relative flex w-full items-end overflow-visible md:w-5/12">
                <div
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 hidden h-20 w-20 translate-x-1/2 translate-y-1/2 md:block pointer-events-none z-0 bg-[#f59e0b]"
                >
                  <div className="absolute h-20 w-20 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#050811]" />
                  <div className="absolute h-20 w-20 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#050811]" />
                </div>

                <div className="relative z-10 flex w-full min-h-[170px] sm:min-h-[190px] flex-col justify-center rounded-2xl bg-[#f59e0b] p-7 sm:p-8 text-neutral-950 shadow-none border-0">
                  <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-neutral-900/80 mb-1">
                    FOUNDER-LED PRACTICE
                  </span>
                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter uppercase italic leading-[0.9] text-neutral-950">
                    BUSINESS<br className="hidden sm:inline" /> DOCTOR
                  </h3>
                </div>
              </div>

              <div className="relative z-10 order-first w-full pb-6 md:order-last md:w-7/12 md:pl-8 lg:pl-12 md:pb-4 flex flex-col justify-end">
                <h2 className="text-display-2 leading-display-2 font-extrabold tracking-tight text-white text-balance pt-1">
                  Work directly with Lokesh—not a junior team
                </h2>
              </div>
            </div>

            {/* Mobile connector bridge */}
            <div
              aria-hidden="true"
              className="grid h-5 grid-cols-5 md:hidden pointer-events-none bg-[#f59e0b]"
            >
              <div className="col-span-2 rounded-r-full bg-[#050811]" />
              <div />
              <div className="col-span-2 rounded-l-full bg-[#050811]" />
            </div>

            {/* Row 2: Stats & Actions on Left (5/12), Media on Right (7/12) */}
            <div className="flex flex-col items-stretch md:flex-row">
              <div className="flex h-auto w-full md:w-7/12 relative z-10">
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
                  className={`group relative aspect-[16/10] sm:aspect-[16/9] w-full translate-x-0 overflow-hidden rounded-2xl bg-neutral-900 shadow-none border-0 ${
                    hasVideo ? "cursor-pointer" : ""
                  }`}
                >
                  <Image
                    src={
                      videoThumbSrc ||
                      "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1600&q=80"
                    }
                    alt="Small-group leadership discussion around a workshop table"
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-brand group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-colors group-hover:bg-black/30" />

                  <div
                    className="absolute inset-0 hidden md:block pointer-events-none"
                    style={{
                      background: "radial-gradient(circle at 0% 0%, #f59e0b 0%, #f59e0b 25%, transparent 65%)",
                    }}
                  />
                  <div
                    className="absolute inset-0 block md:hidden pointer-events-none"
                    style={{
                      background: "linear-gradient(to top, transparent 50%, #f59e0b 100%)",
                    }}
                  />

                  {hasVideo ? (
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="inline-flex items-center gap-2 rounded-pill bg-black/60 px-6 py-3 text-sm font-bold text-white backdrop-blur-md border border-white/20 shadow-lift transition-all duration-200 ease-brand group-hover:-translate-y-0.5 group-hover:scale-105">
                        <Play weight="fill" className="size-4 text-white" />
                        <span>Watch</span>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="relative z-10 order-last flex w-full flex-col justify-start md:order-first md:w-5/12 pt-8 md:pt-8 md:pr-8 lg:pr-12 gap-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                      2021
                    </span>
                    <span className="text-xs sm:text-sm text-neutral-400 leading-snug">
                      The Bookwishes Club founded in Lalitpur
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                      5+ Sectors
                    </span>
                    <span className="text-xs sm:text-sm text-neutral-400 leading-snug">
                      hospitality, healthcare, retail, manufacturing & logistics
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-neutral-300">
                  Every business diagnostic, corporate leadership workshop, and speaking cohort is led
                  personally. No outsourced junior coaches, no motivational theatre—only systems and skills
                  that hold on a normal Thursday.
                </p>

                <div className="flex flex-col gap-3 pt-2">
                  <Link
                    href="/services/business-consultation"
                    className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-pill bg-white/10 border border-white/15 px-6 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:bg-white/20 hover:border-white/30 active:translate-y-0 active:scale-[0.98]"
                  >
                    <span>Explore Business Consultation</span>
                    <ArrowRight
                      aria-hidden="true"
                      weight="bold"
                      className="size-4 transition-transform duration-200 ease-brand group-hover:translate-x-1"
                    />
                  </Link>
                  <Link
                    href="/services/self-development"
                    className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-pill bg-white/10 border border-white/15 px-6 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:bg-white/20 hover:border-white/30 active:translate-y-0 active:scale-[0.98]"
                  >
                    <span>Explore Self-Development Programs</span>
                    <ArrowRight
                      aria-hidden="true"
                      weight="bold"
                      className="size-4 transition-transform duration-200 ease-brand group-hover:translate-x-1"
                    />
                  </Link>
                  <Link
                    href="/services/leaders-teams"
                    className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-pill bg-white/10 border border-white/15 px-6 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:bg-white/20 hover:border-white/30 active:translate-y-0 active:scale-[0.98]"
                  >
                    <span>Explore Leaders &amp; Team Development</span>
                    <ArrowRight
                      aria-hidden="true"
                      weight="bold"
                      className="size-4 transition-transform duration-200 ease-brand group-hover:translate-x-1"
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
          title="Advisory & Mentorship with Lokesh Rohilla"
          videoSrc={videoUrl}
        />
      ) : null}
    </section>
  );
}
