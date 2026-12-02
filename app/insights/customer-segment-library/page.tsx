import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const title = "Redesigning a customer-segment library for 1,000 audiences, not 7";
const description =
  "Case study: how we restructured the customer-segment library in an e-commerce data platform, turning a list of tall cards into a scannable, filterable table with clear status and fewer actions.";
const path = "/insights/customer-segment-library";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    type: "article",
    url: `https://nallalabs.xyz${path}`,
    siteName: "Nalla Labs",
  },
  twitter: { card: "summary_large_image", title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  publisher: { "@type": "Organization", name: "Nalla Labs", url: "https://nallalabs.xyz" },
  mainEntityOfPage: `https://nallalabs.xyz${path}`,
};

const stats = [
  { value: "1,000", label: "audiences the listing was designed to handle" },
  { value: "4–5", label: "audiences visible per screen with the old cards" },
  { value: "12", label: "questions written for the developers before design" },
];

const beforeAfter = [
  ["Tall cards showed only 4–5 audiences per screen", "A dense table with seven columns: select, name, type, status, tags, created, actions"],
  ["Search ran only when the user pressed Enter", "Live search, subject to backend confirmation"],
  ["Status was hard to scan and could not be filtered", "A clear status chip on every row, and status in the filter panel"],
  ["Filters were spread across a drawer with no staging", "One Filters button opening a single panel (status, type, tags, created date) with Apply and Clear"],
  ["Six or more buttons per card, scrolling sideways on narrow screens", "Two fixed actions per row (Edit, Export) and an overflow menu for the rest"],
  ["Status changes mixed in with everyday actions", "A clickable status chip that offers only the valid next states"],
];

const flow = [
  { step: "Inputs", items: ["Product brief", "Screenshots of the live UI", "Developer answers"] },
  { step: "Understanding", items: ["The audience lifecycle", "Type vs status", "Shared with Collections"] },
  { step: "Decisions", items: ["Table, not cards", "One filter panel", "Status on the chip"] },
  { step: "Handover", items: ["Context document", "Interactive prototype", "Structure brief"] },
];

const lifecycle = ["Describe the group", "Check its size", "Save", "Activate", "Export", "Archive"];

const columns = [
  ["Select", "A checkbox for acting on several audiences at once, pending backend support for bulk actions."],
  ["Name", "The audience name, the main way people recognise a segment."],
  ["Type", "One-time, Regular or Open: how often the audience is meant to be exported."],
  ["Status", "Preparation, Active or Archived, shown as a chip people can click to move to the next valid state."],
  ["Tags", "The labels teams use to organise their library."],
  ["Created", "A sortable date, so the newest work is easy to find."],
  ["Actions", "Edit and Export always in the same place, disabled with a tooltip when not available; everything else in one menu."],
];

const decisions = [
  ["Separate state from action", "Archive is a state, not a menu item. Moving an audience between states happens on its status chip, so the actions menu only holds things people do to an audience."],
  ["Keep actions in fixed places", "Edit and Export never move or disappear. A disabled button with a reason teaches people more than a button that comes and goes."],
  ["Design every waiting state", "Every number arrives from an API, so loading, empty, no-results and error states were designed as screens in their own right."],
  ["Leave visuals to the design system", "The brief covers structure and behaviour only. Colours, spacing and components come from the admin design system shared across modules."],
  ["Design once for two modules", "A sibling module for product lists shares the same listing pattern, so one structure serves both."],
];

const lessons = [
  ["Understand the product before drawing it", "Writing the lifecycle in plain language first exposed which screens mattered and which were housekeeping."],
  ["Design for the busiest user", "Planning for 1,000 audiences, not 7, changed the answer from cards to a table."],
  ["Turn assumptions into questions", "Written questions for the developers corrected early assumptions, such as Save and Save as Draft behaving differently."],
  ["Hand over decisions, not just pictures", "A context document and a structure brief let developers and other designers continue without the original designer in the room."],
];

function Section({ label, heading, children }: { label: string; heading: string; children: React.ReactNode }) {
  return (
    <section className="py-14 sm:py-16 border-t border-[#E4E4E7]">
      <p className="label-mono text-[#1D4ED8] mb-3">{label}</p>
      <h2 className="text-h2 text-[#0A0A0A] mb-6 max-w-3xl">{heading}</h2>
      {children}
    </section>
  );
}

