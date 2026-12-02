import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const title = "From fragmented grant tracking to a shared operations hub";
const description =
  "Case study: how a multi-client grant services team consolidated opportunity tracking, deadlines, documents and leadership visibility into a repeatable Microsoft 365 / SharePoint workspace.";
const path = "/insights/grants-operations-hub";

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
  { value: "40+", label: "grant opportunities seeded into the pilot" },
  { value: "2", label: "pilot workstreams represented" },
  { value: "Live", label: "dashboard views built from list data" },
];

const beforeAfter = [
  ["Multiple trackers and repeated manual updates", "A single Grants Register as the operational record for each opportunity"],
  ["Important dates, owners and next steps hard to scan", "A live dashboard with deadlines, pipeline, gaps, priorities, wins and activity"],
  ["Sensitive and routine files stored together", "A separate restricted library with tighter access controls"],
  ["Partner folders shared inconsistently", "Grant-specific folder access with time-limited guest links"],
  ["Every new client setup required manual rebuilding", "Reusable, re-runnable scripts that make the pilot a repeatable template"],
];

const flow = [
  { step: "Inputs", items: ["Email alerts", "Research", "Prior tracker"] },
  { step: "Grants Register", items: ["One record per need", "Status · owner · dates", "Funding · verification"] },
  { step: "Team views", items: ["Deadlines · pipeline", "Priority · workload", "Recent activity"] },
  { step: "Follow-up", items: ["Reminders", "Status history", "Weekly digest"] },
];

const lifecycle = ["Research", "Planning", "Writing", "Review", "Revisions", "Submitted", "Awarded / Declined"];

const panels = [
  ["Upcoming deadlines", "Open opportunities ordered by due date, with a countdown and clear treatment of unknown dates."],
  ["Pipeline", "Current status distribution, including counts and funding totals."],
  ["Needs help", "Records missing a funder or partner, making support needs visible."],
  ["Priority and wins", "Highest-rated opportunities and awarded opportunities with reported amounts."],
  ["Recent activity", "Status changes, decisions and notes in time order."],
];

const accessDesign = [
  ["Grant documents", "A folder per grant, tagged with its record ID and organised with consistent file names and version history."],
  ["Restricted documents", "A separate library for licences, contracts and confidential budgets, with unique permissions and no guest sharing."],
  ["Partner access", "Grant-specific folder only; view by default, with edit access limited to drafting where needed. Links are time-limited and reviewed."],
  ["Funder reference data", "A shared hub list so research about funding organisations can be reused across client workspaces."],
  ["Credentials", "Portal passwords and logins stay in a password manager, not in SharePoint."],
];

const roles = [
  ["Grant editors", "Register + working files"],
  ["Leadership", "Dashboards + approved restricted files"],
  ["Partners", "One grant folder only"],
  ["AI assistant", "Register + activity log"],
  ["Automation", "Runs scheduled workflows"],
];

const automation = [
  ["New record", "Create a grant folder and initial activity entry; notify the owner."],
  ["Email intake", "Save inbound notices and attachments, create a research record, and flag it for verification."],
  ["Deadline and next-step reminders", "Notify owners as due dates approach or next steps become overdue."],
  ["Status and stale-record checks", "Log status transitions, prompt follow-up after submission, and identify records needing review."],
  ["Weekly digest and rollover", "Summarise near-term deadlines and changes; create next-cycle records for recurring programmes."],
];

const implementation = [
  ["Sites, lists, libraries", "Built", "Shared hub and pilot workspace established; permissions configured by group."],
  ["Pilot data", "Loaded", "40+ opportunities seeded across two workstreams; partner and activity history imported and checked against the source export."],
  ["Views and dashboard", "Built", "Register and activity views, calendar and board views, and live Home panels created."],
  ["Permission groups", "Created; membership pending", "Final membership and client-level access approval remained open."],
  ["Automations", "Not started", "Dependent on a dedicated service mailbox and operational permissions."],
  ["Training and launch", "Planned", "Training, reporting views and production use were scheduled for a later phase."],
];

