/** Shapes as signed distances (mm, negative inside): the anatomy is modelled from these, in code. */
import { fbm3, noise3 } from "./noise.ts";
import { clamp, Curve, norm, type V3 } from "./vec.ts";

// Math.hypot guards against overflow at many times the cost
const hyp = (a: number, b: number, c = 0): number => Math.sqrt(a * a + b * b + c * c);

export type Sdf = (x: number, y: number, z: number) => number;

export const sphere = (c: V3, r: number): Sdf => (x, y, z) => hyp(x - c[0], y - c[1], z - c[2]) - r;
export const ellipsoid = (c: V3, r: V3): Sdf => (x, y, z) => {
  const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2];
  const k0 = hyp(a, b, d), k1 = hyp(a / r[0], b / r[1], d / r[2]);
  return k1 < 1e-9 ? -Math.min(r[0], r[1], r[2]) : (k0 * (k0 - 1)) / k1;
};
export const capsule = (a: V3, b: V3, ra: number, rb = ra): Sdf => {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], l2 = bx * bx + by * by + bz * bz || 1;
  return (x, y, z) => {
    const px = x - a[0], py = y - a[1], pz = z - a[2];
    const h = clamp((px * bx + py * by + pz * bz) / l2, 0, 1);
    return hyp(px - bx * h, py - by * h, pz - bz * h) - (ra + (rb - ra) * h);
  };
};
export const box = (c: V3, half: V3, round = 0): Sdf => (x, y, z) => {
  const qx = Math.abs(x - c[0]) - half[0] + round, qy = Math.abs(y - c[1]) - half[1] + round, qz = Math.abs(z - c[2]) - half[2] + round;
  return hyp(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - round;
};
/** A capped cylinder from `a` to `b`. */
export const cylinder = (a: V3, b: V3, r: number, round = 0): Sdf => {
  const ax = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), l = hyp(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  return (x, y, z) => {
    const px = x - a[0], py = y - a[1], pz = z - a[2], t = px * ax[0] + py * ax[1] + pz * ax[2];
    const rad = Math.sqrt(Math.max(0, px * px + py * py + pz * pz - t * t));
    const dx = rad - r + round, dy = Math.abs(t - l / 2) - l / 2 + round;
    return Math.min(Math.max(dx, dy), 0) + hyp(Math.max(dx, 0), Math.max(dy, 0)) - round;
  };
};
/** The half-space behind a plane: everything `n` does not point into. */
export const below = (p: V3, n0: V3): Sdf => {
  const n = norm(n0), k = n[0] * p[0] + n[1] * p[1] + n[2] * p[2];
  return (x, y, z) => n[0] * x + n[1] * y + n[2] * z - k;
};
export const torus = (c: V3, axis: V3, R: number, r: number): Sdf => {
  const n = norm(axis);
  return (x, y, z) => {
    const px = x - c[0], py = y - c[1], pz = z - c[2], h = px * n[0] + py * n[1] + pz * n[2];
    return hyp(Math.sqrt(Math.max(0, px * px + py * py + pz * pz - h * h)) - R, h) - r;
  };
};
/** A tube along a curve; `r` may change along it. */
export const tube = (pts: V3[], r: number | ((u: number) => number)): Sdf => {
  const c = new Curve(pts, 8), f = typeof r === "number" ? () => r : r;
  const lo: V3 = [Infinity, Infinity, Infinity], hi: V3 = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i <= 24; i++) {
    const q = c.at(i / 24);
    for (let k = 0; k < 3; k++) (lo[k] = Math.min(lo[k], q[k])), (hi[k] = Math.max(hi[k], q[k]));
  }
  const big = Math.max(...Array.from({ length: 9 }, (_, i) => f(i / 8)));
  return (x, y, z) => {
    // far from the tube the box round it is distance enough
    const bx = Math.max(lo[0] - x, 0, x - hi[0]), by = Math.max(lo[1] - y, 0, y - hi[1]), bz = Math.max(lo[2] - z, 0, z - hi[2]);
    const far = hyp(bx, by, bz);
    if (far > big + 6) return far - big;
    const { u, d } = c.nearest([x, y, z]);
    return d - f(u);
  };
};
export const union = (...s: Sdf[]): Sdf => (x, y, z) => {
  let d = Infinity;
  for (const f of s) d = Math.min(d, f(x, y, z));
  return d;
};
const smin = (a: number, b: number, k: number): number => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
/** Shapes run into each other over `k` mm. */
export const blend = (k: number, ...s: Sdf[]): Sdf => (x, y, z) => {
  let d = s[0](x, y, z);
  for (let i = 1; i < s.length; i++) d = smin(d, s[i](x, y, z), k);
  return d;
};
export const cut = (a: Sdf, b: Sdf, k = 0): Sdf => (k ? (x, y, z) => -smin(-a(x, y, z), b(x, y, z), k) : (x, y, z) => Math.max(a(x, y, z), -b(x, y, z)));
export const both = (a: Sdf, b: Sdf): Sdf => (x, y, z) => Math.max(a(x, y, z), b(x, y, z));
export const grow = (a: Sdf, by: number): Sdf => (x, y, z) => a(x, y, z) - by;
export const shell = (a: Sdf, thick: number): Sdf => (x, y, z) => Math.abs(a(x, y, z)) - thick / 2;
/** Uneven surface: `amp` mm of noise at `size` mm. */
export const rough = (a: Sdf, amp: number, size: number, seed = 0, octaves = 2): Sdf => (x, y, z) => {
  const d = a(x, y, z);
  return d > amp * 4 || d < -amp * 4 ? d : d + amp * (octaves > 1 ? fbm3(x / size + seed, y / size, z / size, octaves) : noise3(x / size + seed, y / size, z / size));
};
export const move = (a: Sdf, t: V3): Sdf => (x, y, z) => a(x - t[0], y - t[1], z - t[2]);
/** Turn a shape about an axis through `c`. */
export const turn = (a: Sdf, c: V3, axis: V3, angle: number): Sdf => {
  const [ux, uy, uz] = norm(axis), s = Math.sin(-angle), k = Math.cos(-angle), o = 1 - k;
  const m = [k + ux * ux * o, ux * uy * o - uz * s, ux * uz * o + uy * s, uy * ux * o + uz * s, k + uy * uy * o, uy * uz * o - ux * s, uz * ux * o - uy * s, uz * uy * o + ux * s, k + uz * uz * o];
  return (x, y, z) => {
    const px = x - c[0], py = y - c[1], pz = z - c[2];
    return a(m[0] * px + m[1] * py + m[2] * pz + c[0], m[3] * px + m[4] * py + m[5] * pz + c[1], m[6] * px + m[7] * py + m[8] * pz + c[2]);
  };
};
export const mirrorX = (a: Sdf, on = true): Sdf => (on ? (x, y, z) => a(-x, y, z) : a);
/** What lies within `depth` mm of a shape's own surface: skin, then fat, of a limb whose inside is hollow. */
export const rind = (outer: Sdf, depth: number): Sdf => (x, y, z) => -outer(x, y, z) - depth;
