/**
 * Catheter work on the X-ray screen: chest and heart as the C-arm sees them, veins, arteries and chambers that show while
 * dye is in them, valve calcium, wires, leads, sheaths, balloons and valves; and the groin where most of it goes in.
 * x to the picture's right (the patient's left), y towards the head, z towards the operator (front). Millimetres.
 */
import type { Field, FieldSpec, Name, PropSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal, Read } from "../core/goals.ts";
import { blend, both, box, capsule, cut, ellipsoid, grow, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
export { add } from "../core/vec.ts";
import { add, clamp, cross, Curve, dot, lerp3, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import type { Shape } from "../view/gl.ts";
import type { Mat, Part } from "../view/instruments.ts";
import { addProp, type Args } from "../view/props.ts";
import { bed, over, pouch } from "./pocket.ts";
import { n } from "../cases/book.ts";

addTissue("silicone", "cartilage", { a: [0.36, 0.42, 0.47], b: [0.46, 0.52, 0.56], c: [0.3, 0.3, 0.3], under: [0.6, 0.7, 0.8], thin: 0.5, pattern: 6, size: 5, vessels: 0, relief: [0, 0, 0], rough: 0.26, wet: 0.5 });
addTool("injector", "syringe", "Contrast syringe", "造影剂注射器");
addTool("driver-lead", "driver", "Lead clip tool", "导线旋钮夹");
addTool("handle", "catheter", "Delivery handle", "输送系统手柄");

/* ---------------- time: the beating heart and the dye that comes and goes ---------------- */

let T: Theatre | null = null;
interface Puff { a: number; b: number; v: number }
const puffs = new Map<string, Puff>();
/** Call from the case's `start`: what beats and what washes out reads its time from here. */
export const watch = (t: Theatre): void => void ((T = t), puffs.clear());
const beat = (): number => T?.body.beat ?? 0;
/** A place that moves this far with each beat: for the `at` of wires and leads that lie in the heart. */
export function beating(mm: V3, at: V3 = [0, 0, 0]): V3 {
  const a: V3 = [at[0], at[1], at[2]];
  for (const k of [0, 1, 2] as const) Object.defineProperty(a, k, { get: () => at[k] + mm[k] * beat(), enumerable: true });
  return a;
}
/** How full of dye a place is now: `run` names the injection, `delay` when it gets there (s), `tau` how fast it washes out. */
const dyed = (run: string, delay = 0, tau = 2.4) => (): number => {
  const p = puffs.get(run);
  if (!p || !T) return 0;
  const s = T.t - delay, b = Math.max(p.b, p.a + 1.1);
  return s < p.a ? 0 : (1 - Math.exp(-(Math.min(s, b) - p.a) / 0.35)) * Math.exp(-Math.max(0, s - b) / tau);
};
const inTube = new Map<string, () => number>();
const hook = (f: Field): void => {
  for (const [id, t] of f.tubes) {
    const l = inTube.get(id);
    if (l && !Object.getOwnPropertyDescriptor(t, "dye")?.get) Object.defineProperty(t, "dye", { get: l, set: () => undefined, configurable: true });
  }
};
/** Dye by hand: hold to inject. What it fills shows, and washes away. */
export const contrast = (run: string, ml: number, of: Name, o: { say?: Name; in?: string; first?: (t: Theatre) => void; then?: (t: Theatre) => void } = {}): Goal => ({
  do: "inflate", prop: "dye", tool: "injector", label: n("Contrast", "造影剂"), unit: "mL", ok: [ml * 0.8, ml * 1.1], max: ml * 1.5, s: 2, of, in: o.in,
  say: o.say ?? n(`Hold to inject contrast and watch it fill: ${of.en}`, `按住注射造影剂并观察充盈：${of.zh}`),
  first: (t) => { for (const r of run.split(",")) puffs.delete(r); hook(t.field); o.first?.(t); },
  on: (t, v) => { for (const r of run.split(",")) { const p = puffs.get(r); if (v > 0 && !p) puffs.set(r, { a: t.t, b: t.t, v }); else if (p && v > p.v) (p.b = t.t), (p.v = v); } },
  then: o.then,
});
/** The syringe on the screen: nothing to see. */
export const DYE: PropSpec = { id: "dye", model: "cath:nothing", at: [0, 0, 0] };
addProp("cath:nothing", () => ({ parts: [] }));

/* ---------------- drawing for X-rays: how dark, not what colour ---------------- */

const num = (a: Args, k: string, d: number): number => (typeof a[k] === "number" ? (a[k] as number) : d);
/** A round (or oval) bar along a curve, cheaply: `r` or [across `up`, along `up`]. */
export function pipe(c0: V3[] | Curve, r: number | ((u: number) => number), o: { seg?: number; rings?: number; a?: number; b?: number; up?: V3; flat?: number; loop?: boolean } = {}): Shape {
  const c = c0 instanceof Curve ? c0 : new Curve(c0, 10), S = o.seg ?? 8, N = o.rings ?? Math.max(6, c.pts.length * 6), f = typeof r === "number" ? () => r : r, a = o.a ?? 0, b = o.b ?? 1, k = o.flat ?? 1;
  const pos = new Float32Array((N + 1) * S * 3 + 6), nor = new Float32Array(pos.length), idx = new Uint32Array(N * S * 6 + S * 6);
  let ref: V3 | null = null, q = 0;
  for (let i = 0; i <= N; i++) {
    const u = a + ((b - a) * i) / N, p = c.at(u), t = c.tangent(u);
    let e: V3 = o.up ? norm(sub(o.up, mul(t, dot(o.up, t)))) : ref ? norm(sub(ref, mul(t, dot(ref, t)))) : norm(cross(t, Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]));
    ref = e;
    const w = cross(t, e), R = f(i / N);
    for (let j = 0; j < S; j++, q += 3) {
      const x = Math.cos((j / S) * 2 * Math.PI), y = Math.sin((j / S) * 2 * Math.PI), m = norm(add(mul(e, x), mul(w, y / k)));
      for (let z = 0; z < 3; z++) (pos[q + z] = p[z] + R * (e[z] * x + w[z] * y * k)), (nor[q + z] = m[z]);
    }
  }
  let w = 0;
  for (let i = 0; i < N; i++) for (let j = 0; j < S; j++) { const x = i * S + j, y = i * S + ((j + 1) % S); idx[w++] = x; idx[w++] = y; idx[w++] = x + S; idx[w++] = y; idx[w++] = y + S; idx[w++] = x + S; }
  for (const [ring, s, e] of [[0, -1, 0], [N, 1, 1]] as const) {
    const p = c.at(e ? b : a), t = c.tangent(e ? b : a), v = q / 3;
    for (let z = 0; z < 3; z++) (pos[q + z] = p[z]), (nor[q + z] = t[z] * s);
    q += 3;
    for (let j = 0; j < S; j++) { idx[w++] = v; idx[w++] = ring * S + ((j + (e ? 0 : 1)) % S); idx[w++] = ring * S + ((j + (e ? 1 : 0)) % S); }
  }
  return { pos, nor, idx };
}
const join = (...s: Shape[]): Shape => {
  let p = 0, i = 0;
  for (const x of s) (p += x.pos.length), (i += x.idx.length);
  const o = { pos: new Float32Array(p), nor: new Float32Array(p), idx: new Uint32Array(i) };
  p = i = 0;
  for (const x of s) {
    o.pos.set(x.pos, p);
    o.nor.set(x.nor, p);
    for (let k = 0; k < x.idx.length; k++) o.idx[i + k] = x.idx[k] + p / 3;
    p += x.pos.length;
    i += x.idx.length;
  }
  return o;
};
const slab = (c: V3, h: V3): Shape => {
  const pos: number[] = [], nor: number[] = [], idx: number[] = [];
  for (const k of [0, 1, 2]) for (const s of [-1, 1]) {
    const a = (k + 1) % 3, b = (k + 2) % 3, q = pos.length / 3;
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p: V3 = [0, 0, 0], m: V3 = [0, 0, 0]; p[k] = c[k] + s * h[k]; p[a] = c[a] + x * h[a]; p[b] = c[b] + y * h[b]; m[k] = s; pos.push(...p); nor.push(...m); }
    s > 0 ? idx.push(q, q + 1, q + 2, q, q + 2, q + 3) : idx.push(q, q + 2, q + 1, q, q + 3, q + 2);
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx) };
};
const bulk = (s: Shape): [number, number] => {
  let v = 0, a = 0;
  const P = s.pos, N = s.nor, I = s.idx;
  for (let i = 0; i < I.length; i += 3) {
    const p = I[i] * 3, q = I[i + 1] * 3, r = I[i + 2] * 3, ux = P[q] - P[p], uy = P[q + 1] - P[p + 1], uz = P[q + 2] - P[p + 2], vx = P[r] - P[p], vy = P[r + 1] - P[p + 1], vz = P[r + 2] - P[p + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, k = x * (N[p] + N[q] + N[r]) + y * (N[p + 1] + N[q + 1] + N[r + 1]) + z * (N[p + 2] + N[q + 2] + N[r + 2]) < 0 ? -1 : 1;
    v += (k * (P[p] * x + P[p + 1] * y + P[p + 2] * z)) / 6;
    a += Math.hypot(x, y, z) / 2;
  }
  return [v, a];
};
/**
 * One thing on the screen, as dark as wanted: `x` is the optical depth looking square on to it (0.1 a rib, 0.7 a wire,
 * 2 metal). The stage works darkness out from a part's mean thickness, so a slab behind the eye makes up the difference.
 */
export function shade(s: Shape, x: number, unit: number): Part {
  const H = (x * unit) / (2 * 0.05), [v, a] = bulk(s), now = (1.7 * Math.abs(v)) / Math.max(a, 1e-6), far: V3 = [0, 0, 1e5];
  let extra: Shape;
  if (H <= now) extra = slab(far, [Math.sqrt((a * (now / Math.max(H, 0.11) - 1)) / 8), Math.sqrt((a * (now / Math.max(H, 0.11) - 1)) / 8), 0]);
  else {
    let lo = 0, hi = 1e4;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; (1.7 * (Math.abs(v) + 8 * m ** 3)) / (a + 24 * m * m) < H ? (lo = m) : (hi = m); }
    extra = slab([0, 0, 0], [hi, hi, hi]);
    for (let i = 2; i < extra.pos.length; i += 3) extra.pos[i] += v < 0 ? -1e5 : 1e5;
  }
  return { s: join(s, extra), m: "white" };
}

/* ---------------- the chest ---------------- */

const DISC = 26;
/** Vertebrae, ribs and collar bones, with the cortex that gives them their lines. */
addProp("cath:bones", (_s, a) => {
  const y0 = num(a, "y0", -130), y1 = num(a, "y1", 130), U = num(a, "unit", 2), body: Shape[] = [], plate: Shape[] = [], ped: Shape[] = [], tp: Shape[] = [], rib: Shape[] = [], edge: Shape[] = [], col: Shape[] = [];
  for (let k = -9; k < 8; k++) {
    const y = k * DISC + 9, w = 16 + clamp(-y * 0.022, -2.5, 4.5), h = 10.9 + clamp(-y * 0.008, -0.6, 1.6);
    if (y < y0 - 14 || y > y1 + 14) continue;
    // a body with a waist, seen as a pale block between two dark lines
    const ring = Array.from({ length: 7 }, (_, i): V3 => [0, y - h + (2 * h * i) / 6, -58]);
    body.push(pipe(ring, (u) => w * (0.9 + 0.1 * (2 * u - 1) ** 2), { seg: 20, rings: 8, flat: 0.86, up: [1, 0, 0] }));
    for (const s of [-1, 1]) {
      plate.push(pipe([[-w * 0.94, y + s * (h - 0.3), -48], [0, y + s * (h - 1.1), -46], [w * 0.94, y + s * (h - 0.3), -48]], 0.62, { seg: 6, rings: 12 }));
      plate.push(pipe([[s * w * 0.99, y - h, -52], [s * w * 0.88, y, -52], [s * w * 0.99, y + h, -52]], 0.5, { seg: 6, rings: 12 }));
      const cx = s * w * 0.6, L = Array.from({ length: 13 }, (_, i): V3 => [cx + Math.cos((i / 12) * 6.283) * 2.7, y + 3.4 + Math.sin((i / 12) * 6.283) * 4.6, -76]);
      ped.push(pipe(L, 0.7, { seg: 6, rings: 26 }));
      tp.push(pipe([[s * w * 0.6, y + 2, -80], [s * w * 1.3, y + 4, -86], [s * w * 1.95, y + 7, -90]], (u) => 4.4 - 1.2 * u, { seg: 8, rings: 8 }));
    }
    ped.push(pipe(Array.from({ length: 13 }, (_, i): V3 => { const t = (i / 12) * 6.283; return [Math.sin(t) * (2.1 + 0.9 * Math.cos(t + Math.PI)), y - 9 + Math.cos(t) * 6.2, -100]; }), 0.62, { seg: 6, rings: 26 }));
  }
  for (let y = -238; y < 150; y += DISC) {
    const wide = 112 * smooth(178, 40, y) ** 0.55 + 8;
    if (y < -DISC * 4.6 || y - 60 > y1 || y < y0 - 40) continue;
    for (const s of [-1, 1]) {
      const c = new Curve([[s * 17, y + 12, -76], [s * wide * 0.42, y + 14, -96], [s * wide * 0.76, y + 1, -86], [s * wide * 0.98, y - 20, -46], [s * wide * 1.0, y - 42, 2], [s * wide * 0.86, y - 62, 44], [s * wide * 0.62, y - 72, 66]], 12);
      rib.push(pipe(c, 5.2, { seg: 8, rings: 34, flat: 0.45, up: [0, 1, 0] }));
      for (const e of [-1, 1]) edge.push(pipe(Array.from({ length: 16 }, (_, i): V3 => { const p = c.at(i / 15); return [p[0], p[1] + e * 4.7, p[2]]; }), 0.62, { seg: 5, rings: 34 }));
    }
  }
  if (a.collar !== false && y1 > 92)
    for (const s of [-1, 1]) {
      const c = new Curve([[s * 15, 92, 62], [s * 38, 99, 66], [s * 66, 108, 52], [s * 96, 116, 34], [s * 126, 118, 26]], 12);
      col.push(pipe(c, (u) => 7 - 2.4 * Math.sin(u * Math.PI), { seg: 10, rings: 30 }));
      for (const e of [-1, 1]) edge.push(pipe(Array.from({ length: 14 }, (_, i): V3 => { const u = i / 13, p = c.at(u); return [p[0], p[1] + e * (6.6 - 2.4 * Math.sin(u * Math.PI)), p[2]]; }), 0.62, { seg: 5, rings: 30 }));
    }
  const k = num(a, "k", 1), out: Part[] = [];
  for (const [s, x] of [[body, 0.24], [plate, 0.13], [ped, 0.2], [tp, 0.1], [rib, 0.125], [edge, 0.085], [col, 0.25]] as const) if (s.length) out.push(shade(join(...s), x * k, U));
  return { parts: out };
});
/** Vessels branching out from the hila, and the sheen of small ones between. */
addProp("cath:lungs", (_s, a) => {
  const U = num(a, "unit", 2), big: Shape[] = [], small: Shape[] = [];
  let seed = 7;
  const r = (): number => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const grow2 = (p: V3, d: V3, R: number, L: number, s: number): void => {
    if (R < 0.42 || p[0] * s > 108 || p[1] > 118 || p[1] < -78) return;
    const q = mad(p, d, L), m = add(lerp3(p, q, 0.5), [(r() - 0.5) * L * 0.2, (r() - 0.5) * L * 0.2, 0]);
    (R > 1.3 ? big : small).push(pipe([p, m, q], (u) => R * (1 - 0.2 * u), { seg: 7, rings: 6 }));
    const turn = (x: number): V3 => norm([d[0] * Math.cos(x) - d[1] * Math.sin(x), d[0] * Math.sin(x) + d[1] * Math.cos(x), d[2] + (r() - 0.5) * 0.5]);
    grow2(q, turn((0.12 + 0.25 * r()) * (r() < 0.5 ? -1 : 1)), R * 0.84, L * 0.95, s);
    if (r() < 0.8) grow2(q, turn((0.5 + 0.4 * r()) * (r() < 0.5 ? -1 : 1)), R * 0.6, L * 0.8, s);
  };
  for (const s of [-1, 1]) for (const g of [1.35, 0.95, 0.5, 0.05, -0.4, -0.85, -1.25]) grow2([s * (s < 0 ? 34 : 38), (s < 0 ? 12 : 20) + g * 10, -14 + 8 * Math.sin(g * 3)], norm([s * Math.cos(g), Math.sin(g), (r() - 0.5) * 0.7]), 2.9 - 0.4 * r(), 15 + 5 * r(), s);
  return { parts: [shade(join(...big), 0.11, U), shade(join(...small), 0.055, U)] };
});
/** Stickers of the ECG and the probe of an echo down the gullet. */
addProp("cath:onskin", (_s, a) => {
  const U = num(a, "unit", 2), wires: Shape[] = [], studs: Shape[] = [];
  for (const q of (a.dots as V3[]) ?? []) {
    studs.push(pipe([[q[0], q[1], q[2] - 1.2], [q[0], q[1], q[2] + 1.2]], 4.6, { seg: 18, rings: 2 }));
    wires.push(pipe([[q[0], q[1], q[2]], [q[0] + Math.sign(q[0]) * 14, q[1] - 26, q[2] + 2], [q[0] + Math.sign(q[0]) * 10, q[1] - 70, q[2] + 2], [q[0] + Math.sign(q[0]) * 30, q[1] - 150, q[2]]], 0.55, { rings: 40 }));
  }
  return { parts: studs.length ? [shade(join(...studs), 0.42, U), shade(join(...wires), 0.3, U)] : [] };
});
addProp("cath:toe", (_s, a) => {
  const U = num(a, "unit", 2), y = num(a, "tip", 6), c = new Curve([[8, 190, -44], [6, 120, -42], [7, 60, -40], [9, y + 26, -38], [10, y, -36]], 12);
  return { parts: [shade(pipe(c, 4.6, { seg: 12, rings: 50 }), 0.42, U), shade(join(...Array.from({ length: 34 }, (_, i) => pipe([c.at(0.12 + i * 0.019), c.at(0.12 + i * 0.019 + 0.009)], 4.1, { seg: 10, rings: 2 }))), 0.3, U), shade(pipe(c, (u) => 6.4 - 1.5 * Math.max(0, u * 6 - 5), { seg: 14, rings: 12, a: 0.83, b: 1 }), 0.9, U)] };
});

