"use client";

import React, { useEffect, useRef, useState } from "react";
import { DECISIONS } from "@/lib/data/content";

// decision.log: lines appear one by one the first time the block scrolls into view.
// With reduced motion, everything shows at once.

type Line = { k: string; v: string; cls: string };

function isBracket(s: string) {
  return s.includes("[");
}

export function DecisionTerminal() {
  const lines: (Line | null)[] = [];
  DECISIONS.forEach((d, i) => {
    if (i > 0) lines.push(null);
    lines.push({ k: `[${d.project}]`, v: d.context, cls: "p" });
    lines.push({ k: "decided", v: d.decided, cls: isBracket(d.decided) ? "y" : "" });
    lines.push({ k: "rejected", v: d.rejected, cls: "x" });
    lines.push({ k: "outcome", v: d.outcome, cls: isBracket(d.outcome) ? "y" : "o" });
  });

  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  const total = lines.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(total);
      return;
    }
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = setInterval(() => {
          setShown((n) => {
            if (n + 1 >= total && timer) clearInterval(timer);
            return Math.min(n + 1, total);
          });
        }, 70);
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [total]);

  return (
    <div className="cf-term" ref={ref}>
      <div className="cf-term-bar">
        <span><i /><i /><i /></span>
        <span>decision.log</span>
        <span>tail -f</span>
      </div>
      <div className="cf-term-body">
        {lines.map((l, i) =>
          l === null ? (
            <span key={i} className="cf-term-gap" style={{ visibility: i < shown ? "visible" : "hidden" }} />
          ) : (
            <React.Fragment key={i}>
              <span className={l.cls === "p" ? "p" : "k"} style={{ visibility: i < shown ? "visible" : "hidden" }}>{l.k}</span>
              <span className={l.cls === "p" ? "" : l.cls} style={{ visibility: i < shown ? "visible" : "hidden" }}>{l.v}</span>
            </React.Fragment>
          )
        )}
        <span className="o">$ next entry <span className="cf-caret" /></span>
        <span />
      </div>
    </div>
  );
}
