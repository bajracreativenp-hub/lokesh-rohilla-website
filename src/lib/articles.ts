import { UNSPLASH } from "@/lib/content";

export type FullEssay = {
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  standfirst: string;
  readTime: string;
  publishedDate: string;
  image: string;
  alt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  takeaways: string[];
  relatedService: {
    label: string;
    href: string;
    summary: string;
  };
};

export const FULL_ESSAYS: FullEssay[] = [
  {
    slug: "diagnosis-before-prescription-why-turnarounds-stall",
    title: "Diagnosis Before Prescription: Why Most Operational Turnarounds Stall in Month Two",
    category: "business-growth",
    categoryLabel: "Business Growth",
    standfirst:
      "Organizations rarely fail from a lack of energy. They stall because a solution was approved and funded before anyone in the room agreed on the root cause.",
    readTime: "6 min read",
    publishedDate: "October 2026",
    image: `${UNSPLASH}1501618669935-18b6ecb13d6d?auto=format&fit=crop&w=1600&q=80`,
    alt: "Desk with notebook, printed workflow notes, and morning daylight",
    sections: [
      {
        heading: "The cost of solving the loudest symptom",
        paragraphs: [
          "Walk into almost any mid-sized company that feels stuck and ask three department heads what is wrong. Sales will say marketing leads are weak. Operations will say sales promises timelines nobody can keep. Finance will say margins are eroding because headcount grew faster than output. None of them are lying, and none of them are naming the root cause.",
          "What usually happens next is predictable. Whichever voice has the founder's ear that quarter wins a budget. A new CRM is purchased, a sales trainer is flown in, or a new reporting layer is added to everyone's Friday afternoon. For three weeks, activity spikes. By week eight, the old friction returns—now accompanied by cynicism toward the next initiative.",
        ],
      },
      {
        heading: "What hospitality teaches about zero-ambiguity systems",
        paragraphs: [
          "International aviation and five-star hospitality are unforgiving classrooms. A flight gate either closes on schedule or it does not; a guest room is either inspected and ready or it is not. When a handoff fails in those environments, nobody blames 'team mindset.' You trace the physical sequence backward until you find the exact step where information disappeared or ownership became optional.",
          "In enterprise consulting across hospitals, shopping malls, retail chains, and manufacturing floors, the exact same principle applies. Operational chaos is almost never a motivation deficit. It is an undesigned handoff between two capable people who hold different definitions of 'done.'",
        ],
      },
      {
        heading: "How to run a real diagnostic before spending a rupee",
        paragraphs: [
          "Before approving any turnaround budget, pause every new prescription for fourteen days and map three things on paper: first, the last five customer or operational failures traced step-by-step without naming individuals; second, every recurring decision that currently requires the founder's personal sign-off; and third, where promises made during the sales process diverge from standard operating capacity.",
          "Once the actual constraint is visible to everyone in the room, half the arguments evaporate on their own. Sequencing becomes obvious, your existing people stop defending turf, and the change you build has a realistic chance of holding six months after the engagement ends.",
        ],
      },
    ],
    takeaways: [
      "Never fund a software tool, reorg, or training seminar until leadership agrees in writing on the root operational constraint.",
      "Trace the last five dropped handoffs physically from customer promise to final delivery—look at the seam between departments, not individuals.",
      "Sequence one structural fix at a time over 90 days rather than launching five parallel initiatives.",
    ],
    relatedService: {
      label: "Explore Business Consultation",
      href: "/services/business-consultation",
      summary: "Learn how Business Doctor runs 2–3 week operational diagnostics and 90-day turnaround sprints.",
    },
  },
  {
    slug: "when-memory-replaces-systems-founder-bottleneck",
    title: "When Memory Replaces Systems: How Founder Dependency Quietly Caps Growth",
    category: "business-growth",
    categoryLabel: "Business Growth",
    standfirst:
      "If a core workflow stops when one specific person takes a week off, you do not have a process—you have a single point of failure wearing a job title.",
    readTime: "5 min read",
    publishedDate: "October 2026",
    image: `${UNSPLASH}1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80`,
    alt: "Two colleagues reviewing printed operational checklists across a table",
    sections: [
      {
        heading: "Heroics look like loyalty until you try to scale",
        paragraphs: [
          "Early-stage companies survive on founder memory and personal heroics. The founder remembers which vendor needs a phone call two days before dispatch, which enterprise client prefers custom invoicing, and how to rescue a delayed order at 8:00 PM. In year two, that attentiveness is why the business survives.",
          "By year five, that exact habit becomes the ceiling on the company. Every new hire learns quickly that the safest move is to check with the founder before acting. Competent managers turn into messengers, and the founder spends ten hours a day answering questions that should have been settled once by a written standard.",
        ],
      },
      {
        heading: "The two-week absence test",
        paragraphs: [
          "A simple diagnostic question separates a system-driven business from a memory-driven one: if you stepped away for fourteen days with no phone access, which specific workflows would stall by Thursday? The honest list is your actual operations roadmap.",
          "Replacing memory does not require a 200-page corporate manual that nobody reads. It requires single-page checklists at the point of work, clear financial and operational thresholds for when a manager must escalate versus decide independently, and a weekly 45-minute scorecard review.",
        ],
      },
      {
        heading: "Building processes your team owns",
        paragraphs: [
          "The most common mistake founders make when documenting SOPs is writing them alone in a closed office and handing them down. Processes written without the people doing the work get ignored within a fortnight.",
          "Have the person running the station draft the five-step checklist, test it with a newer colleague, and refine where confusion appears. When the team authors the standard, they defend it.",
        ],
      },
    ],
    takeaways: [
      "Audit every recurring question that lands on the founder's desk over five business days—each repeat question represents a missing decision rule.",
      "Replace long narrative manuals with one-page checklists and explicit escalation thresholds.",
      "Measure consulting or management success by what runs smoothly when you are not in the room.",
    ],
    relatedService: {
      label: "Explore Business Consultation",
      href: "/services/business-consultation",
      summary: "Remove single points of failure and install repeatable execution rhythms with Business Doctor.",
    },
  },
  {
    slug: "decision-rights-vs-consensus-meetings",
    title: "Cutting the Meeting Load: Why Unclear Decision Rights Create Calendar Bloat",
    category: "leadership",
    categoryLabel: "Leadership",
    standfirst:
      "Most leadership teams do not have a communication problem; they have an ownership problem. When nobody knows who decides, every question becomes a committee.",
    readTime: "7 min read",
    publishedDate: "October 2026",
    image: `${UNSPLASH}1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80`,
    alt: "Quiet modern conference room with natural daylight",
    sections: [
      {
        heading: "Why smart teams drown in status calls",
        paragraphs: [
          "When senior leaders complain about communication inside their organization, their instinct is almost always to add more communication: another weekly sync, a broader CC list, or an all-hands update. Yet calendar bloat is rarely caused by people withholding information. It is caused by unclear decision rights.",
          "When two department heads do not know who holds final authority on pricing exceptions, hiring priorities, or vendor replacements, neither can move alone. So both invite six people into a one-hour meeting to build consensus—not out of collaboration, but out of self-protection.",
        ],
      },
      {
        heading: "Input is not a vote",
        paragraphs: [
          "Healthy leadership teams separate consultation from ownership. The person closest to the operational consequence should be required to gather input from affected peers, state the trade-off plainly, and then make the call—one name next to one outcome.",
          "Writing down a simple Decision Record—what was decided, by whom, why, and what metric would trigger a review in 60 days—eliminates ninety percent of circular follow-up meetings.",
        ],
      },
      {
        heading: "Replacing status marathons with exception reviews",
        paragraphs: [
          "Audit your leadership calendar this week. Cancel any recurring meeting whose sole purpose is reading numbers aloud that everyone could have read in five minutes beforehand.",
          "Keep one disciplined weekly leadership review: 45 minutes, fixed scorecard metrics reviewed in advance, and forty minutes dedicated strictly to solving off-track exceptions and agreeing on concrete seven-day commitments.",
        ],
      },
    ],
    takeaways: [
      "Assign exactly one accountable owner to every core metric and cross-functional workflow—shared ownership means zero ownership.",
      "Separate 'who must be consulted' from 'who makes the final call' so input never turns into committee paralysis.",
      "Keep written one-paragraph decision records so settled trade-offs are not relitigated every month.",
    ],
    relatedService: {
      label: "Explore Leaders & Team Development",
      href: "/services/leaders-teams",
      summary: "Align your management team around role scorecards, clear decision rights, and high-signal communication.",
    },
  },
  {
    slug: "say-the-point-first-structured-speaking-under-pressure",
    title: "Say the Point First: A Framework for Impromptu Speaking in High-Stakes Rooms",
    category: "public-speaking",
    categoryLabel: "Public Speaking",
    standfirst:
      "Spontaneous confidence on stage or in the boardroom does not come from memorizing scripts. It comes from structuring your thought before your first sentence.",
    readTime: "5 min read",
    publishedDate: "November 2026",
    image: `${UNSPLASH}1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80`,
    alt: "Participants seated in a speaking training room",
    sections: [
      {
        heading: "Why memorized scripts collapse under scrutiny",
        paragraphs: [
          "At The Bookwishes Club, professionals often arrive convinced they have a voice problem or a personality problem. Within ten minutes on their feet, it becomes clear they have neither. What they have is a sequencing habit: when put on the spot, they start talking while they are still searching for their conclusion.",
          "Memorizing word-for-word speeches makes stage fright worse, not better. The moment an executive interrupts you on slide two with an unexpected question, the script shatters—and all your mental bandwidth goes into remembering your next line rather than engaging the room.",
        ],
      },
      {
        heading: "The Point–Reason–Evidence–Point structure",
        paragraphs: [
          "Under pressure, clarity comes from reversing how we were taught to write essays in school. Do not build up to your conclusion; lead with it in your very first sentence. State your position plainly, give the single strongest operational reason behind it, anchor it in one concrete example or number, and restate the decision or action required.",
          "Pausing for two full seconds before your first word feels uncomfortably long to the speaker. To the room, those two seconds read as composure and authority.",
        ],
      },
      {
        heading: "Stop filling the silence at the end",
        paragraphs: [
          "Watch experienced leaders lose authority in real time and you will notice a tiny habit: after making a strong, clear point, the room goes quiet while people process it—and the speaker panics, adding a trailing qualifier ('...at least that's one way we could look at it').",
          "Deliver the sentence, land the period, and let the silence do its job.",
        ],
      },
    ],
    takeaways: [
      "Take a deliberate two-second breath before answering tough questions so your first sentence carries your conclusion.",
      "Use the 4-step spine: Point -> Primary Reason -> Concrete Evidence -> Clear Next Step.",
      "Eliminate trailing apologies and filler qualifiers once your core answer is delivered.",
    ],
    relatedService: {
      label: "Explore Self-Development Programs",
      href: "/services/self-development",
      summary: "Practice live public speaking, impromptu Q&A, and executive presence at The Bookwishes Club.",
    },
  },
  {
    slug: "attention-not-mysticism-honest-look-at-focus",
    title: "Sustained Attention vs. Wishful Thinking: What Actually Changes Personal Trajectory",
    category: "mindset-motivation",
    categoryLabel: "Mindset & Motivation",
    standfirst:
      "What you consistently measure and notice, you consistently act on. Separating disciplined cognitive focus from motivational clichés.",
    readTime: "6 min read",
    publishedDate: "November 2026",
    image: `${UNSPLASH}1512820790803-83ca734da794?auto=format&fit=crop&w=1600&q=80`,
    alt: "Hardcover books stacked neatly on a reading table",
    sections: [
      {
        heading: "Separating focus from fantasy",
        paragraphs: [
          "The personal development industry has done real damage by packaging wishful thinking as strategy. Telling ambitious people that visualizing an outcome guarantees its arrival sets them up for quiet shame when reality demands skill, timing, and unglamorous repetition.",
          "Yet throwing out the entire conversation around mindset misses the half that genuinely works: selective attention. Human beings act on what stays at the front of their working memory. When your goals are vague, your attention defaults to whatever notification or minor crisis arrived five minutes ago.",
        ],
      },
      {
        heading: "Why reading and writing sharpen executive judgment",
        paragraphs: [
          "Deep reading is not about collecting book summaries to quote at dinner. Sitting with a demanding text for forty uninterrupted minutes trains sustained attention—the exact cognitive muscle required to listen through a complex client negotiation without checking your phone.",
          "Writing your priorities down every week works through the same mechanism. It forces honest confrontation with trade-offs: if everything on your list is urgent, nothing is protected.",
        ],
      },
      {
        heading: "Calibration over motivation",
        paragraphs: [
          "Motivation is an emotion; it rises after a good weekend and vanishes during a difficult quarter. Standards and scheduled review habits survive bad weeks because they do not ask how you feel on Monday morning.",
          "Pick one capability to build this quarter, block the hours on your calendar before the week begins, and measure whether effort and results are actually connected.",
        ],
      },
    ],
    takeaways: [
      "Treat mindset as disciplined selective attention—never as a substitute for skill or operational execution.",
      "Protect 30–40 minutes of uninterrupted deep reading and written reflection daily to rebuild cognitive stamina.",
      "Audit your calendar weekly to ensure your stated top three priorities match where your hours actually went.",
    ],
    relatedService: {
      label: "Explore Self-Development Programs",
      href: "/services/self-development",
      summary: "Build durable habits in articulation, reading, and personal discipline at The Bookwishes Club.",
    },
  },
  {
    slug: "the-room-after-the-session-building-habits-that-hold",
    title: "The Room After the Session: Why Practice Communities Outperform One-Day Seminars",
    category: "personal-development",
    categoryLabel: "Personal Development",
    standfirst:
      "Inspiration fades by Tuesday morning. Lasting personal transformation requires a room where you rehearse one specific change every week until it becomes automatic.",
    readTime: "5 min read",
    publishedDate: "November 2026",
    image: `${UNSPLASH}1573497491208-6b1acb260507?auto=format&fit=crop&w=1600&q=80`,
    alt: "Small mentoring circle in focused conversation",
    sections: [
      {
        heading: "The Monday-morning decay curve",
        paragraphs: [
          "Everyone has attended a high-energy seminar where the speaker was magnetic, the notebook filled up with twenty pages of ideas, and the room felt electric. Then Monday arrived, thirty unread emails were waiting, and by Thursday the notebook was in a drawer untouched.",
          "That failure is not a personal flaw; it is a design flaw in one-off events. Watching someone else speak brilliantly teaches you no more about public speaking than watching a concert pianist teaches your fingers to play.",
        ],
      },
      {
        heading: "Why we built The Bookwishes Club around small cohorts",
        paragraphs: [
          "When we founded The Bookwishes Club in 2021, we made one non-negotiable rule: nobody sits passively in the back row. Cohorts are capped so every participant stands up, speaks, receives direct calibration on posture, vocal pacing, and structure, and applies one specific adjustment the following week.",
          "Over 318+ verified Google reviews later, the lesson is unmistakable. Confidence is not built from affirmations; it is built from surviving twenty rounds of constructive practice in a room that wants you to improve.",
        ],
      },
      {
        heading: "One practice per week beats five intentions",
        paragraphs: [
          "Whether you are developing your own executive presence or training a management team, shrink the unit of change. Pick a single behavioral commitment for the next seven days—leading meetings with the conclusion, eliminating filler words, or delegating with written outcomes—and review honestly next week whether it held.",
        ],
      },
    ],
    takeaways: [
      "Replace passive consumption of seminars with weekly deliberate rehearsal in a high-feedback room.",
      "Commit to practicing one concrete communication or leadership behavior per week rather than five at once.",
      "Surround yourself with peers who check what actually changed since last session—including when the honest answer is nothing yet.",
    ],
    relatedService: {
      label: "Join The Bookwishes Club",
      href: "/services/self-development#join",
      summary: "See upcoming speaking cohorts, reading circles, and practice memberships.",
    },
  },
];

export function getEssayBySlug(slug: string): FullEssay | undefined {
  return FULL_ESSAYS.find((e) => e.slug === slug);
}
