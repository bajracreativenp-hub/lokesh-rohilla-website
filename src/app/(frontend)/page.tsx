import { HERO_VIDEO_1080P_URL } from "@/components/sites/summit-landing/data";
import { SummitLandingPage } from "@/components/sites/summit-landing/landing-page";
import { getSiteSettings, resolveMediaUrl } from "@/lib/cms";

export const dynamic = "force-dynamic";
export const revalidate = 0;

/**
 * HOMEPAGE
 * Remodeled 3-Day Business Summit editorial landing page for Lokesh Rohilla
 * with live countdown, interactive diagnostic reels, video stories carousel,
 * Summit Q&A accordion, registration modal wired to Payload leads, and assistant.
 */
export default async function HomePage() {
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
    <SummitLandingPage
      heroArtworkSrc={heroArtworkSrc}
      heroVideoUrl={settings.hungerVideoUrl || HERO_VIDEO_1080P_URL}
      meetPortraitSrc={meetPortraitSrc}
      videoOverrides={videoOverrides}
    />
  );
}
