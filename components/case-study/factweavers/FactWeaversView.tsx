"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Callout } from "@/components/ui/CaseStudyPrimitives";
import { COLORS, fontBody, fontDisplay, fontMono } from "@/lib/tokens";
import { ViewToggle, type CaseStudyView } from "@/components/case-study/shared/ViewToggle";

/*
 * Source: Akshay's earlier FactWeavers page and the approved case-study layout (Nov 2026).
 * Anything in [brackets] is a gap for Akshay to fill with a real answer before publishing.
 * Do not replace brackets with estimates. Team-level results (for example trial figures run
 * by the design lead) may only appear with attribution, sample and baseline.
 */

const sectionStyle = { padding: "80px 0", borderTop: `1px solid ${COLORS.border}` } as const;
const bodyStyle = { fontFamily: fontBody, fontSize: 16, lineHeight: 1.7, color: COLORS.inkSoft, marginTop: 16, maxWidth: 680 } as const;
const labelStyle = { fontFamily: fontMono, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: COLORS.muted } as const;
const IMG = "/projects/factweavers";

const HEADLINE = "Helping business users create metrics and dashboards they can trust, without waiting on a data team";

const SUMMARY =
  "I designed metric creation, dashboard filtering and theming, and role-based onboarding for an AI decision platform that turns raw enterprise data into metrics, dashboards and conversational insight.";

const FLOW = ["Onboard", "Define & create", "Visualize", "Share & act"];

const SHORT = [
  { n: "01", k: "Problem", v: "Business users relied on data teams to build metrics and dashboards. Metric creation was manual, and AI sat beside the work instead of inside it." },
  { n: "02", k: "What I owned", v: "Conversational and structured metric creation, dashboard filtering and theming, and role-based onboarding. [Confirm each.]" },
  { n: "03", k: "Key decisions", v: "Kept guided and AI-assisted creation side by side. Showed reasoning and sources, not a confidence score. Chose perceived speed over instant recalculation." },
  { n: "04", k: "Result", v: "[One result line. Use a team-trial figure only with its source, sample and the lead's name, or state it as qualitative.]" },
];

const OWNERSHIP: [string, "Owned" | "Led" | "Designed" | "Contributed", string?][] = [
  ["AI and conversational metric creation", "Led"],
  ["Structured metric wizard (basic and composite)", "Owned", "[confirm]"],
  ["Dashboard customization and filtering", "Owned"],
  ["Dashboard theming", "Designed"],
  ["Role-based onboarding", "Designed", "[confirm]"],
  ["Information architecture", "Contributed"],
  ["Developer handoff", "Contributed"],
];

const GAPS = [
  { title: "Context was lost between steps", detail: "Connecting data, defining a metric and building a dashboard were separate journeys, so users started over at each one." },
  { title: "Metrics were stitched by hand", detail: "Data teams spent their time defining and joining metrics manually, and business stakeholders waited on them for reports." },
  { title: "AI was an add-on", detail: "It lived beside the workflow, not in it, and users had little reason to trust what it produced." },
];

const WHO = [
  { role: "Business users", detail: "Executives and managers who needed answers, not configuration." },
  { role: "Data analysts and scientists", detail: "Who needed deep, flexible exploration of the underlying data." },
  { role: "Admins", detail: "Who set up the system, manage access and set permissions." },
];

type Decision = {
  title: string;
  options: string;
  why: string;
  tradeoff: string;
  evidence: string;
  fig?: { src: string; alt: string; caption: string };
  mock?: "reasoning";
};

