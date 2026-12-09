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
  pill: "BUSINESS DOCTOR & THE BOOKWISHES CLUB • LOKESH ROHILLA",
  headlineLead: "Diagnosis before prescription: build systems that scale ",
  headlineAccent: "without heroics or founder bottlenecks.",
  authorityPrefix: "Built across 18+ years inside ",
  authorityBrands: ["Hyatt", "Qatar Airways", "Hard Rock Hotel India", "SCI Hospital"],
  authoritySuffix:
    "—bringing zero-ambiguity hospitality standards across business consulting, turnarounds, and executive communication.",
  authorityLogos: [
    { name: "Hyatt Hotels", src: "/logos/hyatt-hotels.png" },
    { name: "Qatar Airways", src: "/logos/qatar-airways.png" },
    { name: "Hard Rock Hotel India", src: "/logos/hard-rock-cafe.png" },
    { name: "SCI International Hospital", src: "/logos/sci-international-hospital.png" },
  ],
  videoTitle: "Diagnosis before prescription — Listen. Understand. Simplify. Transform.",
  ctaLabel: "Work With Lokesh",
  ctaCaption: "Bring the problem as it actually is. Response within two business days.",
} as const;

export const CLONE_MARQUEE = {
  label: "ORGANIZATIONS LOKESH HAS WORKED WITH",
} as const;

export const CLONE_PROOF = {
  headline: "Words From People & Organizations I've Worked With",
  cards: [
    {
      id: "anit-shakya",
      name: "Anit Shakya",
      role: "Public Speaking Cohort • The Bookwishes Club",
      quote:
        "Attending the public speaking classes at The Bookwishes Club has been a transformative experience! The sessions are well-structured, engaging, and full of practical exercises that really helped boost my confidence.",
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
      role: "Club Member • The Bookwishes Club",
      quote:
        "Joining Book Wishes Club has been very rewarding. It improved my speaking ability and made me more confident. The classes are fun and encouraging, and the instructors are very helpful and friendly.",
      badge: "5.0 ★ Verified Google Review",
      plateTitle: "BIVAN TULACHAN",
      plateSubtitle: "Communication Member • The Bookwishes Club",
      ctaLabel: "Read review on Google",
      ctaHref: "https://share.google/MNnpINkRvgzdZAJTH",
      external: true,
      videoIndex: 1,
    },
    {
      id: "chandani-shah",
      name: "Chandani Shah",
      role: "Self-Development Program • Lalitpur",
      quote:
        "I am truly grateful for the incredible classes. Joining these sessions was one of the best decisions I have made and now, I am proud to say I have gained real confidence.",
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
      role: "Mindset & Leadership • Kathmandu Valley",
      quote:
        "After joining I have a clear vision about what it takes to be a successful person who is able to handle any situation. I genuinely suggest people to be a member of Bookwishes Club.",
      badge: "5.0 ★ Verified Google Review",
      plateTitle: "NIRAKAR GOD",
      plateSubtitle: "Mindset & Presence Member • The Bookwishes Club",
      ctaLabel: "Read review on Google",
      ctaHref: "https://share.google/MNnpINkRvgzdZAJTH",
      external: true,
    },
    {
      id: "hard-rock-citymall",
      name: "Hard Rock Hotel India & CityMall",
      role: "Hospitality Launch & Commercial Retail Pre-Opening",
      quote:
        "Supported the launch and service systems for the first Hard Rock Hotel in India alongside pre-opening operational architecture, tenant coordination workflows, and SOPs at CityMall.",
      badge: "Documented Business Doctor Engagement",
      plateTitle: "HARD ROCK & CITYMALL",
      plateSubtitle: "Pre-Opening Architecture & Service SOPs",
      ctaLabel: "Explore Business Doctor",
      ctaHref: "/services/business-consultation#case-studies",
      logoSrc: "/logos/hard-rock-cafe.png",
    },
    {
      id: "siddharth-sci",
      name: "SCI International Hospital & Siddharth Hospitality",
      role: "Healthcare Operations & Multi-Unit Leadership",
      quote:
        "Guided patient-journey handoffs, departmental coordination, and administrative accountability at SCI International Hospital in Delhi alongside hospitality systems for Siddharth Hospitality.",
      badge: "Enterprise Operations & Leadership",
      plateTitle: "SCI HOSPITAL & SIDDHARTH",
      plateSubtitle: "Patient Flow, Hospitality SOPs & Accountability",
      ctaLabel: "Explore Leaders & Teams",
      ctaHref: "/services/leaders-teams#overview",
      logoSrc: "/logos/sci-international-hospital.png",
    },
  ] satisfies ProofCardItem[],
} as const;

export const CLONE_MID_CTA = {
  headline: "Find out what is actually slowing your organization down.",
  ctaLabel: "Work With Lokesh",
  caption: "Start with a diagnostic conversation or take the 3-minute Business Health Check.",
} as const;

export const CLONE_MEET = {
  eyebrow: "MEET LOKESH ROHILLA • BUSINESS DOCTOR",
  headlineLead: "More than eighteen years of experience. ",
  headlineAccent: "A perspective built inside real operations.",
  bioParagraph:
    "Lokesh Rohilla started in international aviation and luxury hospitality with Hyatt International and Qatar Airways in Dubai—an industry that does not tolerate ambiguity. He went on to lead pre-opening systems for Hard Rock Hotel India, CityMall, Quick Service Restaurants, a meat processing facility, and SCI International Hospital in Delhi. Since 2021, he has led Business Doctor alongside The Bookwishes Club in Lalitpur and New Delhi (4.6★ across 318+ Google reviews).",
  quoteLead:
    "Organizations rarely stall from lack of effort. They stall because solutions get chosen before anyone agrees on the problem. ",
  quoteAccent: "Clarity before prescription, every time.",
  portraitAlt: "Lokesh Rohilla, founder of Business Doctor and The Bookwishes Club",
} as const;

export const CLONE_FINAL_CTA = {
  headline: "Start with the problem as it actually is.",
  subtext:
    "Bring the situation as it actually is—not as it has been described to you. The first conversation sets the right order: Listen, Understand, Simplify, Transform.",
  ctaLabel: "Work With Lokesh",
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
