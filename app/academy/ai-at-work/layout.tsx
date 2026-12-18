import { Public_Sans } from "next/font/google";

// AI at Work is set in Public Sans (SIL Open Font License), chosen with the taste-skill style pass.
const publicSans = Public_Sans({ subsets: ["latin"], display: "swap" });

export default function AiAtWorkLayout({ children }: { children: React.ReactNode }) {
  return <div className={publicSans.className}>{children}</div>;
}