export interface Chest {
  size: number;
  /** The part of the body in the picture: middle and half height, half width. */
  y0?: number;
  y1?: number;
  half?: number;
  /** Heart size against normal, and how far it squeezes (mm). */
  big?: number;
  beats?: number;
  /** A right atrium swollen to this share of normal. */
  ra?: number;
}
/** The left ventricle's own room, in the heart's own place: from the valve down to the apex. */
export const lvRoom = (k = 1): Sdf => blend(12 * k, capsule([14, -4, -6], [50 * k, -36 * k, 4], 17 * k, 11 * k), capsule([8, 4, -3], [22, -12, -4], 12, 16 * k));
export const rvRoom = (k = 1): Sdf => cut(blend(14, ellipsoid([4, -24, 20], [27, 20, 19]), capsule([10, -24, 24], [42 * k, -37 * k, 25], 15, 8.5), capsule([14, -10, 28], [13, 30, 25], 13, 11)), grow(lvRoom(k), 9.5), 5);
export const raRoom = (k = 1): Sdf => blend(10, ellipsoid([-30 - 4 * (k - 1), -7, 0], [22 * k, 31 * k, 24 * k]), ellipsoid([-14, 16, 20], [11, 12, 9]));
/** Soft tissue with the lungs taken out, the heart's shadow, and a film of bone over it (props). */
export function chest(o: Chest): { volumes: VolSpec[]; props: PropSpec[] } {
  const U = o.size / 100, y0 = o.y0 ?? -130, y1 = o.y1 ?? 130, w = o.half ?? 150, k = o.big ?? 1;
  const wall = both(ellipsoid([0, 0, -14], [182, 460, 108]), box([0, (y0 + y1) / 2, -14], [w, (y1 - y0) / 2, 120], 1));
  const domeR = ellipsoid([-56, -131, -4], [74, 80, 104]), domeL = ellipsoid([70, -139, -4], [74, 78, 104]);
  const lungR = cut(both(ellipsoid([-60, 6, -16], [51, 124, 86]), (x, y) => x + 6 + 5 * Math.sin(y * 0.03)), domeR, 6), lungL = cut(both(ellipsoid([64, 6, -16], [50, 124, 86]), (x, y) => 9 + 4 * Math.sin(y * 0.024 + 1) - x), domeL, 6);
  const air = both(ellipsoid([78, -98, 6], [30, 17, 34]), (_x, y) => -(y + 112)); // the gas in the stomach
  const heart = blend(22, ellipsoid([-18 - 10 * ((o.ra ?? 1) - 1), -8, 0], [32 * (o.ra ?? 1), 40, 32]), grow(lvRoom(k), 11), ellipsoid([12, -20, 20], [37 * k, 35 * k, 24]), ellipsoid([20, 34, 8], [19, 20, 18]));
  const vessels = blend(12, tube([[-4, 8, 2], [-12, 34, 6], [-16, 58, 6], [-10, 82, -4], [8, 94, -20], [24, 86, -38], [30, 64, -48], [29, 20, -52], [24, -60, -52], [16, -170, -50]], 13.5), tube([[-29, 24, -8], [-30, 60, -10], [-27, 96, -8]], 11), tube([[18, 38, 8], [26, 48, -6], [38, 46, -20], [58, 34, -24]], (u) => 12 - 7 * u));
  const b = (s: Sdf): Sdf => both(s, box([0, (y0 + y1) / 2, -14], [w, (y1 - y0) / 2, 120], 1));
  return {
    volumes: [
      { id: "body", solid: cut(cut(wall, union(lungR, lungL), 5), air, 4), lo: [-w - 5, y0 - 5, -128], hi: [w + 5, y1 + 5, 100], h: 4.4, moves: 0, still: true, xray: true, layers: [{ kind: "muscle" }], mu: 0.0054 * U },
      { id: "heart", name: n("the heart", "心脏"), solid: rough(b(heart), 0.8, 26, 1), lo: [-74, Math.max(y0 - 4, -72), -50], hi: [88, Math.min(y1 + 4, 70), 60], h: 2.8, moves: 0, still: true, beats: o.beats ?? 2.6, xray: true, layers: [{ kind: "heart" }], mu: 0.0088 * U },
      { id: "vessels", solid: b(vessels), lo: [-50, y0 - 4, -72], hi: [62, y1 + 4, 28], h: 3, moves: 0, still: true, xray: true, layers: [{ kind: "artery" }], mu: 0.0088 * U },
    ],
    props: [
      { id: "bones", model: "cath:bones", at: [0, 0, 0], up: [0, 1, 0], shown: true, args: { unit: U, y0, y1 } },
      { id: "lungs", model: "cath:lungs", at: [0, 0, 0], up: [0, 1, 0], shown: true, args: { unit: U } },
      DYE,
    ],
  };
}
/** The C-arm: turned `lao` degrees to the patient's left (minus: right, RAO) and `cranial` degrees up. */
export const carm = (size: number, target: V3, lao = 0, cranial = 0): Pick<FieldSpec, "view" | "size" | "camera" | "lo" | "hi"> => {
  const a = (lao * Math.PI) / 180, c = (cranial * Math.PI) / 180, far = 660;
  return { view: "xray", size, camera: { at: add(target, [far * Math.sin(a) * Math.cos(c), far * Math.sin(c), far * Math.cos(a) * Math.cos(c)]), target, up: [0, 1, 0], fov: (2 * Math.atan(size / 2 / far) * 180) / Math.PI }, lo: [target[0] - size * 0.6, target[1] - size * 0.6, -90], hi: [target[0] + size * 0.6, target[1] + size * 0.6, 80] };
};

/* ---------------- veins, arteries, chambers ---------------- */

/** Where things run, all in the same body. */
const V0: V3 = [4, 6, 0], OUT = norm([-0.42, 0.88, 0.16]);
export const AT = {
  /** Middle of the aortic valve's ring, and the way out of it. */
  valve: V0, out: OUT,
  apexLV: [46, -34, 3] as V3, apexRV: [44, -40, 25] as V3,
};
const V = V0;
/** So many mm up (or down) the axis of the root. */
export const up1 = (mm: number): V3 => mad(V0, OUT, mm);
/** The aorta from its valve over the arch and down to the groin side of the picture. */
export const AORTA: V3[] = [V, up1(12), up1(26), [-13, 46, 7], [-15, 62, 5], [-9, 80, -4], [6, 91, -19], [21, 86, -35], [29, 68, -46], [30, 40, -50], [28, 0, -52], [25, -50, -52], [20, -110, -50], [15, -190, -46]];
export const DESCENDING: V3[] = AORTA.slice(8);
export const SVC: V3[] = [[-24, 84, 2], [-28, 62, -4], [-30, 42, -8], [-30, 22, -7]];
export const IVC: V3[] = [[-20, -190, -30], [-20, -130, -26], [-23, -80, -18], [-28, -44, -10], [-30, -24, -4]];
export const LEFT_VEIN: V3[] = [[130, 92, 34], [104, 97, 34], [80, 97, 34], [56, 92, 32], [30, 86, 26], [4, 82, 14], [-14, 78, 6], ...SVC.slice(1)];
export const RIGHT_VEIN: V3[] = [[-134, 92, 34], [-108, 97, 34], [-84, 97, 34], [-58, 92, 30], [-38, 88, 16], [-28, 76, 4], ...SVC.slice(1)];
export const RIGHT_NECK: V3[] = [[-46, 190, 6], [-40, 140, 12], [-34, 108, 10], [-28, 80, 2], ...SVC.slice(1)];
/** From the right wrist to the root: under the collar bone, the first branch of the arch, down the ascending aorta. */
export const RADIAL: V3[] = [[-150, 70, 20], [-112, 98, 16], [-74, 106, 4], [-42, 104, -8], [-24, 96, -8], [-13, 80, -2], [-13, 60, 5], [-12, 40, 8]];
/** Down into the ventricles. */
export const RV_APEX: V3[] = [[-26, 2, 4], [-14, -14, 14], [4, -24, 21], [24, -31, 25], [42, -37, 25]];
export const RV_SEPTUM: V3[] = [[-26, 2, 4], [-16, -16, 15], [-2, -28, 24], [12, -29, 30], [21, -18, 30], [26, -9, 23]];
export const RA_WALL: V3[] = [[-32, 0, 0], [-29, -14, 8], [-20, -10, 17], [-15, 6, 22], [-13, 19, 25]];
/** Across the aortic valve from above, and curled in the ventricle. */
export const INTO_LV: V3[] = [up1(0), up1(-15), up1(-30), [30, -32, -2], [42, -35, 3], [47, -27, 8], [40, -17, 8], [30, -19, 5]];
/** The stiff wire from the groin: it rides the outer side of the arch and lies straight through the root. */
export const RAIL: V3[] = [[15, -190, -46], [21, -110, -50], [26, -50, -52], [29, 0, -52], [32, 40, -50], [32, 68, -46], [26, 88, -35], [12, 100, -21], [-6, 97, -9], [-19, 82, 3], up1(62), up1(42), up1(20), ...INTO_LV];
/** How far along a way (0–1) it comes nearest a place. */
export const share = (way: V3[], p: V3): number => new Curve(way, 12).nearest(p).u;

/** A vessel that shows only while its own dye runs through. */
export function lumen(id: string, name: [string, string], pts: V3[], r: TubeSpec["r"], o: { run?: string; delay?: number; tau?: number; x?: number; flow?: "artery" | "vein"; lo?: number } = {}): TubeSpec {
  const l = dyed(o.run ?? id, o.delay ?? 0, o.tau ?? 2.4), k = o.x ?? 1;
  inTube.set(id, () => (o.lo ?? 0) + k * l());
  return { id, name: n(...name), kind: o.flow ?? "artery", pts, r, flow: o.flow ?? "artery", moves: 0, lumen: true };
}
/** A room of the heart that fills with dye. `x`: how dark a full 40 mm of it is. */
export function room(id: string, name: [string, string], solid: Sdf, lo: V3, hi: V3, U: number, o: { run?: string; delay?: number; tau?: number; x?: number; beats?: number; h?: number; amp?: number } = {}): VolSpec {
  const l = dyed(o.run ?? id, o.delay ?? 0, o.tau ?? 2.6), mu = ((o.x ?? 0.9) / 40) * U;
  return { id, name: n(...name), solid: rough(solid, o.amp ?? 1.3, 8, 3), lo, hi, h: o.h ?? 1.9, moves: 0, still: true, xray: true, beats: o.beats ?? 4, layers: [{ kind: "heart" }], get mu() { return mu * l(); } };
}
const BOX: Record<string, [V3, V3]> = { ra: [[-74, -60, -34], [6, 44, 34]], rv: [[-30, -56, -6], [62, 50, 46]], lv: [[-14, -58, -34], [70, 26, 32]] };
export const ra = (U: number, k = 1, o = {}): VolSpec => room("ra", ["the right atrium", "右心房"], raRoom(k), k > 1 ? mad(BOX.ra[0], [-14, -14, -8], (k - 1) * 2) : BOX.ra[0], k > 1 ? mad(BOX.ra[1], [4, 12, 8], (k - 1) * 2) : BOX.ra[1], U, { beats: 2, ...o });
export const rv = (U: number, k = 1, o = {}): VolSpec => room("rv", ["the right ventricle", "右心室"], rvRoom(k), BOX.rv[0], BOX.rv[1], U, { amp: 2.2, ...o });
export const lv = (U: number, k = 1, o = {}): VolSpec => room("lv", ["the left ventricle", "左心室"], cut(lvRoom(k), below(V, AT.out, 2)), BOX.lv[0], BOX.lv[1], U, { amp: 2, ...o });
const below = (p: V3, m: V3, mm: number): Sdf => (x, y, z) => -((x - p[0]) * m[0] + (y - p[1]) * m[1] + (z - p[2]) * m[2]) - mm;

