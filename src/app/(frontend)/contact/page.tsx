import type { Metadata } from "next";

import { ContentPage } from "@/components/pages/content-page";
import { pageByHref } from "@/lib/page-content";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Get in touch with Lokesh Rohilla's office, schedule a diagnostic consultation, or inquire about corporate workshops and cohorts.",
  path: "/contact",
});

export default function Page() {
  const page = pageByHref("/contact");

  if (!page) {
    throw new Error(
      "No page definition for /contact. Add it to page-content.ts before routing to it.",
    );
  }

  return <ContentPage page={page} />;
}
