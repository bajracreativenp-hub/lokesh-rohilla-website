"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    __lrMetaLastPath?: string;
  }
}

/**
 * Fires per-page Meta Pixel custom events on Next.js client-side route transitions.
 * Initial SSR load is fired synchronously by the inline <head> script, which sets
 * `window.__lrMetaLastPath` to prevent duplicate events on first hydration.
 */
export function MetaPixelTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    if (window.__lrMetaLastPath === pathname) return;
    window.__lrMetaLastPath = pathname;
    const eventName = pathname.startsWith("/businessdoctor/thank-you")
      ? "Booking Page"
      : "Landing Page";
    window.fbq?.("trackCustom", eventName);
  }, [pathname]);

  return null;
}