/* across the axis of the root: towards the left main, and square to that */
const e1 = norm(sub([0.86, 0.3, -0.42] as V3, mul(AT.out, dot([0.86, 0.3, -0.42], AT.out)))), e2 = cross(AT.out, e1);
const cusp = (k: number, r: number, h: number): V3 => { const a = (k * 2 * Math.PI) / 3; return add(up1(h), add(mul(e1, Math.cos(a) * r), mul(e2, Math.sin(a) * r))); };
/** The root filled with dye: three pockets over the ring, the waist above them, the tube going up. `shut`: the leaves hold, or let it through into the ventricle. */
export function root(U: number, o: { k?: number; x?: number } = {}): VolSpec {
  const k = o.k ?? 1, s = blend(4, ...[0, 1, 2].map((i) => ellipsoid(cusp(i, 7.6 * k, 8.5), [10.2 * k, 10, 10.2 * k])), capsule(up1(14), up1(24), 12.6 * k, 12.4 * k), tube([up1(18), up1(30), ...AORTA.slice(3, 12)], (u) => (13 + 1.6 * smooth(0, 0.14, u) - 3.4 * smooth(0.3, 0.8, u)) * k));
  const leaves = union(...[0, 1, 2].map((i) => { const a = ((i + 0.5) * 2 * Math.PI) / 3, d = add(mul(e1, Math.cos(a)), mul(e2, Math.sin(a))); return capsule(mad(up1(13), d, 13 * k), up1(10), 0.9); }));
  return room("root", ["the aortic root", "主动脉根部"], cut(both(s, union(below(V, AT.out, -0.5), (_x, _y, z) => z + 32)), leaves, 1), [-44, -92, -70], [54, 114, 30], U, { h: 1.6, x: o.x ?? 1.15, beats: 0, amp: 0.3, tau: 1.7 });
}
/** Ostia and branches of both coronaries; they fill just after the root. */
export function coronaries(): TubeSpec[] {
  const L = cusp(0, 15.5, 15), R = add(cusp(2, 15, 15), [0, 0, 1]), q = { run: "root", tau: 2.6 }, w: [string, string] = ["a coronary artery", "冠状动脉"], t = (r0: number, r1: number) => (u: number): number => r0 + (r1 - r0) * u;
  const c = (id: string, p: V3[], a: number, b: number, d: number): TubeSpec => lumen(id, w, p, t(a, b), { ...q, delay: d, x: 0.95 });
  const M = add(L, [9, 2, -1]);
  return [
    c("lad", [L, add(L, [5, 2.4, 0.5]), [30, 25.5, 6], [38, 23, 15], [47, 12, 24], [56, -8, 27], [59, -28, 22], [57, -46, 12]], 2.4, 0.7, 0.3), c("d1", [[47, 12, 24], [58, 4, 18], [68, -14, 6]], 1.1, 0.5, 0.6), c("s1", [[41, 18, 20], [36, 4, 18], [33, -10, 14]], 0.7, 0.4, 0.6),
    c("lcx", [M, [36, 18, -16], [44, 6, -28], [46, -10, -32], [38, -26, -32]], 1.8, 0.8, 0.35), c("om", [[45, 2, -29], [56, -10, -22], [62, -28, -10]], 1.2, 0.5, 0.6),
    c("rca", [R, add(R, [-9, 1, 6]), [-34, 8, 24], [-38, -14, 24], [-30, -36, 12], [-12, -46, -6], [6, -46, -16], [24, -44, -14]], 2.0, 0.8, 0.3), c("rv1", [[-36, 0, 25], [-22, -16, 36], [-6, -30, 40]], 0.9, 0.45, 0.6),
  ];
}
/** Lumps of calcium on the leaves and round the ring: how the valve is seen before any dye. */
export function calcium(U: number, o: { heavy?: number; two?: boolean; seed?: number; x?: number } = {}): VolSpec {
  const s: Sdf[] = [], m = o.two ? 2 : 3, w = o.heavy ?? 1;
  let q = o.seed ?? 11;
  const r = (): number => ((q = (q * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 22; i++) { const a = ((i % m) + (r() - 0.5) * 0.62) * ((2 * Math.PI) / m) + 0.4, d = 3 + 9.5 * Math.sqrt(r()), h = 3 + 8 * r() * (d / 12), g = (1.1 + 1.9 * r()) * w; s.push(ellipsoid(add(up1(h), add(mul(e1, Math.cos(a) * d), mul(e2, Math.sin(a) * d))), [g * (0.8 + 0.8 * r()), g * (0.7 + 0.5 * r()), g])); }
  for (let i = 0; i < 9; i++) { const a = r() * 6.28; s.push(sphere(add(up1(1.5 * r()), add(mul(e1, Math.cos(a) * 13), mul(e2, Math.sin(a) * 13))), (0.9 + r()) * w)); }
  return { id: "calcium", name: n("the calcium on the aortic valve", "主动脉瓣钙化"), solid: rough(union(...s), 0.7, 2.4, 5), lo: [-18, -12, -20], hi: [26, 30, 20], h: 0.75, moves: 0, still: true, xray: true, beats: 1.6, layers: [{ kind: "calcium" }], mu: ((o.x ?? 0.42) / 5) * U };
}

/* ---------------- what is passed along them ---------------- */

/** One stretch of a wire, lead or catheter: from `a` to `b` mm behind its tip (`b` may be Infinity), radius, darkness; `ring`: turns of a coil every so many mm. */
interface Seg { a: number; b: number; r: number; x: number; ring?: number; to?: number }
const KINDS: Record<string, Seg[]> = {
  wire: [{ a: 0, b: 30, r: 0.45, x: 0.5 }, { a: 30, b: Infinity, r: 0.45, x: 0.85 }],
  stiff: [{ a: 0, b: 26, r: 0.45, x: 0.7 }, { a: 26, b: Infinity, r: 0.52, x: 1.5 }],
  pigtail: [{ a: 0, b: Infinity, r: 0.95, x: 0.42 }, { a: 14, b: 15.6, r: 1.1, x: 0.9 }],
  catheter: [{ a: 0, b: Infinity, r: 1.0, x: 0.46 }, { a: 0.5, b: 2.2, r: 1.1, x: 0.95 }],
  pacewire: [{ a: 0, b: Infinity, r: 0.85, x: 0.5 }, { a: 0, b: 2, r: 1.15, x: 1.7 }, { a: 10, b: 12.4, r: 1.1, x: 1.6 }],
  sheath: [{ a: 0, b: Infinity, r: 2.3, x: 0.24 }, { a: 0.6, b: 2.4, r: 2.4, x: 0.9 }],
  "sheath-big": [{ a: 0, b: Infinity, r: 4.2, x: 0.30 }, { a: 0, b: Infinity, r: 3.9, x: 0.16, ring: 2.2 }, { a: 0.8, b: 3, r: 4.3, x: 1.1 }],
  dilator: [{ a: 0, b: 16, r: 0.8, to: 3.2, x: 0.34 }, { a: 16, b: Infinity, r: 3.2, x: 0.36 }],
  lead: [{ a: 0, b: Infinity, r: 1.0, x: 0.36 }, { a: 2, b: Infinity, r: 0.5, x: 0.5 }, { a: -1.6, b: 0.4, r: 0.55, x: 1.3, ring: 0.6 }, { a: 0.4, b: 2.4, r: 1.15, x: 1.7 }, { a: 11, b: 14, r: 1.15, x: 1.7 }],
  icd: [{ a: 0, b: Infinity, r: 1.35, x: 0.4 }, { a: 2, b: Infinity, r: 0.75, x: 0.45 }, { a: -1.8, b: 0.3, r: 0.6, x: 1.4, ring: 0.65 }, { a: 0.3, b: 2.4, r: 1.35, x: 1.7 }, { a: 8, b: 10.6, r: 1.45, x: 1.7 }, { a: 13, b: 70, r: 1.45, x: 1.05 }, { a: 13, b: 70, r: 1.5, x: 0.55, ring: 1.5 }],
  tall: [{ a: 0, b: 21, r: 0.9, to: 2.9, x: 0.34 }, { a: 21, b: 98, r: 3.1, x: 0.5 }, { a: 21, b: 23, r: 3.25, x: 1.2 }, { a: 24, b: 74, r: 2.5, x: 0.7 }, { a: 24, b: 74, r: 2.6, x: 0.4, ring: 2.6 }, { a: 98, b: Infinity, r: 2.1, x: 0.5 }],
  low: [{ a: 0, b: 21, r: 0.9, to: 3.4, x: 0.34 }, { a: 21, b: 68, r: 3.6, x: 0.5 }, { a: 21, b: 23, r: 3.75, x: 1.2 }, { a: 24, b: 48, r: 3.0, x: 0.7 }, { a: 24, b: 48, r: 3.1, x: 0.4, ring: 2.6 }, { a: 68, b: Infinity, r: 2.6, x: 0.5 }],
  "tall-empty": [{ a: 0, b: 21, r: 0.9, to: 2.9, x: 0.34 }, { a: 21, b: 98, r: 3.1, x: 0.5 }, { a: 21, b: 23, r: 3.25, x: 1.2 }, { a: 98, b: Infinity, r: 2.1, x: 0.5 }],
  shaft: [{ a: 0, b: Infinity, r: 2.1, x: 0.5 }],
  "dual-gone": [{ a: 0, b: 250, r: 1.35, x: 0.4 }, { a: 0.3, b: 2.4, r: 1.35, x: 1.7 }, { a: 8, b: 10.6, r: 1.45, x: 1.7 }, { a: 13, b: 70, r: 1.45, x: 1.05 }, { a: 13, b: 70, r: 1.5, x: 0.55, ring: 1.5 }],
  limb: [{ a: 0, b: Infinity, r: 1.35, x: 0.4 }, { a: 2, b: Infinity, r: 0.75, x: 0.4 }, { a: 158, b: 234, r: 1.45, x: 0.95 }, { a: 158, b: 234, r: 1.5, x: 0.55, ring: 1.9 }],
  "coil-loose": [{ a: 0, b: Infinity, r: 0.34, x: 0.9 }],
  "balloon-shaft": [{ a: 0, b: Infinity, r: 1.3, x: 0.42 }],
  stylet: [{ a: 0, b: Infinity, r: 0.36, x: 0.9 }],
  "micra-system": [{ a: 0, b: 30, r: 4.0, x: 0.32 }, { a: 0, b: 1.4, r: 4.15, x: 0.8 }, { a: 30, b: 34, r: 3.4, x: 1.2 }, { a: 34, b: Infinity, r: 2.5, x: 0.5 }, { a: 34, b: Infinity, r: 2.4, x: 0.22, ring: 2 }, { a: 5, b: 8, r: 3.2, x: 1.3 }, { a: 8, b: 27, r: 3.3, x: 1.9 }, { a: 27, b: 30, r: 2.2, x: 1.2 }],
  "micra-empty": [{ a: 0, b: 30, r: 4.0, x: 0.32 }, { a: 0, b: 1.4, r: 4.15, x: 0.8 }, { a: 30, b: 34, r: 3.4, x: 1.2 }, { a: 34, b: Infinity, r: 2.5, x: 0.5 }, { a: 34, b: Infinity, r: 2.4, x: 0.22, ring: 2 }],
};
KINDS["icd-dual"] = [...KINDS.icd, { a: 116, b: 192, r: 1.45, x: 1.05 }, { a: 116, b: 192, r: 1.5, x: 0.55, ring: 1.5 }];
/** Something new to pass along a vessel. */
export const kind = (id: string, ...s: Seg[]): void => void (KINDS[id] = s);
/** The stretches of a thing whose tip is `tip` mm along a curve. */
function pieces(c: Curve, tip: number, what: string, U: number, thick = 1): Part[] {
  const L = c.length, out: Part[] = [], us = (mm: number): number => clamp((tip - mm) / L, 0, 1);
  for (const s of KINDS[what]) {
    const a = us(s.a), b = us(s.b);
    if (a - b < 0.4 / L) { if (s.a < 0 && tip > 4) { const t = c.tangent(us(0)), p = c.at(us(0)); out.push(shade(pipe([p, mad(p, t, -s.a)], s.r, { seg: 6, rings: 3 }), s.x, U)); } continue; }
    const mm = (a - b) * L;
    if (s.ring) {
      const m = Math.min(160, Math.floor(mm / s.ring)), g: Shape[] = [];
      for (let i = 0; i < m; i++) { const u = b + ((a - b) * (i + 0.5)) / m, p = c.at(u), t = c.tangent(u); g.push(pipe([mad(p, t, -s.ring * 0.22), mad(p, t, s.ring * 0.22)], s.r * thick, { seg: 8, rings: 1 })); }
      if (g.length) out.push(shade(join(...g), s.x, U));
    } else out.push(shade(pipe(c, s.to ? (u) => s.to! + (s.r - s.to!) * u : s.r * thick, { seg: 8, rings: Math.max(4, Math.min(150, Math.round(mm / 2.2))), a: b, b: a }), s.x, U));
  }
  return out;
}
/** Pushed along its route as `phase` goes 0 to 1 (`back`: drawn out instead), from `from` to `to` of it. */
addProp("cath:along", (_s, a, phase) => {
  const c = new Curve(a.along as V3[], 12), f = num(a, "from", 0), k = f + (num(a, "to", 1) - f) * clamp(phase, 0, 1);
  return { parts: pieces(c, Math.max(2, k * c.length), String(a.kind), num(a, "unit", 2), num(a, "thick", 1)), live: 0.012 };
});
export interface Way { from?: number; to?: number; shown?: boolean; beat?: V3; thick?: number }
export const passed = (id: string, name: [string, string], what: string, along: V3[], U: number, o: Way = {}): PropSpec => ({
  id, name: n(...name), model: "cath:along", at: o.beat ? beating(o.beat) : [0, 0, 0], up: [0, 1, 0], shown: o.shown, args: { along, kind: what, unit: U, from: o.from ?? 0, to: o.to ?? 1, thick: o.thick ?? 1 },
});
/** The same thing coming out again: shown at once and drawn back along its way by a `thread` goal. */
export const pulled = (id: string, name: [string, string], what: string, along: V3[], U: number, o: Way = {}): PropSpec => passed(id, name, what, along, U, { ...o, from: o.from ?? 1, to: o.to ?? 0, shown: false });

/* ---------------- balloons ---------------- */

/** A balloon on its shaft, filled with thin dye: `waist` how deep a tight valve or web still holds it (0–1), at the middle. */
addProp("cath:balloon", (S, a, phase) => {
  const U = num(a, "unit", 1.5), L = num(a, "length", S * 2), k = clamp(phase, 0, 1.1), w = num(a, "waist", 0.3) * (1 - 0.86 * smooth(0.75, 1, k)), r = S / 2, dx = num(a, "x", 0.62);
  const R = (u: number): number => Math.max(0.9, r * (0.12 + 0.88 * smooth(0, 0.8, k)) * Math.min(1, (1 - (1 - clamp(u / 0.17, 0, 1)) ** 2) ** 0.6, (1 - (1 - clamp((1 - u) / 0.17, 0, 1)) ** 2) ** 0.6) * (1 - w * Math.exp(-(((u - 0.5) / 0.075) ** 2))));
  const c = [[0, 0, -L / 2], [0, 0, 0], [0, 0, L / 2]] as V3[];
  return { parts: [shade(pipe(c, R, { seg: 26, rings: 44 }), dx * (0.25 + 0.75 * Math.min(1, k)), U), shade(join(...[-0.38, 0.38].map((q) => pipe([[0, 0, L * q - 0.8], [0, 0, L * q + 0.8]], 1.15, { seg: 10, rings: 2 }))), 1.6, U), shade(pipe([[0, 0, -L * 0.72], [0, 0, L * 0.5]], 0.9, { rings: 6 }), 0.5, U)], live: 0.03 };
});
export const balloon = (id: string, name: [string, string], mm: number, length: number, at: V3, dir: V3, U: number, o: { waist?: number; x?: number } = {}): PropSpec => ({ id, name: n(...name), model: "cath:balloon", at, dir, size: mm, args: { unit: U, length, waist: o.waist ?? 0.3, x: o.x ?? 0.62 } });

/* ---------------- frames of valves ---------------- */

/** Struts: a net of thin bars between nodes on a turned surface. */
function net(R: (z: number) => number, rows: number[], n0: number, r: number, o: { ends?: boolean; keep?: (i: number, j: number) => boolean } = {}): Shape {
  const s: Shape[] = [], P = (i: number, j: number): V3 => { const z = rows[i], a = ((j + (i % 2) * 0.5) / n0) * 2 * Math.PI, q = R(z); return [Math.cos(a) * q, Math.sin(a) * q, z]; };
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n0; j++) for (const d of i % 2 ? [0, 1] : [-1, 0]) if (!o.keep || o.keep(i, j)) { const a = P(i, j), b = P(i + 1, j + d); s.push(rail(a, b, r)); }
  return join(...s);
}
const rail = (a: V3, b: V3, r: number): Shape => {
  const t = norm(sub(b, a)), e = norm(cross(t, Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), w = cross(t, e), pos = new Float32Array(24), nor = new Float32Array(24), idx = new Uint32Array(24);
  for (let k = 0; k < 2; k++) for (let j = 0; j < 4; j++) { const c = Math.cos(j * 1.5708), s = Math.sin(j * 1.5708), p = k ? b : a; for (let z = 0; z < 3; z++) (nor[(k * 4 + j) * 3 + z] = e[z] * c + w[z] * s), (pos[(k * 4 + j) * 3 + z] = p[z] + r * (e[z] * c + w[z] * s)); }
  for (let j = 0, q = 0; j < 4; j++) { const x = j, y = (j + 1) % 4; for (const v of [x, y, x + 4, y, y + 4, x + 4]) idx[q++] = v; }
  return { pos, nor, idx };
};
interface Frame { L: number; r: (z: number) => number; rows: number; cells: number; strut: number; x: number; marks: number[]; skirt?: [number, number] }
/** Each valve as it is known on the screen: height, outline (z from its lower end), mesh, markers. */
const FRAMES: Record<string, Frame> = {
  // tall, narrow at the leaves, wide crown resting in the ascending aorta
  tall: { L: 50, r: (z) => 14.6 - 3.6 * smooth(4, 17, z) + 0.4 * smooth(17, 24, z) + 8.6 * smooth(23, 45, z) - 1.0 * smooth(45, 50, z), rows: 12, cells: 15, strut: 0.24, x: 0.62, marks: [4] },
  // shorter, straighter, fine lower mesh with wide windows above
  wide: { L: 46, r: (z) => 15.4 - 3.2 * smooth(5, 16, z) + 5.6 * smooth(22, 42, z), rows: 9, cells: 12, strut: 0.26, x: 0.62, marks: [5] },
  // low frame through the apex, with arms that sit in the pockets
  low: { L: 24, r: (z) => 14.5 + 0.8 * smooth(6, 0, z) + 0.9 * smooth(17, 24, z), rows: 5, cells: 15, strut: 0.26, x: 0.6, marks: [3] },
};
/** A valve let out of its sheath: lower end first, the rest still held, until it is free. `open` caps how far (for one stopped on the way); `tight` squeezes its waist. */
const valveParts = (a: Args, phase: number): Part[] => {
  const U = num(a, "unit", 1.3), F = FRAMES[String(a.kind)], k = a.arms === "grow" ? 0 : num(a, "from", 0) + (num(a, "to", 1) - num(a, "from", 0)) * clamp(phase, 0, 1), base = num(a, "base", 5), z0 = -base, front = k * (F.L + 12) - 2, tight = num(a, "tight", 0), r0 = num(a, "crimp", 2.5);
  const flip = !!a.flip, R = (z: number): number => { const q = z - z0, o = smooth(front, front - 13, flip ? F.L - q : q) ** 0.8 * smooth(0, 0.18, k); return r0 + (F.r(q) * (1 - tight * Math.exp(-(((q - 9) / 8) ** 2))) - r0) * o; };
  const rows = Array.from({ length: F.rows }, (_, i) => z0 + F.L * (i / (F.rows - 1)) ** 1.06), parts: Part[] = [];
  parts.push(shade(net(R, rows, F.cells, F.strut), F.x, U));
  parts.push(shade(join(...F.marks.flatMap((m) => [0, 1, 2].map((i) => { const q = R(z0 + m), t = i * 2.094 + 0.5; return pipe([[Math.cos(t) * q, Math.sin(t) * q, z0 + m - 0.8], [Math.cos(t) * q, Math.sin(t) * q, z0 + m + 0.8]], 0.85, { seg: 10, rings: 2 }); }))), 1.5, U));
  // three posts where the leaves hang, and the leaves' faint shadow
  if (k > 0.5) parts.push(shade(join(...[0, 1, 2].map((i) => { const t = i * 2.094 + 1.5, q = z0 + 8, w = Math.min(F.L - 2, 23); return rail([Math.cos(t) * R(q), Math.sin(t) * R(q), q], [Math.cos(t) * R(z0 + w), Math.sin(t) * R(z0 + w), z0 + w], 0.4); })), 0.6, U));
  if (k > 0.3) parts.push(shade(pipe([[0, 0, z0], [0, 0, z0 + 8], [0, 0, z0 + 13]], (u) => R(z0 + 13 * u) * 0.97, { seg: 28, rings: 8 }), 0.10, U));
  const arms = a.arms === "grow" ? clamp(phase, 0, 1) : num(a, "arms", 0);
  if (arms > 0.02) parts.push(shade(join(...[0, 1, 2].map((i) => { const t = i * 2.094 + 0.5, o = smooth(0, 1, arms), q = r0 + (F.r(8) + 2.6 - r0) * o, wd = 0.24; const at2 = (dt: number, rr: number, z: number): V3 => [Math.cos(t + dt) * rr, Math.sin(t + dt) * rr, z]; return pipe([at2(-wd * 1.8, R(z0 + 20), z0 + 20), at2(-wd * 1.5, q, z0 + 11), at2(0, q + 0.4, z0 + 4), at2(wd * 1.5, q, z0 + 11), at2(wd * 1.8, R(z0 + 20), z0 + 20)], 0.4, { seg: 6, rings: 24 }); })), 0.85, U));
  // the sheath still round what is not free, its end band, the nose and the shaft
  if (k < 0.995 && a.bare !== true) {
    const m = flip ? -1 : 1, e = flip ? z0 + F.L : z0, W = (z: number): number => e + m * (z - z0), s = Math.max(z0 + front - 1, z0 - 4), top = z0 + F.L + num(a, "cap", 26);
    parts.push(shade(pipe([[0, 0, W(Math.min(s, top - 6))], [0, 0, W(top)]], 3.1, { seg: 14, rings: 8 }), 0.5, U), shade(pipe([[0, 0, W(Math.min(s, top - 6))], [0, 0, W(Math.min(s, top - 6) + 2)]], 3.25, { seg: 14, rings: 2 }), 1.2, U));
    parts.push(shade(pipe([[0, 0, W(z0 - 24)], [0, 0, W(z0 - 5)], [0, 0, W(z0 - 2)]], (u) => 0.9 + 2.0 * smooth(0, 0.85, u), { seg: 14, rings: 14 }), 0.34, U));
  }
  return parts;
};
addProp("cath:valve", (_s, a, phase) => ({ parts: valveParts(a, phase), live: 0.022 }));
/** The same riding along a way as `phase` goes on, held `at` so far open; its axis follows the way. */
addProp("cath:valve-ride", (_s, a, phase) => {
  const c = new Curve(a.along as V3[], 12), u = clamp(phase, 0, 1), p = c.at(u), z = c.tangent(u), x = norm(cross([0, 0, 1], z)), y = cross(z, x), g = (v: Float32Array, i: number, o: V3, k: number): void => { const [q, r, s] = [v[i], v[i + 1], v[i + 2]]; for (const j of [0, 1, 2] as const) v[i + j] = o[j] * k + x[j] * q + y[j] * r + z[j] * s; };
  return { parts: valveParts(a, 1).map((q) => { const pos = q.s.pos.slice(), nor = q.s.nor.slice(); for (let i = 0; i < pos.length; i += 3) if (Math.abs(pos[i + 2]) < 9e4) g(pos, i, p, 1), g(nor, i, p, 0); return { ...q, s: { pos, nor, idx: q.s.idx } }; }), live: 0.014 };
});
export const valve = (id: string, name: [string, string], what: keyof typeof FRAMES | string, at: V3, dir: V3, U: number, args: Args = {}): PropSpec => ({ id, name: n(...name), model: "cath:valve", at, dir, args: { unit: U, kind: what, ...args } });

/* ---------------- a pacemaker in the chamber ---------------- */

/** The leadless pacemaker in its place, tip at the origin, body along +z: four hooks spread as it is let go. */
addProp("cath:micra", (_s, a, phase) => {
  const U = num(a, "unit", 1.6), k = clamp(phase, 0, 1), z = (q: number): V3 => [0, 0, q];
  const hook1 = (i: number): Shape => { const t = i * 1.571 + 0.4, c = Math.cos(t), s = Math.sin(t), w = (r: number, h: number): V3 => [c * r, s * r, h]; return pipe([w(2.4, 4), w(2.6, 0.5), w(2.8 + 1.2 * k, -2.2 - 0.6 * k), w(3.2 + 3.4 * k, -1.6 + 1.2 * k), w(3.3 + 3.2 * k, 1 + 1.6 * k)], 0.24, { seg: 6, rings: 20 }); };
  return { parts: [shade(pipe([z(2), z(3), z(14), z(24.5), z(25.9)], (u) => 3.35 * Math.min(1, 0.72 + u * 6, 0.62 + (1 - u) * 7), { seg: 20, rings: 40 }), 1.5, U), shade(pipe([z(4.5), z(10)], 2.7, { seg: 14, rings: 3 }), 0.9, U), shade(pipe([z(18.6), z(20.4)], 3.45, { seg: 18, rings: 2 }), 0.9, U), shade(pipe([z(-0.4), z(2)], 1.2, { seg: 10, rings: 2 }), 1.6, U), shade(join(...[0, 1, 2, 3].map(hook1)), 1.0, U), shade(pipe([z(25.5), z(28.4)], 1.5, { seg: 10, rings: 3 }), 1.3, U)], live: 0.06 };
});
/** A loop that closes on what is inside it. */
addProp("cath:snare", (S, a, phase) => {
  const U = num(a, "unit", 1.6), k = 1 - 0.72 * clamp(phase, 0, 1), L = Array.from({ length: 25 }, (_, i): V3 => { const t = (i / 24) * 2 * Math.PI; return [Math.cos(t) * S * 0.5 * k, Math.sin(t) * S * 0.5 * k, 0]; });
  return { parts: [shade(pipe(L, 0.42, { seg: 7, rings: 60 }), 1.5, U)], live: 0.05 };
});

/* ---------------- the skin where it goes in ---------------- */

export interface Site {
  side?: "right" | "left";
  /** What the needle is for: where it goes in and where the vessel lies under it. */
  vessel?: "vein" | "artery";
  size?: number;
  props?: PropSpec[];
  slits?: FieldSpec["slits"];
  neck?: boolean;
}
/** The groin (or the side of the neck) through the hole of a drape: skin, fat, fascia, and the femoral artery with the vein to its inner side. */
export function groin(o: Site = {}): FieldSpec & { enter: V3; into: V3; way: V3 } {
  const m = o.side === "left" ? -1 : 1, w = 132, h = 112, neck = !!o.neck;
  // right groin: the fold runs down towards the middle; belly above it, thigh below
  const fold = (x: number, y: number): number => (y - 17 + 0.62 * m * x) / 1.18;
  const top = (x: number, y: number): number => {
    const f = fold(x, y), a = neck ? 6 * Math.exp(-(((x * m - 4 - y * 0.35) / 15) ** 2)) - 3.4 * Math.exp(-(((x * m - 25 - y * 0.35) / 8) ** 2)) : -2.6 * Math.exp(-((f / 3.6) ** 2)) - 1.2 * Math.exp(-(((f + 13 + 0.06 * x * m) / 2.2) ** 2)) * smooth(-30, 20, x * m) + 3.2 * smooth(2, 30, f) - 0.0022 * f * f;
    return a - 11 * (2 * x / w) ** 2 - 7 * (2 * y / h) ** 2 - 14 * Math.max(0, (Math.abs(x) / 62) ** 3 + (Math.abs(y) / 52) ** 3 - 0.9) + 0.6 * Math.sin(x * 0.045 + 1) * Math.cos(y * 0.05);
  };
  const skin = rough((x, y, z) => Math.max((z - top(x, y)) * 0.9, (top(x, y) - z - 40) * 0.9, 62 * ((Math.abs(x) / 65) ** 4 + (Math.abs(y) / 55) ** 4) ** 0.25 - 62), 0.28, 7, 2);
  const line = (dx: number, dz: number): V3[] => [-48, -24, 0, 24, 48].map((y) => [m * (dx - 0.10 * y), y, top(m * (dx - 0.1 * y), y) - dz - 0.05 * y] as V3);
  const art = line(neck ? 11 : -4, neck ? 21 : 19), vein = line(neck ? 2 : 8, neck ? 15 : 21), aim = o.vessel === "artery" ? art : vein, c = new Curve(aim, 12);
  const y0 = neck ? 8 : -13, ex = m * (o.vessel === "artery" ? (neck ? 11 : -3) : neck ? 4 : 9), enter: V3 = [ex, y0, top(ex, y0)], into = c.at(c.nearest([ex, y0 + (neck ? -14 : 20), aim[2][2]]).u), way = norm(sub(enter, into));
  const nick = (k: number): V3 => [ex + k, y0, top(ex + k, y0)];
  return {
    enter, into, way,
    view: "open", size: o.size ?? 96, camera: { at: [0, -(o.size ?? 96) * 0.55, (o.size ?? 96) * 3.25], target: [0, -2, 0], up: [0, 1, 0], fov: 20 },
    volumes: [{ id: "skin", name: neck ? n("the skin of the neck", "颈部皮肤") : n("the skin of the groin", "腹股沟皮肤"), solid: skin, lo: [-w / 2, -h / 2, -70], hi: [w / 2, h / 2, 10], h: 1.05, layers: [{ kind: "skin", in: (x, y, z) => top(x, y) - z - 1.9 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - 14 }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - 15.6 }, { kind: "muscle" }] }],
    tubes: [
      { id: "vein", name: neck ? n("the internal jugular vein", "颈内静脉") : n("the femoral vein", "股静脉"), kind: "vein", pts: vein, r: 5.4, flow: "vein" },
      { id: "artery", name: neck ? n("the carotid artery", "颈总动脉") : n("the femoral artery", "股动脉"), kind: "artery", pts: art, r: 4.1, flow: "artery", critical: true },
    ],
    slits: [{ id: "nick", name: n("the small cut at the puncture", "穿刺点小切口"), path: [nick(-4.6), nick(0), nick(4.6)], out: [0, 0, 1], depth: 5, max: 5, in: ["skin"], thread: "silk" }, ...(o.slits ?? [])],
    props: o.props ?? [],
    spots: { enter, in1: [ex - 7, y0 - 1, top(ex - 7, y0 - 1)], in2: [ex + 7, y0 - 1, top(ex + 7, y0 - 1)], in3: [ex, y0 + 9, top(ex, y0 + 9)], pulse: [art[3][0], 14, top(art[3][0], 14)], see: [ex + m * 1, y0 + 15, top(ex + m * 1, y0 + 15)], bleed: enter },
    lo: [-60, -52, -56], hi: [60, 52, 16], drape: { shape: "round", w: 104, h: 84, z: 0 }, breathes: [0, 0, 0.3],
  };
}
/* what stands out of the skin, in its own colours: z along the way it goes in, the skin at z = 0 */
const FRENCH: Record<string, Mat> = { "5": "white", "6": "green", "7": "gold", "8": "blue", "11": "yellow", "14": "dark", "18": "blue", "23": "white" };
const lit = (s: Shape, m: Mat): Part => ({ s, m });
/** A sheath through the skin: tube, hub with its valve, side arm and tap. `F` its size (French); `wire`: a wire still through it; `out`: drawn out as phase goes on. */
const makeHub = (a: Args): Part[] => {
  const F = num(a, "F", 8), r = F / 6 + 0.35, R = r * 1.25 + 2.4, z0 = num(a, "stand", 13), c = FRENCH[String(F)] ?? "blue", up = (z: number): V3 => [0, 0, z], o: Part[] = [];
  const lathe2 = (p: [number, number][], seg = 26): Shape => pipe(p.map(([, z], i) => up(z + i * 1e-4)), (u) => { const x = u * (p.length - 1), i = Math.min(p.length - 2, Math.floor(x)); return p[i][0] + (p[i + 1][0] - p[i][0]) * (x - i); }, { seg, rings: (p.length - 1) * 4 });
  o.push(lit(pipe([up(-40), up(0), up(z0)], r, { seg: 18, rings: 8 }), F >= 18 ? "white" : c === "white" ? "white" : c));
  o.push(lit(lathe2([[r, z0 - 4], [r + 0.7, z0 - 3], [R * 0.8, z0 + 1], [R, z0 + 3], [R, z0 + 11], [R * 1.12, z0 + 11.4], [R * 1.12, z0 + 14], [R * 0.9, z0 + 15]]), "white"));
  o.push(lit(lathe2([[R * 0.9, z0 + 14.8], [R * 0.95, z0 + 15.6], [R * 0.5, z0 + 16.2], [R * 0.2, z0 + 16.1]]), c === "white" ? "blue" : c));
  const arm = new Curve([[R * 0.8, 0, z0 + 6], [R + 5, -1, z0 + 6], [R + 14, -6, z0 + 2], [R + 22, -16, z0 - 6]], 10);
  o.push(lit(pipe(arm, 1.15, { seg: 12, rings: 30 }), "clear"));
  const e = arm.at(1), t = arm.tangent(1);
  o.push(lit(join(pipe([e, mad(e, t, 9)], 2.0, { seg: 14, rings: 3 }), pipe([mad(e, t, 4), add(mad(e, t, 4), [0, 0, 5])], 1.7, { seg: 12, rings: 2 })), "white"), lit(pipe([add(mad(e, t, 0), [0, 0, 5.4]), add(mad(e, t, 9), [0, 0, 5.4])], 1.5, { seg: 10, rings: 2 }), "red"));
  if (a.dilator) o.push(lit(lathe2([[r * 0.8, z0 + 15], [r * 0.8, z0 + 19], [R * 0.75, z0 + 19.5], [R * 0.75, z0 + 24], [r * 0.7, z0 + 25]]), "white"));
  if (a.wire) o.push(lit(pipe([up(z0 + 10), up(z0 + 34), [4, -6, z0 + 60], [22, -24, z0 + 66], [44, -50, z0 + 50]], 0.42, { rings: 50 }), "steel"));
  return o;
};
addProp("cath:hub", (_s, a) => ({ parts: makeHub(a), sink: num(a, "sink", 46) }));
/** The same being drawn out by a `thread` goal: it moves back along its way. */
addProp("cath:hub-out", (_s, a, phase) => { const m = makeHub(a), d = num(a, "far", 58) * clamp(phase, 0, 1); return { parts: m.map((q) => ({ ...q, s: shifted(q.s, [0, 0, d]) })), live: 0.03 }; });
/** A long tapered dilator over the wire. */
addProp("cath:dilator", (_s, a) => {
  const r = num(a, "F", 14) / 6, up = (z: number): V3 => [0, 0, z];
  return { parts: [lit(pipe([up(-46), up(-20), up(26)], (u) => 0.6 + (r - 0.6) * smooth(0, 0.38, u), { seg: 20, rings: 30 }), (FRENCH[String(num(a, "F", 14))] ?? "blue")), lit(pipe([up(25), up(27), up(36)], (u) => r + 2.2 + 0.6 * Math.sin(u * 3), { seg: 20, rings: 10 }), "white"), lit(pipe([up(30), up(56), [4, -6, 80], [22, -26, 84], [44, -50, 66]], 0.42, { rings: 50 }), "steel")], sink: 44 };
});
/** The wire standing out of the skin. */
addProp("cath:wire-out", () => ({ parts: [lit(pipe([[0, 0, -20], [0, 0, 0], [1, -2, 26], [10, -14, 44], [30, -36, 40], [52, -58, 24]], 0.45, { rings: 60 }), "steel")] }));
/** Folded gauze under clear tape. */
addProp("cath:pad", (S, a) => {
  const h = num(a, "height", S * 0.8), bend = (x: number, y: number): number => -0.0022 * x * x - 0.0012 * y * y, c: Shape[] = [];
  for (let k = 0; k < 4; k++) c.push(pillow(S * (0.5 - 0.012 * k), h * (0.5 - 0.012 * k), 1.5, k * 1.35, bend));
  return { parts: [lit(join(...c), "white"), lit(pillow(S * 0.74, h * 0.3, 0.35, 5.6, bend), "clear")], sink: 12 };
});
const shifted = (s: Shape, d: V3): Shape => { const pos = s.pos.slice(); for (let i = 0; i < pos.length; i += 3) (pos[i] += d[0]), (pos[i + 1] += d[1]), (pos[i + 2] += d[2]); return { pos, nor: s.nor, idx: s.idx }; };
function pillow(hw: number, hh: number, t: number, z: number, bend: (x: number, y: number) => number): Shape {
  const pos: number[] = [], nor: number[] = [], idx: number[] = [], N = 28, sq = (q: number): [number, number] => { const c = Math.cos(q), s = Math.sin(q), k = (Math.abs(c) ** 7 + Math.abs(s) ** 7) ** (-1 / 7); return [c * k, s * k]; };
  const put = (x: number, y: number, h: number, m: V3): void => { pos.push(x, y, z + h + bend(x, y)); const g = 0.0044 * x, q = 0.0024 * y, v = norm([m[0] + g * m[2], m[1] + q * m[2], m[2]]); nor.push(...v); };
  const R = [[0, 1], [0.5, 1], [0.9, 0.98], [0.985, 0.75], [1, 0.45], [0.985, 0.1]];
  R.forEach(([k, h], i) => { for (let j = 0; j < N; j++) { const [x, y] = sq((j / N) * 2 * Math.PI), e = i < 3 ? 0.1 * i : 1.6; put(x * hw * k, y * hh * k, h * t, norm([x * e, y * e, i > 4 ? 0.1 : 1])); } });
  for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < N; j++) { const a = i * N + j, b = i * N + ((j + 1) % N); idx.push(a, a + N, b, b, a + N, b + N); }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx) };
}
/** Thread, tether: a thing of its own to be cut. */
const tether = (g: { enter: V3; way: V3 }): TubeSpec => { const t = mad(g.enter, g.way, 30); return { id: "tether", name: n("the tether of the pacemaker", "起搏器系绳"), kind: "tendon", hidden: true, moves: 0, r: 0.9, pts: [t, add(t, [3, -5, 5]), add(t, [13, -13, 7]), add(t, [27, -15, 3]), add(t, [40, -12, -2])] }; };
/** The whole of a big puncture of the femoral vein, for the leadless pacemakers: sheaths, dilators, tether, dressing. */
export function bigVein(o: { sizes: number[]; dilators?: number[]; first?: number; neck?: boolean }): FieldSpec & { enter: V3; into: V3; way: V3 } {
  const g = groin({ vessel: "vein" }), last = o.sizes[o.sizes.length - 1];
  return { ...g, tubes: [...g.tubes!, tether(g)], props: [
    ...o.sizes.map((F) => hub(`s${F}`, F, g, { wire: F !== last })), hub("out", last, g, { out: true }),
    ...(o.dilators ?? []).map((F): PropSpec => ({ id: `d${F}`, name: n(`the ${F}F dilator`, `${F}F扩张器`), model: "cath:dilator", at: g.enter, dir: g.way, up: [0, 1, 0], args: { F } })),
    { id: "wireout", model: "cath:wire-out", at: g.enter, dir: g.way, up: [0, 1, 0] },
    { id: "pad", name: n("the pressure dressing", "加压敷料"), model: "cath:pad", at: add(g.enter, [0, 4, 1.5]), size: 46 },
  ] };
}
/** The same body, further down: a prop put where a goal left it in another view. */
export const shownAt = (t: Theatre, ids: string[], phase = 1): void => { for (const id of ids) { t.field.show(id); const p = t.field.props.get(id)!; p.phase = p.goalPhase = phase; } };
export const gone = (t: Theatre, ...ids: string[]): void => { for (const id of ids) t.field.show(id, false); };
/** Bits that a puncture field needs: a sheath of `F` French standing in the skin. */
export const hub = (id: string, F: number, g: { enter: V3; way: V3 }, o: { out?: boolean; wire?: boolean; dilator?: boolean; shown?: boolean } = {}): PropSpec => ({ id, name: n(`the ${F}F sheath`, `${F}F鞘管`), model: o.out ? "cath:hub-out" : "cath:hub", at: g.enter, dir: g.way, up: [0, 1, 0], shown: o.shown, args: { F, ...(o.wire ? { wire: true } : {}), ...(o.dilator ? { dilator: true } : {}) } });

