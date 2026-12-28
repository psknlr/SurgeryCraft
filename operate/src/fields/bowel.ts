/**
 * Colon and rectum: large bowel with its pouches, bands and tags of fat, its mesentery with the inferior mesenteric
 * vessels, what lies behind it (ureter, gonadal vessels, nerves), the pelvis with the rectum in its envelope of fat, the
 * perineum, and a bowel end brought out through the skin. Units are mm.
 *
 * `root`: through the laparoscope from the patient's right side: head to the left of the picture, feet to the right, the
 * left flank at the top. `basin` (the pelvis): from the navel towards the feet, the patient's right at the right (+x),
 * the front of the belly at the top. `perineum`: from between the legs, the front of the body at the top.
 */
import type { FieldSpec, MarginSpec, PropSpec, SlitSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rind, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue, type Kind } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { add, clamp, cross, Curve, dist, dot, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import { addProp } from "../view/props.ts";
import { ball, bar, block, join, lathe, plate, put, ringOf, rod, sheet } from "../view/shape.ts";
import type { Shape } from "../view/gl.ts";
import { MATS, type Mat, type Part } from "../view/instruments.ts";
import { n } from "../cases/book.ts";
import { front, land, patches, scope, wave, type PortAt } from "./lap.ts";
import { froth } from "./lap2.ts";

const p = (s: Shape, m: Mat, o: Partial<Part> = {}): Part => ({ s, m, ...o });
const num = (a: Record<string, unknown>, k: string, d: number): number => (typeof a[k] === "number" ? (a[k] as number) : d);

/** A shape read off a grid, for one that is asked about many times over (what a layer is cut back from): exact near its surface to a fraction of `h`. */
export function grid(s: Sdf, lo: V3, hi: V3, h = 2.6): Sdf {
  const N = [0, 1, 2].map((k) => Math.ceil((hi[k] - lo[k]) / h) + 1), [a, b, c] = N, F = new Float32Array(a * b * c);
  for (let k = 0, i = 0; k < c; k++) for (let j = 0; j < b; j++) for (let q = 0; q < a; q++) F[i++] = s(lo[0] + q * h, lo[1] + j * h, lo[2] + k * h);
  return (x, y, z) => {
    const u = (x - lo[0]) / h, v = (y - lo[1]) / h, w = (z - lo[2]) / h, U = u < 0 ? 0 : u > a - 1.001 ? a - 1.001 : u, V = v < 0 ? 0 : v > b - 1.001 ? b - 1.001 : v, W = w < 0 ? 0 : w > c - 1.001 ? c - 1.001 : w, i = U | 0, j = V | 0, k = W | 0, f = U - i, g = V - j, e = W - k, p0 = i + a * (j + b * k), p1 = p0 + a * b;
    const d = ((F[p0] * (1 - f) + F[p0 + 1] * f) * (1 - g) + (F[p0 + a] * (1 - f) + F[p0 + a + 1] * f) * g) * (1 - e) + ((F[p1] * (1 - f) + F[p1 + 1] * f) * (1 - g) + (F[p1 + a] * (1 - f) + F[p1 + a + 1] * f) * g) * e, out = (Math.abs(u - U) + Math.abs(v - V) + Math.abs(w - W)) * h;
    return out > 0.1 ? Math.max(d, 0) + out * 0.7 : d;
  };
}
/** The same over a plane, for the height of a sheet. */
export function plane(f: (x: number, y: number) => number, lo: [number, number], hi: [number, number], h = 2): (x: number, y: number) => number {
  const a = Math.ceil((hi[0] - lo[0]) / h) + 1, b = Math.ceil((hi[1] - lo[1]) / h) + 1, F = new Float32Array(a * b);
  for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) F[j * a + i] = f(lo[0] + i * h, lo[1] + j * h);
  return (x, y) => { const u = clamp((x - lo[0]) / h, 0, a - 1.001), v = clamp((y - lo[1]) / h, 0, b - 1.001), i = u | 0, j = v | 0, p0 = j * a + i, k = u - i; return (F[p0] * (1 - k) + F[p0 + 1] * k) * (1 - v + j) + (F[p0 + a] * (1 - k) + F[p0 + a + 1] * k) * (v - j); };
}

/* ---------------- tissues ---------------- */

addTissue("bowel-coat", "serosa", { a: [0.49, 0.225, 0.165], b: [0.60, 0.325, 0.24], c: [0.46, 0.045, 0.045], under: [0.74, 0.22, 0.14], thin: 0.38, vessels: 1, sheet: 36, relief: [0.05, 0.05, 0.02], rough: 0.36, wet: 1 });
addTissue("bowel-tense", "serosa", { a: [0.46, 0.245, 0.195], b: [0.585, 0.365, 0.29], c: [0.42, 0.04, 0.05], under: [0.7, 0.28, 0.2], thin: 0.6, vessels: 1, sheet: 30, relief: [0.03, 0.03, 0.012], rough: 0.24, wet: 1, kPa: 14 });
addTissue("bowel-band", "taenia", { a: [0.54, 0.31, 0.23], b: [0.65, 0.43, 0.33], c: [0.48, 0.05, 0.05], vessels: 0.4, sheet: 30, size: 1, relief: [0.03, 0.05, 0.02], rough: 0.36 });
addTissue("bowel-tag", "mesentery", { a: [0.429, 0.228, 0.065], b: [0.730, 0.545, 0.170], c: [0.46, 0.035, 0.03], under: [0.89, 0.46, 0.11], size: 3, vessels: 1, sheet: 22, relief: [0.16, 0.06, 0.015], rough: 0.32, wet: 1 });
addTissue("bowel-meso", "mesentery", { a: [0.447, 0.237, 0.068], b: [0.712, 0.532, 0.166], c: [0.46, 0.035, 0.035], under: [0.86, 0.38, 0.10], size: 7, vessels: 1, sheet: 34, relief: [0.10, 0.05, 0.015], rough: 0.34, wet: 1 });
addTissue("bowel-film", "mesentery", { oil: 0.4, a: [0.545, 0.275, 0.155], b: [0.655, 0.39, 0.235], c: [0.46, 0.035, 0.035], under: [0.85, 0.32, 0.14], size: 9, vessels: 1, sheet: 40, relief: [0.06, 0.035, 0.012], rough: 0.3, wet: 1 });
// the thin shining sheet round the fat behind the rectum
addTissue("bowel-envelope", "mesentery", { a: [0.426, 0.226, 0.065], b: [0.715, 0.534, 0.167], c: [0.47, 0.045, 0.045], under: [0.86, 0.47, 0.17], size: 6.5, vessels: 1, sheet: 27, relief: [0.07, 0.03, 0.01], rough: 0.26, wet: 1, kPa: 5, ooze: 0.7 });
addTissue("bowel-presacral", "fascia", { a: [0.46, 0.29, 0.235], b: [0.60, 0.425, 0.35], c: [0.22, 0.05, 0.12], under: [0.6, 0.3, 0.3], vessels: 0.95, sheet: 30, size: 1.6, relief: [0.03, 0.05, 0.02], rough: 0.3, wet: 1, hard: "soft", kPa: 80 });
addTissue("bowel-ligament", "fascia", { a: [0.55, 0.42, 0.34], b: [0.68, 0.555, 0.46], c: [0.3, 0.06, 0.12], under: [0.7, 0.45, 0.36], vessels: 0.7, sheet: 26, size: 1.2, relief: [0.02, 0.05, 0.02], rough: 0.32, wet: 1 });
addTissue("bowel-levator", "muscle", { a: [0.33, 0.062, 0.045], b: [0.47, 0.135, 0.095], size: 1.7, vessels: 0.4, sheet: 30, relief: [0.05, 0.11, 0.04], rough: 0.4, wet: 0.95 });
addTissue("bowel-sphincter", "muscle", { a: [0.36, 0.075, 0.055], b: [0.50, 0.15, 0.105], size: 1.2, relief: [0.04, 0.12, 0.04], rough: 0.4, wet: 0.95 });
addTissue("bowel-oedema", "areolar", { a: [0.56, 0.36, 0.29], b: [0.67, 0.485, 0.385], c: [0.5, 0.04, 0.04], under: [0.85, 0.45, 0.34], thin: 0.9, pattern: 0, size: 5, vessels: 1, sheet: 15, relief: [0.05, 0.05, 0.02], rough: 0.26, wet: 1, kPa: 3, ooze: 1.5 });
addTissue("bowel-anal", "skin", { a: [0.27, 0.115, 0.082], b: [0.40, 0.195, 0.145], c: [0.4, 0.1, 0.08], under: [0.7, 0.18, 0.11], size: 1.3, relief: [0.04, 0.06, 0.05], rough: 0.46, wet: 0.3 });
addTissue("bowel-halo", "skin", { a: [0.40, 0.205, 0.142], b: [0.51, 0.295, 0.21], c: [0.45, 0.13, 0.10], under: [0.8, 0.2, 0.11] });
addTissue("bowel-lining", "mucosa", { a: [0.52, 0.155, 0.12], b: [0.64, 0.275, 0.205], c: [0.5, 0.04, 0.04], pattern: 5, size: 4, vessels: 0.7, sheet: 18, relief: [0.08, 0.07, 0.02], rough: 0.24, wet: 1, ooze: 1.6 });
addTissue("bowel-seminal", "ovary", { a: [0.52, 0.33, 0.23], b: [0.64, 0.45, 0.33], c: [0.5, 0.05, 0.05], pattern: 1, size: 3, vessels: 0.9, sheet: 18, relief: [0.16, 0.07, 0.02], rough: 0.36, wet: 1 });
Object.assign(MATS, {
  "bowel-pouch": { c: [0.50, 0.385, 0.29], metal: 0, rough: 0.42, coat: 0.35 }, "bowel-pouchclear": { c: [0.42, 0.40, 0.37], metal: 0, rough: 0.12, coat: 1, alpha: 0.4 },
  "bowel-black": { c: [0.012, 0.012, 0.016], metal: 0, rough: 0.4, coat: 0.5 }, "bowel-liquid": { c: [0.36, 0.30, 0.20], metal: 0, rough: 0.14, coat: 1, alpha: 0.75 },
});
addTool("bowel-lift", "grasper", "Bowel grasper", "无损伤肠钳", { model: "grasper", r: 2.4 });
addTool("bowel-scissors", "scissors", "Laparoscopic scissors", "腹腔镜剪刀", { model: "scissors", r: 1.7, dry: 0.5 });
addTool("bowel-hand", "probe", "Gloved finger", "手指", { model: "hand", r: 3 });

