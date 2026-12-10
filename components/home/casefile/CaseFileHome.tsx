"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import "./casefile.css";
import { CASE_FILES, LAB, OPERATOR, type CaseFile } from "@/lib/data/casefiles";
import { EXPERIENCE, CONTACT } from "@/lib/data/content";
import { CaseFigure } from "./Figures";
import { MiniCity } from "./MiniCity";
import { DecisionTerminal } from "./DecisionTerminal";

const NAV = [
  { n: "01", id: "work", label: "Work" },
  { n: "02", id: "decisions", label: "Decisions" },
  { n: "03", id: "lab", label: "Lab" },
  { n: "04", id: "about", label: "About" },
  { n: "05", id: "contact", label: "Contact" },
];

// Renders [bracketed] text in amber so unconfirmed values can't pass as real ones.
function Txt({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]*\])/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[") ? (
          <mark key={i} className="cf-br">{p}</mark>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        )
      )}
    </>
  );
}

function useIstClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date()));
    f();
    const id = setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return t;
}

function useActive(selector: string, attr: string, initial: string) {
  const [active, setActive] = useState(initial);
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.getAttribute(attr) || initial);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [selector, attr, initial]);
  return active;
}

function CaseCard({ c, i, total }: { c: CaseFile; i: number; total: number }) {
  const n = String(i + 1).padStart(2, "0");
  const open = c.href ? (
    <Link href={c.href} className="cf-open">Open case file →</Link>
  ) : (
    <span className="cf-open cf-open-off">Case study coming soon</span>
  );
  return (
    <article className="cf-card" data-case={i} id={`case-${c.slug}`}>
      <span className="cf-corner c1" /><span className="cf-corner c2" /><span className="cf-corner c3" /><span className="cf-corner c4" />
      <div className={`cf-fig ${c.slug === "meld" ? "cf-fig-dark" : ""} ${c.nda ? "cf-fig-nda" : ""}`}>
        <span className="cf-fg">Fig. {n} · {c.figureCaption}</span>
        <span className="cf-pg">{n} / {String(total).padStart(2, "0")}</span>
        <div className="cf-art"><CaseFigure kind={c.slug} /></div>
        {c.recreation && <span className="cf-recreation">{c.recreation}</span>}
        {!c.nda && (
          <div className="cf-lbl">
            <div className="cf-yr">
              <span>▮▮▮ {c.year}</span>
              <span className={c.statusTone === "live" ? "cf-live" : "cf-prog"}>{c.status.toUpperCase()} {c.statusTone === "live" ? "●" : "◐"}</span>
            </div>
            <h3>{c.headline}</h3>
            <div className="cf-k">{c.product.toUpperCase()} · <b>{c.category.toUpperCase()}</b></div>
          </div>
        )}
        {c.nda && (
          <div className="cf-seal">
            <div className="cf-stripe"><span>NDA · STRUCTURE ONLY</span></div>
            <div className="cf-seal-in">
              <div className="cf-k">{c.product.toUpperCase()} · <b>{c.year}</b></div>
              <h4>Client details are sealed</h4>
              <p>The page shows my decisions and the structure. Names, data and real screens stay with the client. I can walk you through it on a call.</p>
              <div className="cf-chap">
                {c.nda.chapters.map((ch, k) => (
                  <div key={ch}>CH {String(k + 1).padStart(2, "0")} {ch.toUpperCase()} <s>{"▮".repeat(5 + ((k * 3) % 5))}</s></div>
                ))}
              </div>
              <a className="cf-req" href="#contact"><span>&gt; Request a walkthrough</span><b>↗</b></a>
            </div>
          </div>
        )}
      </div>
      {c.nda && (
        <div className="cf-headline-row">
          <h3>{c.headline}</h3>
          <span className="cf-k-ink">{c.category.toUpperCase()}</span>
        </div>
      )}
      <dl className="cf-meta">
        <div><dt>My role</dt><dd><Txt>{c.spec.role}</Txt></dd></div>
        <div><dt>Team</dt><dd><Txt>{c.spec.team}</Txt></dd></div>
        <div><dt>Timeline</dt><dd>{c.spec.timeline}</dd></div>
        <div><dt>Status</dt><dd>{c.spec.status}</dd></div>
        <div><dt>Read</dt><dd><Txt>{c.spec.read}</Txt></dd></div>
      </dl>
      <div className="cf-metrics">
        {c.metrics.map((m, k) => (
          <div className="cf-m" key={m.id}>
            <div className="cf-id">M-0{k + 1} · {m.id}</div>
            <div className={`cf-v ${m.value.includes("[") || /not measured|too early/i.test(m.value) ? "cf-v-soft" : ""}`}><Txt>{m.value}</Txt></div>
            <div className="cf-d"><Txt>{m.detail}</Txt></div>
            <div className="cf-src">SRC · <Txt>{m.source}</Txt></div>
          </div>
        ))}
      </div>
      <div className="cf-bot">
        <span className="cf-dec"><b>{c.decision.label.toUpperCase()}</b> · <Txt>{c.decision.text}</Txt></span>
        {open}
      </div>
    </article>
  );
}