/* ---------------- the pocket under the collar bone ---------------- */

const OUTLINE = (w: number, h: number, k = 3.1): [number, number][] => Array.from({ length: 56 }, (_, i) => { const t = (i / 56) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), q = (Math.abs(c) ** k + Math.abs(s) ** k) ** (-1 / k); return [c * q * w * 0.5, s * q * h * 0.5] as [number, number]; });
/** A flat can with soft edges over an outline, from z = 0 to `t`. */
function can(outline: [number, number][], t: number, soft: number, cap = 0.25): Shape {
  const N = outline.length, pos: number[] = [], nor: number[] = [], idx: number[] = [], R: [number, number, number][] = [];
  for (let i = 0; i <= 14; i++) { const q = -Math.PI / 2 + (i / 14) * Math.PI; R.push([soft * (1 - Math.cos(q)), t / 2 + (t / 2 - cap) * Math.sin(q) + (i < 7 ? -cap : cap) * (i === 7 ? 0 : 1), q]); }
  const C = outline.map((_, j) => { const a = outline[(j + N - 1) % N], b = outline[(j + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; });
  const ring = (inset: number, z: number, m: number): void => outline.forEach(([x, y], j) => { const [nx, ny] = C[j]; pos.push(x - nx * inset, y - ny * inset, z); nor.push(...norm([nx * Math.cos(m), ny * Math.cos(m), Math.sin(m)])); });
  ring(soft * 1.5, 0, -Math.PI / 2);
  for (const [i, z, q] of R) ring(i, z, q);
  ring(soft * 1.5, t, Math.PI / 2);
  const M = R.length + 2;
  for (let i = 0; i < M - 1; i++) for (let j = 0; j < N; j++) { const a = i * N + j, b = i * N + ((j + 1) % N); idx.push(a, b, a + N, b, b + N, a + N); }
  for (const [row, z, w] of [[0, 0, -1], [M - 1, t, 1]]) { const c = pos.length / 3; pos.push(0, 0, z); nor.push(0, 0, w); for (let j = 0; j < N; j++) w > 0 ? idx.push(c, row * N + j, row * N + ((j + 1) % N)) : idx.push(c, row * N + ((j + 1) % N), row * N + j); }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx) };
}
/** The generator with its leads screwed in and their slack coiled beneath: `kind` icd, ccm or pacer; `leads` how many; `side` which way they run up to the vein (−1 left of the picture, 1 right). */
const makeCan = (a: Args): Part[] => {
  const k = String(a.kind ?? "icd"), [w, h, t] = k === "icd" ? [62, 50, 10.5] : k === "ccm" ? [54, 40, 10.5] : [44, 40, 7], m = num(a, "leads", 1), side = num(a, "side", -1), o: Part[] = [];
  const main = OUTLINE(w, h * 0.82, 3.6).map(([x, y]) => [x * (y < 0 ? 1 - 0.16 * (y / (h * 0.41)) ** 2 : 1), y - h * 0.1] as [number, number]);
  o.push(lit(can(main, t, t * 0.34), "titanium"));
  // the clear header with its metal blocks and the rings of the pins
  const head = OUTLINE(w * 0.8, h * 0.3, 4).map(([x, y]) => [x, y + h * 0.42] as [number, number]);
  o.push(lit(can(head, t * 0.92, t * 0.3), "clear"), lit(can(OUTLINE(w * 0.74, h * 0.2, 4).map(([x, y]) => [x, y + h * 0.41] as [number, number]), t * 0.3, 0.5), "blue"));
  o.push(lit(join(...Array.from({ length: m }, (_, i) => pipe([[-w * 0.28, h * (0.46 - 0.09 * i), t * (0.72 - 0.3 * i)], [w * 0.24, h * (0.46 - 0.09 * i), t * (0.72 - 0.3 * i)]], 1.5, { seg: 12, rings: 2 }))), "white"));
  o.push(lit(join(...[-0.24, -0.1, 0.06, 0.18].flatMap((x) => Array.from({ length: m }, (_, i) => slab([x * w, h * (0.46 - 0.09 * i), t * (0.72 - 0.3 * i)], [1.7, 1.9, 1.9])))), "steel"));
  o.push(lit(join(...[-0.2, 0.02, 0.2].map((x) => pipe([[x * w, h * 0.5, t * 0.86], [x * w, h * 0.5, t * 0.97]], 1.7, { seg: 14, rings: 1 }))), "white"), lit(join(...[-0.2, 0.02, 0.2].map((x) => pipe([[x * w, h * 0.5, t * 0.97], [x * w, h * 0.5, t * 0.985]], 0.8, { seg: 6, rings: 1 }))), "black"));
  // laser writing on the can: lines and a ring, no words
  const ink: Shape[] = [];
  for (let i = 0; i < 5; i++) { const y = h * (0.13 - i * 0.085), l = w * [0.3, 0.42, 0.36, 0.24, 0.33][i]; for (let x = -w * 0.3; x < -w * 0.3 + l; x += 2.3) ink.push(slab([x, y, t + 0.02], [0.75, i ? 0.42 : 0.8, 0.02])); }
  o.push(lit(join(...ink, pipe(Array.from({ length: 25 }, (_, i): V3 => [w * 0.27 + Math.cos(i * 0.2618) * 4.6, -h * 0.12 + Math.sin(i * 0.2618) * 4.6, t]), 0.14, { seg: 5, rings: 48 })), "dark"));
  for (let i = 0; i < m; i++) {
    const y = h * (0.46 - 0.09 * i), z = t * (0.72 - 0.3 * i), e = w * 0.41, q = 1.4 * i, r = w * 0.44, H = h * 0.42;
    const path: V3[] = a.bare ? [[e, y, z], [e + 5, y + 0.4, z], [e + 9, y + 1.5 + 5 * i, z - 1], [e + 12, y + 7 + 6 * i, z - 3]] : [[e, y, z], [e + 6, y + 0.5, z], [w * 0.56 + q, h * 0.22, z - 3], [w * 0.5 + q, -h * 0.25, 1.4], [w * 0.15, -h * 0.52 - q, -0.6], [-w * 0.32, -h * 0.46 - q, -1.4], [-r - 4 - q, -h * 0.05, -1.8], [-w * 0.34, H - 2, -2.2], [w * 0.05, H + 2 + q, -2.4], [w * 0.33, h * 0.1, -2.8], [w * 0.1, -h * 0.3, -3], [-w * 0.24, -h * 0.1, -2.6], [side * w * 0.2 + side * i * 3, h * 0.52, -2.2], [side * (w * 0.34 + i * 3.4), h * 0.92, -5]];
    o.push(lit(pipe(path, k === "icd" ? 1.45 : 1.15, { seg: 12, rings: 190 }), i % 2 ? "poly" : "white"), lit(pipe([[e - 2, y, z], [e + 6, y + 0.4, z]], 2.3, { seg: 14, rings: 4 }), "white"));
  }
  return a.mirror ? o.map((q) => ({ ...q, s: mirrored(q.s) })) : o;
};
const mirrored = (s: Shape): Shape => { const pos = s.pos.slice(), nor = s.nor.slice(), idx = s.idx.slice(); for (let i = 0; i < pos.length; i += 3) (pos[i] *= -1), (nor[i] *= -1); for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]]; return { pos, nor, idx }; };
addProp("cath:can", (_s, a) => ({ parts: makeCan(a), sink: num(a, "sink", 16) }));
/** Leads lying in a pocket: silicone bodies, each with its sleeve near where it leaves. */
addProp("cath:leads", (_s, a) => { const o: Part[] = []; for (let i = 0; Array.isArray(a[`way${i}`]); i++) { const c = new Curve(a[`way${i}`] as V3[], 12), r = num(a, `r${i}`, 1.3); o.push(lit(pipe(c, r, { seg: 12, rings: 150 }), i % 2 ? "white" : "poly"), lit(join(...[0.05, 0.075, 0.1].map((u) => pipe(c, r + 0.9, { seg: 14, rings: 5, a: u, b: u + 0.02 })), pipe(c, r + 0.45, { seg: 14, rings: 8, a: 0.045, b: 0.125 })), "white"), lit(pipe(c, r + 0.7, { seg: 12, rings: 4, a: 0.955, b: 0.985 }), "white"), lit(pipe(c, r * 0.7, { seg: 10, rings: 3, a: 0.98, b: 1 }), "steel")); } return { parts: o }; });
/** The generator coming out of its pocket under a `thread` goal: up over the lower edge. */
addProp("cath:can-out", (_s, a, phase) => { const k = clamp(phase, 0, 1), z = 34 * smooth(0, 0.5, k), y = -58 * smooth(0.35, 1, k); return { parts: makeCan(a).map((q) => ({ ...q, s: shifted(q.s, [0, y, z]) })), live: 0.03 }; });
export interface Pouch { side?: "left" | "right"; leads?: number; size?: number; scar?: boolean; props?: PropSpec[]; fat?: number; len?: number }
/** The chest under the left (or right) collar bone: skin to the fascia of the chest muscle, room for a generator, and the leads lying in it with their sleeves. */
export function pocket(o: Pouch = {}): FieldSpec {
  const m = o.side === "right" ? -1 : 1, b = bed({ fat: o.fat ?? 11, len: o.len ?? 60, max: 38, cut: (o.fat ?? 11) + 2, dome: [10, 7], w: 134, h: 108, thread: "vicryl" }), size = o.size ?? 112, L = o.leads ?? 1;
  const lead = (i: number): TubeSpec => ({ id: `lead${i + 1}`, name: n("the lead and its sleeve", "导线及其固定袖套"), kind: "silicone", hidden: true, moves: 0, r: (u) => 1.15 + 1.35 * smooth(0.24, 0.26, u) * smooth(0.44, 0.42, u) * (0.86 + 0.14 * Math.sign(Math.sin(u * 230))), pts: [[m * (-27 - 3 * i), 25 - 2 * i, -20], [m * (-17 - i * 5), 14 - 2 * i, -13.4], [m * (-6 - i * 4), 6 - 6 * i, -12.4], [m * (5 - i), 1 - 6 * i, -10], [m * 16, -4 - 5 * i, -3], [m * 27, -7 - 5 * i, 3.4], [m * 38, -11 - 5 * i, 4.6]] });
  return {
    ...over(size, 0.3), volumes: [{ ...b.volume, name: n("the chest wall", "胸壁") }], slits: [b.slit], tubes: Array.from({ length: L }, (_, i) => lead(i)),
    regions: { pocket: { in: "skin", region: pouch([0, -7, -15.8], [28, 19, 6.4]), lo: [-28, -27, -23], hi: [28, 13, -9], name: n("the pocket on the fascia of the chest muscle", "胸大肌筋膜表面的囊袋") } },
    props: o.props ?? [], spots: { in1: [-26, 0, b.top(-26, 0)], in2: [0, 0, b.top(0, 0)], in3: [26, 0, b.top(26, 0)], in4: [0, -20, b.top(0, -20)], deep: [0, -9, -14], bleed: [0, -8, -15], header: [0, 8, -4] },
    lo: [-66, -52, -48], hi: [66, 52, 16], drape: { shape: "slot", w: 108, h: 78, z: 0 }, breathes: [0, 0, 0.7],
  };
}
/** The generator lying in that pocket. */
export const generator = (id: string, name: [string, string], what: "icd" | "ccm" | "pacer", leads: number, side: 1 | -1 = -1, o: { bench?: boolean; mirror?: boolean; out?: boolean } = {}): PropSpec => ({ id, name: n(...name), model: o.out ? "cath:can-out" : "cath:can", at: o.bench ? [o.mirror ? -6 : 6, -33, 1.5] : [0, -10, -19], dir: o.bench ? [0, -0.16, 1] : [0, 0.07, 1], up: [0, 1, 0], args: { kind: what, leads, side, ...(o.mirror ? { mirror: true } : {}), ...(o.bench || o.out ? { bare: true } : {}) } });
/** Closing such a puncture: tether, sheath out, a figure-of-eight stitch, pressure, dressing. */
export const closeVein = (o: { in: string; tether?: boolean; last: number; s?: number; back?: string; before?: (t: Theatre) => void }): Goal[] => [
  ...(o.tether ? [{ do: "divide", in: o.in, tube: "tether", at: 0.6, first: (t: Theatre) => t.field.show("tether"), then: (t: Theatre) => t.field.show("tether", false), say: n("Cut one side of the tether and draw it out: the pacemaker is on its own", "剪断系绳一侧并抽出：起搏器完全释放") } as Goal] : []),
  ...(o.back ? [{ do: "thread", in: o.back, prop: "back", tool: "handle", route: "vein", to: 1, say: n("Straighten the delivery system and bring it back into the sheath and out", "松解弯度，将输送系统撤回鞘内并取出"), first: (t: Theatre) => { for (const k of ["empty", "tie", "sheath"]) if (t.field.props.has(k)) t.field.show(k, false); o.before?.(t); } } as Goal] : []),
  { do: "stitch", in: o.in, slit: "nick", n: 2, tool: "needle", say: n("Lay the deep figure-of-eight stitch round the sheath, ready to be tied", "围绕鞘管预置深部8字缝合，备打结") },
  { do: "thread", prop: "out", tool: "hand", route: "vein", to: 1, first: (t) => { t.field.show(`s${o.last}`, false); t.field.show("wireout", false); }, then: (t) => t.field.show("out", false), say: n("Draw the big sheath out in one steady pull while the stitch is tied down", "匀速拔出大鞘，同时收紧打结") },
  { do: "hold", at: "see", tool: "swab", s: o.s ?? 3, of: n("the puncture: press, and look under the swab for ooze", "穿刺点：压迫止血，并观察纱布下有无渗血") },
  { do: "place", prop: "pad" },
];

