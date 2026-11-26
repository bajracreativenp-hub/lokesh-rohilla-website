import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";

import { LeadForm } from "@/components/pages/leads/generic-form";
import { Container, PendingNote } from "@/components/ui/layout";
import { FULL_ESSAYS, getEssayBySlug } from "@/lib/articles";
import { extractTextFromLexical, getLivePosts } from "@/lib/cms";
import { UNSPLASH } from "@/lib/content";
import { formPresets } from "@/lib/forms";
import { buildPageMetadata, SITE_ORIGIN } from "@/lib/site";

export const dynamicParams = true;

export function generateStaticParams() {
  return FULL_ESSAYS.map((essay) => ({ slug: essay.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const staticEssay = getEssayBySlug(slug);

  if (staticEssay) {
    return buildPageMetadata({
      title: staticEssay.title,
      description: staticEssay.standfirst,
      path: `/blog/${staticEssay.slug}`,
      type: "article",
    });
  }

  const livePosts = await getLivePosts();
  const liveMatch = livePosts.find((p) => p.slug === slug);
  if (liveMatch) {
    return buildPageMetadata({
      title: liveMatch.title,
      description: liveMatch.excerpt || "Essay by Lokesh Rohilla.",
      path: `/blog/${liveMatch.slug}`,
      type: "article",
    });
  }

  return buildPageMetadata({
    title: "Essay Not Found",
    description: "Requested article could not be found.",
    path: `/blog/${slug}`,
    noIndex: true,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let essay = getEssayBySlug(slug);

  if (!essay) {
    const livePosts = await getLivePosts();
    const liveMatch = livePosts.find((p) => p.slug === slug);
    if (!liveMatch) {
      notFound();
    }
    const bodyText = extractTextFromLexical(liveMatch.content) || liveMatch.excerpt || "";
    const paragraphs = bodyText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    essay = {
      slug: liveMatch.slug,
      title: liveMatch.title,
      category: liveMatch.category || "business-growth",
      categoryLabel: "Insights",
      standfirst: liveMatch.excerpt || paragraphs[0] || "",
      readTime: `${liveMatch.readingTime || 5} min read`,
      publishedDate: liveMatch.publishedAt
        ? new Date(liveMatch.publishedAt).toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })
        : "2026",
      image:
        (liveMatch.featuredImage &&
          typeof liveMatch.featuredImage === "object" &&
          liveMatch.featuredImage.url) ||
        `${UNSPLASH}1501618669935-18b6ecb13d6d?auto=format&fit=crop&w=1600&q=80`,
      alt:
        (liveMatch.featuredImage &&
          typeof liveMatch.featuredImage === "object" &&
          liveMatch.featuredImage.alt) ||
        liveMatch.title,
      sections: [
        {
          heading: "Field Notes",
          paragraphs: paragraphs.length > 0 ? paragraphs : [liveMatch.excerpt],
        },
      ],
      takeaways: [
        "Diagnose the root constraint before prescribing action.",
        "Build clarity into roles, handoffs, and weekly habits.",
      ],
      relatedService: {
        label: "Explore Business Consultation",
        href: "/services/business-consultation",
        summary: "Work directly with Lokesh Rohilla on operational diagnostics and systems.",
      },
    };
  }

  const shareUrl = encodeURIComponent(`${SITE_ORIGIN}/blog/${essay.slug}`);
  const shareTitle = encodeURIComponent(essay.title);
  const relatedEssays = FULL_ESSAYS.filter((e) => e.slug !== essay.slug).slice(0, 3);

  return (
    <>
      <article>
        {/* Header */}
        <section className="section-y">
          <Container className="max-w-[56rem]">
            <div className="flex flex-col gap-6">
              <Link
                href="/blog"
                prefetch={false}
                className="inline-flex items-center gap-2 self-start text-sm font-bold text-ink-muted transition-colors hover:text-accent"
              >
                <ArrowLeft aria-hidden="true" className="size-4" weight="bold" />
                <span>All Essays</span>
              </Link>

              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-accent">
                <span>{essay.categoryLabel}</span>
                <span aria-hidden="true" className="text-ink-faint">&bull;</span>
                <span className="text-ink-muted">{essay.readTime}</span>
                <span aria-hidden="true" className="text-ink-faint">&bull;</span>
                <span className="text-ink-muted">By Lokesh Rohilla ({essay.publishedDate})</span>
              </div>

              <h1 className="text-display-1 leading-display text-balance text-ink">
                {essay.title}
              </h1>

              <p className="text-lg leading-relaxed text-ink-muted md:text-xl">
                {essay.standfirst}
              </p>
            </div>

            <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-panel bg-sunk shadow-card">
              <Image
                src={essay.image}
                alt={essay.alt}
                fill
                priority
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover"
              />
            </div>
          </Container>
        </section>

        {/* Body */}
        <section className="hairline-t section-y">
          <Container className="max-w-[56rem]">
            <div className="flex flex-col gap-12">
              {essay.sections.map((sec) => (
                <div key={sec.heading} className="flex flex-col gap-4">
                  <h2 className="text-display-3 leading-[1.15] text-balance text-ink">
                    {sec.heading}
                  </h2>
                  <div className="flex flex-col gap-4">
                    {sec.paragraphs.map((p) => (
                      <p key={p.slice(0, 32)} className="text-base leading-relaxed text-ink/90 md:text-lg">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              {/* Key Takeaways */}
              <div className="rounded-panel border border-hairline bg-surface p-7 md:p-9">
                <h2 className="text-display-4 font-bold text-ink">Practical Takeaways</h2>
                <ul className="mt-5 flex flex-col gap-3.5">
                  {essay.takeaways.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted md:text-base">
                      <CheckCircle
                        aria-hidden="true"
                        weight="fill"
                        className="mt-1 size-4 shrink-0 text-accent"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Share bar + Related Service CTA */}
              <div className="flex flex-col gap-6 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Share Essay:
                  </span>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-pill border border-hairline-strong px-4 py-1.5 text-xs font-bold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-pill border border-hairline-strong px-4 py-1.5 text-xs font-bold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    X / Twitter
                  </a>
                  <a
                    href={`mailto:?subject=${shareTitle}&body=${shareUrl}`}
                    className="rounded-pill border border-hairline-strong px-4 py-1.5 text-xs font-bold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Email
                  </a>
                </div>
              </div>

              {/* Related Practice CTA */}
              <div className="on-ink flex flex-col items-start justify-between gap-6 rounded-panel p-8 md:flex-row md:items-center md:p-10">
                <div className="flex max-w-xl flex-col gap-2">
                  <p className="eyebrow">Put This Into Practice</p>
                  <h2 className="text-display-3 leading-[1.15] text-balance">
                    {essay.relatedService.label}
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-muted md:text-base">
                    {essay.relatedService.summary}
                  </p>
                </div>
                <Link
                  href={essay.relatedService.href}
                  className="inline-flex h-12 shrink-0 items-center gap-2 rounded-pill bg-accent px-6 text-sm font-bold text-accent-ink transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
                >
                  <span>{essay.relatedService.label}</span>
                  <ArrowRight aria-hidden="true" className="size-4" weight="bold" />
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </article>

      {/* Embedded Anti-Spam Newsletter Signup */}
      <section className="hairline-t bg-surface section-y">
        <Container className="max-w-[56rem]">
          <div className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-start">
            <div className="flex flex-col gap-3">
              <p className="eyebrow">Field Notes Newsletter</p>
              <h2 className="text-display-3 leading-[1.15] text-balance">
                One email when there is something worth sending.
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                Not a drip campaign. Receive new diagnostic essays and early notice when live
                speaking cohorts or masterclasses open. Your email address will never be shared or sold.
              </p>
            </div>
            <div className="flex flex-col gap-4 rounded-panel border border-hairline bg-canvas p-6 md:p-8">
              <LeadForm fields={formPresets.newsletter.fields} formType="contact_inquiry" />
              <PendingNote>{formPresets.newsletter.pending}</PendingNote>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Essays */}
      <section className="hairline-t section-y">
        <Container>
          <div className="flex flex-col gap-8">
            <h2 className="text-display-2 leading-display-2">More essays on the work.</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {relatedEssays.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  prefetch={false}
                  className="group flex h-full flex-col justify-between gap-4 rounded-card border border-hairline bg-surface p-6 transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-hairline-strong hover:shadow-card"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="eyebrow">{rel.categoryLabel}</span>
                      <span className="text-xs font-semibold text-ink-muted">{rel.readTime}</span>
                    </div>
                    <h3 className="text-display-4 font-bold leading-snug text-ink transition-colors group-hover:text-accent">
                      {rel.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{rel.standfirst}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-accent">
                    <span>Read essay</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      weight="bold"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
