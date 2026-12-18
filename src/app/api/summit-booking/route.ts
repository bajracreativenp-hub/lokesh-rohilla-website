import { NextResponse } from "next/server";
import { getPayload } from "payload";

import configPromise from "@payload-config";
import { normalizeNepaliPhone, OFFICE_DETAILS, WHATSAPP_CONTACT_URL } from "@/components/sites/summit-landing/data";
import { sendEmail } from "@/lib/email-service";
import {
  checkRateLimit,
  escapeHtml,
  getClientIp,
  isAllowedOrigin,
  isIpBlocked,
  logSecurityEvent,
  readJsonBodyWithLimit,
  sanitizeSpreadsheetCell,
} from "@/lib/security";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_PASSES = new Set(["Executive", "VIP Pass"]);
const EVENT_LABEL = "3-Days Business Growth Summit (Magh 15, 16 & 17 • Crowne Plaza Kathmandu Pulchowk by IHG)";

// In-process concurrency guard so rapid double-clicks cannot race past the DB uniqueness check
const inFlightEmails = new Set<string>();
const inFlightPhones = new Set<string>();
const recentEmails = new Set<string>();
const recentPhones = new Set<string>();

function phoneLocalDigits(normalizedNepaliPhone: string): string {
  return normalizedNepaliPhone.replace(/\D+/g, "").replace(/^977/, "");
}

async function checkDuplicateBooking(booking: BookingPayload): Promise<{
  duplicateEmail: boolean;
  duplicatePhone: boolean;
}> {
  const emailKey = booking.email.toLowerCase();
  const localDigits = phoneLocalDigits(booking.phone);

  let duplicateEmail = inFlightEmails.has(emailKey) || recentEmails.has(emailKey);
  let duplicatePhone = inFlightPhones.has(localDigits) || recentPhones.has(localDigits);

  if (duplicateEmail && duplicatePhone) {
    return { duplicateEmail, duplicatePhone };
  }

  try {
    const payload = await getPayload({ config: configPromise });
    const existing = await payload.find({
      collection: "leads",
      overrideAccess: true,
      depth: 0,
      limit: 10,
      where: {
        and: [
          { type: { equals: "workshop_booking" } },
          {
            or: [
              { email: { equals: emailKey } },
              { phone: { equals: booking.phone } },
              { phone: { contains: localDigits } },
            ],
          },
        ],
      },
    });

    for (const doc of existing.docs as Array<{ email?: string; phone?: string }>) {
      if (typeof doc.email === "string" && doc.email.trim().toLowerCase() === emailKey) {
        duplicateEmail = true;
      }
      if (typeof doc.phone === "string") {
        const docDigits = doc.phone.replace(/\D+/g, "");
        if (docDigits === `977${localDigits}` || docDigits === localDigits || docDigits.endsWith(localDigits)) {
          duplicatePhone = true;
        }
      }
    }
  } catch (err) {
    console.warn(
      "[summit-booking] Duplicate check against CMS failed:",
      err instanceof Error ? err.message : "unknown",
    );
  }

  return { duplicateEmail, duplicatePhone };
}

type BookingPayload = {
  name: string;
  phone: string;
  email: string;
  company: string;
  seatPass: string;
  honeypot: string;
};

function parseBooking(raw: unknown): { data?: BookingPayload; error?: string } {
  if (!raw || typeof raw !== "object") {
    return { error: "Invalid request payload." };
  }
  const body = raw as Record<string, unknown>;
  const honeypot = typeof body.website === "string" ? body.website.trim() : "";
  const name = typeof body.name === "string" ? body.name.replace(/[\r\n]+/g, " ").trim().slice(0, 120) : "";
  const rawPhone = typeof body.phone === "string" ? body.phone.replace(/[\r\n]+/g, " ").trim().slice(0, 40) : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 200) : "";
  const company = typeof body.company === "string" ? body.company.replace(/[\r\n]+/g, " ").trim().slice(0, 160) : "";
  const rawPass = typeof body.seatPass === "string" ? body.seatPass.trim() : "";

  // Drop bot honeypot submissions before field validation so probes/bots get silent 201
  if (honeypot) {
    return { data: { name, phone: rawPhone, email, company, seatPass: "Executive", honeypot } };
  }

  if (name.length < 2) return { error: "Please enter your full name." };
  const phone = normalizeNepaliPhone(rawPhone);
  if (!phone) {
    return { error: "Please enter a valid Nepali phone number starting with +977 (e.g., +977 98XXXXXXXX)." };
  }
  if (!EMAIL_RE.test(email)) return { error: "Please enter a valid work email address." };
  if (company.length < 2) return { error: "Please enter your company name and role." };
  if (!ALLOWED_PASSES.has(rawPass)) return { error: "Please select a valid seat option." };

  return { data: { name, phone, email, company, seatPass: rawPass, honeypot } };
}