/* ---------------- the leadless pacemaker on the screen ---------------- */

/** Mid septum on its right side, the way the cup comes to it, and the high and low places. */
export const SEPTUM: Record<"mid" | "high" | "low", { at: V3; way: V3 }> = { mid: { at: [23, -20, 17], way: norm([0.88, -0.22, -0.42]) }, high: { at: [16, -8, 20], way: norm([0.84, 0.1, -0.5]) }, low: { at: [32, -31, 17], way: norm([0.9, -0.3, -0.32]) } };
/** From the groin, bowed over in the atrium, across the valve and square on to the septum: the goose neck. */
export function gooseneck(where: keyof typeof SEPTUM, o: { short?: number; bow?: number; off?: V3 } = {}): V3[] {
  const S = SEPTUM[where], q = (mm: number): V3 => add(mad(S.at, S.way, -mm - (o.short ?? 0)), o.off ?? [0, 0, 0]), b = o.bow ?? 0;
  return [...IVC.slice(0, 4), [-32, -20, -3], [-31, 0 + b * 0.6, 3], [-24, 11 + b, 11], [-13, 9 + b * 0.8, 21], lerp3([-8, 0, 26], q(42), 0.55), q(27), q(13), q(0)];
}
/** The chest, the right heart to be filled with dye, and everything that goes to the septum, turned to `lao`. */
export function leadless(o: { size?: number; lao: number; where: keyof typeof SEPTUM; big?: number; props?: PropSpec[]; volumes?: VolSpec[]; tubes?: TubeSpec[]; target?: V3; y0?: number }): FieldSpec {
  const size = o.size ?? 172, U = size / 100, S = SEPTUM[o.where], k = o.big ?? 1, c = chest({ size, ra: 1 + (k - 1) * 1.1, y0: o.y0 ?? -125, y1: 118 }), way = gooseneck(o.where), at = mad(S.at, S.way, 1.5), L = new Curve(way, 12).length, stain = both(rvRoom(), ellipsoid(mad(S.at, S.way, -3), [15, 21, 15]));
  return {
    ...carm(size, o.target ?? [2 - 6 * (k - 1), -4, 0], o.lao), volumes: [...c.volumes, ra(U, k, { run: "right" }), rv(U, 1, { run: "right", delay: 0.7 }), room("stain", ["the septum", "室间隔"], stain, [-8, -56, -6], [56, 24, 40], U, { run: "tip", x: 1.5, tau: 1.1, h: 1.5, beats: 3 }), ...(o.volumes ?? [])], tubes: o.tubes,
    props: [
      ...c.props, passed("wire", ["the stiff wire", "加硬导丝"], "stiff", [...IVC, ...[...SVC].reverse()], U, {}), passed("pig", ["the angiographic catheter", "造影导管"], "pigtail", [...IVC.slice(0, 4), [-32, -20, -3], [-31, -6, 2], [-24, -2, 6], [-22, -10, 8], [-28, -13, 6], [-31, -8, 4]], U), passed("sheath", ["the delivery sheath", "输送鞘"], "sheath-big", [...IVC.slice(0, 4), [-31, -22, -3], [-31, -4, 1]], U),
      passed("system", ["the delivery system with the pacemaker in its cup", "装载起搏器的输送系统"], "micra-system", way, U, { from: share(way, [-31, -10, 0]) }), pulled("empty", ["the emptied delivery system", "已释放的输送系统"], "micra-empty", way, U, { to: 1 - 34 / L }), passed("tie", ["the tether", "系绳"], "stylet", way, U, { from: 1 - 26 / L, to: 1 - 26 / L, thick: 0.6 }), pulled("back", ["the emptied delivery system", "输送系统"], "micra-empty", way, U, { from: 1 - 34 / L }),
      { id: "micra", name: n("the leadless pacemaker", "无导线起搏器"), model: "cath:micra", at: beating([0.8, 1.2, 0], at), dir: mul(S.way, -1), up: [0, 1, 0], args: { unit: U, slide: S.way } }, ...(o.props ?? []),
    ],
    spots: { tip: S.at, atrium: [-31, -8, 0], valve: [-16, -2, 20], apex: AT.apexRV, border: [52, -46, 10], base: [-20, -40, 6], neck: way[6] },
  };
}
/** Let go in the wall: line the cup up, hold, and draw it back off the pacemaker. */
export const release = (say: Name, inn?: string): Goal[] => [
  { do: "deploy", in: inn, prop: "micra", tool: "handle", s: 2.6, say, first: (t) => { t.field.props.get("micra")!.phase = 0; } },
  { do: "thread", prop: "empty", tool: "handle", route: "vein", to: 1, first: (t) => { t.field.show("system", false); t.field.show("tie"); }, say: n("Draw the cup back off the pacemaker and leave the tether slack", "将输送杯从起搏器上回撤，系绳保持松弛") },
];
/** A needle on the screen, for `drill` with this as its `prop`: from the skin towards the vessel. */
addProp("cath:needle", (_s, a, phase) => { const p = a.from as V3, q = a.to as V3, d = norm(sub(q, p)), tip = lerp3(p, q, clamp(phase, 0, 1)), back = mad(tip, d, -62); return { parts: [shade(pipe([back, tip], 0.62, { rings: 4 }), 1.3, num(a, "unit", 2)), shade(pipe([mad(back, d, -9), back], 2.4, { seg: 12, rings: 2 }), 0.5, num(a, "unit", 2))], live: 0.04 }; });
export const needle = (id: string, from: V3, to: V3, U: number): PropSpec => ({ id, name: n("the needle", "穿刺针"), model: "cath:needle", at: [0, 0, 0], up: [0, 1, 0], args: { from, to, unit: U } });
/** A test at the lead or device tip: hold, and read the figure. */
export const reads = (at: string, of: Name, label: Name, from: number, to: number, unit: string, digits = 1, o: { s?: number; in?: string; then?: (t: Theatre) => void; first?: (t: Theatre) => void } = {}): Goal => ({ do: "hold", at, tool: "probe", s: o.s ?? 1.6, of, reads: { label, from, to, unit, digits } as Read, in: o.in, then: o.then, first: o.first });
/** Numbers of the pacing and sensing test. */
export const LABEL = { r: n("R wave", "R波振幅"), v: n("Threshold", "起搏阈值"), z: n("Impedance", "阻抗"), hv: n("Shock impedance", "高压阻抗"), p: n("P wave", "P波振幅"), mm: n("Gradient", "跨瓣压差") };

