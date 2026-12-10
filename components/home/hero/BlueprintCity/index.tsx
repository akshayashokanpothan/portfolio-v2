"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  type Cam,
  type Vec2,
  GRID,
  NEUTRAL_CAM,
  clamp01,
  easeInOut,
  easeOutCubic,
  makeProjector,
  offsetPath,
  path,
  pointAt,
  polyLength,
  r1,
  subPath,
  unitMatrix,
} from "./geometry";
import { CSS, FONT_MONO } from "./styles";

/* ------------------------------------------------------------------------------------------------
 * CITY: the whole layout lives in this one array. Rename components, move buildings, re-route roads
 * or change captions here; the rendering code below reads everything from it.
 * Ground positions are tile coordinates on the 9×9 plan: [x, y], with [0, 0] the back corner,
 * x running down-right and y running down-left on screen.
 * ---------------------------------------------------------------------------------------------- */

type LayerNo = 1 | 2 | 3 | 4;
type Height = "S" | "M" | "L" | "XL";
type Anchor =
  | { type: "tile"; at: Vec2 }
  | { type: "building"; name: string }
  | { type: "road"; name: string; t: number }
  | { type: "tower" };

type LayerEntry = {
  kind: "layer";
  layer: LayerNo;
  title: string;
  tag: string;
  href: string;
  caption: string;
  /** Top-left corner of the tag, in SVG units (the plan's centre is 0,0). */
  tagAt: Vec2;
  anchor: Anchor;
};
type BuildingEntry = { kind: "building"; name: string; at: Vec2; size: Vec2; height: Height };
type TowerEntry = { kind: "tower"; at: Vec2; size: Vec2; /** times the tallest building */ scale: number };
type RoadEntry = { kind: "road"; name: string; path: Vec2[]; cars: number };
type TokenEntry = { kind: "token"; at: Vec2; swatch: "ink" | "white" | "type" | "spacing" | "radius" };
type CityEntry = LayerEntry | BuildingEntry | TowerEntry | RoadEntry | TokenEntry;

export const CITY: CityEntry[] = [
  // Layers: tags, links and caption lines.
  {
    kind: "layer",
    layer: 1,
    title: "Tokens",
    tag: "01 TOKENS",
    href: "/#work",
    caption: "Meld design system: the token foundation every screen is built on",
    tagAt: [-392, 112],
    anchor: { type: "tile", at: [2, 8] },
  },
  {
    kind: "layer",
    layer: 2,
    title: "Components",
    tag: "02 COMPONENTS",
    href: "/#work",
    caption: "Meld: the Figma component library, built from those tokens",
    tagAt: [-372, -186],
    anchor: { type: "building", name: "Button" },
  },
  {
    kind: "layer",
    layer: 3,
    title: "Flows",
    tag: "03 FLOWS",
    href: "/work/factweavers",
    caption: "FactWeavers: KPI metrics, onboarding and dashboard filtering, wired into journeys",
    tagAt: [196, 136],
    anchor: { type: "road", name: "Main", t: 0.9 },
  },
  {
    kind: "layer",
    layer: 4,
    title: "Shipped UI",
    tag: "04 SHIPPED UI",
    href: "/work/resigna",
    caption: "Resigna: a live product I designed and built by directing AI coding agents",
    tagAt: [172, -244],
    anchor: { type: "tower" },
  },

  // The tower: shipped UI, with a product screen on its roof.
  { kind: "tower", at: [3.3, 3.3], size: [2.4, 2.4], scale: 1.9 },

  // Buildings: one component each. Height classes S, M, L, XL.
  { kind: "building", name: "Card", at: [0, 1], size: [2, 2], height: "S" },
  { kind: "building", name: "Button", at: [0, 4], size: [1, 1], height: "M" },
  { kind: "building", name: "Input", at: [3, 0], size: [1, 1], height: "S" },
  { kind: "building", name: "Nav", at: [4, 0], size: [2, 1], height: "M" },
  { kind: "building", name: "Table", at: [7, 1], size: [2, 2], height: "L" },
  { kind: "building", name: "Chart", at: [7, 4], size: [1, 1], height: "XL" },
  { kind: "building", name: "Modal", at: [0, 7], size: [2, 2], height: "L" },
  { kind: "building", name: "Tabs", at: [3, 7], size: [1, 1], height: "S" },
  { kind: "building", name: "Toggle", at: [4, 8], size: [1, 1], height: "S" },
  { kind: "building", name: "Select", at: [7, 7], size: [1, 1], height: "M" },
  { kind: "building", name: "Tooltip", at: [8, 8], size: [1, 1], height: "S" },

  // Roads: flows between the buildings. Paths run along tile centres.
  {
    kind: "road",
    name: "Main",
    path: [
      [0, 6.5],
      [9, 6.5],
    ],
    cars: 4,
  },
  {
    kind: "road",
    name: "Cross",
    path: [
      [6.5, 0],
      [6.5, 9],
    ],
    cars: 4,
  },
  {
    kind: "road",
    name: "Side",
    path: [
      [2.5, 0],
      [2.5, 6.5],
    ],
    cars: 2,
  },

  // Token tiles on the ground plan: colour, type, spacing and radius swatches.
  { kind: "token", at: [0, 0], swatch: "ink" },
  { kind: "token", at: [1, 0], swatch: "white" },
  { kind: "token", at: [7, 0], swatch: "type" },
  { kind: "token", at: [8, 0], swatch: "ink" },
  { kind: "token", at: [3, 2], swatch: "ink" },
  { kind: "token", at: [4, 2], swatch: "white" },
  { kind: "token", at: [5, 2], swatch: "ink" },
  { kind: "token", at: [1, 5], swatch: "radius" },
  { kind: "token", at: [8, 5], swatch: "spacing" },
  { kind: "token", at: [5, 7], swatch: "white" },
  { kind: "token", at: [2, 8], swatch: "type" },
  { kind: "token", at: [3, 8], swatch: "radius" },
  { kind: "token", at: [8, 7], swatch: "ink" },
];

