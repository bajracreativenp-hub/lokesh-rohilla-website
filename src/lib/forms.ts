import type { FormField } from "@/components/pages/leads/generic-form";

/**
 * FORM PRESETS
 *
 * Every lead capture form on the site, in one place, connected to /api/leads.
 */

export type FormPreset = {
  fields: FormField[];
  /** Rendered under the form as a confirmation/privacy note. */
  pending: string;
};

export const contactPage = {
  form: {
    path: {
      label: "What is this about?",
      type: "radio" as const,
      required: true,
      options: [
        { value: "business", label: "My business", hint: "Strategy, operations, systems, sales, or marketing." },
        { value: "leadership", label: "My team", hint: "Leadership, communication, performance, or culture." },
        { value: "personal", label: "Myself", hint: "Public speaking, career, confidence, or personal growth." },
      ],
    },
    name: {
      label: "Name",
      type: "text" as const,
      required: true,
      autoComplete: "name" as const,
    },
    email: {
      label: "Email",
      type: "email" as const,
      required: true,
      autoComplete: "email" as const,
    },
    organisation: {
      label: "Organization",
      type: "text" as const,
      required: false,
      autoComplete: "organization" as const,
      help: "Optional. Useful if this is about a team or a company.",
    },
    message: {
      label: "What is happening?",
      type: "textarea" as const,
      required: true,
      help: "The more concrete this is, the more useful the first reply will be.",
    },
  },

  validation: {
    name: "Please enter your name.",
    email: "Please enter a valid email address.",
    message: "Please describe what is happening, even briefly.",
    path: "Please choose which of the three this is about.",
  },
} as const;

export const formPresets: Record<string, FormPreset> = {
  contact: {
    pending:
      "Every inquiry is reviewed directly by Lokesh Rohilla and his executive office within two business days.",
    fields: [],
  },

  consultation: {
    pending:
      "Once submitted, our office will reach out within two business days to confirm a 30-minute diagnostic scoping call.",
    fields: [
      {
        kind: "radio",
        name: "bc-format",
        legend: "Preferred session format",
        options: [
          { value: "online-zoom", label: "Online Video Call (Zoom / Meet)" },
          { value: "in-person", label: "In-Person Appointment (Kathmandu / New Delhi)" },
        ],
      },
      {
        kind: "select",
        id: "bc-window",
        label: "Preferred day & time window",
        options: [
          "Weekday Morning (10:00 AM – 1:00 PM)",
          "Weekday Afternoon (2:00 PM – 6:00 PM)",
          "Saturday Morning (10:00 AM – 1:00 PM)",
        ],
      },
      { kind: "text", id: "bc-name", label: "Full name", autoComplete: "name", required: true },
      { kind: "email", id: "bc-email", label: "Email", autoComplete: "email", required: true },
      {
        kind: "textarea",
        id: "bc-topic",
        label: "What single problem would you like to diagnose?",
        help: "One problem is a better starting point than a list. Bring it as it is, not as it has been described to you.",
        rows: 4,
        required: true,
      },
      { kind: "submit", label: "Request 30-Minute Diagnostic Call" },
    ],
  },

  corporate: {
    pending:
      "Corporate training and leadership workshop inquiries receive a tailored scoping response within two business days.",
    fields: [
      { kind: "text", id: "ct-name", label: "Your name", autoComplete: "name", required: true },
      {
        kind: "text",
        id: "ct-company",
        label: "Organization",
        autoComplete: "organization",
        required: true,
      },
      { kind: "email", id: "ct-email", label: "Work email", autoComplete: "email", required: true },
      {
        kind: "select",
        id: "ct-format",
        label: "Preferred engagement format",
        options: [
          "Half-day Workshop (One team, one defined problem)",
          "Full-day Intensive (Leadership alignment)",
          "Multi-session Cohort (Applied across several weeks)",
          "One-on-one Executive Mentoring",
        ],
      },
      {
        kind: "number",
        id: "ct-people",
        label: "Approximate group size",
        min: 1,
        help: "Roughly. It helps to know whether this is one team or several.",
      },
      {
        kind: "radio",
        name: "ct-area",
        legend: "Primary focus area",
        options: [
          { value: "leadership", label: "Leadership & Decision Rights" },
          { value: "team", label: "Team Development & Handoffs" },
          { value: "communication", label: "Communication Load" },
          { value: "performance", label: "Performance Standards" },
        ],
      },
      {
        kind: "textarea",
        id: "ct-detail",
        label: "The specific operational or team problem",
        help: "What is actually happening, and roughly when you are looking to run this.",
        rows: 4,
        required: true,
      },
      { kind: "submit", label: "Request Corporate Workshop Quote" },
    ],
  },

  masterclass: {
    pending:
      "Registered participants receive session joining links, preparation notes, and calendar invites via email ahead of the live room.",
    fields: [
      { kind: "text", id: "mc-name", label: "Full name", autoComplete: "name", required: true },
      { kind: "email", id: "mc-email", label: "Email", autoComplete: "email", required: true },
      {
        kind: "text",
        id: "mc-company",
        label: "Company",
        help: "Optional. Useful when the session is business-specific.",
        autoComplete: "organization",
      },
      {
        kind: "textarea",
        id: "mc-problem",
        label: "What is the one problem you want addressed?",
        help: "The more specific this is, the more useful the session will be for you.",
        rows: 4,
        required: true,
      },
      { kind: "submit", label: "Register for Free Masterclass" },
    ],
  },

  event: {
    pending:
      "Seat reservations are confirmed within two business days by email along with joining details and pre-session material.",
    fields: [
      {
        kind: "select",
        id: "er-event",
        label: "Select session or cohort",
        help: "Choose the upcoming masterclass, intensive, or forum you wish to attend.",
        options: [
          "Operational Diagnostic & Scale Masterclass (Live Online)",
          "Say the Point First: Public Speaking Cohort (The Bookwishes Club)",
          "Executive Decision Rights & Alignment Forum (Leadership Roundtable)",
        ],
        locked: false,
      },
      { kind: "text", id: "er-name", label: "Full name", autoComplete: "name", required: true },
      { kind: "email", id: "er-email", label: "Email", autoComplete: "email", required: true },
      {
        kind: "tel",
        id: "er-phone",
        label: "Phone / WhatsApp (optional)",
        help: "Used for session reminder and venue updates only.",
        autoComplete: "tel",
      },
      {
        kind: "text",
        id: "er-org",
        label: "Organization (optional)",
        autoComplete: "organization",
      },
      { kind: "submit", label: "Reserve Seat" },
    ],
  },

  newsletter: {
    pending:
      "One email when a new essay, diagnostic framework, or live cohort opens. Unsubscribe in one click anytime.",
    fields: [
      { kind: "text", id: "nl-name", label: "Name (optional)", autoComplete: "name" },
      { kind: "email", id: "nl-email", label: "Email address", autoComplete: "email", required: true },
      { kind: "submit", label: "Subscribe to Field Notes" },
    ],
  },
};
