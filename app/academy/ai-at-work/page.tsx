import type { Metadata } from "next";
import Link from "next/link";
import {
  course,
  intake,
  team,
  audience,
  sessions,
  sessionContract,
  capstone,
  examples,
  faqs,
} from "@/lib/academy/courses/ai-at-work";
import { AiAtWorkWaitlistForm } from "@/components/academy/AiAtWorkWaitlistForm";
import { ExtractionSample } from "@/components/academy/ExtractionSample";
import { TeamInquiryForm } from "@/components/academy/TeamInquiryForm";

const description =
  "A hands-on AI course for business owners and managers in Kenya. In 6 sessions, build one working AI automation on your own business process with Claude, Claude skills and simple workflow tools, and learn how to check it's right.";

export const metadata: Metadata = {
  title: "AI at Work: AI training for business owners and managers in Kenya — Academy",
  description,
  keywords: [
    "AI training for business Kenya",
    "Claude course Nairobi",
    "AI automation for managers",
    "AI for SMEs Kenya",
  ],
  alternates: { canonical: "/ai-at-work" },
  openGraph: {
    title: "AI at Work — Nalla Labs Academy",
    description,
    type: "website",
    url: "https://academy.nallalabs.xyz/ai-at-work",
    siteName: "Nalla Labs",
  },
};

const chores = [
  "Copying figures from invoices, M-Pesa statements and application forms into a spreadsheet, then checking the totals by hand.",
  "Reading the whole inbox to find the three emails that matter, and writing the same follow-ups every week.",
  "Chasing deadlines held in five different trackers.",
];

const lead = examples.find((e) => e.key === "A")!;
const others = examples.filter((e) => ["B", "C", "D"].includes(e.key));

