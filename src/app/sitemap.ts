import type { MetadataRoute } from "next";

import { FULL_ESSAYS } from "@/lib/articles";
import { ROUTES } from "@/lib/ia";
import { LANDING_ONLY_MODE, SITE_ORIGIN } from "@/lib/site";

/** Routes that are utility/transactional and should never be indexed. */
const EXCLUDED = new Set(["/cart", "/checkout", "/account"]);

export default function sitemap(): MetadataRoute.Sitemap {
  if (LANDING_ONLY_MODE) {
    return [
      {
        url: `${SITE_ORIGIN}/businessdoctor`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 1.0,
      },
      {
        url: `${SITE_ORIGIN}/businessdoctor/book`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      },
    ];
  }
  const staticEntries: MetadataRoute.Sitemap = ROUTES.filter((route) => !EXCLUDED.has(route)).map(
    (route) => ({
      url: `${SITE_ORIGIN}${route}`,
      lastModified: new Date(),
      changeFrequency:
        route === "/"
          ? "weekly"
          : route.startsWith("/services") || route === "/about" || route === "/privacy" || route === "/terms"
            ? "monthly"
            : "weekly",
      priority:
        route === "/"
          ? 1.0
          : route.startsWith("/services")
            ? 0.9
            : route === "/privacy" || route === "/terms"
              ? 0.5
              : 0.7,
    }),
  );

  const essayEntries: MetadataRoute.Sitemap = FULL_ESSAYS.map((essay) => ({
    url: `${SITE_ORIGIN}/blog/${essay.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...essayEntries];
}