const DECISIONS: Decision[] = [
  {
    title: "Keep structured setup and AI-assisted creation side by side, instead of replacing one with the other",
    options: "AI-only creation, structured-only creation, or both paths ending at the same saved metric. [Add any option the team actually discussed.]",
    why: "Business users default to the conversational flow, and analysts who need precise control use the structured one. Neither path was allowed to feel like a fallback, so both end at the same Save as metric step.",
    tradeoff: "Two paths to design, build and keep consistent, in exchange for serving both audiences.",
    evidence: "[Usability finding or stakeholder feedback, with sample size, or mark this as design rationale.]",
    fig: {
      src: "factweavers-save-as-metric.png",
      alt: "Save as metric dialog over a conversation: calculation formula, unit, default dimension, time context and comparison on the left, a dimension list in the middle and a live metric card preview on the right",
      caption: "A conversational answer becomes a reusable metric through the same save step the wizard uses. The preview shows the card before it is published.",
    },
  },
  {
    title: "AI answers show their reasoning and sources instead of a confidence score",
    options: "A black-box answer with a confidence score, sources behind a click, or reasoning and sources always visible. [Confirm what was considered.]",
    why: "In an enterprise setting a number nobody can trace is a number nobody acts on, so every response exposes how it was derived.",
    tradeoff: "Answers take longer to read, in exchange for keeping every AI-generated number traceable. [Confirm this was your call, or the team direction you applied in your flow.]",
    evidence: "[Trust was not measured. Add a measure with sample size, or label it qualitative.]",
    mock: "reasoning",
  },
  {
    title: "Prioritize perceived speed over instant recalculation on every filter change",
    options: "Instant recalculation on every change, debounced updates, or optimistic UI with progressive updates. [Confirm.]",
    why: "Real-time updates on every filter change felt right in demos but strained performance at scale, so I designed optimistic feedback and progressive updates. One control can target several widgets at once.",
    tradeoff: "Results may lag slightly on large datasets, in exchange for an interface that always feels responsive.",
    evidence: "[Load-time data or engineering feedback, or mark as qualitative.]",
    fig: {
      src: "factweavers-filter-controls.png",
      alt: "Filter control editor: a dropdown control sourced from a Department column with multi-select on, a live preview, and a Targets panel to choose which dashboard widgets the control affects",
      caption: "The control editor. One filter is set up once, previewed, and pointed at the widgets it should drive.",
    },
  },
];

const STAGES = [
  { n: "01", name: "Onboard", detail: "Connect data sources and enter guided setup by role.", mine: "My work [confirm]" },
  { n: "02", name: "Define & create", detail: "Metrics through the wizard or through conversation.", mine: "My work" },
  { n: "03", name: "Visualize", detail: "Dashboards with flexible filtering and themes.", mine: "My work" },
  { n: "04", name: "Share & act", detail: "Dashboards shared with internal teams and clients.", mine: "[Confirm your part]" },
];

const SCREENS = [
  {
    title: "A structured wizard for precise control",
    body: "Four steps: choose an entity, define the calculation, set dimensions, select a format. The dataset list is sorted by how often each is used, and the selected entity is previewed as a table before anything is calculated.",
    src: "factweavers-create-metrics.png",
    alt: "Create Basic Metric wizard on step one, Choose Entity, with a dataset list on the left and a table preview of the selected entity",
    caption: "Step one of the metric wizard. Users see the data they are about to build on.",
  },
  {
    title: "A conversational path for business users",
    body: "Users ask in plain language and get a structured answer with its dataset, measure, dimension and filter shown as editable chips. Any answer can be saved as a metric.",
    src: "factweavers-create-metric-ai.png",
    alt: "Conversational metric creation: an answer table with dataset, measure, dimension and filter chips, a Save as a Metric button, and a prompt asking whether to save the insight as a metric",
    caption: "The answer exposes the query behind it as chips, then offers to save it.",
  },
  {
    title: "A dashboard builder that starts from data",
    body: "Datasets, metrics, charts, pivots, controls, media, theme and layout sit in one toolbar. Opening a dataset shows its attributes before anything is placed on the canvas.",
    src: "factweavers-dashboard-builder.png",
    alt: "Empty dashboard builder with a left toolbar, a dataset list and an attribute panel for a Retail investments dataset, and an Ask AI button",
    caption: "The builder's empty state: pick a dataset, inspect it, then build.",
  },
  {
    title: "Onboarding as a hub, not a wall of steps",
    body: "Four entry points (connect data, explore sample data, manage the team, configure the model), each with its status, and a checklist that follows the user through the app.",
    src: "factweavers-onboarding-organization.png",
    alt: "Get started hub with four cards: Connect Your Data, Explore Sample Data, Manage Your Team and LLM Configuration, each with a status badge, plus video lessons and an onboarding checklist",
    caption: "The onboarding hub. Each card says whether it is connected, in preview or needs attention.",
  },
  {
    title: "Access that is visible, not buried",
    body: "Admins invite teammates and assign roles from one table, and the onboarding checklist suggests the next step once the team is in.",
    src: "factweavers-roles-permissions.png",
    alt: "User Management table with users, emails, roles and status, an Add User button and an onboarding checklist toast confirming teammates were added",
    caption: "User management, with the checklist prompting schema validation next. [Add one line on how the six product roles map to three access tiers.]",
  },
];