async function appendToGoogleSheet(booking: BookingPayload): Promise<boolean> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;

  const isAllowedUrl =
    webhookUrl.startsWith("https://") ||
    (process.env.NODE_ENV !== "production" &&
      (webhookUrl.startsWith("http://localhost:") || webhookUrl.startsWith("http://127.0.0.1:")));
  if (!isAllowedUrl) {
    throw new Error("GOOGLE_SHEETS_WEBHOOK_URL must use https://");
  }

  const secret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET?.trim();
  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    redirect: "follow",
    signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({
      timestamp: new Date().toISOString(),
      name: sanitizeSpreadsheetCell(booking.name),
      phone: sanitizeSpreadsheetCell(booking.phone, true),
      email: sanitizeSpreadsheetCell(booking.email),
      company: sanitizeSpreadsheetCell(booking.company || "Not provided"),
      seatPass: booking.seatPass,
      event: EVENT_LABEL,
      source: "lokeshrohilla.com",
      ...(secret ? { secret } : {}),
    }),
  });

  if (!res.ok) {
    throw new Error(`Google Sheets webhook responded with HTTP ${res.status}`);
  }
  const contentType = res.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (body && body.ok === false) {
      throw new Error(body.error || "Google Sheets webhook rejected the request");
    }
  }
  return true;
}

async function saveToPayloadCms(booking: BookingPayload): Promise<boolean> {
  const payload = await getPayload({ config: configPromise });
  await payload.create({
    collection: "leads",
    data: {
      type: "workshop_booking",
      track: "enterprise_turnaround",
      status: "new",
      name: booking.name,
      email: booking.email,
      phone: booking.phone,
      company: booking.company || undefined,
      message: `${EVENT_LABEL}\n[Seat Option]: ${booking.seatPass}\n[Company & Role]: ${booking.company || "Not provided"}\n[Note]: Rs. 9,999 reservation (Early-bird Rs. 44,999 + VAT / Regular Rs. 59,999 + VAT) + complimentary 45-minute scheduled demo session (100% full refund guarantee)`,
    },
  });
  return true;
}

