import { publicSans } from "@/lib/academy/fonts";

export default function AiAtWorkLayout({ children }: { children: React.ReactNode }) {
  return <div className={publicSans.className}>{children}</div>;
}
