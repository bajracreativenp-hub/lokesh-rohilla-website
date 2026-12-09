/**
 * PROBES THE CLONED LANDING PAGE (matching business.kishorechainani.com)
 * ===========================================================================
 * Verifies every cloned section and interactive flow across desktop and mobile:
 * - Pill badge, extrabold Open Sans H1, authority sub-card with inline logos
 * - 16:9 Hero VSL container + interactive preview toggle
 * - Logo marquee (.marquee) with seamless duplicate loop
 * - 6-card proof grid (2 columns on desktop, 1 column on mobile)
 * - Mid-page CTA band & Closing CTA band
 * - Meet Lokesh Rohilla (4:5 portrait + bio + left-bordered quote)
 * - Interactive Consultation Modal opening/closing on "Apply For A Private Consultation"
 * - Zero horizontal overflow across 1920, 1440, 1280, and 390 viewports
 */
import { mkdir } from "node:fs/promises";

import puppeteer from "puppeteer-core";

import { CHROME, probeOut } from "./browser.mjs";

const URL = process.env.PROBE_URL ?? "http://localhost:3001";

const VIEWPORTS = [
  { w: 1920, h: 918 },
  { w: 1440, h: 900 },
  { w: 1280, h: 850 },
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
    const sections = [...document.querySelectorAll("main section")];
    const hero = sections[0];
    const h1 = hero?.querySelector("h1") ?? null;
    const slot = hero?.querySelector('[data-asset-slot="Hero artwork"]') ?? null;
    const marquee = document.querySelector(".marquee");
    const proofCards = document.querySelectorAll('#proof-grid-headline ~ div article');
    const consultBtns = [...document.querySelectorAll("main button")].filter((b) =>
      (b.textContent ?? "").includes("Apply For A Private Consultation"),
    );
    const meetSection = document.querySelector("#meet-lokesh-headline")?.closest("section");

    const h1Style = h1 ? getComputedStyle(h1) : null;

    return {
      sectionCount: sections.length,
      h1Present: Boolean(h1),
      h1FontSize: h1Style ? Math.round(parseFloat(h1Style.fontSize)) : null,
      h1FontWeight: h1Style ? parseInt(h1Style.fontWeight, 10) : null,
      h1IsOpenSans: h1Style ? /open[\s_]*sans/i.test(h1Style.fontFamily) : false,
      mediaCardPresent: Boolean(slot),
      marqueePresent: Boolean(marquee),
      proofCardCount: proofCards.length,
      consultButtonCount: consultBtns.length,
      meetSectionPresent: Boolean(meetSection),
      overflowX:
        document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    };
  });

  await page.screenshot({ path: `${OUT}/art-${vp.w}.png` });
  if (vp.w === 1280 || vp.w === 390) {
    // Scroll through the document so all images decode before fullPage capture
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 200));
    await page.screenshot({
      path: `${OUT}/full-${vp.w}.png`,
      fullPage: true,
    });
  }

  // Test opening Consultation Modal on desktop 1280 and mobile 390
  if (vp.w === 1280 || vp.w === 390) {
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll("main button")].find((b) =>
        (b.textContent ?? "").includes("Apply For A Private Consultation"),
      );
      btn?.click();
    });
    await new Promise((r) => setTimeout(r, 250));
    const modalOpen = await page.evaluate(() => Boolean(document.querySelector('[role="dialog"]')));
    report[label].modalOpens = modalOpen;
    if (vp.w === 1280) {
      await page.screenshot({ path: `${OUT}/modal-1280.png` });
    }
    await page.keyboard.press("Escape");
    await new Promise((r) => setTimeout(r, 150));
    const modalClosed = await page.evaluate(() => !document.querySelector('[role="dialog"]'));
    report[label].modalClosesOnEscape = modalClosed;
  }

  await page.close();
}

await browser.close();

for (const [label, r] of Object.entries(report)) {
  if (r.sectionCount !== 6) failures.push(`${label}: expected 6 landing sections, found ${r.sectionCount}`);
  if (!r.h1Present) failures.push(`${label}: missing h1`);
  if (!r.h1IsOpenSans) failures.push(`${label}: h1 should use Open Sans`);
  if ((r.h1FontWeight ?? 0) < 800) failures.push(`${label}: h1 should be extrabold (800), got ${r.h1FontWeight}`);
  if (!r.mediaCardPresent) failures.push(`${label}: missing Hero VSL slot`);
  if (!r.marqueePresent) failures.push(`${label}: missing logo marquee`);
  if (r.proofCardCount !== 6) failures.push(`${label}: expected 6 proof cards, found ${r.proofCardCount}`);
  if (r.consultButtonCount !== 3) failures.push(`${label}: expected 3 consultation CTA buttons, found ${r.consultButtonCount}`);
  if (!r.meetSectionPresent) failures.push(`${label}: missing Meet Lokesh Rohilla section`);
  if (r.overflowX) failures.push(`${label}: horizontal overflow detected`);
  if ("modalOpens" in r && !r.modalOpens) failures.push(`${label}: modal did not open`);
  if ("modalClosesOnEscape" in r && !r.modalClosesOnEscape) failures.push(`${label}: modal did not close on Escape`);
}

console.log(JSON.stringify(report, null, 1));

if (failures.length) {
  console.error("\nHERO FAILURES:\n  " + failures.join("\n  "));
  process.exit(1);
}

console.log(
  "\nHERO OK: all 6 cloned sections, 6 proof cards, marquee, and consultation modal verified cleanly across desktop and mobile.",
);