/* ---------------- echo ---------------- */

type Flat = (x: number, y: number) => number;
const flat = (f: Flat, z = 5): Sdf => (x, y, w) => Math.max(f(x, y), Math.abs(w) - z);
const oval = (cx: number, cy: number, a: number, b: number): Flat => { const e = ellipsoid([cx, cy, 0], [a, b, Math.max(a, b)]); return (x, y) => e(x, y, 0); };
const lobe = (a: [number, number], b: [number, number], ra: number, rb: number): Flat => { const c = capsule([...a, 0], [...b, 0], ra, rb); return (x, y) => c(x, y, 0); };
const melt = (k: number, ...f: Flat[]): Flat => (x, y) => { let d = f[0](x, y); for (let i = 1; i < f.length; i++) { const e = f[i](x, y), h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * 0.25; } return d; };
const FAN = { y: 86, half: 0.74, deep: 168 };
const fan: Flat = (x, y) => { const a = Math.atan2(x, FAN.y - y), r = Math.hypot(x, FAN.y - y); return Math.max(r - FAN.deep, (Math.abs(a) - FAN.half) * r, 5 - r); };
/** Speckle: short dark flecks lying across the beam, over everything in the fan. */
addProp("cath:speckle", (_s, a) => {
  const U = num(a, "unit", 1.75), lots: number[][] = [[], [], [], []];
  let q = 5;
  const r = (): number => ((q = (q * 16807) % 2147483647) / 2147483647);
  for (let d = 6; d < FAN.deep; d += 0.82) {
    const n1 = Math.max(6, Math.round((FAN.half * 2 * d) / (1.15 + d * 0.011)));
    for (let i = 0; i < n1; i++) {
      const g = -Math.log(1 - 0.98 * r()), k = g < 0.25 ? -1 : g < 0.7 ? 0 : g < 1.3 ? 1 : g < 2.1 ? 2 : 3;
      if (k < 0) continue;
      const t = -FAN.half + (2 * FAN.half * (i + r() * 0.8)) / n1, w = ((FAN.half * 2) / n1) * (0.75 + 0.7 * r()), h = 0.55 + 0.5 * r(), e = d + r() * 0.8, j = (r() - 0.5) * 0.5;
      for (const [u, v] of [[-w, j], [-w * 0.2, -h], [w, -j], [w * 0.2, h]]) lots[k].push(Math.sin(t + u) * (e + v), FAN.y - Math.cos(t + u) * (e + v), 6);
    }
  }
  return { parts: lots.map((p, k) => { const m = p.length / 12, idx = new Uint32Array(m * 6), nor = new Float32Array(p.length); for (let i = 0; i < m; i++) idx.set([0, 1, 2, 0, 2, 3].map((x) => x + i * 4), i * 6); for (let i = 2; i < nor.length; i += 3) nor[i] = 1; return shade({ pos: new Float32Array(p), nor, idx }, [0.4, 0.8, 1.4, 2.2][k], U); }) };
});
export interface Room2 { id: string; name: [string, string]; f: Flat; beats?: number }
/** A slice of the heart as ultrasound shows it: the fan, soft tissue, dark rooms that beat, bright lines. */
export function echo(o: { rooms: Room2[]; lines: Flat[]; wall: Flat; volumes?: VolSpec[]; props?: PropSpec[]; spots?: FieldSpec["spots"] }): FieldSpec {
  const size = 172, U = size / 100, v = (id: string, f: Flat, x: number, h: number, more: Partial<VolSpec> = {}, b: [number, number, number, number] = [-92, -90, 92, 92]): VolSpec => ({ id, solid: flat(f), lo: [b[0], b[1], -7], hi: [b[2], b[3], 7], h, moves: 0, still: true, xray: true, layers: [{ kind: "muscle" }], mu: (x / 10) * U, ...more });
  const both2 = (a: Flat, b: Flat): Flat => (x, y) => Math.max(a(x, y), b(x, y));
  const rag = (f: Flat, m: number, s: number): Flat => (x, y) => f(x, y) + m * (Math.sin(x / s + 2 * Math.sin(y / s)) * Math.cos(y / (s * 0.8) + 1.4 * Math.sin(x / s)));
  const ticks: Flat = (x, y) => { let d = Infinity; for (let k = 1; k <= 16; k++) d = Math.min(d, Math.max(Math.abs(x - 84) - (k % 5 ? 1.1 : 2.4), Math.abs(y - (FAN.y - k * 10)) - 0.55)); return d; };
  return {
    ...carm(size, [0, 0, 0]),
    volumes: [
      v("black", (x, y) => Math.max(Math.abs(x) - 90, Math.abs(y) - 90), 5.4, 2.2, {}, [-93, -93, 93, 93]), v("fan", fan, -2.5, 1.5), v("flesh", both2(fan, rag((x, y) => Math.max(-o.wall(x, y) - 2, -99), 1.2, 6)), -0.95, 1.5),
      v("walls", both2(fan, o.wall), -1.95, 1.3), v("sac", both2(fan, (x, y) => Math.abs(o.wall(x, y) - 1.2) - 1.4), -0.55, 1.1), v("ticks", ticks, -4.8, 0.8, {}, [80, -80, 88, 80]),
      ...o.rooms.map((r) => { const e = rag(r.f, 0.9, 4.5); return v(r.id, both2(fan, e), 2.05, 1.2, { name: n(...r.name), beats: r.beats ?? 4 }, bounds(e)); }),
      ...o.lines.map((f, i) => v(`line${i}`, both2(fan, f), -2.1, 0.75, { beats: 1.5 }, bounds(f))), ...(o.volumes ?? []),
    ],
    props: [{ id: "speckle", model: "cath:speckle", at: [0, 0, 0], up: [0, 1, 0], shown: true, args: { unit: U } }, DYE, ...(o.props ?? [])], spots: o.spots,
  };
}
const bounds = (f: Flat): [number, number, number, number] => { let a = 99, b = 99, c = -99, d = -99; for (let x = -88; x <= 88; x += 1) for (let y = -84; y <= 86; y += 1) if (f(x, y) < 1.2) (a = Math.min(a, x)), (b = Math.min(b, y)), (c = Math.max(c, x)), (d = Math.max(d, y)); return [a - 4, b - 4, c + 4, d + 4]; };
const seg2 = (a: [number, number], b: [number, number], t: number): Flat => lobe(a, b, t, t);
/** Four chambers from the apex: right heart on the left of the picture, apex up. */
export const FOUR = {
  rooms: [
    { id: "rv", name: ["the right ventricle", "右心室"], f: melt(10, lobe([-21, 5], [-7, 42], 15, 7), oval(-26, 4, 15, 10)), beats: 5 }, { id: "lv", name: ["the left ventricle", "左心室"], f: melt(8, lobe([25, 10], [20, 44], 16.5, 9), oval(26, 6, 18, 11)), beats: 6 },
    { id: "ra", name: ["the right atrium", "右心房"], f: melt(8, oval(-24, -36, 21, 26), oval(-22, -18, 16, 12)), beats: 2 }, { id: "la", name: ["the left atrium", "左心房"], f: melt(8, oval(26, -36, 19, 24), oval(26, -20, 15, 12)), beats: 2 },
  ] as Room2[],
  lines: [melt(2, seg2([-41, -8], [-29, 1], 0.9), seg2([-29, 1], [-22, 3], 0.8)), melt(2, seg2([-5, -6], [-12, 2], 0.9), seg2([-12, 2], [-18, 4], 0.8)), melt(2, seg2([9, -8], [17, 1], 0.9), seg2([17, 1], [24, 4], 0.8)), melt(2, seg2([43, -8], [34, 1], 0.9), seg2([34, 1], [27, 4], 0.8))] as Flat[],
  wall: melt(16, lobe([2, 6], [6, 44], 44, 21), oval(1, -34, 53, 38)) as Flat,
};
/** Something bright pushed along on the echo: seen up to where the hand has brought it. `prop` moves it; `r` half its width: two tracks if hollow. */
export function track(id: string, name: [string, string], way: [number, number][], r: number, o: { hollow?: boolean; parts?: number; x?: number; when?: string; from?: number; to?: number } = {}): { volumes: VolSpec[]; prop: PropSpec } {
  const c = new Curve(way.map(([x, y]) => [x, y, 0] as V3), 12), N = o.parts ?? 9, U = 1.72, p = (): number => { const q = T?.field.props.get(id); return q && q.shown ? (o.from ?? 0) + ((o.to ?? 1) - (o.from ?? 0)) * q.phase : 0; };
  return {
    prop: { id, name: n(...name), model: "cath:nothing", at: [0, 0, 0] },
    volumes: Array.from({ length: N }, (_, i): VolSpec => {
      const a = i / N, b = (i + 1) / N, f: Flat = (x, y) => { const { u, d } = c.nearest([x, y, 0]), e = Math.max(a - u, u - b) * c.length; return Math.max(o.hollow ? Math.abs(d - r) - 0.95 : d - r, e, u <= 0.0001 || u >= 0.9999 ? d - (o.hollow ? r + 0.95 : r) + 0.4 : -9); }, w = bounds((x, y) => { const q = c.nearest([x, y, 0]); return Math.max(q.d - r - 1, Math.max(a - q.u, q.u - b) * c.length); });
      return { id: `${id}${i}`, solid: flat(f, 4), lo: [w[0], w[1], -6], hi: [w[2], w[3], 6], h: 0.8, moves: 0, still: true, xray: true, layers: [{ kind: "calcium" }], get mu() { return -((o.x ?? 2.6) / 8) * U * clamp(p() * N - i, 0, 1); } };
    }),
  };
}
/** One bright thing that is there while its prop is shown (grown by its phase). */
export function gleam(id: string, name: [string, string], f: Flat, x = 2.6, at: V3 = [0, 0, 0]): { volumes: VolSpec[]; prop: PropSpec } {
  const w = bounds(f), U = 1.72;
  return { prop: { id, name: n(...name), model: "cath:nothing", at }, volumes: [{ id: `${id}0`, solid: flat(f, 4), lo: [w[0], w[1], -6], hi: [w[2], w[3], 6], h: 0.8, moves: 0, still: true, xray: true, layers: [{ kind: "calcium" }], get mu() { const q = T?.field.props.get(id); return q?.shown ? -(x / 8) * U * clamp(q.phase, 0, 1) : 0; } }] };
}
export { flat, lobe, melt, oval, seg2 };

