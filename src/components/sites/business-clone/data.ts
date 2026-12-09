export type ProofCardItem = {
  id: string;
  name: string;
  role: string;
  quote: string;
  badge: string;
  plateTitle: string;
  plateSubtitle: string;
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
  logoSrc?: string;
  videoIndex?: number;
};

export const CLONE_HERO = {
  pill: "FOR FOUNDERS & LEADERS READY TO SCALE BEYOND DAILY FIREFIGHTING",
  headlineLead: "Install the systems that make your best people ",
  headlineAccent: "stay — and take decisions without depending on you.",
  authorityPrefix: "Shaped over 18+ years inside ",
  authorityBrands: ["Hyatt", "Qatar Airways", "Hard Rock Hotel India", "SCI Hospital"],
  authoritySuffix: " — building standards that hold without daily supervision.",
  authorityLogos: [
    { name: "Hyatt Hotels", src: "/logos/hyatt-hotels.png" },
    { name: "Qatar Airways", src: "/logos/qatar-airways.png" },
    { name: "Hard Rock Hotel India", src: "/logos/hard-rock-cafe.png" },
    { name: "SCI International Hospital", src: "/logos/sci-international-hospital.png" },
  ],
  videoTitle: "Why strong teams stall — and how operational diagnosis fixes it",
  ctaLabel: "Apply For A Private Consultation",
  ctaCaption: "Pick a preferred time window. Reply confirmed within two business days.",
} as const;

export const CLONE_MARQUEE = {
  label: "SYSTEMS & SERVICE EXPERIENCE SHAPED INSIDE",
} as const;

export const CLONE_PROOF = {
  headline: "Real Leaders. Real Organizations That Built Systems That Hold.",
  cards: [
    {
      id: "anit-shakya",
      name: "Anit Shakya",
      role: "Public Speaking Cohort • The Bookwishes Club",
      quote:
        "Attending the public speaking classes at The Bookwishes Club has been a transformative experience. The structured sessions and practical exercises built genuine confidence in the room.",
      badge: "5.0 ★ Verified Google Review",
      plateTitle: "ANIT SHAKYA",
      plateSubtitle: "Public Speaking Cohort • Kathmandu Valley",
      ctaLabel: "Read review on Google",
      ctaHref: "https://share.google/MNnpINkRvgzdZAJTH",
      external: true,
      videoIndex: 0,
    },
    {
      id: "bivan-tulachan",
      name: "Bivan Tulachan",
      role: "Communication & Confidence Program",
      quote:
        "Joining Book Wishes Club has been very rewarding. It sharpened my speaking ability, removed hesitation under pressure, and gave me tools I use every week.",
      badge: "5.0 ★ Verified Google Review",
      plateTitle: "BIVAN TULACHAN",
      plateSubtitle: "Articulation Member • The Bookwishes Club",
      ctaLabel: "Read review on Google",
      ctaHref: "https://share.google/MNnpINkRvgzdZAJTH",
      external: true,
      videoIndex: 1,
    },
    {
      id: "chandani-shah",
      name: "Chandani Shah",
      role: "Self-Development & Executive Presence",
      quote:
        "Joining these sessions was one of the best decisions I have made. Instead of temporary hype, the weekly practice helped me build real, lasting confidence.",
      badge: "5.0 ★ Verified Google Review",
      plateTitle: "CHANDANI SHAH",
      plateSubtitle: "Self-Development Program • Lalitpur",
      ctaLabel: "Read review on Google",
      ctaHref: "https://share.google/MNnpINkRvgzdZAJTH",
      external: true,
      videoIndex: 2,
    },
    {
      id: "nirakar-god",
      name: "Nirakar God",
      role: "Mindset & Leadership Practice",
      quote:
        "After joining I gained clear direction on how to handle complex rooms calmly and communicate with conviction rather than reacting under stress.",
      badge: "5.0 ★ Verified Google Review",
      plateTitle: "NIRAKAR GOD",
      plateSubtitle: "Mindset & Presence Member • Kathmandu",
      ctaLabel: "Read review on Google",
      ctaHref: "https://share.google/MNnpINkRvgzdZAJTH",
      external: true,
    },
    {
      id: "hard-rock-citymall",
      name: "Hard Rock Hotel India & CityMall",
      role: "Hospitality & Commercial Retail Pre-Opening",
      quote:
        "Supported pre-opening readiness, departmental SOPs, and vendor workflows so launch teams executed consistently without constant escalation.",
      badge: "Documented Business Doctor Engagement",
      plateTitle: "HARD ROCK & CITYMALL",
      plateSubtitle: "Pre-Opening SOPs & Operational Readiness",
      ctaLabel: "View Business Consultation",
      ctaHref: "/services/business-consultation#case-studies",
      logoSrc: "/logos/hard-rock-cafe.png",
    },
    {
      id: "siddharth-sci",
      name: "Siddharth Hospitality & SCI Hospital",
      role: "Multi-Unit Operations & Leadership Alignment",
      quote:
        "Installed clear decision rights, patient-flow and property handoffs, and weekly accountability rhythms across department heads.",
      badge: "Documented Enterprise & Leadership Work",
      plateTitle: "SIDDHARTH & SCI HOSPITAL",
      plateSubtitle: "Departmental Coordination & Role Ownership",
      ctaLabel: "Explore Leaders & Teams",
      ctaHref: "/services/leaders-teams#case-studies",
      logoSrc: "/logos/sci-international-hospital.png",
    },
  ] satisfies ProofCardItem[],
} as const;

