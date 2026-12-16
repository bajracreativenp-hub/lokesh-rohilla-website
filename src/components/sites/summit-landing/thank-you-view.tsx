"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarBlank,
  MapPin,
  ShieldCheck,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion } from "motion/react";

import {
  WHATSAPP_CONTACT_URL,
  WHATSAPP_DAILY_UPDATES_GROUP_URL,
} from "@/components/sites/summit-landing/data";

type BookingSummary = {
  name?: string;
  email?: string;
  seatPass?: string;
  emailSent?: boolean;
};

export function SummitThankYouView() {
  const reduceMotion = useReducedMotion();
  const [booking, setBooking] = useState<BookingSummary | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("lr_last_booking");
      if (!raw) return;
      const parsed = JSON.parse(raw) as BookingSummary;
      if (parsed && typeof parsed === "object") {
        setBooking(parsed);
      }
    } catch {
      /* ignore malformed storage */
    }
  }, []);

  return (
    <div className="summit-landing min-h-[calc(100dvh-72px)] bg-[#F7F9FC] text-[#1A1C1C]">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-8 sm:py-16">
        <div className="overflow-hidden rounded-2xl border border-[#D0D7E2] bg-white shadow-sm">
          {/* Confirmation Header */}
          <div className="flex flex-col items-center border-b border-[#D0D7E2] bg-[#F5F7FA] px-6 py-9 text-center sm:px-10">
            <div className="relative flex h-20 w-20 items-center justify-center">
              {!reduceMotion ? (
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.72, opacity: 0.6 }}
                  animate={{ scale: 1.4, opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#0052CC]/40"
                />
              ) : null}
              <motion.span
                initial={reduceMotion ? false : { scale: 0.55, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#DAE2FF] text-[#0052CC] shadow-xs"
              >
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  className="h-10 w-10"
                  aria-hidden="true"
                >
                  <motion.circle
                    cx="20"
                    cy="20"
                    r="17"
                    fill="#0052CC"
                    initial={reduceMotion ? false : { scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <motion.path
                    d="M12.5 20.5L17.8 25.6L28 14.8"
                    stroke="#FFFFFF"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      pathLength: { duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] },
                      opacity: { duration: 0.1, delay: 0.2 },
                    }}
                  />
                </svg>
              </motion.span>
            </div>
            <p className="mt-4 text-xs font-semibold tracking-wider text-[#0052CC] uppercase">
              3-Day Business Summit &bull; Magh 15, 16 &amp; 17
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.5px] text-[#1A1C1C] sm:text-4xl">
              {booking?.name ? `Thank You, ${booking.name}!` : "Thank You for Registering!"}
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#434654] sm:text-base">
              {booking?.email
                ? booking.emailSent
                  ? `Your ${booking.seatPass || "Summit"} seat request is confirmed and a confirmation email has been sent to ${booking.email}.`
                  : `Your ${booking.seatPass || "Summit"} seat request has been logged. Our team will follow up at ${booking.email} and on WhatsApp.`
                : "Your seat registration for Lokesh Rohilla's 3-Day Business Summit has been received. Our team will reach out shortly via email and WhatsApp."}
            </p>
          </div>

          {/* Primary Next Step: WhatsApp Daily Updates Group */}
          <div className="flex flex-col gap-6 p-6 sm:p-10">
            <div className="rounded-xl border-2 border-[#16A34A]/35 bg-[#F0FDF4] p-6 text-center sm:p-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/15 px-3 py-1 text-xs font-semibold tracking-wide text-[#15803D] uppercase">
                <WhatsappLogo weight="fill" className="size-4" aria-hidden="true" />
                <span>Important Next Step</span>
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.35px] text-[#1A1C1C]">
                Join Our WhatsApp Group for Daily Updates
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#434654] sm:text-[15px]">
                Get daily summit updates, Saturday 45-minute demo session dates, preparation
                materials, and venue announcements directly from Lokesh Rohilla&rsquo;s team.
              </p>
              <a
                href={WHATSAPP_DAILY_UPDATES_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-whatsapp-group-cta=""
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 sm:text-base"
              >
                <WhatsappLogo weight="fill" className="size-5" aria-hidden="true" />
                <span>Join WhatsApp Group Now</span>
              </a>
            </div>

            {/* Event & Guarantee Recap */}
            <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#D0D7E2] bg-[#F5F7FA] p-5 text-sm text-[#434654] sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <CalendarBlank weight="fill" className="mt-0.5 size-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1A1C1C]">Magh 15, 16 &amp; 17</p>
                  <p className="text-xs text-[#5D6679]">9:00 AM &ndash; 5:30 PM NST</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin weight="fill" className="mt-0.5 size-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1A1C1C]">Kathmandu Marriott Hotel</p>
                  <p className="text-xs text-[#5D6679]">In-Person Executive Summit</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 sm:col-span-2">
                <ShieldCheck weight="fill" className="mt-0.5 size-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                <p className="text-xs leading-5 text-[#434654] sm:text-[13px]">
                  <strong className="font-semibold text-[#1A1C1C]">Rs. 9,999 Seat Reservation</strong>{" "}
                  (Early-bird Rs. 44,999 + VAT for first 25 participants; regular Rs. 59,999 + VAT)
                  with a complimentary 45-minute demo session and{" "}
                  <strong className="font-semibold text-[#1A1C1C]">100% full refund guarantee</strong>.
                </p>
              </div>
            </div>

            {/* Secondary Actions */}
            <div className="flex flex-col items-center justify-between gap-3 border-t border-[#D0D7E2] pt-5 sm:flex-row">
              <Link
                href="/businessdoctor"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#434654] transition-colors hover:text-[#0052CC]"
              >
                <ArrowLeft weight="bold" className="size-4" aria-hidden="true" />
                <span>Back to 3-Day Business Summit</span>
              </Link>
              <a
                href={WHATSAPP_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D0D7E2] bg-white px-5 py-2.5 text-xs font-semibold text-[#1A1C1C] transition-colors hover:border-[#0052CC] hover:text-[#0052CC] sm:text-sm"
              >
                <WhatsappLogo weight="fill" className="size-4 text-[#16A34A]" aria-hidden="true" />
                <span>Need Help? +977 971-4639963</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
