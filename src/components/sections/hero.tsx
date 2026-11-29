"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckCircle, Clock, ShareFat } from "@phosphor-icons/react/dist/ssr";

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
  watchUrl: string;
  isDirectVideo: boolean;
} {
  const trimmed = rawUrl?.trim();
  if (!trimmed) {
    return {
      embedUrl: `https://www.youtube.com/embed/${hero.defaultYoutubeId}?autoplay=1&rel=0`,
      watchUrl: `https://www.youtube.com/watch?v=${hero.defaultYoutubeId}`,
      isDirectVideo: false,
    };
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.includes("youtube.com")) {
      const v = parsed.searchParams.get("v");
      if (v) {
        return {
          embedUrl: `https://www.youtube.com/embed/${v}?autoplay=1&rel=0`,
          watchUrl: `https://www.youtube.com/watch?v=${v}`,
          isDirectVideo: false,
        };
      }
      if (parsed.pathname.startsWith("/embed/")) {
        const id = parsed.pathname.split("/embed/")[1]?.split("/")[0];
        return {
          embedUrl: `${trimmed}${trimmed.includes("?") ? "&" : "?"}autoplay=1`,
          watchUrl: id ? `https://www.youtube.com/watch?v=${id}` : trimmed,
          isDirectVideo: false,
        };
      }
    }
    if (parsed.hostname === "youtu.be") {
      const id = parsed.pathname.slice(1).split("/")[0];
      if (id) {
        return {
          embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
          watchUrl: `https://www.youtube.com/watch?v=${id}`,
          isDirectVideo: false,
        };
      }
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      if (id && /^\d+$/.test(id)) {
        return {
          embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1`,
          watchUrl: trimmed,
          isDirectVideo: false,
        };
      }
    }
  } catch {
    // Fall through to direct check
  }

  const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed);
  return {
    embedUrl: trimmed,
    watchUrl: trimmed,
    isDirectVideo,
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
  const [playing, setPlaying] = useState(false);

  const customPosterUploaded =
    artworkSrc &&
    artworkSrc !== "/hero-artwork.jpg" &&
    artworkSrc !== "/lokesh-cutout.webp"
      ? artworkSrc
      : null;

  const { embedUrl, watchUrl, isDirectVideo } = resolveVideoEmbed(videoUrl);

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
        <div className="grid w-full items-center gap-10 lg:grid-cols-[360px_1fr] lg:gap-11 xl:grid-cols-[385px_1fr] xl:gap-14">
          {/* Left Column: Compact Lead-Capture Column (~35% width on desktop) */}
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

          {/* Right Column: Prominent 16:9 Inline YouTube Video Player (~65% width) */}
          <div className="w-full">
            <div
              data-asset-slot="Hero artwork"
              data-asset-spec={hero.artwork.spec}
              className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#0F172A] shadow-[0_24px_56px_-14px_rgba(11,23,48,0.22)]"
            >
              {playing ? (
                isDirectVideo ? (
                  <video
                    src={embedUrl}
                    controls
                    autoPlay
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <iframe
                    src={embedUrl}
                    title={hero.defaultYoutubeTitle}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                )
              ) : (
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={`Play video: ${hero.defaultYoutubeTitle}`}
                  onClick={() => setPlaying(true)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPlaying(true);
                    }
                  }}
                  className="group absolute inset-0 cursor-pointer select-none overflow-hidden"
                >
                  {customPosterUploaded ? (
                    <Image
                      src={customPosterUploaded}
                      alt={hero.artwork.alt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 64vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-brand group-hover:scale-[1.015]"
                    />
                  ) : (
                    /* Custom Editorial YouTube Graphic Thumbnail */
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(135deg, #E6F1FF 0%, #CEE4FF 52%, #B6D5FF 100%)",
                      }}
                    >
                      {/* Polka-dot halftone pattern matching reference thumbnail */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-y-4 right-[8%] left-[36%] opacity-55"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle, rgba(59, 95, 204, 0.28) 3.5px, transparent 4px)",
                          backgroundSize: "22px 22px",
                        }}
                      />

                      {/* Decorative corner squiggle accent */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 140 90"
                        fill="none"
                        className="pointer-events-none absolute -top-2 -right-2 w-28 text-white/85 sm:w-36"
                      >
                        <path
                          d="M12 8C28 32 54 14 48 36C42 58 76 34 86 52C96 70 122 48 134 74"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>

                      {/* Left Cutout Monochrome Portrait of Lokesh */}
                      <div className="pointer-events-none absolute -bottom-1 -left-[2%] h-[88%] w-[76%] sm:h-[92%] sm:w-[78%]">
                        <Image
                          src="/lokesh-cutout.webp"
                          alt={hero.artwork.alt}
                          fill
                          priority
                          sizes="(min-width: 1024px) 45vw, 75vw"
                          className="object-contain object-left-bottom grayscale contrast-[1.08] transition-transform duration-500 ease-brand group-hover:scale-[1.02]"
                        />
                      </div>

                      {/* Right Bold Uppercase Thumbnail Headline */}
                      <div className="pointer-events-none absolute top-[24%] right-[4%] left-[47%] sm:top-[15%] sm:left-[46%]">
                        <p
                          style={{ fontFamily: "var(--font-sans)", fontWeight: 800 }}
                          className="text-[clamp(0.82rem,2.4vw,2.5rem)] leading-[0.96] tracking-[-0.025em] text-[#0F172A] uppercase"
                        >
                          <span className="block">7 HABITS &amp;</span>
                          <span className="block">SYSTEMS TO</span>
                          <span className="block">LEAD WITHOUT</span>
                          <span className="block">BURNOUT</span>
                        </p>
                      </div>

                      {/* Bottom-Right Brand Pill Badge (above Watch on YouTube, matching reference) */}
                      <div className="pointer-events-none absolute right-[5%] bottom-[19%] hidden flex-col items-start gap-1 sm:flex">
                        <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 shadow-xs">
                          <span className="grid size-5 place-items-center rounded-md bg-[#3B55E6] text-[10px] font-extrabold text-white">
                            LR
                          </span>
                          <span className="text-xs font-extrabold tracking-tight text-[#0F172A] md:text-sm">
                            Lokesh Rohilla
                          </span>
                        </div>
                        <p className="pl-1 text-[10px] leading-tight font-bold text-[#0F172A] md:text-[11px]">
                          Business Doctor &amp; Bookwishes
                          <span className="block font-normal text-[#334155]">
                            Systems, leadership &amp; speaking.
                          </span>
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Top YouTube Player Title Bar */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center gap-2.5 bg-gradient-to-b from-black/70 via-black/35 to-transparent px-3.5 pt-3 pb-7 sm:gap-3 sm:px-4 sm:pt-3.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#3B55E6] text-[11px] font-extrabold text-white ring-1 ring-white/30 sm:size-9">
                      LR
                    </span>
                    <div className="min-w-0 flex-1 text-left">
                      <p className="truncate text-xs font-semibold text-white drop-shadow-xs sm:text-[0.9rem]">
                        {hero.defaultYoutubeTitle}
                      </p>
                      <p className="truncate text-[10px] text-white/80 sm:text-[11px]">
                        {hero.defaultYoutubeChannel}
                      </p>
                    </div>
                  </div>

                  {/* Center Official Red YouTube Play Button */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <svg
                      viewBox="0 0 68 48"
                      className="h-11 w-16 drop-shadow-[0_8px_20px_rgba(0,0,0,0.28)] transition-transform duration-200 ease-brand group-hover:scale-110 sm:h-12 sm:w-[68px]"
                      aria-hidden="true"
                    >
                      <path
                        d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
                        fill="#FF0000"
                      />
                      <path d="M45 24 27 14v20" fill="#FFFFFF" />
                    </svg>
                  </div>

                  {/* Bottom-Left Share & Watch Later Controls */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-3.5 hidden items-center gap-2 sm:flex"
                  >
                    <span className="grid size-8 place-items-center rounded-full bg-black/60 text-white/95 backdrop-blur-xs">
                      <ShareFat weight="bold" className="size-4" />
                    </span>
                    <span className="grid size-8 place-items-center rounded-full bg-black/60 text-white/95 backdrop-blur-xs">
                      <Clock weight="bold" className="size-4" />
                    </span>
                  </div>

                  {/* Bottom-Right "Watch on YouTube" Pill */}
                  <a
                    href={watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-xs transition-colors hover:bg-black/75 sm:right-4 sm:bottom-3.5 sm:px-4 sm:py-2 sm:text-xs"
                  >
                    <span>Watch on</span>
                    <span className="inline-flex items-center gap-1 font-bold tracking-tight">
                      <svg
                        viewBox="0 0 24 17"
                        className="h-3.5 w-4 shrink-0"
                        aria-hidden="true"
                      >
                        <path
                          d="M23.5 2.7a3 3 0 0 0-2.1-2.1C19.5 0 12 0 12 0S4.5 0 2.6.6A3 3 0 0 0 .5 2.7C0 4.6 0 8.5 0 8.5s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8z"
                          fill="#FFFFFF"
                        />
                        <path d="M9.6 12.1V4.9l6.3 3.6-6.3 3.6z" fill="#0F172A" />
                      </svg>
                      <span>YouTube</span>
                    </span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