/* ---------------- valves by catheter ---------------- */

/** From the groin round the arch and down to the leaves. */
export const TO_ROOT: V3[] = [...RAIL.slice(0, 9), [-16, 82, 0], [-15, 64, 6], up1(40), up1(24), up1(13)];
/** With the blood: from the valve up, over the arch and down. */
export const FLOW: V3[] = [up1(0), up1(20), up1(42), up1(62), ...RAIL.slice(4, 10).reverse(), [30, 14, -52], [28, -20, -52]];
/** The rapid pacing that keeps the heart still, and its end. */
export const still = (t: Theatre, rate = 180): void => { t.body.rhythm = "paced"; t.body.pacedRate = rate; t.body.add({ id: "still", co: 0.42, on: 1, last: Infinity, off: 4 }); };
export const beats = (t: Theatre, as: "sinus" | "af" | "lbbb" = "sinus"): void => { t.body.end("still"); t.body.rhythm = as; };
export interface Tavr { size?: number; lao?: number; target?: V3; pigtail?: "radial" | "groin"; pacing?: boolean; toe?: boolean; big?: number; calcium?: { heavy?: number; two?: boolean; seed?: number; x?: number } | false; props?: PropSpec[]; volumes?: VolSpec[]; tubes?: TubeSpec[] }
/** The root on the screen as every valve through a catheter is seen: chest turned a little to the left, calcium on the leaves, root and coronaries for dye, wires over the arch. */
export function tavr(o: Tavr = {}): FieldSpec {
  const size = o.size ?? 156, U = size / 100, c = chest({ size, big: o.big ?? 1, y0: -110, y1: 132 }), P: V3[] = o.pigtail === "radial" ? [...RADIAL.slice(0, 7), up1(34), up1(16), add(up1(6), mul(e1, -7)), add(up1(3), mul(e1, -2)), add(up1(7), mul(e1, 2)), add(up1(11), mul(e1, -1))] : [...DESCENDING.slice(0, 6).reverse(), [28, 80, -36], [16, 94, -24], [2, 90, -12], [-10, 78, -1], [-14, 58, 6], up1(34), up1(16), add(up1(6), mul(e1, -7)), add(up1(3), mul(e1, -2)), add(up1(7), mul(e1, 2)), add(up1(11), mul(e1, -1))];
  return {
    ...carm(size, o.target ?? [7, 33, 0], o.lao ?? 12), volumes: [...c.volumes, root(U), ...(o.calcium === false ? [] : [calcium(U, o.calcium ?? {})]), ...(o.volumes ?? [])], tubes: [...coronaries(), ...(o.tubes ?? [])],
    props: [
      ...c.props, ...(o.toe ? [{ id: "toe", model: "cath:toe", at: [0, 0, 0], up: [0, 1, 0], shown: true, args: { unit: U, tip: 4 } } as PropSpec] : []),
      passed("pigtail", ["the pigtail in the root", "主动脉根部猪尾导管"], "pigtail", P, U), passed("pace", ["the temporary pacing wire", "临时起搏导线"], "pacewire", [...RIGHT_NECK, ...RV_APEX], U, { beat: [-0.6, 1.2, 0] }),
      passed("guide", ["the guiding catheter", "造影导管"], "catheter", TO_ROOT, U), passed("cross", ["the straight wire", "直头导丝"], "wire", [...TO_ROOT, V0, up1(-15), up1(-28), [28, -27, 0], [36, -32, 2]], U, { from: 0.93 }), passed("pigLV", ["the pigtail in the ventricle", "左室内猪尾导管"], "pigtail", [...TO_ROOT, V0, up1(-16), [20, -20, -2], [30, -26, 2], [32, -18, 4], [25, -16, 2], [22, -22, 0]], U, { from: 0.86 }),
      passed("rail", ["the stiff wire", "超硬导丝"], "stiff", RAIL, U), ...(o.props ?? []),
    ],
    spots: { valve: V0, sinus: up1(9), lv: [26, -24, 0], lm: cusp(0, 19, 15), rca: cusp(2, 18, 15), leak: add(up1(-3), mul(e1, 12)), arch: [8, 96, -20], apexRV: AT.apexRV, crown: up1(34) },
  };
}
/** A sheath, delivery system or balloon catheter along the rail, up to a place so many mm above the valve. */
export const onRail = (id: string, name: [string, string], what: string, mm: number, U: number, from = 0.05): PropSpec => passed(id, name, what, RAIL, U, { from, to: share(RAIL, up1(mm)) });
/** The wrist, thumb side up: skin, tendons, and the radial artery just under the skin. */
export function wrist(o: { props?: (g: { enter: V3; way: V3 }) => PropSpec[] } = {}): FieldSpec {
  const top = (x: number, y: number): number => 1.0 * Math.exp(-(((x - 7 - 0.04 * y) / 3.4) ** 2)) + 0.7 * Math.exp(-(((x - 0.5 + 0.02 * y) / 2.8) ** 2)) + 2.2 * Math.exp(-(((x + 21) / 7) ** 2)) - 1.1 * Math.exp(-(((x + 11) / 4) ** 2)) - 17 * Math.abs(x / 33) ** 2.6 - 0.02 * y - [-13.5, -17.5, -20].reduce((s, q, i) => s + (0.55 - 0.12 * i) * Math.exp(-(((y - q + 0.0018 * x * x) / 0.8) ** 2)), 0);
  const y0 = 2, enter: V3 = [-11, y0, top(-11, y0)], way = norm([0, -0.8, 0.62]), art = [-34, -14, 6, 20, 34].map((y): V3 => [-11.2 + 0.02 * y, y, top(-11, y) - 4]);
  return {
    view: "open", size: 66, camera: { at: [0, -52, 208], target: [-3, 0, -1], up: [0, 1, 0], fov: 20 },
    volumes: [{ id: "skin", name: n("the skin of the wrist", "腕部皮肤"), solid: rough((x, y, z) => Math.max((z - top(x, y)) * 0.8, (-22 - z) * 0.9, Math.abs(y) - 39), 0.12, 4, 6), lo: [-37, -41, -26], hi: [37, 41, 5], h: 0.62, layers: [{ kind: "skin", in: (x, y, z) => top(x, y) - z - 1.4 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - 3.8 }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - 4.6 }, { kind: "tendon" }] }],  /* the wrist has no muscle belly: fascia, then the tendons */
    tubes: [{ id: "radial", name: n("the radial artery", "桡动脉"), kind: "artery", pts: art, r: 1.35, flow: "artery" }], slits: [],
    props: (o.props ?? (() => []))({ enter, way }), spots: { enter, in1: [-13, 0, top(-13, 0)], into: [-11, 9, top(-11, 9) - 4] }, lo: [-36, -40, -26], hi: [36, 40, 10], drape: { shape: "slot", w: 58, h: 48, z: 0 },
  };
}
/** Two gloved hands on the breastbone, pressed by each stroke: for `strike` with the tool "palms". */
addTool("palms", "mallet", "Both hands", "双手", { model: "hands" });
export function sternum(): FieldSpec {
  const top = (x: number, y: number): number => -26 * Math.abs(x / 96) ** 2.4 - 3 * Math.exp(-((x / 12) ** 2)) + 7 * Math.exp(-((((Math.abs(x) - 50) / 30) ** 2) + ((y - 12) / 34) ** 2)) - 0.0016 * (y - 20) ** 2 + 0.8 * Math.sin(y * 0.19 - Math.abs(x) * 0.05) * Math.exp(-(((Math.abs(x) - 26) / 16) ** 2));
  let seen = 0, t0 = -9;
  const at: V3 = [0, 0, 0], base: V3 = [0, -8, top(0, -8) + 1], push = (): number => { const p = T?.field.props.get("hands"); if (!p || !T) return 0; if (p.goalPhase > seen + 1e-4) (seen = p.goalPhase), (t0 = T.t); const k = Math.sin(Math.min(1, Math.max(0, (T.t - t0) / 0.42)) * Math.PI); T.field.soft.holds.set("cpr", { at: base, to: [0, 0, -30 * k], r: 34, grip: 1 }); return k; };
  for (const k of [0, 1, 2] as const) Object.defineProperty(at, k, { get: () => base[k] - (k === 2 ? 26 * push() : 0), enumerable: true });
  return {
    view: "open", size: 210, camera: { at: [0, -190, 640], target: [0, 0, -4], up: [0, 1, 0], fov: 20 },
    volumes: [{ id: "skin", name: n("the chest", "胸壁"), solid: rough((x, y, z) => Math.max((z - top(x, y)) * 0.9, -58 - z, Math.abs(y) - 88, Math.abs(x) - 108), 0.3, 11, 4), lo: [-110, -90, -60], hi: [110, 90, 12], h: 2.1, layers: [{ kind: "areola", in: (x, y, z) => Math.max(top(x, y) - z - 5, Math.hypot(Math.abs(x) - 62, y - 14) - 11 - 1.2 * Math.sin(x)) }, { kind: "skin", in: (x, y, z) => top(x, y) - z - 5 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - 14 }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - 15.4 }, { kind: "muscle" }] }],  /* the pocket is made on the pectoral fascia */
    props: [{ id: "hands", name: n("the breastbone", "胸骨下半段"), model: "cath:hands", at, up: [0, 1, 0] }], spots: { press: base }, lo: [-104, -86, -58], hi: [104, 86, 16], drape: { shape: "slot", w: 186, h: 146, z: 0 },
  };
}
addProp("cath:hands", () => {
  const hand = (s: number, z: number, tilt: number): Shape => {
    const g: Shape[] = [], r = (x: number, y: number, h: number): V3 => { const c = Math.cos(tilt), q = Math.sin(tilt); return [s * (x * c - y * q), x * q + y * c, h + z]; };
    g.push(pipe([r(46, -6, 40), r(30, -3, 17), r(14, 0, 6), r(-4, 3, 5), r(-14, 4, 5)], (u) => 17 + 3 * Math.sin(u * 3) - 7 * smooth(0.8, 1, u), { seg: 22, rings: 26, flat: 0.62, up: [0, 1, 0] }));
    for (let i = 0; i < 4; i++) g.push(pipe([r(-8, 15 - i * 8.4, 6), r(-24, 17 - i * 9, 10), r(-37, 16.5 - i * 8.6, 6), r(-45, 15 - i * 8, -2)], (u) => (5.6 - (i === 3 ? 0.9 : 0)) * (1 - 0.18 * u) * (1 + 0.06 * Math.cos(u * 18)), { seg: 14, rings: 26 }), pipe([r(-44.5, 15.1 - i * 8, -1.8), r(-46.6, 14.8 - i * 8, -4)], (u) => (4.5 - (i === 3 ? 0.8 : 0)) * Math.sqrt(Math.max(0.02, 1 - u * u)), { seg: 14, rings: 6 }));
    g.push(pipe([r(22, 10, 14), r(8, 22, 14), r(-8, 27, 9), r(-16, 27, 5)], (u) => 7 - 2 * u, { seg: 14, rings: 20 }));
    return join(...g);
  };
  const arm = (tilt: number, z: number): Shape => { const c = Math.cos(tilt), q = Math.sin(tilt), r = (x: number, y: number, h: number): V3 => [x * c - y * q, x * q + y * c, h + z]; return pipe([r(42, -5, 38), r(60, -6, 70), r(110, -9, 150), r(230, -16, 320)], (u) => 19 + 16 * u, { seg: 26, rings: 18 }); };
  return { parts: [lit(hand(1, 5, -0.22), "glove"), lit(hand(1, 23, 0.42), "glove"), lit(join(arm(-0.22, 5), arm(0.42, 23)), "blue")] };
});
/** An arterial cannula tied into a vessel: clear wire-wound tube with a red line running in it. */
addProp("cath:cannula", (_s, a) => {
  const dirless = a.way as V3[], z = norm([-0.55, 0.42, 0.72]), x = norm(cross([0, 1, 0], z)), y = cross(z, x), L = dirless.map((p): V3 => [dot(p, x), dot(p, y), dot(p, z)]), c = new Curve(L, 12), m = Math.floor(c.length / 2.2);
  return { parts: [lit(pipe(c, 2.6, { seg: 16, rings: 70 }), "red"), lit(pipe(c, 3.2, { seg: 18, rings: 80 }), "clear"), lit(join(...Array.from({ length: m }, (_, i) => { const u = (i + 0.5) / m, p = c.at(u), t = c.tangent(u); return pipe([mad(p, t, -0.22), mad(p, t, 0.22)], 3.24, { seg: 16, rings: 1 }); })), "steel"), lit(join(...[0.1, 0.13].map((u) => { const p = c.at(u), t = c.tangent(u); return pipe([mad(p, t, -0.45), mad(p, t, 0.45)], 3.7, { seg: 16, rings: 1 }); })), "thread")], sink: 26 };
});
/** The heart's long axis from beside the breastbone: right ventricle in front, the left with the aorta leaving to the right of the picture, left atrium behind. */
export const LONG = {
  rooms: [
    { id: "rv", name: ["the right ventricle", "右心室"], f: melt(8, lobe([-30, 44], [22, 50], 8, 9)), beats: 3 }, { id: "lv", name: ["the left ventricle", "左心室"], f: melt(12, lobe([-46, -8], [0, 4], 17, 21), oval(-20, 0, 32, 20)), beats: 6 },
    { id: "la", name: ["the left atrium", "左心房"], f: oval(40, -26, 25, 17), beats: 2 }, { id: "ao", name: ["the aortic root", "主动脉根部"], f: melt(6, lobe([18, 14], [34, 18], 11.5, 13.5), lobe([36, 18], [92, 26], 12, 12.5)), beats: 1 },
  ] as Room2[],
  lines: [melt(2, seg2([13, 0], [2, -6], 0.9), seg2([2, -6], [-9, -7], 0.8)), melt(2, seg2([18, -24], [8, -18], 0.9), seg2([8, -18], [0, -15], 0.8)), seg2([20, 26.5], [88, 38.5], 0.9), seg2([22, 2.5], [88, 13.5], 0.9)] as Flat[],
  wall: melt(14, lobe([-44, -6], [4, 8], 31, 34), oval(40, -26, 29, 21), lobe([-28, 44], [30, 46], 14, 15), lobe([30, 16], [94, 26], 17, 17)) as Flat,
};
/** A valve's frame on that view: two bright combs along the walls, and thin leaves between that part and meet. */
export const framed = (): VolSpec[] => { const comb = (y0: number, y1: number): Flat => (x, y) => { const t = clamp((x - 11) / 36, 0, 1), e = y0 + (y1 - y0) * t + 1.1 * Math.sin(x * 1.25); return Math.max(Math.abs(y - e) - 1.25, Math.abs(x - 29) - 18); }, U = 1.72; return [comb(24, 30), comb(3.5, 8), seg2([20, 22], [31, 19], 0.75), seg2([20, 6], [31, 11], 0.75)].map((f, i): VolSpec => { const w = bounds(f); return { id: `frame${i}`, solid: flat(f, 4), lo: [w[0], w[1], -6], hi: [w[2], w[3], 6], h: 0.7, moves: 0, still: true, xray: true, beats: i > 1 ? 2.4 : 0.6, layers: [{ kind: "calcium" }], mu: -((i > 1 ? 1.8 : 3.2) / 8) * U }; }); };
/** Small pads of felt under the corners of a purse-string. */
addProp("cath:felt", (_s, a) => ({ parts: [lit(join(...((a.pads as V3[]) ?? []).map((p, i) => { const t = i * 1.0472 + 0.5, c = Math.cos(t + 1.57), s = Math.sin(t + 1.57); return pipe([[p[0] - c * 1.9, p[1] - s * 1.9, p[2] - 0.1], [p[0] + c * 1.9, p[1] + s * 1.9, p[2] - 0.1]], 1.15, { seg: 10, rings: 3, flat: 0.42, up: [-s, c, 0] }); })), "white")] }));
/** Threads that hold the edges of the pericardium up to the skin. */
addProp("cath:stays", (_s, a) => ({ parts: [lit(join(...((a.from as V3[]) ?? []).map((p) => { const w = Math.sign(p[1] + 2); return pipe([p, [p[0], p[1] + w * 2.5, p[2] + 14], [p[0] + (p[0] - 5) * 0.2, p[1] + w * 5, 1.6], [p[0] + (p[0] - 5) * 0.5, p[1] + w * 17, 0.4], [p[0] + (p[0] - 5) * 0.8, p[1] + w * 34, -4]], 0.24, { seg: 6, rings: 40 }); })), "thread")] }));
/** A clamp laid on the skin to show a place on the screen. */
addProp("cath:pointer", (_s, a) => { const t = a.tip as V3, U = num(a, "unit", 1.8); return { parts: [shade(join(pipe([t, [t[0] + 18, t[1] - 10, t[2]], [t[0] + 46, t[1] - 22, t[2] + 4], [t[0] + 90, t[1] - 44, t[2] + 6]], (u) => 0.9 + 1.6 * u, { rings: 20 }), pipe([t, [t[0] + 16, t[1] - 13, t[2]], [t[0] + 42, t[1] - 30, t[2] + 4], [t[0] + 84, t[1] - 58, t[2] + 6]], (u) => 0.9 + 1.6 * u, { rings: 20 })), 1.5, U)] }; });
/** A soft sleeve that holds a small chest wound open: outer ring on the skin, sheath down through the wall. */
addProp("cath:guard", (_s, a) => {
  const w = num(a, "w", 17), h = num(a, "h", 12), d = num(a, "deep", 24), N = 48, pos: number[] = [], nor: number[] = [], idx: number[] = [], R: [number, number][] = [[1.16, 1.4], [1.04, 0.6], [1, -1.5], [0.98, -d * 0.4], [0.99, -d * 0.75], [1.03, -d]];
  R.forEach(([k, z], i) => { for (let j = 0; j < N; j++) { const t = (j / N) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), g = 1 + 0.012 * Math.sin(t * 11 + z) * (i > 1 ? 1 : 0); pos.push(c * w * k * g, s * h * k * g - 1, z); nor.push(...norm([-c / w, -s / h, i < 2 ? 0.12 : 0.01])); } });
  for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < N; j++) { const p = i * N + j, q = i * N + ((j + 1) % N); idx.push(p, p + N, q, q, p + N, q + N); }
  const ring = pipe(Array.from({ length: N + 1 }, (_, j): V3 => { const t = (j / N) * 2 * Math.PI; return [Math.cos(t) * w * 1.2, Math.sin(t) * h * 1.22 - 1, 1.5 - 1.2 * Math.cos(t) ** 2]; }), 1.5, { seg: 14, rings: 96 });
  return { parts: [lit({ pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx) }, "glove"), lit(ring, "green")], sink: 20 };
});
