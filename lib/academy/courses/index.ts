// The academy's course list, shown on the academy home page.
import { course as zeroToHero } from "./zero-to-hero";
import { course as aiAtWork } from "./ai-at-work";

export type CourseCard = {
  slug: string;
  title: string;
  audience: string;
  summary: string;
  facts: string[];
  status: string;
};

export const courses: CourseCard[] = [
  {
    slug: aiAtWork.slug,
    title: aiAtWork.title,
    audience: "For business owners and managers",
    summary: aiAtWork.tagline,
    facts: [
      `${aiAtWork.sessions} sessions × ${aiAtWork.hoursPerSession} h`,
      `${aiAtWork.weeks} weeks`,
      "No coding",
    ],
    status: "Starts 4 January 2027",
  },
  {
    slug: "zero-to-hero",
    title: zeroToHero.title,
    audience: "For complete beginners",
    summary:
      "A 26-week path from complete beginner to production-capable software engineer: Go, Linux, PostgreSQL, networking, the web, cloud and AI-enabled systems.",
    facts: ["26 weeks", `~${zeroToHero.totalHours} hours`, "Full time"],
    status: "Curriculum published",
  },
];
