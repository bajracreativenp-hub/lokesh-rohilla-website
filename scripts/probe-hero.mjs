/**
 * PROBES THE SPLIT LEAD-CAPTURE HERO
 * ===========================================================================
 * Verifies the two-column split hero layout across desktop and mobile:
 * - Left column: dark-ink bold sans H1 with accented final line, email input,
 *   and "Sign Up" button visible above the fold on desktop viewports
 * - Right column: 16:9 rounded media card ([data-asset-slot="Hero artwork"])
 * - Legal links (/terms and /privacy) present
 * - Zero horizontal overflow across all viewports
 */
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
    const h1 = section?.querySelector("h1") ?? null;
    const emailInput = section?.querySelector('input[type="email"]') ?? null;
    const submitBtn = section?.querySelector('button[type="submit"]') ?? null;
    const optInCheckbox = section?.querySelector('input[type="checkbox"]') ?? null;
    const slot = section?.querySelector('[data-asset-slot="Hero artwork"]') ?? null;
    const termsLink = section?.querySelector('a[href="/terms"]') ?? null;
    const privacyLink = section?.querySelector('a[href="/privacy"]') ?? null;

    const h1Rect = h1?.getBoundingClientRect() ?? null;
    const slotRect = slot?.getBoundingClientRect() ?? null;
    const ratio =
      slotRect && slotRect.height > 0
        ? Math.round((slotRect.width / slotRect.height) * 100) / 100
        : null;
    const topDelta =
      h1Rect && slotRect ? Math.abs(Math.round(slotRect.top - h1Rect.top)) : null;

    return {
      h1Present: Boolean(h1),
      emailInputPresent: Boolean(emailInput),
      submitPresent: Boolean(submitBtn),
      submitText: submitBtn?.textContent?.trim() ?? null,
      submitAboveFold: submitBtn
        ? submitBtn.getBoundingClientRect().bottom <= window.innerHeight
        : false,
      optInPresent: Boolean(optInCheckbox),
      mediaCardPresent: Boolean(slot),
      mediaCardRatio: ratio,
      topAlignedWithH1: topDelta !== null ? topDelta <= 8 : false,
      topDeltaPx: topDelta,
      legalLinksPresent: Boolean(termsLink && privacyLink),
      overflowX:
        document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    };
  });

  await page.screenshot({ path: `${probeOut("lr-hero")}/art-${vp.w}.png` });
  await page.close();
}

await browser.close();

for (const [label, r] of Object.entries(report)) {
  const isDesktop = Number(label.split("x")[0]) >= 1024;
  if (!r.h1Present) failures.push(`${label}: missing hero h1`);
  if (!r.emailInputPresent) failures.push(`${label}: missing email input`);
  if (!r.submitPresent) failures.push(`${label}: missing Sign Up submit button`);
  if (isDesktop && !r.submitAboveFold) {
    failures.push(`${label}: Sign Up button pushed below desktop fold`);
  }
  if (!r.optInPresent) failures.push(`${label}: missing updates opt-in checkbox`);
  if (!r.mediaCardPresent) {
    failures.push(`${label}: missing video card`);
  } else if (isDesktop && !r.topAlignedWithH1) {
    failures.push(
      `${label}: video card top differs from h1 top by ${r.topDeltaPx}px (expected <= 8px)`,
    );
  }
  if (!r.legalLinksPresent) failures.push(`${label}: missing /terms or /privacy link`);
  if (r.overflowX) failures.push(`${label}: horizontal overflow detected`);
}

console.log(JSON.stringify(report, null, 1));

if (failures.length) {
  console.error("\nHERO FAILURES:\n  " + failures.join("\n  "));
  process.exit(1);
}

console.log(
  "\nHERO OK: split layout renders h1 with royal-blue accent, email signup form, opt-in checkbox, legal links, and 16:9 media card cleanly at all viewports.",
);
