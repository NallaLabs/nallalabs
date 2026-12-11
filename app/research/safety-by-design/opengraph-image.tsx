import { researchShareImage } from "@/lib/research-og";

export const alt = "Safety by Design: AI should shorten the queue to a therapist, not replace one.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return researchShareImage({
    label: "POLICY PAPER · SAFETY BY DESIGN v1.0",
    title: "AI should shorten the queue to a therapist, not replace one.",
    subtitle: "Youth-safe, AI-augmented mental health access in East Africa. By Fred Munene Gitonga.",
    size,
  });
}
