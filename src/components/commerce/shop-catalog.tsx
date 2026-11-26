"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, ShoppingBag } from "@phosphor-icons/react/dist/ssr";

import { formatMoney, useCart } from "@/components/commerce/cart-context";

export type ShopItem = {
  slug: string;
  title: string;
  format: string;
  description: string;
  /** Price in minor units (e.g. 200000 for ₹2,000.00) */
  unitPrice: number;
  currency: string;
  image: string;
  alt: string;
  featured?: boolean;
  externalBuyUrl?: string | null;
};

export function ShopCatalog({
  items,
  columns = 3,
}: {
  items: ShopItem[];
  columns?: 2 | 3;
}) {
  const { add, lines } = useCart();
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const handleAdd = (item: ShopItem) => {
    add({
      slug: item.slug,
      name: item.title,
      unitPrice: item.unitPrice,
      currency: item.currency,
    });
    setJustAdded(item.slug);
    setTimeout(() => {
      setJustAdded((current) => (current === item.slug ? null : current));
    }, 2200);
  };

  return (
    <div
      className={`grid gap-6 sm:grid-cols-2 ${
        columns === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
      }`}
    >
      {items.map((item) => {
        const inCartQty = lines.find((l) => l.slug === item.slug)?.quantity ?? 0;
        const addedNow = justAdded === item.slug;

        return (
          <article
            key={item.slug}
            className="group flex h-full flex-col overflow-hidden rounded-panel border border-hairline bg-surface transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-hairline-strong hover:shadow-card"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-sunk">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 ease-brand group-hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 rounded-pill bg-canvas/92 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink backdrop-blur-sm">
                {item.format}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-5 p-6">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-display-4 font-bold leading-snug text-ink">
                    {item.title}
                  </h3>
                  <span className="shrink-0 font-mono text-base font-extrabold text-accent">
                    {formatMoney(item.unitPrice, item.currency)}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-hairline pt-4">
                <button
                  type="button"
                  onClick={() => handleAdd(item)}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-pill bg-accent px-5 text-sm font-bold text-accent-ink transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:brightness-110 hover:shadow-card active:translate-y-0 active:scale-[0.98]"
                >
                  {addedNow ? (
                    <>
                      <Check aria-hidden="true" className="size-4" weight="bold" />
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag aria-hidden="true" className="size-4" weight="bold" />
                      <span>
                        Add to Cart{inCartQty > 0 ? ` (${inCartQty})` : ""}
                      </span>
                    </>
                  )}
                </button>

                {inCartQty > 0 ? (
                  <Link
                    href="/cart"
                    prefetch={false}
                    className="inline-flex h-11 items-center justify-center rounded-pill border border-hairline-strong bg-canvas px-4 text-xs font-bold text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    View Cart
                  </Link>
                ) : item.externalBuyUrl ? (
                  <a
                    href={item.externalBuyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center rounded-pill border border-hairline-strong bg-canvas px-4 text-xs font-bold text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    Direct Link
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
