import type { Metadata } from "next";

import { ContentPage } from "@/components/pages/content-page";
import { pageByHref } from "@/lib/page-content";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Leaders & Team Development",
  description:
    "Leadership mentoring, decision rights, communication training, and corporate workshops for organizations.",
  path: "/services/leaders-teams",
});

export default function Page() {
  const page = pageByHref("/services/leaders-teams");

  if (!page) {
    throw new Error(
      "No page definition for /services/leaders-teams. Add it to page-content.ts before routing to it.",
    );
  }

  return <ContentPage page={page} />;
}
