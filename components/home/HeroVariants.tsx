"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { COLORS, fontBody, fontDisplay, fontMono } from "@/lib/tokens";
import { MiniScreen, DEFAULT_TOKENS, W, H, type Annotate, type ScreenTokens } from "./MiniScreen";

const mono: React.CSSProperties = { fontFamily: fontMono, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase" };

function Caption({ eyebrow, title, detail }: { eyebrow: string; title: string; detail: string }) {
  return (
    <div className="bp-stack-card" aria-live="polite">
      <div style={{ ...mono, color: "rgba(255,255,255,0.7)" }}>{eyebrow}</div>
      <div style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 18, color: "#fff", margin: "6px 0 4px" }}>{title}</div>
      <div style={{ fontFamily: fontBody, fontSize: 14, lineHeight: 1.5, color: "rgba(255,255,255,0.85)" }}>{detail}</div>
    </div>
  );
}

function useIdle(ms = 5000) {
  const last = useRef(0);
  return useMemo(() => ({ poke: () => void (last.current = Date.now()), idle: () => Date.now() - last.current > ms }), [ms]);
}

/* =====================================================================
   1. ASSEMBLE: the same pieces travel from tokens to a shipped screen
   ===================================================================== */

type Box = [number, number, number, number]; // x, y, w, h in % of the stage
type Look = { box: Box; fill: string; border: string; radius: number | string; text?: string; color?: string; dashed?: boolean; opacity?: number };

const STAGES = [
  { label: "Tokens", title: "Values, decided once", detail: "Colour, type, spacing and radius. Nothing is a screen yet." },
  { label: "Components", title: "The same values become parts", detail: "Each token turns into a button, a card, an input, a nav item." },
  { label: "Flows", title: "Parts arranged into journeys", detail: "Screens are wired together before they are polished." },
  { label: "Shipped UI", title: "Only then, the surface", detail: "The finished screen is the last layer, not the first." },
] as const;

// screen rect for stage 2 (left, wireframe) and stage 3 (full, filled)
const SCREEN: Record<2 | 3, Box> = { 2: [2, 12, 56, 76], 3: [2, 2, 96, 96] };
const inScreen = (s: 2 | 3, [x, y, w, h]: Box): Box => {
  const [sx, sy, sw, sh] = SCREEN[s];
  return [sx + (x / 100) * sw, sy + (y / 100) * sh, (w / 100) * sw, (h / 100) * sh];
};

const A = COLORS.accent;
const WIRE = { fill: "transparent", border: "rgba(255,255,255,0.85)", dashed: true };

function piece(id: string, s0: Look, s1: Look, inner: Box, filled: Omit<Look, "box">, wireText?: string): [string, Look[]] {
  return [id, [s0, s1, { box: inScreen(2, inner), ...WIRE, radius: filled.radius, text: wireText }, { box: inScreen(3, inner), ...filled }]];
}

