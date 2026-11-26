import type { Metadata } from "next";
import Link from "next/link";

import { AccountForms } from "@/components/pages/account-forms";
import { PageHero, PageSection } from "@/components/pages/shared";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "My Account",
  description: "Sign in or create a member profile for shop orders, event seats, and cohort access.",
  path: "/account",
  noIndex: true,
});

export default function AccountPage() {
  return (
    <>
      <PageHero
        eyebrow="Account"
        headline="My account."
        lede="Sign in to link your shop orders, manage cohort and masterclass registrations, or request password recovery."
      />

      <PageSection tone="canvas" bordered>
        <AccountForms />

        <div className="mt-10 max-w-2xl rounded-panel bg-surface p-7 md:p-9">
          <h2 className="text-display-4">What a member profile supports</h2>
          <ul className="mt-5 flex flex-col gap-3">
            {[
              "Linking physical book and digital workbook orders from the Shop to one email address.",
              "Managing seat reservations for live masterclasses and The Bookwishes Club cohorts.",
              "Requesting resent PDF download links or GST/VAT invoices for corporate purchases.",
              "Receiving new diagnostic essays and priority cohort dates when published.",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-accent" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-muted">
            No account is required to{" "}
            <Link
              href="/shop"
              className="font-bold text-accent underline underline-offset-4"
            >
              order from the Shop
            </Link>
            ,{" "}
            <Link
              href="/contact#join-newsletter"
              className="font-bold text-accent underline underline-offset-4"
            >
              subscribe to the newsletter
            </Link>
            , or{" "}
            <Link
              href="/events#event-registration"
              className="font-bold text-accent underline underline-offset-4"
            >
              register for an event
            </Link>
            .
          </p>
        </div>
      </PageSection>
    </>
  );
}
