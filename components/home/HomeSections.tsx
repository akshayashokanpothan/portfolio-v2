import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { COLORS, fontBody, fontDisplay, fontMono } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { WorkItem } from "@/lib/data/work";
import { DECISIONS, EXPERIENCE, PRINCIPLES, CONTACT, METRICS } from "@/lib/data/content";

const section = { padding: "112px 0 0", scrollMarginTop: 96 } as const;

/* ---------- Numbers under the hero (unconfirmed [bracket] values are hidden) ---------- */

export function Metrics() {
  const shown = METRICS.filter((m) => !m.value.includes("["));
  return (
    <section style={{ padding: "24px 0 0" }}>
      <Container>
        <div className="bp-metrics">
          {shown.map((m) => (
            <div key={m.label}>
              <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 40, letterSpacing: "-0.03em", color: COLORS.ink }}>{m.value}</div>
              <div style={{ fontFamily: fontBody, fontSize: 14, color: COLORS.inkSoft, marginTop: 4 }}>{m.label}</div>
              <div style={{ fontFamily: fontMono, fontSize: 11.5, color: COLORS.muted, marginTop: 4 }}>{m.note}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------- Selected work, drawn as numbered figures ---------- */

export function WorkFigures({ items }: { items: WorkItem[] }) {
  return (
    <section id="work" style={section}>
      <Container>
        <SectionHeading eyebrow="Selected work" title="Case studies, figure by figure" subtitle="Products I designed end to end, with the decisions and trade-offs behind them." />
        <div className="bp-figs">
          {items.map((w, i) => (
            <Reveal key={w.slug} delay={i * 90} className={`bp-fig ${i === 0 ? "bp-fig-lead" : ""}`}>
              <FigureCard item={w} n={i + 1} lead={i === 0} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FigureCard({ item: w, n, lead }: { item: WorkItem; n: number; lead: boolean }) {
  const inner = (
    <>
      <span className="bp-corner bp-corner-tl" aria-hidden="true" />
      <span className="bp-corner bp-corner-br" aria-hidden="true" />
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontFamily: fontMono, fontSize: 11.5, letterSpacing: "0.06em", textTransform: "uppercase", color: COLORS.muted }}>
        <span>Fig. {String(n).padStart(2, "0")} · {w.tag}</span>
        {w.status && <span style={{ color: COLORS.accent }}>{w.status}</span>}
      </div>
      <div className="bp-fig-art">
        <FigureArt slug={w.slug} thumbnail={w.thumbnail} alt={w.thumbnailAlt} lead={lead} />
      </div>
      {w.note && <div style={{ fontFamily: fontMono, fontSize: 11, color: COLORS.muted, marginTop: 8 }}>{w.note}</div>}
      <h3 style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: lead ? 30 : 24, letterSpacing: "-0.02em", color: COLORS.ink, margin: "18px 0 6px" }}>{w.title}</h3>
      <div style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.muted }}>
        {w.role}
        {w.timeline ? ` · ${w.timeline}` : ""}
      </div>
      <p style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.6, color: COLORS.inkSoft, margin: "12px 0 0" }}>{w.summary}</p>
      <div style={{ fontFamily: fontBody, fontSize: 14, fontWeight: 500, color: COLORS.accent, marginTop: 16, display: "inline-flex", alignItems: "center", gap: 6 }}>
        {w.href ? (
          <>
            Read case study <ArrowRight size={15} strokeWidth={2} />
          </>
        ) : (
          "Case study coming soon"
        )}
      </div>
    </>
  );
  return w.href ? (
    <Link href={w.href} className="bp-fig-card">
      {inner}
    </Link>
  ) : (
    <div className="bp-fig-card">{inner}</div>
  );
}

