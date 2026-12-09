"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { Callout, StatPop } from "@/components/ui/CaseStudyPrimitives";
import { COLORS, fontBody, fontDisplay, fontMono } from "@/lib/tokens";
import { ViewToggle, type CaseStudyView } from "@/components/case-study/shared/ViewToggle";

/*
 * Source: "Resigna Case Study" HTML (9 Dec 2026), supplied by Akshay.
 * Every fact below comes from that file. Anything in [brackets] is a gap for Akshay to fill
 * with a real figure or answer before publishing. Do not replace brackets with estimates.
 */

const sectionStyle = { padding: "80px 0", borderTop: `1px solid ${COLORS.border}` } as const;
const bodyStyle = { fontFamily: fontBody, fontSize: 16, lineHeight: 1.7, color: COLORS.inkSoft, marginTop: 16, maxWidth: 680 } as const;
const labelStyle = { fontFamily: fontMono, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: COLORS.muted } as const;
const IMG = "/projects/resigna";

const SUMMARY =
  "An AI research tool for UX researchers where every insight can be walked back to the exact quote it came from. I designed the whole product and directed AI agents to build it, from the design system to live billing.";

const PROBLEM =
  "UX research is scattered across interview recordings and transcripts, notes, surveys, support feedback, PDFs, spreadsheets, Miro boards, Notion pages and the FigJam board where synthesis actually happens. Researchers end up organising instead of understanding.";

const CONSEQUENCES = [
  { title: "Insights lose their evidence", detail: "A sticky note rarely points back to the quote, the participant or the source. FigJam's AI sorting, for example, tends to drop that link." },
  { title: "Patterns across studies are invisible", detail: "Teams repeat research because earlier findings are hard to find." },
  { title: "Decisions rest on opinion", detail: "Without a traceable chain, a design call is hard to defend to a stakeholder." },
];

const WHO = [
  { role: "UX researchers", detail: "Who run interviews and tests and need to synthesise findings without losing the link back to what participants said." },
  { role: "Design and product teams", detail: "Who need to find earlier findings across studies instead of repeating research." },
  { role: "Stakeholders", detail: "Who are asked to accept a design decision and need to see the evidence behind it. Viewers are free on every plan." },
];

const CHAIN = ["Source", "Quote", "Observation", "Theme", "Insight", "Opportunity", "Decision"];

const PRINCIPLES = [
  { title: "Evidence before opinion", detail: "Original research is never silently changed." },
  { title: "AI is an assistant", detail: "It suggests and explains why. A human accepts, edits or dismisses." },
  { title: "AI is labelled, in context", detail: "Shown as cards inside the workflow, never a chat every task must start in." },
  { title: "No unsupported claims", detail: "No hidden contradictions, no invented confidence scores, no fabricated quotes." },
  { title: "Consent from day one", detail: "Limited-consent material is excluded from AI by default. Withdrawn consent hides and can purge data." },
];

const ROLE = [
  { title: "Setting direction", detail: "Wrote the product vision and brand source-of-truth documents every agent session starts from. Chose a FigJam-style canvas for synthesis and two-way sync with FigJam." },
  { title: "Making the calls only a designer should make", detail: "Naming (the R-Agent page, the engine names Motif and Chorus), pricing, what is free, consent behaviour, and what AI may and may not do." },
  { title: "Setting the quality bar", detail: "Asked for a design system with the rigour of IBM Carbon, and audited screenshots before anything reached the beta channel." },
  { title: "Running the release gates", detail: "“Go for BA” (beta access) and “go for GA” (production) were my go-aheads. Risky work such as billing was held back from production until I decided." },
  { title: "Testing like a user", detail: "Ran a guided 19-stage end-to-end test, filed bugs in Linear, and reviewed each fix with screenshots before approving it." },
];

