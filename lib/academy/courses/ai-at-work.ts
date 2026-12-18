// Source: docs/Academy_AI_at_Work_Plan.md (draft 18 Dec 2026).
// Session bodies live in content/academy/ai-at-work/session-N.md; this file is the course skeleton.
// Price from plan §3 (KES 30,000; early bird KES 25,000 for the first 3 seats). First cohort starts 4 January 2027.
// The schedule (evenings or Saturdays) is still open: leave it null and the page asks applicants which suits them.

export type Session = {
  number: number;
  slug: string;
  title: string;
  outcome: string;
  /** What participants leave the session with. */
  leaveWith: string[];
  /** Which real examples the demo is built from (keys of `examples`). */
  builtFrom: ExampleKey[];
  safety: string;
};

export type ExampleKey = "A" | "B" | "C" | "D" | "E" | "F";

export type Example = {
  key: ExampleKey;
  title: string;
  what: string;
  proves: string;
};

export const course = {
  slug: "ai-at-work",
  title: "AI at Work",
  tagline: "Build one AI tool that does a real job in your business, and know it's right.",
  summary:
    "A short, hands-on course for business owners and managers in Kenya. You leave with one working AI automation on your own business process, built with Claude, Claude skills and simple workflow tools, plus the checks that make it safe to rely on.",
  principle: "AI reads, people decide.",
  sessions: 6,
  hoursPerSession: 2.5,
  weeks: 3,
  maxSeats: 12,
  format: "Online, with an optional in-person build day in Nairobi",
  tools: [
    "Claude (free tier for sessions 1–2)",
    "Claude Projects and skills",
    "Excel or Google Sheets",
    "Power Automate, Zapier, Make or n8n",
  ],
};

/** The next cohort. A null field falls back to wording that asks applicants instead. */
export const intake: {
  dates: string | null;
  schedule: string | null;
  price: string | null;
  earlyBird: string | null;
} = {
  dates: "Starts Monday 4 January 2027",
  schedule: null,
  price: "KES 30,000 per person",
  // Plan §3: the first 3 seats in each cohort are discounted, to reward early sign-ups and reach the 7-seat minimum.
  earlyBird: "Early bird: the first 3 people to confirm a seat pay KES 25,000",
};

/** In-house cohort for one company (plan §3, tier 2). */
export const team = {
  size: "8–15 staff",
  price: "From KES 250,000 for a team of up to 10",
  what: "The same six sessions, run for your staff alone and built around your company's own processes, documents and tools. Each person still leaves with a working automation, and your managers get one handover page per tool.",
};

export const audience = [
  "SME owners",
  "Operations, finance and admin managers",
  "Executive assistants",
  "Team leads",
];

export const sessionContract = [
  "Outcome: what you can do by the end",
  "Why it matters for a business",
  "Live demo from a system we have built",
  "Lab: apply it to your own task",
  "Safety: data, mistakes, who approves",
  "Check yourself",
];

export const sessions: Session[] = [
  {
    number: 1,
    slug: "choose-your-process",
    title: "What AI is good and bad at; choosing your first process",
    outcome: "Pick the one task in your business worth automating first, and set the rules for what data may go into AI tools.",
    leaveWith: [
      "A ranked list of your own tasks: how often × how long × cost of a mistake",
      "One task chosen for your capstone",
      "A data rule for your business: what may go into AI tools, and the Kenya Data Protection Act basics",
    ],
    builtFrom: ["F"],
    safety: "Personal and client data under the Kenya Data Protection Act 2019; what never goes into a free AI tool.",
  },
  {
    number: 2,
    slug: "instructions-and-checking",
    title: "Instructions that work, and checking the answer",
    outcome: "Write instructions that give the same reliable output every time, and spot when the AI makes things up.",
    leaveWith: [
      "A reusable prompt for your task: role, rules, examples and a fixed output format",
      "A quote from the source for every claim the AI makes",
      "A way to spot hallucinations before they reach a customer",
    ],
    builtFrom: ["E", "A"],
    safety: "Copy numbers exactly; record contradictions, don't resolve them; a person checks key facts and names.",
  },
  {
    number: 3,
    slug: "projects-and-skills",
    title: "Claude Projects and skills: package a task once, reuse it daily",
    outcome: "Turn a task you repeat every week into a skill you and your team can run in one step.",
    leaveWith: [
      "One working skill: for example a weekly report, a proposal draft, inbox triage or a client research brief",
      "A habit of correcting it in plain language and saving the fix",
    ],
    builtFrom: ["B", "E"],
    safety: "Research cites its sources; the AI drafts, a person approves anything that leaves the business.",
  },
  {
    number: 4,
    slug: "documents-to-spreadsheet",
    title: "From documents to a checked spreadsheet",
    outcome: "Turn invoices, M-Pesa statements, quotes or applications into a spreadsheet whose totals have been re-checked.",
    leaveWith: [
      "Your documents read into fixed columns in Excel or Google Sheets",
      "Totals re-added by a formula or code, not by the AI",
      "A Review Flags tab that lists what a person must look at",
    ],
    builtFrom: ["A"],
    safety: "The AI reads; code counts. Any figure without a source quote is flagged, never filled in.",
  },
  {
    number: 5,
    slug: "automate-the-flow",
    title: "Automate the flow",
    outcome: "Connect the pieces so the work starts itself: email intake, reminders, a weekly digest or an approval step.",
    leaveWith: [
      "One automation in Power Automate (Microsoft 365), Zapier, Make or n8n",
      "A clear line for when a tool needs IT approval",
    ],
    builtFrom: ["C", "D", "B"],
    safety: "Never automate sending without a person approving it at first; start with drafts and reminders.",
  },
  {
    number: 6,
    slug: "is-it-right",
    title: "Is it right, is it worth it, and who owns it?",
    outcome: "Measure how accurate your tool is, what it saves, and hand it over so it keeps working without you.",
    leaveWith: [
      "A 20-case answer key for your tool and its score",
      "Time and cost measured, before and after",
      "A one-page handover: how it works, who approves tools, budget and data",
      "Your capstone demo to the cohort",
    ],
    builtFrom: ["F", "A"],
    safety: "Re-test after every change; track reviewer corrections; name the person who owns the tool.",
  },
];