function FigureArt({ slug, thumbnail, alt, lead }: { slug: string; thumbnail?: string; alt?: string; lead: boolean }) {
  if (thumbnail) {
    return (
      <Image src={thumbnail} alt={alt ?? ""} width={1200} height={750} sizes="(max-width: 900px) 100vw, 60vw" style={{ width: "100%", height: lead ? 280 : 200, objectFit: "cover", objectPosition: "top left", display: "block" }} />
    );
  }
  if (slug === "asteradocs") {
    // Generic recreation of a role-based document tree. Not a real screen.
    return (
      <svg viewBox="0 0 400 200" width="100%" height={lead ? 280 : 200} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Generic recreation: a document tree filtered by role">
        <rect width="400" height="200" fill={COLORS.surface} />
        <g fontFamily={fontMono} fontSize="10" fill={COLORS.muted}>
          <text x="24" y="30">ROLE: CUSTOMER</text>
          <text x="236" y="30">ROLE: INTERNAL</text>
        </g>
        <g fill="none" stroke={COLORS.accent} strokeWidth="1.5">
          <rect x="24" y="44" width="150" height="26" rx="5" fill="#fff" />
          <path d="M40 70 V150 M40 96 H60 M40 124 H60 M40 150 H60" />
          <rect x="236" y="44" width="150" height="26" rx="5" fill="#fff" />
          <path d="M252 70 V178 M252 96 H272 M252 124 H272 M252 150 H272 M252 178 H272" />
        </g>
        <g fill={COLORS.borderStrong}>
          <rect x="60" y="89" width="100" height="14" rx="3" fill={COLORS.accentSoft} />
          <rect x="60" y="117" width="80" height="14" rx="3" />
          <rect x="60" y="143" width="94" height="14" rx="3" />
          <rect x="272" y="89" width="100" height="14" rx="3" />
          <rect x="272" y="117" width="70" height="14" rx="3" fill={COLORS.accentSoft} />
          <rect x="272" y="143" width="90" height="14" rx="3" />
          <rect x="272" y="171" width="60" height="14" rx="3" />
        </g>
        <g fill={COLORS.ink}>
          <rect x="34" y="52" width="80" height="10" rx="2" />
          <rect x="246" y="52" width="80" height="10" rx="2" />
        </g>
      </svg>
    );
  }
  if (slug === "resigna") {
    // Evidence chain: quote → insight → decision
    return (
      <svg viewBox="0 0 400 200" width="100%" height={lead ? 280 : 200} style={{ background: COLORS.surface }} role="img" aria-label="Diagram: a participant quote linked to an insight, linked to a decision">
        <rect width="400" height="200" fill={COLORS.surface} />
        <path d="M118 100 H158 M242 100 H282" stroke={COLORS.accent} strokeWidth="1.5" strokeDasharray="4 5" className="bp-flow" />
        {[
          { x: 22, t: "QUOTE" },
          { x: 158, t: "INSIGHT" },
          { x: 282, t: "DECISION" },
        ].map((b, i) => (
          <g key={b.t}>
            <rect x={b.x} y="64" width={i === 0 ? 96 : 84} height="72" rx="8" fill={i === 2 ? COLORS.accent : "#fff"} stroke={COLORS.accent} strokeWidth="1.5" />
            <text x={b.x + 12} y="86" fontFamily={fontMono} fontSize="10" fill={i === 2 ? "#fff" : COLORS.muted}>{b.t}</text>
            <rect x={b.x + 12} y="98" width={i === 0 ? 68 : 56} height="7" rx="3" fill={i === 2 ? "rgba(255,255,255,0.6)" : COLORS.borderStrong} />
            <rect x={b.x + 12} y="112" width={i === 0 ? 48 : 40} height="7" rx="3" fill={i === 2 ? "rgba(255,255,255,0.6)" : COLORS.borderStrong} />
          </g>
        ))}
      </svg>
    );
  }
  if (slug === "meld") {
    // Tokens feeding components: an abstract view, not a real screen.
    const swatches = [COLORS.accent, COLORS.ink, COLORS.accentSoft, COLORS.borderStrong, COLORS.white];
    return (
      <svg viewBox="0 0 400 200" width="100%" height={lead ? 280 : 200} style={{ background: COLORS.surface }} role="img" aria-label="Diagram: colour and type tokens feeding buttons and inputs">
        <g fontFamily={fontMono} fontSize="10" fill={COLORS.muted}>
          <text x="24" y="30">TOKENS</text>
          <text x="228" y="30">COMPONENTS</text>
        </g>
        {swatches.map((c, i) => (
          <rect key={i} x={24 + i * 34} y="44" width="26" height="26" rx="6" fill={c} stroke={COLORS.borderStrong} />
        ))}
        <text x="24" y="104" fontFamily={fontDisplay} fontSize="30" fontWeight="700" fill={COLORS.ink}>Aa</text>
        <g fill={COLORS.borderStrong}>
          <rect x="70" y="84" width="90" height="6" rx="3" />
          <rect x="70" y="96" width="60" height="6" rx="3" />
        </g>
        <g stroke={COLORS.accent} strokeWidth="1.2" fill="none" strokeDasharray="3 4" className="bp-flow">
          <path d="M190 57 C205 57 205 60 222 60" />
          <path d="M190 95 C205 95 205 110 222 110" />
        </g>
        <rect x="228" y="44" width="70" height="30" rx="8" fill={COLORS.accent} />
        <rect x="306" y="44" width="70" height="30" rx="8" fill="#fff" stroke={COLORS.ink} />
        <rect x="228" y="94" width="148" height="32" rx="8" fill="#fff" stroke={COLORS.borderStrong} />
        <rect x="240" y="106" width="70" height="8" rx="4" fill={COLORS.borderStrong} />
        <rect x="228" y="140" width="148" height="10" rx="5" fill={COLORS.border} />
        <rect x="228" y="140" width="90" height="10" rx="5" fill={COLORS.accent} />
        <rect x="24" y="130" width="160" height="44" rx="8" fill="#fff" stroke={COLORS.borderStrong} />
        <rect x="36" y="142" width="80" height="8" rx="4" fill={COLORS.ink} />
        <rect x="36" y="156" width="120" height="6" rx="3" fill={COLORS.borderStrong} />
      </svg>
    );
  }
  return <div style={{ height: 200, background: COLORS.surface }} />;
}

