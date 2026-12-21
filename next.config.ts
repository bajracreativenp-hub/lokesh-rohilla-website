import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

import routeData from "./src/lib/routes.json";

const COMMON_SECURITY_HEADERS = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin-allow-popups",
  },
];

const FRONTEND_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.clarity.ms https://scripts.clarity.ms https://connect.facebook.net",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://fonts.bunny.net https://use.typekit.net https://api.fontshare.com",
  "font-src 'self' data: https://fonts.gstatic.com https://fonts.bunny.net https://use.typekit.net https://api.fontshare.com",
  "img-src 'self' data: blob: https://images.unsplash.com https://*.public.blob.vercel-storage.com https://*.clarity.ms https://c.bing.com https://www.facebook.com",
  "media-src 'self' blob: https://*.public.blob.vercel-storage.com",
  "frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com https://www.facebook.com https://web.facebook.com https://www.google.com https://maps.google.com",
  "connect-src 'self' https://*.public.blob.vercel-storage.com https://*.clarity.ms https://c.bing.com https://www.facebook.com https://connect.facebook.net",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://www.facebook.com",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: COMMON_SECURITY_HEADERS,
      },
      {
        source: "/((?!admin|api).*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: FRONTEND_CSP,
          },
        ],
      },
      {
        source: "/(logos|videos)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/:file([^/]+\\.(?:jpg|jpeg|png|webp|svg|ico))",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/",
        destination: "/businessdoctor",
        permanent: false,
      },
      ...routeData.legacyRedirects.map(({ from, to }: { from: string; to: string }) => ({
        source: from,
        destination: to,
        permanent: true,
      })),
      {
        source: "/business-doctor/:slug",
        destination: "/services/business-consultation",
        permanent: true,
      },
      {
        source: "/bookwishes-club/:slug",
        destination: "/services/self-development",
        permanent: true,
      },
      {
        source: "/leaders-and-teams/:slug",
        destination: "/services/leaders-teams",
        permanent: true,
      },
      { source: "/insights/:slug", destination: "/blog", permanent: true },
    ];
  },

  trailingSlash: false,

  experimental: {
    serverActions: {
      bodySizeLimit: "50mb",
    },
  },

  images: {
    minimumCacheTTL: 60 * 60 * 24 * 30,
    localPatterns: [
      {
        pathname: "/**",
      },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-**",
      },
      {
        protocol: "https",
        hostname: "**.public.blob.vercel-storage.com",
      },
    ],
  },
};

export default withPayload(nextConfig);
