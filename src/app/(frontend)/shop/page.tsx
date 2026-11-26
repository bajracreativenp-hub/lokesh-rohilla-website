import type { Metadata } from "next";
import Link from "next/link";

import { ShopCatalog, type ShopItem } from "@/components/commerce/shop-catalog";
import { BlockView } from "@/components/pages/block-view";
import { Container } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { getLiveProducts } from "@/lib/cms";
import { UNSPLASH } from "@/lib/content";
import { buildPageMetadata } from "@/lib/site";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = buildPageMetadata({
  title: "Shop — Books, Workbooks & Recorded Programs",
  description:
    "Practical field guides, 90-day operational workbooks, role scorecard templates, and recorded speaking programs by Lokesh Rohilla.",
  path: "/shop",
});

const CORE_CATALOG: ShopItem[] = [
  {
    slug: "diagnosis-before-prescription-book",
    title: "Diagnosis Before Prescription",
    format: "Book • Hardcover & PDF",
    description:
      "A practical field guide for founders on identifying structural bottlenecks across strategy, operations, sales handoffs, and culture before spending on fixes.",
    unitPrice: 149900,
    currency: "INR",
    image: `${UNSPLASH}1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1400&q=80`,
    alt: "Diagnosis Before Prescription hardcover book and field notes on a desk",
  },
  {
    slug: "90-day-operations-systems-workbook",
    title: "The 90-Day Operations & Systems Workbook",
    format: "Workbook • SOPs & Scorecards",
    description:
      "Step-by-step print and digital worksheets used in Business Doctor engagements to map core workflows and eliminate single-person dependency.",
    unitPrice: 199900,
    currency: "INR",
    image: `${UNSPLASH}1618365908648-e71bd5716cba?auto=format&fit=crop&w=1400&q=80`,
    alt: "Open operational workbook with structured notes and pen",
  },
  {
    slug: "speak-without-notes-masterclass",
    title: "Speak Without Notes (Recorded Masterclass)",
    format: "6-Module Video Program",
    description:
      "The core curriculum from The Bookwishes Club for structuring thoughts on the spot, handling tough Q&A, and commanding high-stakes rooms.",
    unitPrice: 299900,
    currency: "INR",
    image: `${UNSPLASH}1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1400&q=80`,
    alt: "Laptop and practice workbook set up for the recorded speaking masterclass",
  },
  {
    slug: "decision-rights-accountability-playbook",
    title: "Decision Rights & Accountability Playbook",
    format: "Executive Template Pack",
    description:
      "Editable role scorecards, escalation matrices, and weekly review agendas ready to deploy across leadership and department heads.",
    unitPrice: 99900,
    currency: "INR",
    image: `${UNSPLASH}1506784881475-0e408bbca849?auto=format&fit=crop&w=1400&q=80`,
    alt: "Printed executive scorecard and accountability planner templates",
  },
];

const FEATURED_BUNDLES: ShopItem[] = [
  {
    slug: "founders-operational-diagnostic-kit",
    title: "Founder's Operational Diagnostic Kit",
    format: "Business Doctor Bundle",
    description:
      "Combines Diagnosis Before Prescription, The 90-Day Operations Workbook, and the Decision Rights & Role Scorecard Template Pack for leadership teams.",
    unitPrice: 349900,
    currency: "INR",
    featured: true,
    image: `${UNSPLASH}1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80`,
    alt: "Founder's Operational Diagnostic Kit bundle materials on a conference table",
  },
  {
    slug: "articulate-leader-bundle",
    title: "The Articulate Leader Bundle",
    format: "The Bookwishes Club Bundle",
    description:
      "Includes the Speak Without Notes 6-Module Recorded Masterclass plus the 30-Day Impromptu Speaking & Executive Presence Practice Manual.",
    unitPrice: 329900,
    currency: "INR",
    featured: true,
    image: `${UNSPLASH}1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1400&q=80`,
    alt: "The Articulate Leader speaking manual and recorded program toolkit",
  },
];

