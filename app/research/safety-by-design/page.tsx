import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { FadeUp } from "@/components/motion/FadeUp";
import { PaperViewer } from "@/components/research/PaperViewer";
import { FeedbackForm } from "@/components/research/FeedbackForm";
import { ShareButtons } from "@/components/research/ShareButtons";
import { PaperStats } from "@/components/research/PaperStats";
import { VersionHistory } from "@/components/research/VersionHistory";
import { downloadUrl, formatDate, latestPublished, safetyByDesign } from "@/lib/research";

const paper = safetyByDesign;
const latest = latestPublished(paper);
const pageUrl = `https://nallalabs.xyz${paper.href}`;

const title = "Youth-Safe AI in Mental Health: Safety by Design v1.0";
const shareTitle = "AI should shorten the queue to a therapist, not replace one.";
const description =
  "Safety by Design is a policy paper on building youth-safe, AI-augmented mental health access in East Africa: bias-aware design, health data security and human-in-the-loop care, with recommendations from community to continental level.";
const fullTitle = `${paper.title}: ${paper.subtitle}`;
const pdfUrl = `https://nallalabs.xyz${latest.file}`;

export const metadata: Metadata = {
  title,
  description,
  keywords: paper.keywords,
  authors: [{ name: paper.author }],
  alternates: {
    canonical: paper.href,
  },
  openGraph: {
    title: shareTitle,
    description,
    type: "article",
    url: pageUrl,
    siteName: "Nalla Labs",
    publishedTime: latest.publishedAt,
    authors: [paper.author],
    tags: paper.keywords,
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description,
  },
  // Google Scholar / Highwire Press tags so the paper can be indexed.
  other: {
    citation_title: fullTitle,
    citation_author: "Gitonga, Fred Munene",
    citation_author_institution: "Nawe Wellness Limited",
    citation_publication_date: latest.publishedAt.replaceAll("-", "/"),
    citation_online_date: latest.publishedAt.replaceAll("-", "/"),
    citation_pdf_url: pdfUrl,
    citation_abstract_html_url: pageUrl,
    citation_language: "en",
    citation_keywords: paper.keywords.join("; "),
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ScholarlyArticle",
      "@id": `${pageUrl}#paper`,
      headline: fullTitle.slice(0, 110),
      name: fullTitle,
      alternativeHeadline: shareTitle,
      abstract: paper.abstract,
      description,
      keywords: paper.keywords.join(", "),
      inLanguage: "en",
      author: {
        "@type": "Person",
        name: paper.author,
        jobTitle: "Chief Technology Officer",
        affiliation: { "@type": "Organization", name: "Nawe Wellness Limited" },
      },
      publisher: { "@type": "Organization", name: "Nalla Labs", url: "https://nallalabs.xyz" },
      datePublished: latest.publishedAt,
      version: latest.version,
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      image: `${pageUrl}/opengraph-image`,
      about: ["Digital mental health", "AI safety", "Youth", "AI governance"],
      spatialCoverage: { "@type": "Place", name: "East Africa" },
      isAccessibleForFree: true,
      encoding: [
        { "@type": "MediaObject", name: "Full paper (PDF)", contentUrl: pdfUrl, encodingFormat: "application/pdf" },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Nalla Labs", item: "https://nallalabs.xyz" },
        { "@type": "ListItem", position: 2, name: "Research", item: "https://nallalabs.xyz/research" },
        { "@type": "ListItem", position: 3, name: paper.title, item: pageUrl },
      ],
    },
  ],
};

const keyNumbers = [
  {
    value: "1.6 vs 13",
    label: "Mental health workers per 100,000 people in the WHO African Region, against a global average of 13",
  },
  {
    value: "0.2",
    label: "Child and adolescent mental health workers per 100,000 people in the region",
  },
  {
    value: "29 pts",
    label: "Gender gap in mobile internet use across Sub-Saharan Africa; about 205 million women are not online on mobile",
  },
  {
    value: "40–55%",
    label: "Smartphone access among youth at Nairobi health facilities, lowest where facilities serve informal settlements",
  },
];

const commitments = [
  {
    step: "01",
    title: "Bias-aware design",
    body: "Don't assume symptoms look the same for everyone. Distress is described differently across gender, culture and language, and most African languages are still low-resource for AI. No published evaluation tests how mental-health speech models handle Kenyan or East African accents, code-switching or local expressions of distress. That gap has to close, with results broken down by group, before voice AI scales.",
  },
  {
    step: "02",
    title: "Treat health conversations as a high-value target",
    body: "A leaked disclosure of suicidal ideation does far more harm than a leaked email. Models can memorise training data, and cloned voices can impersonate a therapist or a helpline. Nawe's commitments, made before any voice feature ships: no training on raw session transcripts, data minimisation, human review of every AI clinical flag, and identity or voice verification wherever speech is synthesised.",
  },
  {
    step: "03",
    title: "Augmentation, not automation",
    body: "Peer-reviewed work on AI mental-health chatbots finds they can't replicate the warmth, empathy and genuineness of a human therapeutic relationship, and should supplement clinician-led care, with a human stepping in when a tool flags a concerning change. AI should shorten the queue to a therapist and extend their reach between sessions.",
  },
];