const PIECES: [string, Look[]][] = [
  ["frame", [
    { box: [50, 50, 0, 0], fill: "transparent", border: "transparent", radius: 8, opacity: 0 },
    { box: [50, 50, 0, 0], fill: "transparent", border: "transparent", radius: 8, opacity: 0 },
    { box: SCREEN[2], ...WIRE, radius: 8 },
    { box: SCREEN[3], fill: "#FAFAF8", border: "#E4E4DE", radius: 10 },
  ]],
  piece("side",
    { box: [56, 6, 12, 16], fill: "#FFFFFF", border: "#fff", radius: 999, text: "surface" },
    { box: [4, 66, 26, 30], fill: "#FFFFFF", border: "#fff", radius: 8, text: "Nav", color: COLORS.ink },
    [0, 0, 20, 100], { fill: "#FFFFFF", border: "#E4E4DE", radius: 10 }),
  piece("primary",
    { box: [4, 6, 12, 16], fill: A, border: "#fff", radius: 999, text: "accent", color: "#fff" },
    { box: [4, 8, 26, 12], fill: A, border: "#fff", radius: 8, text: "Button", color: "#fff" },
    [80, 6, 16, 10], { fill: A, border: A, radius: 8, text: "Create", color: "#fff" }, "Create"),
  piece("secondary",
    { box: [21, 6, 12, 16], fill: COLORS.ink, border: COLORS.ink, radius: 999, text: "ink", color: "#fff" },
    { box: [34, 8, 26, 12], fill: "transparent", border: "#fff", radius: 8, text: "Button", color: "#fff" },
    [62, 6, 15, 10], { fill: "#fff", border: COLORS.borderStrong, radius: 8, text: "Share", color: COLORS.ink }, "Share"),
  piece("card",
    { box: [38, 6, 12, 16], fill: COLORS.accentSoft, border: COLORS.accentSoft, radius: 999, text: "soft" },
    { box: [4, 28, 40, 32], fill: COLORS.accentSoft, border: COLORS.accentSoft, radius: 10, text: "Card", color: COLORS.ink },
    [24, 22, 72, 50], { fill: "#fff", border: "#E4E4DE", radius: 10 }),
  piece("input",
    { box: [73, 6, 12, 16], fill: "transparent", border: "#fff", radius: 999, text: "border", color: "#fff" },
    { box: [50, 28, 44, 12], fill: "#fff", border: COLORS.borderStrong, radius: 8, text: "Input", color: COLORS.muted },
    [24, 80, 40, 10], { fill: "#fff", border: COLORS.borderStrong, radius: 8, text: "Search…", color: COLORS.muted }),
  piece("type",
    { box: [4, 34, 22, 26], fill: "transparent", border: "transparent", radius: 0, text: "Aa", color: "#fff" },
    { box: [50, 46, 44, 14], fill: "transparent", border: "transparent", radius: 0, text: "Heading", color: "#fff" },
    [24, 6, 30, 10], { fill: "transparent", border: "transparent", radius: 0, text: "Overview", color: COLORS.ink }, "Heading"),
  piece("chip",
    { box: [30, 38, 18, 18], fill: "transparent", border: "#fff", radius: 10, text: "radius.8", color: "#fff" },
    { box: [64, 8, 30, 12], fill: "rgba(255,255,255,0.15)", border: "#fff", radius: 999, text: "Chip", color: "#fff" },
    [24, 22, 14, 8], { fill: COLORS.accentSoft, border: COLORS.accentSoft, radius: 999, text: "Live", color: A }),
  ...[0, 1, 2].map((i) =>
    piece(`space${i}`,
      { box: [54, 40 + i * 8, 36 - i * 10, 4], fill: "#fff", border: "#fff", radius: 2, text: i === 0 ? "" : "" },
      { box: [50, 66 + i * 10, 30 - i * 6, 6], fill: "rgba(255,255,255,0.6)", border: "transparent", radius: 4 },
      [3, 14 + i * 10, 14 - i * 2, 5], { fill: i === 0 ? COLORS.accentSoft : COLORS.border, border: "transparent", radius: 4 }),
  ),
  ...[0, 1, 2, 3, 4, 5].map((i) =>
    piece(`bar${i}`,
      { box: [4 + i * 5, 92, 3, 2], fill: "transparent", border: "transparent", radius: 2, opacity: 0 },
      { box: [8 + i * 5, 52, 3, 2], fill: "transparent", border: "transparent", radius: 2, opacity: 0 },
      [30 + i * 10, 64 - [20, 32, 24, 40, 28, 36][i], 6, [20, 32, 24, 40, 28, 36][i]], { fill: A, border: A, radius: 3, opacity: i % 2 ? 0.5 : 1 }),
  ),
  // ghost screens that only appear in the flows stage
  ["ghost1", [{ box: [80, 30, 0, 0], fill: "transparent", border: "transparent", radius: 6, opacity: 0 }, { box: [80, 30, 0, 0], fill: "transparent", border: "transparent", radius: 6, opacity: 0 }, { box: [68, 12, 28, 34], ...WIRE, radius: 6, text: "New metric" }, { box: [98, 20, 0, 0], fill: "transparent", border: "transparent", radius: 6, opacity: 0 }]],
  ["ghost2", [{ box: [80, 70, 0, 0], fill: "transparent", border: "transparent", radius: 6, opacity: 0 }, { box: [80, 70, 0, 0], fill: "transparent", border: "transparent", radius: 6, opacity: 0 }, { box: [68, 54, 28, 34], ...WIRE, radius: 6, text: "Detail" }, { box: [98, 70, 0, 0], fill: "transparent", border: "transparent", radius: 6, opacity: 0 }]],
];

