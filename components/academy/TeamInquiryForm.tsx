"use client";

import { useState } from "react";

const teamSizes = ["Under 8 staff", "8–10 staff", "11–15 staff", "More than 15 staff"];

const field =
  "w-full border border-[#E4E4E7] bg-white px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#0A0A0A] transition-colors";

export function TeamInquiryForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    setErrorMessage(null);

    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) || "").trim();
    const payload = {
      source: "ai-at-work-team",
      name: get("name"),
      email: get("email"),
      role: get("role"),
      company: get("company"),
      teamSize: get("teamSize"),
      timing: get("timing"),
      task: get("task"),
      website: get("website"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(body.error || "We could not send your inquiry.");
      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  };

  if (status === "success") {
    return (
      <div className="py-6">
        <p className="font-semibold text-lg mb-2">Inquiry received.</p>
        <p className="text-sm text-[#52525B]">
          We&apos;ll reply from hello@nallalabs.xyz to agree dates and the processes your team will work on.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="tm-name" className="block text-sm font-medium mb-2">
            Name
          </label>
          <input id="tm-name" name="name" required placeholder="Your name" className={field} />
        </div>
        <div>
          <label htmlFor="tm-email" className="block text-sm font-medium mb-2">
            Work email
          </label>
          <input id="tm-email" name="email" type="email" required placeholder="you@company.com" className={field} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="tm-company" className="block text-sm font-medium mb-2">
            Company
          </label>
          <input id="tm-company" name="company" required placeholder="Company name" className={field} />
        </div>
        <div>
          <label htmlFor="tm-role" className="block text-sm font-medium mb-2">
            Your role
          </label>
          <input id="tm-role" name="role" placeholder="For example: Head of Operations" className={field} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="tm-size" className="block text-sm font-medium mb-2">
            Team size
          </label>
          <select id="tm-size" name="teamSize" className={`${field} appearance-none`} defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {teamSizes.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tm-timing" className="block text-sm font-medium mb-2">
            Preferred timing
          </label>
          <input id="tm-timing" name="timing" placeholder="For example: February, Saturdays" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="tm-task" className="block text-sm font-medium mb-2">
          Work you want your team to automate
        </label>
        <textarea
          id="tm-task"
          name="task"
          required
          rows={4}
          placeholder="For example: our finance team re-types supplier invoices into Excel, and operations tracks tender deadlines by email."
          className={`${field} resize-none`}
        />
      </div>

      {status === "error" && errorMessage ? <p className="text-sm text-red-600">{errorMessage}</p> : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-[#0A0A0A] text-white text-[15px] font-medium py-3 hover:bg-[#27272A] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "Sending..." : "Send team inquiry"}
      </button>
    </form>
  );
}