async function sendBookingConfirmationEmail(booking: BookingPayload): Promise<boolean> {
  const safeName = escapeHtml(booking.name);
  const safePhone = escapeHtml(booking.phone);
  const safeEmail = escapeHtml(booking.email);
  const safeCompany = escapeHtml(booking.company);
  const safePass = escapeHtml(booking.seatPass);

  const subject = `Booking Confirmed — 3-Days Business Growth Summit (${booking.seatPass})`;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1A1C1C; background: #F5F7FA;">
      <div style="background: #FFFFFF; border: 1px solid #D0D7E2; border-radius: 12px; overflow: hidden;">
        <div style="background: #0B1730; padding: 24px 28px; color: #FFFFFF;">
          <p style="margin: 0 0 6px; font-size: 11px; font-weight: 700; letter-spacing: 1.4px; text-transform: uppercase; color: #9DB8FF;">
            3-Days Business Growth Summit &bull; Magh 15, 16 &amp; 17
          </p>
          <h1 style="margin: 0; font-size: 22px; font-weight: 700; line-height: 1.3; color: #FFFFFF;">
            Your Seat Request Is Received
          </h1>
        </div>

        <div style="padding: 28px;">
          <p style="margin: 0 0 16px; font-size: 15px; line-height: 1.6; color: #1A1C1C;">
            Namaste <strong>${safeName}</strong>,
          </p>
          <p style="margin: 0 0 20px; font-size: 15px; line-height: 1.6; color: #434654;">
            Thank you for registering for the <strong>3-Days Business Growth Summit</strong> with Business Doctor <strong>Lokesh Rohilla</strong>. Our team has logged your booking and will reach out on WhatsApp/phone with your next steps and scheduled Saturday demo details.
          </p>

          <table style="width: 100%; border-collapse: collapse; margin: 0 0 20px; font-size: 14px; background: #F5F7FA; border: 1px solid #D0D7E2; border-radius: 8px;">
            <tr>
              <td style="padding: 10px 14px; color: #434654; border-bottom: 1px solid #D0D7E2;"><strong>Full Name</strong></td>
              <td style="padding: 10px 14px; color: #1A1C1C; border-bottom: 1px solid #D0D7E2;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; color: #434654; border-bottom: 1px solid #D0D7E2;"><strong>Phone / WhatsApp</strong></td>
              <td style="padding: 10px 14px; color: #1A1C1C; border-bottom: 1px solid #D0D7E2;">${safePhone}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; color: #434654; border-bottom: 1px solid #D0D7E2;"><strong>Email</strong></td>
              <td style="padding: 10px 14px; color: #1A1C1C; border-bottom: 1px solid #D0D7E2;">${safeEmail}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; color: #434654; border-bottom: 1px solid #D0D7E2;"><strong>Company &amp; Role</strong></td>
              <td style="padding: 10px 14px; color: #1A1C1C; border-bottom: 1px solid #D0D7E2;">${safeCompany}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; color: #434654; border-bottom: 1px solid #D0D7E2;"><strong>Seat Option</strong></td>
              <td style="padding: 10px 14px; color: #0052CC; font-weight: 700; border-bottom: 1px solid #D0D7E2;">${safePass}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; color: #434654;"><strong>Summit Venue</strong></td>
              <td style="padding: 10px 14px; color: #1A1C1C;">${escapeHtml(OFFICE_DETAILS.summitVenue)} (9:00 AM &ndash; 5:30 PM NST)</td>
            </tr>
          </table>

          <div style="background: #EEF4FF; border: 1px solid #B2C5FF; border-radius: 8px; padding: 14px 16px; margin: 0 0 22px; font-size: 13px; line-height: 1.6; color: #1A1C1C;">
            <strong>Investment &amp; Demo Guarantee:</strong> Reserve your seat with <strong>Rs. 9,999</strong> (Early-bird investment Rs. 44,999 + VAT for first 25 participants; regular Rs. 59,999 + VAT). Includes a complimentary 45-minute physical demo session with Lokesh Rohilla on a scheduled Saturday at our office (<strong>${escapeHtml(OFFICE_DETAILS.address)}</strong>) with a <strong>100% full refund guarantee, no questions asked</strong> if you choose not to continue.
          </div>

          <div style="text-align: center; margin: 0 0 20px;">
            <a href="${WHATSAPP_CONTACT_URL}" style="display: inline-block; background: #0052CC; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 14px; padding: 12px 24px; border-radius: 999px;">
              Message Us on WhatsApp (${escapeHtml(OFFICE_DETAILS.phoneDisplay)})
            </a>
          </div>

          <p style="margin: 0; font-size: 12px; line-height: 1.6; color: #5D6679; border-top: 1px solid #D0D7E2; padding-top: 16px;">
            Business Doctor Office &bull; ${escapeHtml(OFFICE_DETAILS.address)}<br/>
            Phone / WhatsApp: ${escapeHtml(OFFICE_DETAILS.phoneDisplay)} &bull; Email: ${escapeHtml(OFFICE_DETAILS.email)}
          </p>
        </div>
      </div>
    </div>
  `;

  const text = [
    `Namaste ${booking.name},`,
    "",
    `Your ${booking.seatPass} seat request for the 3-Days Business Growth Summit with Lokesh Rohilla has been received.`,
    "",
    `Booking Details:`,
    `- Full Name: ${booking.name}`,
    `- Phone / WhatsApp: ${booking.phone}`,
    `- Email: ${booking.email}`,
    `- Company & Role: ${booking.company}`,
    `- Seat Option: ${booking.seatPass}`,
    `- Venue: ${OFFICE_DETAILS.summitVenue} (Magh 15, 16 & 17 • 9:00 AM – 5:30 PM NST)`,
    "",
    `Investment & Guarantee: Reserve with Rs. 9,999 (Early-bird Rs. 44,999 + VAT for first 25 participants; regular Rs. 59,999 + VAT). Includes a complimentary 45-minute demo session on a scheduled Saturday at Business Doctor Office (${OFFICE_DETAILS.address}) with a 100% full refund guarantee, no questions asked.`,
    "",
    `Questions? Reply to ${OFFICE_DETAILS.email} or WhatsApp ${OFFICE_DETAILS.phoneDisplay}.`,
  ].join("\n");

  const result = await sendEmail({
    to: booking.email,
    from: "Lokesh Rohilla — Business Doctor <connect@lokeshrohilla.com>",
    replyTo: OFFICE_DETAILS.email,
    subject,
    html,
    text,
  });

  return result.sent;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);

  if (isIpBlocked(ip, false)) {
    logSecurityEvent("booking_blocked_ip", { ip });
    return NextResponse.json({ error: "Access denied." }, { status: 403 });
  }

  if (!isAllowedOrigin(request)) {
    logSecurityEvent("booking_invalid_origin", { ip });
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const limit = checkRateLimit(`booking:ip:${ip}`, {
    max: 6,
    windowMs: 10 * 60 * 1000,
  });
  if (!limit.allowed) {
    logSecurityEvent("booking_rate_limited", { ip });
    return NextResponse.json(
      { error: "Too many booking requests. Please wait a few minutes and try again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } },
    );
  }

  const bodyResult = await readJsonBodyWithLimit(request, 16 * 1024);
  if (!bodyResult.ok) {
    return NextResponse.json({ error: bodyResult.error }, { status: bodyResult.status });
  }

  const parsed = parseBooking(bodyResult.data);
  if (!parsed.data) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const booking = parsed.data;

  // Honeypot anti-bot field: silently accept without storing spam
  if (booking.honeypot) {
    logSecurityEvent("booking_honeypot_dropped", { ip });
    return NextResponse.json({ ok: true, savedToCms: false, syncedToSheet: false }, { status: 201 });
  }

  // Enforce one booking per email address and per Nepali phone number
  const emailKey = booking.email.toLowerCase();
  const localDigits = phoneLocalDigits(booking.phone);
  const dup = await checkDuplicateBooking(booking);
  if (dup.duplicateEmail || dup.duplicatePhone) {
    logSecurityEvent("booking_duplicate_rejected", {
      ip,
      duplicateEmail: dup.duplicateEmail,
      duplicatePhone: dup.duplicatePhone,
    });
    const errorMessage =
      dup.duplicateEmail && dup.duplicatePhone
        ? "This email address and phone number have already been registered for the 3-Day Business Summit. Please WhatsApp +977 971-4639963 if you need help."
        : dup.duplicateEmail
          ? "This email address has already been registered for the 3-Day Business Summit. Each email can only be used once."
          : "This phone number has already been registered for the 3-Day Business Summit. Each phone number can only be used once.";
    return NextResponse.json({ error: errorMessage }, { status: 409 });
  }

  inFlightEmails.add(emailKey);
  inFlightPhones.add(localDigits);

  const webhookConfigured = Boolean(process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim());

  let savedToCms = false;
  let syncedToSheet = false;
  try {
    const [cmsResult, sheetResult] = await Promise.allSettled([
      saveToPayloadCms(booking),
      webhookConfigured ? appendToGoogleSheet(booking) : Promise.resolve(false),
    ]);

    savedToCms = cmsResult.status === "fulfilled" && cmsResult.value;
    syncedToSheet = sheetResult.status === "fulfilled" && sheetResult.value;

    if (cmsResult.status === "rejected") {
      console.error("[summit-booking] Payload CMS save failed:", cmsResult.reason instanceof Error ? cmsResult.reason.message : "unknown");
    }
    if (sheetResult.status === "rejected") {
      console.error("[summit-booking] Google Sheets sync failed:", sheetResult.reason instanceof Error ? sheetResult.reason.message : "unknown");
    }

    if (!savedToCms && !syncedToSheet) {
      return NextResponse.json(
        { error: "Could not save your booking right now. Please message us on WhatsApp or email connect@lokeshrohilla.com." },
        { status: 502 },
      );
    }

    recentEmails.add(emailKey);
    recentPhones.add(localDigits);
  } finally {
    inFlightEmails.delete(emailKey);
    inFlightPhones.delete(localDigits);
  }

  let emailSent = false;
  try {
    emailSent = await sendBookingConfirmationEmail(booking);
  } catch (err) {
    console.error("[summit-booking] Confirmation email failed:", err instanceof Error ? err.message : "unknown");
  }

  logSecurityEvent("booking_created", { ip, savedToCms, syncedToSheet, emailSent });

  return NextResponse.json(
    {
      ok: true,
      savedToCms,
      syncedToSheet,
      emailSent,
    },
    { status: 201 },
  );
}
