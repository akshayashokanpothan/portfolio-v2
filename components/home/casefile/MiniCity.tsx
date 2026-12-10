import React from "react";

// Small Blueprint City for the sticky panel. One building per case file;
// the building for the case file in view is lit and labelled.

const B = [
  { x: 178, y: 150, w: 20, h: 90 }, // 01 tall tower
  { x: 100, y: 128, w: 20, h: 22 },
  { x: 256, y: 118, w: 16, h: 18 },
  { x: 250, y: 168, w: 20, h: 26 },
];

function Block({ x, y, w, h, lit }: { x: number; y: number; w: number; h: number; lit: boolean }) {
  const top = y - h;
  return (
    <g className={lit ? "mc-lit" : "mc-dim"}>
      <path d={`M${x - w} ${y} L${x} ${y + w / 2} L${x + w} ${y} L${x + w} ${top} L${x} ${top - w / 2} L${x - w} ${top} Z`} fill={lit ? "rgba(255,255,255,.16)" : "none"} />
      <path d={`M${x - w} ${top} L${x} ${top + w / 2} L${x + w} ${top} M${x} ${top + w / 2} L${x} ${y + w / 2}`} />
      {lit && <path d={`M${x - w} ${top} L${x} ${top + w / 2} L${x} ${y + w / 2} L${x - w} ${y} Z`} fill="rgba(255,255,255,.22)" stroke="none" />}
    </g>
  );
}

export function MiniCity({ active, labels }: { active: number; labels: string[] }) {
  const b = B[active] ?? B[0];
  const ty = b.y - b.h - b.w / 2;
  return (
    <svg viewBox="0 0 356 230" width="100%" height="100%" fill="none" stroke="#fff" strokeWidth={1.2} aria-hidden="true">
      <path d="M178 70 L320 140 L178 210 L36 140 Z" strokeOpacity={0.35} />
      <path className="mc-road" d="M107 105 L249 175 M249 105 L107 175" strokeDasharray="3 4" strokeOpacity={0.5} />
      <g>
        {B.map((blk, i) => (
          <Block key={i} {...blk} lit={i === active} />
        ))}
      </g>
      <circle cx={b.x} cy={ty} r={3} fill="#fff" stroke="none" />
      <path d={`M${b.x} ${ty} L232 30`} strokeOpacity={0.8} />
      <rect x="232" y="20" width="112" height="18" fill="#fff" stroke="none" />
      <text x="239" y="32" fontSize="9" fill="#1F6F5C" stroke="none" style={{ fontFamily: "'Geist Mono','JetBrains Mono',monospace", letterSpacing: ".6px" }}>
        {String(active + 1).padStart(2, "0")} {labels[active]?.toUpperCase()}
      </text>
      <circle className="mc-car" r={2.2} fill="#fff" stroke="none">
        <animateMotion dur="7s" repeatCount="indefinite" path="M107 105 L249 175" />
      </circle>
      <circle className="mc-car" r={2.2} fill="#fff" stroke="none">
        <animateMotion dur="9s" repeatCount="indefinite" path="M249 105 L107 175" />
      </circle>
    </svg>
  );
}
