import type { Metadata } from "next";

import { ContentPage } from "@/components/pages/content-page";
import type { PageDef } from "@/lib/page-content";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Refund Policy",
  description:
    "Terms of service, intellectual property, engagement standards, and 7-day return and refund policy.",
  path: "/terms",
});

const termsPage: PageDef = {
  href: "/terms",
  eyebrow: "Legal",
  title: "Terms & refund policy.",
  summary: "Terms governing website use, publications, recorded programs, cohorts, and consulting engagements.",
  lede: "Clear, fair terms covering books, workbooks, recorded masterclasses, cohort enrollments, and consulting scopes. Last updated November 2026.",
  sections: [
    {
      id: "terms-of-use",
      label: "Terms of Use",
      title: "Intellectual property & site use.",
      lede: "All frameworks, diagnostic tools, essays, workbooks, and recorded materials are original works of Lokesh Rohilla.",
      blocks: [
        {
          kind: "prose",
          title: "Permitted use of materials",
          paragraphs: [
            "Purchased books, digital workbooks, role scorecards, and recorded masterclasses are licensed for personal use or internal use within the purchasing organization. Redistribution, resale, or public uploading of paid templates or recordings without written permission is prohibited.",
            "Diagnostic assessments and essays published on lokeshrohilla.com are educational and operational frameworks; formal business consulting advice is provided under a mutually signed scope of work after an operational diagnostic.",
          ],
        },
      ],
    },
    {
      id: "returns-refunds",
      label: "Refund & Return Policy",
      title: "7-day return and refund policy.",
      lede: "Every physical publication and recorded program carries a straightforward 7-day guarantee.",
      tone: "dark",
      blocks: [
        {
          kind: "cards",
          title: "Refund terms by offering",
          items: [
            {
              title: "Physical Books & Workbooks",
              meta: "7 Days from Delivery",
              body: "Unmarked physical books and workbooks may be returned within 7 days of delivery for a full refund. Items damaged in transit are replaced immediately at zero cost.",
            },
            {
              title: "Digital Workbooks & Recorded Programs",
              meta: "7 Days from Purchase",
              body: "If a recorded masterclass or digital toolkit does not meet the specifications described on the Shop page, email connect@lokeshrohilla.com within 7 days for a full refund.",
            },
            {
              title: "Live Cohorts & Workshops",
              meta: "Cohort Transfers & Cancellations",
              body: "Seat reservations at The Bookwishes Club may be refunded up to 48 hours before Session 1 or transferred once to the next scheduled batch at no fee.",
            },
          ],
        },
      ],
    },
    {
      id: "consulting-engagements",
      label: "Consulting & Support",
      title: "Consulting scopes & order support.",
      lede: "How corporate engagements and shop inquiries are handled.",
      blocks: [
        {
          kind: "prose",
          title: "Direct resolution",
          paragraphs: [
            "Enterprise consulting engagements under Business Doctor and corporate workshops under Leaders & Team Development are governed by individual written letters of engagement specifying deliverables, timelines, confidentiality, and fee schedules.",
            "For any order inquiry, invoice request, return authorization, or cohort transfer, write to connect@lokeshrohilla.com with your order email and our office will respond within two business days.",
          ],
        },
        {
          kind: "cta",
          title: "Need assistance with an order or registration?",
          body: "Contact our office directly for returns, replacements, or corporate invoicing.",
          label: "Contact Support",
          href: "/contact",
        },
      ],
    },
  ],
};

export default function TermsPage() {
  return <ContentPage page={termsPage} />;
}
