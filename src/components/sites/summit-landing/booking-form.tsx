"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle, Info, MapPin, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";

import {
  normalizeNepaliPhone,
  WHATSAPP_DAILY_UPDATES_GROUP_URL,
} from "@/components/sites/summit-landing/data";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function SummitBookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+977 ");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [seatPass, setSeatPass] = useState("Executive");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  const normalizedPhonePreview = normalizeNepaliPhone(phone);
  const allFieldsValid =
    name.trim().length >= 2 &&
    Boolean(normalizedPhonePreview) &&
    EMAIL_RE.test(email.trim()) &&
    company.trim().length >= 2 &&
    Boolean(seatPass.trim());

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const submittedName = name.trim();
    const submittedEmail = email.trim();
    const submittedCompany = company.trim();
    const submittedPass = seatPass.trim();
    const normalizedPhone = normalizeNepaliPhone(phone);

    if (submittedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!normalizedPhone) {
      setError("Please enter a valid Nepali phone number starting with +977 (e.g., +977 98XXXXXXXX).");
      return;
    }
    if (!EMAIL_RE.test(submittedEmail)) {
      setError("Please enter a valid work email address.");
      return;
    }
    if (submittedCompany.length < 2) {
      setError("Please enter your company name and role.");
      return;
    }
    if (!submittedPass) {
      setError("Please select a seat option.");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/summit-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: submittedName,
          email: submittedEmail,
          phone: normalizedPhone,
          company: submittedCompany,
          seatPass: submittedPass,
          website,
        }),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error || "Failed");
      }

      const data = (await res.json().catch(() => null)) as { emailSent?: boolean } | null;

      setSubmittedMsg(
        data?.emailSent
          ? `Thank you, ${submittedName}! Your ${submittedPass} booking is confirmed and a confirmation email has been sent to ${submittedEmail}.`
          : `Thank you, ${submittedName}! Your ${submittedPass} booking has been logged. Our team will follow up at ${submittedEmail} and on WhatsApp.`,
      );
      setName("");
      setPhone("+977 ");
      setEmail("");
      setCompany("");
      setSeatPass("Executive");
    } catch (err) {
      setError(
        err instanceof Error && err.message !== "Failed"
          ? err.message
          : "Could not submit right now. Please email connect@lokeshrohilla.com.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      id="summit-booking-form"
      className="overflow-hidden rounded-xl border border-[#D0D7E2] bg-white shadow-sm"
    >
      <div className="border-b border-[#D0D7E2] bg-[#F5F7FA] px-6 py-5">
        <span className="text-xs font-semibold tracking-wider text-[#0052CC] uppercase">
          3-Day Business Summit &bull; Magh 15, 16 &amp; 17
        </span>
        <h1 className="mt-1 font-headline text-2xl font-semibold tracking-[-0.25px] text-[#1A1C1C] sm:text-3xl">
          Reserve Your Summit Seat
        </h1>
      </div>

      {submittedMsg ? (
        <div className="flex flex-col items-center gap-5 p-8 text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#DAE2FF] text-[#0052CC]">
            <CheckCircle weight="fill" className="size-7" aria-hidden="true" />
          </span>
          <div className="flex max-w-md flex-col gap-1.5">
            <h2 className="font-headline text-2xl font-semibold text-[#1A1C1C]">
              Booking Request Received
            </h2>
            <p className="text-[15px] leading-relaxed text-[#434654]">{submittedMsg}</p>
            <p className="pt-1 text-sm leading-relaxed text-[#15803D]">
              Join our WhatsApp group below for daily updates and summit announcements.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={WHATSAPP_DAILY_UPDATES_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]"
            >
              <WhatsappLogo weight="fill" className="size-4" aria-hidden="true" />
              <span>Join WhatsApp Group for Daily Updates</span>
            </a>
            <Link
              href="/businessdoctor"
              className="inline-flex items-center justify-center rounded-full border border-[#D0D7E2] bg-white px-6 py-3 text-sm font-semibold text-[#1A1C1C] transition-colors hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
            >
              Back to Summit Page
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 p-6 sm:p-7">
          <div className="flex items-center gap-2 rounded-lg border border-[#D0D7E2] bg-[#F5F7FA] px-4 py-2.5 text-[#434654]">
            <MapPin weight="regular" className="size-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
            <span className="text-[13px] leading-5">
              Kathmandu Marriott Hotel &bull; 9:00 AM &ndash; 5:30 PM NST
            </span>
          </div>

          {error ? (
            <p
              role="alert"
              className="rounded-lg border border-[#BA1A1A]/30 bg-[#FFDAD6] px-4 py-2.5 text-[13px] font-medium text-[#93000A]"
            >
              {error}
            </p>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="reg-name" className="text-xs font-semibold tracking-wide text-[#1A1C1C]">
                Full Name <span className="text-[#BA1A1A]">*</span>
              </label>
              <input
                id="reg-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Aarav Shrestha"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-[#D0D7E2] bg-white px-4 py-2.5 text-[15px] text-[#1A1C1C] placeholder:text-[#5D6679] focus:border-[#0052CC] focus:ring-1 focus:ring-[#0052CC] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reg-phone" className="text-xs font-semibold tracking-wide text-[#1A1C1C]">
                Phone / WhatsApp (+977) <span className="text-[#BA1A1A]">*</span>
              </label>
              <input
                id="reg-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                required
                autoComplete="tel"
                placeholder="+977 98XXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-[#D0D7E2] bg-white px-4 py-2.5 text-[15px] text-[#1A1C1C] placeholder:text-[#5D6679] focus:border-[#0052CC] focus:ring-1 focus:ring-[#0052CC] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="reg-email" className="text-xs font-semibold tracking-wide text-[#1A1C1C]">
              Work Email <span className="text-[#BA1A1A]">*</span>
            </label>
            <input
              id="reg-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="aarav@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-[#D0D7E2] bg-white px-4 py-2.5 text-[15px] text-[#1A1C1C] placeholder:text-[#5D6679] focus:border-[#0052CC] focus:ring-1 focus:ring-[#0052CC] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="reg-company" className="text-xs font-semibold tracking-wide text-[#1A1C1C]">
                Company &amp; Role <span className="text-[#BA1A1A]">*</span>
              </label>
              <input
                id="reg-company"
                name="company"
                type="text"
                required
                autoComplete="organization"
                placeholder="Founder / Managing Director"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full rounded-lg border border-[#D0D7E2] bg-white px-4 py-2.5 text-[15px] text-[#1A1C1C] placeholder:text-[#5D6679] focus:border-[#0052CC] focus:ring-1 focus:ring-[#0052CC] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reg-pass" className="text-xs font-semibold tracking-wide text-[#1A1C1C]">
                Seat Option <span className="text-[#BA1A1A]">*</span>
              </label>
              <select
                id="reg-pass"
                name="pass"
                required
                value={seatPass}
                onChange={(e) => setSeatPass(e.target.value)}
                className="w-full rounded-lg border border-[#D0D7E2] bg-white px-4 py-2.5 text-[15px] text-[#1A1C1C] focus:border-[#0052CC] focus:ring-1 focus:ring-[#0052CC] focus:outline-none"
              >
                <option value="Executive">Executive</option>
                <option value="VIP Pass">VIP Pass</option>
              </select>
            </div>
          </div>

          {/* Honeypot anti-spam field — invisible to humans */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="flex items-start gap-2.5 rounded-lg border border-[#0052CC]/30 bg-[#EEF4FF] px-4 py-3 text-[#1A1C1C]">
            <Info weight="regular" className="mt-0.5 size-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
            <p className="text-[13px] leading-5">
              <strong className="font-semibold">Reserve with Rs. 9,999</strong> (Early-bird investment
              Rs. 44,999 + VAT for first 25 participants; regular Rs. 59,999 + VAT) &mdash; includes a{" "}
              <strong className="font-semibold">complimentary 45-minute demo session</strong> on a
              scheduled Saturday with a{" "}
              <strong className="font-semibold">100% full refund guarantee, no questions asked</strong>.
            </p>
          </div>

          <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-[#D0D7E2] pt-5 sm:flex-row sm:items-center">
            <Link
              href="/businessdoctor"
              className="inline-flex items-center justify-center rounded-full border border-[#D0D7E2] bg-white px-5 py-3 text-[13px] font-medium text-[#1A1C1C] transition-colors hover:bg-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
            >
              Back to Summit Details
            </Link>
            <button
              type="submit"
              disabled={submitting}
              aria-disabled={!allFieldsValid || submitting}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0052CC] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#003D9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{submitting ? "Booking..." : "Confirm Booking"}</span>
              <ArrowRight weight="bold" className="size-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