export default function AiAtWorkPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description,
    provider: { "@type": "Organization", name: "Nalla Labs", sameAs: "https://nallalabs.xyz" },
    inLanguage: "en",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Blended",
      courseWorkload: `PT${course.sessions * course.hoursPerSession}H`,
      location: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: "KE" } },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* 1. Opening: the offer, the next step, and a sample of the work itself */}
      <section className="border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16 pb-14 sm:pb-20 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-14 gap-y-10 items-start">
          <h1 className="lg:col-span-2 text-[clamp(min(2.1rem,9.5vw),4.6vw,4.5rem)] leading-[1.02] tracking-[-0.03em] font-semibold max-w-[22ch] text-balance">
            Build one AI tool that does a real job in your business
          </h1>
          <div className="lg:pt-2">
            <p className="text-lg leading-relaxed text-[#27272A]">
              {course.title} is a hands-on course for business owners and managers in Kenya. In {course.sessions}{" "}
              sessions of {course.hoursPerSession} hours over {course.weeks} weeks, with at most {course.maxSeats}{" "}
              people, you build one automation on your own documents or inbox, and the checks that show it&apos;s
              right. Bring a laptop and one repetitive task; no coding needed. The first cohort starts on 4 January
              2027.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#waitlist"
                className="bg-[#1D4ED8] text-white text-[15px] font-medium px-6 py-3 hover:bg-[#1E40AF] transition-colors"
              >
                Apply for a seat
              </a>
              <a href="#sessions" className="text-[15px] text-[#0A0A0A] underline underline-offset-4 hover:text-[#1D4ED8]">
                See the six sessions
              </a>
            </div>
          </div>
          <ExtractionSample />
        </div>
      </section>

      {/* 2. The work it takes off your desk */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-16">
        <h2 className="text-h2 mb-8 max-w-2xl">The weekly work this course is built for</h2>
        <ul className="grid md:grid-cols-3 gap-x-10 gap-y-6">
          {chores.map((c) => (
            <li key={c} className="border-t-2 border-[#0A0A0A] pt-4 text-[#27272A] leading-relaxed">
              {c}
            </li>
          ))}
        </ul>
      </section>

      {/* 3. What you leave with, and the rule behind it */}
      <section className="bg-white border-y border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20">
          <p className="text-[clamp(min(2rem,9vw),5vw,4.5rem)] leading-[1.02] tracking-[-0.03em] font-semibold text-balance">
            {course.principle}
          </p>
          <div className="mt-10 grid md:grid-cols-[16rem_1fr] gap-4 md:gap-10 max-w-5xl">
            <h2 className="text-xl font-semibold tracking-tight">What you leave with</h2>
            <p className="text-lg text-[#27272A] leading-relaxed">
              One working automation on your own process, a checklist to know it&apos;s right, and a plan for the next
              one. The AI reads your documents and drafts the work; formulas and code check the numbers; a person
              approves anything that leaves the business.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Who it's for */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-16 grid md:grid-cols-[18rem_1fr] gap-8">
        <h2 className="text-h2">Who it&apos;s for</h2>
        <div>
          <p className="text-lg text-[#27272A]">{audience.join(", ")}.</p>
          <p className="mt-3 text-[#52525B]">
            You need a laptop and one real, repetitive task from your work. You don&apos;t need to code.
          </p>
        </div>
      </section>

      {/* 5. The six sessions */}
      <section id="sessions" className="bg-white border-y border-[#E4E4E7] scroll-mt-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16">
          <h2 className="text-h2 mb-2">The six sessions</h2>
          <p className="text-[#52525B] max-w-2xl mb-10">
            Each session covers the same ground in the same order: {sessionContract.join(", ").toLowerCase()}.
          </p>
          <ol className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
            {sessions.map((s) => (
              <li key={s.number}>
                <Link
                  href={`/ai-at-work/session/${s.number}`}
                  className="group grid sm:grid-cols-[8rem_1fr] gap-1 sm:gap-6 py-5 hover:bg-[#FAFAFA] transition-colors px-2 -mx-2"
                >
                  <span className="text-sm text-[#52525B]">Session {s.number}</span>
                  <span>
                    <span className="text-lg font-medium group-hover:text-[#1D4ED8] transition-colors">{s.title}</span>
                    <span className="block text-[15px] text-[#3F3F46] mt-1">{s.outcome}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl">
            <span className="font-semibold">Capstone. </span>
            {capstone}
          </p>
        </div>
      </section>

      {/* 6. One system at full size: the scale change */}
      <section className="bg-[#08111F] text-[#FAFAFA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-20 grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center">
          <div>
            <p className="text-[clamp(min(3.5rem,17vw),13vw,10rem)] leading-[0.88] tracking-[-0.045em] font-semibold">
              387<span className="text-white/35">/387</span>
            </p>
            <p className="mt-4 text-white/75 max-w-md">
              hand-checked values correct, at about USD 0.60 a run, in a system we built for an impact investor.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Session 4 is taught from this system</h2>
            <p className="mt-4 text-white/75 leading-relaxed">{lead.what}</p>
            <p className="mt-4 text-white/75 leading-relaxed">
              It gave the same result on a cheaper model. When the AI&apos;s reply is broken, it retries once, then
              stops and says so.
            </p>
          </div>
        </div>
      </section>

      {/* 7. The other systems the demos come from */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-16">
        <h2 className="text-h2 mb-2">Other systems the demos come from</h2>
        <p className="text-[#52525B] max-w-2xl mb-10">All are in daily use. Client names stay private.</p>
        <dl className="grid md:grid-cols-3 gap-x-10 gap-y-8">
          {others.map((e) => (
            <div key={e.key}>
              <dt className="font-semibold">{e.title}</dt>
              <dd className="text-[15px] text-[#3F3F46] mt-2 leading-relaxed">{e.what}</dd>
              <dd className="text-[15px] font-medium mt-3">{e.proves}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 8. Format, dates and price */}
      <section className="bg-white border-y border-[#E4E4E7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 grid md:grid-cols-[18rem_1fr] gap-8">
          <div>
            <h2 className="text-h2">Format, dates and price</h2>
            <p className="mt-4 text-sm text-[#52525B]">
              Training a whole team?{" "}
              <a href="#teams" className="text-[#1D4ED8] underline underline-offset-2">
                Ask about an in-house cohort
              </a>
              .
            </p>
          </div>
          <dl className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
            {[
              ["Format", `${course.sessions} sessions of ${course.hoursPerSession} hours over ${course.weeks} weeks`],
              ["Where", course.format],
              ["Cohort size", `Up to ${course.maxSeats} people, so every lab stays hands-on`],
              ["Schedule", intake.schedule ?? "Weekday evenings or Saturdays: tell us which suits you"],
              ["Next intake", intake.dates ?? "Dates go to applicants first"],
              ["Price", [intake.price ?? "Set with the first intake dates", intake.earlyBird].filter(Boolean).join(". ")],
              ["Tools", course.tools.join(", ")],
            ].map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-[9rem_1fr] gap-1 sm:gap-4 py-3">
                <dt className="font-medium">{k}</dt>
                <dd className="text-[#52525B]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 9. Teams and companies */}
      <section id="teams" className="max-w-6xl mx-auto px-4 sm:px-8 py-16 scroll-mt-14 grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-h2 mb-4">Train your team in-house</h2>
          <p className="text-lg text-[#27272A] leading-relaxed">{team.what}</p>
          <dl className="mt-8 divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
            {[
              ["Team size", team.size],
              ["Price", team.price],
              ["Dates", "Agreed with you"],
              ["Where", "Online, at your offices, or both"],
            ].map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-[9rem_1fr] gap-1 sm:gap-4 py-3">
                <dt className="font-medium">{k}</dt>
                <dd className="text-[#52525B]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="border border-[#E4E4E7] bg-white p-5 sm:p-8">
          <h3 className="text-xl font-semibold tracking-tight mb-1">Ask about a team cohort</h3>
          <p className="text-sm text-[#52525B] mb-6">Tell us about your team and the work you want to automate.</p>
          <TeamInquiryForm />
        </div>
      </section>

      {/* 10. Questions */}
      <section className="max-w-3xl mx-auto px-4 sm:px-8 py-16">
        <h2 className="text-h2 mb-8">Questions people ask</h2>
        <div className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
          {faqs.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="font-medium cursor-pointer list-none flex justify-between gap-4">
                {f.q}
                <span aria-hidden="true" className="text-[#A1A1AA] group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="text-[#52525B] mt-3 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 11. Individual applications */}
      <section id="waitlist" className="bg-[#F4F4F5] border-t border-[#E4E4E7] scroll-mt-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-h2 mb-4">Apply for the 4 January cohort</h2>
            <p className="text-[#52525B] leading-relaxed">
              Tell us the task you want to automate. Your answer shapes the labs, and the examples we show at the free
              60-minute workshop that opens each intake. Up to {course.maxSeats} seats at {intake.price}; the first 3 people
              to confirm a seat pay KES 25,000.
            </p>
          </div>
          <AiAtWorkWaitlistForm />
        </div>
      </section>
    </>
  );
}
