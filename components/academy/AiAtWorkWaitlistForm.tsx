"use client";

import { useState } from "react";

const roles = [
  "Business owner",
  "Operations / admin manager",
  "Finance manager",
  "Executive assistant",
  "Team lead",
  "Other",
];

const companySizes = ["Just me", "2–10 staff", "11–50 staff", "51–200 staff", "200+ staff"];

const schedules = ["Weekday evenings", "Saturdays", "Either", "Team cohort for my company"];

const field =
  "w-full border border-[#E4E4E7] bg-white px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#0A0A0A] transition-colors";

export function AiAtWorkWaitlistForm() {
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
      source: "ai-at-work",
      name: get("name"),
      email: get("email"),
      company: get("company"),
      role: get("role"),
      companySize: get("companySize"),
      schedule: get("schedule"),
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
      if (!response.ok) throw new Error(body.error || "We could not send your application.");
      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  };

  if (status === "success") {
    return (
      <div className="border border-[#E4E4E7] bg-white p-10 text-center">
        <p className="font-semibold text-lg mb-2">Application received.</p>
        <p className="text-sm text-[#52525B]">
          We&apos;ll reply from hello@nallalabs.xyz about your seat in the 4 January cohort.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="aw-name" className="block text-sm font-medium mb-2">
            Name
          </label>
          <input id="aw-name" name="name" required placeholder="Your name" className={field} />
        </div>
        <div>
          <label htmlFor="aw-email" className="block text-sm font-medium mb-2">
            Email
          </label>
          <input id="aw-email" name="email" type="email" required placeholder="you@company.com" className={field} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="aw-company" className="block text-sm font-medium mb-2">
            Company
          </label>
          <input id="aw-company" name="company" placeholder="Company name" className={field} />
        </div>
        <div>
          <label htmlFor="aw-size" className="block text-sm font-medium mb-2">
            Company size
          </label>
          <select id="aw-size" name="companySize" className={`${field} appearance-none`} defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {companySizes.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="aw-role" className="block text-sm font-medium mb-2">
            Your role
          </label>
          <select id="aw-role" name="role" className={`${field} appearance-none`} defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="aw-schedule" className="block text-sm font-medium mb-2">
            Preferred schedule
          </label>
          <select id="aw-schedule" name="schedule" className={`${field} appearance-none`} defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {schedules.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="aw-task" className="block text-sm font-medium mb-2">
          The task you want to automate
        </label>
        <textarea
          id="aw-task"
          name="task"
          required
          rows={4}
          placeholder="For example: every month we copy figures from supplier invoices and M-Pesa statements into a spreadsheet and check the totals by hand."
          className={`${field} resize-none`}
        />
      </div>

      {status === "error" && errorMessage ? <p className="text-sm text-red-600">{errorMessage}</p> : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-[#1D4ED8] text-white text-[15px] font-medium py-3 hover:bg-[#1E40AF] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "Sending..." : "Send application"}
      </button>
    </form>
  );
}
