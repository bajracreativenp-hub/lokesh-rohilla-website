import { UNSPLASH } from "@/lib/content";

export type ReelCategory = "all" | "systems" | "leadership";

export type ReelItem = {
  id: string;
  index: string;
  category: Exclude<ReelCategory, "all">;
  categoryLabel: string;
  duration: string;
  title: string;
  desc: string;
  queueSummary: string;
  imageSrc: string;
};

export type VideoStoryItem = {
  id: string;
  badge: string;
  duration: string;
  orgLabel: string;
  title: string;
  summary: string;
  imageSrc: string;
  alt: string;
  videoIndex?: number;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const SUMMIT_EVENT = {
  eyebrow: "3-Day Business Summit",
  dates: "Magh 15, 16 & 17",
  venue: "Kathmandu Marriott Hotel",
  targetIso: "2027-01-29T09:00:00+05:45",
  headlineLead: "3-Day Business Summit: build systems that scale ",
  headlineAccent: "without heroics or founder bottlenecks.",
  ledePrefix: "Join Business Doctor ",
  ledeStrong: "Lokesh Rohilla",
  ledeSuffix:
    " live at Kathmandu Marriott Hotel for three intensive days of operational diagnosis, systems architecture, and leadership alignment.",
  briefingDuration: "02:15",
} as const;

export const EXPERIENCE_ORGS = [
  "Hyatt",
  "Qatar Airways",
  "Delta Logistics",
  "SCI Hospital",
  "CityMall",
  "Hard Rock",
] as const;

export const REEL_TABS: { id: ReelCategory; label: string }[] = [
  { id: "all", label: "All Reels (4)" },
  { id: "systems", label: "Systems & Ops (2)" },
  { id: "leadership", label: "Leadership (2)" },
];

export const REEL_ITEMS: ReelItem[] = [
  {
    id: "reel-founder-heroics",
    index: "01",
    category: "systems",
    categoryLabel: "Systems & Ops",
    duration: "01:24",
    title: "Why Founder Heroics Break Scale",
    desc: "When every escalation routes through one person, growth stalls at the founder's calendar.",
    queueSummary: "Eliminating single-point bottlenecks in multi-unit operations.",
    imageSrc: `${UNSPLASH}1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80`,
  },
  {
    id: "reel-aviation-handoffs",
    index: "02",
    category: "leadership",
    categoryLabel: "Leadership",
    duration: "01:48",
    title: "Zero-Ambiguity Handoffs From Aviation",
    desc: "What 18 years in international aviation and luxury hospitality taught me about operational clarity.",
    queueSummary: "Applying Qatar Airways & Hyatt precision to growing teams.",
    imageSrc: `${UNSPLASH}1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80`,
  },
  {
    id: "reel-diagnosis-action",
    index: "03",
    category: "systems",
    categoryLabel: "Systems & Ops",
    duration: "02:05",
    title: "Diagnosis Before Prescription in Action",
    desc: "Why prescribing new software or hiring before mapping the real bottleneck doubles operational friction.",
    queueSummary: "Mapping pre-opening SOPs at Hard Rock Hotel India & CityMall.",
    imageSrc: `${UNSPLASH}1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80`,
  },
  {
    id: "reel-accountability",
    index: "04",
    category: "leadership",
    categoryLabel: "Leadership",
    duration: "01:36",
    title: "Accountability Without Micromanagement",
    desc: "Setting clear departmental ownership across hospital floors and multi-unit hospitality teams.",
    queueSummary: "Lessons from SCI International Hospital administrative turnarounds.",
    imageSrc: `${UNSPLASH}1573164574572-cb89e39749b4?auto=format&fit=crop&w=1200&q=80`,
  },
];

export const VIDEO_STORIES: VideoStoryItem[] = [
  {
    id: "story-hard-rock",
    badge: "Systems & Ops",
    duration: "02:18",
    orgLabel: "Hard Rock Hotel India & CityMall",
    title: "Pre-Opening SOPs That Hold at Scale",
    summary: "Building launch service architecture and tenant workflows from day one.",
    imageSrc: `${UNSPLASH}1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80`,
    alt: "Hard Rock Hotel India and CityMall pre-opening systems",
    videoIndex: 0,
  },
  {
    id: "story-sci-hospital",
    badge: "Enterprise Turnaround",
    duration: "02:04",
    orgLabel: "SCI International Hospital • Delhi",
    title: "Departmental Ownership Without Friction",
    summary: "Streamlining patient-journey handoffs and administrative accountability across teams.",
    imageSrc: `${UNSPLASH}1573164574572-cb89e39749b4?auto=format&fit=crop&w=1200&q=80`,
    alt: "SCI International Hospital leadership turnaround",
    videoIndex: 1,
  },
  {
    id: "story-delta-logistics",
    badge: "Business Doctor",
    duration: "01:55",
    orgLabel: "Delta Logistics • Multi-Unit Ops",
    title: "Removing the Founder Bottleneck",
    summary: "Replacing daily founder escalations with clear decision rights and operating cadence.",
    imageSrc: `${UNSPLASH}1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80`,
    alt: "Lokesh Rohilla executive briefing on founder bottlenecks",
    videoIndex: 2,
  },
  {
    id: "story-hyatt-qatar",
    badge: "Leadership",
    duration: "01:48",
    orgLabel: "Hyatt & Qatar Airways Standards",
    title: "Zero-Ambiguity Service Execution",
    summary: "Translating international aviation and luxury hospitality discipline into everyday business teams.",
    imageSrc: `${UNSPLASH}1621293954908-907159247fc8?auto=format&fit=crop&w=1200&q=80`,
    alt: "Qatar Airways and Hyatt service standards",
  },
];

export const HEALTH_CHECK_STEPS = [
  {
    index: "01",
    title: "Decision Bottlenecks",
    body: "Measure how many daily escalations still require founder approval.",
  },
  {
    index: "02",
    title: "Departmental Handoffs",
    body: "Spot where accountability drops between sales, ops, and delivery.",
  },
  {
    index: "03",
    title: "Scale Readiness",
    body: "Get an immediate operational score and tailored summit track.",
  },
] as const;

export const FOUNDER_SECTION = {
  eyebrow: "04 / Meet The Founder",
  headlineLead: "More than eighteen years of experience. ",
  headlineAccent: "A perspective built inside real operations.",
  bio: "Lokesh Rohilla started in international aviation and luxury hospitality with Hyatt International and Qatar Airways in Dubai—an industry that does not tolerate ambiguity. He went on to lead pre-opening systems for Hard Rock Hotel India, CityMall, Quick Service Restaurants, a meat processing facility, and SCI International Hospital in Delhi. Since 2021, he has led Business Doctor—helping founders and leadership teams replace guesswork with durable operating systems.",
  quoteLead:
    "Organizations rarely stall from lack of effort. They stall because solutions get chosen before anyone agrees on the problem. ",
  quoteAccent: "Clarity before prescription, every time.",
  stats: [
    { value: "18+ Years", label: "Aviation & luxury hospitality leadership" },
    { value: "5+ Sectors", label: "Pre-opening & turnaround SOPs" },
  ],
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-audience",
    question: "Who is the 3-Day Business Summit designed for?",
    answer:
      "It is built for founders, managing directors, and senior operational leaders who want their business to scale through clear systems rather than daily founder heroics.",
  },
  {
    id: "faq-venue",
    question: "Where and when is the event happening?",
    answer:
      "The summit takes place in person on Magh 15, 16 & 17 at Kathmandu Marriott Hotel, running full-day sessions starting at 9:00 AM NST each morning.",
  },
  {
    id: "faq-difference",
    question: "What makes this different from a typical business seminar?",
    answer:
      "There is no generic motivation. Every session focuses on real operational diagnosis, zero-ambiguity SOP design from Hyatt and Qatar Airways, and turnaround playbooks you can implement immediately.",
  },
  {
    id: "faq-team",
    question: "Can I attend with my leadership team or department heads?",
    answer:
      "Yes. Founders often bring their operations leads or department heads so the entire leadership team leaves aligned on decision rights, handoffs, and accountability.",
  },
  {
    id: "faq-register",
    question: "How do I register or inquire about group seats?",
    answer:
      "Click Register Now or email connect@lokeshrohilla.com directly. Our team will confirm seat availability and share the full 3-day schedule and registration details.",
  },
];

export const CHAT_QUICK_ANSWERS: Record<string, string> = {
  "Summit Schedule":
    "Sessions run 9:00 AM – 5:30 PM NST on Magh 15, 16 & 17 covering Diagnosis, Systems Architecture, and Leadership Alignment.",
  "Venue & Dates": "Kathmandu Marriott Hotel, Naxal, Kathmandu on Magh 15, 16 & 17.",
  "Group Seats":
    "Teams of 3+ leaders can reserve adjacent seating. Email connect@lokeshrohilla.com or click Register Now.",
};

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
    // Fall through to direct video URL check
  }

  return {
    embedUrl: trimmed,
    isDirectVideo: /\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed),
  };
}
