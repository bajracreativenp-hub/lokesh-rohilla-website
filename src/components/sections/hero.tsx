import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

import Link from "next/link";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { ImageSlot } from "@/components/ui/portrait-slot";
import { hero } from "@/lib/content";

export function Hero({
  artworkSrc,
  wordmark,
  lede,
}: {
  artworkSrc?: string;
  wordmark?: string;
  lede?: string;
} = {}) {
  const finalSrc = artworkSrc || hero.artwork.src || undefined;
  const trimmedWordmark = wordmark?.trim();
  const finalWordmark =
    !trimmedWordmark || trimmedWordmark.toLowerCase() === "lokesh"
      ? hero.wordmark
      : trimmedWordmark;
  const isMultiWord = finalWordmark.includes(" ");
  const finalLede = lede || hero.lede;

  return (
    <section
      className="relative isolate overflow-hidden"
      data-hero-art=""
      data-a11y-rest="solidify-scrim"
      aria-labelledby="hero-wordmark"
    >
      <div className="absolute inset-0 z-[var(--z-base)]">
        <ImageSlot
          bleed
          elevated={false}
          label="Hero artwork"
          spec={hero.artwork.spec}
          direction={hero.artwork.direction}
          src={finalSrc}
          alt={hero.artwork.alt}
          preload
          className="h-full w-full"
        />
      </div>

      <div
        aria-hidden="true"
        className="hero-veil pointer-events-none absolute inset-0 z-[var(--z-raised)]"
      />

      <Container
        data-hero-text
        className="relative z-[var(--z-content)] flex min-h-[calc(100svh_-_var(--header-h))] flex-col justify-end pb-10 pt-20 md:pb-14"
      >
        <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col gap-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-canvas/85">
              {hero.eyebrow}
            </p>
            <h1
              id="hero-wordmark"
              className={
                isMultiWord
                  ? "max-w-[16ch] text-[clamp(2.05rem,1.2rem+3.1vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.015em] text-canvas text-balance"
                  : "text-display-hero font-bold leading-none tracking-[-0.035em] text-canvas"
              }
            >
              {finalWordmark}
              {!isMultiWord ? (
                <span aria-hidden="true" className="align-super text-[0.42em] leading-none">
                  {hero.mark}
                </span>
              ) : null}
            </h1>
          </div>

          <div className="flex flex-col gap-6">
            <p className="max-w-[44ch] text-base leading-relaxed text-canvas/85 md:text-lg">
              {finalLede}
            </p>

            <div className="flex items-center gap-3">
              <ButtonLink href={hero.primary.href} variant="light" size="lg">
                {hero.primary.label}
              </ButtonLink>

              <Link
                href={hero.secondary.href}
                aria-label={hero.secondary.ariaLabel}
                className="inline-flex size-14 shrink-0 items-center justify-center rounded-pill bg-ink text-canvas transition-[background-color,transform,box-shadow] duration-200 ease-brand hover:bg-accent active:translate-y-px"
              >
                <ArrowRight aria-hidden="true" className="size-5" weight="bold" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
