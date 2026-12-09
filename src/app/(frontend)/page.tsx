import { ClonedLandingPage } from "@/components/sites/business-clone/landing-page";
import { getSiteSettings, resolveMediaUrl } from "@/lib/cms";

export const dynamic = "force-dynamic";
export const revalidate = 0;

/**
 * HOMEPAGE
 * Cloned direct-response conversion layout modeled on business.kishorechainani.com
 * using Lokesh Rohilla's real experience, client marks, Google reviews, and Payload CMS leads.
 */
export default async function HomePage() {
  const settings = await getSiteSettings();

  const heroArtworkSrc = resolveMediaUrl(
    settings.heroPortrait,
    settings.heroArtworkUrl,
    "/hero-artwork.jpg",
  );

  const meetPortraitSrc = resolveMediaUrl(
    settings.hungerPortrait,
    settings.hungerPortraitUrl,
    "/hero-artwork.jpg",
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
    <ClonedLandingPage
      heroArtworkSrc={heroArtworkSrc}
      heroVideoUrl={settings.hungerVideoUrl || undefined}
      meetPortraitSrc={meetPortraitSrc}
      videoOverrides={videoOverrides}
    />
  );
}