const openItems = [
  ["Tenant administration", "Complete hub registration and external-sharing configuration, then run a view-only guest access test."],
  ["Accountability", "Confirm group membership and who may view information across client workspaces."],
  ["Data quality", "Assign owners and writers, set priority ratings, and resolve records flagged for verification."],
  ["Client governance", "Confirm agreements permit client grant files to be hosted in the shared service environment."],
  ["AI access", "Grant the assistant only the approved operational-list permissions and verify the scope before use."],
  ["Operational readiness", "Establish the automation identity, test flows, train users, and define ongoing access reviews."],
];

const lessons = [
  ["Standardise the record first", "Automations and reporting depend on reliable status, ownership and date fields."],
  ["Treat access as part of the design", "Separate libraries and role-based groups reduce accidental exposure and simplify reviews."],
  ["Build a repeatable template", "Scripts and client-level configuration reduce manual setup for future workspaces."],
  ["Separate implementation from outcomes", "A built dashboard is not proof of time saved; measure adoption, missed deadlines and admin effort after launch."],
];

function statusTone(status: string) {
  if (status === "Built" || status === "Loaded") return "bg-[#DCFCE7] text-[#166534]";
  if (status === "Not started") return "bg-[#F4F4F5] text-[#52525B]";
  return "bg-[#FEF3C7] text-[#92400E]";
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

export default function GrantsOperationsHubPage() {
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
                Microsoft 365 / SharePoint
              </span>
            </div>
            <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1] tracking-[-0.03em] font-semibold max-w-4xl mb-6">
              {title}
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/78">
              A multi-client grant services team consolidated opportunity tracking, deadlines, documents and
              leadership visibility into a repeatable SharePoint workspace.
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
          <Section label="The situation" heading="Grant work was spread everywhere">
            <p className="text-[#52525B] leading-relaxed max-w-3xl mb-8">
              Grant work was spread across email, spreadsheets, a prototype tracker and personal folders. Staff
              lacked a shared view of deadlines, owners, status and award history. Leadership had to ask around to
              understand what was due or blocked. Confidential documents sat near general working files, and
              partner access was difficult to review consistently.
            </p>
            <TwoColTable head={["Before", "Designed response"]} rows={beforeAfter} />
            <div className="mt-8 border-l-2 border-[#1D4ED8] bg-[#F4F4F5] p-5 text-sm text-[#52525B] leading-relaxed">
              <strong className="text-[#0A0A0A]">Case status: early implementation.</strong> Core site structure,
              data model, views, dashboard and pilot data were in place. Permission groups existed but still needed
              members. Automations, training and broader rollout were planned; operating results had not yet been
              measured.
            </div>
          </Section>

          <Section label="01 · The operating model" heading="One record in; coordinated work out">
            <p className="text-[#52525B] leading-relaxed max-w-3xl mb-8">
              The workspace treats each grant opportunity or research need as a record with a consistent status,
              owner, dates, funding details, partner links and verification history. Changes to that record feed
              the team&apos;s views and planned notifications.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-10">
              {flow.map((f, i) => (
                <div
                  key={f.step}
                  className={`border p-5 ${i === 1 ? "border-[#1D4ED8] bg-[#EFF6FF]" : "border-[#E4E4E7]"}`}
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

            <h3 className="font-semibold text-[#0A0A0A] mb-4">A common lifecycle</h3>
            <ol className="flex flex-wrap gap-2 mb-3">
              {lifecycle.map((s, i) => (
                <li key={s} className="flex items-center gap-2 text-sm">
                  <span className="border border-[#E4E4E7] px-3 py-1.5 text-[#0A0A0A]">{s}</span>
                  {i < lifecycle.length - 1 && <span className="text-[#A1A1AA]">→</span>}
                </li>
              ))}
            </ol>
            <p className="text-sm text-[#52525B] mb-10">
              Status changes are intended to create a dated activity entry and trigger the appropriate follow-up or
              reporting workflow.
            </p>

            <h3 className="font-semibold text-[#0A0A0A] mb-4">Dashboard panels</h3>
            <TwoColTable head={["Panel", "What it helps the team see"]} rows={panels} />

            <div className="grid gap-6 md:grid-cols-2 mt-10 text-sm text-[#52525B] leading-relaxed">
              <div>
                <h3 className="font-semibold text-[#0A0A0A] mb-2">Designed for routine use</h3>
                <p>
                  The Home page is assembled from saved SharePoint list views, so its panels update when records
                  change, with no separate dashboard refresh cycle. A Board view supports status-based work review; a
                  calendar view shows due dates; focused views support research, partner needs, verification and
                  writer workload.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#0A0A0A] mb-2">Information model</h3>
                <p>
                  The register covers grant identity, applicant, funder, dates, status, amount and amount basis,
                  owner, writer, partners, workload, blockers, priority ratings, fit score, verification flag, source
                  and summary. Client-specific choices are configured separately from the reusable template.
                </p>
              </div>
            </div>
          </Section>

          <Section label="02 · Data, access and automation" heading="Keep sensitive material separate and access narrow">
            <p className="text-[#52525B] leading-relaxed max-w-3xl mb-8">
              The design separates operational tracking from document storage and limits partner access to the work
              they need to see. Access is assigned through groups, with view-only as the starting point.
            </p>
            <TwoColTable head={["Area", "Design choice"]} rows={accessDesign} />

            <h3 className="font-semibold text-[#0A0A0A] mt-10 mb-4">Role-based access</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 mb-3">
              {roles.map(([r, scope]) => (
                <div key={r} className="border border-[#E4E4E7] p-4">
                  <p className="label-mono text-[#1D4ED8] mb-2">{r}</p>
                  <p className="text-sm text-[#52525B]">{scope}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-[#52525B] mb-10">
              Editors receive write access only when approved; external partners remain limited to one grant folder;
              the AI assistant cannot access restricted files.
            </p>

            <h3 className="font-semibold text-[#0A0A0A] mb-4">Planned automation</h3>
            <TwoColTable head={["Workflow", "Intended behaviour"]} rows={automation} />
            <p className="text-sm text-[#52525B] mt-3">
              These flows were planned but not yet started; a dedicated automation mailbox was a prerequisite.
            </p>
          </Section>

          <Section label="03 · Implementation and lessons" heading="A working pilot, with controls still to close">
            <p className="text-[#52525B] leading-relaxed max-w-3xl mb-8">
              The build used repeatable scripts to create the sites, groups, lists, columns, libraries, views and
              Home page. A dry-run import step was used before loading data from the prototype tracker, keeping the
              pilot easy to reproduce and data changes reviewable.
            </p>
            <div className="border border-[#E4E4E7] overflow-x-auto mb-10">
              <table className="w-full text-sm">
                <thead className="bg-[#F4F4F5]">
                  <tr>
                    {["Area", "Status", "Detail"].map((h) => (
                      <th key={h} className="text-left label-mono text-[#52525B] px-4 py-3 font-normal">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {implementation.map(([area, status, detail]) => (
                    <tr key={area} className="border-t border-[#E4E4E7] align-top">
                      <td className="px-4 py-3 font-medium text-[#0A0A0A]">{area}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`px-2 py-0.5 text-xs font-medium ${statusTone(status)}`}>{status}</span>
                      </td>
                      <td className="px-4 py-3 text-[#52525B] leading-relaxed">{detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="font-semibold text-[#0A0A0A] mb-4">Open items before wider use</h3>
            <ul className="space-y-2 text-sm text-[#52525B] leading-relaxed mb-10">
              {openItems.map(([k, v]) => (
                <li key={k}>
                  <strong className="text-[#0A0A0A]">{k}:</strong> {v}
                </li>
              ))}
            </ul>

            <h3 className="font-semibold text-[#0A0A0A] mb-4">What this case demonstrates</h3>
            <TwoColTable head={["Lesson", "Why it matters"]} rows={lessons} />

            <div className="mt-10 bg-[#0A0A0A] text-[#FAFAFA] p-6 sm:p-8">
              <p className="label-mono text-[#93C5FD] mb-3">Next measurement opportunity</p>
              <p className="text-white/80 leading-relaxed">
                After launch, compare time spent maintaining trackers, deadline follow-through, record completeness
                and partner access review effort against a documented baseline. Quantified savings and post-launch
                outcomes have not yet been established.
              </p>
            </div>
          </Section>

          <p className="py-10 border-t border-[#E4E4E7] text-xs text-[#A1A1AA] leading-relaxed">
            Anonymisation note: organisation names, personal names, domains, direct site paths, named funders and
            partners, exact client counts and dated rollout references have been removed or generalised. Platform and
            design details are retained.
          </p>
        </div>
      </main>
    </>
  );
}
