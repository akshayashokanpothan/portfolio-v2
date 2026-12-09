// Profile content for the home page. Items in [brackets] must be confirmed before publishing.

export const PROFILE = {
  name: "Akshay P",
  title: "Product Designer",
  headline: "Product designer with 5+ years shaping AI-powered analytics, data tooling and enterprise SaaS, from research to shipped systems.",
  location: "Kerala, India",
};

export const METRICS = [
  { value: "5+", label: "Years in product design", note: "B2B SaaS & AI" },
  { value: "10+", label: "Enterprise platforms shipped", note: "B2B SaaS, data and AI" },
  { value: "[3]", label: "AI-powered products", note: "[confirm count]" },
  { value: "0→1", label: "End-to-end ownership", note: "Research through delivery" },
];

export const EXPERIENCE = [
  {
    company: "IDEO Graphics",
    role: "Lead Product Designer",
    location: "[location]",
    duration: "Oct 2026 – Present",
    impact:
      "Building the token-based design system Meld, leading and mentoring designers, and shaping the website information architecture.",
  },
  {
    company: "Dbiz AI Solutions",
    role: "Product Designer 2",
    location: "[location]",
    duration: "Aug 2025 – Mar 2026",
    impact:
      "Owned end-to-end design for FactWeavers AI, a BI and data platform: KPI metrics framework, onboarding, dashboard filtering, and white-label theming.",
  },
  {
    company: "Innovatily Inc.",
    role: "Product Designer",
    location: "Bangalore, Karnataka",
    duration: "Dec 2024 – May 2025",
    impact:
      "Sole UX designer on AsteraDocs, a role-based platform for semiconductor product documentation. Also worked on 1Unified, ComChat and Aptive.",
  },
  {
    company: "Imiot Tech.",
    role: "Lead Product Designer",
    location: "Kannur, Kerala",
    duration: "Jul 2022 – Dec 2024",
    impact:
      "Led product design across the team's SaaS products, including Hireit with a team of eight designers, and set up the design system.",
  },
  {
    company: "Imiot Tech.",
    role: "Founding Product Designer",
    location: "Kannur, Kerala",
    duration: "Jun 2020 – Jul 2022",
    impact: "Set up the company's first design practice and shipped early product interfaces, including ShareInfo.",
  },
];

export const PRINCIPLES = [
  { title: "Systems over screens", detail: "A screen is one output of a system. Design the system first." },
  { title: "Business-driven UX", detail: "Every flow ties back to a metric someone in the room cares about." },
  { title: "Design for clarity", detail: "If it needs a tooltip to explain itself, it needs a redesign." },
  { title: "Fast, honest iteration", detail: "Show rough work early. Precision comes after direction is right." },
];

// Decision log on the home page. One line each; every [bracket] needs a real, defensible answer before publishing.
export const DECISIONS = [
  {
    project: "resigna",
    context: "Researchers lose the link between a quote and the decision it backs",
    decided: "[How the evidence chain is structured]",
    rejected: "[The D14 trade-off]",
    outcome: "Live. No usage figures yet.",
  },
  {
    project: "factweavers",
    context: "[The problem, in one line]",
    decided: "[The option you chose]",
    rejected: "[The option you dropped, and why]",
    outcome: "[Sourced figure, with its timeframe]",
  },
  {
    project: "meld",
    context: "[What each project rebuilt before Meld]",
    decided: "[The key token or structure decision]",
    rejected: "[The alternative you rejected]",
    outcome: "In progress.",
  },
  {
    project: "asteradocs",
    context: "Role-based access to semiconductor documentation and tickets",
    decided: "[The key structural decision]",
    rejected: "[The alternative you rejected]",
    outcome: "[Ticket reduction figure, confirmed from the ticket log]",
  },
];

// Leave email empty to hide the email button.
export const CONTACT = {
  email: "",
  linkedin: "",
  behance: "https://www.behance.net/akshayashokan1",
};