/* ---------------------------------------------------------------------------------------------- */

const C = { ink: "#14181C", accent: "#1F6F5C", accentSoft: "#E6EFEC", borderStrong: "#D3D2CA", white: "#FFFFFF" } as const;
const HEIGHT: Record<Height, number> = { S: 30, M: 52, L: 76, XL: 100 };
const INSET = 0.14; // gap between a building and its tile edges
const VIEW = { x: -400, y: -270, w: 740, h: 452 };
// On phones the layer tags are hidden (the legend names the layers), so crop to the city itself.
const VIEW_NARROW = { x: -310, y: -262, w: 620, h: 436 };
const TAG_H = 22;
const TAG_FONT = 12;
const tagWidth = (s: string) => Math.round(s.length * TAG_FONT * 0.62 + 18);

// Timeline of the build-in, in seconds. Story order: tokens, components, flows, shipped.
const T = {
  buildStart: 0.32,
  buildStagger: 0.05,
  buildDur: 0.5,
  road: 0.85,
  roadStagger: 0.08,
  roadDur: 0.45,
  traffic: 1.15,
  tower: 1.0,
  towerDur: 0.48,
  screen: 1.44,
  screenDur: 0.16,
  tour: 1.7,
};
const TAG_DELAY = [0.2, 0.6, 1.0, 1.45]; // each tag appears as its layer is built
const TOUR_MS = 3500;
const PAUSE_MS = 5000;
const DEG = Math.PI / 180;

const LAYERS = CITY.filter((e): e is LayerEntry => e.kind === "layer").sort((a, b) => a.layer - b.layer);
const BUILDINGS = CITY.filter((e): e is BuildingEntry => e.kind === "building");
const TOWER = CITY.find((e): e is TowerEntry => e.kind === "tower") ?? { kind: "tower", at: [3.5, 3.5], size: [2, 2], scale: 1.6 };
const ROADS = CITY.filter((e): e is RoadEntry => e.kind === "road");
const TOKENS = CITY.filter((e): e is TokenEntry => e.kind === "token");
const TOWER_H = Math.round(Math.max(...BUILDINGS.map((b) => HEIGHT[b.height]), 40) * TOWER.scale);
const layerOf = (n: LayerNo) => LAYERS.find((l) => l.layer === n) ?? LAYERS[0];

const TILES: { x: number; y: number; token: TokenEntry | undefined; delay: number }[] = [];
for (let y = 0; y < GRID; y++)
  for (let x = 0; x < GRID; x++) {
    const d = Math.hypot(x + 0.5 - GRID / 2, y + 0.5 - GRID / 2) / (Math.SQRT2 * (GRID / 2));
    TILES.push({ x, y, token: TOKENS.find((t) => t.at[0] === x && t.at[1] === y), delay: r1(d * 0.42 * 100) / 100 });
  }

// Painter's order: back to front by footprint centre. -1 stands for the tower.
const SOLIDS: number[] = [...BUILDINGS.map((_, i) => i), -1].sort((a, b) => depth(a) - depth(b));
function depth(i: number) {
  const e = i < 0 ? TOWER : BUILDINGS[i];
  return e.at[0] + e.size[0] / 2 + e.at[1] + e.size[1] / 2;
}

/* ----------------------------------------- animation state ------------------------------------ */

type Anim = {
  t: number; // build clock, seconds of on-screen time
  cam: Cam;
  lift: number[]; // per building, 0..1
  towerHover: number;
  boost: number[]; // per road traffic boost, 0..1
  offset: number[]; // per road traffic position
};

const initialAnim = (done: boolean): Anim => ({
  t: done ? 99 : 0,
  cam: { ...NEUTRAL_CAM },
  lift: BUILDINGS.map(() => 0),
  towerHover: 0,
  boost: ROADS.map(() => 0),
  offset: ROADS.map((_, i) => i * 0.37),
});

type Attrs = Record<string, Record<string, string | number>>;