/* ---------- Decision log ---------- */

export function DecisionLog() {
  return (
    <section style={section} aria-labelledby="log-title">
      <Container>
        <Reveal className="bp-log">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, padding: "16px 24px", borderBottom: "1px solid rgba(255,255,255,0.12)", fontFamily: fontMono, fontSize: 12.5, color: "rgba(255,255,255,0.7)" }}>
            <span style={{ display: "flex", gap: 7 }} aria-hidden="true">
              {[0, 1, 2].map((d) => (
                <span key={d} style={{ width: 10, height: 10, borderRadius: 999, background: "rgba(255,255,255,0.18)" }} />
              ))}
            </span>
            <span id="log-title">decision.log</span>
            <span>what I chose, what I didn&apos;t</span>
          </div>
          <div style={{ padding: "24px", display: "grid", gap: 22 }}>
            {DECISIONS.map((d) => (
              <dl key={d.project} className="bp-log-entry">
                <dt style={{ color: "#8FD3BE" }}>[{d.project}]</dt>
                <dd>{d.context}</dd>
                <dt>decided</dt>
                <dd>{d.decided}</dd>
                <dt>rejected</dt>
                <dd style={{ textDecoration: "line-through", textDecorationColor: "rgba(255,255,255,0.4)", color: "rgba(255,255,255,0.6)" }}>{d.rejected}</dd>
                <dt>outcome</dt>
                <dd style={{ color: "#8FD3BE" }}>{d.outcome}</dd>
              </dl>
            ))}
            <div style={{ fontFamily: fontMono, fontSize: 13, color: "rgba(255,255,255,0.7)" }}>
              $ next entry <span className="bp-caret" aria-hidden="true" />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- How I work, as the layers from the hero ---------- */

