import React from "react";
import type { FigureKind } from "@/lib/data/casefiles";

// Blueprint drawings for the case-file cards. Generic recreations, never product screens.
// Groups marked cf-lay-* drift apart on hover (see casefile.css).

const mono = { fontFamily: "'Geist Mono','JetBrains Mono',monospace", letterSpacing: ".8px" } as const;

function Resigna() {
  return (
    <svg viewBox="0 0 960 340" preserveAspectRatio="xMinYMid meet" fill="none" stroke="#fff" strokeWidth={1.4} aria-hidden="true">
      <g transform="translate(-70,-34)">
        <g className="cf-lay cf-lay-1">
          <g transform="translate(120,120)">
            <path d="M0 60 L90 15 L180 60 L90 105 Z" fill="rgba(255,255,255,.06)" />
            <path d="M0 60 L0 72 L90 117 L180 72 L180 60" strokeOpacity={0.6} />
            <g strokeOpacity={0.8}><path d="M50 55 L100 30" /><path d="M62 64 L120 35" /><path d="M74 73 L114 53" /></g>
          </g>
          <text x="150" y="250" fill="#fff" stroke="none" fontSize="10.5" style={mono}>QUOTE</text>
        </g>
        <g className="cf-lay cf-lay-2">
          <g transform="translate(360,80)">
            <path d="M0 60 L90 15 L180 60 L90 105 Z" fill="rgba(255,255,255,.1)" />
            <path d="M0 60 L0 72 L90 117 L180 72 L180 60" strokeOpacity={0.6} />
            <circle cx="90" cy="60" r="14" strokeOpacity={0.9} /><path d="M84 60 L96 60 M90 54 L90 66" />
          </g>
          <text x="410" y="215" fill="#fff" stroke="none" fontSize="10.5" style={mono}>INSIGHT</text>
        </g>
        <g className="cf-lay cf-lay-3">
          <g transform="translate(600,40)">
            <path d="M0 60 L90 15 L180 60 L90 105 Z" fill="#fff" fillOpacity={0.92} />
            <path d="M0 60 L0 76 L90 121 L180 76 L180 60" />
            <path d="M60 60 L80 70 L122 48" stroke="#1F6F5C" strokeWidth={3} />
          </g>
          <text x="650" y="178" fill="#fff" stroke="none" fontSize="10.5" style={mono}>DECISION</text>
        </g>
        <path className="cf-flow" d="M300 180 C330 175 340 165 365 150" strokeDasharray="4 5" />
        <path className="cf-flow" d="M540 140 C570 135 580 125 605 110" strokeDasharray="4 5" />
        <path d="M120 290 L780 290 M120 284 L120 296 M780 284 L780 296" strokeOpacity={0.5} />
        <text x="370" y="284" fill="#CFE7DE" stroke="none" fontSize="10.5" style={mono}>ONE TRACEABLE CHAIN</text>
      </g>
    </svg>
  );
}

function FactWeavers() {
  return (
    <svg viewBox="0 0 960 340" preserveAspectRatio="xMinYMid meet" fill="none" stroke="#fff" strokeWidth={1.3} aria-hidden="true">
      <g transform="translate(30,8) scale(.72)">
        <g className="cf-lay cf-lay-1">
          <rect x="80" y="56" width="560" height="250" strokeOpacity={0.9} fill="rgba(255,255,255,.05)" />
          <path d="M80 82 L640 82" strokeOpacity={0.5} />
          <g fill="#fff" stroke="none" opacity={0.75}><circle cx="94" cy="69" r="3" /><circle cx="106" cy="69" r="3" /><circle cx="118" cy="69" r="3" /></g>
          <rect x="96" y="96" width="120" height="22" rx="11" strokeOpacity={0.7} /><rect x="224" y="96" width="90" height="22" rx="11" strokeOpacity={0.7} />
          <rect x="322" y="96" width="100" height="22" rx="11" fill="#fff" fillOpacity={0.9} />
          <g strokeOpacity={0.8}><rect x="96" y="132" width="128" height="62" /><rect x="236" y="132" width="128" height="62" /><rect x="376" y="132" width="128" height="62" /><rect x="516" y="132" width="108" height="62" /></g>
          <g fill="#fff" stroke="none" opacity={0.85}><rect x="108" y="160" width="60" height="12" /><rect x="248" y="160" width="44" height="12" /><rect x="388" y="160" width="70" height="12" /><rect x="528" y="160" width="40" height="12" /></g>
          <path className="cf-draw" d="M96 290 L170 252 L230 266 L300 222 L370 238 L440 206 L520 220 L624 210" strokeWidth={2} />
          <path d="M96 290 L624 290" strokeOpacity={0.4} />
        </g>
        <g className="cf-lay cf-lay-3">
          <rect x="670" y="56" width="210" height="250" fill="rgba(255,255,255,.1)" strokeOpacity={0.9} />
          <g strokeOpacity={0.6}><path d="M686 100 L860 100" /><path d="M686 116 L840 116" /><path d="M686 132 L852 132" /><path d="M686 170 L860 170" /><path d="M686 186 L820 186" /></g>
          <text x="686" y="80" fill="#fff" stroke="none" fontSize="10" style={mono}>REASONING + SOURCES</text>
          <text x="686" y="160" fill="#CFE7DE" stroke="none" fontSize="10" style={mono}>SRC 1 · SRC 2</text>
        </g>
        <path className="cf-flow" d="M640 160 L670 160" strokeDasharray="3 3" />
      </g>
    </svg>
  );
}

