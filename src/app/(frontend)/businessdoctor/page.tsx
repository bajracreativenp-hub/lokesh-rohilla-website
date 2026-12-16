import type { Metadata } from "next";

import { HERO_VIDEO_1080P_URL } from "@/components/sites/summit-landing/data";
import { SummitLandingPage } from "@/components/sites/summit-landing/landing-page";
import { getSiteSettings, resolveMediaUrl } from "@/lib/cms";
import { SITE_DESCRIPTION } from "@/lib/content";
import { SITE_ORIGIN } from "@/lib/site";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  alternates: {
    canonical: `${SITE_ORIGIN}/businessdoctor`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_ORIGIN}/businessdoctor`,
    siteName: "Lokesh Rohilla",
    title: "Lokesh Rohilla | Business Consultant, Mentor, Transformation Leader",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Lokesh Rohilla — Business Consultant, Mentor, Transformation Leader",
      },
    ],
  },
};

/**
 * BUSINESS DOCTOR LANDING PAGE (/businessdoctor)
 * Remodeled 3-Day Business Summit editorial landing page for Lokesh Rohilla
 * with seats-remaining tracker, interactive diagnostic reels, video stories carousel,
 * Summit Q&A accordion, registration modal wired to Payload leads, and assistant.
 */
export default async function BusinessDoctorLandingPage() {
  const settings = await getSiteSettings();

  const heroArtworkSrc = resolveMediaUrl(
    settings.heroPortrait,
    settings.heroArtworkUrl,
    "/videos/summit-testimonial-cover.jpg",
  );

  const meetPortraitSrc = "/lokesh-about.jpg";

  const videoOverrides = [
    {
      label: settings.testimonialOneTitle || undefined,
      src: resolveMediaUrl(settings.testimonialOneThumb, undefined, "") || undefined,
      videoUrl: settings.testimonialOneUrl || undefined,
    },
    {
      label: settings.testimonialTwoTitle || undefined,
      src: resolveMediaUrl(settings.testimonialTwoThumb, undefined, "") || undefined,
      videoUrl: settings.testimonialTwoUrl || undefined,
    },
    {
      label: settings.testimonialThreeTitle || undefined,
      src: resolveMediaUrl(settings.testimonialThreeThumb, undefined, "") || undefined,
      videoUrl: settings.testimonialThreeUrl || undefined,
    },
  ];

  return (
    <>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height={1}
          width={1}
          style={{ display: "none" }}
          alt=""
          src="https://www.facebook.com/tr?id=1623016966249506&ev=Landing%20Page&noscript=1"
        />
      </noscript>
      <SummitLandingPage
        heroArtworkSrc={heroArtworkSrc}
        heroVideoUrl={settings.hungerVideoUrl || HERO_VIDEO_1080P_URL}
        meetPortraitSrc={meetPortraitSrc}
        videoOverrides={videoOverrides}
      />
    </>
  );
}
