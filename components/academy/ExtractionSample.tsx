"use client";

import { useState } from "react";

// A labelled sample of what participants build in session 4: documents in, checked record out.
// All figures are made up for the demo, and the arithmetic in each check is correct.

type Check = { kind: "ok" | "flag"; text: string };
type Doc = {
  id: string;
  name: string;
  kind: string;
  fields: { label: string; value: string; quote: string }[];
  check: Check;
};

const docs: Doc[] = [
  {
    id: "quote",
    name: "Supplier quote",
    kind: "PDF, 2 pages",
    fields: [
      { label: "Line items", value: "KES 14,500", quote: "Cartons 9,000 · Labels 3,500 · Delivery 2,000" },
      { label: "Quoted total", value: "KES 15,000", quote: "“TOTAL KES 15,000.00”" },
    ],
    check: {
      kind: "flag",
      text: "The line items add up to KES 14,500, but the quote says 15,000. Left for a person to check.",
    },
  },
  {
    id: "invoice",
    name: "Supplier invoice",
    kind: "PDF, 1 page",
    fields: [
      { label: "Subtotal", value: "KES 42,000", quote: "“Subtotal 42,000.00”" },
      { label: "VAT 16%", value: "KES 6,720", quote: "“VAT @16% 6,720.00”" },
      { label: "Total due", value: "KES 48,720", quote: "“TOTAL DUE KES 48,720.00”" },
    ],
    check: { kind: "ok", text: "Re-added by code: 42,000 + 6,720 = 48,720. Matches the invoice." },
  },
  {
    id: "mpesa",
    name: "M-Pesa statement",
    kind: "PDF, 6 pages",
    fields: [
      { label: "Opening balance", value: "KES 18,300", quote: "“Opening Balance 18,300.00”" },
      { label: "Paid in", value: "KES 312,400", quote: "“Total Paid In 312,400.00”" },
      { label: "Paid out", value: "KES 287,150", quote: "“Total Withdrawn 287,150.00”" },
      { label: "Closing balance", value: "KES 43,550", quote: "“Closing Balance 43,550.00”" },
    ],
    check: { kind: "ok", text: "Re-added by code: 18,300 + 312,400 − 287,150 = 43,550. Matches the statement." },
  },
  {
    id: "email",
    name: "Client email",
    kind: "Inbox",
    fields: [
      { label: "Request", value: "40 cartons, delivered", quote: "“Can you deliver 40 cartons to our Thika store?”" },
      { label: "Needed by", value: "Friday", quote: "“…by Friday if possible”" },
      { label: "Draft reply", value: "Ready", quote: "Confirms quantity and asks for the delivery contact" },
    ],
    check: { kind: "flag", text: "Draft only. Nothing is sent until a person approves it." },
  },
];

export function ExtractionSample() {
  const [active, setActive] = useState(docs[0].id);
  const doc = docs.find((d) => d.id === active)!;

  return (
    <figure className="m-0 min-w-0 border border-[#D4D4D8] bg-white shadow-[0_1px_0_rgba(10,10,10,0.04),0_24px_48px_-24px_rgba(10,10,10,0.18)]">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#E4E4E7] px-4 sm:px-5 py-3 text-sm">
        <span className="font-medium">Documents in, checked record out</span>
        <span className="text-[#52525B]">Sample data</span>
      </figcaption>

      <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[13rem_minmax(0,1fr)]">
        <div
          role="group"
          aria-label="Choose a sample document"
          className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))] sm:flex sm:flex-col border-b sm:border-b-0 sm:border-r border-[#E4E4E7]"
        >
          {docs.map((d) => {
            const on = d.id === active;
            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(d.id)}
                className={`min-w-0 text-left px-4 sm:px-5 py-3 border-l-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8] ${
                  on ? "border-[#1D4ED8] bg-[#EFF6FF]" : "border-transparent hover:bg-[#FAFAFA]"
                }`}
              >
                <span className={`block text-sm font-medium ${on ? "text-[#1D4ED8]" : "text-[#0A0A0A]"}`}>{d.name}</span>
                <span className="block text-xs text-[#52525B] mt-0.5">{d.kind}</span>
                <span
                  className={`block text-xs mt-1 ${d.check.kind === "flag" ? "text-[#92400E]" : "text-[#166534]"}`}
                >
                  {d.check.kind === "flag" ? "Needs a person" : "Checked"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="p-4 sm:p-5" aria-live="polite">
          <table className="w-full table-fixed text-sm border-collapse">
            <caption className="sr-only">Fields read from the {doc.name.toLowerCase()}, with their source</caption>
            <thead>
              <tr className="text-left text-[#52525B]">
                <th scope="col" className="w-[34%] md:w-[24%] font-normal pb-2 pr-3">
                  Field
                </th>
                <th scope="col" className="md:w-[28%] font-normal pb-2 pr-3">
                  Value
                </th>
                <th scope="col" className="font-normal pb-2 hidden md:table-cell">
                  From the document
                </th>
              </tr>
            </thead>
            <tbody>
              {doc.fields.map((f) => (
                <tr key={f.label} className="border-t border-[#F4F4F5] align-top">
                  <td className="py-2 pr-3 text-[#52525B] break-words">{f.label}</td>
                  <td className="py-2 pr-3 font-medium tabular-nums">{f.value}</td>
                  <td className="py-2 text-[#52525B] hidden md:table-cell">{f.quote}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p
            className={`mt-4 px-3 py-2.5 text-sm leading-relaxed ${
              doc.check.kind === "flag" ? "bg-[#FEF3C7] text-[#78350F]" : "bg-[#F0FDF4] text-[#14532D]"
            }`}
          >
            <span className="font-semibold">{doc.check.kind === "flag" ? "Review flag. " : "Check passed. "}</span>
            {doc.check.text}
          </p>
        </div>
      </div>
    </figure>
  );
}