const considerations = [
  {
    who: "Gender",
    detail: "Help-seeking and stigma differ by gender, and one model flattens that. A digital-first service that assumes equal phone access can't reach a large share of young women.",
  },
  {
    who: "Youth",
    detail: "Access varies with age, education and neighbourhood, even within Nairobi. Guardian escalation and duty-of-care thresholds need legal review and must be built in before an AI triage feature goes live.",
  },
  {
    who: "Disability",
    detail: "AI accessibility research focuses on visual impairment. Little of it addresses speech and hearing impairments, the very groups a voice feature has to serve well.",
  },
  {
    who: "Conflict & displacement",
    detail: "Refugees face shared-device account risks, surveillance fears and mobile-money fraud. A platform built for one person, one device and one stable identity won't anticipate these.",
  },
];

const recommendations = [
  {
    level: "Community",
    text: "Youth groups, schools and community mental-health programmes should add a short AI-literacy segment to onboarding: what an AI triage tool can and can't do, how to spot a synthetic voice, and how to reach a human counsellor.",
  },
  {
    level: "National",
    text: "Kenya's Ministry of Health and Data Protection Commissioner should make mental-health AI the first sector-specific standard under the National AI Strategy 2025–2030, with human review of AI clinical flags as a licensing condition.",
  },
  {
    level: "National",
    text: "Funders and accelerators should require a disaggregated bias evaluation and a documented human-in-the-loop safeguard before backing youth-led health-tech ventures.",
  },
  {
    level: "Regional",
    text: "The East African Community's health and ICT desks should co-fund a regional extension of efforts like MakerereNLP, building public speech and text data that includes mental-health vocabulary and code-switched speech.",
  },
  {
    level: "Continental",
    text: "The African Union and Africa CDC should commission comparative research on how digital mental-health platforms implement human-in-the-loop safeguards, as an evidence base for continental guidance.",
  },
];

function SectionHeading({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-24">
      <p className="label-mono mb-4">{label}</p>
      <h2 className="text-[1.65rem] sm:text-[2rem] leading-[1.15] tracking-[-0.02em] font-semibold text-[#0A0A0A] mb-6">
        {children}
      </h2>
    </div>
  );
}

