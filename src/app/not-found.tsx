import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";

import { CartProvider } from "@/components/commerce/cart-context";
import { Footer } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";

import "./globals.css";

const sans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const figure = JetBrains_Mono({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export default function RootNotFound() {
  const fontClasses = [sans.variable, serif.variable, figure.variable].join(" ");

  return (
    <html lang="en" suppressHydrationWarning className={fontClasses}>
      <body suppressHydrationWarning className="min-h-[100dvh] bg-canvas text-ink antialiased">
        <CartProvider>
          <Nav />
          <main id="main" className="scroll-mt-[72px]">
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
                    <ButtonLink href="/">Back to Home</ButtonLink>
                    <TextLink href="/services/business-consultation">Explore Services</TextLink>
                    <TextLink href="/shop">Browse the Shop</TextLink>
                    <TextLink href="/contact">Contact Office</TextLink>
                  </div>
                </div>
              </Container>
            </section>
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
