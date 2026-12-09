"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle, X } from "@phosphor-icons/react/dist/ssr";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TEAM_SIZES = [
  "0 to 10",
  "11 to 20",
  "21 to 50",
  "51 to 100",
  "100+",
] as const;

const REVENUE_BANDS = [
  "Under ₹1 Cr / Early Stage",
  "₹1 Cr to ₹5 Cr",
  "₹5 Cr to ₹20 Cr",
  "₹20 Cr to ₹50 Cr",
  "₹50 Cr+",
] as const;

export function ConsultationModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [summary, setSummary] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [revenue, setRevenue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstInputRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(t);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setError("Please enter a valid phone or WhatsApp number.");
      return;
    }
    if (!summary.trim()) {
      setError("Please briefly describe the business you run.");
      return;
    }
    if (!teamSize) {
      setError("Please select your team size.");
      return;
    }
    if (!revenue) {
      setError("Please select your approximate yearly revenue stage.");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "consultation_request",
          track: "founder_breakthrough",
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: `${summary.trim()}\n\n[Team Size]: ${teamSize}\n[Annual Revenue]: ${revenue}`,
        }),
      });

      if (!res.ok) throw new Error("Failed");

      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setSummary("");
      setTeamSize("");
      setRevenue("");
    } catch {
      setError("Could not submit right now. Please try again or email connect@lokeshrohilla.com.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92dvh] w-full max-w-[520px] overflow-y-auto rounded-xl border border-[#dce3ee] bg-white p-6 text-black shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close consultation modal"
          className="absolute top-4 right-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-[#556178] transition-colors hover:bg-[#f1f5f9] hover:text-black"
        >
          <X weight="bold" className="size-4" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center py-6 text-center">
            <CheckCircle weight="fill" className="size-12 text-emerald-600" />
            <h2
              id="consult-modal-title"
              className="mt-4 text-2xl font-extrabold text-black"
            >
              Application Received
            </h2>
            <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-[#556178]">
              Thank you for applying. Lokesh Rohilla&apos;s office reviews every brief
              personally and replies within two business days with consultation time
              options.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="inline-flex h-11 cursor-pointer items-center justify-center rounded-[5px] bg-[#0056d2] px-6 text-sm font-bold text-white hover:bg-[#0047b3]"
              >
                Back to Page
              </button>
              <Link
                href="/services/business-consultation#health-checker"
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center rounded-[5px] border border-[#dce3ee] px-5 text-sm font-semibold text-black hover:bg-[#f8fafc]"
              >
                Take Business Health Check
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="text-center">
              <h2
                id="consult-modal-title"
                className="text-2xl font-extrabold tracking-tight text-black"
              >
                Apply For A Private Consultation
              </h2>
              <p className="mt-1 text-sm font-medium text-[#556178]">
                Your details
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-4">
              {error ? (
                <p
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700"
                >
                  {error}
                </p>
              ) : null}

              <div className="flex flex-col gap-1.5">
                <label htmlFor="mc-name" className="text-sm font-semibold text-black">
                  Name <span className="text-[#0056d2]">*</span>
                </label>
                <input
                  ref={firstInputRef}
                  id="mc-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#d1d9e6] bg-white px-3 text-sm text-black focus:border-[#0056d2] focus:outline-none focus:ring-2 focus:ring-[#0056d2]/20"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="mc-email" className="text-sm font-semibold text-black">
                  Email <span className="text-[#0056d2]">*</span>
                </label>
                <input
                  id="mc-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#d1d9e6] bg-white px-3 text-sm text-black focus:border-[#0056d2] focus:outline-none focus:ring-2 focus:ring-[#0056d2]/20"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="mc-phone" className="text-sm font-semibold text-black">
                  Phone number <span className="text-[#0056d2]">*</span>
                </label>
                <input
                  id="mc-phone"
                  type="tel"
                  required
                  placeholder="10-digit mobile / WhatsApp number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#d1d9e6] bg-white px-3 text-sm text-black placeholder:text-[#8c96ab] focus:border-[#0056d2] focus:outline-none focus:ring-2 focus:ring-[#0056d2]/20"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="mc-summary" className="text-sm font-semibold text-black">
                  Briefly describe the business you run? <span className="text-[#0056d2]">*</span>
                </label>
                <textarea
                  id="mc-summary"
                  required
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="w-full rounded-md border border-[#d1d9e6] bg-white p-3 text-sm text-black focus:border-[#0056d2] focus:outline-none focus:ring-2 focus:ring-[#0056d2]/20"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="mc-team" className="text-sm font-semibold text-black">
                  How many members are there in your team?{" "}
                  <span className="text-[#0056d2]">*</span>
                </label>
                <select
                  id="mc-team"
                  required
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#d1d9e6] bg-white px-3 text-sm text-black focus:border-[#0056d2] focus:outline-none focus:ring-2 focus:ring-[#0056d2]/20"
                >
                  <option value="">Select team size</option>
                  {TEAM_SIZES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="mc-revenue" className="text-sm font-semibold text-black">
                  What is your yearly revenue / turnover?{" "}
                  <span className="text-[#0056d2]">*</span>
                </label>
                <select
                  id="mc-revenue"
                  required
                  value={revenue}
                  onChange={(e) => setRevenue(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#d1d9e6] bg-white px-3 text-sm text-black focus:border-[#0056d2] focus:outline-none focus:ring-2 focus:ring-[#0056d2]/20"
                >
                  <option value="">Select yearly revenue</option>
                  {REVENUE_BANDS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-1 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0056d2] px-6 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#0047b3] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{submitting ? "Submitting..." : "Continue to Booking"}</span>
                <ArrowRight weight="bold" className="size-4" />
              </button>

              <p className="text-center text-xs text-[#556178]">
                Your information will remain private.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
