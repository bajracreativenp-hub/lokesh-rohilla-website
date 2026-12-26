import crypto from "node:crypto";

type RateBucket = {
  count: number;
  resetAt: number;
};

type OtpAttemptRecord = {
  attempts: number;
  lockedUntil: number;
  expiresAt: number;
};

const globalStore = globalThis as typeof globalThis & {
  __lrRateBuckets?: Map<string, RateBucket>;
  __lrOtpAttempts?: Map<string, OtpAttemptRecord>;
  __lrConsumedNonces?: Map<string, number>;
};

const rateBuckets = (globalStore.__lrRateBuckets ??= new Map());
const otpAttempts = (globalStore.__lrOtpAttempts ??= new Map());
const consumedNonces = (globalStore.__lrConsumedNonces ??= new Map());

function pruneExpiredMaps(now: number) {
  if (rateBuckets.size > 2000) {
    for (const [k, v] of rateBuckets) {
      if (v.resetAt <= now) rateBuckets.delete(k);
    }
  }
  if (otpAttempts.size > 1000) {
    for (const [k, v] of otpAttempts) {
      if (v.expiresAt <= now && v.lockedUntil <= now) otpAttempts.delete(k);
    }
  }
  if (consumedNonces.size > 1000) {
    for (const [k, exp] of consumedNonces) {
      if (exp <= now) consumedNonces.delete(k);
    }
  }
}

/**
 * Extracts client IP trusting platform-injected proxy headers first
 * (Cloudflare `cf-connecting-ip`, then Vercel `x-vercel-forwarded-for`).
 * Never trusts spoofable multi-hop leftmost XFF values when platform headers exist.
 */
export function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const vercelIp = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercelIp) return vercelIp;

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const parts = xff.split(",").map((s) => s.trim()).filter(Boolean);
    if (parts.length > 0) return parts[0];
  }

  return "127.0.0.1";
}

function parseIpList(envVal?: string): Set<string> {
  if (!envVal) return new Set();
  return new Set(
    envVal
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  );
}

/**
 * Configurable IP blocklist / admin allowlist policy backed by env vars:
 * - SECURITY_IP_BLOCKLIST (comma-separated IPs blocked everywhere)
 * - SECURITY_ADMIN_IP_ALLOWLIST (optional comma-separated IPs allowed for /admin & /api/admin-otp)
 */
export function isIpBlocked(ip: string, isAdminScope = false): boolean {
  const blocklist = parseIpList(process.env.SECURITY_IP_BLOCKLIST);
  if (blocklist.has(ip)) return true;

  if (isAdminScope) {
    const allowlist = parseIpList(process.env.SECURITY_ADMIN_IP_ALLOWLIST);
    if (allowlist.size > 0 && !allowlist.has(ip)) {
      return true;
    }
  }
  return false;
}

/**
 * Fixed-window per-key rate limiter.
 * shortcut: in-memory per serverless instance; upgrade to Upstash Redis if multi-region strict global quotas are required.
 */
export function checkRateLimit(
  key: string,
  { max, windowMs }: { max: number; windowMs: number },
): { allowed: boolean; remaining: number; retryAfterSec: number } {
  const now = Date.now();
  pruneExpiredMaps(now);

  const existing = rateBuckets.get(key);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: Math.max(0, max - 1), retryAfterSec: 0 };
  }

  if (existing.count >= max) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, max - existing.count),
    retryAfterSec: 0,
  };
}

/**
 * Server-side OTP challenge tracking — prevents stateless cookie replay attacks.
 */
export function recordOtpChallengeFailure(
  nonce: string,
  expiresAt: number,
  maxAttempts = 5,
): { attempts: number; locked: boolean } {
  const now = Date.now();
  pruneExpiredMaps(now);
  const current = otpAttempts.get(nonce) ?? {
    attempts: 0,
    lockedUntil: 0,
    expiresAt,
  };
  current.attempts += 1;
  if (current.attempts >= maxAttempts) {
    current.lockedUntil = Math.max(expiresAt, now + 15 * 60 * 1000);
  }
  otpAttempts.set(nonce, current);
  return { attempts: current.attempts, locked: current.attempts >= maxAttempts };
}