export function CaseFileHome() {
  const time = useIstClock();
  const section = useActive("[data-section]", "data-section", "work");
  const activeCase = Number(useActive("[data-case]", "data-case", "0"));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const total = CASE_FILES.length;
  const caseNo = String(activeCase + 1).padStart(2, "0");

  return (
    <div className={`cf-page ${ready ? "is-ready" : ""}`}>
      <header className="cf-top">
        <Link href="/" className="cf-logo">
          <i>AAP</i>Akshay P<small>SHEET 01 · HOME</small>
        </Link>
        <nav className="cf-nav" aria-label="Sections">
          {NAV.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={section === s.id ? "on" : ""}>
              <b>{s.n}</b>{s.label.toUpperCase()}
            </a>
          ))}
          <span className="cf-sp" />
          <span className="cf-time"><span className="cf-dot" />KERALA · {time || "--:--"} IST</span>
          <a className="cf-res" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume ↗</a>
        </nav>
      </header>

      <div className="cf-split">
        <aside className="cf-side">
          <div className="cf-sticky">
            <div className="cf-spec">
              <div><span>NAME</span><b>Akshay P</b></div>
              <div><span>ROLE</span><b>Product Designer</b></div>
              <div className="cf-stamp" aria-hidden="true">
                <svg width="46" height="46" viewBox="0 0 46 46" fill="none" stroke="#1F6F5C" strokeWidth="1.4">
                  <path d="M23 6 L40 15 L23 24 L6 15 Z" /><path d="M6 21 L23 30 L40 21" strokeDasharray="2 2" /><path d="M6 27 L23 36 L40 27" strokeDasharray="2 2" /><path d="M6 33 L23 42 L40 33" />
                </svg>
              </div>
              <div><span>FOCUS</span><b>B2B SaaS &amp; AI</b></div>
              <div><span>EXPERIENCE</span><b>5+ years</b></div>
            </div>

            <h1 className="cf-h1">I draw the structure <em>before the surface.</em></h1>
            <p className="cf-intro">
              Product designer shaping AI-powered analytics, data tooling and enterprise SaaS. I design the system first, then the flows, then the screens, and I take my own products live by directing AI coding agents.
            </p>

            <div className="cf-btns">
              <a className="cf-btn cf-btn-p" href="#work">See the work ↓</a>
              {CONTACT.email ? <a className="cf-btn" href={`mailto:${CONTACT.email}`}>Email me</a> : null}
              <a className="cf-btn cf-btn-g" href="/resume.pdf" target="_blank" rel="noopener noreferrer">RÉSUMÉ ↗</a>
            </div>

            <div className="cf-cols">
              <div className="cf-mini">
                <h4>EXPERIENCE</h4>
                <p><b>2026–NOW</b> · IDEO GRAPHICS</p>
                <p><b>2025–26</b> · DBIZ AI SOLUTIONS</p>
                <p><b>2024–25</b> · INNOVATILY INC.</p>
                <p><b>2020–24</b> · IMIOT TECHNOLABS</p>
              </div>
              <div className="cf-mini">
                <h4>CONNECT</h4>
                {CONTACT.linkedin ? <p><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a></p> : null}
                {CONTACT.behance ? <p><a href={CONTACT.behance} target="_blank" rel="noopener noreferrer">BEHANCE ↗</a></p> : null}
                {CONTACT.email ? <p><a href={`mailto:${CONTACT.email}`}>EMAIL ↗</a></p> : null}
              </div>
            </div>

            <div className="cf-city">
              <span className="cf-city-ttl">YOU ARE READING · CASE FILE {caseNo}</span>
              <div className="cf-city-art"><MiniCity active={activeCase} labels={CASE_FILES.map((c) => c.product.split(" ")[0])} /></div>
              <div className="cf-city-cap">
                {CASE_FILES.map((c, i) => (
                  <a key={c.slug} href={`#case-${c.slug}`} className={i === activeCase ? "on" : ""}>{String(i + 1).padStart(2, "0")}</a>
                ))}
                <span>CASE {caseNo}/{String(total).padStart(2, "0")}</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="cf-main">
          <section id="work" data-section="work" className="cf-sec">
            <div className="cf-sech"><span className="cf-ic">01</span><span className="cf-t">SELECTED WORK · <b>{String(total).padStart(2, "0")} CASE FILES</b></span><span className="cf-rule" /><span className="cf-r">STRONGEST FIRST</span></div>
            <h2 className="cf-lede">Case studies, file by file</h2>
            <p className="cf-sub">Products I designed end to end: the decision, the trade-off, and what shipped. Every figure shows where it came from.</p>
            {CASE_FILES.map((c, i) => (
              <CaseCard key={c.slug} c={c} i={i} total={total} />
            ))}
          </section>

          <section id="decisions" data-section="decisions" className="cf-sec">
            <div className="cf-sech"><span className="cf-ic">02</span><span className="cf-t">DECISION.LOG · <b>WHAT I CHOSE, WHAT I DIDN&apos;T</b></span><span className="cf-rule" /><span className="cf-r">ONE LINE PER PROJECT</span></div>
            <DecisionTerminal />
          </section>

          <section id="lab" data-section="lab" className="cf-sec">
            <div className="cf-sech"><span className="cf-ic">03</span><span className="cf-t">LAB · <b>BUILT WITH AI</b></span><span className="cf-rule" /><span className="cf-r">{String(LAB.length).padStart(2, "0")} ENTRIES</span></div>
            <div className="cf-lab">
              {LAB.map((l) => (
                <div className="cf-lc" key={l.title}>
                  <div className="cf-lf">
                    <span className="cf-lt"><Txt>{l.tag.toUpperCase()}</Txt></span>
                    <span className={`cf-ls ${l.status === "Soon" ? "soon" : ""}`}>{l.status.toUpperCase()}</span>
                    <LabIcon kind={l.icon} />
                  </div>
                  <div className="cf-lb">
                    <h5>{l.title}</h5>
                    <p><Txt>{l.body}</Txt></p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="about" data-section="about" className="cf-sec">
            <div className="cf-sech"><span className="cf-ic">04</span><span className="cf-t">ABOUT · <b>OPERATOR SHEET</b></span><span className="cf-rule" /><span className="cf-r">5+ YEARS</span></div>
            <div className="cf-about">
              <div className="cf-op">
                <div className="cf-op-h"><span>ID · AKSHAY P</span><span>REV 2026</span></div>
                {OPERATOR.map(([k, v]) => (
                  <div className="cf-op-row" key={k}><span>{k.toUpperCase()}</span><p><Txt>{v}</Txt></p></div>
                ))}
              </div>
              <ol className="cf-tl">
                {EXPERIENCE.map((e, i) => (
                  <li key={e.role + e.duration} className={i === 0 ? "now" : ""}>
                    <div className="d">{e.duration.toUpperCase()}</div>
                    <div className="r">{e.role} · <b>{e.company}</b></div>
                    <div className="n">{e.impact}</div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section id="contact" data-section="contact" className="cf-sec cf-sec-last">
            <div className="cf-sech"><span className="cf-ic">05</span><span className="cf-t">CONTACT</span><span className="cf-rule" /></div>
            <div className="cf-contact">
              <div className="cf-s">SHEET 02 · CONTACT</div>
              <h2>Working on enterprise<br />or AI products?</h2>
              <p>A short call is the fastest way to see how I think.</p>
              <div className="cf-cr">
                {CONTACT.email ? <a className="cf-btn cf-btn-w" href={`mailto:${CONTACT.email}`}>Email me</a> : null}
                <a className="cf-btn cf-btn-o" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume ↗</a>
                {CONTACT.behance ? <a className="cf-btn cf-btn-o" href={CONTACT.behance} target="_blank" rel="noopener noreferrer">Behance ↗</a> : null}
              </div>
            </div>
          </section>
          <div className="cf-ftr"><span>© 2026 AKSHAY ASHOKAN POTHAN</span><span>WORK · DECISIONS · LAB · ABOUT · CONTACT</span></div>
        </main>
      </div>
    </div>
  );
}

function LabIcon({ kind }: { kind: string }) {
  if (kind === "pulse")
    return (
      <svg viewBox="0 0 300 150" fill="none" stroke="#1F6F5C" strokeWidth="2" aria-hidden="true"><rect x="120" y="22" width="60" height="112" rx="10" /><polyline className="cf-draw" points="128,84 140,84 146,64 154,100 160,76 172,84" /><circle cx="150" cy="44" r="6" /></svg>
    );
  if (kind === "city")
    return (
      <svg viewBox="0 0 300 150" fill="none" stroke="#1F6F5C" strokeWidth="1.5" aria-hidden="true"><path d="M150 40 L230 80 L150 120 L70 80 Z" strokeOpacity=".5" /><path d="M138 86 L150 80 L162 86 L162 40 L150 34 L138 40 Z M150 80 L150 34" /><path d="M100 84 L112 78 L124 84 L124 70 L112 64 L100 70 Z" /><path d="M180 96 L192 90 L204 96 L204 78 L192 72 L180 78 Z" /></svg>
    );
  return (
    <svg viewBox="0 0 300 150" fill="none" stroke="#1F6F5C" strokeWidth="2" aria-hidden="true"><circle cx="150" cy="75" r="26" /><circle className="cf-spin" cx="150" cy="75" r="44" strokeDasharray="3 6" strokeOpacity=".6" /><circle cx="150" cy="75" r="6" fill="#1F6F5C" /></svg>
  );
}
