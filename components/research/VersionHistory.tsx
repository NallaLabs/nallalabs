import { Download } from "lucide-react";
import { downloadUrl, formatDate, type Paper } from "@/lib/research";

const statusStyles = {
  current: "border-[#1D4ED8] text-[#1D4ED8] bg-[#EFF6FF]",
  superseded: "border-[#E4E4E7] text-[#A1A1AA]",
  "in-progress": "border-dashed border-[#A1A1AA] text-[#52525B]",
} as const;

const statusLabels = {
  current: "Current",
  superseded: "Superseded",
  "in-progress": "In progress",
} as const;

/** Timeline of every version of a paper, with what changed and download links. */
export function VersionHistory({ paper }: { paper: Paper }) {
  return (
    <ol className="relative border-l border-[#E4E4E7]">
      {paper.versions.map((v) => (
        <li key={v.version} className="relative pl-8 pb-10 last:pb-0">
          <span
            className={`absolute -left-[5px] top-1.5 h-[9px] w-[9px] ${
              v.status === "current"
                ? "bg-[#1D4ED8]"
                : v.status === "in-progress"
                  ? "bg-[#FAFAFA] border border-dashed border-[#A1A1AA]"
                  : "bg-[#D4D4D8]"
            }`}
            aria-hidden
          />
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="text-xl font-semibold tracking-tight text-[#0A0A0A]">v{v.version}</span>
            <span className={`label-mono !text-[0.65rem] border px-2 py-0.5 ${statusStyles[v.status]}`}>
              {statusLabels[v.status]}
            </span>
            <span className="text-sm text-[#A1A1AA]">
              {v.status === "in-progress" ? "Upcoming" : formatDate(v.publishedAt)}
            </span>
          </div>
          <ul className="space-y-1.5 mb-4">
            {v.changes.map((c) => (
              <li key={c} className="text-sm text-[#52525B] leading-relaxed">
                — {c}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {v.file ? (
              <a
                href={downloadUrl(paper, v.version, "paper")}
                download
                className="inline-flex items-center gap-2 text-sm text-[#0A0A0A] border-b border-[#0A0A0A] pb-0.5 hover:text-[#1D4ED8] hover:border-[#1D4ED8] transition-colors"
              >
                <Download size={13} />
                Full paper v{v.version}
                {v.sizeMb ? ` (${v.sizeMb} MB)` : ""}
              </a>
            ) : null}
            {v.deck ? (
              <a
                href={downloadUrl(paper, v.version, "deck")}
                download
                className="inline-flex items-center gap-2 text-sm text-[#0A0A0A] border-b border-[#0A0A0A] pb-0.5 hover:text-[#1D4ED8] hover:border-[#1D4ED8] transition-colors"
              >
                <Download size={13} />
                Briefing, {v.deck.pages} slides ({v.deck.sizeMb} MB)
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
