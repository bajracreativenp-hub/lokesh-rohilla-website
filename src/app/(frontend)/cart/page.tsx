import type { Metadata } from "next";

import { CartView } from "@/components/commerce/cart-view";
import { PageHero, PageSection } from "@/components/pages/shared";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Cart",
  description: "Review the items in your cart before checkout.",
  path: "/cart",
  noIndex: true,
});

export default function CartPage() {
  return (
    <>
      <PageHero
        eyebrow="Shop"
        headline="Your cart."
        lede="Items you have selected. Adjust quantities here—your cart stays saved on this device."
      />
      <PageSection tone="canvas" bordered>
        <CartView />
      </PageSection>
    </>
  );
}
