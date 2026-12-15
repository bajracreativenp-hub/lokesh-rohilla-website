"use client";

import Link from "next/link";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";

import { SignatureLogo } from "@/components/site/signature-logo";

const WHATSAPP_URL =
  "https://wa.me/9779714639963?text=Hi%20Lokesh%20Sir%2C%20I%27d%20like%20to%20inquire%20about%20the%203-Day%20Business%20Summit.";

/**
 * Minimal landing-page navigation header while multi-page routes
 * (About, Services, Events, Shop, etc.) are temporarily hidden.
 */
export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#0B1730]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8">
        <Link
          href="/"
          aria-label="Lokesh Rohilla home"
          className="inline-flex shrink-0 items-center text-[#0B1730] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
        >
          <SignatureLogo />
        </Link>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-whatsapp-contact=""
            aria-label="Contact Us on WhatsApp (+977 971-4639963)"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#0B1730]/15 bg-white px-3.5 text-xs font-semibold text-[#0B1730] transition-colors duration-150 hover:border-[#0B1730]/40 hover:bg-[#F6F8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] sm:px-4 sm:text-[13px]"
          >
            <WhatsappLogo weight="fill" className="size-4 text-[#15803D]" aria-hidden="true" />
            <span>Contact Us</span>
          </a>
          <button
            type="button"
            data-open-register=""
            onClick={() => window.dispatchEvent(new Event("summit:open-booking"))}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-[#0052CC] px-4 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#003D9B] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 sm:px-5 sm:text-[13px]"
          >
            Book Now
          </button>
        </div>
      </div>
    </header>
  );
}