export const capstone =
  "Demo your working automation to the cohort, with its answer-key result and its handover page. The certificate is awarded for a completed capstone, not for attendance.";

// Real systems Nalla Labs has built. Client names stay out of public copy.
// Example A: permission to reuse publicly confirmed 19 Dec 2026; keep it anonymised.
export const examples: Example[] = [
  {
    key: "A",
    title: "From documents to a checked spreadsheet",
    what: "For an impact investor: business plans and financial statements go in; every figure is extracted with the quote it came from; code re-checks each number against the source, re-adds totals and ties the balance sheet to the cash flow; the result fills the organisation's own Excel template, with a Review Flags sheet for a person.",
    proves: "387 of 387 hand-checked values correct, the same result on a cheaper model, about USD 0.60 per run.",
  },
  {
    key: "B",
    title: "Chief of Staff assistant",
    what: "For a CEO: Claude connected to email and calendar, with a skill per job: a morning inbox brief, spotting new leads, researching a company from public sources, and preparing a meeting brief with questions to ask. It drafts; a person approves.",
    proves: "A non-technical executive uses it daily and corrects it in plain language.",
  },
  {
    key: "C",
    title: "Operations hub on Microsoft 365",
    what: "For a grant services team: one register instead of scattered trackers, a live dashboard of deadlines and pipeline, a restricted library for sensitive files, and email intake, deadline reminders and a weekly digest run by automations.",
    proves: "Running in production, with the team trained to own it.",
  },
  {
    key: "D",
    title: "Everyday automations",
    what: "Email forwarding rules, automated responses and meeting follow-ups in Power Automate.",
    proves: "Quick wins with tools the business already pays for.",
  },
  {
    key: "E",
    title: "Claude skills library",
    what: "Inbox triage, client research, daily briefs, reports and document drafting, packaged once and reused daily.",
    proves: "Repeatable tasks done the same way every time, with sources cited.",
  },
  {
    key: "F",
    title: "Evaluation method",
    what: "An answer key of hand-checked values and a scoring script; models compared on the same test; numbers checked with code; re-tested after every change.",
    proves: "Accuracy is measured, not assumed.",
  },
];

/** Examples shown on the landing page. */
export const featuredExamples = examples.filter((e) => ["A", "B", "C", "D"].includes(e.key));

export const faqs: { q: string; a: string }[] = [
  {
    q: "Do I need to know how to code?",
    a: "No. Everything is built with Claude, spreadsheets and point-and-click workflow tools. Bring a laptop and one real, repetitive task from your work.",
  },
  {
    q: "Is my data safe?",
    a: "Session 1 sets a data rule for your business before you put anything into an AI tool. We cover the Kenya Data Protection Act 2019, what never goes into a free tool, and how to work with sample or anonymised documents while you build.",
  },
  {
    q: "Which Claude plan do I need, and what does it cost?",
    a: "Sessions 1 and 2 work on the free plan. Projects and skills may need a paid plan; we will state the exact plan and cost before you pay for the course.",
  },
  {
    q: "Can my team do it together?",
    a: "Yes. We run in-house cohorts for 8–15 staff, built around your company's own processes, from KES 250,000 for a team of up to 10. Use the team inquiry form on this page.",
  },
  {
    q: "What if I miss a session?",
    a: "Each session's notes and demo stay online, and there are office hours between sessions to catch up on the lab before the next one.",
  },
];

export function getSession(n: number) {
  return sessions.find((s) => s.number === n);
}

export function getExample(key: ExampleKey) {
  return examples.find((e) => e.key === key)!;
}
