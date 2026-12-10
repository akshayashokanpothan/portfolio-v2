import React from "react";
import { COLORS, fontMono } from "@/lib/tokens";

/**
 * A generic product screen drawn from a handful of tokens. Not any real product:
 * it exists to show how tokens become components, flows and a shipped surface.
 */
export type ScreenTokens = { accent: string; radius: number; compact: boolean; dark: boolean };
export type Annotate = "components" | "flows" | "tokens";

export const DEFAULT_TOKENS: ScreenTokens = { accent: COLORS.accent, radius: 8, compact: false, dark: false };

export const W = 480;
export const H = 320;

export function layout(t: ScreenTokens) {
  const pad = t.compact ? 12 : 18;
  const gap = t.compact ? 8 : 12;
  const side = 96;
  const mainX = side + pad;
  const mainW = W - side - pad * 2;
  const cardW = (mainW - gap * 2) / 3;
  const cardsY = pad + 40;
  const cardH = t.compact ? 48 : 56;
  const chartY = cardsY + cardH + gap;
  const inputH = 26;
  const chartH = H - chartY - pad - inputH - gap;
  const inputY = H - pad - inputH;
  return { pad, gap, side, mainX, mainW, cardW, cardsY, cardH, chartY, chartH, inputY, inputH };
}

export function MiniScreen({ tokens: t, mode = "fill", annotate }: { tokens: ScreenTokens; mode?: "fill" | "wire"; annotate?: Annotate }) {
  const L = layout(t);
  const wire = mode === "wire";
  const bg = wire ? "none" : t.dark ? "#14181C" : "#FAFAF8";
  const surface = wire ? "none" : t.dark ? "#1E2329" : "#FFFFFF";
  const ink = wire ? "#fff" : t.dark ? "#F3F2ED" : COLORS.ink;
  const muted = wire ? "rgba(255,255,255,0.7)" : t.dark ? "#3A3F45" : COLORS.borderStrong;
  const stroke = wire ? "#fff" : t.dark ? "#2A3037" : COLORS.border;
  const sw = wire ? 1 : 1;
  const dash = wire ? "4 3" : undefined;
  const accent = wire ? "none" : t.accent;
  const r = t.radius;
  const btnR = Math.min(r, 13);
  const rows = t.compact ? 22 : 28;
  const bars = [0.45, 0.7, 0.55, 0.9, 0.62, 0.8, 0.5, 0.95, 0.72, 0.85];
  const ease = "all 0.45s cubic-bezier(0.16,1,0.3,1)";

  return (
    <g style={{ transition: ease }}>
      <rect x="0" y="0" width={W} height={H} rx={r} fill={bg} stroke={stroke} strokeWidth={sw} strokeDasharray={dash} />
      {/* sidebar */}
      <rect x="0" y="0" width={L.side} height={H} rx={r} fill={surface} stroke={stroke} strokeWidth={sw} strokeDasharray={dash} />
      <circle cx="20" cy="22" r="6" fill={wire ? "none" : t.accent} stroke={wire ? "#fff" : "none"} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="14" y={48 + i * rows} width={i === 0 ? 66 : 54 - i * 6} height="10" rx="5" fill={wire ? "none" : i === 0 ? t.accent : muted} fillOpacity={i === 0 && !wire ? 0.25 : 1} stroke={wire ? "#fff" : "none"} strokeWidth="0.8" />
      ))}
      {/* header */}
      <text x={L.mainX} y={L.pad + 16} fontSize="15" fontWeight="700" fill={ink} fontFamily="Inter, system-ui, sans-serif">Overview</text>
      <rect x={W - L.pad - 74} y={L.pad} width="74" height="26" rx={btnR} fill={accent} stroke={wire ? "#fff" : "none"} />
      <text x={W - L.pad - 37} y={L.pad + 17} fontSize="11" fontWeight="600" textAnchor="middle" fill={wire ? "#fff" : "#fff"} fontFamily="Inter, system-ui, sans-serif">Create</text>
      <rect x={W - L.pad - 74 - 8 - 64} y={L.pad} width="64" height="26" rx={btnR} fill={surface} stroke={wire ? "#fff" : stroke} />
      <text x={W - L.pad - 74 - 8 - 32} y={L.pad + 17} fontSize="11" fontWeight="600" textAnchor="middle" fill={ink} fontFamily="Inter, system-ui, sans-serif">Share</text>
      {/* metric cards */}
      {[0, 1, 2].map((i) => {
        const x = L.mainX + i * (L.cardW + L.gap);
        return (
          <g key={i}>
            <rect x={x} y={L.cardsY} width={L.cardW} height={L.cardH} rx={r} fill={surface} stroke={stroke} strokeWidth={sw} strokeDasharray={dash} />
            <rect x={x + 10} y={L.cardsY + 12} width={L.cardW * 0.4} height="6" rx="3" fill={wire ? "none" : muted} stroke={wire ? "#fff" : "none"} strokeWidth="0.6" />
            <rect x={x + 10} y={L.cardsY + L.cardH - 20} width={L.cardW * (0.45 + i * 0.12)} height="9" rx="4.5" fill={wire ? "none" : t.accent} fillOpacity={0.85} stroke={wire ? "#fff" : "none"} strokeWidth="0.6" />
          </g>
        );
      })}
      {/* chart card */}
      <rect x={L.mainX} y={L.chartY} width={L.mainW} height={L.chartH} rx={r} fill={surface} stroke={stroke} strokeWidth={sw} strokeDasharray={dash} />
      {bars.map((b, i) => {
        const bw = (L.mainW - 40) / bars.length - 6;
        const bh = (L.chartH - 28) * b;
        return <rect key={i} x={L.mainX + 20 + i * (bw + 6)} y={L.chartY + L.chartH - 14 - bh} width={bw} height={bh} rx={Math.min(r / 2, 4)} fill={wire ? "none" : t.accent} fillOpacity={i % 3 === 0 ? 1 : 0.45} stroke={wire ? "#fff" : "none"} strokeWidth="0.6" />;
      })}
      {/* search input */}
      <rect x={L.mainX} y={L.inputY} width="200" height={L.inputH} rx={btnR} fill={surface} stroke={wire ? "#fff" : muted} strokeDasharray={dash} />
      <rect x={L.mainX + 12} y={L.inputY + L.inputH / 2 - 3} width="90" height="6" rx="3" fill={wire ? "none" : muted} stroke={wire ? "#fff" : "none"} strokeWidth="0.6" />

      {annotate && <Annotations kind={annotate} t={t} />}
    </g>
  );
}

