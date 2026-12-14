import { NextResponse, type NextRequest } from "next/server";

import { LANDING_ONLY_MODE } from "@/lib/site";

const STATIC_EXT_RE = /\.[a-zA-Z0-9]+$/;

/**
 * Temporarily redirects every public subpage to `/` while `LANDING_ONLY_MODE`
 * is enabled, preserving Payload CMS (`/admin`), API routes (`/api/*`), and
 * static assets. Uses 307 so browsers/crawlers do not permanently cache it.
 */
export function proxy(request: NextRequest) {
  if (!LANDING_ONLY_MODE) return NextResponse.next();

  const { pathname } = request.nextUrl;

  if (
    pathname === "/" ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/favicon.ico" ||
    STATIC_EXT_RE.test(pathname)
  ) {
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL("/", request.url), 307);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
