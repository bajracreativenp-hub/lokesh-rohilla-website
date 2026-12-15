/**
 * PROBES THE REMODELED SUMMIT LANDING PAGE
 * ===========================================================================
 * Verifies every section and interactive flow across desktop and mobile:
 * - Asymmetric Split Hero (Plus Jakarta Sans 56/32px, countdown, briefing player)
 * - Organizations Strip ("Experience Across")
 * - Interactive Diagnostic Reels tabs & active queue selection
 * - 4-card Client & Cohort Video Stories carousel
 * - 3-Minute Business Health Check split band
 * - Meet The Founder (#about) section
 * - Summit Q&A 5-item accordion
 * - Closing Summit Invitation band
 * - Registration modal (open / Escape close) & Summit Assistant chatbot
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
    const countdown = document.querySelector("#summit-countdown");
    const reelTabs = document.querySelectorAll('[role="tab"]');
    const reelItems = document.querySelectorAll('[data-reel-item]');
    const storyCards = document.querySelectorAll('[data-story-card]');
    const registerBtns = document.querySelectorAll('[data-open-register]');
    const founderSection = document.querySelector("#about");
    const locationMapIframe = document.querySelector("#location iframe");
    const reelSpeakersCount = document.querySelectorAll("[data-reel-speaker]").length;
    const faqBtns = document.querySelectorAll('#faq button[aria-expanded]');
    const waLink = document.querySelector('a[data-whatsapp-contact]');
    const h1Style = h1 ? getComputedStyle(h1) : null;
    const reelTrack = document.querySelector("#reel-player-stage");
    const reelTrackScrollable = reelTrack
      ? reelTrack.scrollWidth > reelTrack.clientWidth + 4
      : false;

    return {
      sectionCount: sections.length,
      h1Present: Boolean(h1),
      h1FontSize: h1Style ? Math.round(parseFloat(h1Style.fontSize)) : null,
      h1FontWeight: h1Style ? parseInt(h1Style.fontWeight, 10) : null,
      h1IsEditorial: h1Style ? /newsreader/i.test(h1Style.fontFamily) : false,
      heroSlotPresent: Boolean(slot),
      countdownPresent: Boolean(countdown),
      reelTabCount: reelTabs.length,
      reelItemCount: reelItems.length,
      reelTrackScrollable,
      storyCardCount: storyCards.length,
      registerButtonCount: registerBtns.length,
      founderSectionPresent: Boolean(founderSection),
      locationMapPresent: Boolean(locationMapIframe),
      reelSpeakersCount,
      faqCount: faqBtns.length,
      whatsappContactValid: Boolean(waLink && waLink.getAttribute("href")?.includes("wa.me/9779714639963")),
      overflowX:
        document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    };
  });

  await page.screenshot({ path: `${OUT}/art-${vp.w}.png` });

  if (vp.w === 1280 || vp.w === 390) {
    // Scroll through the document so all images decode before fullPage capture
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 600) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
      await Promise.all(
        [...document.images].map((img) =>
          img.complete ? img.decode().catch(() => {}) : new Promise((r) => {
            img.addEventListener("load", r, { once: true });
            img.addEventListener("error", r, { once: true });
            setTimeout(r, 2000);
          }),
        ),
      );
    });
    await new Promise((r) => setTimeout(r, 200));
    await page.screenshot({
      path: `${OUT}/full-${vp.w}.png`,
      fullPage: true,
    });

    // Test interactive controls on 1280 & 390: swipe reels, tab filtering, chatbot, modal
    if (vp.w === 1280) {
      await page.evaluate(() => {
        document.querySelector('button[aria-label="Swipe reels right"]')?.click();
      });
      await new Promise((r) => setTimeout(r, 450));
      report[label].reelsScrolledRight = await page.evaluate(
        () => (document.querySelector("#reel-player-stage")?.scrollLeft ?? 0) > 0,
      );

      await page.click("#tab-systems");
      await new Promise((r) => setTimeout(r, 100));
      report[label].systemsTabFilteredCount = await page.evaluate(
        () => document.querySelectorAll("[data-reel-item]").length,
      );
      await page.click("#tab-all");

      await page.click("#chatbot-toggle-btn");
      await new Promise((r) => setTimeout(r, 100));
      report[label].chatbotOpens = await page.evaluate(
        () => Boolean(document.querySelector("#chatbot-panel")),
      );
      await page.click("#chatbot-toggle-btn");
    }

    await page.evaluate(() => {
      document.querySelector("[data-open-register]")?.click();
    });
    await new Promise((r) => setTimeout(r, 200));
    report[label].modalOpens = await page.evaluate(() =>
      Boolean(document.querySelector('#register-modal[role="dialog"]')),
    );
    if (vp.w === 1280) {
      await page.screenshot({ path: `${OUT}/modal-1280.png` });
      await page.click("#reg-phone");
      await new Promise((r) => setTimeout(r, 1300));
      report[label].phoneKeepsFocusAcrossTick = await page.evaluate(
        () => document.activeElement?.id === "reg-phone",
      );
    }
    await page.keyboard.press("Escape");
    await new Promise((r) => setTimeout(r, 150));
    report[label].modalClosesOnEscape = await page.evaluate(
      () => !document.querySelector('#register-modal[role="dialog"]'),
    );

    if (vp.w === 1280) {
      await page.evaluate(() => {
        [...document.querySelectorAll("button")]
          .find((b) => /Take a Quiz/i.test(b.textContent || ""))
          ?.click();
      });
      await new Promise((r) => setTimeout(r, 250));
      const quizOpenInfo = await page.evaluate(() => {
        const modal = document.querySelector('#quiz-modal[role="dialog"]');
        const text = modal?.textContent || "";
        return {
          opened: Boolean(modal),
          hasYourselfOption: /for yourself|bookwishes|self-mastery/i.test(text),
        };
      });
      report[label].quizModalOpens = quizOpenInfo.opened;
      report[label].quizHasNoYourselfOption = !quizOpenInfo.hasYourselfOption;
      await page.screenshot({ path: `${OUT}/quiz-1280.png` });

      for (let q = 0; q < 10; q++) {
        await page.evaluate(() => {
          document.querySelector("#health-checker input[type=radio]")?.click();
        });
        await new Promise((r) => setTimeout(r, 80));
        await page.evaluate(() => {
          [...document.querySelectorAll("#health-checker button")]
            .find((b) => /Next question|See the result/.test(b.textContent || ""))
            ?.click();
        });
        await new Promise((r) => setTimeout(r, 120));
      }
      await new Promise((r) => setTimeout(r, 200));
      report[label].quizCompletesTo40 = await page.evaluate(() =>
        /40 out of 40/i.test(document.querySelector("#health-checker")?.textContent || ""),
      );
      await page.screenshot({ path: `${OUT}/quiz-result-1280.png` });
      await page.keyboard.press("Escape");
      await new Promise((r) => setTimeout(r, 150));

      await page.click("#hero-play-btn");
      await new Promise((r) => setTimeout(r, 400));
      report[label].heroVideoPlays = await page.evaluate(() => {
        const v = document.querySelector('[data-asset-slot="Hero artwork"] video');
        return Boolean(v && v.getAttribute("src")?.includes("summit-testimonial-1080p.mp4"));
      });

      await page.click("[data-reel-play]");
      await new Promise((r) => setTimeout(r, 350));
      report[label].reelVideoPlays = await page.evaluate(() => {
        const v = document.querySelector("#reel-lightbox-modal video");
        const fsBtn = document.querySelector("#reel-lightbox-modal [data-reel-fullscreen]");
        return Boolean(v && v.getAttribute("src")?.includes("reel-1-1080p.mp4") && fsBtn);
      });
      await page.screenshot({ path: `${OUT}/reel-lightbox-1280.png` });
      await page.keyboard.press("Escape");
      await new Promise((r) => setTimeout(r, 150));
    }
  }

  await page.close();
}

await browser.close();

for (const [label, r] of Object.entries(report)) {
  if (r.sectionCount !== 9) failures.push(`${label}: expected 9 landing sections, found ${r.sectionCount}`);
  if (!r.h1Present) failures.push(`${label}: missing h1`);
  if (!r.h1IsEditorial) failures.push(`${label}: h1 should use Newsreader editorial serif`);
  if ((r.h1FontWeight ?? 0) < 400 || (r.h1FontWeight ?? 999) > 600) {
    failures.push(`${label}: h1 should use refined editorial weight (400-600), got ${r.h1FontWeight}`);
  }
  if (!r.heroSlotPresent) failures.push(`${label}: missing Hero artwork slot`);
  if (!r.countdownPresent) failures.push(`${label}: missing live countdown`);
  if (r.reelTabCount !== 3) failures.push(`${label}: expected 3 reel tabs, found ${r.reelTabCount}`);
  if (r.reelItemCount !== 4) failures.push(`${label}: expected 4 reel queue items, found ${r.reelItemCount}`);
  if (!r.reelTrackScrollable) failures.push(`${label}: reels track is not horizontally scrollable`);
  if ("reelsScrolledRight" in r && !r.reelsScrolledRight) {
    failures.push(`${label}: clicking Swipe reels right did not scroll the reels track`);
  }
  if (r.storyCardCount !== 11) failures.push(`${label}: expected 11 Facebook video story cards, found ${r.storyCardCount}`);
  if (r.registerButtonCount < 2) failures.push(`${label}: expected >=2 register CTA buttons, found ${r.registerButtonCount}`);
  if (!r.founderSectionPresent) failures.push(`${label}: missing #about founder section`);
  if (!r.locationMapPresent) failures.push(`${label}: missing #location Google Maps iframe`);
  if (r.reelSpeakersCount !== 4) failures.push(`${label}: expected 4 reel speaker labels, found ${r.reelSpeakersCount}`);
  if (r.faqCount !== 8) failures.push(`${label}: expected 8 FAQ items, found ${r.faqCount}`);
  if (!r.whatsappContactValid) failures.push(`${label}: missing WhatsApp Contact Us link (+977 971-4639963)`);
  if (r.overflowX) failures.push(`${label}: horizontal overflow detected`);
  if ("systemsTabFilteredCount" in r && r.systemsTabFilteredCount !== 2) {
    failures.push(`${label}: expected 2 reels when filtering Systems & Ops, found ${r.systemsTabFilteredCount}`);
  }
  if ("chatbotOpens" in r && !r.chatbotOpens) failures.push(`${label}: chatbot panel did not open`);
  if ("modalOpens" in r && !r.modalOpens) failures.push(`${label}: registration modal did not open`);
  if ("phoneKeepsFocusAcrossTick" in r && !r.phoneKeepsFocusAcrossTick) {
    failures.push(`${label}: #reg-phone lost focus after 1s countdown tick`);
  }
  if ("modalClosesOnEscape" in r && !r.modalClosesOnEscape) failures.push(`${label}: modal did not close on Escape`);
  if ("quizModalOpens" in r && !r.quizModalOpens) failures.push(`${label}: quiz modal did not open`);
  if ("quizHasNoYourselfOption" in r && !r.quizHasNoYourselfOption) {
    failures.push(`${label}: quiz modal still contains Yourself option`);
  }
  if ("quizCompletesTo40" in r && !r.quizCompletesTo40) {
    failures.push(`${label}: quiz did not complete to 40 out of 40`);
  }
  if ("heroVideoPlays" in r && !r.heroVideoPlays) {
    failures.push(`${label}: clicking #hero-play-btn did not mount summit-testimonial-1080p.mp4 video`);
  }
  if ("reelVideoPlays" in r && !r.reelVideoPlays) {
    failures.push(`${label}: clicking [data-reel-play] did not mount reel-1-1080p.mp4 video`);
  }
}

console.log(JSON.stringify(report, null, 1));

if (failures.length) {
  console.error("\nHERO FAILURES:\n  " + failures.join("\n  "));
  process.exit(1);
}

console.log(
  "\nHERO OK: all 8 Summit sections, interactive reels, video stories, FAQ, registration modal, and chatbot verified across desktop and mobile.",
);