function Tag({ x, y, children, anchor = "start" }: { x: number; y: number; children: string; anchor?: "start" | "end" | "middle" }) {
  const w = children.length * 5.9 + 10;
  const rx = anchor === "end" ? x - w : anchor === "middle" ? x - w / 2 : x;
  return (
    <g>
      <rect x={rx} y={y - 10} width={w} height="14" rx="3" fill="#fff" />
      <text x={rx + 5} y={y} fontSize="9.5" fill={COLORS.accent} fontFamily={fontMono}>{children}</text>
    </g>
  );
}

function Annotations({ kind, t }: { kind: Annotate; t: ScreenTokens }) {
  const L = layout(t);
  if (kind === "components") {
    return (
      <g>
        <Tag x={W - L.pad} y={L.pad + 40} anchor="end">Button / primary</Tag>
        <Tag x={L.mainX + 6} y={L.cardsY + L.cardH + 6}>Card / metric ×3</Tag>
        <Tag x={L.mainX + 6} y={L.chartY + 16}>Card / chart</Tag>
        <Tag x={L.mainX + 206} y={L.inputY + 17}>Input / search</Tag>
        <Tag x={8} y={150}>Nav / item ×4</Tag>
      </g>
    );
  }
  if (kind === "tokens") {
    return (
      <g>
        <Tag x={W - L.pad} y={L.pad + 40} anchor="end">{`color.accent ${t.accent.toUpperCase()}`}</Tag>
        <Tag x={L.mainX + 6} y={L.cardsY + L.cardH + 6}>{`radius.${t.radius}`}</Tag>
        <Tag x={L.mainX + 6} y={L.chartY + 16}>{`space.${L.pad} · gap.${L.gap}`}</Tag>
        <Tag x={L.mainX} y={L.pad - 4}>type.heading 15/700</Tag>
        <Tag x={8} y={150}>{t.dark ? "surface.dark" : "surface.light"}</Tag>
      </g>
    );
  }
  // flows: where each control leads
  const ax = W - L.pad - 37;
  return (
    <g fill="none" stroke="#fff" strokeWidth="1.2">
      <path d={`M${ax} ${L.pad + 28} C ${ax} ${L.pad + 70}, ${W + 10} ${L.pad + 50}, ${W + 30} ${L.pad + 60}`} strokeDasharray="4 4" className="bp-flow" />
      <path d={`M${L.mainX + L.cardW / 2} ${L.cardsY + L.cardH} C ${L.mainX + L.cardW / 2} ${L.chartY + 40}, ${W - 40} ${L.chartY + 50}, ${W + 30} ${L.chartY + 60}`} strokeDasharray="4 4" className="bp-flow" />
      <path d={`M60 ${48 + 5} C 120 ${30}, 200 ${-10}, 260 ${-24}`} strokeDasharray="4 4" className="bp-flow" />
      <g stroke="none">
        <Tag x={W + 30} y={L.pad + 64} anchor="end">→ New metric</Tag>
        <Tag x={W + 30} y={L.chartY + 64} anchor="end">→ Metric detail</Tag>
        <Tag x={262} y={-20}>→ Switch workspace</Tag>
      </g>
    </g>
  );
}
