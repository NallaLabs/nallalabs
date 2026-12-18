import type { Metadata } from "next";
import Link from "next/link";
import { courses } from "@/lib/academy/courses";

const description =
  "Practical courses from Nalla Labs: AI at Work for business owners and managers, and Zero to Hero Software Engineering for complete beginners.";

export const metadata: Metadata = {
  title: "Nalla Labs Academy",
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
    <>
      <section className="bg-[#08111F] text-[#FAFAFA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[1] tracking-[-0.04em] font-semibold max-w-3xl">
            Learn by building real systems.
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/75">
            Nalla Labs Academy teaches from systems we have built and run for clients. Each course ends with something
            you built yourself, working.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-16">
        <h2 className="text-h2 mb-10">Courses</h2>
        <ul className="grid md:grid-cols-2 gap-6">
          {courses.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/${c.slug}`}
                className="group flex flex-col h-full border border-[#E4E4E7] bg-white p-6 sm:p-8 hover:border-[#1D4ED8] transition-colors"
              >
                <h3 className="text-2xl font-semibold tracking-tight group-hover:text-[#1D4ED8] transition-colors">
                  {c.title}
                </h3>
                <p className="text-sm text-[#52525B] mt-1">{c.audience}</p>
                <p className="text-[#3F3F46] mt-3 flex-1">{c.summary}</p>
                <p className="flex flex-wrap gap-2 mt-6">
                  {c.facts.map((f) => (
                    <span key={f} className="text-xs border border-[#E4E4E7] px-2 py-1">
                      {f}
                    </span>
                  ))}
                </p>
                <p className="mt-6 text-sm flex justify-between items-baseline">
                  <span className="text-emerald-700">{c.status}</span>
                  <span className="text-[#1D4ED8]">View the course</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