const LEARNINGS = [
  { title: "Offer both paths", detail: "A guided path and an advanced path matter more than choosing one." },
  { title: "Reasoning is interface", detail: "In enterprise AI, showing how an answer was derived is part of the interface, not a bonus." },
  { title: "[One more lesson]", detail: "[Tied to one of the three decisions above.]" },
];

function Figure({ src, alt, caption, w = 3024, h = 1964 }: { src: string; alt: string; caption: string; w?: number; h?: number }) {
  return (
    <figure style={{ margin: "32px 0 0", maxWidth: 1040 }}>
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

function Chain({ light }: { light?: boolean }) {
  return (
    <div className={light ? "bp-chain bp-chain-light" : "bp-chain"} aria-label="The four-stage flow">
      {FLOW.map((c, i) => (
        <span key={c} style={{ display: "inline-flex", alignItems: "center" }}>
          <span className={i === FLOW.length - 1 ? "bp-chain-node bp-chain-end" : "bp-chain-node"}>{c}</span>
          {i < FLOW.length - 1 && <span className="bp-chain-link bp-flow" aria-hidden="true" />}
        </span>
      ))}
    </div>
  );
}

/* Coded recreation with generic content. No real product screen shows this comparison. */
function ReasoningMock() {
  const card = { border: `1px solid ${COLORS.border}`, borderRadius: 8, background: COLORS.white, padding: 18 } as const;
  const tag = (t: string, on?: boolean) => (
    <span style={{ ...labelStyle, fontSize: 10, color: on ? COLORS.accent : COLORS.muted }}>{t}</span>
  );
  return (
    <figure style={{ margin: "32px 0 0", maxWidth: 1040 }}>
      <div className="bp-shot" style={{ padding: 24 }}>
        <span className="bp-corner bp-corner-tl" aria-hidden="true" />
        <span className="bp-corner bp-corner-br" aria-hidden="true" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          <div style={{ ...card, opacity: 0.7 }}>
            {tag("Considered")}
            <div style={{ fontFamily: fontMono, fontSize: 28, color: COLORS.ink, marginTop: 12 }}>—</div>
            <div style={{ fontFamily: fontBody, fontSize: 13.5, color: COLORS.muted, marginTop: 6 }}>Confidence: high</div>
            <p style={{ fontFamily: fontBody, fontSize: 13.5, color: COLORS.inkSoft, marginTop: 16 }}>A number and a score. No way to check it.</p>
          </div>
          <div style={{ ...card, borderColor: COLORS.accent }}>
            {tag("Chosen", true)}
            <div style={{ fontFamily: fontMono, fontSize: 28, color: COLORS.ink, marginTop: 12 }}>—</div>
            <div style={{ ...labelStyle, fontSize: 10, marginTop: 14 }}>Reasoning</div>
            <ol style={{ fontFamily: fontBody, fontSize: 13.5, color: COLORS.inkSoft, margin: "6px 0 0", paddingLeft: 18, lineHeight: 1.6 }}>
              <li>Matched records across two tables by date.</li>
              <li>Grouped by month and summed the measure.</li>
              <li>Compared with the previous period.</li>
            </ol>
            <div style={{ ...labelStyle, fontSize: 10, marginTop: 14 }}>Sources</div>
            <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
              {["table_a", "table_b"].map((s) => (
                <span key={s} style={{ fontFamily: fontMono, fontSize: 12, padding: "3px 8px", borderRadius: 4, background: COLORS.accentSoft, color: COLORS.accent }}>{s}</span>
              ))}
            </div>
            <div style={{ ...labelStyle, fontSize: 10, marginTop: 14 }}>Assumptions</div>
            <p style={{ fontFamily: fontBody, fontSize: 13.5, color: COLORS.inkSoft, margin: "6px 0 0" }}>Cancelled records excluded.</p>
          </div>
        </div>
      </div>
      <figcaption style={{ fontFamily: fontBody, fontSize: 13.5, color: COLORS.muted, marginTop: 14, lineHeight: 1.5 }}>
        <span style={{ fontFamily: fontMono, fontSize: 11, letterSpacing: "0.06em", color: COLORS.accent, marginRight: 8 }}>FIG.</span>
        Illustrative recreation with generic content: a black-box answer next to the answer pattern I chose. [Replace with a real screen if one is safe to show.]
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
            Fig. 02 · AI decision intelligence · Dbiz AI
          </div>
          <h1 style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: "clamp(48px, 8vw, 104px)", lineHeight: 0.95, letterSpacing: "-0.05em", color: COLORS.white, margin: "18px 0 0" }}>
            FactWeavers AI
          </h1>
          <p style={{ fontFamily: fontDisplay, fontSize: 24, lineHeight: 1.35, color: COLORS.white, margin: "22px 0 0", maxWidth: 760 }}>{HEADLINE}</p>
          <p style={{ fontFamily: fontBody, fontSize: 17, lineHeight: 1.6, color: "rgba(255,255,255,0.85)", margin: "14px 0 0", maxWidth: 720 }}>{SUMMARY}</p>
          <Chain />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginTop: 40 }}>
            {[
              ["Role", "Product Designer 2"],
              ["Timeline", "Aug 2025 – Mar 2026"],
              ["Team", "[Confirm: three or four designers], led by a Principal Product Designer"],
              ["Platform", "Web"],
            ].map(([k, v]) => (
              <div key={k} style={{ borderTop: "1px solid rgba(255,255,255,0.35)", paddingTop: 12 }}>
                <div style={{ ...labelStyle, color: "rgba(255,255,255,0.7)" }}>{k}</div>
                <div style={{ fontFamily: fontBody, fontSize: 15, color: COLORS.white, marginTop: 6, lineHeight: 1.45 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        <Figure
          src="factweavers-hero.png"
          alt="FactWeavers Discover page: a grid of metric cards, each with a value, a comparison to the previous period, a chart and an AI summary"
          caption="Discover, the insights hub. Every metric card carries its value, its comparison, a chart and an AI summary. Screens use sample data."
        />
        <div style={{ marginTop: 48 }}>
          <ViewToggle view={view} onChange={onChange} />
        </div>
      </Container>
    </section>
  );
}

function ShortVersion() {
  return (
    <section style={sectionStyle}>
      <Container>
        <SectionHeading eyebrow="The short version" title="Four things to leave with" maxWidth={620} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 24, marginTop: 40 }}>
          {SHORT.map((s) => (
            <div key={s.n} style={{ borderTop: `2px solid ${COLORS.ink}`, paddingTop: 14 }}>
              <div style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.accent }}>{s.n} · {s.k}</div>
              <p style={{ ...bodyStyle, fontSize: 15, marginTop: 10 }}>{s.v}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function OwnershipSection() {
  return (
    <section style={sectionStyle}>
      <Container>
        <SectionHeading eyebrow="My role" title="What I owned" maxWidth={620} />
        <p style={bodyStyle}>
          I owned the metric-creation and dashboard-filtering experiences and designed role-based onboarding and dashboard theming, working under a Principal Product Designer who led the platform. [Reword to the version you can defend line by line.]
        </p>
        <div style={{ marginTop: 32, maxWidth: 760 }}>
          {OWNERSHIP.map(([area, tag, note]) => (
            <div key={area} style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "14px 0", borderBottom: `1px solid ${COLORS.border}` }}>
              <span style={{ fontFamily: fontBody, fontSize: 15, color: COLORS.ink }}>{area}{note ? <span style={{ color: COLORS.muted }}> {note}</span> : null}</span>
              <span style={{ fontFamily: fontMono, fontSize: 12, padding: "3px 10px", borderRadius: 999, whiteSpace: "nowrap", background: tag === "Contributed" ? COLORS.surface : COLORS.accentSoft, color: tag === "Contributed" ? COLORS.muted : COLORS.accent }}>{tag}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProblemSection({ full }: { full: boolean }) {
  return (
    <section style={sectionStyle}>
      <Container>
        <SectionHeading eyebrow="The problem" title="Technically capable, but not seamless or trustworthy" maxWidth={680} />
        <p style={bodyStyle}>
          The platform could already turn raw data into metrics and dashboards, but the journey from onboarding to metric to dashboard was disconnected.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24, marginTop: 32 }}>
          {GAPS.map((g, i) => (
            <div key={g.title} style={{ borderTop: `1px solid ${COLORS.borderStrong}`, paddingTop: 14 }}>
              <div style={{ fontFamily: fontMono, fontSize: 11, color: COLORS.accent }}>GAP {i + 1}</div>
              <h3 style={{ fontFamily: fontDisplay, fontSize: 18, color: COLORS.ink, margin: "6px 0 0" }}>{g.title}</h3>
              <p style={{ ...bodyStyle, fontSize: 15, marginTop: 8 }}>{g.detail}</p>
            </div>
          ))}
        </div>
        {full && (
          <div style={{ marginTop: 32, maxWidth: 680 }}>
            <Callout kind="insight" title="How we knew">
              [Your discovery method: stakeholder sessions, usage data, an audit, or no formal research and what informed it instead. Add numbers if any.]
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
        <SectionHeading eyebrow="Who it was for" title="Three audiences, one platform" maxWidth={620} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24, marginTop: 40 }}>
          {WHO.map((w) => (
            <div key={w.role}>
              <h3 style={{ fontFamily: fontDisplay, fontSize: 18, color: COLORS.ink, margin: 0 }}>{w.role}</h3>
              <p style={{ ...bodyStyle, marginTop: 8, fontSize: 15 }}>{w.detail}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function DecisionsSection({ full }: { full: boolean }) {
  return (
    <section style={sectionStyle}>
      <Container>
        <SectionHeading eyebrow="Key decisions" title="Three decisions from my part of the product" maxWidth={680} />
        <div style={{ display: "grid", gap: 56, marginTop: 40 }}>
          {DECISIONS.map((d, i) => (
            <div key={d.title}>
              <div className="bp-decision">
                <div style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.accent }}>D{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h3 style={{ fontFamily: fontDisplay, fontSize: 21, lineHeight: 1.3, color: COLORS.ink, margin: 0, maxWidth: 720 }}>{d.title}</h3>
                  <dl style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "10px 16px", margin: "18px 0 0", maxWidth: 760 }}>
                    {(full ? ([["Options", d.options], ["Why", d.why], ["Trade-off", d.tradeoff], ["Evidence", d.evidence]] as const) : ([["Why", d.why], ["Trade-off", d.tradeoff]] as const)).map(([k, v]) => (
                      <div key={k} style={{ display: "contents" }}>
                        <dt style={{ ...labelStyle, paddingTop: 4 }}>{k}</dt>
                        <dd style={{ margin: 0, fontFamily: fontBody, fontSize: 15, lineHeight: 1.65, color: COLORS.inkSoft }}>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              {d.fig && <Figure {...d.fig} />}
              {d.mock === "reasoning" && <ReasoningMock />}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function SolutionSection() {
  return (
    <section style={sectionStyle}>
      <Container>
        <SectionHeading eyebrow="The solution" title="From data setup to decision, in one flow" maxWidth={620} />
        <p style={bodyStyle}>The platform was restructured into four stages on a shared system layer of components, themes, charts and permissions. The stages I worked on are marked.</p>
        <Chain light />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20, marginTop: 32 }}>
          {STAGES.map((s) => (
            <div key={s.n} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 18, background: COLORS.white }}>
              <div style={{ fontFamily: fontMono, fontSize: 11, color: COLORS.muted }}>STAGE {s.n}</div>
              <h3 style={{ fontFamily: fontDisplay, fontSize: 18, color: COLORS.ink, margin: "6px 0 0" }}>{s.name}</h3>
              <p style={{ fontFamily: fontBody, fontSize: 14, lineHeight: 1.6, color: COLORS.inkSoft, margin: "8px 0 0" }}>{s.detail}</p>
              <div style={{ fontFamily: fontMono, fontSize: 11, color: COLORS.accent, marginTop: 12 }}>{s.mine}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gap: 64, marginTop: 64 }}>
          {SCREENS.map((s) => (
            <div key={s.title}>
              <h3 style={{ fontFamily: fontDisplay, fontSize: 22, color: COLORS.ink, margin: 0 }}>{s.title}</h3>
              <p style={{ ...bodyStyle, marginTop: 10 }}>{s.body}</p>
              <Figure src={s.src} alt={s.alt} caption={s.caption} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function SystemSection() {
  return (
    <section style={sectionStyle}>
      <Container>
        <SectionHeading eyebrow="System in one block" title="One card shell with a slot for AI" maxWidth={620} />
        <p style={bodyStyle}>
          Metric cards share one shell with five layers: context, primary data, visualization, AI insight and metadata. The AI summary is a composable slot, so new AI-powered variants reuse the shell instead of needing a new design each time. I contributed card and theming patterns to this shared system. [Confirm scope.]
        </p>
        <div className="bp-chain bp-chain-light">
          {["Context", "Primary data", "Visualization", "AI insight", "Metadata"].map((c, i, a) => (
            <span key={c} style={{ display: "inline-flex", alignItems: "center" }}>
              <span className={i === 3 ? "bp-chain-node bp-chain-end" : "bp-chain-node"}>{String(i + 1).padStart(2, "0")} {c}</span>
              {i < a.length - 1 && <span className="bp-chain-link" aria-hidden="true" />}
            </span>
          ))}
        </div>
        <Figure
          src="factweavers-design-system.png"
          w={7898}
          h={2948}
          alt="Design system sheet: metric card variants with charts, bars and AI summaries, dashboard collection cards, and a matrix of menu item states"
          caption="Card variants, collection cards and menu states from the shared system."
        />
      </Container>
    </section>
  );
}

function OutcomesSection({ full }: { full: boolean }) {
  return (
    <section style={sectionStyle}>
      <Container>
        <SectionHeading eyebrow="Outcomes" title="What changed" maxWidth={620} />
        <p style={{ ...bodyStyle, color: COLORS.muted }}>A figure appears here only with its baseline, method and source. If the design lead ran the trial, it is credited by name.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20, marginTop: 32 }}>
          {[
            ["[Figure]", "Time to first dashboard", "[Baseline · method · sample · who ran the trial]", "[Team result · measured?]"],
            ["", "Business users build and filter dashboards themselves", "[Who reported this, when, and how you know]", "Qualitative"],
            ["", "AI answers carry visible reasoning and sources", "A design outcome. [Add a trust measure with sample size, or leave it as a design outcome.]", "Qualitative"],
          ].map(([fig, label, note, proof]) => (
            <div key={label} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 20, background: COLORS.white }}>
              <span style={{ ...labelStyle, fontSize: 10, color: COLORS.accent }}>{proof}</span>
              {fig && <div style={{ fontFamily: fontMono, fontSize: 28, color: COLORS.accent, marginTop: 10 }}>{fig}</div>}
              <div style={{ fontFamily: fontDisplay, fontSize: 17, color: COLORS.ink, marginTop: 10, lineHeight: 1.35 }}>{label}</div>
              <p style={{ fontFamily: fontBody, fontSize: 13.5, lineHeight: 1.55, color: COLORS.muted, margin: "8px 0 0" }}>{note}</p>
            </div>
          ))}
        </div>
        {full && (
          <blockquote style={{ margin: "40px 0 0", paddingLeft: 20, borderLeft: `2px solid ${COLORS.accent}`, maxWidth: 680 }}>
            <p style={{ fontFamily: fontDisplay, fontSize: 20, lineHeight: 1.45, color: COLORS.ink, margin: 0 }}>[A real quote from a stakeholder or teammate about the work, used with permission.]</p>
            <footer style={{ ...labelStyle, marginTop: 10 }}>[Name or role · Dbiz AI · date]</footer>
          </blockquote>
        )}
      </Container>
    </section>
  );
}

function ReflectionSection() {
  return (
    <section style={sectionStyle}>
      <Container>
        <SectionHeading eyebrow="Reflection" title="What I would do differently, and what I took from it" maxWidth={680} />
        <p style={bodyStyle}>[One decision you would change and why. Specific beats generic.]</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 28, marginTop: 32 }}>
          {LEARNINGS.map((l) => (
            <div key={l.title}>
              <h3 style={{ fontFamily: fontDisplay, fontSize: 17, color: COLORS.ink, margin: 0 }}>{l.title}</h3>
              <p style={{ ...bodyStyle, fontSize: 15, marginTop: 6 }}>{l.detail}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Next() {
  return (
    <section style={{ ...sectionStyle, paddingBottom: 120 }}>
      <Container>
        <Link href="/work/asteradocs" className="bp-next">
          <span style={{ fontFamily: fontMono, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", color: COLORS.muted }}>Next figure</span>
          <span style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 28, color: COLORS.ink }}>AsteraDocs →</span>
        </Link>
      </Container>
    </section>
  );
}

export function FactWeaversView() {
  const [view, setView] = useState<CaseStudyView>("highlights");
  const full = view === "full";
  return (
    <main style={{ background: COLORS.bg }}>
      <Hero view={view} onChange={setView} />
      <ShortVersion />
      {full && <OwnershipSection />}
      <ProblemSection full={full} />
      {full && <WhoSection />}
      <DecisionsSection full={full} />
      {full && <SolutionSection />}
      {full && <SystemSection />}
      <OutcomesSection full={full} />
      {full && <ReflectionSection />}
      <Next />
    </main>
  );
}
