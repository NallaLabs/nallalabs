import { NextResponse } from "next/server";
import { sendToInbox } from "@/lib/email";

type ContactPayload = {
  name?: string;
  company?: string;
  email?: string;
  projectType?: string;
  message?: string;
  website?: string;
  // AI at Work waitlist (source: "ai-at-work")
  source?: string;
  role?: string;
  companySize?: string;
  schedule?: string;
  task?: string;
  // AI at Work team inquiry (source: "ai-at-work-team")
  teamSize?: string;
  timing?: string;
};

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as ContactPayload | null;

  if (!body) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = clean(body.name);
  const company = clean(body.company);
  const email = clean(body.email);
  const projectType = clean(body.projectType);
  const message = clean(body.message);
  const website = clean(body.website);

  if (website) {
    return NextResponse.json({ message: "Thanks for reaching out." });
  }

  if (clean(body.source) === "ai-at-work-team") {
    return aiAtWorkTeamInquiry(body, { name, company, email });
  }

  if (clean(body.source) === "ai-at-work") {
    return aiAtWorkWaitlist(body, { name, company, email });
  }

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 },
    );
  }

  const subject = `New inquiry from ${name}${company ? ` at ${company}` : ""}`;
  const text = [
    `Name: ${name}`,
    `Company: ${company || "-"}`,
    `Email: ${email}`,
    `Project type: ${projectType || "-"}`,
    "",
    message,
  ].join("\n");

  const sent = await sendToInbox({ replyTo: email, subject, text });

  if (!sent.ok) {
    return NextResponse.json({ error: sent.error }, { status: sent.status });
  }

  return NextResponse.json({ message: "Inquiry sent." });
}

async function aiAtWorkWaitlist(
  body: ContactPayload,
  { name, company, email }: { name: string; company: string; email: string },
) {
  const task = clean(body.task);

  if (!name || !email || !task) {
    return NextResponse.json(
      { error: "Name, email, and the task you want to automate are required." },
      { status: 400 },
    );
  }

  const subject = `AI at Work application: ${name}${company ? ` at ${company}` : ""}`;
  const text = [
    "Source: ai-at-work",
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "-"}`,
    `Company size: ${clean(body.companySize) || "-"}`,
    `Role: ${clean(body.role) || "-"}`,
    `Preferred schedule: ${clean(body.schedule) || "-"}`,
    "",
    "Task to automate:",
    task,
  ].join("\n");

  const sent = await sendToInbox({ replyTo: email, subject, text });

  if (!sent.ok) {
    return NextResponse.json({ error: sent.error }, { status: sent.status });
  }

  return NextResponse.json({ message: "Application received." });
}

async function aiAtWorkTeamInquiry(
  body: ContactPayload,
  { name, company, email }: { name: string; company: string; email: string },
) {
  const task = clean(body.task);

  if (!name || !email || !company || !task) {
    return NextResponse.json(
      { error: "Name, work email, company, and the work you want to automate are required." },
      { status: 400 },
    );
  }

  const subject = `AI at Work team inquiry: ${company}`;
  const text = [
    "Source: ai-at-work-team",
    `Name: ${name}`,
    `Email: ${email}`,
    `Role: ${clean(body.role) || "-"}`,
    `Company: ${company}`,
    `Team size: ${clean(body.teamSize) || "-"}`,
    `Preferred timing: ${clean(body.timing) || "-"}`,
    "",
    "Work to automate:",
    task,
  ].join("\n");

  const sent = await sendToInbox({ replyTo: email, subject, text });

  if (!sent.ok) {
    return NextResponse.json({ error: sent.error }, { status: sent.status });
  }

  return NextResponse.json({ message: "Inquiry received." });
}
