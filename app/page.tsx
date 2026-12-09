import { COLORS } from "@/lib/tokens";
import { WORK_ITEMS } from "@/lib/data/work";
import { BlueprintHero } from "@/components/home/BlueprintHero";
import { WorkFigures, DecisionLog, Process, Experience, MoreWork, Contact } from "@/components/home/HomeSections";

// Order of the figures on the home page: strongest first.
const FIGURE_ORDER = ["factweavers", "asteradocs", "resigna"];

export default function Home() {
  const featured = WORK_ITEMS.filter((w) => w.featured).sort((a, b) => FIGURE_ORDER.indexOf(a.slug) - FIGURE_ORDER.indexOf(b.slug));
  const other = WORK_ITEMS.filter((w) => !w.featured);

  return (
    <main style={{ background: COLORS.bg }}>
      <BlueprintHero />
      <WorkFigures items={featured} />
      <DecisionLog />
      <Process />
      <Experience />
      <MoreWork items={other} />
      <Contact />
    </main>
  );
}
