import type { Metadata } from "next";

import { ContentPage } from "@/components/pages/content-page";
import { pageByHref } from "@/lib/page-content";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Self-Development Programs",
  description:
    "A self-development center founded in 2021. Public speaking, executive articulation, and mindset cohorts at The Bookwishes Club.",
  path: "/services/self-development",
});

export default function Page() {
  const page = pageByHref("/services/self-development");

  if (!page) {
    throw new Error(
      "No page definition for /services/self-development. Add it to page-content.ts before routing to it.",
    );
  }

  return <ContentPage page={page} />;
}