/** A heavy tie round the bowel at a place: `dir` runs along the bowel. S: its radius there. */
addProp("bowel-tie", (S) => {
  const loop = Array.from({ length: 49 }, (_, i): V3 => { const t = (i / 48) * 2 * Math.PI; return [Math.cos(t) * S * (1 + 0.02 * Math.sin(t * 5)), Math.sin(t) * S, 0.6 * Math.sin(t * 2)]; }), r = 0.9, k: V3 = [0, S + r, 0];
  return { parts: [p(join(bar(loop, r, { seg: 9, rings: 110, open: true }), put(ball(r * 2.2, 12), k), bar([k, add(k, [4, 3, 3]), add(k, [9, 2, 8]), add(k, [13, -2, 11])], r * 0.85, { seg: 7 }), bar([k, add(k, [-4, 3, -2]), add(k, [-9, 1, -6]), add(k, [-12, -3, -8])], r * 0.85, { seg: 7 })), "bowel-black" as Mat)] };
});
/** Tension stitches across a closed wound: thick nylon over a soft sleeve, one at each of `along`, `way` across. S: half the span. */
addProp("bowel-tension", (S, a) => {
  const w = norm((a.way as V3) ?? [1, 0, 0]), at = (q: V3, x: number, z: number): V3 => add(q, add(mul(w, x), [0, 0, z]));
  return { parts: [p(join(...(a.along as V3[]).map((q) => bar([at(q, -S, 1.6), at(q, -S * 0.5, 4), at(q, 0, 5), at(q, S * 0.5, 4), at(q, S, 1.6)], 1.9, { seg: 14 }))), "drainRed" as Mat), p(join(...(a.along as V3[]).map((q) => join(bar([at(q, -S * 1.18, -4), at(q, -S * 1.12, 0.8), at(q, -S, 1.6)], 0.6, { seg: 7 }), bar([at(q, S, 1.6), at(q, S * 1.12, 0.8), at(q, S * 1.18, -4)], 0.6, { seg: 7 }), bar([at(q, S * 0.98, 2.2), at(q, S * 1.1, 4.6), at(q, S * 1.35, 5)], 0.5, { seg: 6 })))), "bowel-black" as Mat)] };
});
/** Single stitches, tied: one at each point of `along` (from the field's own origin), lying along `way`. S: half a bite. */
addProp("bowel-knots", (S, a) => {
  const out = norm((a.out as V3) ?? [0, 0, 1]), w0 = (a.way as V3) ?? [1, 0, 0], way = norm(mad(w0, out, -dot(w0, out))), r = num(a, "gauge", S * 0.11);
  return { parts: [p(join(...(a.along as V3[]).map((q, i) => { const c = mad(q, out, r * 1.2), t = norm(add(way, mul(cross(out, way), 0.18 * noise3(i * 1.9, 1, 2)))), o2 = cross(out, t); return join(bar([mad(mad(c, t, -S), out, -S * 0.5), mad(mad(c, t, -S * 0.8), out, r * 0.5), mad(c, out, r * 1.6), mad(mad(c, t, S * 0.8), out, r * 0.5), mad(mad(c, t, S), out, -S * 0.5)], r, { seg: 7 }), put(ball(r * 2.1, 9), mad(c, out, r * 2.4)), bar([mad(c, out, r * 2.4), add(c, add(mul(out, S * 0.35), mul(o2, S * 0.5))), add(c, add(mul(out, S * 0.3), mul(o2, S * 0.95)))], r * 0.85, { seg: 6 }), bar([mad(c, out, r * 2.4), add(c, add(mul(out, S * 0.4), mul(o2, -S * 0.4))), add(c, add(mul(out, S * 0.25), add(mul(o2, -S * 0.8), mul(t, S * 0.3))))], r * 0.85, { seg: 6 })); })), (a.mat as Mat) ?? ("violet" as Mat))] };
});

/* ---------------- large bowel ---------------- */

export interface Large {
  solid: Sdf;
  tags: Sdf;
  layers: VolSpec["layers"];
  line: Curve;
  r(u: number): number;
  /** On the wall at `u`, `a` radians round it (π/2 faces the viewer), `by` mm off. */
  at(u: number, a?: number, by?: number): V3;
  lo: V3;
  hi: V3;
}
/**
 * The colon along `pts`: three bands, pouches between them that do not line up from one row to the next, and tags of fat
 * beside the bands. `tense` for a bowel blown up behind a blockage, `tags` how close together (mm; 0 for none).
 */
