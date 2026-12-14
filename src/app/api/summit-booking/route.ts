import { NextResponse } from "next/server";
import { getPayload } from "payload";

import configPromise from "@payload-config";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_PASSES = new Set(["Executive", "VIP Pass"]);
const EVENT_LABEL = "3-Day Business Summit (Magh 15, 16 & 17 • Kathmandu Marriott Hotel)";

type BookingPayload = {
  name: string;
  phone: string;
  email: string;
  company: string;
  seatPass: string;
};

function parseBooking(raw: unknown): { data?: BookingPayload; error?: string } {
  if (!raw || typeof raw !== "object") {
    return { error: "Invalid request payload." };
  }
  const body = raw as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  const phone = typeof body.phone === "string" ? body.phone.trim().slice(0, 40) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";
  const company = typeof body.company === "string" ? body.company.trim().slice(0, 160) : "";
  const rawPass = typeof body.seatPass === "string" ? body.seatPass.trim() : "Executive";
  const seatPass = ALLOWED_PASSES.has(rawPass) ? rawPass : "Executive";

  if (!name) return { error: "Please enter your full name." };
  if (phone.length < 7) return { error: "Please enter a valid phone or WhatsApp number." };
  if (!EMAIL_RE.test(email)) return { error: "Please enter a valid work email address." };

  return { data: { name, phone, email, company, seatPass } };
}

async function appendToGoogleSheet(booking: BookingPayload): Promise<boolean> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;

  const isAllowedUrl =
    webhookUrl.startsWith("https://") ||
    webhookUrl.startsWith("http://localhost:") ||
    webhookUrl.startsWith("http://127.0.0.1:");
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
      name: booking.name,
      phone: booking.phone,
      email: booking.email,
      company: booking.company || "Not provided",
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
      message: `${EVENT_LABEL}\n[Seat Option]: ${booking.seatPass}\n[Company & Role]: ${booking.company || "Not provided"}\n[Note]: 10k deposit + 45-minute demo session`,
    },
  });
  return true;
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = parseBooking(raw);
  if (!parsed.data) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const booking = parsed.data;
  const webhookConfigured = Boolean(process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim());

  const [cmsResult, sheetResult] = await Promise.allSettled([
    saveToPayloadCms(booking),
    webhookConfigured ? appendToGoogleSheet(booking) : Promise.resolve(false),
  ]);

  const savedToCms = cmsResult.status === "fulfilled" && cmsResult.value;
  const syncedToSheet = sheetResult.status === "fulfilled" && sheetResult.value;

  if (cmsResult.status === "rejected") {
    console.error("[summit-booking] Payload CMS save failed:", cmsResult.reason);
  }
  if (sheetResult.status === "rejected") {
    console.error("[summit-booking] Google Sheets sync failed:", sheetResult.reason);
  }

  if (!savedToCms && !syncedToSheet) {
    return NextResponse.json(
      { error: "Could not save your booking right now. Please email connect@lokeshrohilla.com." },
      { status: 502 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      savedToCms,
      syncedToSheet,
    },
    { status: 201 },
  );
}
