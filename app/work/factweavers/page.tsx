import type { Metadata } from "next";
import { FactWeaversView } from "@/components/case-study/factweavers/FactWeaversView";

export const metadata: Metadata = {
  title: "FactWeavers AI: Metrics and Dashboards Business Users Can Trust",
  description:
    "Case study: designing metric creation, dashboard filtering and role-based onboarding for an AI decision platform, told through three decisions and their trade-offs.",
};

export default function Page() {
  return <FactWeaversView />;
}
