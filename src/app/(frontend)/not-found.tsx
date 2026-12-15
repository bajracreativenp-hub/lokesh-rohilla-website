import type { Metadata } from "next";

import { ButtonLink, TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section-y">
      <Container className="flex min-h-[60dvh] flex-col justify-center">
        <div className="flex max-w-2xl flex-col items-start gap-6">
          <p className="eyebrow">Error 404</p>
          <h1 className="text-display-2 max-w-[18ch] leading-display-2 text-balance">
            This page does not exist.
          </h1>
          <p className="measure text-base leading-relaxed text-ink-muted md:text-lg">
            The link may be out of date, or the page may have moved. Choose one of the main
            sections below to continue.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink href="/businessdoctor">Back to Home</ButtonLink>
            <TextLink href="/services/business-consultation">Explore Services</TextLink>
            <TextLink href="/shop">Browse the Shop</TextLink>
            <TextLink href="/contact">Contact Office</TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
