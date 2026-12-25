export type ReelCategory = "all" | "systems" | "leadership";

export type ReelItem = {
  id: string;
  index: string;
  category: Exclude<ReelCategory, "all">;
  categoryLabel: string;
  duration: string;
  speakerName: string;
  speakerRole: string;
  title: string;
  desc: string;
  queueSummary: string;
  imageSrc: string;
  videoSrc: string;
};

export type VideoStoryItem = {
  id: string;
  badge: string;
  orgLabel: string;
  title: string;
  summary: string;
  imageSrc: string;
  videoSrc: string;
  alt: string;
  facebookUrl: string;
  shareUrl: string;
  videoIndex?: number;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const WHATSAPP_CONTACT_URL =
  "https://wa.me/9779714639963?text=Hi%20Lokesh%20Sir%2C%20I%27d%20like%20to%20inquire%20about%20the%203-Day%20Business%20Summit.";

export const WHATSAPP_DAILY_UPDATES_GROUP_URL =
  "https://chat.whatsapp.com/CyLdP3edMCWL8iU4S1f9Ug?s=cl&p=a&iam=2";

export const HERO_VIDEO_1080P_URL =
  "https://8wfwi1opw20nxlru.public.blob.vercel-storage.com/videos/summit-testimonial-1080p.mp4";

export const SUMMIT_EVENT = {
  eyebrow: "3-Days Business Growth Summit",
  dates: "Magh 15, 16 & 17",
  venue: "Crowne Plaza Kathmandu Pulchowk by IHG",
  targetIso: "2027-01-29T09:00:00+05:45",
  headlineLine1: "3-Days Business Growth Summit",
  headlineLine2: "Build systems that scale without",
  rotatingPhrases: [
    "Founder Dependency.",
    "Daily Firefighting.",
    "Constant Micromanagement.",
    "Operational Chaos.",
    "Owner Burnout.",
  ],
  ledePrefix: "Join Business Doctor ",
  ledeStrong: "Lokesh Rohilla",
  ledeSuffix:
    " live at Crowne Plaza Kathmandu Pulchowk by IHG on Magh 15, 16 & 17 for three intensive days of operational diagnosis, systems architecture, and leadership alignment.",
  briefingDuration: "06:44",
} as const;

export const REEL_TABS: { id: ReelCategory; label: string }[] = [
  { id: "all", label: "All Reels (4)" },
  { id: "systems", label: "Systems & Ops (2)" },
  { id: "leadership", label: "Leadership (2)" },
];

export const OFFICE_DETAILS = {
  officeName: "Business Doctor Office",
  address: "Khumaltar Height, Civil Homes, Phase IV, Lalitpur",
  summitVenue: "Crowne Plaza Kathmandu Pulchowk by IHG, Lalitpur",
  phoneDisplay: "+977 971-4639963",
  phoneHref: "tel:+9779714639963",
  email: "connect@lokeshrohilla.com",
  hours: "Mon – Sat • 10:00 AM – 6:00 PM NST",
  mapsDirectionsUrl: "https://share.google/MNnpINkRvgzdZAJTH",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=The+Bookwishes+Club+Mahalaxmisthan+Lalitpur+Nepal&t=&z=16&ie=UTF8&iwloc=&output=embed",
} as const;

export const REEL_ITEMS: ReelItem[] = [
  {
    id: "reel-360-transformation",
    index: "01",
    category: "systems",
    categoryLabel: "Systems & Ops",
    duration: "01:00",
    speakerName: "Mandip Bhusal",
    speakerRole: "Managing Director, Healthy Home",
    title: "360° Business Transformation (20x Growth)",
    desc: "How Healthy Home achieved 20x sales growth in 6 months through complete operational transformation.",
    queueSummary: "Healthy Home's 20x sales growth through 360-degree business transformation.",
    imageSrc: "/videos/reel-1-cover.jpg",
    videoSrc:
      "https://8wfwi1opw20nxlru.public.blob.vercel-storage.com/videos/reel-1-1080p.mp4",
  },
  {
    id: "reel-marketing-growth",
    index: "02",
    category: "leadership",
    categoryLabel: "Leadership",
    duration: "00:53",
    speakerName: "Christine Gyawali",
    speakerRole: "Digital Marketing Manager",
    title: "Marketing That Drives Growth",
    desc: "Aligning the marketing team at 100% effort with clear execution metrics and ownership.",
    queueSummary: "Building focused marketing execution with complete team ownership.",
    imageSrc: "/videos/reel-2-cover.jpg",
    videoSrc:
      "https://8wfwi1opw20nxlru.public.blob.vercel-storage.com/videos/reel-2-1080p.mp4",
  },
  {
    id: "reel-structured-operations",
    index: "03",
    category: "systems",
    categoryLabel: "Systems & Ops",
    duration: "01:28",
    speakerName: "Laxmi Rokaya",
    speakerRole: "Operation Manager & Franchise Head",
    title: "Structured Operations. Zero Chaos.",
    desc: "Replacing centralized bottlenecks with documented, scalable franchise SOPs.",
    queueSummary: "Decentralizing franchise workflows into repeatable daily operations.",
    imageSrc: "/videos/reel-3-cover.jpg",
    videoSrc:
      "https://8wfwi1opw20nxlru.public.blob.vercel-storage.com/videos/reel-3-1080p.mp4",
  },
  {
    id: "reel-owner-to-team",
    index: "04",
    category: "leadership",
    categoryLabel: "Leadership",
    duration: "00:59",
    speakerName: "Mandip Bhusal",
    speakerRole: "Managing Director, Healthy Home",
    title: "From Owner-Dependent To Team-Led",
    desc: "Overcoming hesitation about hiring a business consultant and building an autonomous leadership team.",
    queueSummary: "Shifting from owner-dependent firefighting to team-led accountability.",
    imageSrc: "/videos/reel-4-cover.jpg",
    videoSrc:
      "https://8wfwi1opw20nxlru.public.blob.vercel-storage.com/videos/reel-4-1080p.mp4",
  },
];

export const VIDEO_STORIES: VideoStoryItem[] = [
  {
    id: "fb-story-1",
    badge: "Business Systems",
    orgLabel: "Business Doctor • Client Story",
    title: "Breaking the Always-Present Founder Mindset",
    summary:
      "\"We usually have a mindset that we need to be always present in the business. Now I understood the foundational requirements to build systems that run without me.\"",
    imageSrc: "/videos/fb-story-1.jpg",
    videoSrc: "/videos/stories/fb-story-1.mp4",
    alt: "Client testimonial on moving beyond founder dependence",
    facebookUrl:
      "https://www.facebook.com/business.doctor22/videos/-we-usually-have-a-mindset-that-we-need-to-be-always-present-in-the-business-now/1360068762796170/",
    shareUrl: "https://www.facebook.com/share/v/1JbS21ydwB/",
  },
  {
    id: "fb-story-2",
    badge: "Execution & Action",
    orgLabel: "Business Doctor • Client Story",
    title: "Ending Procrastination on Business Systems",
    summary:
      "\"Despite knowing I have to take action, I used to procrastinate creating systems in my business. Now I have a clear roadmap to implement immediately.\"",
    imageSrc: "/videos/fb-story-2.jpg",
    videoSrc: "/videos/stories/fb-story-2.mp4",
    alt: "Client testimonial on taking decisive action to build business systems",
    facebookUrl:
      "https://www.facebook.com/business.doctor22/videos/-despite-knowing-i-have-to-take-action-i-used-to-procrastinate-creating-the-syst/1153053643156722/",
    shareUrl: "https://www.facebook.com/share/v/1DpBxiPSXR/",
  },
  {
    id: "fb-story-3",
    badge: "Systems Architecture",
    orgLabel: "Business Doctor • Client Story",
    title: "The Correct Pathway to a Systematic Business",
    summary:
      "\"Now I have understood the power of having a system in business and I know the exact pathway to building a systematic organization.\"",
    imageSrc: "/videos/fb-story-3.jpg",
    videoSrc: "/videos/stories/fb-story-3.mp4",
    alt: "Client testimonial on building a systematic business",
    facebookUrl:
      "https://www.facebook.com/business.doctor22/videos/-now-i-have-understood-the-power-of-having-a-system-in-business-and-also-i-know-/1229832382524778/",
    shareUrl: "https://www.facebook.com/share/v/19x86tVx7v/",
  },
  {
    id: "fb-story-4",
    badge: "Executive Training",
    orgLabel: "Rajendra Thanju • Consultant",
    title: "The Best Business Training I Have Attended",
    summary:
      "\"It was the best training that I have attended in my life so far\" — Rajendra Thanju shares why practical frameworks outperform generic seminars.",
    imageSrc: "/videos/fb-story-4.jpg",
    videoSrc: "/videos/stories/fb-story-4.mp4",
    alt: "Rajendra Thanju testimonial on Business Doctor training",
    facebookUrl:
      "https://www.facebook.com/business.doctor22/videos/-it-was-the-best-training-that-i-have-attended-in-my-life-so-far-rajendra-thanju/1201556158559917/",
    shareUrl: "https://www.facebook.com/share/v/1M1XSpjDUi/",
  },
  {
    id: "fb-story-5",
    badge: "5–10 Year Growth",
    orgLabel: "Santosh Chettri • Reach Hospitality",
    title: "Guidance & Coaching for 5–10 Year Growth",
    summary:
      "\"Entrepreneurs need guidance, booster classes, and coaching to grow consistently over the next 5 to 10 years.\"",
    imageSrc: "/videos/fb-story-5.jpg",
    videoSrc: "/videos/stories/fb-story-5.mp4",
    alt: "Santosh Chettri testimonial on long-term entrepreneurial coaching",
    facebookUrl:
      "https://www.facebook.com/business.doctor22/videos/-entrepreneurs-need-guidance-booster-classes-and-coaching-to-grow-in-the-next-51/1489041309217268/",
    shareUrl: "https://www.facebook.com/share/v/1CNsMox52P/",
  },
  {
    id: "fb-story-6",
    badge: "Implementation Clarity",
    orgLabel: "Business Doctor • Summit Participant",
    title: "From Knowing Concepts to Crystal-Clear Action",
    summary:
      "\"I always knew the concepts, but didn't know how to implement them. Now I have crystal-clear clarity to take action!\"",
    imageSrc: "/videos/fb-story-6.jpg",
    videoSrc: "/videos/stories/fb-story-6.mp4",
    alt: "Participant testimonial on turning concepts into implementation clarity",
    facebookUrl: "https://www.facebook.com/reel/793294376489227/",
    shareUrl: "https://www.facebook.com/share/v/1dkwGh6M8e/",
  },
  {
    id: "fb-story-7",
    badge: "Operational Reset",
    orgLabel: "Shree • Business Owner",
    title: "Transforming My Business the Right Way",
    summary:
      "\"I realized how many wrong practices I had been following, and now I'm transforming my business the right way.\"",
    imageSrc: "/videos/fb-story-7.jpg",
    videoSrc: "/videos/stories/fb-story-7.mp4",
    alt: "Business owner testimonial on fixing operational habits",
    facebookUrl: "https://www.facebook.com/reel/1131134472303045/",
    shareUrl: "https://www.facebook.com/share/v/1AHL8CepHj/",
  },
  {
    id: "fb-story-8",
    badge: "Operations & Management",
    orgLabel: "Business Doctor • Ongoing Consulting",
    title: "Hands-On Guidance Across Every Department",
    summary:
      "\"He's guiding us in the operational and management departments — still consulting us every step of the way.\"",
    imageSrc: "/videos/fb-story-8.jpg",
    videoSrc: "/videos/stories/fb-story-8.mp4",
    alt: "Client testimonial on hands-on operational and management consulting",
    facebookUrl: "https://www.facebook.com/reel/1504821554223057/",
    shareUrl: "https://www.facebook.com/share/v/1TSKV7MHZF/",
  },
  {
    id: "fb-story-9",
    badge: "Founder Journey",
    orgLabel: "Business Doctor • Client Outcome",
    title: "Helping Founders Turn Learning Into Action",
    summary:
      "\"We didn't know anything about business\" — how structured mentorship turned uncertainty into disciplined execution.",
    imageSrc: "/videos/fb-story-9.jpg",
    videoSrc: "/videos/stories/fb-story-9.mp4",
    alt: "Founder testimonial on turning learning into business action",
    facebookUrl: "https://www.facebook.com/reel/3136326826532692/",
    shareUrl: "https://www.facebook.com/share/v/1FJ6zD9kV6/",
  },
  {
    id: "fb-story-10",
    badge: "From Zero to Scale",
    orgLabel: "Business Doctor • Client Story",
    title: "From Zero Background to a Structured Company",
    summary:
      "\"We came from zero. No background. No experience. Just a dream.\" Building durable systems from the ground up.",
    imageSrc: "/videos/fb-story-10.jpg",
    videoSrc: "/videos/stories/fb-story-10.mp4",
    alt: "Entrepreneur testimonial on building a business from zero",
    facebookUrl: "https://www.facebook.com/reel/1243496810891733/",
    shareUrl: "https://www.facebook.com/share/v/1ASxEdd4Li/",
  },
  {
    id: "fb-story-11",
    badge: "CEO Testimonial",
    orgLabel: "Bhuwal Paudel • CEO, Kalpa Internet Venture",
    title: "Real Stories. Real Transformations.",
    summary:
      "Bhuwal Paudel, CEO of Kalpa Internet Venture, shares how Business Doctor transformed leadership clarity and execution.",
    imageSrc: "/videos/fb-story-11.jpg",
    videoSrc: "/videos/stories/fb-story-11.mp4",
    alt: "Bhuwal Paudel CEO of Kalpa Internet Venture testimonial",
    facebookUrl: "https://www.facebook.com/reel/1930403191029481/",
    shareUrl: "https://www.facebook.com/share/v/1KbFdFPpgX/",
  },
];

export const FOUNDER_SECTION = {
  eyebrow: "Meet Lokesh Rohilla • Business Doctor",
  headlineLead: "More than nineteen years of experience. ",
  headlineAccent: "A perspective built inside real operations.",
  bio: "Lokesh Rohilla started in international aviation and luxury hospitality with Hyatt International and Qatar Airways in Dubai—an industry that does not tolerate ambiguity. He went on to lead pre-opening systems for Hard Rock Hotel India, CityMall, Quick Service Restaurants, a meat processing facility, and SCI International Hospital in Delhi. Since 2021, he has led Business Doctor—helping founders and leadership teams replace guesswork with durable operating systems.",
  quoteLead:
    "Organizations rarely stall from lack of effort. They stall because solutions get chosen before anyone agrees on the problem. ",
  quoteAccent: "Clarity before prescription, every time.",
  stats: [
    { value: "19+ Years", label: "Aviation, hospitality & consulting leadership" },
    { value: "10+ Sectors", label: "Pre-opening, turnaround & scaling SOPs" },
  ],
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "1. Who is this programme designed for?",
    answer:
      "This programme is designed for existing business owners and entrepreneurs who want to improve sales, strengthen their teams, streamline operations, and scale their businesses.",
  },
  {
    id: "faq-2",
    question: "2. What will I learn during the three days?",
    answer:
      "You will learn practical strategies for sales and marketing, team management, business systems, financial management, and sustainable business growth.",
  },
  {
    id: "faq-3",
    question: "3. Is this a motivational seminar or a practical business programme?",
    answer:
      "This is a practical business transformation programme focused on actionable strategies and frameworks that you can implement in your own business.",
  },
  {
    id: "faq-4",
    question: "4. Is this programme suitable for my industry and business size?",
    answer:
      "Yes. The programme focuses on fundamental business growth and management principles applicable across different industries and business sizes.",
  },
  {
    id: "faq-5",
    question: "5. What is the investment for the programme?",
    answer:
      "The regular investment is Rs. 59,999 + VAT. An exclusive early-bird investment of Rs. 29,999 + VAT is available for the first 25 participants.",
  },
  {
    id: "faq-6",
    question: "6. Do I need to pay the full investment upfront?",
    answer:
      "No. You can reserve your seat with Rs. 4,999 and pay the remaining balance when joining the programme. If you choose not to continue after your complimentary demo session, your reservation is covered by our 100% full refund guarantee—no questions asked.",
  },
  {
    id: "faq-7",
    question: "7. Can I experience the programme before committing fully?",
    answer:
      "Yes. Once you reserve your seat with Rs. 4,999, you gain access to a complimentary 45-minute physical demo session with Lokesh Rohilla at the Business Doctor office on scheduled demo Saturdays (demo sessions are hosted on select Saturdays, not every Saturday). If you choose not to continue after the demo, you receive a 100% full refund of your reservation amount—no questions asked.",
  },
  {
    id: "faq-8",
    question: "8. Will this programme guarantee business growth?",
    answer:
      "The programme equips you with practical strategies, tools, and frameworks to improve your business. Your results depend on your business circumstances and how effectively you implement the learning.",
  },
];

