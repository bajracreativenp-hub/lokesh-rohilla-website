import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarBlank,
  CheckCircle,
  MapPin,
  ShieldCheck,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";

import { SummitBookingForm } from "@/components/sites/summit-landing/booking-form";
import {
  WHATSAPP_CONTACT_URL,
  WHATSAPP_DAILY_UPDATES_GROUP_URL,
} from "@/components/sites/summit-landing/data";
import { SITE_ORIGIN } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book Your Seat — 3-Day Business Summit",
  description:
    "Reserve your seat for Lokesh Rohilla's 3-Day Business Summit in Kathmandu with Rs. 9,999. Includes a complimentary 45-minute demo session and 100% refund guarantee.",
  alternates: {
    canonical: `${SITE_ORIGIN}/businessdoctor/book`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_ORIGIN}/businessdoctor/book`,
    siteName: "Lokesh Rohilla",
    title: "Book Your Seat — 3-Day Business Summit | Lokesh Rohilla",
    description:
      "Reserve your seat for Lokesh Rohilla's 3-Day Business Summit in Kathmandu with Rs. 9,999.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Reserve Your Seat — 3-Day Business Summit with Lokesh Rohilla",
      },
    ],
  },
};

export default function BusinessDoctorBookingPage() {
  return (
    <div className="min-h-[calc(100dvh-72px)] bg-[#F7F9FC] text-[#1A1C1C]">
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height={1}
          width={1}
          style={{ display: "none" }}
          alt=""
          src="https://www.facebook.com/tr?id=1623016966249506&ev=Booking%20Page&noscript=1"
        />
      </noscript>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
        <Link
          href="/businessdoctor"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#434654] transition-colors hover:text-[#0052CC]"
        >
          <ArrowLeft weight="bold" className="size-4" aria-hidden="true" />
          <span>Back to 3-Day Business Summit</span>
        </Link>

        <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Booking Form */}
          <div className="lg:col-span-7">
            <SummitBookingForm />
          </div>

          {/* Summit Investment & Guarantee Summary */}
          <aside className="flex flex-col gap-5 rounded-xl border border-[#D0D7E2] bg-white p-6 shadow-sm lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#0052CC] uppercase">
                Investment Overview
              </p>
              <h2 className="mt-1 font-headline text-xl font-semibold text-[#1A1C1C]">
                3-Day Business Summit
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 border-y border-[#D0D7E2] py-4 text-sm text-[#434654]">
              <div className="flex items-start gap-2.5">
                <CalendarBlank weight="fill" className="mt-0.5 size-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[#1A1C1C]">Magh 15, 16 &amp; 17</strong>{" "}
                  &middot; 9:00 AM &ndash; 5:30 PM NST
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin weight="fill" className="mt-0.5 size-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[#1A1C1C]">Kathmandu Marriott Hotel</strong>
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 rounded-lg bg-[#F5F7FA] p-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-semibold tracking-wide text-[#434654] uppercase">
                  Seat Reservation
                </span>
                <span className="font-mono text-lg font-bold text-[#0052CC]">Rs. 9,999</span>
              </div>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="text-[#434654]">Early-Bird (First 25)</span>
                <span className="font-semibold text-[#1A1C1C]">Rs. 44,999 + VAT</span>
              </div>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="text-[#434654]">Regular Investment</span>
                <span className="font-medium text-[#5D6679] line-through">Rs. 59,999 + VAT</span>
              </div>
            </div>

            <ul className="flex flex-col gap-2.5 text-sm text-[#434654]">
              <li className="flex items-start gap-2.5">
                <CheckCircle weight="fill" className="mt-0.5 size-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                <span>
                  Complimentary 45-minute physical demo session on a scheduled Saturday after
                  reserving your seat.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck weight="fill" className="mt-0.5 size-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[#1A1C1C]">100% Full Refund Guarantee</strong>{" "}
                  if you choose not to continue after the demo &mdash; no questions asked.
                </span>
              </li>
            </ul>

            <div className="rounded-lg border border-[#16A34A]/30 bg-[#F0FDF4] p-4">
              <p className="text-xs font-semibold tracking-wide text-[#15803D] uppercase">
                Daily Summit Updates
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#1A1C1C]">
                Join our official WhatsApp group for daily updates, preparation notes, and session
                announcements.
              </p>
              <a
                href={WHATSAPP_DAILY_UPDATES_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]"
              >
                <WhatsappLogo weight="fill" className="size-4" aria-hidden="true" />
                <span>Join WhatsApp Group</span>
              </a>
            </div>

            <div className="border-t border-[#D0D7E2] pt-4">
              <p className="text-xs text-[#5D6679]">Need assistance before booking?</p>
              <a
                href={WHATSAPP_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D0D7E2] bg-white px-5 py-2.5 text-sm font-semibold text-[#1A1C1C] transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
              >
                <WhatsappLogo weight="fill" className="size-4 text-[#16A34A]" aria-hidden="true" />
                <span>WhatsApp +977 971-4639963</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
