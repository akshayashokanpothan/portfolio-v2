// Content for the case-file home (branch home-casefile).
// Anything in [brackets] is unconfirmed: it renders in amber and must be replaced with a real, sourced value before publishing.

export type FigureKind = "resigna" | "factweavers" | "meld" | "asteradocs";

export interface CaseMetric {
  id: string; // e.g. "SHIPPED"
  value: string;
  detail: string;
  source: string; // where the number comes from
}

export interface CaseFile {
  slug: FigureKind;
  href: string | null;
  product: string;
  category: string;
  year: string;
  status: string;
  statusTone: "live" | "progress";
  headline: string;
  figureCaption: string;
  recreation?: string; // label shown on the drawing when it is not a product screen
  spec: { role: string; team: string; timeline: string; status: string; read: string };
  metrics: CaseMetric[];
  decision: { label: string; text: string };
  nda?: { chapters: string[] };
}

export const CASE_FILES: CaseFile[] = [
  {
    slug: "resigna",
    href: "/work/resigna",
    product: "Resigna",
    category: "AI research tool",
    year: "2026",
    status: "Live",
    statusTone: "live",
    headline: "Keeping the evidence chain from a participant's quote to the decision it supports",
    figureCaption: "Evidence chain",
    spec: {
      role: "Designer, built by directing AI agents",
      team: "Solo",
      timeline: "Nov – Dec 2026",
      status: "Live in production",
      read: "[x] min · Highlights / Full",
    },
    metrics: [
      { id: "SHIPPED", value: "Live", detail: "Free, Pro and Atlas plans; billing verified with a real payment", source: "Payment record, 8 Dec 2026" },
      { id: "ENGINES", value: "3", detail: "Basic, Motif and Chorus analysis engines", source: "Product, Dec 2026" },
      { id: "USAGE", value: "Not measured yet", detail: "Early-access figures go here once they are real", source: "[analytics, date range]" },
    ],
    decision: { label: "Decision", text: "[How the evidence chain is structured]" },
  },
  {
    slug: "factweavers",
    href: "/work/factweavers",
    product: "FactWeavers AI",
    category: "AI decision intelligence",
    year: "2025–26",
    status: "Shipped",
    statusTone: "live",
    headline: "Turning enterprise data into decision-ready narratives",
    figureCaption: "Metric workspace",
    recreation: "Recreation · not a product screen",
    spec: {
      role: "Product Designer 2",
      team: "[3 or 4] designers · PM · eng",
      timeline: "Aug 2025 – Mar 2026",
      status: "Shipped",
      read: "[x] min · Highlights / Full",
    },
    metrics: [
      { id: "SCOPE", value: "[~40%] of product", detail: "Designed end to end: metrics, onboarding, filters, theming", source: "[confirm wording of your scope]" },
      { id: "DECISIONS", value: "3", detail: "Logged with the options and the trade-off taken", source: "Case file D01–D03" },
      { id: "OUTCOME", value: "[Outcome figure]", detail: "[What changed, for whom]", source: "[source, sample, baseline]" },
    ],
    decision: { label: "Decision D02", text: "Reasoning and sources instead of a confidence score [confirm it was your call]" },
  },
  {
    slug: "meld",
    href: null,
    product: "Meld by IDEO Graphics",
    category: "Design system",
    year: "2026",
    status: "In progress",
    statusTone: "progress",
    headline: "A token-based design system shared by a design team and its website",
    figureCaption: "Token → component → page",
    spec: {
      role: "Lead Product Designer",
      team: "[x] designers · I lead and mentor",
      timeline: "Oct 2026 – present",
      status: "In progress",
      read: "Case study coming soon",
    },
    metrics: [
      { id: "TOKENS", value: "[x] tokens", detail: "[Tier structure, e.g. primitive / alias / component]", source: "[Figma variables export]" },
      { id: "COMPONENTS", value: "[x] components", detail: "In the shared Figma library", source: "[library count, date]" },
      { id: "ADOPTION", value: "Too early", detail: "Said plainly until there is a measure", source: "[how adoption will be measured]" },
    ],
    decision: { label: "Decision", text: "[The key token or structure decision]" },
  },
  {
    slug: "asteradocs",
    href: "/work/asteradocs",
    product: "AsteraDocs",
    category: "Enterprise document management",
    year: "2024–25",
    status: "Shipped",
    statusTone: "live",
    headline: "Role-based access to semiconductor documentation, without engineering in the loop",
    figureCaption: "Role-based access",
    recreation: "Recreation · no client screens",
    spec: {
      role: "Sole UX designer",
      team: "[PM · eng size]",
      timeline: "Dec 2024 – May 2025",
      status: "Shipped · NDA",
      read: "[x] min · public chapters",
    },
    metrics: [
      { id: "ACCESS", value: "~8", detail: "Role-based access levels, plus custom user levels", source: "Product spec (NDA-safe count)" },
      { id: "ADMIN", value: "No-code", detail: "Admin panel so teams manage roles without engineering", source: "Shipped feature" },
      { id: "OUTCOME", value: "[Ticket reduction]", detail: "Confirm from the ticket log before publishing", source: "[ticket log, period]" },
    ],
    decision: { label: "Decision", text: "[The key structural decision]" },
    nda: { chapters: ["The problem", "Access model", "Admin panel", "Trade-offs", "Outcome"] },
  },
];

export const LAB = [
  { title: "Pace AI", tag: "Mobile · AI", status: "Live", body: "An AI fitness coach I designed and built end to end.", link: null as string | null, icon: "pulse" },
  { title: "Blueprint City", tag: "This site · SVG", status: "Live", body: "The interactive hero on this site: tokens, components, flows and shipped UI drawn as a city. About 9 kB.", link: null as string | null, icon: "city" },
  { title: "Blip", tag: "[Category]", status: "Soon", body: "[One line on what Blip is and who it's for.]", link: null as string | null, icon: "blip" },
];

export const OPERATOR = [
  ["Role", "Product Designer · Lead"],
  ["Based in", "Kerala, India"],
  ["Specialty", "Systems for B2B SaaS, analytics and AI"],
  ["Also", "Front-end: I prototype and ship in code"],
  ["Education", "B.Tech ECE · CE Thalassery · 2022"],
  ["Tools", "Figma · Claude · [your tools]"],
] as const;
