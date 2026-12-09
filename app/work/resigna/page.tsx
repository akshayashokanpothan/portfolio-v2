import type { Metadata } from "next";
import { ResignaView } from "@/components/case-study/resigna/ResignaView";

export const metadata: Metadata = {
  title: "Resigna: Evidence-backed Research Platform | Akshay P",
  description:
    "Case study: an AI research tool for UX researchers where every insight traces back to the exact quote it came from, designed end to end and built by directing AI agents.",
};

export default function Page() {
  return <ResignaView />;
}
