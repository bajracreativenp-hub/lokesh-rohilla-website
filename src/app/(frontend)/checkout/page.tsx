import type { Metadata } from "next";

import { CheckoutView } from "@/components/commerce/checkout-view";
import { PageHero, PageSection } from "@/components/pages/shared";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Checkout",
  description: "Review your order and confirm delivery details.",
  path: "/checkout",
  noIndex: true,
});

export default function CheckoutPage() {
  return (
    <>
      <PageHero
        eyebrow="Shop"
        headline="Checkout."
        lede="Review your selected items and confirm your delivery details to complete your order."
      />
      <PageSection tone="canvas" bordered>
        <CheckoutView />
      </PageSection>
    </>
  );
}