const PHASES = [
  ["0", "Stabilise", "Create-project UI, tested database migrations, end-to-end tests, speed fixes, database moved to Mumbai", "26–28 Nov"],
  ["1", "Brand and navigation", "Design system and brand kit applied across the app, beta indicator", "28 Nov"],
  ["2", "Research workspace", "Studies, sources, participants, search", "28 Nov"],
  ["3", "Structured research", "Evidence, observations, tags, AI-readiness hooks with no model calls yet", "29 Nov"],
  ["4", "Intelligence and synthesis", "AI suggestions, themes board, insight drafts, meeting transcripts, free on-device transcription", "29–30 Nov"],
  ["5", "Connected knowledge", "Cross-study patterns, gap and contradiction cards, Overview, knowledge search", "30 Nov"],
  ["6", "Design outputs", "Opportunities, decision log, personas, journey maps, reports, export, share links", "30 Nov–1 Dec"],
  ["7", "Integrations", "Public API, FigJam two-way sync, Meet, Zoom, Teams, Figma, Miro, social sign-in", "1–2 Dec"],
  ["8", "Launch readiness", "Teams and roles, billing live on 8 Dec; privacy, onboarding and landing page still ahead", "3 Dec onward"],
];

/* Trade-offs are limited to what the source states. Bracketed items need Akshay's own answer. */
const DECISIONS = [
  {
    title: "Cite or abstain: Ask your research",
    decision: "Ask answers only from consented, accepted evidence and cites every sentence. Unless at least three quotes from two sources support it, it says “Not enough evidence to answer this yet”. The abstain state is a designed screen, not an error.",
    tradeoff: "Ask will decline questions a general chatbot would answer. I chose an honest abstain over a confident answer the evidence can't support.",
  },
  {
    title: "A free rule-based engine first, paid AI opt-in",
    decision: "Everyone gets Resigna Basic, a free rule-based engine. Paid engines (Motif on Pro, Chorus on Atlas) are opt-in per workspace and consent-gated.",
    tradeoff: "The free engine returns cited quotes without prose. That forced clear, honest labels and made paid AI an upgrade in quality, not a gate on basic function.",
  },
  {
    title: "Two-way FigJam sync, reviewed not applied",
    decision: "D12 (26 Nov) replaced an earlier rule that the plugin would only display results. Moves, renames and new stickies in FigJam come back to Resigna as “From FigJam” suggestions.",
    tradeoff: "Researchers review board changes before they count, so the board never silently overwrites the evidence.",
  },
  {
    title: "Re-shape the data model before going live",
    decision: "D14 (28 Nov): re-shape the data model to the product vision before applying it to the live database, so the structure mirrors how researchers think.",
    tradeoff: "[What this cost or delayed, in your words.]",
  },
  {
    title: "Vendor names never appear in the product",
    decision: "People see only Resigna Basic, Motif and Chorus. An automated test guards against model or vendor names leaking into the UI.",
    tradeoff: "[Why branded engines over naming the model: your reasoning.]",
  },
  {
    title: "A visible parking list",
    decision: "I kept a list of features I chose not to build yet: Notion and Confluence outputs, Slack, comments and mentions, Apple sign-in.",
    tradeoff: "Scope stayed honest, at the cost of features some teams will expect.",
  },
];