function Meld() {
  return (
    <svg viewBox="0 0 960 340" preserveAspectRatio="xMinYMid meet" fill="none" stroke="#fff" strokeWidth={1.3} aria-hidden="true">
      <g transform="translate(20,30) scale(.74)">
        <g className="cf-lay cf-lay-1">
          <rect x="90" y="90" width="34" height="34" fill="#1F6F5C" strokeOpacity={0.8} /><rect x="132" y="90" width="34" height="34" fill="#8FD3BE" stroke="none" /><rect x="174" y="90" width="34" height="34" fill="#E6EFEC" stroke="none" />
          <rect x="90" y="132" width="34" height="34" fill="#F2C14E" stroke="none" /><rect x="132" y="132" width="34" height="34" fill="#fff" stroke="none" /><rect x="174" y="132" width="34" height="34" strokeOpacity={0.8} />
          <text x="96" y="200" fontFamily="Inter" fontSize="34" fontWeight="700" fill="#fff" stroke="none">Aa</text>
          <g strokeOpacity={0.6}><path d="M150 186 L210 186" /><path d="M150 196 L196 196" /><path d="M150 206 L204 206" /></g>
          <text x="90" y="74" fill="#CFE7DE" stroke="none" fontSize="10.5" style={mono}>01 TOKENS</text>
        </g>
        <path className="cf-flow" d="M230 150 L300 150" strokeDasharray="4 4" /><path d="M294 145 L300 150 L294 155" />
        <g className="cf-lay cf-lay-2">
          <rect x="320" y="96" width="140" height="36" rx="18" fill="#fff" stroke="none" /><rect x="320" y="142" width="140" height="36" rx="18" strokeOpacity={0.9} />
          <rect x="320" y="188" width="140" height="10" rx="5" strokeOpacity={0.6} /><rect x="320" y="188" width="86" height="10" rx="5" fill="#8FD3BE" stroke="none" />
          <rect x="480" y="96" width="60" height="32" rx="16" fill="#1F6F5C" strokeOpacity={0.8} /><circle cx="524" cy="112" r="11" fill="#fff" stroke="none" />
          <rect x="480" y="142" width="22" height="22" rx="4" fill="#fff" stroke="none" /><path d="M485 153 L490 158 L498 148" stroke="#1F6F5C" strokeWidth={2} />
          <text x="320" y="74" fill="#CFE7DE" stroke="none" fontSize="10.5" style={mono}>02 COMPONENTS</text>
        </g>
        <path className="cf-flow" d="M560 150 L630 150" strokeDasharray="4 4" /><path d="M624 145 L630 150 L624 155" />
        <g className="cf-lay cf-lay-3">
          <rect x="650" y="62" width="220" height="200" strokeOpacity={0.9} fill="rgba(255,255,255,.05)" />
          <rect x="666" y="80" width="90" height="12" fill="#fff" stroke="none" opacity={0.85} />
          <g strokeOpacity={0.55}><path d="M666 106 L850 106" /><path d="M666 118 L820 118" /></g>
          <rect x="666" y="136" width="86" height="70" strokeOpacity={0.7} /><rect x="764" y="136" width="86" height="70" strokeOpacity={0.7} />
          <rect x="666" y="220" width="90" height="26" rx="13" fill="#fff" stroke="none" />
          <text x="650" y="50" fill="#CFE7DE" stroke="none" fontSize="10.5" style={mono}>03 PAGES</text>
        </g>
      </g>
    </svg>
  );
}

function AsteraDocs() {
  const bars = [0.92, 0.75, 0.6, 0.48, 0.36, 0.26];
  return (
    <svg viewBox="0 0 630 340" preserveAspectRatio="xMinYMid meet" fill="none" stroke="#fff" strokeWidth={1.3} aria-hidden="true">
      <text x="62" y="78" fill="#CFE7DE" stroke="none" fontSize="9.5" style={mono}>ADMIN</text>
      <text x="58" y="270" fill="#CFE7DE" stroke="none" fontSize="9.5" style={mono}>VIEWER</text>
      <g className="cf-lay cf-lay-2">
        {bars.map((o, i) => (
          <rect key={i} x={130 + i * 20} y={66 + i * 26} width={380 - i * 40} height={18} fill="#fff" fillOpacity={o} stroke="none" />
        ))}
        <rect x="250" y="222" width="140" height="18" strokeOpacity={0.7} />
        <rect x="270" y="248" width="100" height="18" strokeOpacity={0.5} strokeDasharray="3 3" />
        <text x="140" y="79" fill="#1F6F5C" stroke="none" fontSize="9.5" style={mono}>L1</text>
        <text x="160" y="105" fill="#1F6F5C" stroke="none" fontSize="9.5" style={mono}>L2</text>
      </g>
      <path d="M110 66 L110 266 M104 66 L116 66 M104 266 L116 266" strokeOpacity={0.5} />
      <g className="cf-lay cf-lay-3">
        <rect x="540" y="100" width="70" height="120" strokeOpacity={0.8} />
        <g strokeOpacity={0.6}><path d="M550 120 L600 120" /><path d="M550 136 L590 136" /><path d="M550 152 L600 152" /></g>
        <rect x="550" y="190" width="40" height="14" rx="7" fill="#fff" stroke="none" />
        <text x="520" y="240" fill="#CFE7DE" stroke="none" fontSize="9.5" style={mono}>NO-CODE ADMIN</text>
      </g>
      <path className="cf-flow" d="M510 130 L540 130" strokeDasharray="3 3" />
    </svg>
  );
}

export function CaseFigure({ kind }: { kind: FigureKind }) {
  if (kind === "resigna") return <Resigna />;
  if (kind === "factweavers") return <FactWeavers />;
  if (kind === "meld") return <Meld />;
  return <AsteraDocs />;
}
