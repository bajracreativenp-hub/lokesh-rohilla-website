"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckCircle, Play } from "@phosphor-icons/react/dist/ssr";

import { Container } from "@/components/ui/layout";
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

function resolveVideoEmbed(rawUrl?: string): {
  embedUrl: string;
  isDirectVideo: boolean;
} | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.includes("youtube.com")) {
      const v = parsed.searchParams.get("v");
      if (v) {
        return {
          embedUrl: `https://www.youtube.com/embed/${v}?autoplay=1&rel=0`,
          isDirectVideo: false,
        };
      }
      if (parsed.pathname.startsWith("/embed/")) {
        return {
          embedUrl: `${trimmed}${trimmed.includes("?") ? "&" : "?"}autoplay=1`,
          isDirectVideo: false,
        };
      }
    }
    if (parsed.hostname === "youtu.be") {
      const id = parsed.pathname.slice(1).split("/")[0];
      if (id) {
        return {
          embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
          isDirectVideo: false,
        };
      }
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      if (id && /^\d+$/.test(id)) {
        return {
          embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1`,
          isDirectVideo: false,
        };
      }
    }
  } catch {
    // Fall through to direct video check
  }

  return {
    embedUrl: trimmed,
    isDirectVideo: /\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed),
  };
}

export function Hero({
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
  const [playing, setPlaying] = useState(false);

  const resolvedVideo = resolveVideoEmbed(videoUrl);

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
      <Container className="flex min-h-[calc(100svh_-_var(--header-h))] items-center py-8 sm:py-12 lg:py-14">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[360px_1fr] lg:items-stretch lg:gap-11 xl:grid-cols-[385px_1fr] xl:gap-14">
          {/* Left Column: Lead-Capture Column */}
          <div className="mx-auto flex w-full max-w-[400px] flex-col lg:mx-0">
            <h1
              id="hero-wordmark"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 800 }}
              className="text-center text-[clamp(2.1rem,1.4rem+1.85vw,2.85rem)] leading-[1.08] tracking-[-0.03em] text-ink"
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

            <p className="mx-auto mt-3.5 max-w-[34ch] text-center text-[0.925rem] leading-relaxed text-[#2D3648]">
              {finalLede}
            </p>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 flex flex-col gap-2 rounded-xl border border-emerald-200 bg-white p-5 shadow-2xs"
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
              <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col">
                <label
                  htmlFor="hero-email"
                  className="mb-1.5 text-[0.825rem] font-bold text-ink"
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
                  className="h-11 w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3.5 text-base text-ink shadow-2xs transition-colors focus:border-[#3B55E6] focus:outline-none focus:ring-2 focus:ring-[#3B55E6]/20 sm:h-12"
                />

                {error ? (
                  <p
                    id="hero-email-error"
                    role="alert"
                    className="mt-1.5 text-xs font-semibold text-red-600"
                  >
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-3 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#3B55E6] px-6 text-sm font-bold text-white shadow-xs transition-all duration-200 ease-brand hover:bg-[#2F47CC] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 sm:h-12"
                >
                  {submitting ? "Signing Up..." : hero.primary.label}
                </button>

                <div className="mt-3.5 flex items-start gap-2.5">
                  <input
                    id="hero-updates-optin"
                    type="checkbox"
                    checked={keepUpdated}
                    onChange={(e) => setKeepUpdated(e.target.checked)}
                    className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-[#94A3B8] accent-[#3B55E6]"
                  />
                  <label
                    htmlFor="hero-updates-optin"
                    className="cursor-pointer select-none text-[0.84rem] leading-snug text-[#1E293B]"
                  >
                    {hero.optInLabel}
                  </label>
                </div>

                <p className="mt-3.5 text-[0.84rem] leading-relaxed text-[#1E293B]">
                  {hero.subnote}
                </p>

                <p className="mt-3 text-[0.72rem] leading-relaxed text-[#8C96AB]">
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

          {/* Right Column: Video Placeholder aligned flush from top of H1 to bottom of form on desktop */}
          <div className="flex w-full">
            <div
              data-asset-slot="Hero artwork"
              data-asset-spec={hero.artwork.spec}
              className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#050608] shadow-[0_24px_56px_-14px_rgba(11,23,48,0.22)] lg:aspect-auto lg:h-full lg:min-h-[460px]"
            >
              {resolvedVideo && playing ? (
                resolvedVideo.isDirectVideo ? (
                  <video
                    src={resolvedVideo.embedUrl}
                    controls
                    autoPlay
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <iframe
                    src={resolvedVideo.embedUrl}
                    title="Featured Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                )
              ) : resolvedVideo ? (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="Play featured video"
                  className="group absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center bg-[#050608]"
                >
                  <span className="grid size-16 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-transform duration-200 ease-brand group-hover:scale-110 group-hover:bg-white/20">
                    <Play weight="fill" className="ml-0.5 size-6" />
                  </span>
                </button>
              ) : (
                <div
                  aria-label="Video placeholder"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#050608]"
                >
                  <span className="grid size-14 place-items-center rounded-full border border-white/12 bg-white/[0.06] text-white/45">
                    <Play weight="fill" className="ml-0.5 size-5" />
                  </span>
                  <span className="text-xs font-semibold tracking-wider text-white/35 uppercase">
                    Video Coming Soon
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