export default function SafetyByDesignPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Nav />
      <main className="relative pt-16">
        {/* Article header */}
        <header className="max-w-6xl mx-auto px-8 lg:px-10 pt-14 lg:pt-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm mb-10">
            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 text-[#71717A] hover:text-[#0A0A0A] transition-colors"
            >
              <ArrowLeft size={14} />
              Research
            </Link>
            <span className="text-[#D4D4D8]">/</span>
            <span className="text-[#0A0A0A]">{paper.title}</span>
          </nav>

          <FadeUp>
            <p className="label-mono !text-[#1D4ED8] mb-6">
              {paper.kind} · {paper.category} · v{latest.version}
            </p>
            <h1 className="text-display text-[#0A0A0A] mb-6 max-w-4xl">
              AI should shorten the queue to a therapist, not replace one.
            </h1>
            <p className="text-xl text-[#52525B] leading-relaxed max-w-3xl">
              {paper.title}: {paper.subtitle}. What it takes to put AI into mental health care
              for young Africans without putting them at risk.
            </p>
          </FadeUp>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4E7] py-6">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#0A0A0A] text-[#FAFAFA] text-xs font-semibold flex items-center justify-center">
                {paper.authorInitials}
              </span>
              <div>
                <p className="text-sm font-medium text-[#0A0A0A]">{paper.author}</p>
                <p className="text-xs text-[#71717A]">{paper.authorRole}</p>
              </div>
            </div>
            <p className="label-mono !text-[#52525B]">
              {formatDate(latest.publishedAt)} · {latest.pages} pages · Under review
            </p>
          </div>
        </header>

        {/* Article body + sidebar */}
        <div className="max-w-6xl mx-auto px-8 lg:px-10 pt-10 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] gap-14 lg:gap-20">
            <article className="space-y-20 min-w-0">
              {/* The problem */}
              <section>
                <SectionHeading id="problem" label="The problem">
                  Young Africans are going online faster than safeguards are being built.
                </SectionHeading>
                <div className="space-y-5 text-lg text-[#3F3F46] leading-relaxed">
                  <p>
                    Africa&apos;s mental health workforce is tiny for the need. Digital platforms
                    are the most realistic near-term way to stretch it, and young Kenyans already
                    have real, if uneven, access to the smartphones those platforms need.
                  </p>
                  <p>
                    But the speed that makes digital mental health attractive also makes it
                    dangerous when it&apos;s built carelessly. A model trained on data that
                    doesn&apos;t reflect how a group speaks will misread the people it&apos;s
                    meant to help. A voice feature without safeguards becomes a template for
                    impersonating a therapist. And while Kenya&apos;s sector standards for health
                    AI are still being written, a platform shipping a triage feature is largely
                    setting its own safety bar.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-2 border-t border-l border-[#E4E4E7]">
                  {keyNumbers.map((n) => (
                    <div key={n.value} className="border-r border-b border-[#E4E4E7] p-5 sm:p-6 bg-white">
                      <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A] mb-2">
                        {n.value}
                      </p>
                      <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">{n.label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-[#A1A1AA]">
                  Sources: WHO Regional Committee for Africa (2022), GSMA (2025), Kharono et al.
                  (2022). Full references are in the paper.
                </p>
              </section>

              {/* The argument */}
              <section>
                <SectionHeading id="argument" label="The argument">
                  Three commitments for youth-safe AI in mental health.
                </SectionHeading>
                <p className="text-lg text-[#3F3F46] leading-relaxed mb-8">
                  The paper treats youth safety as a design problem with known failure modes,
                  grounded in decisions made while building{" "}
                  <strong className="text-[#0A0A0A] font-semibold">Nawe</strong>, a youth-led
                  platform connecting individuals, HR teams, schools and NGOs to licensed
                  therapists across Kenya and East Africa.
                </p>
                <ol className="border-t border-[#E4E4E7]">
                  {commitments.map((c) => (
                    <li key={c.step} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-[#E4E4E7] py-6">
                      <span className="label-mono !text-[#1D4ED8] pt-1">{c.step}</span>
                      <div>
                        <p className="font-semibold text-[#0A0A0A] mb-1.5">{c.title}</p>
                        <p className="text-[#52525B] leading-relaxed">{c.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <blockquote className="my-10 border-l-2 border-[#1D4ED8] pl-6">
                  <p className="text-2xl sm:text-[1.75rem] leading-snug tracking-[-0.01em] font-semibold text-[#0A0A0A]">
                    Safeguard first, disclose what isn&apos;t yet known, and let AI extend a
                    therapist&apos;s reach rather than substitute for it.
                  </p>
                </blockquote>
                <p className="text-[#52525B] leading-relaxed">
                  This is a practitioner reflection, not a formal empirical study. The paper marks
                  which claims rest on the author&apos;s product judgement and which on published
                  evidence, and it discloses no user data, clinical outcomes or internal metrics.
                </p>
              </section>

              {/* Who gets left out */}
              <section>
                <SectionHeading id="inclusion" label="Who gets left out">
                  One model, one device, one identity doesn&apos;t fit everyone.
                </SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#E4E4E7]">
                  {considerations.map((c) => (
                    <div key={c.who} className="border-r border-b border-[#E4E4E7] p-5 sm:p-6">
                      <h3 className="font-semibold tracking-tight text-[#0A0A0A] mb-2">{c.who}</h3>
                      <p className="text-sm text-[#52525B] leading-relaxed">{c.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Recommendations */}
              <section>
                <SectionHeading id="recommendations" label="Policy recommendations">
                  From the classroom to the African Union.
                </SectionHeading>
                <ol className="space-y-6">
                  {recommendations.map((r, i) => (
                    <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-2 text-[#3F3F46] leading-relaxed">
                      <span className="label-mono !text-[#1D4ED8] pt-1">0{i + 1}</span>
                      <div>
                        <span className="label-mono !text-[0.6rem] border border-[#E4E4E7] px-1.5 py-0.5 mr-2 align-middle">
                          {r.level}
                        </span>
                        {r.text}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Abstract */}
              <section>
                <SectionHeading id="abstract" label="Abstract">
                  {paper.title}: {paper.subtitle}
                </SectionHeading>
                <p className="text-[#3F3F46] leading-relaxed">{paper.abstract}</p>
                <p className="mt-4 text-sm text-[#71717A]">
                  <span className="font-medium text-[#52525B]">Keywords:</span>{" "}
                  {paper.keywords.join(", ")}
                </p>
              </section>
            </article>

            {/* Sidebar */}
            <aside className="space-y-8">
              <PaperStats paper={paper} version={latest.version} />

              <div>
                <p className="label-mono mb-4">Share this research</p>
                <ShareButtons
                  url={pageUrl}
                  text="AI should shorten the queue to a therapist, not replace one. Safety by Design, on youth-safe AI in East African mental health:"
                />
              </div>

              <div className="border border-[#E4E4E7] bg-white p-6">
                <p className="label-mono mb-3">The paper</p>
                <p className="font-semibold text-[#0A0A0A] mb-1">
                  v{latest.version} · {formatDate(latest.publishedAt)}
                </p>
                <p className="text-sm text-[#52525B] mb-1">
                  {paper.kind} · {latest.pages} pages · {latest.sizeMb} MB PDF
                </p>
                <p className="text-xs text-[#A1A1AA] mb-5">{paper.license}</p>
                <a
                  href={downloadUrl(paper, latest.version, "paper")}
                  download
                  className="flex items-center justify-center gap-2 bg-[#0A0A0A] text-[#FAFAFA] text-sm py-2.5 hover:bg-[#27272A] transition-colors"
                >
                  <Download size={14} />
                  Download PDF
                </a>
              </div>

              {paper.venue ? (
                <div className="border border-dashed border-[#A1A1AA] p-6">
                  <p className="label-mono mb-3">Submitted to</p>
                  <p className="text-sm text-[#0A0A0A] font-medium mb-2">{paper.venue}</p>
                  <p className="text-xs text-[#52525B] leading-relaxed">
                    Theme 2: Safe digital spaces, rights and protection, with links to Themes 1
                    and 4. Under editorial and peer review for the UNDP and ISS policy
                    compendium.
                  </p>
                </div>
              ) : null}

              <div className="border-t border-[#E4E4E7] pt-6">
                <p className="label-mono mb-3">AI-use disclosure</p>
                <p className="text-xs text-[#52525B] leading-relaxed">
                  The hypothesis, themes and central ideas are the author&apos;s. AI tools helped
                  locate and cross-check sources, verify facts, and structure and refine the
                  prose. The author reviewed the analysis and conclusions.
                </p>
              </div>

              <nav aria-label="On this page" className="hidden lg:block lg:sticky lg:top-24 border-t border-[#E4E4E7] pt-6">
                <p className="label-mono mb-4">On this page</p>
                <ul className="space-y-2.5 text-sm">
                  {[
                    ["#problem", "The problem"],
                    ["#argument", "Three commitments"],
                    ["#inclusion", "Who gets left out"],
                    ["#recommendations", "Recommendations"],
                    ["#abstract", "Abstract"],
                    ["#paper", "Read the paper"],
                    ["#versions", "Version history"],
                    ["#feedback", "Send feedback"],
                  ].map(([href, label]) => (
                    <li key={href}>
                      <a href={href} className="text-[#71717A] hover:text-[#0A0A0A] transition-colors">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          </div>
        </div>

        {/* Viewer */}
        <section id="paper" className="py-24 bg-[#F4F4F5] border-y border-[#E4E4E7] scroll-mt-16">
          <div className="max-w-7xl mx-auto px-8 lg:px-10">
            <FadeUp className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="label-mono mb-4">Read the paper</p>
                <h2 className="text-h2 text-[#0A0A0A]">Read it here, or take it with you.</h2>
              </div>
              <p className="text-sm text-[#52525B] max-w-md">
                Free to read and download. Please cite the version number.
              </p>
            </FadeUp>
            <FadeUp delay={0.05}>
              <PaperViewer paper={paper} />
            </FadeUp>
          </div>
        </section>

        {/* Version history */}
        <section id="versions" className="py-24 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-24">
              <FadeUp>
                <p className="label-mono mb-6">Version history</p>
                <h2 className="text-h2 text-[#0A0A0A] mb-6">Every version, on the record.</h2>
                <p className="text-[#52525B] leading-relaxed">
                  Each published version stays available with its date and what changed, so you
                  can cite the exact version you read.
                </p>
              </FadeUp>
              <FadeUp delay={0.1}>
                <VersionHistory paper={paper} />
              </FadeUp>
            </div>
          </div>
        </section>

        {/* Feedback */}
        <section id="feedback" className="py-28 bg-[#F4F4F5] border-y border-[#E4E4E7] scroll-mt-16">
          <div className="max-w-7xl mx-auto px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28">
              <FadeUp>
                <p className="label-mono mb-6">Feedback</p>
                <h2 className="text-h2 text-[#0A0A0A] mb-6">Help close the evidence gaps.</h2>
                <p className="text-[#52525B] leading-relaxed mb-6">
                  The paper is explicit about what isn&apos;t yet known: how speech models handle
                  East African accents and code-switching, AI for speech and hearing impairments,
                  and how platforms put human review into practice.
                </p>
                <p className="text-[#52525B] leading-relaxed">
                  If you have evidence, a correction or a better source, especially from African
                  contexts, send it here. The most useful notes point to a page and say what
                  should change.
                </p>
              </FadeUp>
              <FadeUp delay={0.1}>
                <FeedbackForm paper={paper} />
              </FadeUp>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
