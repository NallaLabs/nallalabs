import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StaggerContainer, StaggerItem, FadeUp } from "@/components/motion/FadeUp";
import { formatDate, latestPublished, papers } from "@/lib/research";

type Article = {
  tag?: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  href: string;
};

const articles: Article[] = [
  {
    tag: "Case study",
    date: "Dec 2026",
    readTime: "7 min read",
    title: "From fragmented grant tracking to a shared operations hub",
    excerpt:
      "How a multi-client grant services team consolidated deadlines, documents and leadership visibility into one repeatable Microsoft 365 workspace, now live in day-to-day use.",
    href: "/insights/grants-operations-hub",
  },
  {
    tag: "Case study",
    date: "Jul 2026",
    readTime: "5 min read",
    title: "Closing the gap between design and build on a content platform",
    excerpt:
      "A page-by-page review of built screens against their designs: twelve differences logged, ranked and paired with fixes, and a client layout question answered with a mockup.",
    href: "/insights/design-build-review",
  },
  {
    tag: "Case study",
    date: "Jul 2026",
    readTime: "5 min read",
    title: "Redesigning a customer-segment library for 1,000 audiences, not 7",
    excerpt:
      "How we restructured the customer-segment library in an e-commerce data platform: a scannable table, one filter panel, two fixed actions and status changes kept apart from everything else.",
    href: "/insights/customer-segment-library",
  },
];

function ArticleBody({ article }: { article: Article }) {
  return (
    <>
      <div className="flex items-center gap-3 mb-6">
        {article.tag && (
          <>
            <span className="font-mono text-xs text-[#1D4ED8]">{article.tag}</span>
            <span className="text-[#E4E4E7]">·</span>
          </>
        )}
        <span className="font-mono text-xs text-[#A1A1AA]">{article.date}</span>
        <span className="text-[#E4E4E7]">·</span>
        <span className="font-mono text-xs text-[#A1A1AA]">{article.readTime}</span>
      </div>
      {/* Accent top border on hover */}
      <div className="h-px bg-[#E4E4E7] group-hover:bg-[#1D4ED8] transition-colors duration-150 mb-6" />
      <h3 className="text-base font-semibold text-[#0A0A0A] group-hover:text-[#1D4ED8] leading-snug mb-4 transition-colors duration-150">
        {article.title}
      </h3>
      <p className="text-sm text-[#52525B] leading-relaxed">{article.excerpt}</p>
    </>
  );
}

export function Insights() {
  const [paper] = papers;
  const latest = latestPublished(paper);

  return (
    <section id="insights" className="py-28">
      <div className="max-w-7xl mx-auto px-8 lg:px-10">
        <FadeUp className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="label-mono mb-4">Insights</p>
            <h2 className="text-h2 text-[#0A0A0A] max-w-md">
              Thinking out loud.
            </h2>
          </div>
          <Link
            href="/research"
            className="inline-flex items-center gap-2 text-sm text-[#52525B] hover:text-[#0A0A0A] transition-colors"
          >
            All research <ArrowRight size={14} />
          </Link>
        </FadeUp>

        {/* Latest research */}
        <FadeUp className="mb-6">
          <Link
            href={paper.href}
            className="group grid grid-cols-1 md:grid-cols-[auto_1fr_auto] items-center gap-6 bg-[#0A0A0A] text-[#FAFAFA] p-8 hover:bg-[#18181B] transition-colors"
          >
            <span className="label-mono !text-[#93C5FD]">
              Latest research · {paper.kind} v{latest.version}
            </span>
            <span>
              <span className="block text-lg font-semibold tracking-tight mb-1">
                {paper.title}: Nairobi&apos;s traffic isn&apos;t just a road problem. It&apos;s a
                coordination problem.
              </span>
              <span className="block text-sm text-white/60">
                {paper.author} · {formatDate(latest.publishedAt)} · Free to read and download
              </span>
            </span>
            <span className="inline-flex items-center gap-2 text-sm whitespace-nowrap">
              Read the research
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <StaggerItem key={article.title}>
              <Link href={article.href} className="block border border-[#E4E4E7] p-8 group hover:border-[#1D4ED8] transition-colors duration-150 h-full">
                <ArticleBody article={article} />
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