export function AssembleHero() {
  const [stage, setStage] = useState(0);
  const { poke, idle } = useIdle(6000);

  useEffect(() => {
    const id = window.setInterval(() => idle() && setStage((s) => (s + 1) % 4), 2600);
    return () => window.clearInterval(id);
  }, [idle]);

  const pick = (i: number) => {
    poke();
    setStage(i);
  };

  return (
    <div>
      <div className="bp-assemble" aria-hidden="true">
        {PIECES.map(([id, looks]) => {
          const l = looks[stage];
          const [x, y, w, h] = l.box;
          return (
            <div
              key={id}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                width: `${w}%`,
                height: `${h}%`,
                background: l.fill,
                border: `1px ${l.dashed ? "dashed" : "solid"} ${l.border}`,
                borderRadius: l.radius,
                opacity: l.opacity ?? 1,
                display: "flex",
                alignItems: "center",
                justifyContent: id === "type" ? "flex-start" : "center",
                overflow: "hidden",
                whiteSpace: "nowrap",
                fontFamily: id === "type" ? fontDisplay : stage === 0 ? fontMono : fontBody,
                fontWeight: id === "type" ? 700 : 500,
                fontSize: id === "type" ? (stage === 0 ? 44 : stage === 3 ? 16 : 18) : stage === 0 ? 10 : 12,
                color: l.color ?? (stage === 0 && (id === "primary" || id === "secondary") ? "#fff" : stage === 0 ? COLORS.ink : "#fff"),
                transition: "all 0.8s cubic-bezier(0.65, 0, 0.35, 1)",
                transitionDelay: `${(id.length * 37) % 160}ms`,
              }}
            >
              {l.text}
            </div>
          );
        })}
        {stage === 2 && (
          <svg className="bp-assemble-arrows" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M58 22 C 63 22, 63 28, 68 28" className="bp-flow" />
            <path d="M58 60 C 63 60, 63 70, 68 70" className="bp-flow" />
          </svg>
        )}
      </div>
      <div className="bp-steps" role="tablist" aria-label="Layers">
        {STAGES.map((s, i) => (
          <button key={s.label} role="tab" aria-selected={i === stage} className={i === stage ? "is-active" : undefined} onClick={() => pick(i)} onMouseEnter={() => pick(i)} onFocus={() => pick(i)}>
            <span style={{ fontFamily: fontMono }}>{String(i + 1).padStart(2, "0")}</span> {s.label}
          </button>
        ))}
      </div>
      <Caption eyebrow={`Layer ${String(stage + 1).padStart(2, "0")} · ${STAGES[stage].label}`} title={STAGES[stage].title} detail={STAGES[stage].detail} />
    </div>
  );
}

/* =====================================================================
   2. X-RAY: a finished screen; the lens shows the structure under it
   ===================================================================== */

const DEPTHS: { key: Annotate; label: string; title: string; detail: string }[] = [
  { key: "flows", label: "Flows", title: "Every control leads somewhere", detail: "Under the surface, each button and card is a step in a journey I mapped first." },
  { key: "components", label: "Components", title: "Built from named parts", detail: "Each piece of the screen is a reusable component, not a one-off drawing." },
  { key: "tokens", label: "Tokens", title: "And under those, the values", detail: "Colour, radius, spacing and type come from tokens, so one change reaches every screen." },
];

export function XrayHero() {
  const svg = useRef<SVGSVGElement>(null);
  const [lens, setLens] = useState({ x: 300, y: 150 });
  const [depth, setDepth] = useState(1);
  const { poke, idle } = useIdle(4000);
  const clipId = "bp-xray-clip";

  // idle: the lens drifts on its own, and the depth steps
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      if (idle()) {
        const s = (t - t0) / 1000;
        setLens({ x: W / 2 + Math.sin(s * 0.6) * 150, y: H / 2 + Math.sin(s * 0.9) * 90 });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const id = window.setInterval(() => idle() && setDepth((d) => (d + 1) % 3), 3600);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, [idle]);

  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    const el = svg.current;
    if (!el) return;
    const pt = el.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(el.getScreenCTM()?.inverse());
    poke();
    setLens({ x: p.x, y: p.y });
  };

  const d = DEPTHS[depth];
  const R = 92;

  return (
    <div>
      <svg
        ref={svg}
        viewBox={`-40 -40 ${W + 80} ${H + 80}`}
        width="100%"
        className="bp-xray"
        onPointerMove={move}
        onWheel={(e) => {
          poke();
          setDepth((v) => Math.max(0, Math.min(2, v + (e.deltaY > 0 ? 1 : -1))));
        }}
        role="img"
        aria-label="A finished screen. A lens reveals the flows, components and tokens underneath."
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx={lens.x} cy={lens.y} r={R} />
          </clipPath>
        </defs>
        <MiniScreen tokens={DEFAULT_TOKENS} />
        <g clipPath={`url(#${clipId})`}>
          <rect x="-40" y="-40" width={W + 80} height={H + 80} fill={COLORS.accent} />
          <g opacity="0.25">
            {Array.from({ length: 30 }).map((_, i) => (
              <path key={i} d={`M${-40 + i * 20} -40 V ${H + 40} M -40 ${-40 + i * 20} H ${W + 40}`} stroke="#fff" strokeWidth="0.5" />
            ))}
          </g>
          <MiniScreen tokens={DEFAULT_TOKENS} mode="wire" annotate={d.key} />
        </g>
        <circle cx={lens.x} cy={lens.y} r={R} fill="none" stroke="#fff" strokeWidth="2" />
        <circle cx={lens.x} cy={lens.y} r={R + 6} fill="none" stroke="#fff" strokeOpacity="0.35" strokeDasharray="2 6" className="bp-spin" style={{ transformOrigin: `${lens.x}px ${lens.y}px` }} />
      </svg>
      <div className="bp-steps" role="tablist" aria-label="How deep the lens looks">
        <span style={{ ...mono, color: "rgba(255,255,255,0.7)", alignSelf: "center", marginRight: 4 }}>Lens depth</span>
        {DEPTHS.map((x, i) => (
          <button key={x.key} role="tab" aria-selected={i === depth} className={i === depth ? "is-active" : undefined} onClick={() => { poke(); setDepth(i); }}>
            {x.label}
          </button>
        ))}
      </div>
      <Caption eyebrow={`X-ray · ${d.label}`} title={d.title} detail={`${d.detail} Move the lens; scroll on it to go deeper.`} />
    </div>
  );
}