export function large(pts: V3[], r0: number | ((u: number) => number), o: { seed?: number; tags?: number; tense?: number; coat?: string; long?: number; swell?: Sdf; rectum?: number; wall?: number; growth?: { s: Sdf; kind: string } } = {}): Large {
  const c = new Curve(pts, 8), L = c.length, r = typeof r0 === "number" ? () => r0 : r0, R = Math.max(...Array.from({ length: 17 }, (_, i) => r(i / 16))), sd = o.seed ?? 1, tense = o.tense ?? 0, long = o.long ?? 1, end = o.rectum ?? 9;
  const BAND = [Math.PI / 2, Math.PI / 2 + 2.094, Math.PI / 2 - 2.094];
  const frame = (u: number): { q: V3; t: V3; s: V3; w: V3 } => { const t = c.tangent(u), s = norm(cross(t, Math.abs(t[2]) < 0.8 ? [0, 0, 1] : [0, 1, 0])); return { q: c.at(u), t, s, w: cross(s, t) }; };
  const at = (u: number, a = Math.PI / 2, by = 0): V3 => { const f = frame(u), k = r(u) + by; return add(f.q, add(mul(f.s, Math.cos(a) * k), mul(f.w, Math.sin(a) * k))); };
  const lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9], pad = R * 1.25 + (o.tags === 0 ? 0 : R * 0.8);
  for (let i = 0; i <= 40; i++) { const q = c.at(i / 40); for (let k = 0; k < 3; k++) (lo[k] = Math.min(lo[k], q[k] - pad)), (hi[k] = Math.max(hi[k], q[k] + pad)); }
  // a tag: a short lobed strand of fat hanging from beside a band
  const step = o.tags ?? 7.5, T: { u: number; s: Sdf }[] = [];
  if (step) for (let i = 0; i * step < L; i++) {
    const u = (i * step + step * 0.45 * noise3(i * 1.7, sd, 2)) / L, side = [0, 1, 0, 2, 0][i % 5], a = BAND[side] + (i % 2 ? 1 : -1) * (0.36 + 0.12 * noise3(i, sd, 5));
    if (u < 0.02 || u > Math.min(0.98, end)) continue;
    const k1 = noise3(i * 2.3, sd, 1), k2 = noise3(i * 1.3, 7, sd), len = R * long * (0.42 + 0.4 * Math.abs(k1)), q = at(u, a, -1), out = norm(sub(q, c.at(u))), tan = c.tangent(u), way = norm(add(out, add([0.2 * k2, -0.75, 0.1], mul(tan, 0.9 * k1)))), mid = mad(q, norm(add(out, way)), len * 0.45), tip = mad(mid, way, len * 0.55), w = R * 0.20 * (0.8 + 0.6 * Math.abs(k2));
    T.push({ u, s: blend(2, capsule(q, mid, w * 0.95, w * 1.1), capsule(mid, tip, w * 1.15, w * 0.8), capsule(mid, add(mid, mul(add(tan, mul(way, 0.7)), len * 0.4 * Math.sign(k2 || 1))), w, w * 0.75)) });
  }
  const tags: Sdf = (x, y, z) => { const { u, d } = c.nearest([x, y, z]); if (d > R * 2.6) return d - R * 2.2; let m = 30; for (const t of T) if (Math.abs(t.u - u) * L < R * 1.6) m = Math.min(m, t.s(x, y, z)); return m > 5 ? m : m - 2.4 * Math.abs(fbm3(x * 0.26, y * 0.26, z * 0.26 + sd, 2)) + 0.5; };
  const wall = (x: number, y: number, z: number): number => {
    const { u, d } = c.nearest([x, y, z]), k = r(u);
    if (d > k * 1.8 + 6) return d - k * 1.25;
    const f = frame(u), q: V3 = [x - f.q[0], y - f.q[1], z - f.q[2]], a = Math.atan2(dot(q, f.w), dot(q, f.s));
    let m = 9, row = 0;
    for (let i = 0; i < 3; i++) { const e = Math.abs(((a - BAND[i] + 3 * Math.PI) % (2 * Math.PI)) - Math.PI); if (e < m) m = e; }
    const e = ((a - Math.PI / 2 + 4 * Math.PI) % (2 * Math.PI)) / 2.094; row = Math.floor(e);
    const flat = smooth(end - 0.05, end + 0.05, u), s = (u * L) / (k * 1.55) + row * 0.37 + sd + 0.18 * noise3(u * L * 0.05, row, sd), pouch = Math.abs(Math.sin(s * Math.PI)) ** 0.42, bulge = smooth(0.10, 0.5, m) * (1 - 0.45 * tense) * (1 - 0.85 * flat);
    return (d - k * (0.90 - 0.10 * bulge + 0.27 * bulge * pouch + 0.07 * tense)) * 0.78;
  };
  const both2: Sdf = o.swell ? blend(6, wall, o.swell) : wall;
  const solid: Sdf = (x, y, z) => { const out = Math.max(lo[0] - x, x - hi[0], lo[1] - y, y - hi[1], lo[2] - z, z - hi[2]); if (out > 5) return out; const a = both2(x, y, z), b = step ? tags(x, y, z) : 99, h = Math.max(2.2 - Math.abs(a - b), 0) / 2.2; return Math.min(a, b) - h * h * 0.55 + 0.25 * noise3(x / 6, y / 6, z / 6); };
  const band: Sdf = (x, y, z) => { const { u, d } = c.nearest([x, y, z]), k = r(u); if (d < k * 0.7 || d > k * 1.5 || u > end) return 3; const f = frame(u), q: V3 = [x - f.q[0], y - f.q[1], z - f.q[2]], a = Math.atan2(dot(q, f.w), dot(q, f.s)); let m = 9; for (const b of BAND) m = Math.min(m, Math.abs(((a - b + 3 * Math.PI) % (2 * Math.PI)) - Math.PI)); return (m - 0.155 - 0.02 * noise3(u * L * 0.2, a, 1)) * k; };
  const skin = (x: number, y: number, z: number, by: number): number => -both2(x, y, z) - by;
  return { solid, tags, line: c, r, at, lo, hi, layers: [...(o.growth ? [{ kind: o.growth.kind, in: o.growth.s }] : []), ...(step ? [{ kind: "bowel-tag", in: (x: number, y: number, z: number) => Math.max(tags(x, y, z) - 0.5, -both2(x, y, z) - 0.7) }] : []), { kind: "bowel-band", in: (x, y, z) => Math.max(band(x, y, z), skin(x, y, z, 1.6)) }, { kind: o.coat ?? (tense > 0.4 ? "bowel-tense" : "bowel-coat"), in: (x, y, z) => skin(x, y, z, o.wall ?? 2.6) }, { kind: "bowel-lining" }] };
}
/** The colon as a volume. */
export const colonVol = (id: string, name: [string, string], g: Large, h: number, o: Partial<VolSpec> = {}): VolSpec => ({ id, name: n(...name), solid: g.solid, lo: g.lo, hi: g.hi, h, critical: true, layers: g.layers, ...o });
/** Where a staple line lies: two rows across the bowel at `u`, a little either side of the cut, and what parts it there. */
export function stapled(g: Large, vol: string, id: string, u: number, eye: V3): { props: PropSpec[]; part: (t: Theatre) => void } {
  const c = g.line.at(u), t = g.line.tangent(u), side = (k: number): PropSpec => { const q = mad(c, t, k * 3.2), o0 = sub(eye, q), out = norm(mad(o0, t, -dot(o0, t))), w = norm(cross(t, out)); return { id: `${id}${k}`, name: n("the staple line", "钉线"), model: "staples", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 1.05, args: { along: [-1.3, -0.8, -0.3, 0.3, 0.8, 1.3].map((a) => { const way = add(mul(w, Math.sin(a)), mul(out, Math.cos(a))); return land(g.solid, mad(q, way, g.r(u) * 1.9), mul(way, -1), -0.1); }), out } }; };
  return {
    props: [side(-1), side(1)],
    part: (th) => {
      const R = g.r(u) * 1.5 + 6;
      th.field.take(vol, (x, y, z) => Math.max(Math.abs((x - c[0]) * t[0] + (y - c[1]) * t[1] + (z - c[2]) * t[2]) - 1.35, dist([x, y, z], c) - R), sub(c, [R, R, R]), add(c, [R, R, R]), { at: c, dry: 0 });
      for (const k of [-1, 1]) { th.field.show(`${id}${k}`); const q = th.field.props.get(`${id}${k}`)!; q.phase = q.goalPhase = 1; }
    },
  };
}

/* ---------------- the root of the left mesocolon, from the patient's right ---------------- */

