"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckCircle, Play } from "@phosphor-icons/react/dist/ssr";

import { Container } from "@/components/ui/layout";
import { VideoModal } from "@/components/ui/video-modal";
import { hero } from "@/lib/content";

const LEGACY_DEFAULT_LEDE =
  "18+ years turning operational chaos into self-running business systems through Business Doctor, and helping individuals conquer the stage through The Bookwishes Club.";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function splitCustomHeadline(text: string): { top: string; accent: string } {
  const words = text.trim().split(/\s+/);
  if (words.length <= 1) {
    return { top: "", accent: words[0] || hero.headlineAccent };
  }
  return {
    top: words.slice(0, -1).join(" "),
    accent: words[words.length - 1],
  };
}

export function Hero({
  artworkSrc,
  wordmark,
  lede,
  videoUrl,
}: {
  artworkSrc?: string;
  wordmark?: string;
  lede?: string;
  videoUrl?: string;
} = {}) {
  const [email, setEmail] = useState("");
  const [keepUpdated, setKeepUpdated] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  const finalSrc = artworkSrc || hero.artwork.src || "/hero-artwork.jpg";
  const hasVideo = Boolean(videoUrl?.trim());

  const trimmedWordmark = wordmark?.trim();
  const useDefaultHeadline =
    !trimmedWordmark || trimmedWordmark.toLowerCase() === "lokesh";
  const customParts = !useDefaultHeadline
    ? splitCustomHeadline(trimmedWordmark)
    : null;

  const trimmedLede = lede?.trim();
  const finalLede =
    !trimmedLede || trimmedLede === LEGACY_DEFAULT_LEDE ? hero.lede : trimmedLede;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleanEmail = email.trim();

    if (!cleanEmail || !EMAIL_RE.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const fallbackName = cleanEmail.split("@")[0] || "Newsletter Subscriber";
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact_inquiry",
          track: "general",
          name: fallbackName,
          email: cleanEmail,
          message: `[Hero Updates Signup] Opted in to class events & new releases: ${
            keepUpdated ? "Yes" : "No"
          }`,
        }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setSubmitted(true);
      setEmail("");
    } catch {
      setError("Could not complete signup right now. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      aria-labelledby="hero-wordmark"
      className="border-b border-hairline bg-[#F6F7FB]"
    >
      <Container className="flex min-h-[calc(100svh_-_var(--header-h))] items-center py-10 sm:py-14 lg:py-16">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 xl:gap-20">
          {/* Left Column: Centered Headline & Lede + Email Capture Form */}
          <div className="mx-auto flex w-full max-w-[460px] flex-col">
            <h1
              id="hero-wordmark"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 800 }}
              className="text-center text-[clamp(2.35rem,1.5rem+2.55vw,3.6rem)] leading-[1.08] tracking-[-0.03em] text-ink"
            >
              {useDefaultHeadline ? (
                <>
                  <span className="block">{hero.headlineLines[0]}</span>
                  <span className="block">{hero.headlineLines[1]}</span>
                  <span className="mt-0.5 block text-[#3B55E6]">
                    {hero.headlineAccent}
                  </span>
                </>
              ) : (
                <>
                  {customParts?.top ? (
                    <span className="block text-balance">{customParts.top}</span>
                  ) : null}
                  <span className="mt-0.5 block text-[#3B55E6]">
                    {customParts?.accent}
                  </span>
                </>
              )}
            </h1>

            <p className="mx-auto mt-4 max-w-[38ch] text-center text-[0.95rem] leading-relaxed text-[#2D3648] sm:text-base">
              {finalLede}
            </p>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-7 flex flex-col gap-2 rounded-xl border border-emerald-200 bg-white p-5 shadow-2xs"
              >
                <div className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle weight="fill" className="size-5 shrink-0" />
                  <p className="text-sm font-bold">You&apos;re on the list.</p>
                </div>
                <p className="text-sm leading-relaxed text-ink-muted">
                  Thank you for signing up—watch your inbox for diagnostic tools,
                  new field notes, and upcoming session dates.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 flex flex-col">
                <label
                  htmlFor="hero-email"
                  className="mb-2 text-sm font-bold text-ink"
                >
                  Email Address
                </label>

                <input
                  id="hero-email"
                  name="email"
                  type="email"
                  required
                  aria-required="true"
                  aria-invalid={error ? "true" : undefined}
                  aria-describedby={error ? "hero-email-error" : undefined}
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  className="h-12 w-full rounded-[10px] border border-[#CBD5E1] bg-white px-4 text-base text-ink shadow-2xs transition-colors focus:border-[#3B55E6] focus:outline-none focus:ring-2 focus:ring-[#3B55E6]/20"
                />

                {error ? (
                  <p
                    id="hero-email-error"
                    role="alert"
                    className="mt-2 text-xs font-semibold text-red-600"
                  >
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-3.5 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-[10px] bg-[#3B55E6] px-6 text-[0.95rem] font-bold text-white shadow-xs transition-all duration-200 ease-brand hover:bg-[#2F47CC] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Signing Up..." : hero.primary.label}
                </button>

                <div className="mt-4 flex items-start gap-2.5">
                  <input
                    id="hero-updates-optin"
                    type="checkbox"
                    checked={keepUpdated}
                    onChange={(e) => setKeepUpdated(e.target.checked)}
                    className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-[#94A3B8] accent-[#3B55E6]"
                  />
                  <label
                    htmlFor="hero-updates-optin"
                    className="cursor-pointer select-none text-sm leading-snug text-[#1E293B]"
                  >
                    {hero.optInLabel}
                  </label>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#1E293B]">
                  {hero.subnote}
                </p>

                <p className="mt-3.5 text-xs leading-relaxed text-[#8C96AB]">
                  By sharing your email, you agree to our{" "}
                  <Link
                    href="/terms"
                    className="underline underline-offset-2 transition-colors hover:text-ink"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="underline underline-offset-2 transition-colors hover:text-ink"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>

          {/* Right Column: Rounded 16:9 Media / Video Showcase Card */}
          <div className="w-full">
            <div
              data-asset-slot="Hero artwork"
              data-asset-spec={hero.artwork.spec}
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
              className={`group relative aspect-video w-full overflow-hidden rounded-2xl bg-[#050608] shadow-[0_24px_54px_-14px_rgba(11,23,48,0.22)] ${
                hasVideo ? "cursor-pointer" : ""
              }`}
            >
              <Image
                src={finalSrc}
                alt={hero.artwork.alt}
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover transition-transform duration-500 ease-brand group-hover:scale-[1.015]"
              />

              {hasVideo ? (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
                  <span className="inline-flex items-center gap-2.5 rounded-pill bg-black/65 px-6 py-3 text-sm font-bold text-white backdrop-blur-md border border-white/20 shadow-lift transition-transform duration-200 ease-brand group-hover:scale-105">
                    <Play weight="fill" className="size-4 text-white" />
                    <span>Watch Intro</span>
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </Container>

      {hasVideo ? (
        <VideoModal
          isOpen={videoOpen}
          onClose={() => setVideoOpen(false)}
          title="Lokesh Rohilla — Introduction"
          videoSrc={videoUrl}
        />
      ) : null}
    </section>
  );
}