const SCREENS = [
  {
    title: "Evidence-first screens",
    body: "Source pages show the transcript beside its evidence, with every quote linked to its participant. Themes sit on a board you can drag observations into, with a List view beside it, and each theme states how many participants it rests on.",
    src: "resigna-themes-board.png", w: 2880, h: 1800,
    alt: "Themes board in the dark theme, with an unsorted column and a Reminder theme holding three observations, each with a quote count",
    caption: "The themes board. Each column says how many observations, quotes and participants it rests on.",
  },
  {
    title: "AI as cards, never as a chat gate",
    body: "AI suggestions appear in context as compact single-line rows with Accept, Edit and Dismiss, labelled with the engine that produced them. After testing, I shrank the AI progress display to one step-by-step line that closes after five seconds, and added a Grid and List switch for suggestion cards.",
  },
  {
    title: "Honest answers: Ask your research",
    body: "Three states of the same feature: a cited written answer, cited results with no prose on the free engine, and an honest abstain.",
    src: "resigna-ask-your-research.png", w: 900, h: 1500, narrow: true,
    alt: "Ask your research showing a cited answer from Motif, cited-only results from Resigna Basic, and a Not enough evidence state",
    caption: "Three states of Ask: cited answer, cited results only, and abstain.",
  },
  {
    title: "FigJam two-way sync",
    body: "A plugin draws Resigna's themes and observations as stickies on a FigJam board. Changes made in FigJam come back as suggestions to review. I confirmed it working on a real board.",
    src: "resigna-figjam-plugin.png", w: 680, h: 1040, narrow: true,
    alt: "FigJam plugin panel showing a linked project, an update summary with 42 stickies added, and Update now, Put back removed stickies, Unlink and Sign out controls",
    caption: "The FigJam plugin panel: linked to a project, with a plain summary of what changed.",
  },
  {
    title: "Integrations as app cards",
    body: "FigJam (two-way), Google Meet, Zoom and Microsoft Teams as app cards, with personal access tokens for the public API.",
    src: "resigna-integrations.png", w: 2560, h: 1800,
    alt: "Integrations screen with cards for FigJam, Google Meet, Zoom and Microsoft Teams, and a personal access tokens section",
    caption: "Integrations, with personal tokens for the public API.",
  },
  {
    title: "A design system aimed at IBM Carbon's rigour",
    body: "Semantic colour tokens, about 20 shared components and a live reference page. Where the brand kit's colours failed contrast (accent hover, accent text, danger button, muted text, control borders), we adjusted them to WCAG AA and documented each deviation.",
    src: "resigna-design-system.png", w: 2176, h: 4704, narrow: true,
    alt: "Design system foundations page showing layered dark colours, text, borders, status colours with contrast ratios, a type scale, radius, spacing and motion",
    caption: "Foundations: tokens with contrast ratios, a type scale, radius, a 4px spacing grid and motion at 150, 200 and 300 ms.",
  },
  {
    title: "A Linear-style interface",
    body: "On 30 November I approved a restyle of the whole app into a calmer Linear-style layout: a workspace menu, project sidebar, tabs for each research layer, a command palette and a What's new page. A Settings option switches between the Default layout and a Compact centred one.",
  },
  {
    title: "Motion with a story",
    body: "I directed a loading animation called “From Fragments to Signal”: scattered fragments resolve into a signal, echoing the product idea. A monochrome version covers buttons and reloads.",
    src: "resigna-loading-animation.gif", w: 480, h: 400, narrow: true,
    alt: "Loading animation on a dark background with the text Finding the signal",
    caption: "The loading animation in motion.",
  },
  {
    title: "Light theme",
    body: "The app was dark-first. On 8 December I approved a Light, Dark and System appearance setting. Default stays Dark. It is on the beta channel.",
    src: "resigna-themes-light.png", w: 1360, h: 860,
    alt: "Themes board in the light theme with a From a board section holding four stickies waiting for review",
    caption: "The same board in the light theme, with stickies from FigJam or Miro waiting for review.",
  },
  {
    title: "Onboarding without an overlay tour",
    body: "From a guided-tour options paper I chose a first-run checklist on Home with a next-step chip, then a three-slide welcome dialog picked from four mockups. I deliberately skipped an overlay tour. Both are on the beta channel.",
    src: "resigna-first-run-home.png", w: 1100, h: 900,
    alt: "Home screen with an Ask R-Agent box and a Getting started checklist of seven steps from creating a project to sharing a finding",
    caption: "The first-run checklist: seven steps from a first project to a shareable finding.",
  },
  {
    title: "Pricing as design",
    body: "India first, in rupees. Free means Resigna Basic, 3 members, 3 active projects and 120 free transcription minutes a month. Pro (₹799) and Atlas (₹1,499) per seat per month including GST add AI engines and cross-study knowledge. Viewers are free, and Pro has a 7-day trial with no card. Free-plan transcription runs on the user's own device, so recordings never leave it.",
  },
] as const;

const AGENT_PRACTICES = [
  { title: "Source-of-truth documents", detail: "A product vision and a brand guide told every session what Resigna is and is not. When chat and documents disagreed, the documents won until I updated them." },
  { title: "Shared memory", detail: "Decisions, release state and my preferences were saved so a fresh session never re-asked me." },
  { title: "Options before building", detail: "For open design questions (onboarding, the Research page, the welcome screen, the Home layout) agents produced several mockups and I picked. I rarely accepted a first draft." },
  { title: "Local first, screenshots second, ship third", detail: "Bigger features were built locally and shown with screenshots before anything reached beta." },
  { title: "Guardrails for AI behaviour", detail: "The server finds quotes in the source text, so a model cannot invent one. Counts are computed in the database, not by a model. Consent filtering runs before any AI call." },
  { title: "The right model for the job", detail: "A mid-size model by default, the strongest only for critical or security-sensitive work, a small model for lookups." },
];

