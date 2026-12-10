"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";

// The 3D stack is loaded only in the browser, and only when it can run (see `canUse3D`).
const Stack3D = dynamic(() => import("./Stack3D"), { ssr: false });
const AssembleHero = dynamic(() => import("./HeroVariants").then((m) => m.AssembleHero), { ssr: false });
const XrayHero = dynamic(() => import("./HeroVariants").then((m) => m.XrayHero), { ssr: false });
const TunerHero = dynamic(() => import("./HeroVariants").then((m) => m.TunerHero), { ssr: false });
const BlueprintCity = dynamic(() => import("./hero/BlueprintCity"), { ssr: false });

// Hero illustrations under review. The switcher shows on previews only, never in production.
const VARIANTS = [
  { key: "city", label: "Blueprint city" },
  { key: "stack", label: "3D stack" },
  { key: "assemble", label: "Assemble" },
  { key: "xray", label: "X-ray" },
  { key: "tuner", label: "Token tuner" },
] as const;
type Variant = (typeof VARIANTS)[number]["key"];
const SHOW_SWITCHER = process.env.NEXT_PUBLIC_VERCEL_ENV !== "production";

function canUse3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { COLORS, fontBody, fontDisplay, fontMono } from "@/lib/tokens";
import { PROFILE } from "@/lib/data/content";

// Layers from top (what people see) to bottom (what it is built on).
const LAYERS = ["Shipped UI", "Flows", "Components", "Tokens"] as const;

/**
 * Blueprint hero: an exploded isometric stack of the layers a product is built from.
 * The layers separate on load, spread further as you scroll, and drift with the cursor.
 * All motion is decorative and switches off under prefers-reduced-motion.
 */
