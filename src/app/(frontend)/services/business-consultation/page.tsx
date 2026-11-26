import type { Metadata } from "next";

import { ContentPage } from "@/components/pages/content-page";
import { pageByHref } from "@/lib/page-content";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Business Consultation",
  description:
    "Diagnosis before prescription. Operational audits, 90-day turnaround sprints, and executive advisory through Business Doctor.",
  path: "/services/business-consultation",
});

export default function Page() {
  const page = pageByHref("/services/business-consultation");

  if (!page) {
    throw new Error(
      "No page definition for /services/business-consultation. Add it to page-content.ts before routing to it.",
    );
  }

  return <ContentPage page={page} />;
}