export function Process() {
  return (
    <section id="process" style={section}>
      <Container>
        <SectionHeading eyebrow="Approach" title="How I design, layer by layer" />
        <div className="bp-layers">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="bp-layer">
              <svg width="64" height="44" viewBox="0 0 64 44" aria-hidden="true">
                {[0, 1, 2, 3].map((l) => (
                  <path key={l} d={`M32 ${4 + l * 8} L60 ${14 + l * 8} L32 ${24 + l * 8} L4 ${14 + l * 8} Z`} fill={l === i ? COLORS.accent : "none"} stroke={l === i ? COLORS.accent : COLORS.borderStrong} strokeWidth="1.2" />
                ))}
              </svg>
              <div style={{ fontFamily: fontMono, fontSize: 11.5, color: COLORS.muted, margin: "18px 0 8px" }}>L{String(i + 1).padStart(2, "0")}</div>
              <h3 style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 19, color: COLORS.ink, margin: 0 }}>{p.title}</h3>
              <p style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.6, color: COLORS.inkSoft, margin: "8px 0 0" }}>{p.detail}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------- Experience timeline ---------- */

export function Experience() {
  return (
    <section id="about" style={section}>
      <Container>
        <SectionHeading eyebrow="Experience" title="Where I've worked" />
        <ol className="bp-timeline">
          {EXPERIENCE.map((e) => (
            <li key={`${e.company}-${e.role}`}>
              <div style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.muted }}>{e.duration}</div>
              <div>
                <h3 style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 20, color: COLORS.ink, margin: 0 }}>
                  {e.role} <span style={{ color: COLORS.accent, fontWeight: 500 }}>· {e.company}</span>
                </h3>
                <p style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.6, color: COLORS.inkSoft, margin: "8px 0 0", maxWidth: 720 }}>{e.impact}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------- More work ---------- */

export function MoreWork({ items }: { items: WorkItem[] }) {
  return (
    <section style={section}>
      <Container>
        <SectionHeading eyebrow="Archive" title="More work" />
        <div style={{ marginTop: 32, borderTop: `1px solid ${COLORS.ink}` }}>
          {items.map((w) => {
            const content = (
              <>
                <span style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 17, color: COLORS.ink }}>{w.title}</span>
                <span style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.muted, textAlign: "right" }}>
                  {w.tag}
                  {w.href === null ? " · Coming soon" : ""}
                </span>
              </>
            );
            return w.href ? (
              <a key={w.slug} href={w.href} target={w.external ? "_blank" : undefined} rel={w.external ? "noopener noreferrer" : undefined} className="bp-row">
                {content}
              </a>
            ) : (
              <div key={w.slug} className="bp-row">
                {content}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* ---------- Contact ---------- */

export function Contact() {
  return (
    <section id="contact" style={{ padding: "112px 0 96px", scrollMarginTop: 96 }}>
      <Container>
        <div className="bp-contact">
          <div>
            <div style={{ fontFamily: fontMono, fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.78)" }}>Sheet 02 / Contact</div>
            <h2 style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: "clamp(30px, 4vw, 46px)", letterSpacing: "-0.035em", lineHeight: 1.05, color: COLORS.white, margin: "16px 0 12px" }}>
              Working on enterprise or AI products?
            </h2>
            <p style={{ fontFamily: fontBody, fontSize: 17, lineHeight: 1.6, color: "rgba(255,255,255,0.86)", margin: 0 }}>A short call is the fastest way to see how I think.</p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {CONTACT.email && (
              <a href={`mailto:${CONTACT.email}`} className="bp-btn bp-btn-solid">
                Email me <ArrowRight size={15} strokeWidth={2} />
              </a>
            )}
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={`bp-btn ${CONTACT.email ? "bp-btn-line" : "bp-btn-solid"}`}>
              Resume <ArrowUpRight size={15} strokeWidth={2} />
            </a>
            {CONTACT.linkedin && (
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="bp-btn bp-btn-line">
                LinkedIn <ArrowUpRight size={15} strokeWidth={2} />
              </a>
            )}
            <a href={CONTACT.behance} target="_blank" rel="noopener noreferrer" className="bp-btn bp-btn-line">
              Behance <ArrowUpRight size={15} strokeWidth={2} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
