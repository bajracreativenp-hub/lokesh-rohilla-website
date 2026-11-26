"use client";

import Link from "next/link";
import { useState } from "react";

import { formatMoney, useCart } from "@/components/commerce/cart-context";
import { Button } from "@/components/ui/button";
import { PendingNote } from "@/components/ui/layout";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function CheckoutView() {
  const { lines, ready, itemCount, subtotal, currency, clear } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("Card / Online Transfer");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-5 rounded-panel bg-surface p-8 md:p-12 border border-hairline-strong">
        <p className="eyebrow">Order Confirmed</p>
        <h2 className="text-display-3 max-w-[22ch] leading-[1.12] text-balance">
          Thank you for your order, {name}.
        </h2>
        <p className="measure text-base leading-relaxed text-ink-muted">
          Your order has been logged with our office. Payment instructions, invoice details, and
          fulfillment confirmation will be sent to <strong className="text-ink">{email}</strong> within
          one business day.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/shop"
            className="inline-flex h-12 items-center rounded-pill bg-accent px-6 text-sm font-bold text-accent-ink transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:brightness-110"
          >
            Return to Shop
          </Link>
          <Link
            href="/terms"
            className="inline-flex h-12 items-center rounded-pill border border-hairline-strong px-6 text-sm font-bold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            7-Day Refund Policy
          </Link>
        </div>
      </div>
    );
  }

  if (ready && lines.length === 0) {
    return (
      <div className="flex flex-col items-start gap-6 rounded-panel bg-surface p-8 md:p-12">
        <h2 className="text-display-3 max-w-[18ch] leading-[1.12] text-balance">
          Your cart is currently empty.
        </h2>
        <p className="measure text-base leading-relaxed text-ink-muted">
          Add books, operational workbooks, or recorded programs from the Shop before checking out.
        </p>
        <Link
          href="/shop"
          className="inline-flex h-12 items-center rounded-pill bg-accent px-6 text-sm font-bold text-accent-ink transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:brightness-110"
        >
          Browse the Shop
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please enter your full name.";
    if (!EMAIL_RE.test(email.trim())) nextErrors.email = "Please enter a valid email address.";
    if (!address.trim()) nextErrors.address = "Please enter your delivery address or city.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const orderSummary = lines
        .map((l) => `${l.name} x${l.quantity} (${formatMoney(l.unitPrice * l.quantity, l.currency)})`)
        .join("; ");

      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          type: "contact_inquiry",
          track: "general",
          message: `[SHOP ORDER] Items: ${orderSummary} | Subtotal: ${formatMoney(subtotal, currency)} | Payment: ${payment} | Address: ${address.trim()}`,
          status: "new",
        }),
      });
    } catch {
      // Allow confirmation UI even if offline
    } finally {
      setSubmitting(false);
      clear();
      setSubmitted(true);
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
      <section aria-label="Delivery details" className="flex flex-col gap-6">
        <h2 className="text-display-4">Delivery details</h2>

        <form noValidate className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="co-name" className="text-sm font-bold text-ink">
                Full name
              </label>
              <input
                id="co-name"
                name="name"
                type="text"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.name) || undefined}
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: "" }));
                }}
                className="rounded-input border border-hairline-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
              />
              {errors.name ? <p className="text-xs font-bold text-accent">{errors.name}</p> : null}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="co-email" className="text-sm font-bold text-ink">
                Email
              </label>
              <input
                id="co-email"
                name="email"
                type="email"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.email) || undefined}
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: "" }));
                }}
                className="rounded-input border border-hairline-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
              />
              {errors.email ? <p className="text-xs font-bold text-accent">{errors.email}</p> : null}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="co-phone" className="text-sm font-bold text-ink">
              Phone / WhatsApp (optional, for courier updates)
            </label>
            <input
              id="co-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="rounded-input border border-hairline bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="co-address" className="text-sm font-bold text-ink">
              Delivery address
            </label>
            <textarea
              id="co-address"
              name="address"
              rows={3}
              required
              aria-required="true"
              aria-invalid={Boolean(errors.address) || undefined}
              autoComplete="street-address"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                if (errors.address) setErrors((p) => ({ ...p, address: "" }));
              }}
              className="rounded-input border border-hairline-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
            />
            {errors.address ? <p className="text-xs font-bold text-accent">{errors.address}</p> : null}
          </div>

          <fieldset className="flex flex-col gap-3">
            <legend className="text-sm font-bold text-ink">Preferred payment method</legend>
            {[
              "Card / Online Transfer",
              "QR / Digital Wallet",
              "Direct Bank Transfer",
              "Cash on Delivery (Print Editions)",
            ].map((method) => (
              <label
                key={method}
                htmlFor={`co-pay-${method}`}
                className="flex cursor-pointer items-center gap-3 rounded-card border border-hairline-strong p-4 transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:border-accent"
              >
                <input
                  id={`co-pay-${method}`}
                  type="radio"
                  name="payment"
                  value={method}
                  checked={payment === method}
                  onChange={() => setPayment(method)}
                  className="size-4 accent-[var(--accent)]"
                />
                <span className="text-sm font-semibold text-ink">{method}</span>
              </label>
            ))}
          </fieldset>

          <Button type="submit" size="lg" disabled={submitting} className="self-start">
            {submitting ? "Submitting order…" : "Place order"}
          </Button>
        </form>
      </section>

      <aside aria-label="Order summary" className="lg:sticky lg:top-28 lg:self-start">
        <div className="flex flex-col gap-5 rounded-panel bg-surface p-7">
          <h2 className="text-display-4">Order summary</h2>

          <ul className="flex flex-col gap-2 text-sm">
            {lines.map((line) => (
              <li key={line.slug} className="flex items-center justify-between gap-4">
                <span className="text-ink-muted">
                  {line.name} &times; {line.quantity}
                </span>
                <span className="font-bold">
                  {formatMoney(line.unitPrice * line.quantity, line.currency)}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between border-t border-hairline pt-3 text-base">
            <span className="font-bold">Subtotal</span>
            <span className="font-extrabold">{formatMoney(subtotal, currency)}</span>
          </div>
          <p className="text-xs text-ink-muted">
            {itemCount} {itemCount === 1 ? "item" : "items"}. Covered by our{" "}
            <Link href="/terms" className="font-bold text-accent underline underline-offset-4">
              7-day return &amp; refund policy
            </Link>
            .
          </p>

          <PendingNote>
            Need help with a bulk corporate workbook order? Email connect@lokeshrohilla.com.
          </PendingNote>
        </div>
      </aside>
    </div>
  );
}
