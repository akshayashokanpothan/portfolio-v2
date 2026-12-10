// Isometric projection and small path helpers for Blueprint city.
// Ground coordinates are in tile units (0..GRID); z is height in SVG units.

export type Vec2 = readonly [number, number];
export type Cam = { yaw: number; pitch: number; px: number; py: number };
export type Projector = (gx: number, gy: number, z: number) => Vec2;

export const GRID = 9;
export const UNIT = 38; // length of one tile edge before projection
const COS30 = Math.cos(Math.PI / 6);
const SIN30 = 0.5;

export const NEUTRAL_CAM: Cam = { yaw: 0, pitch: 0, px: 0, py: 0 };

/**
 * Isometric (30°) projection with a small camera: yaw spins the plan around the centre,
 * pitch flattens or steepens it, and px/py shear tall things toward the cursor for depth.
 */
export function makeProjector(cam: Cam): Projector {
  const cs = Math.cos(cam.yaw);
  const sn = Math.sin(cam.yaw);
  const c = GRID / 2;
  const kx = UNIT * COS30;
  const ky = UNIT * (SIN30 + cam.pitch);
  const kz = 1 - cam.pitch;
  return (gx, gy, z) => {
    const x = gx - c;
    const y = gy - c;
    const rx = x * cs - y * sn;
    const ry = x * sn + y * cs;
    return [(rx - ry) * kx + cam.px * z * 0.09, (rx + ry) * ky - z * kz + cam.py * z * 0.03];
  };
}

export const r1 = (n: number) => Math.round(n * 10) / 10;
export const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);
export const easeOutCubic = (n: number) => 1 - Math.pow(1 - clamp01(n), 3);
export const easeInOut = (n: number) => {
  const x = clamp01(n);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
};

export function path(pts: readonly Vec2[], close = false): string {
  if (pts.length === 0) return "";
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) d += `L${r1(pts[i][0])} ${r1(pts[i][1])}`;
  return close ? d + "Z" : d;
}

/** SVG matrix that maps the unit square onto the parallelogram o, o+u, o+v. */
export function unitMatrix(o: Vec2, u: Vec2, v: Vec2): string {
  return `matrix(${r1(u[0] - o[0])} ${r1(u[1] - o[1])} ${r1(v[0] - o[0])} ${r1(v[1] - o[1])} ${r1(o[0])} ${r1(o[1])})`;
}

export function polyLength(pts: readonly Vec2[]): number {
  let l = 0;
  for (let i = 1; i < pts.length; i++) l += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return l;
}

/** Point at fraction s (0..1) along a polyline, plus the unit direction of that segment. */
export function pointAt(pts: readonly Vec2[], s: number): { p: Vec2; dir: Vec2 } {
  const total = polyLength(pts);
  let want = clamp01(s) * total;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (want <= seg || i === pts.length - 1) {
      const k = seg === 0 ? 0 : Math.min(1, want / seg);
      const dir: Vec2 = seg === 0 ? [1, 0] : [(b[0] - a[0]) / seg, (b[1] - a[1]) / seg];
      return { p: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], dir };
    }
    want -= seg;
  }
  return { p: pts[0], dir: [1, 0] };
}

/** The first fraction s (0..1) of a polyline. */
export function subPath(pts: readonly Vec2[], s: number): Vec2[] {
  if (s >= 1) return [...pts];
  if (s <= 0) return [];
  const total = polyLength(pts);
  let want = s * total;
  const out: Vec2[] = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (want <= seg) {
      const k = seg === 0 ? 0 : want / seg;
      out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
      return out;
    }
    out.push(b);
    want -= seg;
  }
  return out;
}

/** Offset a polyline sideways by d tile units (for road edges and traffic lanes). */
export function offsetPath(pts: readonly Vec2[], d: number): Vec2[] {
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [p[0] - ((b[1] - a[1]) / len) * d, p[1] + ((b[0] - a[0]) / len) * d] as Vec2;
  });
}