/* =====================================================================
   3. TUNER: change a token, watch everything follow
   ===================================================================== */

const ACCENTS = [
  { name: "accent", value: COLORS.accent },
  { name: "ink", value: COLORS.ink },
  { name: "indigo", value: "#3B4FD8" },
  { name: "clay", value: "#B4532A" },
];

export function TunerHero() {
  const [t, setT] = useState<ScreenTokens>(DEFAULT_TOKENS);
  const [changed, setChanged] = useState<string>("Try a token below");
  const { poke, idle } = useIdle(6000);

  // idle demo: cycle the accent so the page never sits still
  useEffect(() => {
    const id = window.setInterval(() => {
      if (!idle()) return;
      setT((cur) => {
        const i = ACCENTS.findIndex((a) => a.value === cur.accent);
        const next = ACCENTS[(i + 1) % ACCENTS.length];
        setChanged(`color.accent → ${next.name}`);
        return { ...cur, accent: next.value, radius: [8, 14, 2, 10][(i + 1) % 4] };
      });
    }, 2400);
    return () => window.clearInterval(id);
  }, [idle]);

  const set = (patch: Partial<ScreenTokens>, label: string) => {
    poke();
    setT((cur) => ({ ...cur, ...patch }));
    setChanged(label);
  };

  return (
    <div>
      <svg viewBox={`-10 -10 ${W + 20} ${H + 20}`} width="100%" className="bp-tuner-screen" role="img" aria-label="A product screen that restyles itself as you change its tokens">
        <MiniScreen tokens={t} />
      </svg>
      <div className="bp-tuner-controls">
        <fieldset>
          <legend style={mono}>color.accent</legend>
          <div style={{ display: "flex", gap: 8 }}>
            {ACCENTS.map((a) => (
              <button key={a.name} aria-label={`Accent ${a.name}`} aria-pressed={t.accent === a.value} className="bp-swatch" style={{ background: a.value }} onClick={() => set({ accent: a.value }, `color.accent → ${a.name}`)} />
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend style={mono}>radius · {t.radius}px</legend>
          <input type="range" min={0} max={18} value={t.radius} aria-label="Corner radius" onChange={(e) => set({ radius: Number(e.target.value) }, `radius → ${e.target.value}px`)} />
        </fieldset>
        <fieldset>
          <legend style={mono}>density</legend>
          <div className="bp-seg">
            <button aria-pressed={!t.compact} onClick={() => set({ compact: false }, "space → comfortable")}>Comfy</button>
            <button aria-pressed={t.compact} onClick={() => set({ compact: true }, "space → compact")}>Compact</button>
          </div>
        </fieldset>
        <fieldset>
          <legend style={mono}>theme</legend>
          <div className="bp-seg">
            <button aria-pressed={!t.dark} onClick={() => set({ dark: false }, "surface → light")}>Light</button>
            <button aria-pressed={t.dark} onClick={() => set({ dark: true }, "surface → dark")}>Dark</button>
          </div>
        </fieldset>
      </div>
      <Caption eyebrow={changed} title="Change one token. Everything follows." detail="Buttons, cards, charts and the input all read from the same few values. That is what designing the structure first buys." />
    </div>
  );
}
