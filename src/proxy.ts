import { NextResponse, type NextRequest } from "next/server";

import { checkRateLimit, getClientIp, isIpBlocked, logSecurityEvent } from "@/lib/security";
import { LANDING_ONLY_MODE } from "@/lib/site";

const STATIC_EXT_RE = /\.[a-zA-Z0-9]+$/;
const BLOCKED_PROBE_RE =
  /(\/\.(env|git|hg|svn|htaccess|htpasswd)|\/wp-(admin|login|content|includes)|\/phpinfo|\/xmlrpc\.php|\.\.%2f|\.\.\\|\.\.\/)/i;

/**
 * Edge request guard + landing-only router:
 * 1. Blocks malicious path-traversal & credential scanner probes.
 * 2. Enforces configurable IP blocklists and optional admin IP allowlist.
 * 3. Rate-limits public lead/GraphQL POST abuse.
 * 4. Redirects `/` (and hidden public subpages while `LANDING_ONLY_MODE` is true)
 *    to `/businessdoctor` with a 307 temporary redirect preserving query params.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const ip = getClientIp(request);
  const isAdminPath = pathname.startsWith("/admin") || pathname.startsWith("/api/admin-otp");

  if (BLOCKED_PROBE_RE.test(pathname) || BLOCKED_PROBE_RE.test(search)) {
    logSecurityEvent("edge_blocked_probe", { ip, pathname: pathname.slice(0, 120) });
    return new NextResponse("Not Found", { status: 404 });
  }

  if (isIpBlocked(ip, isAdminPath)) {
    logSecurityEvent("edge_blocked_ip", { ip, isAdminPath, pathname: pathname.slice(0, 120) });
    return new NextResponse("Forbidden", { status: 403 });
  }

  // Rate-limit public POSTs to Payload's /api/leads and /api/graphql
  if (
    request.method === "POST" &&
    (pathname === "/api/leads" || pathname.startsWith("/api/graphql"))
  ) {
    const limit = checkRateLimit(`edge:${pathname}:${ip}`, {
      max: pathname === "/api/leads" ? 8 : 30,
      windowMs: 10 * 60 * 1000,
    });
    if (!limit.allowed) {
      logSecurityEvent("edge_rate_limited", { ip, pathname });
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } },
      );
    }
  }

  if (pathname === "/") {
    const target = request.nextUrl.clone();
    target.pathname = "/businessdoctor";
    return NextResponse.redirect(target, 307);
  }

  if (!LANDING_ONLY_MODE) return NextResponse.next();

  if (
    pathname === "/businessdoctor" ||
    pathname === "/businessdoctor/thank-you" ||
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

  const fallbackTarget = request.nextUrl.clone();
  fallbackTarget.pathname = "/businessdoctor";
  return NextResponse.redirect(fallbackTarget, 307);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