const LEARNINGS = [
  { title: "Designing for AI means designing for doubt", detail: "The best moments in the product are where it declines: “Not enough evidence yet”, a flagged unsupported claim, a consent notice explaining why there are no suggestions." },
  { title: "Traceability is a UX feature, not a data feature", detail: "Users trust a pattern when one click shows its quotes." },
  { title: "A free tier changes the design", detail: "Building a rule-based engine first forced honest labels and made paid AI an upgrade in quality, not a gate." },
  { title: "Directing is design work", detail: "Writing decisions down, setting gates and judging screenshots took more of my time than any single screen, and it is why the product stayed coherent at speed." },
];

function Figure({ src, alt, caption, w, h, narrow }: { src: string; alt: string; caption: string; w: number; h: number; narrow?: boolean }) {
  return (
    <figure style={{ margin: "32px 0 0", maxWidth: narrow ? 520 : 1040 }}>
      <div className="bp-shot">
        <span className="bp-corner bp-corner-tl" aria-hidden="true" />
        <span className="bp-corner bp-corner-br" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${IMG}/${src}`} alt={alt} width={w} height={h} loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} />
      </div>
      <figcaption style={{ fontFamily: fontBody, fontSize: 13.5, color: COLORS.muted, marginTop: 14, lineHeight: 1.5 }}>
        <span style={{ fontFamily: fontMono, fontSize: 11, letterSpacing: "0.06em", color: COLORS.accent, marginRight: 8 }}>FIG.</span>
        {caption}
      </figcaption>
    </figure>
  );
}

function Hero({ view, onChange }: { view: CaseStudyView; onChange: (v: CaseStudyView) => void }) {
  return (
    <section style={{ padding: "8px 0 56px" }}>
      <Container>
        <div className="bp-panel bp-cs-hero">
          <Link href="/#work" className="bp-back">← Back to all work</Link>
          <div style={{ fontFamily: fontMono, fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.78)", marginTop: 36 }}>
            Fig. 01 · AI research tool · Independent product · Live
          </div>
          <h1 style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: "clamp(48px, 8vw, 104px)", lineHeight: 0.95, letterSpacing: "-0.05em", color: COLORS.white, margin: "18px 0 0" }}>
            Resigna
          </h1>
          <p style={{ fontFamily: fontBody, fontSize: 19, lineHeight: 1.6, color: "rgba(255,255,255,0.88)", margin: "22px 0 0", maxWidth: 720 }}>{SUMMARY}</p>
          <div className="bp-chain" aria-label="The evidence chain, from source to decision">
            {CHAIN.map((c, i) => (
              <span key={c} style={{ display: "inline-flex", alignItems: "center" }}>
                <span className={i === CHAIN.length - 1 ? "bp-chain-node bp-chain-end" : "bp-chain-node"}>{c}</span>
                {i < CHAIN.length - 1 && <span className="bp-chain-link bp-flow" aria-hidden="true" />}
              </span>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginTop: 40 }}>
            {[
              ["Role", "Product designer and director of the AI build agents"],
              ["Timeline", "Late Nov – 9 Dec 2026"],
              ["Platform", "Web app and FigJam plugin"],
              ["Status", "Live: Free, Pro and Atlas plans, with a beta channel"],
            ].map(([k, v]) => (
              <div key={k} style={{ borderTop: "1px solid rgba(255,255,255,0.35)", paddingTop: 12 }}>
                <div style={{ ...labelStyle, color: "rgba(255,255,255,0.7)" }}>{k}</div>
                <div style={{ fontFamily: fontBody, fontSize: 15, color: COLORS.white, marginTop: 6, lineHeight: 1.45 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        <Figure
          src="resigna-source-evidence.png" w={2880} h={1800}
          alt="Resigna source page: an interview transcript on the left with quotes highlighted, and the extracted evidence cards on the right, each linked to its participant"
          caption="The source page. A transcript beside its evidence, each quote tied to its participant and to where it is used. Screens are from the beta build with sample research data."
        />
        <div style={{ marginTop: 48 }}>
          <ViewToggle view={view} onChange={onChange} />
        </div>
      </Container>
    </section>
  );
}

function ProblemSection({ full }: { full: boolean }) {
  return (
    <section style={sectionStyle}>
      <Container>
        <SectionHeading eyebrow="The problem" title="Research lives in too many places" maxWidth={620} />
        <p style={bodyStyle}>{PROBLEM}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24, marginTop: 32 }}>
          {CONSEQUENCES.map((c) => (
            <div key={c.title} style={{ borderTop: `1px solid ${COLORS.borderStrong}`, paddingTop: 14 }}>
              <h3 style={{ fontFamily: fontDisplay, fontSize: 18, color: COLORS.ink, margin: 0 }}>{c.title}</h3>
              <p style={{ ...bodyStyle, fontSize: 15, marginTop: 8 }}>{c.detail}</p>
            </div>
          ))}
        </div>
        {full && (
          <div style={{ marginTop: 32, maxWidth: 680 }}>
            <Callout kind="insight" title="Landscape review, 29 Nov 2026">
              Marvin, Condens, Dovetail, Miro AI and FigJam AI each solve part of this. In my review I found none with two-way FigJam or Figma sync, none with an evidence chain running all the way to personas and journey maps, and none with a genuinely free rule-based tier.
            </Callout>
          </div>
        )}
      </Container>
    </section>
  );
}

function WhoSection() {
  return (
    <section style={sectionStyle}>
      <Container>
        <SectionHeading eyebrow="Who it was for" title="Researchers first, and the people they convince" maxWidth={620} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24, marginTop: 40 }}>
          {WHO.map((w) => (
            <div key={w.role}>
              <h3 style={{ fontFamily: fontDisplay, fontSize: 18, color: COLORS.ink, margin: 0 }}>{w.role}</h3>
              <p style={{ ...bodyStyle, marginTop: 8, fontSize: 15 }}>{w.detail}</p>
            </div>
          ))}
        </div>
        <p style={{ ...bodyStyle, color: COLORS.muted }}>[Researchers you spoke to, or who used the beta, and what you learned from them. Leave out if none yet.]</p>
      </Container>
    </section>
  );
}

function DecisionsSection({ items }: { items: typeof DECISIONS }) {
  return (
    <section style={sectionStyle}>
      <Container>
        <SectionHeading eyebrow="Key decisions" title="Decisions and trade-offs" maxWidth={620} />
        <div style={{ display: "grid", gap: 40, marginTop: 40 }}>
          {items.map((d, i) => (
            <div key={d.title} className="bp-decision">
              <div style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.accent }}>D{String(i + 1).padStart(2, "0")}</div>
              <div>
                <h3 style={{ fontFamily: fontDisplay, fontSize: 20, color: COLORS.ink, margin: 0 }}>{d.title}</h3>
                <p style={{ ...bodyStyle, marginTop: 8, fontSize: 15 }}>{d.decision}</p>
                <p style={{ ...bodyStyle, marginTop: 8, fontSize: 15, color: COLORS.muted }}><strong style={{ color: COLORS.inkSoft }}>Trade-off:</strong> {d.tradeoff}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function OutcomesSection({ full }: { full: boolean }) {
  return (
    <section style={sectionStyle}>
      <Container>
        <SectionHeading eyebrow="Outcomes" title="What shipped" maxWidth={620} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 32, marginTop: 40 }}>
          <StatPop value="9" label="Roadmap phases, 0 to 8" note="With 15 numbered decisions" />
          <StatPop value="19" label="Stages in the end-to-end test" delay={80} />
          <StatPop value="11 / 11" label="Checkpoint issues fixed" note="Released on 3 Dec" delay={160} />
          <StatPop value="3" label="AI engines" note="Basic, Motif, Chorus" delay={240} />
        </div>
        <ul style={{ ...bodyStyle, paddingLeft: 20, display: "grid", gap: 12, marginTop: 40 }}>
          <li>Phases 0 to 7 and the teams and billing parts of phase 8 are built and released. Production runs the full flow from sign-up to share links.</li>
          <li>Billing went live on 8 December: a real ₹799 Pro payment and an immediate cancellation both worked end to end.</li>
          {full && <li>Database migrations are numbered up to 0040, and pull requests passed #165, each released through a gate.</li>}
          {full && <li>Integrations: FigJam (two-way), Google Meet, Zoom, Microsoft Teams, Figma, Miro, Google and Microsoft sign-in, and a public API.</li>}
          <li>No usage or revenue numbers yet. Resigna is in early access and this case study makes no claims about them. [Add early-access figures here once you have them.]</li>
        </ul>
      </Container>
    </section>
  );
}

function Highlights() {
  return (
    <>
      <ProblemSection full={false} />
      <WhoSection />
      <DecisionsSection items={DECISIONS.slice(0, 3)} />
      <OutcomesSection full={false} />
    </>
  );
}

function Full() {
  return (
    <>
      <ProblemSection full />
      <WhoSection />

      <section style={sectionStyle}>
        <Container>
          <SectionHeading eyebrow="The vision" title="Connected knowledge, not another repository" maxWidth={620} />
          <p style={bodyStyle}>Resigna sits between collecting research and making decisions. Its value is the chain that links everything: pick any insight and you can walk back to the quote, the participant, the source and the study.</p>
          <div className="bp-chain bp-chain-light">
            {CHAIN.map((c, i) => (
              <span key={c} style={{ display: "inline-flex", alignItems: "center" }}>
                <span className={i === CHAIN.length - 1 ? "bp-chain-node bp-chain-end" : "bp-chain-node"}>{c}</span>
                {i < CHAIN.length - 1 && <span className="bp-chain-link bp-flow" aria-hidden="true" />}
              </span>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24, marginTop: 40 }}>
            {PRINCIPLES.map((p) => (
              <div key={p.title}>
                <h3 style={{ fontFamily: fontDisplay, fontSize: 17, color: COLORS.ink, margin: 0 }}>{p.title}</h3>
                <p style={{ ...bodyStyle, fontSize: 15, marginTop: 6 }}>{p.detail}</p>
              </div>
            ))}
          </div>
          <p style={bodyStyle}>The brand is calm, intelligent, precise and premium: a near-black canvas, one electric-indigo accent used sparingly, and a firm list of things to avoid, such as brains, robots, sparkle clichés and hype words.</p>
        </Container>
      </section>

      <section style={sectionStyle}>
        <Container>
          <SectionHeading eyebrow="My role" title="Designer as director" maxWidth={620} />
          <p style={bodyStyle}>I did not write the code. I owned the product and directed AI agents that did. In practice that was five jobs.</p>
          <div style={{ display: "grid", gap: 24, marginTop: 32 }}>
            {ROLE.map((r, i) => (
              <div key={r.title} style={{ display: "grid", gridTemplateColumns: "56px 1fr", gap: 16 }}>
                <div style={{ fontFamily: fontMono, fontSize: 13, color: COLORS.accent }}>{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h3 style={{ fontFamily: fontDisplay, fontSize: 18, color: COLORS.ink, margin: 0 }}>{r.title}</h3>
                  <p style={{ ...bodyStyle, fontSize: 15, marginTop: 6 }}>{r.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section style={sectionStyle}>
        <Container>
          <SectionHeading eyebrow="Process" title="A phased roadmap, with decisions written down" maxWidth={620} />
          <p style={bodyStyle}>On 28 November I re-based the roadmap on the product vision: phases 0 to 8, and 15 numbered open decisions (D1 to D15) resolved as they came up. Each phase shipped to beta first, then to production.</p>
          <div style={{ overflowX: "auto", marginTop: 32 }}>
            <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse", fontFamily: fontBody, fontSize: 14.5 }}>
              <thead>
                <tr>
                  {["Phase", "What it delivered", "Dates (2026)"].map((h) => (
                    <th key={h} style={{ ...labelStyle, textAlign: "left", padding: "10px 12px", borderBottom: `1px solid ${COLORS.borderStrong}`, fontWeight: 400 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PHASES.map(([n, name, what, when]) => (
                  <tr key={n}>
                    <td style={{ padding: "12px", borderBottom: `1px solid ${COLORS.border}`, verticalAlign: "top", color: COLORS.ink, whiteSpace: "nowrap" }}>
                      <span style={{ fontFamily: fontMono, color: COLORS.accent, marginRight: 8 }}>{n}</span>{name}
                    </td>
                    <td style={{ padding: "12px", borderBottom: `1px solid ${COLORS.border}`, verticalAlign: "top", color: COLORS.inkSoft, lineHeight: 1.55 }}>{what}</td>
                    <td style={{ padding: "12px", borderBottom: `1px solid ${COLORS.border}`, verticalAlign: "top", color: COLORS.muted, fontFamily: fontMono, fontSize: 12.5, whiteSpace: "nowrap" }}>{when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginTop: 40 }}>
            <Callout kind="change" title="End-to-end checkpoint, 2–3 Dec">A 19-stage test of a new project, from sign-up to outputs, produced 11 issues. All were fixed and released on 3 December.</Callout>
            <Callout kind="change" title="Bug marathon, 5 Dec">Each bug was fixed locally, shown with a screenshot and approved before shipping. Later UI bugs moved into Linear under the same approve-then-ship rule.</Callout>
            <Callout kind="change" title="Audits">I reviewed a screenshot set of every screen before the new design system reached beta.</Callout>
          </div>
        </Container>
      </section>

      <DecisionsSection items={DECISIONS} />

      <section style={sectionStyle}>
        <Container>
          <SectionHeading eyebrow="Design decisions" title="What I designed, and why" maxWidth={620} />
          <div style={{ display: "grid", gap: 64, marginTop: 48 }}>
            {SCREENS.map((s) => (
              <div key={s.title}>
                <h3 style={{ fontFamily: fontDisplay, fontSize: 22, color: COLORS.ink, margin: 0 }}>{s.title}</h3>
                <p style={{ ...bodyStyle, marginTop: 10 }}>{s.body}</p>
                {"src" in s && <Figure src={s.src} alt={s.alt} caption={s.caption} w={s.w} h={s.h} narrow={"narrow" in s ? s.narrow : false} />}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section style={sectionStyle}>
        <Container>
          <SectionHeading eyebrow="Working with AI agents" title="The skill was designing the system the agents worked in" maxWidth={680} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 28, marginTop: 40 }}>
            {AGENT_PRACTICES.map((p) => (
              <div key={p.title} style={{ borderTop: `1px solid ${COLORS.borderStrong}`, paddingTop: 14 }}>
                <h3 style={{ fontFamily: fontDisplay, fontSize: 17, color: COLORS.ink, margin: 0 }}>{p.title}</h3>
                <p style={{ ...bodyStyle, fontSize: 15, marginTop: 6 }}>{p.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <OutcomesSection full />

      <section style={sectionStyle}>
        <Container>
          <SectionHeading eyebrow="Reflection" title="What I learned" maxWidth={620} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 28, marginTop: 40 }}>
            {LEARNINGS.map((l) => (
              <div key={l.title}>
                <h3 style={{ fontFamily: fontDisplay, fontSize: 17, color: COLORS.ink, margin: 0 }}>{l.title}</h3>
                <p style={{ ...bodyStyle, fontSize: 15, marginTop: 6 }}>{l.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section style={{ ...sectionStyle, paddingBottom: 120 }}>
        <Container>
          <Eyebrow>What is next</Eyebrow>
          <p style={bodyStyle}>Onboarding with a sample project, a real landing page, privacy and operations work, comments, and a planning module for studies and interview guides.</p>
          <Link href="/work/factweavers" className="bp-next">
            <span style={{ fontFamily: fontMono, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", color: COLORS.muted }}>Next figure</span>
            <span style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 28, color: COLORS.ink }}>FactWeavers AI →</span>
          </Link>
        </Container>
      </section>
    </>
  );
}

export function ResignaView() {
  const [view, setView] = useState<CaseStudyView>("highlights");
  return (
    <main style={{ background: COLORS.bg }}>
      <Hero view={view} onChange={setView} />
      {view === "highlights" ? <Highlights /> : <Full />}
    </main>
  );
}
