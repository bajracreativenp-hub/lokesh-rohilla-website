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

  const meetPortraitSrc = resolveMediaUrl(
    settings.hungerPortrait,
    settings.hungerPortraitUrl,
    "/lokesh-hunger.png",
  );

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
      heroVideoUrl={settings.hungerVideoUrl || "/videos/summit-testimonial.mp4"}
      meetPortraitSrc={meetPortraitSrc}
      videoOverrides={videoOverrides}
    />
  );
}
