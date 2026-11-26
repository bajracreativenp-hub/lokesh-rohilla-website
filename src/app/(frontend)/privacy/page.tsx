import type { Metadata } from "next";

import { ContentPage } from "@/components/pages/content-page";
import type { PageDef } from "@/lib/page-content";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Lokesh Rohilla, Business Doctor, and The Bookwishes Club collect, use, and protect personal information.",
  path: "/privacy",
});

const privacyPage: PageDef = {
  href: "/privacy",
  eyebrow: "Legal",
  title: "Privacy policy.",
  summary: "How personal data is collected, used, and safeguarded across lokeshrohilla.com.",
  lede: "Plain-English terms governing how we handle inquiries, cohort applications, newsletter subscriptions, and shop orders. Last updated November 2026.",
  sections: [
    {
      id: "data-collected",
      label: "Information Collected",
      title: "What we collect, and when.",
      lede: "We only collect personal details that you voluntarily provide to communicate with us or fulfill an order.",
      blocks: [
        {
          kind: "cards",
          title: "Categories of information",
          items: [
            {
              title: "Contact & Consultation Inquiries",
              meta: "Forms & Email",
              body: "Name, email address, phone number (if supplied), organization name, and the operational or personal context you share when submitting an inquiry.",
            },
            {
              title: "Shop Orders & Cart",
              meta: "Commerce & Delivery",
              body: "Shipping name, delivery address, email address, and order items. Shopping cart selections are stored locally in your browser (localStorage) until you submit an order.",
            },
            {
              title: "Diagnostic Self-Assessment",
              meta: "Growth Path Tool",
              body: "Answers selected in the interactive Growth Path Tool are scored locally in your browser unless you explicitly submit an inquiry alongside them.",
            },
          ],
        },
      ],
    },
    {
      id: "how-we-use-data",
      label: "How Data Is Used",
      title: "How your information is used.",
      lede: "Your email address and contact details are never sold, rented, or traded to third parties.",
      tone: "dark",
      blocks: [
        {
          kind: "list",
          title: "Permitted uses",
          items: [
            "Responding directly to consulting, corporate workshop, or public speaking cohort inquiries.",
            "Delivering purchased physical books, workbooks, digital template links, and invoices.",
            "Sending occasional essays or upcoming cohort dates only when you opt in to the newsletter.",
            "Delivering one-time verification codes (OTP) via transactional email (Resend) for authorized account access.",
          ],
        },
      ],
    },
    {
      id: "your-rights",
      label: "Retention & Rights",
      title: "Access, correction, and deletion.",
      lede: "You control the personal information held by our office.",
      blocks: [
        {
          kind: "prose",
          title: "Requesting changes or removal",
          paragraphs: [
            "You may request a copy of any inquiry or order record associated with your email address, ask us to update inaccurate details, or request permanent deletion of your data at any time.",
            "Every newsletter email includes an immediate unsubscribe mechanism, or you can write directly to connect@lokeshrohilla.com with 'Privacy Request' in the subject line and our office will process it within five business days.",
          ],
        },
        {
          kind: "cta",
          title: "Questions regarding privacy",
          body: "Reach Lokesh Rohilla's executive desk directly at connect@lokeshrohilla.com.",
          label: "Contact Office",
          href: "/contact",
        },
      ],
    },
  ],
};

export default function PrivacyPage() {
  return <ContentPage page={privacyPage} />;
}
