"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { ArrowRight, MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion } from "motion/react";

import { FULL_ESSAYS } from "@/lib/articles";

export type Article = {
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  standfirst: string;
  readTime: string;
  body?: string;
  image?: string;
  alt?: string;
};

const DEFAULT_ARTICLES: Article[] = FULL_ESSAYS.map((e) => ({
  slug: e.slug,
  title: e.title,
  category: e.category,
  categoryLabel: e.categoryLabel,
  standfirst: e.standfirst,
  readTime: e.readTime,
  image: e.image,
  alt: e.alt,
}));

export function BlogSearch({
  categories,
  articles,
}: {
  categories: { slug: string; label: string; note: string }[];
  articles?: Article[];
}) {
  const instanceId = useId();
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const allArticles = useMemo(() => {
    if (!articles || articles.length === 0) return DEFAULT_ARTICLES;
    const dynamicSlugs = new Set(articles.map((a) => a.slug));
    const fallbacks = DEFAULT_ARTICLES.filter((a) => !dynamicSlugs.has(a.slug));
    return [...articles, ...fallbacks];
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allArticles.filter((article) => {
      const matchesCategory = activeCategory === null || article.category === activeCategory;
      const matchesQuery =
        q.length < 2 ||
        article.title.toLowerCase().includes(q) ||
        article.standfirst.toLowerCase().includes(q) ||
        article.categoryLabel.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [allArticles, query, activeCategory]);

  const searching = query.trim().length >= 2;

  return (
    <div className="flex flex-col gap-8">
      {/* Search */}
      <div className="flex flex-col gap-3">
        <label htmlFor="blog-search" className="eyebrow">
          Search {allArticles.length} essays
        </label>
        <div className="flex items-center gap-3 rounded-input border border-hairline-strong bg-surface px-4 py-3 transition-colors duration-200 ease-brand focus-within:border-accent">
          <MagnifyingGlass aria-hidden="true" className="size-5 shrink-0 text-ink-muted" weight="bold" />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search essays by topic, keyword, or framework"
            className="w-full bg-transparent py-1 text-base text-ink placeholder:text-ink-faint focus:outline-none"
          />
        </div>
        <p aria-live="polite" className="text-sm text-ink-muted">
          {searching || activeCategory !== null
            ? `Showing ${filtered.length} of ${allArticles.length} essays.`
            : `Showing all ${allArticles.length} published essays.`}
        </p>
      </div>

      {/* Categories */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            aria-pressed={activeCategory === null}
            className={`relative z-10 inline-flex items-center rounded-pill border px-4 py-2 text-sm font-semibold transition-all duration-200 ease-brand active:scale-[0.98] ${
              activeCategory === null
                ? "border-accent text-accent-ink"
                : "border-hairline-strong text-ink hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            }`}
          >
            {activeCategory === null ? (
              <motion.span
                layoutId={`${instanceId}-category-pill`}
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-pill bg-accent"
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 450, damping: 34 }
                }
              />
            ) : null}
            <span>All</span>
          </button>
          {categories.map((category) => {
            const isActive = activeCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => setActiveCategory(isActive ? null : category.slug)}
                aria-pressed={isActive}
                className={`relative z-10 inline-flex items-center rounded-pill border px-4 py-2 text-sm font-semibold transition-all duration-200 ease-brand active:scale-[0.98] ${
                  isActive
                    ? "border-accent text-accent-ink"
                    : "border-hairline-strong text-ink hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId={`${instanceId}-category-pill`}
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-pill bg-accent"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 450, damping: 34 }
                    }
                  />
                ) : null}
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeCategory ?? "all"}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduce ? { duration: 0 } : { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
          }
        >
          {filtered.length > 0 ? (
            <ul className="grid gap-5 md:grid-cols-2">
              {filtered.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/blog/${article.slug}`}
                    prefetch={false}
                    className="group flex h-full flex-col justify-between gap-5 rounded-card border border-hairline bg-surface p-6 transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-hairline-strong hover:shadow-card"
                  >
                    <div className="flex flex-col gap-3">
                      {article.image ? (
                        <div className="relative mb-1 aspect-[16/9] w-full overflow-hidden rounded-lg bg-sunk">
                          <Image
                            src={article.image}
                            alt={article.alt || article.title}
                            fill
                            sizes="(min-width: 768px) 50vw, 100vw"
                            className="object-cover transition-transform duration-500 ease-brand group-hover:scale-[1.03]"
                          />
                        </div>
                      ) : null}
                      <div className="flex items-center justify-between gap-2">
                        <p className="eyebrow">{article.categoryLabel}</p>
                        <span className="text-xs font-semibold text-ink-muted">{article.readTime}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-accent">
                        {article.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-muted">{article.standfirst}</p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-accent">
                      <span>Read full essay</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        weight="bold"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-panel bg-sunk p-6">
              <p className="text-sm leading-relaxed text-ink">
                Nothing matches that search term. Try a broader keyword or select &ldquo;All&rdquo; categories above.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