function box(P: ReturnType<typeof makeProjector>, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const a = P(x0, y0, z1),
    b = P(x1, y0, z1),
    c = P(x1, y1, z1),
    d = P(x0, y1, z1);
  const a0 = P(x0, y0, z0),
    b0 = P(x1, y0, z0),
    c0 = P(x1, y1, z0),
    d0 = P(x0, y1, z0);
  return {
    top: path([a, b, c, d], true),
    right: path([b0, c0, c, b], true),
    left: path([d0, c0, c, d], true),
    edges: `${path([a, b, c, d], true)}${path([b, b0, c0, d0, d])}${path([c, c0])}`,
    hidden: `${path([a, a0, b0])}${path([a0, d0])}`,
  };
}

function screenCorners(P: ReturnType<typeof makeProjector>, z: number, hover: number) {
  const i = 0.1;
  const x0 = TOWER.at[0] + INSET + i,
    y0 = TOWER.at[1] + INSET + i;
  const x1 = TOWER.at[0] + TOWER.size[0] - INSET - i,
    y1 = TOWER.at[1] + TOWER.size[1] - INSET - i;
  // Lift the screen and tip its back corner up so it faces the viewer. Height stays linear in x+y,
  // so the screen remains a flat plane and the mock UI maps onto it with one affine matrix.
  const lift = 2 + 12 * hover;
  const tilt = 16 * hover;
  const zAt = (x: number, y: number) => z + lift + tilt * (1 - (x - x0 + (y - y0)) / (x1 - x0 + (y1 - y0)));
  return {
    o: P(x0, y0, zAt(x0, y0)),
    u: P(x1, y0, zAt(x1, y0)),
    c: P(x1, y1, zAt(x1, y1)),
    v: P(x0, y1, zAt(x0, y1)),
    base: [P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)] as Vec2[],
    lift,
  };
}

/** Every animated attribute of the drawing for one moment. Used for the first render and each frame. */
function computeFrame(a: Anim, hoverB: number): Attrs {
  const P = makeProjector(a.cam);
  const out: Attrs = {};

  TILES.forEach((tile, i) => {
    const { x, y } = tile;
    out[`tile:${i}`] = { d: path([P(x, y, 0), P(x + 1, y, 0), P(x + 1, y + 1, 0), P(x, y + 1, 0)], true) };
  });
  TOKENS.forEach((tok, i) => {
    const [x, y] = tok.at;
    out[`glyph:${i}`] = { transform: unitMatrix(P(x, y, 0), P(x + 1, y, 0), P(x, y + 1, 0)) };
  });

  const trafficOn = clamp01((a.t - T.traffic) / 0.3);
  ROADS.forEach((road, r) => {
    const prog = easeInOut((a.t - T.road - r * T.roadStagger) / T.roadDur);
    const proj = (pts: Vec2[]) => pts.map(([gx, gy]) => P(gx, gy, 0));
    out[`road:${r}:line`] = { d: path(proj(subPath(road.path, prog))) };
    out[`road:${r}:edge`] = {
      d: path(proj(subPath(offsetPath(road.path, 0.34), prog))) + path(proj(subPath(offsetPath(road.path, -0.34), prog))),
    };
    out[`road:${r}:hit`] = { d: path(proj(road.path)) };
    const len = polyLength(road.path);
    for (let j = 0; j < road.cars; j++) {
      const forward = j % 2 === 0;
      const lane = offsetPath(road.path, forward ? 0.17 : -0.17);
      const base = j / road.cars + (forward ? 0 : 0.5 / road.cars);
      const s = ((((forward ? a.offset[r] : -a.offset[r]) / len + base) % 1) + 1) % 1;
      const [gx, gy] = pointAt(lane, s).p;
      const [cx, cy] = P(gx, gy, 0);
      const edgeFade = Math.min(1, s * 12, (1 - s) * 12);
      out[`dot:${r}:${j}`] = {
        cx: r1(cx),
        cy: r1(cy),
        r: r1(2.4 + 1.1 * a.boost[r]),
        opacity: r1(trafficOn * edgeFade * (0.82 + 0.18 * a.boost[r]) * 100) / 100,
      };
    }
  });

  BUILDINGS.forEach((b, i) => {
    const rise = easeOutCubic((a.t - T.buildStart - i * T.buildStagger) / T.buildDur);
    const z0 = 8 * a.lift[i];
    const g = box(
      P,
      b.at[0] + INSET,
      b.at[1] + INSET,
      b.at[0] + b.size[0] - INSET,
      b.at[1] + b.size[1] - INSET,
      z0,
      z0 + HEIGHT[b.height] * rise,
    );
    out[`b:${i}:top`] = { d: g.top };
    out[`b:${i}:left`] = { d: g.left };
    out[`b:${i}:right`] = { d: g.right };
    out[`b:${i}:edges`] = { d: g.edges };
    out[`b:${i}:hidden`] = { d: g.hidden };
    out[`b:${i}:g`] = { opacity: r1(clamp01(rise * 5) * 100) / 100 };
  });

  const tRise = easeOutCubic((a.t - T.tower) / T.towerDur);
  const tz = TOWER_H * tRise;
  const tg = box(
    P,
    TOWER.at[0] + INSET,
    TOWER.at[1] + INSET,
    TOWER.at[0] + TOWER.size[0] - INSET,
    TOWER.at[1] + TOWER.size[1] - INSET,
    0,
    tz,
  );
  out["tower:top"] = { d: tg.top };
  out["tower:left"] = { d: tg.left };
  out["tower:right"] = { d: tg.right };
  out["tower:edges"] = { d: tg.edges };
  out["tower:hidden"] = { d: tg.hidden };
  out["tower:g"] = { opacity: r1(clamp01(tRise * 5) * 100) / 100 };
  const sc = screenCorners(P, tz, a.towerHover);
  const on = clamp01((a.t - T.screen) / T.screenDur);
  // A short flicker as the screen switches on.
  const flicker = on <= 0 ? 0 : on >= 1 ? 1 : on < 0.35 ? 0.7 : on < 0.55 ? 0.25 : 1;
  out["screen:frame"] = { d: path([sc.o, sc.u, sc.c, sc.v], true), opacity: tRise > 0.92 ? 1 : 0 };
  out["screen:fill"] = { d: path([sc.o, sc.u, sc.c, sc.v], true), opacity: flicker };
  out["screen:ui"] = { transform: unitMatrix(sc.o, sc.u, sc.v), opacity: on >= 1 ? 1 : flicker * 0.6 };
  out["screen:posts"] = { d: sc.lift > 3 ? [sc.o, sc.u, sc.c, sc.v].map((p, k) => path([sc.base[k], p])).join("") : "" };

  // Name tag above the hovered building.
  if (hoverB >= 0) {
    const b = BUILDINGS[hoverB];
    const [ax, ay] = P(b.at[0] + b.size[0] / 2, b.at[1] + b.size[1] / 2, 8 * a.lift[hoverB] + HEIGHT[b.height]);
    out["ntag"] = { transform: `translate(${r1(ax)} ${r1(ay)})` };
  }

  // Leader lines from the four layer tags to what they label.
  LAYERS.forEach((l) => {
    const anchor = anchorPoint(P, l.anchor, a, tz);
    const w = tagWidth(l.tag);
    const leftOfAnchor = l.tagAt[0] + w / 2 < anchor[0];
    const sx = leftOfAnchor ? l.tagAt[0] + w : l.tagAt[0];
    const sy = l.tagAt[1] + TAG_H / 2;
    out[`lead:${l.layer}`] = { d: path([[sx, sy], anchor]) };
    out[`ldot:${l.layer}`] = { cx: r1(anchor[0]), cy: r1(anchor[1]) };
  });

  return out;
}

