"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { COLORS, fontBody, fontDisplay, fontMono } from "@/lib/tokens";
import { PROFILE } from "@/lib/data/content";

import dynamic from "next/dynamic";

// The city is drawn in the browser only; a same-sized placeholder keeps the layout steady while it loads.
const BlueprintCity = dynamic(() => import("./hero/BlueprintCity"), {
  ssr: false,
  loading: () => <div style={{ minHeight: 440 }} />,
});

/**
 * Blueprint hero: the headline on the left and, on the right, Blueprint city: an isometric city where
 * tokens are the ground, components are buildings, flows are roads and the tower carries the shipped UI.
 */
export function BlueprintHero() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <section style={{ padding: "8px 0 0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div className="bp-hero">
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

          <div className="bp-hero-art">
            <BlueprintCity reducedMotion={reduced} />
          </div>
        </div>
      </div>
    </section>
  );
}