const Y0 = (x: number): number => -33 - 0.03 * x + 2.2 * Math.sin(x * 0.045);
/** Where things lie in that view, over x and y; `lift` is how the held-up mesentery stands over the back of the belly. */
export const lift = (x: number, y: number): number => -48 + 29 * smooth(-34, 50, y) + 7 * Math.sin(Math.PI * clamp((y + 32) / 84, 0, 1)) - 0.0010 * (x - 6) ** 2 + 1.5 * noise3(x / 26, y / 26, 3);
const on = (q: [number, number][], up = 0): V3[] => q.map(([x, y]) => [x, y, lift(x, y) + up]);
export const LEFT = {
  aorta: [[-118, -40, -62], [-70, -40, -61], [-24, -41, -60], [8, -42, -61]] as V3[],
  leftA: [[8, -42, -61], [34, -28, -64], [66, -6, -68], [112, 18, -80]] as V3[],
  rightA: [[8, -42, -61], [36, -56, -62], [70, -72, -66], [112, -92, -74]] as V3[],
  ureter: [[-116, 24, -66], [-80, 20, -66], [-44, 12, -66], [-8, 0, -65], [26, -9, -62], [50, -15, -59], [78, -23, -64], [112, -30, -76]] as V3[],
  gonad: [[-116, 42, -68], [-74, 34, -68], [-30, 20, -68], [16, 4, -67], [60, -1, -68], [112, 10, -82]] as V3[],
  ima: on([[-44, -36], [-36, -27], [-24, -12], [-8, 1], [12, 9], [40, 11], [72, 7], [110, -4]], 0.2),
  imv: on([[-118, 8], [-84, 9], [-52, 12], [-24, 19], [-4, 30], [8, 44]], 0.2),
  left: on([[-25, -11], [-36, 4], [-46, 18], [-60, 46]], 0),
  arcs: [on([[14, 10], [12, 21], [18, 34], [15, 54]], 0), on([[44, 11], [50, 22], [48, 32], [56, 52]], 0)],
  nerve: [[-60, -28, -55], [-24, -27, -53], [14, -22, -54], [46, -22, -58], [80, -32, -63], [112, -40, -70]] as V3[],
};
export interface RootOf {
  colon: Large;
  eye?: V3;
  volumes?: VolSpec[];
  tubes?: TubeSpec[];
  props?: PropSpec[];
  spots?: Record<string, V3>;
  margins?: MarginSpec[];
  regions?: FieldSpec["regions"];
  size?: number;
  /** The colon's edge of the sheet, over x. */
  top?: (x: number) => number;
}
/** Held-up mesentery of the left colon with its vessels, and the back of the belly behind it. */
export function root(o: RootOf): FieldSpec {
  const top = o.top ?? ((x: number): number => 46 + 0.02 * x), A = [LEFT.aorta, LEFT.leftA, LEFT.rightA], art = [tube(A[0], 9.5), tube(A[1], 6.2), tube(A[2], 6.2)], prom = ellipsoid([56, -44, -66], [30, 20, 11]), psoas = capsule([-130, 34, -96], [130, 14, -100], 26);
  const vessels = [tube(LEFT.ima, (u) => 2.7 - 1.1 * u), tube(LEFT.left, 1.6), ...LEFT.arcs.map((q) => tube(q, 1.5)), tube(LEFT.imv, 2.3)], lines = union(...vessels);
  const ridge = plane((x: number, y: number): number => { let m = 40; for (const v of vessels) m = Math.min(m, v(x, y, lift(x, y))); return Math.max(0, m); }, [-122, -48], [122, 66], 1.5);
  const back: Sdf = (x, y, z) => {
    let d = (z + 76 - 0.0011 * x * x - 0.0016 * Math.max(0, y - 20) ** 2) * 0.95;
    if (d > 30 || d < -26) return d;
    for (const [s, k] of [[art[0], 9], [art[1], 7], [art[2], 7], [prom, 14], [psoas, 16]] as [Sdf, number][]) { const q = s(x, y, z) - 1, h = Math.max(k - Math.abs(d - q), 0) / k; d = Math.min(d, q) - h * h * k * 0.22; }
    return Math.max(d + 1.1 * fbm3(x / 18, y / 18, z / 18, 2), -z - 96);
  };
  const field2 = (x: number, y: number): number => 1.7 + 1.5 * Math.abs(fbm3(x / 6.5, y / 6.5, 5, 2)) * (0.4 + smooth(-0.1, 0.25, fbm3(x / 19 + 3, y / 19, 2, 2))), over = (x: number, y: number): number => 5.4 * Math.exp(-((ridge(x, y) / 4.6) ** 2));
  const sheet: Sdf = (x, y, z) => { const e = Math.max(Y0(x) - 3 - y, y - top(x) - 2); if (e > 6) return e; const d = z - lift(x, y), t = field2(x, y); return Math.max((d > 0 ? d - Math.max(t, over(x, y)) : -d - t) * 0.72, e); };
  const colonG = grid(o.colon.solid, [-124, 30, -70], [124, 66, 6], 2.4), solid = cut(cut(sheet, grow(colonG, -1.4)), grow(lines, 0.15));
  // Toldt's plane: loose tissue between the sheet and what stays behind
  const gap: Sdf = (x, y, z) => Math.max(back(x, y, z) * -1 + 0.4, z - lift(x, y) + field2(x, y) + 0.6, Math.abs(x - 24) - 62, y - 28, Y0(x) + 4 - y), under = union(tube(LEFT.ureter, 2.7), tube(LEFT.gonad, 2.2), tube(LEFT.nerve, 1.6)), haze = cut(froth(gap, 0.03, [6, 5, 7], 3), grow(under, 0.4));
  const I = tube(LEFT.ima.slice(0, 5), 7), V = tube(LEFT.imv.slice(2, 6), 6.6), bare: Sdf = (x, y, z) => { const q = lift(x, y); return Math.max(Math.min(I(x, y, q), V(x, y, q)) + 1.2 * noise3(x / 5, y / 5, 3), Math.abs(z - q) - 12); }, box = { lo: [-62, -44, -66] as V3, hi: [26, 46, -4] as V3 };
  const oval = (x: number, y: number): number => (Math.hypot((x - 32) / 42, (y - Y0(x) - 16.5 + 0.0016 * (x - 32) ** 2) / 11) - 1) * 11 + 1.4 * noise3(x / 6, y / 6, 8);
  const LINE: V3[] = [-14, 2, 20, 38, 56, 72].map((x): V3 => [x, Y0(x) + 10, lift(x, Y0(x) + 10) + 3]);
  return {
    ...scope(o.eye ?? [-6, -20, 108], [0, 2, -34], o.size ?? 124, [0, -0.72, -0.7]),
    volumes: [
      { id: "back", name: n("the back of the belly", "后腹膜"), solid: back, lo: [-122, -96, -98], hi: [122, 96, -34], h: 2.4, moves: 0.15, still: true, layers: [{ kind: "arteryVeil", in: rough(grow(union(...art), 1.6), 0.9, 8, 2) }, { kind: "bowel-presacral", in: (x, y, z) => prom(x, y, z) + 0.5 - 3 * noise3(x / 9, y / 9, 1) }, { kind: "fatVeil", in: patches(21, -0.02, 4) }, { kind: "thinPeritoneum" }] },
      { id: "meso", name: n("the mesentery of the left colon", "左半结肠系膜"), solid, lo: [-120, -44, -76], hi: [120, 62, -2], h: 1.55, moves: 0.7, layers: [{ kind: "veinVeil", in: (x, y, z) => Math.max(vessels[vessels.length - 1](x, y, lift(x, y)) - 0.2 - 1.9 * noise3(x / 7, y / 7, 2), lift(x, y) - z) }, { kind: "arteryVeil", in: (x, y, z) => Math.max(Math.min(...vessels.slice(0, -1).map((v) => v(x, y, lift(x, y)))) - 0.1 - 1.9 * noise3(x / 7, y / 7, 6), lift(x, y) - z) }, { kind: "bowel-film", in: (x, y) => fbm3(x / 19 + 3, y / 19, 2, 2) * 14 + 0.8 }, { kind: "bowel-meso" }] },
      { id: "haze", name: n("the loose tissue of Toldt's plane", "Toldt间隙疏松组织"), solid: haze, lo: [-40, -34, -76], hi: [88, 30, -20], h: 1.4, loose: true, layers: [{ kind: "cobweb" }] },
      ...(o.volumes ?? []),
    ],
    tubes: [
      { id: "ureter", name: n("the left ureter", "左输尿管"), kind: "ureter", pts: wave(LEFT.ureter, 1, 2), r: (u) => 2.4 + 0.25 * Math.sin(u * 46), flow: "urine", critical: true },
      { id: "gonad", name: n("the left gonadal vessels", "左生殖血管"), kind: "bigVein", pts: wave(LEFT.gonad, 1.2, 5), r: 1.9, flow: "vein", critical: true },
      { id: "nerve", name: n("the hypogastric nerve", "腹下神经"), kind: "cordNerve", pts: wave(LEFT.nerve, 0.8, 7), r: 1.25, critical: true },
      { id: "ima", name: n("the inferior mesenteric artery", "肠系膜下动脉"), kind: "bigArtery", pts: LEFT.ima, r: (u) => 2.7 - 1.1 * u, flow: "artery" },
      { id: "imv", name: n("the inferior mesenteric vein", "肠系膜下静脉"), kind: "bigVein", pts: LEFT.imv, r: 2.3, flow: "vein" },
      { id: "leftColic", name: n("the left colic artery", "左结肠动脉"), kind: "bigArtery", pts: LEFT.left, r: 1.6, flow: "artery" },
      ...LEFT.arcs.map((pts, i): TubeSpec => ({ id: `arc${i}`, name: n("a sigmoid artery", "乙状结肠动脉"), kind: "bigArtery", pts, r: 1.5, flow: "artery" })),
      ...(o.tubes ?? []),
    ],
    slits: [{ id: "window", name: n("the peritoneum at the sacral promontory, below the vessels", "骶岬处系膜血管下方的腹膜"), path: LINE, out: [0, -0.25, 1], depth: 2.6, max: 0.8, in: ["meso"], spring: 0 }],
    regions: {
      haze: { in: "haze", region: () => -9, lo: [-40, -34, -76], hi: [88, 30, -20], name: n("Toldt's plane, until the ureter and gonadal vessels lie bare on the back wall", "Toldt间隙，直至输尿管和生殖血管清晰显露于后方") },
      oval: { in: "meso", region: (x, y, z) => Math.max(oval(x, y), Math.abs(z - lift(x, y)) - 12), lo: [-14, -44, -66], hi: [78, 2, -8], name: n("a window in the mesentery, under the arch of the vessels", "血管弓下方的系膜窗") },
      bare: { in: "meso", region: (x, y, z) => bare(x, y, z), ...box, name: n("the fat round the root of the artery and vein", "血管根部周围脂肪组织") },
      ...(o.regions ?? {}),
    },
    margins: o.margins,
    props: o.props,
    spots: { ureterAt: LEFT.ureter[4], gonadAt: LEFT.gonad[3], nerveAt: LEFT.nerve[3], promontory: [62, -44, -52], pedicle: LEFT.ima[2], ...(o.spots ?? {}) },
    lo: [-112, -86, -88], hi: [112, 88, 34], breathes: [0.4, 0.1, 0.7], pulses: 0.4,
  };
}

/* ---------------- the pelvis, from the navel towards the feet ---------------- */

