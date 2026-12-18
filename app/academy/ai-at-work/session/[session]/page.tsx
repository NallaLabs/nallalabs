import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { course, sessions, getSession, getExample, sessionContract } from "@/lib/academy/courses/ai-at-work";
import { getSessionContent } from "@/lib/academy/lessons";
import { Markdown } from "@/components/academy/Markdown";

export const dynamicParams = false;

export function generateStaticParams() {
  return sessions.map((s) => ({ session: String(s.number) }));
}

export async function generateMetadata({ params }: PageProps<"/academy/ai-at-work/session/[session]">): Promise<Metadata> {
  const session = getSession(Number((await params).session));
  if (!session) return {};
  return {
    title: `Session ${session.number}: ${session.title} — AI at Work`,
    description: session.outcome,
    alternates: { canonical: `/ai-at-work/session/${session.number}` },
  };
}

export default async function SessionPage({ params }: PageProps<"/academy/ai-at-work/session/[session]">) {
  const session = getSession(Number((await params).session));
  if (!session) notFound();

  const content = await getSessionContent(session.number);
  const prev = getSession(session.number - 1);
  const next = getSession(session.number + 1);

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-8 py-12">
      <nav className="text-sm text-[#52525B] mb-8">
        <Link href="/" className="hover:text-[#0A0A0A]">
          Academy
        </Link>{" "}
        /{" "}
        <Link href="/ai-at-work" className="hover:text-[#0A0A0A]">
          {course.title}
        </Link>{" "}
        / Session {session.number}
      </nav>

      <h1 className="text-h2">{session.title}</h1>
      <p className="mt-2 text-sm text-[#52525B]">
        Session {session.number} of {sessions.length} · {course.hoursPerSession} hours
      </p>
      <p className="mt-4 text-lg text-[#27272A]">{session.outcome}</p>

      <div className="grid sm:grid-cols-2 gap-6 mt-10 text-sm">
        <div className="border border-[#E4E4E7] bg-white p-5">
          <h2 className="font-semibold mb-2">You leave with</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            {session.leaveWith.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <div className="border border-[#E4E4E7] bg-white p-5">
            <h2 className="font-semibold mb-2">Live demo from</h2>
            <ul className="space-y-1">
              {session.builtFrom.map((k) => (
                <li key={k}>{getExample(k).title}</li>
              ))}
            </ul>
          </div>
          <div className="border border-[#E4E4E7] bg-white p-5">
            <h2 className="font-semibold mb-2">Safety</h2>
            <p>{session.safety}</p>
          </div>
        </div>
      </div>

      <div className="mt-12">
        {content ? (
          <Markdown source={content} />
        ) : (
          <div className="border border-dashed border-[#A1A1AA] p-6">
            <p className="font-medium">The notes for this session are still being written.</p>
            <p className="text-sm text-[#52525B] mt-2">Every session follows the same plan:</p>
            <ol className="list-decimal pl-5 mt-3 space-y-1 text-sm text-[#52525B]">
              {sessionContract.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
            <p className="text-sm mt-4">
              <Link href="/ai-at-work#waitlist" className="text-[#1D4ED8] underline underline-offset-2">
                Apply for a seat
              </Link>{" "}
              in the cohort that starts on 4 January 2027.
            </p>
          </div>
        )}
      </div>

      <nav className="grid grid-cols-2 gap-4 mt-16 pt-6 border-t border-[#E4E4E7] text-sm">
        {prev ? (
          <Link href={`/ai-at-work/session/${prev.number}`} className="group">
            <span className="text-[#52525B]">← Session {prev.number}</span>
            <span className="block group-hover:text-[#1D4ED8] line-clamp-2">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/ai-at-work/session/${next.number}`} className="group text-right">
            <span className="text-[#52525B]">Session {next.number} →</span>
            <span className="block group-hover:text-[#1D4ED8] line-clamp-2">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