function anchorPoint(P: ReturnType<typeof makeProjector>, an: Anchor, a: Anim, towerZ: number): Vec2 {
  switch (an.type) {
    case "tile":
      return P(an.at[0] + 0.5, an.at[1] + 0.5, 0);
    case "building": {
      const i = Math.max(
        0,
        BUILDINGS.findIndex((b) => b.name === an.name),
      );
      const b = BUILDINGS[i];
      const rise = easeOutCubic((a.t - T.buildStart - i * T.buildStagger) / T.buildDur);
      return P(b.at[0] + b.size[0] / 2, b.at[1] + b.size[1] / 2, 8 * a.lift[i] + HEIGHT[b.height] * rise);
    }
    case "road": {
      const road = ROADS.find((r) => r.name === an.name) ?? ROADS[0];
      const [gx, gy] = pointAt(road.path, an.t).p;
      return P(gx, gy, 0);
    }
    case "tower": {
      const sc = screenCorners(P, towerZ, a.towerHover);
      return [(sc.u[0] + sc.c[0]) / 2, (sc.u[1] + sc.c[1]) / 2];
    }
  }
}

/* ------------------------------------------- component ---------------------------------------- */

type HitKey = string; // "tile:12" | "b:3" | "road:1" | "tower"

function layerOfKey(key: HitKey | null): LayerNo | null {
  if (!key) return null;
  if (key.startsWith("tile:")) return 1;
  if (key.startsWith("b:")) return 2;
  if (key.startsWith("road:")) return 3;
  if (key === "tower") return 4;
  return null;
}