/** Half width, floor (the sacrum) and roof (bladder and pubis) of the pelvis at a depth; it closes at the levators. */
const wideAt = (z: number): number => 62 + 26 * smooth(-10, 46, z) - 14 * smooth(-10, -62, z) - 24 * smooth(-66, -104, z);
const floorAt = (z: number): number => -47 + 7 * Math.exp(-(((z - 16) / 17) ** 2)) - 12 * smooth(8, -34, z) + 24 * smooth(-46, -104, z) - 10 * smooth(30, 60, z);
const roofAt = (z: number): number => 58 - 12 * smooth(-14, -56, z) - 22 * smooth(-56, -104, z);
const Y00 = -3;
const pelvis = (x: number, y: number, z: number): number => { const h = y > Y00 ? roofAt(z) - Y00 : Y00 - floorAt(z), w = wideAt(z), q = Math.sqrt((x / w) ** 2 + ((y - Y00) / h) ** 2); return (q - 1) * Math.min(w, h) * 0.92; };
/** On the pelvic wall at an angle (degrees, 0 to the patient's right, 90 to the front) and depth, `by` mm proud of it. */
export const onWall = (deg: number, z: number, by = 0): V3 => { const a = (deg * Math.PI) / 180, w = wideAt(z), h = Math.sin(a) > 0 ? roofAt(z) - Y00 : Y00 - floorAt(z), k = 1 / Math.hypot(Math.cos(a) / w, Math.sin(a) / h) - by; return [Math.cos(a) * k, Y00 + Math.sin(a) * k, z]; };
export const PELVIC = {
  artery: [onWall(-37, 58, 1), onWall(-30, 34, 2), onWall(-14, 10, 2), onWall(6, -14, 2), onWall(26, -36, 1), onWall(36, -50, -2)] as V3[],
  vein: [onWall(-47, 58, 1), onWall(-41, 34, 1), onWall(-27, 10, 1), onWall(-7, -14, 1), onWall(14, -38, 0), onWall(26, -52, -3)] as V3[],
  ureter: [onWall(-52, 58, 1), onWall(-49, 36, 5), onWall(-42, 12, 1), onWall(-34, -12, 0.5), onWall(-20, -34, 1), [28, -6, -54]] as V3[],
  nerve: [[14, -41, 40], [20, -44, 14], [31, -46, -14], [36, -40, -40], [33, -28, -62], [25, -18, -80]] as V3[],
  /** Line of the rectum from the brim down, seen from above. */
  rectum: [[-92, -4, 40], [-74, -24, 32], [-52, -31, 20], [-30, -25, 8], [-12, -20, -8], [-1, -20, -28], [1, -22, -50], [1, -22, -74], [1, -18, -102]] as V3[],
};
const flipX = (q: V3[]): V3[] => q.map((x) => [-x[0], x[1], x[2]]);
export interface BasinOf {
  female?: boolean;
  /** Leave the bladder out (it lies elsewhere, or the womb does). */
  bladder?: false | [V3, V3];
  /** Radius of the bowel, and where it stops being pouched (0 to 1). */
  r?: number | ((u: number) => number);
  line?: V3[];
  /** How far the fold of peritoneum goes down in front of the rectum (its z). */
  pouch?: number;
  volumes?: VolSpec[];
  tubes?: TubeSpec[];
  slits?: SlitSpec[];
  props?: PropSpec[];
  margins?: MarginSpec[];
  spots?: Record<string, V3>;
  regions?: FieldSpec["regions"];
  eye?: V3;
  to?: V3;
  size?: number;
  tagged?: number;
  /** The loose tissue round the envelope: swollen after radiotherapy, say. */
  web?: string;
  /** The peritoneum over the sacral promontory as a leaf of its own, to be opened (region `brim`). */
  brim?: boolean;
}
export interface Basin {
  wall: Sdf;
  gut: Large;
  envelope: Sdf;
  /** The peritoneum over the floor of the pelvis: its height (z) over x and y. */
  fold: (x: number, y: number) => number;
  floor: Sdf;
  volumes: VolSpec[];
  tubes: TubeSpec[];
  regions: NonNullable<FieldSpec["regions"]>;
  view: Pick<FieldSpec, "view" | "size" | "camera" | "down" | "lo" | "hi" | "breathes">;
}
/** The pelvis in layers: its wall, the rectum in its envelope of fat, the loose tissue round it, and the peritoneum over all. */
export function basin(o: BasinOf = {}): Basin {
  const deepest = o.pouch ?? -44, P = PELVIC, near = 58;
  const shape = pelvis;
  const hollow: Sdf = (x, y, z) => { const a = shape(x, y, z), b = -z - 104, h = Math.max(16 - Math.abs(a - b), 0) / 16; return Math.max(a, b) + h * h * 4; };
  const under = [...[P.vein, flipX(P.vein)].map((q) => ({ s: tube(q, 5.6), k: "veinVeil" })), ...[P.artery, flipX(P.artery)].map((q) => ({ s: tube(q, 3.8), k: "arteryVeil" })), ...[P.ureter, flipX(P.ureter)].map((q) => ({ s: tube(q, 1.7), k: "ligament" }))];
  const wall: Sdf = (x, y, z) => { let d = -hollow(x, y, z) + 1.2 * fbm3(x / 24, y / 24, z / 24, 2); if (d > 22) return Math.max(d, z - near); for (const u of under) { const q = u.s(x, y, z) - 1.2, h = Math.max(6 - Math.abs(d - q), 0) / 6; d = Math.min(d, q) - h * h * 1.4; } return Math.max(d, z - near, -d - 9); };
  const sac = o.bladder === false ? null : rough(ellipsoid(...(o.bladder ?? [[0, 44, -50], [44, 27, 38]] as [V3, V3])), 1.2, 22, 4);
  const gut = large(o.line ?? P.rectum, o.r ?? ((u) => 15 - 1.5 * smooth(0.45, 0.6, u) - 2.5 * smooth(0.85, 1, u)), { seed: 4, rectum: 0.5, tags: o.tagged ?? 8 });
  const RL = o.line ?? P.rectum, m = RL.length, tail = RL.slice(m - 6), back = (q: V3, by: number, x = 0): V3 => [q[0] + x, q[1] - by, q[2]], fat = (k: number): Sdf => tube(tail.map((q, i) => back(q, 9 + 4 * smooth(3, 0, i), k * 8.5)), (u) => 6 + 12 * smooth(0, 0.35, u) - 8.5 * smooth(0.72, 0.98, u));
  const envelope0 = rough(blend(9, fat(-1), fat(1), tube(tail, (u) => 9 + 6.5 * smooth(0.42, 0.62, u) - 3.4 * smooth(0.8, 1, u))), 1.1, 13, 3), envelope = grid(envelope0, [-42, -62, -112], [42, 14, 20], 2.2);
  // the peritoneum: highest at the back, falling at the sides, deepest in the pouch between rectum and bladder or womb
  const fold = plane((x: number, y: number): number => { const pit = Math.exp(-((x / 36) ** 2) - (((y - 1) / 14) ** 2)), z = -14 - 17 * smooth(-46, -8, y) - 13 * smooth(12, 40, y) + (deepest + 31) * pit - 3 * smooth(26, 56, Math.abs(x)) + 1.6 * noise3(x / 15, y / 15, 2); return z + 13 * Math.exp(-Math.max(0, -pelvis(x, y, z)) / 6.5); }, [-80, -64], [80, 62], 1.6);
  const floor: Sdf = (x, y, z) => { const d = z - fold(x, y); if (d > 14 || d < -14) return Math.abs(d) * 0.5; const e = 1.5, gx = (fold(x + e, y) - fold(x - e, y)) / (2 * e), gy = (fold(x, y + e) - fold(x, y - e)) / (2 * e); return Math.abs(d) / Math.sqrt(1 + gx * gx + gy * gy) - 1.55 - 0.5 * noise3(x / 6, y / 6, 4); };
  const wallG = grid(wall, [-80, -70, -106], [80, 62, 18], 3), gutG = grid(gut.solid, [-60, -50, -106], [30, 14, 34], 2.2), kept = union(envelope, gutG), leaf = cut(cut(floor, grow(sac ? union(kept, sac) : kept, -1.6)), (x, y, z) => wallG(x, y, z) + 1.6), nerve = union(tube(P.nerve, 1.8), tube(flipX(P.nerve), 1.8));
  const angel = cut(froth((x, y, z) => Math.max(z - fold(x, y) + 2.4, -wallG(x, y, z) + 0.5, -99 - z, envelope(x, y, z) - 34, y - 14), 0.02, [6, 6, 11], 5), union(grow(sac ? union(kept, sac) : kept, 0.4), union(grow(wallG, 0.3), grow(nerve, 0.4))));
  const PROM = ellipsoid([9, -42, 15], [17, 12, 13]), brimOval = (x: number, y: number, z: number): number => (Math.hypot((x - 11) / 21, (z - 12) / 17) - 1) * 17, brim: Sdf = (x, y, z) => Math.max(Math.abs(wallG2(x, y, z) - 2.1) - 1.7, brimOval(x, y, z) - 9, y + 26);
  const wallG2 = o.brim ? grid(wall, [-24, -60, -20], [46, -20, 44], 1.6) : wallG;
  const lo: V3 = [-66, -64, -100], hi: V3 = [66, 34, 6], side = (x: number, y: number): number => Math.max(-22 - y, y - 3), reg = (id: string, vol: string, f: Sdf, name: [string, string], l: V3 = lo, h: V3 = hi): NonNullable<FieldSpec["regions"]> => ({ [id]: { in: vol, region: f, lo: l, hi: h, name: n(...name) } });
  const strip = (x: number, y: number, z: number): number => Math.max(floor(x, y, z) - 1.5, envelope(x, y, z) - 11);
  return {
    wall: wallG, gut, envelope, fold, floor,
    volumes: [
      { id: "wall", name: n("the pelvic wall", "盆壁"), solid: wall, lo: [-96, -70, -114], hi: [96, 66, near - 2], h: 2.5, moves: 0.2, still: true, layers: [...under.map((u, i) => ({ kind: u.k, in: rough(grow(u.s, 1.5), 0.8, 7, 2), i })).filter((u) => u.i < 6).map(({ kind, in: q }) => ({ kind, in: q })).reduce((a: { kind: string; in: Sdf }[], u) => { const k = a.find((q) => q.kind === u.kind); if (k) k.in = union(k.in, u.in); else a.push({ ...u }); return a; }, []), { kind: "bowel-levator", in: (x, y, z) => z + 78 + 0.10 * Math.abs(x) + 3 * noise3(x / 9, y / 9, 2) }, ...(o.brim ? [{ kind: "bowel-ligament", in: (x: number, y: number, z: number) => PROM(x, y, z) + 2.5 * noise3(x / 7, 1, z / 7) }] : []), { kind: "bowel-presacral", in: (x, y, z) => Math.max(z - fold(x, y) + 1, y + 18 + 0.004 * x * x) }, { kind: "fatVeil", in: patches(18, 0.10, 6) }, { kind: "thinPeritoneum" }] },
      { id: "envelope", name: n("the rectum in its envelope of fat", "直肠及其系膜"), solid: cut(envelope0, grow(gutG, -1.2)), lo: [-36, -56, -108], hi: [36, 6, 16], h: 1.55, moves: 0.6, critical: true, still: true, layers: [{ kind: "bowel-envelope", to: 2.4 }, { kind: "bowel-tag" }] },
      { ...colonVol("gut", ["the sigmoid colon and rectum", "乙状结肠与直肠"], gut, 1.7), hi: [gut.hi[0], gut.hi[1], near], moves: 0.6, still: true },
      ...(sac ? [{ id: "bladder", name: n("the bladder", "膀胱"), solid: sac, lo: [-50, 12, -92], hi: [50, 76, -8], h: 1.9, moves: 0.5, critical: true, still: true, layers: [{ kind: "fatVeil", in: patches(17, 0.26, 9) }, { kind: "thinPeritoneum", in: (x: number, y: number, z: number) => fold(x, Math.min(y, 40)) - 3 - z }, { kind: "detrusor" }] } as VolSpec] : []),
      { id: "floor", name: n("the peritoneum of the pelvis", "盆底腹膜"), solid: leaf, lo: [-74, -56, deepest - 8], hi: [74, 56, 14], h: 1.5, moves: 0.5, layers: [{ kind: "fatVeil", in: patches(13, 0.18, 7) }, { kind: "thinPeritoneum" }] },
      { id: "angel", name: n("the loose tissue round the envelope", "直肠系膜周围疏松组织"), solid: angel, lo: [-58, -62, -100], hi: [58, 16, -6], h: 1.65, loose: true, still: true, layers: [{ kind: o.web ?? "cobweb" }] },
      ...(o.brim ? [{ id: "brim", name: n("the peritoneum over the sacral promontory", "骶岬前腹膜"), solid: brim, lo: [-20, -58, -16], hi: [42, -24, 40], h: 1.15, moves: 0.4, layers: [{ kind: "fatVeil", in: patches(11, 0.05, 2) }, { kind: "thinPeritoneum" }] } as VolSpec] : []),
      ...(o.volumes ?? []),
    ],
    tubes: [
      { id: "nerveR", name: n("the right pelvic nerves", "右侧盆自主神经"), kind: "cordNerve", pts: wave(P.nerve, 0.8, 3), r: 1.3, critical: true }, { id: "nerveL", name: n("the left pelvic nerves", "左侧盆自主神经"), kind: "cordNerve", pts: wave(flipX(P.nerve), 0.8, 8), r: 1.3, critical: true },
      ...(o.tubes ?? []),
    ],
    regions: {
      ...reg("foldR", "floor", (x, y, z) => Math.max(strip(x, y, z), -0.6 - x, y - 3 - 4 * noise3(x / 8, 1, 2)), ["the peritoneum to the right of the rectum", "直肠右侧腹膜"], [-2, -56, deepest - 6], [52, 6, 12]),
      ...reg("foldL", "floor", (x, y, z) => Math.max(strip(x, y, z), x - 0.6, y - 3 - 4 * noise3(x / 8, 1, 2)), ["the peritoneum to the left of the rectum", "直肠左侧腹膜"], [-52, -56, deepest - 6], [2, 6, 12]),
      ...reg("foldF", "floor", (x, y, z) => Math.max(strip(x, y, z) - 2 + 2 * noise3(x / 5, y / 5, 1), -y - 6), ["the fold in front of the rectum", "直肠前方腹膜反折"], [-40, -8, deepest - 6], [40, 18, 8]),
      ...reg("behind", "angel", (x, y) => y + 28, ["the plane behind the envelope, down to the levators", "直肠系膜后间隙，直至肛提肌"]),
      ...reg("sideR", "angel", (x, y) => Math.max(side(x, y) - 9, -x - 0.6), ["the plane to the right, inside the nerves", "直肠右侧间隙（神经内侧）"]),
      ...reg("sideL", "angel", (x, y) => Math.max(side(x, y) - 9, x - 0.6), ["the plane to the left, inside the nerves", "直肠左侧间隙（神经内侧）"]),
      ...reg("ahead", "angel", (_x, y) => -8 - y, ["the plane in front of the rectum", "直肠前间隙"]),
      ...(o.brim ? reg("brim", "brim", (x, y, z) => brimOval(x, y, z) + 1.5 * noise3(x / 5, y / 5, z / 5), ["the peritoneum over the promontory", "骶岬前腹膜"], [-18, -58, -14], [40, -26, 36]) : {}),
      ...(o.regions ?? {}),
    },
    view: { ...scope(o.eye ?? [2, 16, 106], o.to ?? [0, -8, -40], o.size ?? 112, [0, -0.86, -0.4]), lo: [-88, -62, -104], hi: [88, 58, 46], breathes: [0.2, 0.5, 0.8] },
  };
}

