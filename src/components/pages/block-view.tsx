import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

import { BlogSearch } from "@/components/pages/blog-search";
import { ContactForm } from "@/components/pages/contact-form";
import { BusinessHealthChecker } from "@/components/pages/health-checker";
import { LeadForm } from "@/components/pages/leads/generic-form";
import { PhotoBand } from "@/components/pages/photo-band";
import { Timeline } from "@/components/pages/timeline";
import { PendingNote } from "@/components/ui/layout";
import { ImageSlot } from "@/components/ui/portrait-slot";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { formPresets } from "@/lib/forms";
import type { Block } from "@/lib/page-content";

export function BlockView({ block, dark }: { block: Block; dark: boolean }) {
  switch (block.kind) {
    case "prose":
      return (
        <div className="flex flex-col gap-6">
          {block.title ? (
            <h2 className="text-display-3 max-w-[20ch] leading-[1.12] text-balance">
              {block.title}
            </h2>
          ) : null}
          <div className="measure flex flex-col gap-4">
            {block.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="text-base leading-relaxed text-ink-muted md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      );

    case "cards":
      return (
        <div className="flex flex-col gap-6">
          {block.title || block.lede ? (
            <div className="flex flex-col gap-3">
              {block.title ? (
                <h2 className="text-display-3 max-w-[20ch] leading-[1.12] text-balance">
                  {block.title}
                </h2>
              ) : null}
              {block.lede ? (
                <p className="measure text-base leading-relaxed text-ink-muted">{block.lede}</p>
              ) : null}
            </div>
          ) : null}
          <RevealGroup
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            stagger={0.05}
            distance={12}
          >
            {block.items.map((item) => {
              if (item.href) {
                const isExternal = item.href.startsWith("http");
                const ctaLabel = item.ctaLabel || (isExternal ? "Open channel" : "Explore details");

                if (isExternal) {
                  return (
                    <a
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col gap-3 rounded-card border border-transparent bg-surface p-6 transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-hairline hover:shadow-lift active:translate-y-0 active:scale-[0.99]"
                    >
                      {item.meta ? <p className="eyebrow">{item.meta}</p> : null}
                      <h3 className="text-display-4 leading-tight transition-colors duration-200 ease-brand group-hover:text-accent">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-muted">{item.body}</p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-bold text-accent">
                        {ctaLabel}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 shrink-0 transition-transform duration-200 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          weight="bold"
                        />
                      </span>
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    prefetch={false}
                    className="group flex h-full flex-col gap-3 rounded-card border border-transparent bg-surface p-6 transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-hairline hover:shadow-lift active:translate-y-0 active:scale-[0.99]"
                  >
                    {item.meta ? <p className="eyebrow">{item.meta}</p> : null}
                    <h3 className="text-display-4 leading-tight transition-colors duration-200 ease-brand group-hover:text-accent">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{item.body}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-bold text-accent">
                      {ctaLabel}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 shrink-0 transition-transform duration-200 ease-brand group-hover:translate-x-1"
                        weight="bold"
                      />
                    </span>
                  </Link>
                );
              }

              return (
                <article
                  key={item.title}
                  className="flex h-full flex-col gap-3 rounded-card border border-transparent bg-surface p-6 transition-all duration-300 ease-brand hover:-translate-y-0.5 hover:border-hairline hover:shadow-card"
                >
                  {item.meta ? <p className="eyebrow">{item.meta}</p> : null}
                  <h3 className="text-display-4 leading-tight">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{item.body}</p>
                </article>
              );
            })}
          </RevealGroup>
        </div>
      );

    case "steps":
      return (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            {block.title ? (
              <h2 className="text-display-3 max-w-[20ch] leading-[1.12] text-balance">
                {block.title}
              </h2>
            ) : null}
            {block.lede ? (
              <p className="measure text-base leading-relaxed text-ink-muted">{block.lede}</p>
            ) : null}
          </div>
          <RevealGroup
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            stagger={0.05}
            distance={12}
          >
            {block.items.map((item) => (
              <div
                key={item.verb}
                className="flex h-full flex-col gap-3 rounded-card border border-transparent bg-surface p-6 transition-all duration-300 ease-brand hover:-translate-y-0.5 hover:border-hairline hover:shadow-card"
              >
                <p className="text-display-4 leading-tight">{item.verb}</p>
                <p className="text-sm leading-relaxed text-ink-muted">{item.body}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      );

    case "timeline":
      return (
        <div className="flex flex-col gap-6">
          {block.title ? (
            <h2 className="text-display-3 max-w-[20ch] leading-[1.12] text-balance">
              {block.title}
            </h2>
          ) : null}
          {block.lede ? (
            <p className="measure text-base leading-relaxed text-ink-muted">{block.lede}</p>
          ) : null}
          <Timeline items={block.items} />
        </div>
      );

    case "list":
      return (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            {block.title ? (
              <h2 className="text-display-3 max-w-[20ch] leading-[1.12] text-balance">
                {block.title}
              </h2>
            ) : null}
            {block.lede ? (
              <p className="measure text-base leading-relaxed text-ink-muted">{block.lede}</p>
            ) : null}
          </div>
          <RevealGroup
            className="grid gap-x-8 gap-y-4 sm:grid-cols-2"
            stagger={0.04}
            distance={12}
          >
            {block.items.map((item, index) => (
              <p
                key={item.slice(0, 28)}
                className="hairline-t flex gap-4 pt-4 text-sm leading-relaxed text-ink-muted"
              >
                <span className="shrink-0 font-bold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item}</span>
              </p>
            ))}
          </RevealGroup>
        </div>
      );

    case "note":
      return (
        <div className="flex flex-col gap-4 rounded-panel bg-sunk p-7 md:p-9">
          <p className="eyebrow">{block.title}</p>
          <p className="measure text-base leading-relaxed text-ink md:text-lg">{block.text}</p>
        </div>
      );

    case "cta":
      return dark ? (
        <div className="flex flex-col items-start gap-6 rounded-panel bg-surface p-8 md:flex-row md:items-center md:justify-between md:gap-12 md:p-10">
          <div className="flex max-w-xl flex-col gap-3">
            <h2 className="text-display-3 max-w-[20ch] leading-[1.12] text-balance">
              {block.title}
            </h2>
            <p className="measure-tight text-base leading-relaxed text-ink-muted">{block.body}</p>
          </div>
          <Link
            href={block.href}
            prefetch={false}
            className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-pill bg-accent px-6 text-sm font-bold text-accent-ink transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:brightness-110 hover:shadow-card active:translate-y-0 active:scale-[0.98]"
          >
            {block.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 ease-brand group-hover:translate-x-1"
              weight="bold"
            />
          </Link>
        </div>
      ) : (
        <div className="on-ink flex flex-col items-start gap-6 rounded-panel p-8 md:flex-row md:items-center md:justify-between md:gap-12 md:p-10">
          <div className="flex max-w-xl flex-col gap-3">
            <h2 className="text-display-3 max-w-[20ch] leading-[1.12] text-balance">
              {block.title}
            </h2>
            <p className="measure-tight text-base leading-relaxed text-ink-muted">{block.body}</p>
          </div>
          <Link
            href={block.href}
            prefetch={false}
            className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-pill bg-accent px-6 text-sm font-bold text-accent-ink transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:brightness-110 hover:shadow-card active:translate-y-0 active:scale-[0.98]"
          >
            {block.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 ease-brand group-hover:translate-x-1"
              weight="bold"
            />
          </Link>
        </div>
      );

    case "frames":
      return (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            {block.title ? (
              <h2 className="text-display-3 max-w-[20ch] leading-[1.12] text-balance">
                {block.title}
              </h2>
            ) : null}
            {block.lede ? (
              <p className="measure text-base leading-relaxed text-ink-muted">{block.lede}</p>
            ) : null}
          </div>
          <RevealGroup
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            stagger={0.05}
            distance={12}
          >
            {block.items.map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  prefetch={false}
                  className="group flex h-full flex-col overflow-hidden rounded-card border border-hairline bg-surface transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-hairline-strong hover:shadow-card"
                >
                  <ImageSlot
                    label={item.label}
                    ratio={item.ratio}
                    spec={item.spec}
                    src={item.src}
                    alt={item.alt}
                  />
                  <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-bold text-ink transition-colors group-hover:text-accent">
                        {item.label}
                      </p>
                      {item.meta ? <p className="text-xs text-ink-muted">{item.meta}</p> : null}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent">
                      <span>Read essay</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        weight="bold"
                      />
                    </span>
                  </div>
                </Link>
              ) : (
                <figure
                  key={item.label}
                  className="group flex h-full flex-col overflow-hidden rounded-card border border-hairline bg-surface transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-hairline-strong hover:shadow-card"
                >
                  <ImageSlot
                    label={item.label}
                    ratio={item.ratio}
                    spec={item.spec}
                    src={item.src}
                    alt={item.alt}
                  />
                  <figcaption className="flex flex-col gap-1 p-5">
                    <p className="text-sm font-bold text-ink">{item.label}</p>
                    {item.meta ? <p className="text-xs text-ink-muted">{item.meta}</p> : null}
                  </figcaption>
                </figure>
              ),
            )}
          </RevealGroup>
        </div>
      );

    case "search":
      return (
        <div className="flex flex-col gap-6">
          <BlogSearch categories={block.categories} articles={block.articles} />
        </div>
      );

    case "quiz":
      return <BusinessHealthChecker />;

    case "photo":
      return (
        <div className="flex flex-col gap-6">
          {block.title ? (
            <h2 className="text-display-3 max-w-[20ch] leading-[1.12] text-balance">
              {block.title}
            </h2>
          ) : null}
          <PhotoBand photo={block.photo} title={block.photo.label} />
        </div>
      );

    case "form": {
      const preset = formPresets[block.form];

      if (block.form === "contact") {
        return (
          <div className="flex flex-col gap-6">
            <ContactForm />
            <PendingNote>{preset.pending}</PendingNote>
          </div>
        );
      }

      const resolvedFormType =
        block.form === "corporate" || block.form === "masterclass" || block.form === "event"
          ? "workshop_booking"
          : block.form === "newsletter"
            ? "contact_inquiry"
            : "consultation_request";

      return (
        <div className="flex flex-col gap-6">
          {block.title ? (
            <h2 className="text-display-3 max-w-[24ch] leading-[1.12] text-balance">
              {block.title}
            </h2>
          ) : null}
          <div className="rounded-panel bg-surface p-7 md:p-10">
            <LeadForm fields={block.fields || preset.fields} formType={resolvedFormType} />
          </div>
          <PendingNote>{preset.pending}</PendingNote>
        </div>
      );
    }
  }
}

export { Reveal };
