import type { Metadata } from "next";
import Link from "next/link";
import { course as aiAtWork, intake, sessions } from "@/lib/academy/courses/ai-at-work";
import { course as zeroToHero } from "@/lib/academy/courses/zero-to-hero";
import { publicSans } from "@/lib/academy/fonts";

const description =
  "Nalla Labs Academy: AI at Work, a hands-on AI automation course for business owners and managers in Kenya, starting 4 January 2027. Also Zero to Hero Software Engineering for complete beginners.";

export const metadata: Metadata = {
  title: "Nalla Labs Academy: AI automation at work, and software engineering",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Nalla Labs Academy",
    description,
    type: "website",
    url: "https://academy.nallalabs.xyz",
    siteName: "Nalla Labs",
  },
};

export default function AcademyPage() {
  return (
    <div className={publicSans.className}>
      {/* Lead course: AI at Work */}
      <section className="border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16 pb-14 sm:pb-20 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-x-14 gap-y-10 items-end">
          <div>
            <h1 className="text-[clamp(min(2.1rem,9.5vw),4.6vw,4.5rem)] leading-[1.02] tracking-[-0.03em] font-semibold max-w-[20ch] text-balance">
              Learn to put AI to work in your business
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#27272A]">
              {aiAtWork.title} is our hands-on course for business owners and managers in Kenya. In{" "}
              {aiAtWork.sessions} sessions you build one automation on your own documents or inbox, and the checks
              that show it&apos;s right. No coding.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/ai-at-work"
                className="bg-[#1D4ED8] text-white text-[15px] font-medium px-6 py-3 hover:bg-[#1E40AF] transition-colors"
              >
                See the AI at Work course
              </Link>
              <Link
                href="/ai-at-work#waitlist"
                className="text-[15px] underline underline-offset-4 hover:text-[#1D4ED8]"
              >
                Apply for a seat
              </Link>
            </div>
            <p className="mt-6 text-[15px] text-[#3F3F46]">
              Training a team?{" "}
              <Link href="/ai-at-work#teams" className="text-[#1D4ED8] underline underline-offset-2">
                Ask about an in-house cohort
              </Link>
            </p>
          </div>

          <dl className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7] text-[15px]">
            {[
              ["Next cohort", intake.dates ?? "Dates go to applicants first"],
              ["Format", `${aiAtWork.sessions} sessions of ${aiAtWork.hoursPerSession} hours over ${aiAtWork.weeks} weeks`],
              ["Group", `Up to ${aiAtWork.maxSeats} people`],
              ["Price", [intake.price ?? "Set with the first intake dates", intake.earlyBird].filter(Boolean).join(". ")],
            ].map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-[minmax(0,7rem)_minmax(0,1fr)] gap-x-4 gap-y-0.5 py-3">
                <dt className="text-[#52525B]">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What the AI at Work sessions cover */}
      <section className="bg-white border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
          <h2 className="text-h2 mb-8">What you learn in AI at Work</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {sessions.map((s) => (
              <li key={s.number}>
                <Link href={`/ai-at-work/session/${s.number}`} className="group block">
                  <span className="text-sm text-[#52525B]">Session {s.number}</span>
                  <span className="block mt-1 text-lg font-medium group-hover:text-[#1D4ED8] transition-colors">
                    {s.title}
                  </span>
                  <span className="block mt-2 text-[15px] text-[#3F3F46] leading-relaxed">{s.outcome}</span>
                </Link>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-lg font-semibold tracking-tight">{aiAtWork.principle}</p>
        </div>
      </section>

      {/* The other course */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <h2 className="text-h2 mb-8">Also at the academy</h2>
        <Link
          href="/zero-to-hero"
          className="group grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_auto] gap-6 items-end border border-[#E4E4E7] bg-white p-6 sm:p-8 hover:border-[#1D4ED8] transition-colors"
        >
          <span>
            <span className="block text-2xl font-semibold tracking-tight break-words hyphens-auto group-hover:text-[#1D4ED8] transition-colors">
              {zeroToHero.title}
            </span>
            <span className="block text-sm text-[#52525B] mt-1">For complete beginners · 26 weeks, full time</span>
            <span className="block mt-4 max-w-3xl text-[#3F3F46] leading-relaxed">
              From complete beginner to production-capable software engineer: Go, Linux, PostgreSQL, networking, the
              web, cloud and AI-enabled systems. The full curriculum is published.
            </span>
          </span>
          <span className="text-[15px] text-[#1D4ED8]">See the curriculum</span>
        </Link>
      </section>
    </div>
  );
}