export default function BlueprintCity(props: { reducedMotion: boolean }) {
  const reduced = props.reducedMotion === true;
  const router = useRouter();

  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const els = useRef(new Map<string, Element>());
  const refCbs = useRef(new Map<string, (el: Element | null) => void>());
  const lastAttrs = useRef(new Map<string, string>());
  const anim = useRef<Anim>(initialAnim(reduced));
  const pointer = useRef({ x: 0, y: 0 });
  const hoverRef = useRef<HitKey | null>(null);
  const pauseUntil = useRef(0);
  const tourClock = useRef(0);
  const visible = useRef(true);
  const pointerType = useRef<string>("mouse");
  const armed = useRef<LayerNo | null>(null);

  const [hover, setHover] = useState<HitKey | null>(null); // mouse hover, or the last tapped element on touch
  const [focusLayer, setFocusLayer] = useState<LayerNo | null>(null);
  const [pinned, setPinned] = useState<LayerNo | null>(null); // touch tap, held while the tour is paused
  const [tour, setTour] = useState<LayerNo | null>(4);
  const tourRef = useRef<LayerNo | null>(4);
  const built = true; // the blueprint/built toggle was removed to give the city more room
  const [phase, setPhase] = useState<"pending" | "play">(reduced ? "play" : "pending");
  const [running, setRunning] = useState(false);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const view = narrow ? VIEW_NARROW : VIEW;

  const active: LayerNo | null = layerOfKey(hover) ?? focusLayer ?? pinned ?? tour;
  const activeRef = useRef(active);
  activeRef.current = active;
  const caption = layerOf(active ?? 1);
  const hoverB = hover?.startsWith("b:") ? Number(hover.slice(2)) : -1;
  const hoverBRef = useRef(hoverB);
  hoverBRef.current = hoverB;
  const hoverTile = hover?.startsWith("tile:") ? TILES[Number(hover.slice(5))] : undefined;

  // First-render geometry: the finished city with reduced motion, otherwise the empty plan.
  const init = useMemo(() => computeFrame(initialAnim(reduced), -1), [reduced]);

  const reg = useCallback((key: string) => {
    let cb = refCbs.current.get(key);
    if (!cb) {
      cb = (el: Element | null) => {
        if (el) els.current.set(key, el);
        else els.current.delete(key);
      };
      refCbs.current.set(key, cb);
    }
    return cb;
  }, []);
  const A = (key: string) => ({ ref: reg(key), ...(init[key] ?? {}) });

  const apply = useCallback(() => {
    const frame = computeFrame(anim.current, hoverBRef.current);
    for (const key in frame) {
      const el = els.current.get(key);
      if (!el) continue;
      const attrs = frame[key];
      for (const name in attrs) {
        const v = String(attrs[name]);
        const id = key + "|" + name;
        if (lastAttrs.current.get(id) !== v || el.getAttribute(name) !== v) {
          el.setAttribute(name, v);
          lastAttrs.current.set(id, v);
        }
      }
    }
  }, []);

  const pause = useCallback(() => {
    pauseUntil.current = performance.now() + PAUSE_MS;
    tourClock.current = 0;
  }, []);

  // Keep the drawing in step when hover changes and no loop is running (reduced motion, off-screen).
  useLayoutEffect(() => {
    hoverRef.current = hover;
    if (reduced || !running) apply();
  }, [hover, reduced, running, apply]);

  // The animation loop. It only runs while the city is on screen and the tab is visible.
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    let last = 0;
    let on = false;

    const step = (dt: number, now: number) => {
      const a = anim.current;
      a.t += dt;
      const time = a.t;
      const p = pointer.current;
      const target: Cam = {
        yaw: (Math.sin(time * 0.42) * 2.6 + p.x * 7) * DEG,
        pitch: Math.sin(time * 0.31 + 1) * 0.012 + p.y * 0.05,
        px: p.x + Math.sin(time * 0.42) * 0.12,
        py: p.y,
      };
      const k = 1 - Math.exp(-dt * 3.2);
      a.cam = {
        yaw: a.cam.yaw + (target.yaw - a.cam.yaw) * k,
        pitch: a.cam.pitch + (target.pitch - a.cam.pitch) * k,
        px: a.cam.px + (target.px - a.cam.px) * k,
        py: a.cam.py + (target.py - a.cam.py) * k,
      };
      const h = hoverRef.current;
      const kh = 1 - Math.exp(-dt * 12);
      a.lift = a.lift.map((v, i) => v + ((h === `b:${i}` ? 1 : 0) - v) * kh);
      a.towerHover += ((h === "tower" ? 1 : 0) - a.towerHover) * kh;
      a.boost = a.boost.map((v, i) => v + ((h === `road:${i}` ? 1 : 0) - v) * (1 - Math.exp(-dt * 6)));
      if (time > T.traffic) a.offset = a.offset.map((v, i) => v + dt * 0.9 * (1 + 2.2 * a.boost[i]));

      // Auto-tour: one layer every 3.5s, paused for 5s after any interaction.
      if (time >= T.tour) {
        if (h) pauseUntil.current = now + PAUSE_MS;
        if (now >= pauseUntil.current) {
          if (armed.current !== null) {
            armed.current = null;
            setPinned(null);
            setHover((cur) => (pointerType.current === "touch" ? null : cur));
          }
          tourClock.current += dt * 1000;
          const cur = tourRef.current;
          if (cur === null || tourClock.current >= TOUR_MS) {
            tourClock.current = 0;
            const next = cur === null ? 4 : (((cur % 4) + 1) as LayerNo); // open on the shipped tower, then 01→04
            tourRef.current = next;
            setTour(next);
          }
        }
      }
      apply();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      step(dt, now);
      raf = requestAnimationFrame(tick);
    };
    const update = () => {
      const should = visible.current && document.visibilityState === "visible";
      if (should && !on) {
        on = true;
        setPhase("play");
        setRunning(true);
        last = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!should && on) {
        on = false;
        setRunning(false);
        cancelAnimationFrame(raf);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible.current = entries.some((e) => e.isIntersecting);
        update();
      },
      { threshold: 0.05 },
    );
    if (rootRef.current) io.observe(rootRef.current);
    document.addEventListener("visibilitychange", update);
    update();
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
      cancelAnimationFrame(raf);
    };
  }, [reduced, apply]);

  /* ---------------------------------------- pointer handling ---------------------------------- */

  const hitOf = (target: EventTarget | null): { key: HitKey; layer: LayerNo } | null => {
    const el = target instanceof Element ? target.closest("[data-hit]") : null;
    if (!el) return null;
    const key = el.getAttribute("data-hit");
    const layer = layerOfKey(key);
    return key && layer ? { key, layer } : null;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return; // never fight the page scroll on touch
    pointerType.current = e.pointerType;
    const r = stageRef.current?.getBoundingClientRect();
    if (r && !reduced)
      pointer.current = { x: clamp01((e.clientX - r.left) / r.width) - 0.5, y: clamp01((e.clientY - r.top) / r.height) - 0.5 };
    const hit = hitOf(e.target);
    const key = hit?.key ?? null;
    if (key !== hoverRef.current) {
      hoverRef.current = key;
      setHover(key);
      pause();
    }
  };
  const onPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    pointer.current = { x: 0, y: 0 };
    if (hoverRef.current) pause();
    hoverRef.current = null;
    setHover(null);
  };
  const onPointerDown = (e: React.PointerEvent) => {
    pointerType.current = e.pointerType;
  };
  const onClick = (e: React.MouseEvent) => {
    const hit = hitOf(e.target);
    if (!hit) return;
    const href = layerOf(hit.layer).href;
    if (pointerType.current === "touch") {
      // First tap highlights the layer and shows its caption; a second tap opens it.
      if (armed.current === hit.layer) {
        router.push(href);
        return;
      }
      armed.current = hit.layer;
      setPinned(hit.layer);
      hoverRef.current = hit.key;
      setHover(hit.key);
      pause();
      return;
    }
    router.push(href);
  };

  /* --------------------------------------------- render --------------------------------------- */

  const dimClass = (layer: LayerNo) => `bc-layer${active !== null && active !== layer ? " bc-dim" : ""}`;
  const fillK = built ? 1 : 0;

  const tileFill = (i: number) => {
    const tile = TILES[i];
    if (hoverTile) {
      const ring = Math.max(Math.abs(tile.x - hoverTile.x), Math.abs(tile.y - hoverTile.y));
      if (ring <= 2) return { fill: C.white, fillOpacity: [0.55, 0.3, 0.14][ring], strokeOpacity: [1, 0.75, 0.45][ring], delay: ring * 70 };
    }
    const sw = tile.token?.swatch;
    if (!sw) return { fill: C.white, fillOpacity: 0, strokeOpacity: 0.24, delay: 0 };
    const dark = sw === "ink" || sw === "type" || sw === "radius";
    return { fill: dark ? C.ink : C.white, fillOpacity: (dark ? 0.35 : 0.3) * fillK, strokeOpacity: 0.36, delay: 0 };
  };

  const solid = (i: number) => {
    const isTower = i < 0;
    const key = isTower ? "tower" : `b:${i}`;
    const hot = hover === key;
    const layer: LayerNo = isTower ? 4 : 2;
    return (
      <g key={key} className={dimClass(layer)}>
        <g {...A(`${key}:g`)}>
          <path {...A(`${key}:hidden`)} fill="none" stroke={C.white} strokeWidth={1} strokeOpacity={0.3} strokeDasharray="3 4" />
          <g data-hit={key} className="bc-hit">
            <path {...A(`${key}:left`)} className="bc-face" fill={C.white} fillOpacity={0.16 * fillK} />
            <path {...A(`${key}:right`)} className="bc-face" fill={C.white} fillOpacity={0.08 * fillK} />
            <path {...A(`${key}:top`)} className="bc-face" fill={C.white} fillOpacity={(isTower ? 0.2 : 0.24) * fillK} />
          </g>
          <path
            {...A(`${key}:edges`)}
            className="bc-edge"
            fill="none"
            stroke={C.white}
            strokeWidth={1.5}
            strokeOpacity={hot ? 1 : 0.85}
            strokeLinejoin="round"
            pointerEvents="none"
          />
          {isTower && (
            <g data-hit="tower" className="bc-hit">
              <path {...A("screen:posts")} fill="none" stroke={C.white} strokeWidth={1} strokeOpacity={0.7} />
              <path {...A("screen:fill")} fill={C.white} fillOpacity={fillK} className="bc-face" />
              <path {...A("screen:frame")} fill="none" stroke={C.white} strokeWidth={1.5} strokeLinejoin="round" />
              <g {...A("screen:ui")}>
                <g className="bc-face" style={{ opacity: fillK }}>
                  <ScreenMock />
                </g>
              </g>
            </g>
          )}
        </g>
      </g>
    );
  };

  const description =
    "An isometric city drawn in blueprint lines, showing how a product is built in four layers. " +
    LAYERS.map((l) => `${l.tag.slice(0, 2)} ${l.title}: ${l.caption}.`).join(" ");

  return (
    <div ref={rootRef} className={`bc-root ${reduced ? "bc-reduced" : `bc-${phase}`}${!running && !reduced ? " bc-paused" : ""}`}>
      <style>{CSS}</style>
      <p className="bc-sr">{description}</p>

      <div ref={stageRef} className="bc-stage">
        <svg
          className="bc-svg"
          viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          focusable="false"
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          onPointerDown={onPointerDown}
          onClick={onClick}
        >
          {/* 01 Tokens: the ground plan */}
          <g className={dimClass(1)}>
            {TILES.map((tile, i) => {
              const f = tileFill(i);
              return (
                <g key={i} className="bc-tile-in" style={{ animationDelay: `${tile.delay}s` }}>
                  <path
                    {...A(`tile:${i}`)}
                    data-hit={`tile:${i}`}
                    className="bc-tile bc-hit"
                    fill={f.fill}
                    fillOpacity={f.fillOpacity}
                    stroke={C.white}
                    strokeOpacity={f.strokeOpacity}
                    strokeWidth={1}
                    style={{ transitionDelay: `${f.delay}ms` }}
                  />
                </g>
              );
            })}
            {TOKENS.map((tok, i) => {
              const tileIndex = tok.at[1] * GRID + tok.at[0];
              return (
                <g key={i} className="bc-tile-in" style={{ animationDelay: `${TILES[tileIndex]?.delay ?? 0}s` }} pointerEvents="none">
                  <g {...A(`glyph:${i}`)}>
                    <Glyph swatch={tok.swatch} />
                  </g>
                </g>
              );
            })}
          </g>

          {/* 03 Flows: roads with traffic */}
          <g className={dimClass(3)}>
            {ROADS.map((road, r) => {
              const hot = hover === `road:${r}`;
              return (
                <g key={road.name}>
                  <path
                    {...A(`road:${r}:edge`)}
                    fill="none"
                    stroke={C.white}
                    strokeWidth={1}
                    strokeOpacity={hot ? 0.6 : 0.34}
                    className="bc-edge"
                  />
                  <path
                    {...A(`road:${r}:line`)}
                    fill="none"
                    stroke={C.white}
                    strokeWidth={1.5}
                    strokeDasharray="6 5"
                    strokeOpacity={hot ? 1 : 0.9}
                  />
                  {Array.from({ length: road.cars }, (_, j) => (
                    <circle key={j} {...A(`dot:${r}:${j}`)} fill={C.white} />
                  ))}
                  <path
                    {...A(`road:${r}:hit`)}
                    data-hit={`road:${r}`}
                    className="bc-hit"
                    fill="none"
                    stroke={C.white}
                    strokeOpacity={0}
                    strokeWidth={16}
                    pointerEvents="stroke"
                  />
                </g>
              );
            })}
          </g>

          {/* 02 Components and 04 Shipped UI, painted back to front */}
          {SOLIDS.map(solid)}

          {hoverB >= 0 && (
            <g {...A("ntag")} pointerEvents="none">
              <NameTag name={BUILDINGS[hoverB].name} />
            </g>
          )}

          {/* Layer tags with leader lines */}
          {LAYERS.map((l) => {
            const on = active === l.layer;
            const w = tagWidth(l.tag);
            return (
              <g key={l.layer} className="bc-tile-in bc-ltag" style={{ animationDelay: `${TAG_DELAY[l.layer - 1]}s` }} pointerEvents="none">
                <g className="bc-tag" opacity={active === null || on ? 1 : 0.85}>
                  <path {...A(`lead:${l.layer}`)} fill="none" stroke={C.white} strokeWidth={1} strokeOpacity={on ? 1 : 0.6} />
                  <circle {...A(`ldot:${l.layer}`)} r={2.5} fill={C.white} />
                  <rect
                    className="bc-tag-ring"
                    x={l.tagAt[0] - 3}
                    y={l.tagAt[1] - 3}
                    width={w + 6}
                    height={TAG_H + 6}
                    rx={6}
                    fill="none"
                    stroke={C.white}
                    strokeWidth={1}
                    opacity={on ? 1 : 0}
                  />
                  <rect x={l.tagAt[0]} y={l.tagAt[1]} width={w} height={TAG_H} rx={4} fill={C.white} />
                  <text
                    x={l.tagAt[0] + 9}
                    y={l.tagAt[1] + TAG_H / 2 + 4.2}
                    fill={C.accent}
                    fontFamily={FONT_MONO}
                    fontSize={TAG_FONT}
                    fontWeight={on ? 600 : 500}
                    letterSpacing="0.04em"
                  >
                    {l.tag}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="bc-caption">
        <div key={caption.layer} className="bc-cap-body">
          <div className="bc-eyebrow">
            Layer {caption.tag.slice(0, 2)} · {caption.title}
          </div>
          <div className="bc-cap-title">{caption.title}</div>
          <div className="bc-cap-row">
            <p className="bc-cap-text">{caption.caption}</p>
            <Link href={caption.href} className="bc-cap-link" tabIndex={-1} aria-hidden="true">
              View work →
            </Link>
          </div>
        </div>
      </div>

      <div className="bc-foot">
        <nav aria-label="Layers of the blueprint city">
          <ul className="bc-legend">
            {LAYERS.map((l, i) => (
              <li key={l.layer} style={{ display: "contents" }}>
                {i > 0 && (
                  <span className="bc-sep" aria-hidden="true">
                    ·
                  </span>
                )}
                <Link
                  href={l.href}
                  data-on={active === l.layer}
                  aria-label={`${l.tag.slice(0, 2)} ${l.title}: ${l.caption}`}
                  onFocus={() => {
                    setFocusLayer(l.layer);
                    pause();
                  }}
                  onBlur={() => {
                    setFocusLayer(null);
                    pause();
                  }}
                  onMouseEnter={() => {
                    setFocusLayer(l.layer);
                    pause();
                  }}
                  onMouseLeave={() => {
                    setFocusLayer(null);
                    pause();
                  }}
                >
                  {l.tag.slice(0, 2)} {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

/* ------------------------------------------ small parts --------------------------------------- */

/** The generic product screen on the tower roof, drawn in a 0..1 square. Grey bars only, no text. */
function ScreenMock() {
  const bars = [0.42, 0.62, 0.5, 0.78, 0.66, 0.9];
  return (
    <g>
      <rect x={0.05} y={0.05} width={0.18} height={0.9} rx={0.02} fill={C.accent} />
      {[0.14, 0.24, 0.32, 0.4].map((y) => (
        <rect key={y} x={0.08} y={y} width={0.12} height={0.035} rx={0.012} fill={C.accentSoft} opacity={0.85} />
      ))}
      <rect x={0.28} y={0.05} width={0.67} height={0.08} rx={0.02} fill={C.accentSoft} />
      <rect x={0.31} y={0.075} width={0.22} height={0.03} rx={0.01} fill={C.borderStrong} />
      {[0.28, 0.51, 0.74].map((x) => (
        <g key={x}>
          <rect x={x} y={0.18} width={0.21} height={0.17} rx={0.02} fill={C.accentSoft} />
          <rect x={x + 0.03} y={0.22} width={0.1} height={0.03} rx={0.01} fill={C.borderStrong} />
          <rect x={x + 0.03} y={0.28} width={0.14} height={0.03} rx={0.01} fill={C.accent} opacity={0.75} />
        </g>
      ))}
      <rect x={0.28} y={0.4} width={0.67} height={0.42} rx={0.02} fill={C.accentSoft} />
      {bars.map((h, i) => (
        <rect key={i} x={0.33 + i * 0.1} y={0.78 - h * 0.32} width={0.06} height={h * 0.32} fill={C.accent} />
      ))}
      <rect x={0.75} y={0.86} width={0.2} height={0.08} rx={0.025} fill={C.accent} />
      <rect x={0.28} y={0.875} width={0.3} height={0.03} rx={0.01} fill={C.borderStrong} />
    </g>
  );
}

/** Marks drawn on a token tile, in the tile's own 0..1 square. */
function Glyph({ swatch }: { swatch: TokenEntry["swatch"] }) {
  if (swatch === "type")
    return (
      <g fill={C.white} opacity={0.75}>
        <rect x={0.2} y={0.22} width={0.6} height={0.1} />
        <rect x={0.2} y={0.45} width={0.45} height={0.07} />
        <rect x={0.2} y={0.64} width={0.52} height={0.07} />
      </g>
    );
  if (swatch === "radius")
    return (
      <path d="M0.22 0.8 L0.22 0.5 A0.3 0.3 0 0 1 0.52 0.2 L0.8 0.2" fill="none" stroke={C.white} strokeWidth={1.5} strokeOpacity={0.85} />
    );
  if (swatch === "spacing")
    return (
      // A spacing scale: three steps of increasing size.
      <g fill={C.ink} fillOpacity={0.6}>
        <rect x={0.16} y={0.62} width={0.14} height={0.14} />
        <rect x={0.38} y={0.52} width={0.2} height={0.24} />
        <rect x={0.64} y={0.4} width={0.2} height={0.36} />
      </g>
    );
  return null;
}

function NameTag({ name }: { name: string }) {
  const w = tagWidth(name);
  return (
    <g>
      <line x1={0} y1={-6} x2={0} y2={-16} stroke={C.white} strokeWidth={1} />
      <rect x={-w / 2} y={-16 - TAG_H} width={w} height={TAG_H} rx={4} fill={C.white} />
      <text
        x={0}
        y={-16 - TAG_H / 2 + 4.2}
        textAnchor="middle"
        fill={C.accent}
        fontFamily={FONT_MONO}
        fontSize={TAG_FONT}
        fontWeight={600}
        letterSpacing="0.03em"
      >
        {name}
      </text>
    </g>
  );
}