export function BlueprintHero() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [spread, setSpread] = useState(0); // 0 = stacked, 1 = exploded
  const [scrollExtra, setScrollExtra] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [reduced, setReduced] = useState(false);
  const [use3D, setUse3D] = useState(false);
  const [variant, setVariant] = useState<Variant>("city");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    setUse3D(canUse3D());
    const q = new URLSearchParams(window.location.search).get("hero");
    if (VARIANTS.some((v) => v.key === q)) setVariant(q as Variant);
    const t = window.setTimeout(() => setSpread(1), mq.matches ? 0 : 250);

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 500);
        setScrollExtra(y / 500);
      });
    };
    if (!mq.matches) window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(t);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    setPointer({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  const gap = 70 + 50 * spread + 28 * scrollExtra; // vertical distance between layers

  return (
    <section style={{ padding: "8px 0 0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div className="bp-hero" ref={wrapRef} onMouseMove={onMove} onMouseLeave={() => setPointer({ x: 0, y: 0 })}>
          <div className="bp-hero-copy">
            <div style={{ fontFamily: fontMono, fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.78)", display: "flex", gap: 14, flexWrap: "wrap" }}>
              <span>Sheet 01 · {PROFILE.title} · B2B SaaS and enterprise AI</span>
            </div>
            <h1 style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: "clamp(42px, 6.2vw, 80px)", lineHeight: 1, letterSpacing: "-0.045em", color: COLORS.white, margin: "26px 0 24px" }}>
              I draw the structure before the surface.
            </h1>
            <p style={{ fontFamily: fontBody, fontSize: 18, lineHeight: 1.6, color: "rgba(255,255,255,0.86)", margin: 0, maxWidth: 540 }}>
              I&apos;m {PROFILE.name}, a product designer with 5+ years shaping AI-powered analytics, data tooling and enterprise SaaS. I design the system first, then the flows, then the screens people use, and I take my own products live by directing AI coding agents.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 34, flexWrap: "wrap" }}>
              <Link href="#work" className="bp-btn bp-btn-solid">
                See the work <ArrowRight size={15} strokeWidth={2} />
              </Link>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="bp-btn bp-btn-line">
                Resume <ArrowUpRight size={15} strokeWidth={2} />
              </a>
            </div>
          </div>

          {SHOW_SWITCHER && (
            <div className="bp-variant-switch" role="group" aria-label="Hero versions (preview only)">
              {VARIANTS.map((v) => (
                <button
                  key={v.key}
                  aria-pressed={variant === v.key}
                  onClick={() => {
                    setVariant(v.key);
                    const u = new URL(window.location.href);
                    u.searchParams.set("hero", v.key);
                    window.history.replaceState(null, "", u);
                  }}
                >
                  {v.label}
                </button>
              ))}
            </div>
          )}
          {variant === "city" ? (
            <div className="bp-hero-art"><BlueprintCity reducedMotion={reduced} /></div>
          ) : variant === "assemble" && !reduced ? (
            <div className="bp-hero-art"><AssembleHero /></div>
          ) : variant === "xray" && !reduced ? (
            <div className="bp-hero-art"><XrayHero /></div>
          ) : variant === "tuner" ? (
            <div className="bp-hero-art"><TunerHero /></div>
          ) : use3D ? (
            <div className="bp-hero-art">
              <Stack3D spread={Math.min(1, spread) + scrollExtra * 0.6} />
            </div>
          ) : (
          <div className="bp-hero-art" aria-hidden="true">
            <svg viewBox="0 0 760 760" width="100%" style={{ display: "block", overflow: "visible", transform: `translate(${pointer.x * -14}px, ${pointer.y * -10}px)`, transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)" }}>
              {/* data line running through the stack */}
              <line x1="320" y1={70} x2="320" y2={70 + gap * 3 + 120} stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" className="bp-flow" style={{ transition: "all 0.9s cubic-bezier(0.16,1,0.3,1)" }} />
              {[...LAYERS].reverse().map((label, ri) => {
                const i = LAYERS.length - 1 - ri; // 0 = top
                const y = 40 + i * gap;
                const x = pointer.x * (LAYERS.length - i) * 7;
                return (
                  <g key={label} style={{ transform: `translate(${x}px, ${y}px)`, transition: "transform 0.9s cubic-bezier(0.16,1,0.3,1)" }}>
                    <Layer index={i} />
                    <line x1="560" y1="120" x2="606" y2="120" stroke="#fff" strokeWidth="1" />
                    <text x="614" y="124" fill="#fff" fontFamily={fontMono} fontSize="12" letterSpacing="0.06em">
                      {String(LAYERS.length - i).padStart(2, "0")} {label.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}

const PLANE = "M320 0 L560 120 L320 240 L80 120 Z";

function Layer({ index }: { index: number }) {
  if (index === 0) {
    // Shipped UI: the solid surface on top
    return (
      <g>
        <path d={PLANE} fill="#fff" stroke="#fff" strokeWidth="1.5" />
        <path d="M200 110 L320 170 L440 110 L320 50 Z" fill={COLORS.accent} fillOpacity="0.9" />
        <path d="M300 64 L380 104" stroke={COLORS.accentSoft} strokeWidth="7" strokeLinecap="round" />
        <path d="M262 92 L300 111" stroke={COLORS.accentSoft} strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        <circle cx="430" cy="160" r="6" fill={COLORS.accent} className="bp-pulse" />
      </g>
    );
  }
  if (index === 1) {
    // Flows: connected screens
    return (
      <g fill="none" stroke="#fff" strokeWidth="1.5">
        <path d={PLANE} fill="rgba(255,255,255,0.1)" />
        <path d="M170 110 L250 150 L290 130 L210 90 Z" />
        <path d="M300 70 L380 110 L420 90 L340 50 Z" />
        <path d="M330 170 L410 210 L450 190 L370 150 Z" />
        <path d="M270 140 Q320 120 360 100" strokeDasharray="4 5" className="bp-flow" />
        <path d="M400 110 Q420 140 400 170" strokeDasharray="4 5" className="bp-flow" />
      </g>
    );
  }
  if (index === 2) {
    // Components: repeated parts
    return (
      <g fill="none" stroke="#fff" strokeWidth="1.5">
        <path d={PLANE} fill="rgba(255,255,255,0.07)" strokeDasharray="6 6" />
        <path d="M190 120 L240 145 L270 130 L220 105 Z" />
        <path d="M250 90 L300 115 L330 100 L280 75 Z" />
        <path d="M290 150 L340 175 L370 160 L320 135 Z" />
        <path d="M350 120 L400 145 L430 130 L380 105 Z" />
      </g>
    );
  }
  // Tokens: the base values
  return (
    <g fill="none" stroke="#fff" strokeWidth="1.5">
      <path d={PLANE} fill="rgba(255,255,255,0.05)" />
      {[0, 1, 2, 3, 4].map((n) => (
        <circle key={n} cx={220 + n * 50} cy={95 + n * 12} r="8" opacity={0.5 + n * 0.1} />
      ))}
      <path d="M200 150 L280 190" opacity="0.6" />
      <path d="M230 135 L310 175" opacity="0.6" />
    </g>
  );
}