export const CLONE_MID_CTA = {
  headline: "Want your best people to stay and run operations without you?",
  ctaLabel: "Apply For A Private Consultation",
  caption: "Pick a preferred time window. Reply confirmed within two business days.",
} as const;

export const CLONE_MEET = {
  eyebrow: "MEET LOKESH ROHILLA",
  headlineLead: "I’m not a motivational speaker. ",
  headlineAccent: "I’ve actually built the systems.",
  bioParagraph:
    "Over eighteen years in international hospitality with Hyatt International and Qatar Airways in Dubai, leading pre-opening systems for Hard Rock Hotel India, CityMall, Quick Service Restaurants, a meat processing plant, and SCI International Hospital in Delhi—I learned that organizations rarely fail from lack of effort. Since 2021, I have led Business Doctor for enterprise turnarounds alongside The Bookwishes Club (4.6★ across 318+ Google reviews).",
  quoteLead:
    "Behtareen log sirf salary se nahi rukte, unhe clarity aur system rokta hai. ",
  quoteAccent: "Diagnosis before prescription.",
  portraitAlt: "Lokesh Rohilla, founder of Business Doctor and The Bookwishes Club",
} as const;

export const CLONE_FINAL_CTA = {
  headline:
    "Your business should grow without costing you your best people—or your freedom.",
  ctaLabel: "Apply For A Private Consultation",
} as const;

export function resolveYouTubeEmbed(rawUrl?: string): {
  embedUrl: string;
  isDirectVideo: boolean;
} | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.includes("youtube.com")) {
      const shorts = parsed.pathname.match(/^\/shorts\/([^/?]+)/);
      const v = shorts?.[1] || parsed.searchParams.get("v");
      if (v) {
        return {
          embedUrl: `https://www.youtube-nocookie.com/embed/${v}?rel=0&autoplay=1&playsinline=1`,
          isDirectVideo: false,
        };
      }
      if (parsed.pathname.startsWith("/embed/")) {
        return {
          embedUrl: `${trimmed}${trimmed.includes("?") ? "&" : "?"}rel=0&autoplay=1&playsinline=1`,
          isDirectVideo: false,
        };
      }
    }
    if (parsed.hostname === "youtu.be") {
      const id = parsed.pathname.slice(1).split("/")[0];
      if (id) {
        return {
          embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1&playsinline=1`,
          isDirectVideo: false,
        };
      }
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      if (id && /^\d+$/.test(id)) {
        return {
          embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1`,
          isDirectVideo: false,
        };
      }
    }
  } catch {
    // Fall through to direct file check
  }

  return {
    embedUrl: trimmed,
    isDirectVideo: /\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed),
  };
}
