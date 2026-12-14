"use client";

import Link from "next/link";

import { SignatureLogo } from "@/components/site/signature-logo";

/**
 * Minimal landing-page navigation header while multi-page routes
 * (About, Services, Events, Shop, etc.) are temporarily hidden.
 */
export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#D0D7E2] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-6 sm:px-8">
        <Link
          href="/"
          aria-label="Lokesh Rohilla home"
          className="inline-flex shrink-0 items-center text-[#1A1C1C] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
        >
          <SignatureLogo />
        </Link>

        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <a
            href="#contact"
            className="hidden text-sm font-semibold text-[#434654] transition-colors duration-150 hover:text-[#0052CC] sm:inline-flex"
          >
            Contact Us
          </a>
          <button
            type="button"
            data-open-register=""
            onClick={() => window.dispatchEvent(new Event("summit:open-booking"))}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-[#0052CC] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#003D9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2"
          >
            Book Now
          </button>
        </div>
      </div>
    </header>
  );
}
