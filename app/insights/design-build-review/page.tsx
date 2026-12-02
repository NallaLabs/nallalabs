import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const title = "Closing the gap between design and build on a content platform";
const description =
  "Case study: a page-by-page review of a content platform's built screens against their designs, with every difference logged, prioritised and paired with a fix.";
const path = "/insights/design-build-review";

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
  { value: "3", label: "core screens reviewed against their designs" },
  { value: "12", label: "differences logged, each with a fix" },
  { value: "1", label: "layout question from the client, answered with a mockup" },
];

const flow = [
  { step: "Inputs", items: ["Designed mockups", "Screenshots of the build", "Client feedback"] },
  { step: "Compare", items: ["Page by page", "At full resolution", "Every state, not just one"] },
  { step: "Prioritise", items: ["Bugs first", "Then consistency", "Then polish"] },
  { step: "Recommend", items: ["A fix for each gap", "A layout mockup", "Open decisions named"] },
];

const findings = [
  ["Content table", "Bug", "Status columns showed \"--\" instead of the designed status badges", "Check the data binding, then render the content and review badges as designed"],
  ["Content table", "Consistency", "Column headers in Title Case; the design uses sentence case", "Use sentence case for headers, buttons and labels"],
  ["Content table", "Polish", "Checkboxes larger and heavier than designed", "Match the design's size and border weight"],
  ["Content table", "Polish", "Search field much wider than designed", "Narrow it and keep it grouped with Filters"],
  ["Content table", "Gap in design", "Long owner names cut off with no way to read them", "Add a tooltip with the full value, or a minimum column width"],
  ["Create form", "Bug", "A field labelled \"Campaign scope\" where the design says \"Objective\"", "Confirm the correct name and fix the label"],
  ["Create form", "Consistency", "Page title in Title Case", "Change to sentence case"],
  ["Create form", "Hierarchy", "The main submit button styled as a secondary, outlined button", "Make it the solid primary button, as designed"],
  ["Create form", "Check", "Selected options may not show their extra details (field count, languages)", "Test with a filled form, not only an empty one"],
  ["Editor", "Bug", "A broken character (\"Â·\") in the page title", "Fix the text encoding"],
  ["Editor", "Missing", "The review-status banner from the design not shown", "Add the banner for items awaiting review"],
  ["Editor", "Structure", "Sidebar fields in one flat list; section headers in ALL CAPS", "Group fields into the design's sections, with sentence-case headers"],
];

const options = [
  ["Stretch the form wider", "Rejected: long lines and spread-out fields are harder to read and fill in."],
  ["Two columns of fields", "Considered first, then rejected on review: it breaks the top-to-bottom reading order that makes forms quick to complete."],
  ["One column plus a live summary panel", "Recommended: the form keeps its proven layout, and the free space on the right shows what the user has chosen so far."],
];

const lessons = [
  ["Compare against a clean source", "One early finding (missing row striping) came from a low-resolution image and was withdrawn once the full-size design was checked."],
  ["Empty states hide gaps", "Columns showing \"--\" made a missing component look like missing data. Review screens with real, filled-in data."],
  ["Separate bugs from taste", "Wrong labels and broken characters get fixed first; spacing and casing follow. A ranked list keeps the team on what matters."],
  ["Treat a complaint as a question", "\"Too much empty space\" became a decision about what that space should do, answered with a mockup the client could react to."],
  ["Change a recommendation when it is wrong", "The two-column idea was dropped after a challenge, in favour of the option that works better for people filling in the form."],
];

function toneFor(kind: string) {
  if (kind === "Bug" || kind === "Missing") return "bg-[#FEE2E2] text-[#991B1B]";
  if (kind === "Consistency" || kind === "Hierarchy" || kind === "Structure") return "bg-[#FEF3C7] text-[#92400E]";
  return "bg-[#F4F4F5] text-[#52525B]";
}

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

export default function DesignBuildReviewPage() {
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
                Design review · SaaS
              </span>
            </div>
            <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1] tracking-[-0.03em] font-semibold max-w-4xl mb-6">
              {title}
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/78">
              A content platform&apos;s built screens had drifted from their designs. We compared them page by page,
              logged every difference with a fix, and answered the client&apos;s question about the layout with a
              mockup.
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
          <Section label="The situation" heading="The build looked right, but small gaps added up">
            <p className="text-[#52525B] leading-relaxed max-w-3xl mb-8">
              The platform&apos;s main screens were built from a set of designs: a content table, a form for creating
              content, and an editor. Each screen was close to its design, but labels, casing, buttons and missing
              components had drifted. The client also felt the create form left too much empty space on either side.
            </p>
            <div className="border-l-2 border-[#1D4ED8] bg-[#F4F4F5] p-5 text-sm text-[#52525B] leading-relaxed">
              <strong className="text-[#0A0A0A]">Case status: review delivered.</strong> The prioritised list of
              fixes and the layout mockup were handed to the client and development team.
            </div>
          </Section>

          <Section label="01 · How we reviewed" heading="Same screen, two versions, one list of differences">
            <p className="text-[#52525B] leading-relaxed max-w-3xl mb-8">
              We put each built screen beside its design and compared them at full resolution. Every difference was
              logged with its type and a recommended fix, then ranked so the team could fix bugs before polish.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
          </Section>

          <Section label="02 · What we found" heading="Twelve differences, ranked by what they break">
            <div className="border border-[#E4E4E7] overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#F4F4F5]">
                  <tr>
                    {["Screen", "Type", "Difference", "Fix"].map((h) => (
                      <th key={h} className="text-left label-mono text-[#52525B] px-4 py-3 font-normal">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {findings.map(([screen, kind, diff, fix]) => (
                    <tr key={diff} className="border-t border-[#E4E4E7] align-top">
                      <td className="px-4 py-3 font-medium text-[#0A0A0A] whitespace-nowrap">{screen}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`px-2 py-0.5 text-xs font-medium ${toneFor(kind)}`}>{kind}</span>
                      </td>
                      <td className="px-4 py-3 text-[#52525B] leading-relaxed">{diff}</td>
                      <td className="px-4 py-3 text-[#52525B] leading-relaxed">{fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section label="03 · The empty-space question" heading="Give the space a job instead of filling it">
            <p className="text-[#52525B] leading-relaxed max-w-3xl mb-8">
              The client disliked the wide margins around the create form. We compared how established SaaS products
              handle forms of this kind and tested three answers.
            </p>
            <TwoColTable head={["Option", "Outcome"]} rows={options} />
            <p className="text-sm text-[#52525B] mt-6">
              A before-and-after mockup let the client compare the recommended layout with the two-column version
              directly.
            </p>
          </Section>

          <Section label="04 · Lessons" heading="What this case demonstrates">
            <TwoColTable head={["Lesson", "Why it matters"]} rows={lessons} />
          </Section>

          <p className="py-10 border-t border-[#E4E4E7] text-xs text-[#A1A1AA] leading-relaxed">
            Anonymisation note: the client&apos;s name, product name, brands, people, user accounts and screenshots
            have been removed or generalised. Findings, fixes and design reasoning are retained.
          </p>
        </div>
      </main>
    </>
  );
}