export function isOtpChallengeBlocked(nonce: string, maxAttempts = 5): boolean {
  const now = Date.now();
  if (consumedNonces.has(nonce)) return true;
  const rec = otpAttempts.get(nonce);
  if (!rec) return false;
  return rec.attempts >= maxAttempts || rec.lockedUntil > now;
}

export function markOtpChallengeConsumed(nonce: string, expiresAt: number): void {
  const now = Date.now();
  pruneExpiredMaps(now);
  consumedNonces.set(nonce, Math.max(expiresAt, now + 15 * 60 * 1000));
  otpAttempts.delete(nonce);
}

/**
 * Constant-time hex string comparison to prevent timing side-channel leaks.
 */
export function timingSafeEqualHex(a: string, b: string): boolean {
  if (!a || !b || a.length !== b.length) return false;
  try {
    const bufA = Buffer.from(a, "hex");
    const bufB = Buffer.from(b, "hex");
    if (bufA.length !== bufB.length || bufA.length === 0) return false;
    return crypto.timingSafeEqual(bufA, bufB);
  } catch {
    return false;
  }
}

/**
 * Cryptographically secure 6-digit numeric OTP generator.
 */
export function generateSecureOtp(): string {
  return String(crypto.randomInt(100000, 1000000));
}

/**
 * Resolves PAYLOAD_SECRET strictly in production without hardcoded fallbacks.
 */
export function getRequiredSigningSecret(): string {
  const envSecret = process.env.PAYLOAD_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) return envSecret;

  if (process.env.NODE_ENV === "production") {
    throw new Error("PAYLOAD_SECRET environment variable must be configured in production.");
  }
  return "dev-only-ephemeral-lokesh-rohilla-secret-key";
}

/**
 * Verifies same-origin for browser state-changing requests (CSRF defense-in-depth).
 * Allows non-browser requests without Origin header (e.g. direct API health checks)
 * while blocking cross-site browser POSTs from foreign origins.
 */
export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    const parsedOrigin = new URL(origin);
    const host = request.headers.get("host")?.split(":")[0]?.toLowerCase();
    const originHost = parsedOrigin.hostname.toLowerCase();
    if (host && originHost === host) return true;
    if (originHost === "lokeshrohilla.com" || originHost === "www.lokeshrohilla.com") return true;
    if (
      (originHost.endsWith(".vercel.app") || originHost.endsWith(".workers.dev")) &&
      originHost.includes("lokesh-rohilla-website")
    ) {
      return true;
    }
    if (
      process.env.NODE_ENV !== "production" &&
      (originHost === "localhost" || originHost === "127.0.0.1")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * Reads JSON body with a strict byte size ceiling to prevent memory exhaustion DoS.
 */
export async function readJsonBodyWithLimit(
  request: Request,
  maxBytes = 16 * 1024,
): Promise<{ ok: true; data: unknown } | { ok: false; status: 400 | 413; error: string }> {
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    return { ok: false, status: 413, error: "Request payload too large." };
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return { ok: false, status: 400, error: "Could not read request body." };
  }

  if (Buffer.byteLength(rawText, "utf8") > maxBytes) {
    return { ok: false, status: 413, error: "Request payload too large." };
  }

  try {
    return { ok: true, data: JSON.parse(rawText) };
  } catch {
    return { ok: false, status: 400, error: "Invalid JSON body." };
  }
}

/**
 * Neutralizes spreadsheet formula injection (=, +, -, @, tab, CR) when exporting
 * user-supplied strings to Google Sheets / CSV.
 */
export function sanitizeSpreadsheetCell(value: string, allowLeadingPlusPhone = false): string {
  const cleaned = value.replace(/[\r\n\t]+/g, " ").trim();
  if (!cleaned) return "";
  if (allowLeadingPlusPhone && /^\+[0-9\s()-]{6,30}$/.test(cleaned)) {
    return `'${cleaned}`;
  }
  if (/^[=+\-@]/.test(cleaned)) {
    return `'${cleaned}`;
  }
  return cleaned;
}

/**
 * Escapes HTML special characters for safe interpolation in transactional emails.
 */
export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Structured security audit log (never logs passwords, OTP codes, or raw secrets).
 */
export function logSecurityEvent(
  event: string,
  details: Record<string, string | number | boolean | undefined>,
): void {
  const entry = {
    ts: new Date().toISOString(),
    category: "security_audit",
    event,
    ...details,
  };
  console.info(JSON.stringify(entry));
}
