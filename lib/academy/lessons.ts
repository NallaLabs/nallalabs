import { readFile } from "node:fs/promises";
import path from "node:path";

const CONTENT_DIR = path.join(process.cwd(), "content", "academy");

// Returns null when the file has not been written yet; the page then shows the plan outline.
async function readContent(file: string): Promise<string | null> {
  try {
    return await readFile(file, "utf8");
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw err;
  }
}

/** Zero to Hero: content/academy/zero-to-hero/week-XX/day-N.md */
export function lessonPath(week: number, day: number) {
  return path.join(CONTENT_DIR, "zero-to-hero", `week-${String(week).padStart(2, "0")}`, `day-${day}.md`);
}

export function getLesson(week: number, day: number) {
  return readContent(lessonPath(week, day));
}

/** AI at Work: content/academy/ai-at-work/session-N.md */
export function sessionPath(session: number) {
  return path.join(CONTENT_DIR, "ai-at-work", `session-${session}.md`);
}

export function getSessionContent(session: number) {
  return readContent(sessionPath(session));
}
