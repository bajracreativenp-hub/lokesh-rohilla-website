import type { Metadata } from "next";

import { ContentPage } from "@/components/pages/content-page";
import { pageByHref } from "@/lib/page-content";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "About Lokesh Rohilla",
  description:
    "Eighteen years across international hospitality, enterprise consulting, and founding The Bookwishes Club.",
  path: "/about",
});

export default function Page() {
  const page = pageByHref("/about");

  if (!page) {
    throw new Error(
      "No page definition for /about. Add it to page-content.ts before routing to it.",
    );
  }

  return <ContentPage page={page} />;
}
