/**
 * AUTOMATED NON-DESTRUCTIVE SECURITY REGRESSION PROBE
 * ===========================================================================
 * Verifies implemented security controls on local or live deployments:
 * 1. OWASP HTTP security headers & absence of X-Powered-By
 * 2. Removal of legacy /api/admin-reset emergency endpoint
 * 3. Edge blocking of credential/scanner probes (/.env, /.git/config, /wp-login.php)
 * 4. Unauthenticated access denial on Payload /api/users and /api/leads
 * 5. Anti-enumeration + CSRF origin checks on /api/admin-otp/send & /verify
 * 6. Origin check, 16 KB body limit (413), validation (400), and honeypot on /api/summit-booking
 * 7. Optional rate-limit burst check (PROBE_RATE_LIMIT=1 for local runs)
 */

const BASE = (process.env.PROBE_URL ?? "http://localhost:3099").replace(/\/$/, "");
const CHECK_RATE_LIMIT = process.env.PROBE_RATE_LIMIT === "1";

const failures = [];
const checks = {};

function expect(name, ok, detail) {
  checks[name] = { ok, detail };
  if (!ok) failures.push(`${name}: ${detail}`);
}

// 1. Security Headers
{
  const res = await fetch(`${BASE}/`);
  const h = res.headers;
  expect("header:hsts", /max-age=\d+/.test(h.get("strict-transport-security") || ""), h.get("strict-transport-security"));
  expect("header:nosniff", h.get("x-content-type-options") === "nosniff", h.get("x-content-type-options"));
  expect("header:xfo", h.get("x-frame-options") === "SAMEORIGIN", h.get("x-frame-options"));
  expect("header:referrer", Boolean(h.get("referrer-policy")), h.get("referrer-policy"));
  expect("header:permissions", Boolean(h.get("permissions-policy")), h.get("permissions-policy"));
  expect("header:csp", (h.get("content-security-policy") || "").includes("frame-ancestors 'self'"), h.get("content-security-policy")?.slice(0, 90));
  expect("header:no-powered-by", !h.get("x-powered-by"), h.get("x-powered-by") || "absent");
}

// 2. Removed /api/admin-reset backdoor
{
  const g = await fetch(`${BASE}/api/admin-reset`);
  const p = await fetch(`${BASE}/api/admin-reset`, { method: "POST" });
  expect("admin-reset:get-removed", g.status === 404, `HTTP ${g.status}`);
  expect("admin-reset:post-removed", p.status === 404, `HTTP ${p.status}`);
}

// 3. Scanner & traversal probe blocking
for (const probe of ["/.env", "/.git/config", "/wp-login.php"]) {
  const r = await fetch(`${BASE}${probe}`, { redirect: "manual" });
  expect(`scanner:${probe}`, r.status === 404 || r.status === 403, `HTTP ${r.status}`);
}

// 4. Unauthenticated Payload API authorization (Users & Leads)
{
  const usersRes = await fetch(`${BASE}/api/users`);
  const usersBody = await usersRes.text();
  const usersLeaked = usersRes.status === 200 && /"docs"\s*:\s*\[[^\]]+/.test(usersBody);
  expect("rbac:users-unauth-blocked", !usersLeaked, `HTTP ${usersRes.status}`);

  const leadsRes = await fetch(`${BASE}/api/leads`);
  const leadsBody = await leadsRes.text();
  const leadsLeaked = leadsRes.status === 200 && /"docs"\s*:\s*\[[^\]]+/.test(leadsBody);
  expect("rbac:leads-unauth-blocked", !leadsLeaked, `HTTP ${leadsRes.status}`);
}

// 5. OTP Anti-enumeration, CSRF Origin check, and Forged Cookie rejection
{
  const badOrigin = await fetch(`${BASE}/api/admin-otp/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://evil.example" },
    body: JSON.stringify({ email: "nobody@example.com" }),
  });
  expect("otp-send:blocks-foreign-origin", badOrigin.status === 403, `HTTP ${badOrigin.status}`);

  const unknownEmail = await fetch(`${BASE}/api/admin-otp/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "nonexistent-audit-probe@example.com" }),
  });
  const unknownJson = await unknownEmail.json().catch(() => ({}));
  expect(
    "otp-send:no-user-enumeration",
    unknownEmail.status === 200 && /if this email is registered/i.test(String(unknownJson.message || "")),
    `HTTP ${unknownEmail.status} ${JSON.stringify(unknownJson)}`,
  );

  const forgedVerify = await fetch(`${BASE}/api/admin-otp/verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: "admin_otp_session=eyJlbWFpbCI6ImFkbWluQGV4YW1wbGUuY29tIn0.deadbeef",
    },
    body: JSON.stringify({ code: "123456" }),
  });
  expect("otp-verify:rejects-forged-cookie", forgedVerify.status === 400, `HTTP ${forgedVerify.status}`);
}

// 6. Summit Booking validation, CSRF Origin, body-size cap, and honeypot
{
  const badOrigin = await fetch(`${BASE}/api/summit-booking`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://evil.example" },
    body: JSON.stringify({ name: "Test", phone: "+977 9800000000", email: "a@b.com" }),
  });
  expect("booking:blocks-foreign-origin", badOrigin.status === 403, `HTTP ${badOrigin.status}`);

  const oversized = await fetch(`${BASE}/api/summit-booking`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "A".repeat(20_000), phone: "+977 9800000000", email: "a@b.com" }),
  });
  expect("booking:rejects-oversized-body", oversized.status === 413, `HTTP ${oversized.status}`);

  const honeypot = await fetch(`${BASE}/api/summit-booking`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Spam Bot",
      phone: "+977 9800000000",
      email: "bot@spam.example",
      website: "https://spam.example",
    }),
  });
  const hpJson = await honeypot.json().catch(() => ({}));
  expect(
    "booking:honeypot-drops-spam",
    honeypot.status === 201 && hpJson.savedToCms === false && hpJson.syncedToSheet === false,
    `HTTP ${honeypot.status} ${JSON.stringify(hpJson)}`,
  );
}

// 7. Local rate-limit burst verification
if (CHECK_RATE_LIMIT) {
  let hit429 = false;
  let retryAfter = null;
  for (let i = 0; i < 12; i++) {
    const r = await fetch(`${BASE}/api/admin-otp/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: `rl-test-${i}@example.com` }),
    });
    if (r.status === 429) {
      hit429 = true;
      retryAfter = r.headers.get("retry-after");
      break;
    }
  }
  expect("rate-limit:otp-send-enforces-429", hit429 && Boolean(retryAfter), `hit429=${hit429} retryAfter=${retryAfter}`);
}

console.log(JSON.stringify(checks, null, 2));

if (failures.length) {
  console.error("\nSECURITY PROBE FAILURES:\n  " + failures.join("\n  "));
  process.exit(1);
}

console.log("\nSECURITY OK: all security headers, RBAC, anti-enumeration, CSRF origin, body limits, honeypot, and endpoint hardening checks passed.");
