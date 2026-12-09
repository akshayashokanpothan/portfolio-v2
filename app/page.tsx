import { COLORS } from "@/lib/tokens";
import { WORK_ITEMS } from "@/lib/data/work";
import { BlueprintHero } from "@/components/home/BlueprintHero";
import { Metrics, WorkFigures, DecisionLog, Process, Experience, MoreWork, Contact } from "@/components/home/HomeSections";

// Order of the figures on the home page: strongest first.
const FIGURE_ORDER = ["resigna", "factweavers", "meld", "asteradocs"];

export default function Home() {
  const featured = WORK_ITEMS.filter((w) => w.featured).sort((a, b) => FIGURE_ORDER.indexOf(a.slug) - FIGURE_ORDER.indexOf(b.slug));
  const other = WORK_ITEMS.filter((w) => !w.featured);
  // Blip leads the supporting work.
  other.sort((a, b) => (a.slug === "blip" ? -1 : b.slug === "blip" ? 1 : 0));

  return (
    <main style={{ background: COLORS.bg }}>
      <BlueprintHero />
      <Metrics />
      <WorkFigures items={featured} />
      <DecisionLog />
      <Process />
      <Experience />
      <MoreWork items={other} />
      <Contact />
    </main>
  );
}