export const CHAT_QUICK_ANSWERS: Record<string, string> = {
  "Programme Investment":
    "Regular investment is Rs. 59,999 + VAT. Early-bird offer is Rs. 29,999 + VAT for the first 25 participants — reserve your seat with Rs. 4,999.",
  "Complimentary Demo":
    "After reserving your seat with Rs. 4,999, attend a complimentary 45-minute demo session with Lokesh Rohilla on a scheduled demo Saturday. 100% full refund guarantee, no questions asked, if you choose not to continue.",
  "Office & WhatsApp":
    "Business Doctor Office: Khumaltar Height, Civil Homes, Phase IV, Lalitpur. WhatsApp or call us directly at +977 971-4639963.",
};

const NEPAL_MOBILE_RE = /^9[678]\d{8}$/;
const NEPAL_LANDLINE_RE = /^(1\d{7}|[2-9]\d{6})$/;

/**
 * Validates and normalizes a Nepali phone number with the +977 country code.
 * Accepts mobile (+977 96/97/98XXXXXXXX) and Nepal landlines (+977 1XXXXXXX / 2-9XXXXXX).
 * Rejects missing +977 or foreign country codes.
 */
export function normalizeNepaliPhone(raw: string): string | null {
  const compact = raw.replace(/[\s()-]+/g, "").trim();
  if (!compact.startsWith("+977")) return null;
  let local = compact.slice(4);
  if (local.startsWith("0")) local = local.slice(1);
  if (!NEPAL_MOBILE_RE.test(local) && !NEPAL_LANDLINE_RE.test(local)) {
    return null;
  }
  return `+977 ${local}`;
}

export function resolveYouTubeEmbed(rawUrl?: string): {
  embedUrl: string;
  isDirectVideo: boolean;
} | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.includes("facebook.com")) {
      return {
        embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(trimmed)}&show_text=false&autoplay=true`,
        isDirectVideo: false,
      };
    }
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