function TwoColTable({ head, rows }: { head: [string, string]; rows: string[][] }) {
  return (
    <div className="border border-[#E4E4E7] overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-[#F4F4F5]">
          <tr>
            {head.map((h) => (
              <th key={h} className="text-left label-mono text-[#52525B] px-4 py-3 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a} className="border-t border-[#E4E4E7] align-top">
              <td className="px-4 py-3 font-medium text-[#0A0A0A] w-1/3">{a}</td>
              <td className="px-4 py-3 text-[#52525B] leading-relaxed">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CustomerSegmentLibraryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main className="relative">
        <header className="border-b border-[#1F2937] bg-[#08111F] text-[#FAFAFA]">
          <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10 py-16 sm:py-20">
            <Link
              href="/#insights"
              className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors mb-10"
            >
              <ArrowLeft size={14} /> Back to Insights
            </Link>
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="border border-white/15 bg-white/6 px-3 py-1 text-xs font-medium tracking-[0.12em] uppercase">
                Case study
              </span>
              <span className="border border-white/15 bg-white/6 px-3 py-1 text-xs font-medium tracking-[0.12em] uppercase">
                Product design · SaaS admin
              </span>
            </div>
            <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1] tracking-[-0.03em] font-semibold max-w-4xl mb-6">
              {title}
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/78">
              An e-commerce data platform lets marketing teams build customer lists from simple rules, check their
              size and export them. We restructured its library so teams can find, judge and act on any
              audience at a glance.
            </p>
            <div className="grid gap-3 sm:grid-cols-3 mt-10">
              {stats.map((s) => (
                <div key={s.label} className="border border-white/12 bg-white/6 p-5">
                  <p className="text-3xl font-semibold tracking-tight mb-1">{s.value}</p>
                  <p className="text-sm text-white/70">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </header>

        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10">
          <Section label="The situation" heading="A library that worked for a handful of audiences">
            <p className="text-[#52525B] leading-relaxed max-w-3xl mb-8">
              The listing screen is where every saved audience lives, and where the rest of the module starts. It
              showed each audience as a tall card with its own row of buttons. That worked for a few audiences. With
              hundreds, people could not scan, compare or filter them, and the buttons they needed moved around or
              scrolled out of view.
            </p>
            <TwoColTable head={["Before", "Designed response"]} rows={beforeAfter} />
            <div className="mt-8 border-l-2 border-[#1D4ED8] bg-[#F4F4F5] p-5 text-sm text-[#52525B] leading-relaxed">
              <strong className="text-[#0A0A0A]">Case status: design delivered.</strong> The context document,
              interactive prototype and structure brief were prepared for the development team. Visual design follows
              the existing admin design system.
            </div>
          </Section>

          <Section label="01 · How we worked" heading="Understand the product, then decide the structure">
            <p className="text-[#52525B] leading-relaxed max-w-3xl mb-8">
              We started from the product brief, screenshots of the live screens and answers from the developers. We
              wrote the whole product out in plain language before drawing anything, so every design decision could be
              traced back to what people actually do with an audience.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-10">
              {flow.map((f, i) => (
                <div
                  key={f.step}
                  className={`border p-5 ${i === 2 ? "border-[#1D4ED8] bg-[#EFF6FF]" : "border-[#E4E4E7]"}`}
                >
                  <p className="label-mono text-[#1D4ED8] mb-3">{f.step}</p>
                  <ul className="space-y-1 text-sm text-[#52525B]">
                    {f.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h3 className="font-semibold text-[#0A0A0A] mb-4">The life of one audience</h3>
            <ol className="flex flex-wrap gap-2 mb-3">
              {lifecycle.map((s, i) => (
                <li key={s} className="flex items-center gap-2 text-sm">
                  <span className="border border-[#E4E4E7] px-3 py-1.5 text-[#0A0A0A]">{s}</span>
                  {i < lifecycle.length - 1 && <span className="text-[#A1A1AA]">→</span>}
                </li>
              ))}
            </ol>
            <p className="text-sm text-[#52525B] mb-10">
              Saving creates an audience in Preparation. Activating it makes Export available. Archiving retires it.
            </p>

            <h3 className="font-semibold text-[#0A0A0A] mb-4">The new listing, column by column</h3>
            <TwoColTable head={["Column", "What it does"]} rows={columns} />
          </Section>

          <Section label="02 · Design decisions" heading="Fewer, steadier choices on every row">
            <p className="text-[#52525B] leading-relaxed max-w-3xl mb-8">
              Most of the gain came from removing choices: one place to filter, two actions that never move, and
              status changes kept apart from everything else.
            </p>
            <TwoColTable head={["Decision", "Why"]} rows={decisions} />
          </Section>

          <Section label="03 · Lessons" heading="What this case demonstrates">
            <TwoColTable head={["Lesson", "Why it matters"]} rows={lessons} />
            <div className="mt-10 bg-[#0A0A0A] text-[#FAFAFA] p-6 sm:p-8">
              <p className="label-mono text-[#93C5FD] mb-3">What to measure once it ships</p>
              <p className="text-white/80 leading-relaxed">
                Time to find a given audience, how often people use filters and bulk actions, and how many support
                questions arise about status and export.
              </p>
            </div>
          </Section>

          <p className="py-10 border-t border-[#E4E4E7] text-xs text-[#A1A1AA] leading-relaxed">
            Anonymisation note: the client&apos;s name, product and module names, domains, people and screenshots of the
            live admin have been removed or generalised. Design decisions and structure are retained.
          </p>
        </div>
      </main>
    </>
  );
}