/* ---------------- the perineum ---------------- */

export interface PerineumOf {
  female?: boolean;
  /** Face down, the tail bone at the top of the picture. */
  prone?: boolean;
  w?: number;
  h?: number;
  size?: number;
  see?: number;
  target?: V3;
  deep?: number;
  fat?: number;
  /** The oval cut round the anus: its middle, half width and half length. */
  ring?: { c: [number, number]; a: number; b: number };
  /** No anus any more: a wound in the midline, open, to be closed; from y = a down to y = b. */
  shut?: [number, number];
  /** Something under the skin that lifts it. */
  bump?: (x: number, y: number) => number;
  layers?: VolSpec["layers"];
  minus?: Sdf;
  volumes?: VolSpec[];
  tubes?: TubeSpec[];
  slits?: SlitSpec[];
  props?: PropSpec[];
  margins?: MarginSpec[];
  regions?: FieldSpec["regions"];
  spots?: Record<string, V3>;
  vox?: number;
}
export interface Perineum {
  field: FieldSpec;
  top: (x: number, y: number) => number;
  at: (x: number, y: number, by?: number) => V3;
  /** What the oval cut frees: the anus, its canal and the fat round it. */
  block: Sdf;
}
/** The anal opening drawn shut: one thread in and out round it, tied. S: radius. `on` gives its line. */
addProp("bowel-purse", (S, a) => {
  const c = a.along as V3[], N = c.length, pts: V3[] = [];
  for (let i = 0; i <= N * 6; i++) { const t = i / 6, k = Math.floor(t) % N, f = t - Math.floor(t), q0 = c[k], q1 = c[(k + 1) % N], w = Math.sin(t * Math.PI); pts.push([q0[0] + (q1[0] - q0[0]) * f, q0[1] + (q1[1] - q0[1]) * f, q0[2] + (q1[2] - q0[2]) * f + (w > 0 ? 0.55 : -0.9) * Math.abs(w) ** 0.6 + 0.15]); }
  const k = c[0], tail = (s: number): Shape => bar([add(k, [0, 0, 1]), add(k, [s * 3, 3, 2.6]), add(k, [s * 7, 6.5, 2.2]), add(k, [s * 9, 13, 1.2])], S, { seg: 7 });
  return { parts: [p(join(bar(pts, S, { seg: 7, rings: pts.length * 2 }), put(ball(S * 2.3, 10), add(k, [0, 0, 1])), tail(1), tail(-1)), "bowel-black" as Mat)] };
});
export function perineum(o: PerineumOf = {}): Perineum {
  const w = o.w ?? 184, h = o.h ?? 150, size = o.size ?? 132, deep = o.deep ?? 78, fat = o.fat ?? 62, R = o.ring ?? { c: [0, -2], a: 25, b: 31 }, [cx, cy] = [o.target?.[0] ?? 0, o.target?.[1] ?? -2], anus = !o.shut;
  const top = (x: number, y: number): number => {
    const r = Math.hypot(x / 0.86, y), a = Math.atan2(y, x / 0.86), tail = smooth(-24, -44, y);
    let z = 24 * (1 - Math.exp(-((x / (35 + 10 * smooth(0, 50, y))) ** 2))) * (0.62 + 0.38 * smooth(30, -24, y)) - 0.0032 * x * x - 0.0009 * (y - cy) ** 2 - 9 * Math.exp(-((x / 5) ** 2)) * tail - 3 * Math.exp(-((x / 13) ** 2)) * tail;
    if (anus) z += -5.5 * Math.exp(-((r / 6.5) ** 2)) + 1.6 * Math.exp(-(((r - 10) / 5) ** 2)) + (1.35 * Math.cos(11 * a + 2 * noise3(x / 9, y / 9, 1)) + 0.5 * Math.cos(17 * a + 1)) * Math.exp(-(((r - 9.5) / 6.5) ** 2));
    if (o.female) z += (5.5 * Math.exp(-(((Math.abs(x) - 8.5) / 5) ** 2)) - 7 * Math.exp(-((x / 3.4) ** 2)) + 1.1 * Math.cos(Math.abs(x) * 1.5 + y * 0.12) * Math.exp(-((x / 9) ** 2))) * smooth(22, 36, y); else z += 0.9 * Math.exp(-((x / 1.7) ** 2)) * smooth(16, 26, y) + 15 * smooth(44, 82, y) * Math.exp(-((x / 40) ** 2));
    z += o.bump?.(x, y) ?? 0;
    return z - 7 * smooth(1, 1.06, (Math.abs((x - cx) / (w / 2 - 9)) ** 5 + Math.abs((y - cy) / (h / 2 - 9)) ** 5) ** 0.2);
  };
  const at = (x: number, y: number, by = 0): V3 => [x, y, top(x, y) + by];
  const base: Sdf = (x, y, z) => Math.max((z - top(x, y)) * 0.88, -deep - z), solid = rough(o.minus ? cut(base, o.minus) : base, 0.22, 8, 4);
  const axis: V3[] = [[0, 0, 2], [0, 1.5, -14], [0, 1, -30], [0, -6, -50], [0, -14, -deep - 8]], canal = tube(axis, (u) => 3.4 + 4 * smooth(0.25, 0.7, u)), bowel1 = tube(axis, (u) => 8.4 + 5 * smooth(0.25, 0.7, u)), sph = tube(axis.slice(0, 3), (u) => 13.5 + 2.4 * Math.sin(u * 9)), lev = (x: number, y: number, z: number): number => o.shut ? Math.abs(z + 36 - top(x, y) * 0.8 + 2 * noise3(x / 9, y / 9, 1)) - 4.5 : Math.abs(z + 43 + 0.34 * Math.max(0, 30 - Math.hypot(x, y + 4)) - 0.10 * Math.hypot(x, y)) - 3.2;
  const block: Sdf = (x, y, z) => { const k = 1 - 0.0028 * clamp(-z, 0, 90); return (Math.hypot((x - R.c[0]) / (R.a * k), (y - R.c[1]) / (R.b * k)) - 1) * R.a * k * 0.96; };
  const ring = Array.from({ length: 33 }, (_, i): V3 => { const t = Math.PI / 2 + 0.05 + (i / 32) * (2 * Math.PI - 0.1); return at(R.c[0] + Math.cos(t) * R.a, R.c[1] + Math.sin(t) * R.b); });
  const purse = Array.from({ length: 19 }, (_, i): V3 => { const t = Math.PI / 2 + 0.1 + (i / 18) * (2 * Math.PI - 0.2); return at(Math.cos(t) * 11 * 0.9, Math.sin(t) * 11); });
  const far = (o.see ?? h * 0.86) / (2 * Math.tan((11 * Math.PI) / 180)), up = o.prone ? -1 : 1, T: V3 = o.target ?? [0, -2, -6], S = o.shut;
  const bed = rough(ellipsoid([0, -4, -deep + 6], [74, 62, 46]), 1.6, 17, 3), bound = { lo: [R.c[0] - R.a - 11, R.c[1] - R.b - 11, -deep] as V3, hi: [R.c[0] + R.a + 11, R.c[1] + R.b + 11, 14] as V3 };
  const field: FieldSpec = {
    view: "open", size, camera: { at: [T[0], T[1] - up * far * 0.2, T[2] + far], target: T, up: [0, up, 0], fov: 22 },
    volumes: [
      { id: "skin", name: n("the skin and fat of the perineum", "会阴皮肤及皮下脂肪"), solid, lo: [cx - w / 2, cy - h / 2, -deep - 3], hi: [cx + w / 2, cy + h / 2, 34], h: o.vox ?? 1.75, layers: [...(o.layers ?? []), ...(anus ? [{ kind: "bowel-lining", in: canal }, { kind: "bowel-anal", in: (x: number, y: number, z: number) => Math.max(Math.hypot(x / 0.86, y) - 12.5 - 3 * noise3(x / 6, y / 6, 1), top(x, y) - z - 2.6) }, { kind: "bowel-halo", in: (x: number, y: number, z: number) => Math.max(Math.hypot(x / 0.86, y) - 19 - 6 * noise3(x / 8, y / 8, 3), top(x, y) - z - 2.6) }] : []), ...(o.female ? [{ kind: "bowel-halo", in: (x: number, y: number, z: number) => Math.max(Math.abs(x) - 13 * smooth(19, 38, y) ** 0.7 + 0.8 * noise3(x / 5, y / 5, 7), 20 - y, top(x, y) - z - 2.6) }] : []), { kind: "skin", in: (x, y, z) => top(x, y) - z - 2.6 }, ...(anus ? [...(o.female ? [] : [{ kind: "bowel-band", in: bowel1 }]), { kind: "bowel-sphincter", in: sph }] : []), { kind: "bowel-levator", in: lev }, { kind: "fat" }] },
      { id: "beyond", name: n("the pelvis beyond", "盆腔深部"), solid: (x, y, z) => Math.max(-bed(x, y, z), z + deep + 1, bed(x, y, z) - 9), lo: [-84, -76, -deep - 54], hi: [84, 68, -deep + 3], h: 3, moves: 0.1, still: true, layers: [{ kind: "bowel-presacral", in: (_x, y) => y + 14 }, { kind: "fatVeil", in: patches(17, 0.12, 6) }, { kind: "thinPeritoneum" }] },
      ...(o.volumes ?? []),
    ],
    slits: [
      ...(S ? [{ id: "wound", name: n("the perineal wound", "会阴切口"), path: [0, 0.25, 0.5, 0.75, 1].map((k): V3 => at(0, S[0] + (S[1] - S[0]) * k)), out: [0, 0, 1] as V3, depth: 46, max: 25, in: ["skin"], open: true, thread: "silk" as const }] : [
        { id: "mouth", name: n("the anal opening", "肛门"), path: [at(0, 5.5), at(0, 0), at(0, -5.5)], out: [0, 0, 1] as V3, depth: 12, max: 5, in: ["skin"], open: true },
        { id: "purse", name: n("the skin round the anus", "肛周皮肤"), path: purse, out: [0, 0, 1] as V3, depth: 1.2, max: 0.1, in: ["skin"], spring: 0, thread: "silk" as const },
        { id: "ring", name: n("an oval round the anus", "绕肛门的梭形切口"), path: ring, out: [0, 0, 1] as V3, depth: 15, max: 9, in: ["skin"], spring: 0.55 },
      ]),
      ...(o.slits ?? []),
    ],
    regions: {
      ...(anus ? {
        moat: { in: "skin", region: (x: number, y: number, z: number): number => { const d = top(x, y) - z, k = 1.6 + 3.4 * smooth(3, 15, d); return Math.max(Math.abs(block(x, y, z) - 0.4 - k) - k, -37 - z, -4 - d); }, ...bound, name: n("the fat on both sides, down to the levators", "两侧坐骨直肠窝脂肪，直至肛提肌") },
        levator: { in: "skin", region: (x: number, y: number, z: number) => Math.max(Math.abs(block(x, y, z) - 3.6) - 4, z + 35), ...bound, name: n("the levators, through into the pelvis", "肛提肌，与盆腔会合") },
      } : {}),
      ...(o.regions ?? {}),
    },
    tubes: o.tubes,
    margins: [...(anus ? [{ id: "block", in: "skin", region: block, lo: bound.lo, hi: bound.hi, width: 3, name: n("the anus and rectum in one piece", "肛管直肠标本") }] : []), ...(o.margins ?? [])],
    props: [...(anus ? [{ id: "pursed", name: n("the purse-string", "荷包缝线"), model: "bowel-purse", at: [0, 0, 0] as V3, dir: [0, 0, 1] as V3, up: [0, 1, 0] as V3, size: 0.55, args: { along: purse.filter((_, i) => i % 1 === 0) } }] : []), ...(o.props ?? [])],
    spots: { anus: at(0, 0), wound: at(0, S ? (S[0] + S[1]) / 2 : -2, S ? -26 : 0), floor: [0, -10, -deep - 20], ...(o.spots ?? {}) },
    drape: { shape: "slot", w: w - 18, h: h - 18, z: -5 }, breathes: [0, 0, 0.4], lo: [cx - w / 2, cy - h / 2, -deep - 30], hi: [cx + w / 2, cy + h / 2, 20],
  };
  return { field, top, at, block };
}
/** The purse-string: bites all round, then the thread drawn tight and the opening closed. */
export const purseGoals = (first: { in?: string; first?: Goal["first"] }, say?: Goal["say"]): Goal[] => [
  { do: "stitch", slit: "purse", n: 8, ...first, say: say ?? n("Run a heavy silk stitch round the anus, bite after bite, and draw it shut", "以粗丝线绕肛门荷包缝合一周，收紧关闭"), then: (t) => { const s = t.field.slit("purse"), m = t.field.slit("mouth"); s.stitches.length = 0; s.sealed = true; m.want = 0; m.sealed = true; t.field.show("pursed"); const q = t.field.props.get("pursed")!; q.phase = q.goalPhase = 1; } },
];