const SHOP_NAV = [
  { id: "all-products", label: "All Products" },
  { id: "featured", label: "Featured Bundles" },
  { id: "categories", label: "Categories" },
  { id: "product-details", label: "What's Included" },
  { id: "add-to-cart", label: "Cart & Ordering" },
  { id: "track-order", label: "Delivery & Tracking" },
  { id: "returns", label: "7-Day Refund Policy" },
  { id: "faqs", label: "Shop FAQs" },
];

export default async function ShopPage() {
  const liveProducts = await getLiveProducts();

  const mappedLiveItems: ShopItem[] = liveProducts.map((p, idx) => {
    const fallbackImages = [
      `${UNSPLASH}1589829085413-56de8ae18c73?auto=format&fit=crop&w=1400&q=80`,
      `${UNSPLASH}1532012197267-da84d127e765?auto=format&fit=crop&w=1400&q=80`,
    ];
    const typeLabel =
      p.type === "book"
        ? "Book • Print & Digital"
        : p.type === "course"
          ? "Online Program"
          : p.type === "workshop"
            ? "Workshop Pass"
            : "Consultation Package";

    return {
      slug: p.slug || `product-${p.id}`,
      title: p.title,
      format: typeLabel,
      description:
        p.description?.trim() ||
        "Practical publication on personal discipline, structured focus, and grounded execution by Lokesh Rohilla.",
      unitPrice: Math.round((Number(p.price) || 1000) * 100),
      currency: p.currency || "INR",
      image: p.image?.url || fallbackImages[idx % fallbackImages.length],
      alt: p.image?.alt || `${p.title} by Lokesh Rohilla — book cover`,
      featured: Boolean(p.featured),
      externalBuyUrl: p.externalBuyUrl,
    };
  });

  const existingSlugs = new Set(mappedLiveItems.map((i) => i.slug));
  const catalogItems = [
    ...mappedLiveItems,
    ...CORE_CATALOG.filter((c) => !existingSlugs.has(c.slug)),
  ];

  const featuredItems = [
    ...mappedLiveItems.filter((i) => i.featured),
    ...FEATURED_BUNDLES,
  ];

  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <Container className="pb-12 pt-14 md:pb-16 md:pt-20 lg:pb-20 lg:pt-24">
          <div className="flex max-w-[54rem] flex-col gap-5">
            <Reveal trigger="mount" distance={12}>
              <p className="eyebrow">Shop</p>
            </Reveal>
            <Reveal trigger="mount" delay={0.05} distance={14}>
              <h1 className="text-display-1 max-w-[18ch] leading-display text-balance">
                Books, workbooks, and recorded programs.
              </h1>
            </Reveal>
            <Reveal trigger="mount" delay={0.1} distance={14}>
              <p className="measure text-base leading-relaxed text-ink-muted md:text-lg">
                Practical field guides, operational playbooks, and recorded masterclasses built from
                eighteen years of consulting and cohort training. Add items directly to your cart and
                check out with instant digital delivery or tracked courier shipping.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Sticky section rail */}
      <section className="hairline-t sticky top-[72px] z-[var(--z-sticky)] bg-canvas/90 backdrop-blur-md">
        <Container className="py-4">
          <nav aria-label="Sections of Shop">
            <ul className="flex flex-wrap items-center gap-x-1 gap-y-2">
              {SHOP_NAV.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex items-center rounded-input px-3 py-2 text-sm font-semibold text-ink-muted transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:bg-sunk hover:text-accent active:translate-y-0 active:scale-[0.98]"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* 1. All Products */}
      <section id="all-products" className="scroll-mt-[136px] section-y">
        <Container>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex max-w-[54rem] flex-col gap-3">
                <h2 className="text-display-2 max-w-[20ch] leading-display-2 text-balance">
                  The full catalog.
                </h2>
                <p className="measure text-base leading-relaxed text-ink-muted md:text-lg">
                  Every edition includes a 7-day satisfaction guarantee. Prices shown in INR (₹);
                  international digital orders are supported at checkout.
                </p>
              </div>
              <Link
                href="/cart"
                prefetch={false}
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-pill border border-hairline-strong px-5 text-sm font-bold text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                Open Cart &rarr;
              </Link>
            </div>

            <ShopCatalog items={catalogItems} columns={3} />
          </div>
        </Container>
      </section>

      {/* 2. Featured Bundles */}
      <section id="featured" className="scroll-mt-[136px] hairline-t bg-surface section-y">
        <Container>
          <div className="flex flex-col gap-10">
            <div className="flex max-w-[54rem] flex-col gap-3">
              <h2 className="text-display-2 max-w-[20ch] leading-display-2 text-balance">
                Featured bundles.
              </h2>
              <p className="measure text-base leading-relaxed text-ink-muted md:text-lg">
                Complete toolkits pairing books, worksheets, and templates at a bundled savings.
              </p>
            </div>

            <ShopCatalog items={featuredItems} columns={2} />
          </div>
        </Container>
      </section>

      {/* 3. Categories */}
      <section id="categories" className="scroll-mt-[136px] hairline-t section-y">
        <Container>
          <div className="flex flex-col gap-8">
            <h2 className="text-display-2 max-w-[20ch] leading-display-2 text-balance">
              Browse by format.
            </h2>
            <BlockView
              dark={false}
              block={{
                kind: "list",
                title: "Resource formats",
                items: [
                  "Books — Long-form operational and leadership field guides by Lokesh Rohilla, shipped in print and delivered immediately as PDF.",
                  "Workbooks — Structured print and digital manuals designed to be completed during team diagnostics or weekly personal reviews.",
                  "Recorded Programs — Self-paced HD video masterclasses from The Bookwishes Club with downloadable speaking drills.",
                  "Templates — Editable role scorecards, SOP checklists, escalation matrices, and weekly review agendas.",
                ],
              }}
            />
          </div>
        </Container>
      </section>

      {/* 4. Product Details */}
      <section id="product-details" className="scroll-mt-[136px] hairline-t bg-surface section-y">
        <Container>
          <div className="flex flex-col gap-8">
            <div className="flex max-w-[54rem] flex-col gap-3">
              <h2 className="text-display-2 max-w-[20ch] leading-display-2 text-balance">
                Built for immediate application.
              </h2>
              <p className="measure text-base leading-relaxed text-ink-muted md:text-lg">
                Clear specifications so you know exactly what arrives in your inbox or at your door.
              </p>
            </div>
            <BlockView
              dark={false}
              block={{
                kind: "cards",
                title: "What every edition includes",
                items: [
                  {
                    title: "Print + Digital Access",
                    meta: "Universal Formats",
                    body: "Physical editions ship with immediate PDF access so you can start reading while your parcel is in transit.",
                  },
                  {
                    title: "Editable Worksheets",
                    meta: "Ready for Teams",
                    body: "Workbooks and template packs include clean PDF, spreadsheet, and document templates ready for internal team use.",
                  },
                  {
                    title: "Lifetime Revisions",
                    meta: "Free Updates",
                    body: "Whenever a template pack or diagnostic workbook is updated, past buyers receive the revised edition at no cost.",
                  },
                ],
              }}
            />
          </div>
        </Container>
      </section>

      {/* 5. Cart & Checkout */}
      <section id="add-to-cart" className="scroll-mt-[136px] hairline-t band-dark section-y">
        <div id="checkout" className="sr-only" aria-hidden="true" />
        <Container>
          <div className="flex flex-col gap-8">
            <div className="flex max-w-[54rem] flex-col gap-3">
              <h2 className="text-display-2 max-w-[20ch] leading-display-2 text-balance">
                Your cart &amp; checkout.
              </h2>
              <p className="measure text-base leading-relaxed text-ink-muted md:text-lg">
                Add items above, adjust quantities for team orders, and complete your order in one step.
              </p>
            </div>
            <BlockView
              dark={true}
              block={{
                kind: "cards",
                title: "How ordering works",
                items: [
                  {
                    title: "Instant Cart Sync",
                    body: "Add books or bundles above, adjust quantities for team orders, and review your running subtotal anytime.",
                  },
                  {
                    title: "Flexible Payment Options",
                    body: "Pay via card/online transfer, QR/digital wallet, bank transfer, or cash on delivery for print shipments.",
                  },
                  {
                    title: "Concierge Fulfillment",
                    body: "Digital links and invoices are sent by email; physical books ship via tracked courier across Nepal and India.",
                  },
                ],
              }}
            />
            <BlockView
              dark={true}
              block={{
                kind: "cta",
                title: "Ready to review your cart?",
                body: "Adjust item quantities or proceed directly to delivery details and checkout.",
                label: "Proceed to Cart",
                href: "/cart",
              }}
            />
          </div>
        </Container>
      </section>

      {/* 6. Track Order */}
      <section id="track-order" className="scroll-mt-[136px] hairline-t section-y">
        <Container>
          <div className="flex flex-col gap-8">
            <h2 className="text-display-2 max-w-[20ch] leading-display-2 text-balance">
              Delivery &amp; order tracking.
            </h2>
            <BlockView
              dark={false}
              block={{
                kind: "cards",
                title: "Dispatch timelines",
                items: [
                  {
                    title: "Digital Editions & Templates",
                    meta: "Same-Day Access",
                    body: "Delivered directly to your email inbox upon order confirmation. Need a link resent? Email connect@lokeshrohilla.com.",
                  },
                  {
                    title: "Print Books & Workbooks",
                    meta: "3–5 Business Days",
                    body: "Dispatched within 24–48 hours with a courier tracking number sent to your email and phone.",
                  },
                  {
                    title: "Corporate & Bulk Orders",
                    meta: "10+ Copies",
                    body: "Ordering workbooks for an entire management team or cohort? Contact our office for bulk pricing and GST/VAT invoicing.",
                  },
                ],
              }}
            />
          </div>
        </Container>
      </section>

      {/* 7. Returns */}
      <section id="returns" className="scroll-mt-[136px] hairline-t bg-surface section-y">
        <Container>
          <div className="flex flex-col gap-8">
            <div className="flex max-w-[54rem] flex-col gap-3">
              <h2 className="text-display-2 max-w-[20ch] leading-display-2 text-balance">
                7-day return &amp; refund guarantee.
              </h2>
              <p className="measure text-base leading-relaxed text-ink-muted md:text-lg">
                Straightforward, fair terms on every physical book, workbook, and recorded program.
              </p>
            </div>
            <BlockView
              dark={false}
              block={{
                kind: "cards",
                title: "Guarantee terms",
                items: [
                  {
                    title: "Physical Books & Workbooks",
                    body: "Return any unmarked physical edition within 7 days of delivery for a full refund, or receive a free replacement if damaged in transit.",
                  },
                  {
                    title: "Recorded Masterclasses & Toolkits",
                    body: "If a recorded program or template pack does not match what was promised, email connect@lokeshrohilla.com within 7 days for a full refund.",
                  },
                  {
                    title: "Full Legal Terms",
                    body: "Read our complete Terms of Service and Refund Policy for full details on licensing and returns.",
                    href: "/terms",
                  },
                ],
              }}
            />
          </div>
        </Container>
      </section>

      {/* 8. Shop FAQs */}
      <section id="faqs" className="scroll-mt-[136px] hairline-t section-y">
        <Container>
          <div className="flex flex-col gap-8">
            <h2 className="text-display-2 max-w-[20ch] leading-display-2 text-balance">
              Shop FAQs.
            </h2>
            <BlockView
              dark={false}
              block={{
                kind: "cards",
                title: "Common questions before ordering",
                items: [
                  {
                    title: "Where do you ship physical books?",
                    body: "We ship across Nepal and India within 3–5 business days. Readers outside South Asia can order any digital edition or recorded program for immediate access.",
                  },
                  {
                    title: "Do I need an account to order?",
                    body: "No. Guest checkout works without creating a password. Your order summary and download links are sent straight to your email.",
                  },
                  {
                    title: "Can I preview which resource fits my stage?",
                    body: "Take the free 3-minute Growth Path Tool on the homepage to pinpoint your primary operational or communication bottleneck first.",
                  },
                ],
              }}
            />
          </div>
        </Container>
      </section>
    </>
  );
}
