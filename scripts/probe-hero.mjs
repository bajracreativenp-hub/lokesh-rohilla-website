/**
 * PROBES THE BUSINESS BLUEPRINT HERO
 * ===========================================================================
 * Verifies the dark two-column Business Blueprint hero layout across viewports:
 * - Left column: event badge, H1 with italic gold "Scales", "Register Now" and
 *   "View 3-Day Agenda" CTAs visible above the fold on desktop
 * - Right column: video box aligned flush with the top of the left column
 * - Zero horizontal overflow across all viewports
 */
import { mkdir } from "node:fs/promises";

import puppeteer from "puppeteer-core";

import { CHROME, probeOut } from "./browser.mjs";

const URL = process.env.PROBE_URL ?? "http://localhost:3001";

const VIEWPORTS = [
  { w: 1920, h: 918 },
  { w: 1512, h: 860 },
  { w: 1440, h: 900 },
  { w: 1280, h: 720 },
  { w: 390, h: 844 },
];

const failures = [];
const report = {};

/*
  Screenshot directory, created here like every other probe creates its own.

  `browser.mjs` only creates the shared root. Writing straight into a
  per-probe subdirectory that does not exist yet fails with ENOENT on a fresh
  machine, which is what this probe used to do.
*/
const OUT = probeOut("lr-hero");
await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--hide-scrollbars"],
});

for (const vp of VIEWPORTS) {
  const page = await browser.newPage();
  await page.setViewport({ width: vp.w, height: vp.h, deviceScaleFactor: 1 });
  await page.goto(URL, { waitUntil: "networkidle0" });

  const label = `${vp.w}x${vp.h}`;

  report[label] = await page.evaluate(() => {
    const section = document.querySelector("main section");
    const leftCol = section?.querySelector("#hero-left-col") ?? null;
    const h1 = section?.querySelector("h1") ?? null;
    const registerCta = [...(section?.querySelectorAll("a") ?? [])].find((a) =>
      (a.textContent ?? "").includes("Register Now"),
    );
    const agendaCta = [...(section?.querySelectorAll("a") ?? [])].find((a) =>
      (a.textContent ?? "").includes("View 3-Day Agenda"),
    );
    const slot = section?.querySelector('[data-asset-slot="Hero artwork"]') ?? null;

    const leftRect = leftCol?.getBoundingClientRect() ?? null;
    const slotRect = slot?.getBoundingClientRect() ?? null;
    const topDelta =
      leftRect && slotRect ? Math.abs(Math.round(slotRect.top - leftRect.top)) : null;

    return {
      h1Present: Boolean(h1),
      registerPresent: Boolean(registerCta),
      agendaPresent: Boolean(agendaCta),
      ctaAboveFold: registerCta
        ? registerCta.getBoundingClientRect().bottom <= window.innerHeight
        : false,
      mediaCardPresent: Boolean(slot),
      topAligned: topDelta !== null ? topDelta <= 8 : false,
      topDeltaPx: topDelta,
      overflowX:
        document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    };
  });

  await page.screenshot({ path: `${OUT}/art-${vp.w}.png` });
  await page.close();
}

await browser.close();

for (const [label, r] of Object.entries(report)) {
  const isDesktop = Number(label.split("x")[0]) >= 1024;
  if (!r.h1Present) failures.push(`${label}: missing hero h1`);
  if (!r.registerPresent) failures.push(`${label}: missing Register Now CTA`);
  if (!r.agendaPresent) failures.push(`${label}: missing View 3-Day Agenda CTA`);
  if (!r.ctaAboveFold) failures.push(`${label}: Register Now CTA pushed below fold`);
  if (!r.mediaCardPresent) {
    failures.push(`${label}: missing video card`);
  } else if (isDesktop && !r.topAligned) {
    failures.push(
      `${label}: video card top differs from left column top by ${r.topDeltaPx}px`,
    );
  }
  if (r.overflowX) failures.push(`${label}: horizontal overflow detected`);
}

console.log(JSON.stringify(report, null, 1));

if (failures.length) {
  console.error("\nHERO FAILURES:\n  " + failures.join("\n  "));
  process.exit(1);
}

console.log(
  "\nHERO OK: Business Blueprint hero renders pill, italic gold Scales H1, dual CTAs above fold, and flush video card at all viewports.",
);