/* ---------------- the bowel's end brought out through the skin ---------------- */

/** The pouch over a stoma: its flange stuck to the skin and the clear bag hanging from it. S: inner width of the flange. */
addProp("bowel-bag", (S, _a, k) => {
  const g = 0.15 + 0.85 * clamp(k, 0, 1), f = (u: number, v: number, up: number): V3 => { const t = u * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), r = S * (0.62 + 0.46 * v), y = s < 0 ? s * r * (1 + 1.5 * v * g) : s * r, x = c * r * (1 + 0.1 * v); return [x, y, S * (0.10 + up * (0.30 * Math.sin(Math.PI * Math.min(1, v * 1.02)) + 0.05 * noise3(x * 0.09, y * 0.06, 2) * v))]; };
  return { parts: [
    p(join(plate(Array.from({ length: 48 }, (_, i): [number, number] => { const t = (i / 48) * 2 * Math.PI, w = Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t))) ** 0.55; return [(Math.cos(t) * S * 0.98) / w, (Math.sin(t) * S * 0.98) / w]; }), S * 0.11, S * 0.02)), "bowel-pouch" as Mat),
    p(join(put(ringOf(S * 0.6, S * 0.045, 60), [0, 0, S * 0.13]), put(ringOf(S * 0.66, S * 0.02, 60), [0, 0, S * 0.17])), "white"),
    p(join(sheet((u, v) => f(u, v, 1), 80, 20), put(sheet((u, v) => { const t = u * 2 * Math.PI, r = S * 0.62 * v; return [Math.cos(t) * r, Math.sin(t) * r, S * (0.12 + 0.46 * Math.sqrt(1 - v * v * 0.92))]; }, 60, 10), [0, 0, 0])), "bowel-pouchclear" as Mat),
  ], live: 0.1 };
});
export interface StomaOf {
  at: [number, number];
  ports: PortAt[];
  size?: number;
  target?: [number, number];
  tense?: number;
  /** Radius of the bowel, and the disc of skin taken. */
  r?: number;
  disc?: number;
  props?: PropSpec[];
  extra?: Parameters<typeof front>[0]["extra"];
  mini?: Parameters<typeof front>[0]["mini"];
}
/** The skin with the place for the stoma, and all that is made there: disc out, muscle split, end drawn up, trimmed, turned back and sewn. */
export function stoma(o: StomaOf): FieldSpec {
  const f = front({ ports: o.ports, size: o.size ?? 150, target: o.target ?? [o.at[0] * 0.8, o.at[1] * 0.8], extra: o.extra, mini: o.mini }), [hx, hy] = o.at, skin = f.volumes[0].solid, on1 = (x: number, y: number): V3 => land(skin, [x, y, 70], [0, 0, -1]), z = on1(hx, hy)[2], r = o.r ?? 12.5, D = o.disc ?? 14, H: V3 = [hx, hy, z];
  f.volumes[0].h = Math.min(f.volumes[0].h, 1.5);
  const path: V3[] = [[hx - 9, hy + 26, z - 62], [hx - 4, hy + 10, z - 40], [hx, hy, z - 18], [hx, hy, z + 4], [hx + 0.5, hy - 0.5, z + 21]], g = large(path, r, { seed: 3, tags: 9, tense: o.tense, long: 0.7 }), lumen = tube([...path.slice(0, 4), [hx + 0.4, hy - 0.4, z + 16]], r * 0.66), open = cut(g.solid, lumen);
  const turned: Sdf = (x, y, q) => { const a = Math.atan2(y - hy, x - hx), d = Math.hypot(x - hx, y - hy), k = 1 + 0.07 * Math.sin(a * 5 + 1) + 0.05 * noise3(Math.cos(a) * 2, Math.sin(a) * 2, 4), u = d / k, h = q - z, ringR = r * 0.72, tubeR = r * 0.55, e = Math.hypot(u - ringR, Math.max(0, h - 7.5), 0) - tubeR; return (Math.max(e, -h - 6) + 0.5 * Math.sin(a * 13 + h * 0.6) * smooth(0, 6, h) * 0.6) * 0.85; };
  const mouth = capsule([hx, hy, z - 6], [hx, hy, z + 18], r * 0.27), circle = Array.from({ length: 27 }, (_, i): V3 => { const a = 1.6 + (i / 26) * 6.2; return on1(hx + Math.cos(a) * (r * 1.27 + 1.6), hy + Math.sin(a) * (r * 1.27 + 1.6)); }), cap = [-1.2, -0.7, -0.2, 0.3, 0.8, 1.2].map((a): V3 => land(g.solid, [hx + Math.sin(a) * r * 0.9, hy, z + 60], [0, 0, -1], 0.1));
  f.volumes.push(
    { id: "within", name: n("the omentum inside", "腹腔内大网膜"), solid: (x, y, q) => q - z + 47 - 3 * fbm3(x / 12, y / 12, 3, 2), lo: [hx - 34, hy - 34, z - 60], hi: [hx + 34, hy + 34, z - 38], h: 2.4, still: true, layers: [{ kind: "omentum" }] },
    { id: "end", name: n("the end of the colon", "近端结肠断端"), solid: open, lo: [hx - 26, hy - 24, z - 62], hi: [hx + 22, hy + 34, z + 40], h: 1.35, hidden: true, layers: [{ kind: "bowel-lining", in: (x, y, q) => lumen(x, y, q) - 1.4 }, ...g.layers.slice(0, -1), { kind: "bowel-coat" }] },
    { id: "bud", name: n("the colostomy", "结肠造口"), solid: cut(turned, mouth, 3), lo: [hx - 22, hy - 22, z - 7], hi: [hx + 22, hy + 22, z + 22], h: 0.95, hidden: true, layers: [{ kind: "bowel-lining" }] },
  );
  f.margins = [
    { id: "disc", in: "wall", region: (x, y, q) => Math.max(Math.hypot(x - hx, y - hy) - D, z - 14.5 - q), lo: [hx - D - 4, hy - D - 4, z - 17], hi: [hx + D + 4, hy + D + 4, z + 5], width: 2.3, name: n("a disc of skin and fat at the marked place", "标记处圆形皮肤及皮下脂肪") },
    { id: "cap", in: "end", region: (_x, _y, q) => z + 13 - q, lo: [hx - 20, hy - 20, z + 8], hi: [hx + 20, hy + 20, z + 38], width: 1.7, name: n("the stapled end", "钉合的肠管末端") },
  ];
  f.regions = { muscle: { in: "wall", region: (x, y, q) => Math.max(Math.hypot(x - hx, y - hy) - D + 1, z - 40 - q), lo: [hx - D, hy - D, z - 40], hi: [hx + D, hy + D, z - 13], name: n("the front sheath and the muscle under it", "前鞘及其深面肌肉") } };
  f.slits = [...(f.slits ?? []), { id: "skirt", name: n("bowel to skin, all the way round", "肠壁与皮肤一周"), path: circle, out: [0, 0, 1], depth: 1.4, max: 0.4, in: ["wall"], thread: "vicryl" }];
  f.props = [...(f.props ?? []), laidOn("cap-staples", cap), { id: "ostomy", name: n("the stoma bag", "造口袋"), model: "bowel-bag", at: add(H, [0, 0, 1.2]), dir: norm([hx * 0.0012, hy * 0.0005, 1]), up: [0, 1, 0], size: 37 }, ...(o.props ?? [])];
  f.spots = { ...f.spots, site: H, inside: add(H, [0, 0, -20]), tip: add(H, [0, 0, 22]), stomaAt: add(H, [6, -6, 12]) };
  f.lo = [f.lo[0], f.lo[1], Math.min(f.lo[2], z - 60)];
  f.hi = [f.hi[0], f.hi[1], Math.max(f.hi[2], z + 34)];
  return f;
}
const laidOn = (id: string, along: V3[]): PropSpec => ({ id, name: n("the staple line on the end", "末端钉线"), model: "staples", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 0.9, args: { along, out: [0, 0, 1] } });
/** Make the way for it and bring the end up. `view` is the field it is done in. */
export const drawUp = (view: string, o: { split?: Goal["say"]; draw?: Goal["of"]; first?: Goal["first"] } = {}): Goal[] => [
  { do: "sep", in: view, margin: "disc", tool: "scalpel", share: 0.7, ...(o.first ? { first: o.first } : {}) }, { do: "take", margin: "disc", tool: "forceps" },
  { do: "eat", region: "muscle", tool: "bovie", share: 0.6, say: o.split ?? n("Open the front sheath and split the muscle until two fingers pass", "切开前鞘并分开肌肉，至可容两指") },
  { do: "hold", at: "inside", tool: "bowel-lift", s: 2, of: o.draw ?? n("the end of the colon: draw it out, no twist, no pull, its tip pink", "近端结肠断端：无扭转、无张力提出，断端色泽红润"), first: (t) => { const v = t.field.vols.get("end")!; v.pose = [0, 0, -46]; v.poseGoal = [0, 0, -46]; t.field.show("end"); }, then: (t) => { t.field.vols.get("end")!.poseGoal = [0, 0, 0]; t.field.show("cap-staples"); const q = t.field.props.get("cap-staples")!; q.phase = q.goalPhase = 1; } },
];
/** Cut off the staples, turn the edge back and sew it to the skin, then the bag. */
export const mature = (view: string, o: { say?: Goal["say"]; n?: number; bag?: boolean } = {}): Goal[] => [
  { do: "sep", in: view, margin: "cap", tool: "bovie", share: 0.3, say: n("Cut the staple line off the end", "切除末端钉线") }, { do: "take", margin: "cap", tool: "forceps", first: (t) => t.field.show("cap-staples", false) },
  { do: "stitch", slit: "skirt", n: o.n ?? 8, first: (t) => { const f = t.field; f.show("end", false); f.show("bud"); for (const s of f.blood.sources) s.open = 0; }, say: o.say ?? n("Turn the bowel end outward on itself and sew it to the skin all round", "将肠端外翻，与皮肤间断缝合一周") },
  { do: "look", spots: ["stomaAt"], s: 0.9, say: n("Pink, moist, and standing a little above the skin", "造口黏膜红润、湿润，略高出皮肤") },
  ...(o.bag === false ? [] : [{ do: "place", prop: "ostomy", tool: "hand", tol: 5 } as Goal]),
];

/** Loose tissue that may not be touched before its turn, and then may. */
export const ripe = (id: string, on = true) => (t: Theatre): void => { t.field.vols.get(id)!.spec.still = !on; };
