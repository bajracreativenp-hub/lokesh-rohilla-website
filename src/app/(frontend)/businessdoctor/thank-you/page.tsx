import type { Metadata } from "next";

import { SummitThankYouView } from "@/components/sites/summit-landing/thank-you-view";
import { SITE_ORIGIN } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank You for Registering — 3-Days Business Growth Summit",
  description:
    "Your seat request for Lokesh Rohilla's 3-Days Business Growth Summit has been received. Join our WhatsApp group for daily updates.",
  alternates: {
    canonical: `${SITE_ORIGIN}/businessdoctor/thank-you`,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function BusinessDoctorThankYouPage() {
  return (
    <>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height={1}
          width={1}
          style={{ display: "none" }}
          alt=""
          src="https://www.facebook.com/tr?id=1623016966249506&ev=Booking%20Page&noscript=1"
        />
      </noscript>
      <SummitThankYouView />
    </>
  );
}
