/**
 * Dye work in vessels: runs that fill, travel and wash out, with the still picture subtracted (DSA) or not; lung arteries,
 * coronaries and grafts, the atrial septum, the neck and the head; stents, balloons on a bend, filters, a stent retriever,
 * shunts, clips. Same body as cath.ts: x to the picture's right (the patient's left), y to the head, z to the operator, mm.
 */
import type { Field, FieldSpec, Name, PropSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { blend, both, box, capsule, cut, ellipsoid, grow, rough, sphere, torus, tube, union, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { add, clamp, cross, Curve, dot, lerp3, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import type { Shape } from "../view/gl.ts";
import { addProp, prop, type Args } from "../view/props.ts";
import { join } from "../view/shape.ts";
import type { Part } from "../view/instruments.ts";
import { AT, carm, chest, contrast, echo, gleam, gone, groin, hub, IVC, kind, lobe, melt, oval, passed, pipe, seg2, shade, track, watch } from "./cath.ts";
import { n } from "../cases/book.ts";

addTool("bite", "catheter", "Biopsy forceps", "活检钳", { sound: "snip" });
type Flat = (x: number, y: number) => number;
const num = (a: Args, k: string, d: number): number => (typeof a[k] === "number" ? (a[k] as number) : d);

/* ---------------- dye: when it comes, how it goes, and the picture it is taken from ---------------- */

interface Run { a: number; b: number; v: number; sub: boolean; end?: number }
let T: Theatre | null = null;
const runs = new Map<string, Run>(), lit = new WeakMap<TubeSpec, () => number>();
let last: Run | null = null, map = false;
/** Call from the case's `start`. */
export const begin = (t: Theatre): void => { T = t; runs.clear(); last = null; map = false; watch(t); };
/** How full a place is: `run` names the injection (or several, by comma), `delay` when the dye gets there (s), `tau` how fast it washes out. */
export const dyed = (run: string, wait: number | (() => number) = 0, tau = 1.9) => (): number => {
  let m = 0;
  const delay = typeof wait === "number" ? wait : wait();
  for (const k of run.split(",")) {
    const p = runs.get(k);
    if (!p || !T) continue;
    const s = T.t - delay, b = Math.max(p.b, p.a + 0.9);
    if (s > p.a) m = Math.max(m, (1 - Math.exp(-(Math.min(s, b) - p.a) / 0.28)) * Math.exp(-Math.max(0, s - b) / tau));
  }
  return m;
};
/** How far the still picture is taken away just now. */
const subtracted = (): number => {
  if (map) return 0.62;
  if (!last?.sub || !T) return 0;
  // back to the plain screen after a while, or as soon as something is moved
  const g = T.goal?.do, b = Math.max(last.b, last.a + 1);
  if (last.end === undefined && T.t > b && (g === "thread" || g === "deploy" || g === "place" || T.t > b + 6)) last.end = T.t;
  return smooth(last.a - 0.05, last.a + 0.2, T.t) * (last.end === undefined ? 1 : 1 - smooth(last.end, last.end + 0.5, T.t));
};
/** The dye getters, the subtraction and the bones that fade with it are put on the field the first time it is entered. */
const hook = (f: Field): void => {
  if (Object.getOwnPropertyDescriptor(f, "dsa")?.get) return;
  Object.defineProperty(f, "dsa", { get: subtracted, set: () => undefined, configurable: true });
  for (const t of f.tubes.values()) { const l = lit.get(t.spec); if (l) Object.defineProperty(t, "dye", { get: l, set: () => undefined, configurable: true }); }
  const d = f.props.get("dye");
  if (d) { let v = d.goalPhase; Object.defineProperty(d, "goalPhase", { get: () => (subtracted(), v), set: (x: number) => void (v = x), configurable: true }); }
  for (const id of ["bones", "lungs"]) { const p = f.props.get(id); if (p) Object.defineProperty(p, "goalPhase", { get: () => 1 - subtracted(), set: () => undefined, configurable: true }); }
};
/** Dye by hand: hold to inject. `sub`: bone is taken away while it runs. */
export const dye = (run: string, ml: number, of: Name, o: { sub?: boolean; say?: Name; in?: string; first?: (t: Theatre) => void; then?: (t: Theatre) => void } = {}): Goal => ({
  do: "inflate", prop: "dye", tool: "injector", label: n("Contrast", "造影剂"), unit: "mL", ok: [ml * 0.8, ml * 1.1], max: ml * 1.5, s: 1.8, of, in: o.in,
  say: o.say ?? n(`Hold to inject contrast and watch it fill: ${of.en}`, `按住注射造影剂并观察充盈：${of.zh}`),
  first: (t) => { hook(t.field); o.first?.(t); },
  on: (t, v) => { if (v <= 0) return; if (!last || last.v < 0 || !run.split(",").every((r) => runs.get(r) === last) || v < last.v) { last = { a: t.t, b: t.t, v, sub: !!o.sub }; for (const r of run.split(",")) runs.set(r, last); } else if (v > last.v) (last.b = t.t), (last.v = v); },
  then: (t) => { if (last) last = { ...last }; o.then?.(t); },
});
/** Roadmap: the vessels stand white on a flattened picture and only what moves is dark. */
export const roadmap = (t: Theatre, on: boolean): void => { hook(t.field); map = on; };
/** A vessel that shows only while its own dye runs. */
export function art(id: string, name: [string, string], pts: V3[], r: TubeSpec["r"], o: { run?: string; delay?: number | (() => number); tau?: number; x?: number; flow?: "artery" | "vein"; when?: () => number; hidden?: boolean } = {}): TubeSpec {
  const l = dyed(o.run ?? id, o.delay ?? 0, o.tau), k = o.x ?? 1.5, s: TubeSpec = { id, name: n(...name), kind: o.flow ?? "artery", pts, r, flow: o.flow ?? "artery", moves: 0, lumen: true, hidden: o.hidden };
  lit.set(s, () => k * l() * (o.when?.() ?? 1));
  return s;
}
/** A wide one, or one of any shape, as a volume. `x`: how dark 10 mm of it is; `map`: stands white on a roadmap. */
export function pool(id: string, name: [string, string], solid: Sdf, lo: V3, hi: V3, U: number, o: { run?: string; delay?: number | (() => number); tau?: number; x?: number; h?: number; beats?: number; hidden?: boolean; amp?: number; when?: () => number; map?: boolean } = {}): VolSpec {
  const l = dyed(o.run ?? id, o.delay ?? 0, o.tau), mu = ((o.x ?? 0.6) / 10) * U;
  return { id, name: n(...name), solid: o.amp ? rough(solid, o.amp, 5, 3) : solid, lo, hi, h: o.h ?? 1.5, moves: 0, still: true, xray: true, hidden: o.hidden, beats: o.beats, layers: [{ kind: "artery" }], get mu() { return (mu * l() * (o.when?.() ?? 1) - (map && o.map ? 2.4 * mu : 0)) / (1 - 0.94 * subtracted()); } };
}
/** A fall of the lumen to `to` of itself at `u`, over `w` of the length: a narrowing to be multiplied into a radius. */
export const tight = (u: number, at: number, w: number, to: number): number => 1 - (1 - to) * Math.exp(-(((u - at) / w) ** 4));
/** One vessel and everything that leaves it, drawn by rule from a seed: long tapering lines with side branches. */
export function arbor(id: string, name: [string, string], from: V3, dir: V3, r0: number, o: { seed: number; run?: string; delay?: number | (() => number); x?: number; min?: number; max?: number; wind?: number; spread?: number; reach?: number; when?: () => number; keep?: (p: V3) => boolean; flat?: number; bury?: number }): TubeSpec[] {
  const out: TubeSpec[] = [], min = o.min ?? 0.55, keep = o.keep ?? (() => true);
  let q = o.seed * 7919 + 13;
  const rnd = (): number => ((q = (q * 16807) % 2147483647) / 2147483647);
  // inside the vessel it comes from it is drawn thin, so that the two do not darken each other
  const t0 = o.delay ?? 0.3, wait = (t: number): number | (() => number) => (typeof t0 === "number" ? t0 + t : () => t0() + t);
  const go = (p: V3, d: V3, r: number, t: number, gen: number, bury: number): void => {
    if (out.length >= (o.max ?? 40)) return;
    const N = 5, L = (12 + 11 * r) * (o.reach ?? 1) * (0.8 + 0.4 * rnd()), pts: V3[] = [p], ds: V3[] = [];
    let e = d;
    for (let i = 0; i < N; i++) {
      const s = norm(cross(e, Math.abs(e[2]) < 0.8 ? [0, 0, 1] : [1, 0, 0])), w = cross(e, s), k = (o.wind ?? 0.32) * (i % 2 ? 1 : -1) * (0.3 + rnd());
      e = norm(add(e, add(mul(s, k), mul(w, (rnd() - 0.5) * (o.flat ?? 0.5)))));
      const z = mad(pts[i], e, L / N);
      if (!keep(z)) break;
      pts.push(z);
      ds.push(e);
    }
    if (pts.length < 3) return;
    const m = pts.length - 1, end = Math.max(0.42, r * 0.5), len0 = L * (m / N);
    out.push(art(`${id}${out.length}`, name, pts, (u) => (r + (end - r) * u) * (bury > 0 ? 0.16 + 0.84 * smooth(bury * 0.3, bury, u * len0) : 1), { run: o.run, delay: wait(t), x: o.x, when: o.when }));
    for (let i = 1; i < m; i++) {
      const c = (r + ((end - r) * i) / m) * (0.62 + 0.16 * rnd());
      if (c < min) continue;
      const g = ds[i], s = norm(cross(g, Math.abs(g[2]) < 0.8 ? [0, 0, 1] : [1, 0, 0])), a = (o.spread ?? 0.75) * (0.75 + 0.5 * rnd()) * ((i + gen) % 2 ? 1 : -1);
      go(pts[i], norm(add(mul(g, Math.cos(a)), add(mul(s, Math.sin(a)), [0, 0, (rnd() - 0.5) * 0.4]))), c, t + 0.1 + 0.05 * i, gen + 1, r + ((end - r) * i) / m);
    }
  };
  go(from, norm(dir), r0, 0, 0, o.bury ?? 0);
  return out;
}

/* ---------------- things drawn along a bend ---------------- */

/** Places round a curve: middle, two ways across that do not twist, at `u`. */
function frames(c: Curve, a: number, b: number, N: number): (u: number) => { p: V3; e: V3; w: V3 } {
  const F: { p: V3; e: V3; w: V3 }[] = [];
  let e: V3 | null = null;
  for (let i = 0; i <= N; i++) { const u = a + ((b - a) * i) / N, t = c.tangent(u); e = e ? norm(sub(e, mul(t, dot(e, t)))) : norm(cross(t, Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])); F.push({ p: c.at(u), e, w: cross(t, e) }); }
  return (u) => { const x = clamp((u - a) / (b - a), 0, 1) * N, i = Math.min(N - 1, Math.floor(x)), k = x - i, A = F[i], B = F[i + 1]; return { p: lerp3(A.p, B.p, k), e: lerp3(A.e, B.e, k), w: lerp3(A.w, B.w, k) }; };
}
/** Many thin struts as one shape: pairs of ends. */
export function struts(ends: V3[], r: number): Shape {
  const m = ends.length / 2, pos = new Float32Array(m * 24), nor = new Float32Array(m * 24), idx = new Uint32Array(m * 24), box8 = [0, 1, 4, 1, 5, 4, 1, 2, 5, 2, 6, 5, 2, 3, 6, 3, 7, 6, 3, 0, 7, 0, 4, 7];
  for (let i = 0; i < m; i++) {
    const a = ends[i * 2], b = ends[i * 2 + 1], t = norm(sub(b, a)), e = norm(cross(t, Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), w = cross(t, e);
    for (let k = 0; k < 2; k++) for (let j = 0; j < 4; j++) { const c = j === 0 ? 1 : j === 2 ? -1 : 0, s = j === 1 ? 1 : j === 3 ? -1 : 0, p = k ? b : a, q = (i * 8 + k * 4 + j) * 3; for (let z = 0; z < 3; z++) (nor[q + z] = e[z] * c + w[z] * s), (pos[q + z] = p[z] + r * (e[z] * c + w[z] * s)); }
    for (let j = 0; j < 24; j++) idx[i * 24 + j] = i * 8 + box8[j];
  }
  return { pos, nor, idx };
}
const dot3 = (p: V3, d: V3, h: number, r: number): Shape => pipe([mad(p, d, -h / 2), mad(p, d, h / 2)], r, { seg: 10, rings: 2 });
/**
 * A tube of struts along `along` (its whole length): rings of zigzags joined by short links (`net`: a closed net instead).
 * `r0`, `r1` its radius at the two ends; `waist`, `at`, `wide` a narrowing not yet given way; `phase` lets it out from the
 * end of the path backwards, or all at once if `whole` (on a balloon).
 */
addProp("angio:stent", (_s, a, phase) => {
  const U = num(a, "unit", 1.5), c = new Curve(a.along as V3[], 12), L = c.length, r0 = num(a, "r0", 3), r1 = num(a, "r1", r0), cr = num(a, "crimp", 0.7), k = clamp(phase, 0, 1), pitch = num(a, "pitch", 2.6), cells = num(a, "cells", 8), whole = !!a.whole, flare = num(a, "flare", 0);
  const front = 1 - k * 1.25, F = frames(c, 0, 1, 40), w = num(a, "waist", 0), at = num(a, "at", 0.5), wd = num(a, "wide", 0.2);
  const R = (u: number): number => { const f = (r0 + (r1 - r0) * u) * (1 - w * Math.exp(-(((u - at) / wd) ** 4))) + flare * (smooth(0.1, 0, u) + smooth(0.9, 1, u)), o = whole ? smooth(0, 1, k) : smooth(front - 0.02, front + 0.22, u); return cr + (f - cr) * o; };
  const P = (u: number, t: number): V3 => { const f = F(u), q = R(u); return add(f.p, add(mul(f.e, Math.cos(t) * q), mul(f.w, Math.sin(t) * q))); }, e: V3[] = [], rows = Math.max(3, Math.round(L / pitch)), S = Math.PI / cells;
  for (let i = 0; i < rows; i++) {
    const u0 = i / rows, u1 = (i + (a.net ? 1 : 0.82)) / rows, tw = a.net ? (i % 2) * S : i * 0.35;
    for (let j = 0; j < cells; j++) { const t = j * 2 * S + tw; e.push(P(u0, t), P(u1, t + S), P(u1, t + S), P(u0, t + 2 * S)); if (!a.net && i < rows - 1 && (j + i) % 3 === 0) e.push(P(u1, t + S), P((i + 1) / rows, t + S)); }
  }
  if (a.table) return { parts: [{ s: struts(e, num(a, "strut", 0.11)), m: "satin" }, { s: join(...[0.004, 0.996].flatMap((u) => [0, 1, 2].map((i) => dot3(P(u, i * 2.1), c.tangent(u), 1, 0.3))), pipe([c.at(0), mad(c.at(0), c.tangent(0), -14), add(mad(c.at(0), c.tangent(0), -30), [0, -4, 0.4])], 0.24, { rings: 30 })), m: "steel" }] };
  const parts = [shade(struts(e, num(a, "strut", 0.11)), num(a, "x", 0.6), U)], m = num(a, "marks", 4);
  if (m) parts.push(shade(join(...[0.004, 0.996].flatMap((u) => Array.from({ length: m }, (_, i) => { const t = (i * 2 * Math.PI) / m + 0.6; return dot3(P(u, t), c.tangent(u), 1.1, num(a, "dot", 0.38)); }))), 1.5, U));
  if (!whole && k < 0.995 && a.bare !== true) { const q = clamp(front, 0.02, 1); parts.push(shade(pipe(c, num(a, "sheath", cr + 0.35), { seg: 10, rings: 40, a: 0, b: q }), 0.42, U), shade(pipe(c, num(a, "sheath", cr + 0.35) + 0.1, { seg: 10, rings: 2, a: Math.max(0, q - 1.4 / L), b: q }), 1.3, U)); }
  return { parts, live: 0.03 };
});
export const stent = (id: string, name: [string, string], along: V3[], U: number, args: Args): PropSpec => { const c = new Curve(along, 12), m = c.at(0.5); return { id, name: n(...name), model: "angio:stent", at: [0, 0, 0], up: [0, 1, 0], args: { unit: U, slide: c.tangent(0.5), ...args, along, mid: m } }; };
/** A balloon that follows the vessel: from `u0` to `u1` of `along`, `mm` wide, `waist` where the disease holds it until it gives. */
addProp("angio:balloon", (_s, a, phase) => {
  const U = num(a, "unit", 1.5), c = new Curve(a.along as V3[], 12), k = clamp(phase, 0, 1.12), a0 = num(a, "u0", 0), a1 = num(a, "u1", 1), r = num(a, "mm", 3) / 2, w = num(a, "waist", 0.3) * (1 - num(a, "gives", 0.8) * smooth(0.7, 1, k)), at = num(a, "at", 0.5), L = c.length, sh = num(a, "shaft", 0.42), e = clamp((r * 1.6) / ((a1 - a0) * L), 0.02, 0.2);
  const end = (u: number): number => Math.sqrt(1 - (1 - clamp(u / e, 0, 1)) ** 2), R = (u: number): number => Math.max(sh, (sh * 1.15 + (r - sh * 1.15) * smooth(0, 0.85, k)) * Math.min(1, end(u), end(1 - u)) * (1 - w * Math.exp(-(((u - at) / num(a, "wide", 0.12)) ** 2)))), T2 = [0.06, 0.94].map((q) => a0 + (a1 - a0) * q);
  return { parts: [shade(pipe(c, R, { seg: 18, rings: 60, a: a0, b: a1 }), num(a, "x", 0.8) * (0.12 + 0.88 * smooth(0.1, 0.9, k)), U), shade(join(...T2.map((u) => dot3(c.at(u), c.tangent(u), Math.max(0.8, r * 0.4), Math.max(0.42, sh * 1.1)))), 1.6, U), shade(pipe(c, sh, { seg: 8, rings: 60, a: 0, b: Math.min(1, a1 + 5 / L) }), 0.4, U)], live: 0.03 };
});
export const bendy = (id: string, name: [string, string], mm: number, along: V3[], u0: number, u1: number, U: number, args: Args = {}): PropSpec => ({ id, name: n(...name), model: "angio:balloon", at: [0, 0, 0], up: [0, 1, 0], args: { unit: U, mm, u0, u1, ...args, along } });
/** Bones and lungs of the chest that fade as the picture is subtracted. */
addProp("angio:bones", (s, a, phase) => { const m = prop("cath:bones", s, { ...a, k: num(a, "k", 1) * Math.max(0.03, clamp(phase, 0, 1)) }); return { ...m, live: 0.2 }; });
addProp("angio:lungs", (s, a, phase) => (phase < 0.62 ? { parts: [], live: 0.3 } : { ...prop("cath:lungs", s, a), live: 0.36 }));

/** Forceps at the end of a catheter: they open as they go forward and close on what they reach. Tip at the origin, going along +z. */
addProp("angio:jaws", (_s, a, phase) => {
  const U = num(a, "unit", 1.5), k = clamp(phase, 0, 1), o = 0.1 + 0.62 * smooth(0, 0.3, k) * (1 - smooth(0.72, 0.95, k)), z = -num(a, "reach", 10) * (1 - smooth(0.1, 0.72, k)), cup = (s: number): Shape => pipe([[0, 0, z - 3.6], [s * Math.sin(o) * 1.6, 0, z - 3.6 + Math.cos(o) * 1.6], [s * Math.sin(o) * 3.6, 0, z - 3.6 + Math.cos(o) * 3.6]], (u) => 0.42 + 0.5 * Math.sin(Math.min(1, u * 1.15) * Math.PI) ** 0.7, { seg: 10, rings: 14 });
  return { parts: [shade(join(cup(1), cup(-1)), 1.7, U), shade(pipe([[0, 0, -num(a, "reach", 10) - 4], [0, 0, z - 3.4]], 0.62, { seg: 8, rings: 3 }), 1.0, U)], live: 0.03 };
});
kind("forceps", { a: 0, b: 3.4, r: 0.85, x: 1.6 }, { a: 3, b: Infinity, r: 0.62, x: 0.75 });
addTissue("fishflesh", "carcinoma", { a: [0.34, 0.25, 0.22], b: [0.46, 0.37, 0.33], c: [0.3, 0.02, 0.02], vessels: 0.25, sheet: 5, size: 1.4, relief: [0.1, 0.1, 0.05], under: [0.8, 0.45, 0.35], thin: 0.6, rough: 0.3, wet: 1 });
addTissue("gauze", "tendon", { a: [0.36, 0.38, 0.38], b: [0.46, 0.48, 0.48], c: [0.42, 0.2, 0.18], pattern: 0, size: 3, vessels: 0, relief: [0.02, 0.05, 0.08], rough: 0.85, wet: 0.15, thin: 0.3, ooze: 0 });

/* ---------------- a chest for runs ---------------- */

export const NOTHING: PropSpec = { id: "dye", model: "cath:nothing", at: [0, 0, 0] };
/** Chest, heart shadow and C-arm, with bone that can be subtracted. */
export function thorax(o: { size: number; target: V3; lao?: number; cranial?: number; big?: number; ra?: number; y0?: number; y1?: number; beats?: number }): Pick<FieldSpec, "view" | "size" | "camera" | "lo" | "hi" | "volumes"> & { props: PropSpec[] } {
  const c = chest({ size: o.size, big: o.big, ra: o.ra, y0: o.y0 ?? -112, y1: o.y1 ?? 132, beats: o.beats });
  return { ...carm(o.size, o.target, o.lao ?? 0, o.cranial ?? 0), volumes: c.volumes, props: c.props.map((p) => (p.model === "cath:bones" || p.model === "cath:lungs" ? { ...p, model: p.model.replace("cath", "angio") } : p)) };
}

/* ---------------- the lung arteries ---------------- */

/** Up the vein, through the right heart and out into the trunk of the lung artery. */
export const TO_TRUNK: V3[] = [...IVC.slice(0, 4), [-31, -27, -4], [-28, -13, 3], [-19, -7, 11], [-7, -11, 18], [5, -13, 24], [14, -4, 26], [18, 14, 22], [21, 31, 13], [24, 43, 3]];
export const RIGHT_PA: V3[] = [[23, 47, -6], [14, 50, -13], [2, 49.5, -18], [-12, 46, -20], [-25, 41, -21], [-35, 32, -22], [-41, 19, -24], [-45, 3, -27]];
const LEFT_PA: V3[] = [[23, 47, -6], [31, 53, -14], [42, 55, -22], [51, 49, -28], [56, 38, -31]];
const TRUNK: V3[] = [[17, 18, 21], [20, 30, 14], [23, 41, 4], [23, 48, -6]];
const PA_BOX: [V3, V3] = [[-58, -8, -42], [72, 68, 34]];
/** Where the right main artery is narrowed or filled, for spots: u along RIGHT_PA. */
export const rightPA = new Curve(RIGHT_PA, 12);
/** Show another state of the right artery. */
export const turnTo = (t: Theatre, was: string, now: string): void => { gone(t, was, `${was}far`); t.field.show(now); t.field.show(`${now}far`); };
/** The trunk with both main arteries; the right one with its own radius along it. */
const flush = (p: V3, d: V3): Sdf => { const k = norm(d), c = dot(p, k); return (x, y, z) => x * k[0] + y * k[1] + z * k[2] - c; };
const R_END = RIGHT_PA[RIGHT_PA.length - 1], R_WAY = norm(sub(R_END, RIGHT_PA[RIGHT_PA.length - 2])), L_END = LEFT_PA[LEFT_PA.length - 1], L_WAY = norm(sub(L_END, LEFT_PA[LEFT_PA.length - 2]));
const trunkShape = (right: (u: number) => number, left: (u: number) => number, stump: boolean, mid: Sdf): Sdf => {
  // the three pockets of the valve at its root, the leaves as thin lines between them
  const ax = norm(sub(TRUNK[1], TRUNK[0])), e = norm(cross(ax, [0, 0, 1])), w = cross(ax, e), ring = (i: number, r: number, h: number): V3 => { const a = (i * 2 * Math.PI) / 3 + 0.5; return add(mad(TRUNK[0], ax, h), add(mul(e, Math.cos(a) * r), mul(w, Math.sin(a) * r))); };
  const root = union(...[0, 1, 2].map((i) => ellipsoid(ring(i, 5.4, 3), [7.4, 8.6, 7.4])));
  const all = blend(5, root, tube(TRUNK, (u) => 10.6 + 3.2 * smooth(0.1, 0.75, u)), both(tube(LEFT_PA, left), stump ? () => -9 : flush(L_END, L_WAY)), both(tube(RIGHT_PA, right), mid));
  return cut(all, union(...[0, 1, 2].map((i) => capsule(ring(i + 0.5, 12, 4), ring(i + 0.5, 1.5, -1), 0.8))), 1);
};
export function lungArteries(U: number, o: {
  /** Radius of the right one along it, by the name of the volume: only the first shows at the start. */
  right: Record<string, (u: number) => number>;
  left?: (u: number) => number;
  /** Something growing inside the right one. */
  mass?: Sdf;
  /** How well the far side of the disease fills (0–1), now. */
  past?: () => number; late?: () => number;
  /** Where along the right one the disease sits. */
  mid?: number;
  noLowerLeft?: boolean; run?: string; seed?: number; poor?: (p: V3) => boolean;
}): { volumes: VolSpec[]; tubes: TubeSpec[] } {
  const run = o.run ?? "pa", w: [string, string] = ["a branch of the lung artery", "肺动脉分支"], late = o.late ?? (() => 0), mid = o.mid ?? 0.4, cutAt = flush(rightPA.at(mid), rightPA.tangent(mid)), past = o.past ?? (() => 1), k0 = Object.keys(o.right)[0];
  // near and far side of the disease fill apart: the picture is cut in two at the narrowest place
  const volumes = Object.entries(o.right).flatMap(([id, r]): VolSpec[] => {
    let s = trunkShape(r, o.left ?? ((u) => 10 - 3 * u), !!o.noLowerLeft, cutAt), d = both(both(tube(RIGHT_PA, r), flush(R_END, R_WAY)), (x, y, z) => -cutAt(x, y, z));
    if (o.mass) (s = cut(s, o.mass, 1.2)), (d = cut(d, o.mass, 1.2));
    return [pool(id, ["the lung arteries", "肺动脉"], s, ...PA_BOX, U, { run, x: 0.85, h: 1.45, amp: 0.35, hidden: id !== k0, tau: 1.7 }), pool(`${id}far`, ["the right lung artery beyond the disease", "病变远端右肺动脉"], d, [-58, -8, -42], [16, 64, 0], U, { run, delay: late, when: past, x: 0.85, h: 1.45, amp: 0.35, hidden: id !== k0, tau: 1.9 })];
  });
  const go = (id: string, from: V3, dir: V3, r: number, seed: number, right: boolean, more = {}): TubeSpec[] => arbor(id, w, from, dir, r, { seed: seed + (o.seed ?? 0), run, delay: () => 0.12 + (right ? late() : 0), x: 1.4, when: right ? past : undefined, min: 0.75, max: 16, wind: 0.2, spread: 0.62, reach: 1.15, flat: 0.5, keep: (p) => p[1] < 118 && p[1] > -70 && Math.abs(p[0]) < 118 && (right ? p[0] < -20 : p[0] > 30) && !(right && o.poor?.(p)), ...more });
  const tubes = [
    ...go("ru", [-22, 43, -21], [-0.5, 0.86, 0.1], 5, 3, true, { bury: 7.4 }), ...go("ru2", [-31, 37, -22], [-0.93, 0.36, 0.3], 3.6, 11, true, { bury: 7 }), ...go("rm", [-41, 20, -24], [-0.8, -0.42, 0.5], 3.4, 5, true, { bury: 6.6 }), ...go("rl", R_END, R_WAY, 6, 8, true, { max: 22 }), ...go("rl2", [-43, 10, -26], [0.32, -0.93, -0.3], 3.6, 29, true, { bury: 9 }),
    ...go("lu", [45, 53, -24], [0.55, 0.83, 0.1], 4.6, 17, false, { bury: 9 }), ...go("lu2", [52, 47, -28], [0.95, 0.3, 0.3], 3.8, 23, false, { bury: 8 }), ...go("li", [55, 40, -31], [0.8, -0.55, 0.35], 3.4, 31, false, { bury: 7 }),
    ...(o.noLowerLeft ? [] : [...go("ll", L_END, L_WAY, 6.8, 37, false, { max: 22 }), ...go("ll2", [57, 22, -31], [0.62, -0.78, -0.2], 3.6, 41, false, { bury: 6 })]),
  ];
  return { volumes, tubes };
}
/** Puncture of the right femoral vein: skin, needle, sheath, dressing. */
export const veinSite = (F: number, o: { side?: "right" | "left"; artery?: boolean } = {}) => (): FieldSpec => { const g = groin({ side: o.side, vessel: o.artery ? "artery" : "vein" }); return { ...g, props: [hub("s", F, g), hub("swire", F, g, { wire: true }), hub("out", F, g, { out: true }), { id: "wireout", model: "cath:wire-out", at: g.enter, dir: g.way, up: [0, 1, 0] }, { id: "pad", name: n("the pressure dressing", "加压敷料"), model: "cath:pad", at: [g.enter[0], g.enter[1] + 4, g.enter[2] + 1.5], size: 46 }] }; };
/** Ultrasound, needle, wire, sheath. */
export const enterVein = (o: { in?: string; F: number; side?: [string, string]; ultrasound?: boolean }): Goal[] => { const [e, z] = o.side ?? ["right", "右"]; return [
  ...(o.ultrasound === false ? [] : [{ do: "hold", in: o.in, at: "see", tool: "ultrasound", s: 1.5, of: n(`the ${e} groin: the vein lies to the inner side of the artery and flattens under the probe`, `${z}侧腹股沟：股静脉位于动脉内侧，加压可压瘪`) } as Goal]),
  { do: "drill", in: o.in, tool: "cannula", at: "enter", to: [e === "left" ? -8 : 8, 4, -18.5], r: 1, vol: "skin", of: n(`the ${e} femoral vein`, `${z}股静脉`), then: (t) => t.field.show("wireout") },
  { do: "cut", slit: "nick", say: n("Nick the skin beside the wire", "沿导丝切开皮肤小口") },
  { do: "place", prop: "s", first: (t) => t.field.show("wireout", false), say: n(`Slip the ${o.F}F sheath in over the wire`, `沿导丝置入${o.F}F鞘管`) },
]; };
/** Sheath out, pressure, dressing. */
export const leaveVein = (o: { in?: string; from?: string; press?: Name; pad?: Name } = {}): Goal[] => [
  { do: "thread", in: o.in, prop: "out", tool: "hand", route: "out", to: 1, first: (t) => gone(t, o.from ?? "s", "wireout"), then: (t) => gone(t, "out"), say: n("Draw the sheath out in one steady pull", "匀速拔出鞘管") },
  { do: "hold", at: "see", tool: "swab", s: 3, of: o.press ?? n("the puncture: press until it is dry", "穿刺点：压迫至不出血") }, { do: "place", prop: "pad", say: o.pad },
];

/* ---------------- the arteries of the heart ---------------- */

/** Mouths of the left main and the right coronary, just above the leaves. */
export const LM: V3 = [10.1, 26.2, -3.8], RC: V3 = [-2.8, 16.3, 17.6];
export const FORK: V3 = [23.5, 28.4, -3.4];
export const LAD: V3[] = [FORK, [30, 27, 4], [36.5, 23.4, 13], [43, 15.5, 20.6], [49, 4.5, 25.4], [54, -8, 27], [57.4, -21, 24.6], [58.8, -34, 19], [56.4, -46, 10]];
export const LCX: V3[] = [FORK, [30.5, 23.4, -11], [37.5, 15.6, -19], [43.4, 5.4, -26], [45.8, -6, -30], [44, -17, -31], [38, -27, -30]];
export const RCA: V3[] = [RC, [-10, 17, 23], [-22, 12.6, 26.6], [-32, 3, 27.6], [-37, -10, 26], [-37, -23, 21], [-31.6, -35, 12.6], [-21, -42.6, 1.4], [-9, -45.6, -8], [0, -45.4, -14]];
const taper = (a: number, b: number) => (u: number): number => a + (b - a) * u, along2 = (p: V3[], u: number): V3 => new Curve(p, 12).at(u);
/** Little bends so that no vessel runs ruler straight. */
export const wavy = (p: V3[], mm: number, seed: number, per = 9): V3[] => { const c = new Curve(p, 12), N = Math.max(4, Math.round(c.length / per)); return Array.from({ length: N + 1 }, (_, i) => { const u = i / N, t = c.tangent(u), s = norm(cross(t, [0, 0, 1])), k = Math.sin(Math.PI * u) ** 0.4 * mm; return add(c.at(u), add(mul(s, k * Math.sin(i * 2.1 + seed * 1.7)), mul(cross(t, s), k * Math.cos(i * 1.6 + seed)))); }); };
/** A piece of the LAD as it is drawn, from `a` to `b` of its length: for wires, balloons and stents in it. */
export const stretch = (_p: V3[], a: number, b: number): V3[] => { const c = new Curve(wavy(_p, 0.55, 2), 12); return Array.from({ length: 9 }, (_, i) => c.at(a + ((b - a) * i) / 8)); };
export interface Tree { run: string; x?: number; when?: () => number; delay?: number; tau?: number }
/** The left coronary: main stem, LAD with diagonals and septals, circumflex with its marginals. `lad`, `lcx`: narrowings along them; `ladEnd`: where a blocked one stops; more states of the LAD by name, hidden. */
export function leftCoronary(o: Tree & { lad?: (u: number) => number; states?: Record<string, (u: number) => number>; lcx?: (u: number) => number; ladEnd?: number; stem?: boolean; poor?: number }): TubeSpec[] {
  const w: [string, string] = ["a branch of the left coronary artery", "左冠状动脉分支"], end = o.ladEnd ?? 1, P = wavy(LAD, 0.55, 2), cutTo = (p: V3[], u: number): V3[] => Array.from({ length: 12 }, (_, i) => along2(p, (u * i) / 11));
  const a = (id: string, p: V3[], r: TubeSpec["r"], d: number, name = w, more = {}): TubeSpec => art(id, name, p, r, { run: o.run, delay: (o.delay ?? 0) + d, x: o.x ?? 1.9, tau: o.tau ?? 1.6, when: o.when, ...more });
  const kid = (id: string, on: V3[], u: number, to: V3[], r: number, d: number): TubeSpec => a(id, [along2(on, u), ...wavy([lerp3(along2(on, u), to[0], 0.3), ...to], 0.4, u * 40)], (v) => (r + (0.38 - r) * v) * (0.35 + 0.65 * smooth(0.0, 0.07, v)), d);
  const base = taper(1.75, 0.62), lad = o.lad ?? (() => 1), K = P, all = end >= 0.999, out: TubeSpec[] = [];
  const main = (id: string, f: (u: number) => number, hidden = false): void => void out.push(a(id, all ? K : cutTo(K, end), (v) => base(v * end) * f(v * end) * (all ? 1 : 1 - 0.75 * smooth(0.93, 1, v)), 0.12, ["the left anterior descending artery", "左前降支"], { hidden }));
  if (o.stem !== false) out.push(a("lm", [LM, [16.5, 28.4, -4.2], FORK], (u) => 2.25 - 0.1 * u, 0, ["the left main", "左主干"]));
  main("lad", lad);
  for (const [k, f] of Object.entries(o.states ?? {})) main(k, f, true);
  const up = (u: number): boolean => u < end - 0.02;
  if (up(0.26)) out.push(kid("d1", K, 0.26, [[48, 17, 14.6], [57, 7, 13], [64, -5, 9.6], [67, -18, 4]], 1.05, 0.3));
  if (up(0.46)) out.push(kid("d2", K, 0.46, [[57, -2, 22.4], [63.6, -12, 17.6], [66.6, -24, 10.6]], 0.85, 0.42));
  if (up(0.66)) out.push(kid("d3", K, 0.66, [[62.4, -23, 21], [65, -32, 15]], 0.6, 0.55));
  for (const [i, u, to] of [[1, 0.2, [[34.6, 14, 10.6], [32.6, 4, 7.6], [32.4, -6, 5]]], [2, 0.33, [[40.4, 5.6, 17], [38, -4, 13], [37.6, -13, 9.6]]], [3, 0.44, [[45, -4, 21], [42.8, -13, 16.6]]], [4, 0.55, [[50, -14, 23], [47, -23, 18]]], [5, 0.68, [[53, -27, 20.4], [50, -34, 15]]]] as [number, number, V3[]][]) if (up(u)) out.push(kid(`s${i}`, K, u, to, 0.55, 0.35 + 0.06 * i));
  const C = wavy(LCX, 0.5, 5), lcx = o.lcx ?? (() => 1), r = taper(1.55, 0.62);
  out.push(a("lcx", C, (u) => r(u) * lcx(u), 0.14, ["the circumflex artery", "左回旋支"]), kid("om1", C, 0.36, [[47.6, 9.6, -20], [56.6, -2, -18.6], [62.6, -15, -13.6], [64.6, -28, -6]], 1.15, 0.32), kid("om2", C, 0.58, [[53, -6, -26], [59, -18, -20], [60.6, -30, -12.6]], 0.95, 0.42), kid("om3", C, 0.8, [[51, -24, -27], [54, -34, -20]], 0.65, 0.52), kid("la", C, 0.16, [[27, 13, -21], [20, 5, -27]], 0.5, 0.35));
  return out;
}
/** The right coronary down to the crux, with its branches to the back of the heart. */
export function rightCoronary(o: Tree & { rca?: (u: number) => number; end?: number }): TubeSpec[] {
  const w: [string, string] = ["a branch of the right coronary artery", "右冠状动脉分支"], end = o.end ?? 1, P = wavy(RCA, 0.7, 3), a = (id: string, p: V3[], r: TubeSpec["r"], d: number, name = w): TubeSpec => art(id, name, p, r, { run: o.run, delay: (o.delay ?? 0) + d, x: o.x ?? 1.9, tau: o.tau ?? 1.6, when: o.when }), base = taper(1.95, 1.35), f = o.rca ?? (() => 1);
  const kid = (id: string, u: number, to: V3[], r: number, d: number): TubeSpec => a(id, [along2(P, u), ...wavy([lerp3(along2(P, u), to[0], 0.3), ...to], 0.4, u * 40)], (v) => (r + (0.38 - r) * v) * (0.35 + 0.65 * smooth(0, 0.07, v)), d);
  const out = [a("rca", Array.from({ length: 16 }, (_, i) => along2(P, (end * i) / 15)), (v) => base(v * end) * f(v * end) * (end < 0.999 ? 1 - 0.75 * smooth(0.95, 1, v) : 1), 0.02, ["the right coronary artery", "右冠状动脉"])];
  for (const [id, u, to, r] of [["conus", 0.05, [[-2, 24, 28], [6, 27, 32]], 0.55], ["sa", 0.1, [[-14, 28, 10], [-22, 36, 2]], 0.5], ["rv1", 0.32, [[-22, -8, 36], [-8, -16, 40], [6, -24, 40]], 0.7], ["am", 0.55, [[-24, -36, 28], [-8, -42, 31], [8, -46, 30]], 0.85]] as [string, number, V3[], number][]) if (u < end) out.push(kid(id, u, to, r, 0.2 + u * 0.3));
  if (end > 0.99) out.push(...crux(o.run, 0.45, o));
  return out;
}
export const PDA: V3[] = [[0, -45.4, -14], [10, -47.4, -9], [23, -48, -3], [36, -48.4, 3], [46, -48, 7]];
/** Posterior descending and posterolateral branches: from the right coronary or, when that is blocked, from a graft. */
export const crux = (run: string, d: number, o: Partial<Tree> = {}): TubeSpec[] => { const w: [string, string] = ["the posterior descending artery", "后降支"], q = { run, x: o.x ?? 1.9, tau: o.tau ?? 1.6 }; return [art("pda", w, wavy(PDA, 0.4, 7), taper(1.15, 0.42), { ...q, delay: d }), art("pl", ["a posterolateral branch", "左室后支"], wavy([[0, -45.4, -14], [8, -43, -22], [19, -38, -27.6], [30, -31, -30]], 0.4, 4), taper(1.05, 0.42), { ...q, delay: d }), art("pl2", ["a posterolateral branch", "左室后支"], wavy([[9, -42.6, -22.6], [20, -44, -20], [32, -42, -18]], 0.4, 8), taper(0.7, 0.38), { ...q, delay: d + 0.1 })]; };
/** From the right wrist to the mouth of the left or right coronary: a preshaped catheter resting on the far wall of the aorta. */
export const RADIAL_LM: V3[] = [[-150, 70, 20], [-112, 98, 16], [-74, 106, 4], [-42, 104, -8], [-24, 96, -8], [-14, 80, -2], [-17, 62, 4], [-20, 48, 6], [-17, 36, 5], [-5, 29.4, 0], LM, [13, 27.4, -4]];
export const RADIAL_RC: V3[] = [...RADIAL_LM.slice(0, 6), [-9, 62, 4], [-5, 46, 2], [-3, 32, 4], [0, 22, 11], RC, [-6, 16.8, 20.5]];
/** The wash of dye that spills back into the aorta at the mouth. */
export const spill = (id: string, at: V3, run: string, U: number): VolSpec => pool(id, ["the aortic sinus", "主动脉窦"], blend(5, ellipsoid(add(at, [-5, 0, 2]), [6, 7, 6]), ellipsoid(add(at, [-9, 9, 3]), [5, 9, 5])), add(at, [-18, -11, -9]), add(at, [6, 22, 13]), U, { run, x: 0.32, tau: 0.5, h: 1.6, amp: 1.2 });
/** Coronary angiography on the screen: chest close up, heart beating. */
export const heartView = (o: { size?: number; target?: V3; lao: number; cranial: number; big?: number }): ReturnType<typeof thorax> => thorax({ size: o.size ?? 118, target: o.target ?? [30, 0, 0], lao: o.lao, cranial: o.cranial, big: o.big, y0: -100, y1: 110 });

/* ---------------- the root of the aorta with these arteries, for valves by catheter ---------------- */

/** A valve field with the finer coronary tree in place of its plain one. */
export const treed = (f: FieldSpec, o: { left?: Partial<Parameters<typeof leftCoronary>[0]>; right?: Partial<Parameters<typeof rightCoronary>[0]> | false } = {}): FieldSpec => ({ ...f, tubes: [...(f.tubes ?? []).filter((t) => !["lad", "d1", "s1", "lcx", "om", "rca", "rv1"].includes(t.id)), ...leftCoronary({ run: "root", delay: 0.3, x: 1.5, tau: 2.2, ...o.left }), ...(o.right === false ? [] : rightCoronary({ run: "root", delay: 0.35, x: 1.5, tau: 2.2, ...o.right }))] });
/** One injection through the pigtail that fills root, ventricle and arteries together. */
export const flood = (runsOf: string, ml: number, of: Name, o: { in?: string; first?: (t: Theatre) => void; then?: (t: Theatre) => void } = {}): Goal => {
  const a = contrast(runsOf, ml, of, { in: o.in }), b = dye(runsOf, ml, of) as Extract<Goal, { do: "inflate" }>, c = a as Extract<Goal, { do: "inflate" }>;
  return { ...c, first: (t) => { b.first?.(t); c.first?.(t); o.first?.(t); }, on: (t, v) => { c.on?.(t, v); b.on?.(t, v); }, then: (t) => { b.then?.(t); o.then?.(t); } };
};
/** Something already lying along one way, drawn over into another as `phase` goes on. */
addProp("angio:sway", (s, a, phase) => { const A = a.along as V3[], B = a.over as V3[], k = smooth(0, 1, phase); return { ...prop("cath:along", s, { ...a, along: A.map((p, i) => lerp3(p, B[i], k)), from: num(a, "to", 1) }, 1), live: 0.05 }; });
export const swayed = (id: string, name: [string, string], what: string, from: V3[], to: V3[], share: number, U: number): PropSpec => { const p = passed(id, name, what, from, U, { to: share }); return { ...p, model: "angio:sway", args: { ...p.args, over: to } }; };
/** A big tube through the skin into a vessel, its way given from the hole outwards: clear and wire-wound with the blood seen in it, or a plain sheath. `out`: drawn back along itself as `phase` goes on. */
addProp("angio:cannula", (_s, a, phase) => {
  const r = num(a, "r", 3), d = num(a, "out", 0), w = a.way as V3[], c = new Curve(w, 12), m = Math.floor(c.length / 2.4), e = c.at(0.62), t = c.tangent(0.62), k = clamp(phase, 0, 1), z = norm(sub(w[1], w[0])), move = (s: Shape): Shape => { if (!d) return s; const pos = s.pos.slice(); for (let i = 0; i < pos.length; i += 3) for (let j = 0; j < 3; j++) pos[i + j] += z[j] * d * k; return { ...s, pos }; };
  const wound = join(...Array.from({ length: m }, (_, i) => { const u = (i + 0.5) / m, p = c.at(u), q = c.tangent(u); return pipe([mad(p, q, -0.2), mad(p, q, 0.2)], r * 1.012, { seg: 16, rings: 1 }); }));
  const parts: Part[] = a.sheath ? [{ s: move(pipe(c, r, { seg: 20, rings: 60, b: 0.6 })), m: "white" }, { s: move(pipe([mad(e, t, -3), mad(e, t, 2), mad(e, t, 11), mad(e, t, 14)], (u) => r * (1.15 + 1.1 * smooth(0.1, 0.4, u) - 0.25 * smooth(0.85, 1, u)), { seg: 24, rings: 18 })), m: "blue" }, { s: move(pipe(c, r * 0.72, { seg: 14, rings: 20, a: 0.7, b: 1 })), m: "dark" }] : [{ s: pipe(c, r * 0.8, { seg: 16, rings: 80 }), m: "red" }, { s: pipe(c, r, { seg: 20, rings: 80 }), m: "clear" }, { s: wound, m: "steel" }, { s: join(...[0.52, 0.6].map((u) => { const p = c.at(u), q = c.tangent(u); return pipe([mad(p, q, -1.4), mad(p, q, 1.4)], r * 1.28, { seg: 18, rings: 2 }); })), m: a.dark ? "blue" : "red" }];
  return { parts, sink: 0, live: d ? 0.03 : undefined };
});

/* ---------------- the septum between the atria, and what goes through it ---------------- */

/** Where the septum is crossed, the way through it (from right to left and back), the ring of the mitral valve and the way through that. */
export const SEPT: V3 = [-9, 1, -15], THROUGH: V3 = norm([0.84, 0.1, -0.53]), MITRAL: V3 = [22, -7, -12], INFLOW: V3 = norm([0.62, -0.62, 0.48]);
const VEIN: V3[] = [...IVC.slice(0, 4), [-30, -24, -6]];
/** Up beside the superior vein, then drawn down until it drops into the thin place. */
export const TO_SVC: V3[] = [...VEIN, [-30, 0, -8], [-30, 24, -8], [-30, 48, -8]];
export const TO_FOSSA: V3[] = [...VEIN, [-29, -13, -9], [-23, -4, -12], mad(SEPT, THROUGH, -5), mad(SEPT, THROUGH, -0.5)];
export const TO_LA: V3[] = [...TO_FOSSA.slice(0, -1), SEPT, mad(SEPT, THROUGH, 11)];
/** On into the upper vein of the left lung. */
export const TO_LUPV: V3[] = [...TO_FOSSA.slice(0, -1), SEPT, [2, 5, -23], [18, 16, -29], [34, 27, -32], [49, 36, -33], [62, 47, -31]];
/** Down through the mitral ring, curled in the left ventricle. */
export const TO_LV: V3[] = [...TO_FOSSA.slice(0, -1), SEPT, [2, 4.5, -21.5], [12, 5, -21.5], mad(MITRAL, INFLOW, -9), MITRAL, mad(MITRAL, INFLOW, 13), [38, -25, 0], [46, -34, 3], [51, -29, 7], [46, -19, 8], [36, -20, 6], [34, -27, 4]];
/** The left atrium, `k` its size against normal: behind everything, its ear and its veins on it. */
export const laRoom = (k = 1): Sdf => blend(6, ellipsoid([13, 7, -27], [21 * k, 17 * k, 16]), capsule([30, 14, -28], [33 + 8 * k, 26, -26], 6.5, 5), tube([[26, 18, -31], [40, 29, -33], [58, 43, -31]], (u) => 7.5 - 2 * u), tube([[26, 0, -34], [42, -6, -38], [58, -14, -38]], (u) => 7 - 2 * u), tube([[-2, 15, -33], [-18, 24, -36], [-36, 34, -34]], (u) => 7 - 2 * u), tube([[-3, 1, -34], [-20, -5, -38], [-38, -13, -36]], (u) => 7 - 2 * u));
export const laPool = (U: number, k = 1, run = "la"): VolSpec => pool("la", ["the left atrium", "左心房"], laRoom(k), [-44, -24, -50], [68, 54, -6], U, { run, x: 0.36, h: 1.8, amp: 0.8, tau: 1.6 });
/**
 * A stented tissue valve as the screen shows it: the wire form with its three posts, and the band in the sewing ring.
 * +z the way the blood goes; `mm` the radius of the wire.
 */
addProp("angio:bioprosthesis", (_s, a) => {
  const U = num(a, "unit", 1.5), r = num(a, "r", 13), h = num(a, "h", 13), spin = num(a, "spin", 0.3), N = 96;
  const wire = Array.from({ length: N + 1 }, (_, i): V3 => { const t = (i / N) * 2 * Math.PI, k = Math.abs(Math.cos(t * 1.5)), z = h * (0.02 + 0.98 * k ** 5.5), q = r * (1 - 0.07 * (z / h)); return [Math.cos(t + spin) * q, Math.sin(t + spin) * q, z]; });
  const ringAt = (q: number, z: number): V3[] => Array.from({ length: 61 }, (_, i): V3 => { const t = (i / 60) * 2 * Math.PI, w = 0.7 * Math.cos(3 * t); return [Math.cos(t + spin) * q, Math.sin(t + spin) * q, z + w]; });
  return { parts: [shade(pipe(wire, 0.46, { seg: 7, rings: 260 }), 1.7, U), shade(pipe(ringAt(r + 0.7, 0.9), 0.8, { seg: 8, rings: 120, up: [0, 0, 1], flat: 0.35 }), 0.85, U), shade(join(...[0, 1, 2].map((i) => { const t = (i * 2 * Math.PI) / 3 + spin; return pipe([[Math.cos(t) * r * 0.98, Math.sin(t) * r * 0.98, h * 0.35], [Math.cos(t) * r * 0.94, Math.sin(t) * r * 0.94, h * 0.98]], 0.7, { seg: 8, rings: 3 }); })), 0.55, U)] };
});
export const oldValve = (id: string, name: [string, string], at: V3, dir: V3, r: number, h: number, U: number, spin = 0.3): PropSpec => ({ id, name: n(...name), model: "angio:bioprosthesis", at, dir, up: [0, 1, 0], shown: true, args: { unit: U, r, h, spin } });
/** Lumps of calcium on the leaves of the worn-out valve. */
export const crust = (U: number, at: V3, dir: V3, r: number): VolSpec => { const e = norm(cross(dir, [0, 0, 1])), w = cross(dir, e), s: Sdf[] = []; let q = 71; const g = (): number => ((q = (q * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 15; i++) { const t = ((i % 3) * 2 * Math.PI) / 3 + 1.2 + (g() - 0.5) * 1.1, d = r * (0.35 + 0.55 * g()); s.push(ellipsoid(add(mad(at, dir, 2 + 6 * g()), add(mul(e, Math.cos(t) * d), mul(w, Math.sin(t) * d))), [0.8 + 1.1 * g(), 0.7 + 0.9 * g(), 0.8 + 0.8 * g()])); } return { id: "crust", name: n("the calcium on the old valve", "原生物瓣钙化"), solid: rough(union(...s), 0.5, 2, 5), lo: add(at, [-17, -17, -15]), hi: add(at, [19, 15, 17]), h: 0.7, moves: 0, still: true, xray: true, beats: 1.4, layers: [{ kind: "calcium" }], mu: 0.075 * U }; };
/** Steel wires that hold the breastbone together after an old operation, and the clips left beside a graft. */
addProp("angio:sternum", (_s, a) => { const U = num(a, "unit", 1.5), x0 = num(a, "x", 0), o: Shape[] = []; for (let i = 0; i < num(a, "count", 6); i++) { const y = num(a, "top", 78) - i * 21, t = 0.12 * Math.sin(i * 2.3); o.push(pipe(Array.from({ length: 27 }, (_, j): V3 => { const q = (j / 26) * 2 * Math.PI; return [x0 + Math.cos(q) * (8.6 + 0.5 * Math.sin(i * 3)) * (1 + 0.08 * Math.sin(2 * q + i)), y + Math.sin(q) * 3.1 + t * 10 * Math.cos(q), 74 - Math.abs(y) * 0.02]; }), 0.42, { seg: 6, rings: 70 }), pipe([[x0 + 1.5, y - 3, 76], [x0 - 0.4, y - 4.4, 77], [x0 + 0.8, y - 6.2, 77], [x0 - 0.6, y - 7.6, 77], [x0 + 0.6, y - 8.6, 77]], 0.6, { seg: 6, rings: 20 })); } return { parts: [shade(join(...o), 1.7, U)] }; });
export const sternalWires = (U: number, o: { x?: number; top?: number; count?: number } = {}): PropSpec => ({ id: "sternum", model: "angio:sternum", at: [0, 0, 0], up: [0, 1, 0], shown: true, args: { unit: U, ...o } });
addProp("angio:clips", (_s, a) => { const c = new Curve(a.along as V3[], 12), o: Shape[] = [], m = num(a, "count", 14); for (let i = 0; i < m; i++) { const u = (i + 0.5) / m, p = c.at(u), k = i % 2 ? 1 : -1, b = add(p, [k * (3 + Math.sin(i * 5.1)), Math.cos(i * 3.3) * 2, 2]), d = norm([Math.sin(i * 1.9), Math.cos(i * 2.7), 0.4]); o.push(pipe([mad(b, d, -1.7), mad(b, d, 1.7)], 0.42, { seg: 6, rings: 2 })); } return { parts: [shade(join(...o), 1.6, num(a, "unit", 1.5))] }; });
export const clips = (id: string, along: V3[], count: number, U: number): PropSpec => ({ id, name: n("the clips beside the graft", "桥血管旁金属夹"), model: "angio:clips", at: [0, 0, 0], up: [0, 1, 0], shown: true, args: { unit: U, along, count } });
/** The needle in its sheath: it tents the thin place and goes through, as a `drill` moves it. */
addProp("angio:septal", (_s, a, phase) => { const U = num(a, "unit", 1.5), k = clamp(phase, 0, 1), c = new Curve(TO_LA, 12), end = new Curve(TO_LA, 12).nearest(SEPT).u, u = end - 5 / c.length + (13 / c.length) * k; return { parts: [shade(pipe(c, 1.5, { seg: 10, rings: 90, b: end - 3 / c.length }), 0.4, U), shade(pipe(c, 1.6, { seg: 10, rings: 2, a: end - 5 / c.length, b: end - 3.2 / c.length }), 1.2, U), shade(pipe(c, 0.42, { seg: 7, rings: 90, b: Math.min(1, u) }), 1.1, U)], live: 0.03 }; });
/**
 * A balloon-expanded frame crimped on its balloon and opened with it: cells low, tall windows above. Middle at the origin,
 * +z the way out of it (towards the ventricle here). `from`, `to` how far open; `bare` once the balloon is away.
 */
addProp("angio:s3", (_s, a, phase) => {
  const U = num(a, "unit", 1.5), R1 = num(a, "mm", 26) / 2, k = num(a, "from", 0) + (num(a, "to", 1) - num(a, "from", 0)) * clamp(phase, 0, 1), o = smooth(0, 1, k), L = 26 - 6 * o, r = 3.5 + (R1 - 3.5) * o, cells = 12, S = Math.PI / cells, wd = num(a, "hold", 0) * o, e: V3[] = [];
  const Rz = (z: number): number => r * (1 + 0.05 * o * (2 * Math.abs(z / L)) ** 2 - wd * Math.exp(-(((z / L + 0.12) / 0.3) ** 2))), P = (z: number, t: number): V3 => [Math.cos(t) * Rz(z), Math.sin(t) * Rz(z), z], Z = [-0.5, -0.36, -0.2, -0.02, 0.18, 0.5].map((q) => q * L);
  for (let i = 0; i < 4; i++) for (let j = 0; j < cells; j++) { const t = j * 2 * S + (i % 2) * S; e.push(P(Z[i], t), P(Z[i + 1], t + S), P(Z[i + 1], t + S), P(Z[i], t + 2 * S)); }
  for (let j = 0; j < cells; j++) { const t = j * 2 * S; e.push(P(Z[4], t), P(Z[4] + 0.24 * L, t), P(Z[4] + 0.24 * L, t), P(Z[5], t + S), P(Z[5], t + S), P(Z[4] + 0.24 * L, t + 2 * S)); }
  const parts = [shade(struts(e, 0.24), 0.78, U), shade(pipe([[0, 0, Z[0]], [0, 0, 0], [0, 0, Z[3]]], (u) => Rz(Z[0] + (Z[3] - Z[0]) * u) * 0.98, { seg: 26, rings: 6 }), 0.09, U)];
  if (!a.bare) { const B = 40, q = (u: number): number => Math.max(1.4, Math.min((1.9 + (R1 * 0.96 - 1.9) * o) * (1 + 0.1 * (1 - o) * k * 4 * Math.abs(u - 0.5)), Rz((u - 0.5) * B) * (Math.abs((u - 0.5) * B) < L / 2 ? 0.96 : 1.06)) * Math.min(1, Math.sqrt(1 - (1 - clamp(u / 0.16, 0, 1)) ** 2) + 0.12, Math.sqrt(1 - (1 - clamp((1 - u) / 0.16, 0, 1)) ** 2) + 0.12)); parts.push(shade(pipe([[0, 0, -B / 2], [0, 0, 0], [0, 0, B / 2]], q, { seg: 24, rings: 40 }), 0.1 + 0.75 * o, U), shade(join(dot3([0, 0, -B * 0.36], [0, 0, 1], 1.2, 1), dot3([0, 0, 0], [0, 0, 1], 1.2, 1), dot3([0, 0, B * 0.36], [0, 0, 1], 1.2, 1)), 1.7, U), shade(pipe([[0, 0, -34], [0, 0, 0], [0, 0, 24], [0, 0, 33]], (u) => (u < 0.8 ? 1.2 : 1.2 + 1.5 * Math.sin(Math.min(1, (u - 0.8) * 5.4) * Math.PI)), { seg: 10, rings: 40 }), 0.45, U)); }
  return { parts, live: 0.025 };
});
/** Two discs of fine wire with a waist between that stays open: the left one first, then the right as it is let go. +z to the left atrium. */
addProp("angio:shunt", (_s, a, phase) => {
  const U = num(a, "unit", 1.5), k = clamp(phase, 0, 1), R1 = num(a, "disc", 8), hole = num(a, "hole", 2), gap = 1.7, l = smooth(0.05, 0.5, k), r = smooth(0.55, 0.98, k), e: V3[] = [], N = 16;
  const P = (z: number, q: number, t: number): V3 => [Math.cos(t) * q, Math.sin(t) * q, z];
  const disc = (s: number, open: number): void => { const lip = hole + (R1 - hole) * open, far = 9 * (1 - open); for (let j = 0; j < N; j++) { const t = (j / N) * 2 * Math.PI, tw = 0.5; for (let i = 0; i < 4; i++) { const u0 = i / 4, u1 = (i + 1) / 4, q = (u: number): number => hole + (lip - hole) * u, z = (u: number): number => s * (gap + (far + 0.9 * open * Math.sin(u * Math.PI)) * u); e.push(P(z(u0), q(u0), t + tw * u0), P(z(u1), q(u1), t + tw * u1), P(z(u0), q(u0), t - tw * u0), P(z(u1), q(u1), t - tw * u1)); } e.push(P(s * (gap + far), lip, t), P(s * (gap + far), lip, t + (2 * Math.PI) / N)); } };
  if (l > 0.01) disc(1, l);
  if (r > 0.01) disc(-1, r);
  for (let j = 0; j < 12; j++) { const t = (j / 12) * 2 * Math.PI; e.push(P(-gap, hole, t), P(gap, hole, t + 0.52), P(gap, hole, t), P(-gap, hole, t + 0.52)); }
  const parts = [shade(struts(e, 0.085), 0.5, U)];
  if (a.held !== false) { const z0 = -gap - 9 * (1 - r) - 2.6 * r - 1; parts.push(shade(pipe([[0, 0, -gap - 9 * (1 - r) - 0.6], [0, 0, z0 - 2]], 0.5, { seg: 8, rings: 3 }), 0.9, U), shade(pipe([[0, 0, z0], [0, 0, z0 - 5]], 2.1, { seg: 14, rings: 4 }), 0.32, U), shade(pipe([[0, 0, z0], [0, 0, z0 - 1.6]], 2.2, { seg: 14, rings: 2 }), 1.2, U)); }
  return { parts, live: 0.03 };
});
/** The two atria seen from the gullet: left above, right below, the septum lying across with its thin place, the upper vein to the right and the lower to the left. */
export function twoAtria(o: { la?: number; ra?: number; device?: boolean; thick?: number; ways: { id: string; name: [string, string]; way: [number, number][]; r: number; hollow?: boolean; from?: number }[] }): FieldSpec {
  const a = o.la ?? 1, r = o.ra ?? 1, sept = (x: number): number => 6 - 0.0025 * x * x;
  const la: Flat = (x, y) => Math.max(melt(8, oval(-4, 34, 44 * a, 27), oval(34, 38, 18, 17))(x, y), sept(x) + 3.2 - y), ra: Flat = (x, y) => Math.max(melt(10, oval(0, -28 * r, 48 * r, 33 * r), lobe([40, -16], [92, 0], 13, 11), lobe([-42, -30], [-92, -18], 14, 14))(x, y), y - sept(x) + 3.2);
  const lines: Flat[] = [seg2([-15, 5.4], [15, 5.4], 0.85), melt(4, seg2([-46, 1], [-15, 5.2], 2.6), seg2([-40, 0], [-18, 4.6], 3.4)), melt(4, seg2([46, 1], [15, 5.2], 2.4), seg2([40, 0], [18, 4.6], 3.6))];
  const tent = gleam("tent", ["the septum tented by the needle", "针尖顶起的房间隔"], melt(1.5, seg2([-12, 5.4], [1, 15], 0.8), seg2([1, 15], [13, 5.4], 0.8)), 2.8), ways = o.ways.map((w) => track(w.id, w.name, w.way, w.r, { hollow: w.hollow, parts: 11, x: 2.9, from: w.from ?? 0 }));
  const f = echo({ rooms: [{ id: "la", name: ["the left atrium", "左心房"], f: la, beats: 2 }, { id: "ra", name: ["the right atrium", "右心房"], f: ra, beats: 2 }, { id: "aorta", name: ["the aortic root", "主动脉根部"], f: oval(66, 24, 10, 11), beats: 1 }], lines, wall: melt(12, oval(-4, 34, 52 * a, 34), oval(0, -28 * r, 57 * r, 41 * r), lobe([40, -14], [94, 2], 20, 18), lobe([-42, -30], [-94, -18], 21, 20)), volumes: [...tent.volumes, ...ways.flatMap((w) => w.volumes)], props: [tent.prop, ...ways.map((w) => w.prop)], spots: { fossa: [0, 5.4, 0], beyond: [1, 22, 0], low: [-34, 2, 0], high: [32, 2, 0], roof: [0, 56, 0], rim: [66, 24, 0], cava: [70, -4, 0] } });
  return f;
}

/* ---------------- what came out, laid on gauze ---------------- */

export interface Bit { id: string; name: [string, string]; kind: string; at: V3; r: V3; seed: number; rough?: number }
/** Small pieces on wet gauze, close up. */
export function onGauze(size: number, bits: Bit[], props: PropSpec[] = [], spots: Record<string, V3> = {}): FieldSpec {
  const k = size / 26, cloth = (x: number, y: number): number => 0.12 * Math.sin(x * 4.2) * Math.sin(y * 4.2) + 0.25 * k * Math.sin((x * 0.21) / k + 1) * Math.cos((y * 0.17) / k);
  const bit = (b: Bit): VolSpec => { const { at: c, r } = b, m = Math.min(r[1], r[2]); return { id: b.id, name: n(...b.name), solid: rough(blend(0.5, ellipsoid(c, r), ellipsoid(add(c, [r[0] * 0.7, r[1] * 0.5, -0.1]), [r[0] * 0.5, r[1] * 0.7, r[2] * 0.7]), ellipsoid(add(c, [-r[0] * 0.6, -r[1] * 0.3, 0]), [r[0] * 0.55, r[1] * 0.6, r[2] * 0.8])), b.rough ?? 0.34, 1.1, b.seed), lo: [c[0] - r[0] * 1.6, c[1] - r[1] * 2, -0.2], hi: [c[0] + r[0] * 1.6, c[1] + r[1] * 2, c[2] + r[2] * 1.7], h: Math.max(0.11, m * 0.15), moves: 0, still: true, layers: [{ kind: b.kind as never }] }; };
  return {
    view: "open", size, camera: { at: [0, -34 * k, 76 * k], target: [0, 0, 0.4], up: [0, 1, 0], fov: 20 },
    volumes: [{ id: "swab", name: n("the wet gauze", "湿纱布"), solid: (x, y, z) => Math.max((z - cloth(x, y)) * 0.8, -3 - z, Math.abs(x) - 21 * k, Math.abs(y) - 16 * k), lo: [-22 * k, -17 * k, -3.4], hi: [22 * k, 17 * k, 1.4], h: 0.3 * Math.sqrt(k), moves: 0, still: true, layers: [{ kind: "gauze" }] }, ...bits.map(bit)],
    props, spots: { ...Object.fromEntries(bits.map((b) => [b.id, add(b.at, [0, 0, b.r[2]])])), ...spots }, lo: [-20 * k, -16 * k, -4], hi: [20 * k, 16 * k, 5],
  };
}

/* ---------------- grafts laid at an old operation ---------------- */

/** Left subclavian artery, and the mammary artery that leaves it and was brought down to the front artery of the heart. */
export const SUBCLAVIAN: V3[] = [[25, 88, -34], [27, 104, -27], [34, 118, -17], [46, 126, -6], [62, 124, 6], [82, 116, 16], [108, 104, 20], [132, 92, 22], [160, 78, 22]], LIMA: V3[] = [[48, 125.4, -4], [48.6, 118, 8], [45, 104, 28], [41, 84, 46], [39, 62, 53], [40, 42, 51], [43, 22, 43], [47, 6, 33.6], stretch(LAD, 0.6, 0.61)[0]];
export const JOIN = 0.6;
export const VEIN_OM: V3[] = [[-10, 48, 18], [2, 56, 18], [18, 55, 10], [34, 46, -2], [46, 30, -13], [52, 14, -18], [54.4, 2.6, -18.4]], VEIN_PDA: V3[] = [[-14, 42, 18], [-28, 40, 24], [-40, 26, 28], [-46, 4, 28], [-43, -18, 22], [-32, -37, 10], [-14, -47.6, -4], [6, -47.8, -10]];
export const UP_AORTA: V3[] = [[15, -190, -46], [20, -110, -50], [25, -50, -52], [28, 0, -52], [30, 40, -50], [28.6, 66, -46]];
export const FEMORAL_LM: V3[] = [...UP_AORTA, [22, 85, -35], [8, 92, -20], [-7, 84, -6], [-16, 68, 3], [-19.6, 50, 6], [-17, 37, 5], [-5, 29.6, 0], LM, [13, 27.4, -4]], FEMORAL_RC: V3[] = [...FEMORAL_LM.slice(0, 9), [-9, 64, 4], [-5, 46, 2], [-3, 32, 4], [0, 22, 11], RC, [-6, 16.8, 20.5]], FEMORAL_LIMA: V3[] = [...UP_AORTA, [25.6, 86, -36], [27, 104, -27], [34, 117.6, -17], [44, 125, -8], [48.6, 122, 3]];

/* ---------------- the neck from the side: face to the left, spine to the right ---------------- */

/** Common carotid to internal carotid, up to the base of the skull, and the external one with its branches. */
export const CAROTID: V3[] = [[11, -94, 3], [6.6, -72, 2], [2.4, -50, 0.6], [2.6, -30, 0], [1.6, -14, 0], [3.4, -2, 0.6], [6.4, 9, 1], [8.6, 24, 0.6], [9.4, 42, 0], [8, 60, -1], [11, 78, -3], [9, 92, -4]];
export const carotid = new Curve(CAROTID, 12);
export const PLAQUE = carotid.nearest([4.6, 3, 0.8]).u;
const EXTERNAL: V3[] = [[1.8, -12, 0], [-3, -1, -0.6], [-7, 14, -1], [-8.6, 34, -1], [-5, 54, -1.4], [-3, 74, -2]];
const cylinderZ = (c: V3, r: number): Sdf => (x, y) => Math.hypot(x - c[0], y - c[1]) - r;
/** Neck bones, jaw, windpipe with its tube. */
export function neckBones(U: number): VolSpec[] {
  const at = (i: number): V3 => { const y = 72 - i * 17.8; return [38 - 13 * Math.cos((y + 4) * 0.0172) + 0.0011 * (y + 4) ** 2 * (y < 0 ? 0.6 : 0.2), y, 0]; }, core: Sdf[] = [], arch: Sdf[] = [];
  for (let i = 1; i < 9; i++) {
    const [x, y] = at(i), t = -0.3 + 0.088 * i, c = Math.cos(t), s = Math.sin(t), q = (dx: number, dy: number, z = 0): V3 => [x + dx * c - dy * s, y + dx * s + dy * c, z];
    const b = cut(cut(box(q(0, 0), [8 + 0.12 * i, 7, 9], 2.4), cylinderZ(q(-13.6, 0), 6.4)), cylinderZ(q(13.8, 0.6), 6.2));
    core.push(rough(b, 0.35, 6, i));
    arch.push(...[-1, 1].flatMap((k) => [capsule(q(10, 6.4, k * 12), q(16.5, -8.6, k * 12), 4.4, 4.8), capsule(q(16.5, -2, k * 10), q(26, -7, k * 3), 2.5, 2.8)]), capsule(q(25, -7), q(i > 4 ? 46 : i === 0 ? 38 : 35, -12 - i * 1.1), 2.8, i > 4 ? 3.6 : 3.2));
  }
  core.push(blend(3, capsule([30.4, 76, 0], [29, 90, 0], 5, 4.4), capsule([26, 70, 0], [36, 70, 0], 5)));
  const jaw = union(...[-1, 1].flatMap((k) => [capsule([-6, 74, k * 42], [-10, 48, k * 41], 6.4, 7), tube([[-10, 48, k * 41], [-26, 38, k * 36], [-46, 36, k * 22], [-58, 40, 0]], 6.6)])), teeth = union(...Array.from({ length: 6 }, (_, i) => capsule([-28 - i * 5, 48 + i * 0.6, 20 - i * 3], [-28 - i * 5, 57 + i * 0.4, 20 - i * 3], 2.3, 2.8))), hyoid = union(...[-1, 1].map((k) => tube([[-26, 16, 0], [-18, 17, k * 14], [-6, 20, k * 18]], 2)));
  const flesh = (x: number, y: number, z: number): number => Math.max(blend(14, capsule([24, -110, 0], [22, 30, 0], 64, 60), ellipsoid([-4, 88, 0], [84, 52, 62]), ellipsoid([-34, 2, 0], [13, 19, 13]))(x, y, z), Math.abs(y) - 88), air = union(tube([[-16, -96, 0], [-15, -40, 0], [-13, 0, 0], [-12, 26, 0], [-9, 52, 0]], 9), ellipsoid([-20, 60, 0], [20, 5, 14]));
  const pipe2 = tube([[-16, -100, 0], [-15, -50, 0], [-14, -10, 0], [-11, 26, 0], [-16, 52, 0], [-38, 66, 0], [-80, 72, 0]], 5.4), wall = (x: number, y: number, z: number): number => { const d = pipe2(x, y, z); return Math.max(d, -d - 2.1, Math.abs(y) - 84, -82 - x); };
  return [
    { id: "flesh", solid: cut(flesh, air, 2), lo: [-92, -92, -64], hi: [92, 92, 64], h: 3.4, moves: 0, still: true, xray: true, layers: [{ kind: "muscle" }], mu: 0.0105 * U }, { id: "spine", solid: union(...core, ...arch), lo: [8, -92, -20], hi: [88, 96, 20], h: 1.7, moves: 0, still: true, xray: true, layers: [{ kind: "bone" }], mu: 0.0135 * U },
    { id: "rind", solid: (() => { const a = union(...core), b = union(...arch); return (x: number, y: number, z: number) => { const d = a(x, y, z), e = b(x, y, z); return Math.min(Math.max(d, -d - 1.7), Math.max(e, -e - 1.6)); }; })(), lo: [8, -92, -20], hi: [88, 96, 20], h: 1.05, moves: 0, still: true, xray: true, layers: [{ kind: "bone" }], mu: 0.026 * U },
    { id: "jaw", solid: union(jaw, teeth, hyoid), lo: [-68, 10, -52], hi: [4, 84, 52], h: 1.9, moves: 0, still: true, xray: true, layers: [{ kind: "bone" }], mu: 0.021 * U }, { id: "ett", solid: wall, lo: [-86, -88, -8], hi: [-4, 84, 8], h: 0.95, moves: 0, still: true, xray: true, layers: [{ kind: "steel" }], mu: 0.02 * U },
  ];
}
/** The carotids for dye: each state of the inner one by name, the first showing. */
export function neckVessels(U: number, states: Record<string, (u: number) => number>, o: { run: string; past: () => number; late: () => number }): { volumes: VolSpec[]; tubes: TubeSpec[] } {
  const base = (u: number): number => 3.7 + 0.75 * Math.exp(-(((u - PLAQUE + 0.035) / 0.05) ** 2)) - 1.25 * smooth(PLAQUE - 0.02, PLAQUE + 0.1, u), k0 = Object.keys(states)[0], b: [string, string] = ["a branch of the external carotid", "颈外动脉分支"], split = carotid.at(PLAQUE + 0.012), way = carotid.tangent(PLAQUE), front: Sdf = (x, y, z) => (x - split[0]) * way[0] + (y - split[1]) * way[1] + (z - split[2]) * way[2];
  const ext = tube(EXTERNAL, (u) => 2.7 - 0.9 * u), kid = (id: string, p: V3[], r: number, d: number): TubeSpec => art(id, b, wavy(p, 0.9, d * 50, 7), (u) => (r - (r - 0.42) * u) * (0.3 + 0.7 * smooth(0, 0.08, u)), { run: o.run, delay: 0.15 + d, x: 1.5 });
  return {
    volumes: Object.entries(states).flatMap(([id, f]) => { const main = tube(CAROTID, (u) => base(u) * f(u)); return [pool(id, ["the left carotid arteries", "左颈动脉"], blend(2.2, both(main, front), ext), [-17, -92, -8], [18, 82, 9], U, { run: o.run, x: 1.75, h: 0.72, amp: 0.16, hidden: id !== k0 }), pool(`${id}far`, ["the internal carotid beyond the narrowing", "狭窄远端颈内动脉"], both(main, (x, y, z) => Math.max(-front(x, y, z), y - 90)), [-2, -2, -9], [18, 92, 8], U, { run: o.run, delay: o.late, when: o.past, x: 1.75, h: 0.72, amp: 0.12, hidden: id !== k0 })]; }),
    tubes: [kid("thy", [[-1.6, -4, -0.4], [-9, -2, 4], [-14, -14, 6], [-15, -30, 6]], 1.1, 0.05), kid("ling", [[-6, 8, -1], [-15, 12, 3], [-25, 9, 5], [-38, 18, 5]], 1.15, 0.12), kid("fac", [[-7.4, 18, -1], [-16, 27, 4], [-22, 22, 8], [-30, 30, 12], [-42, 46, 14], [-50, 62, 14]], 1.2, 0.16), kid("occ", [[-7.4, 16, -1], [4, 26, -4], [18, 40, -8], [34, 52, -10], [52, 58, -10]], 1.05, 0.18), kid("max", [[-4, 60, -1.6], [-14, 66, 0], [-26, 64, 2], [-38, 70, 2]], 1.15, 0.26), kid("asc", [[-3, 0, -0.6], [0, 20, -5], [2, 44, -7], [3, 66, -8]], 0.6, 0.14)],
  };
}

/* ---------------- the head from in front ---------------- */

/** Left internal carotid through the base of the skull to its end, on into the middle cerebral artery and one of its two trunks. */
export const SIPHON: V3[] = [[31, -94, -16], [28, -74, -12], [27, -56, -14], [25.4, -47, -13], [18, -44, -6], [12.6, -40, 3], [11.4, -32, 10], [13.4, -25, 15], [15.4, -20, 9], [14, -14, 4], [13, -7, 5]];
export const M1: V3[] = [[13, -7, 5], [19, -3.6, 6.4], [26, -3.4, 6], [33, -5.4, 3]], UPPER: V3[] = [[33, -5.4, 3], [38, -2, 0.6], [40, 6, -3], [37.6, 14, -7], [41, 21, -12], [48, 22, -16]], LOWER: V3[] = [[33, -5.4, 3], [38.6, -8, -1], [43, -3, -7], [44, 5, -13], [50, 9, -20], [58, 8, -25]], ACA: V3[] = [[13, -7, 5], [9, -4.2, 9], [4.6, -4.6, 14], [2, 0, 19], [2.8, 9, 28], [1.2, 19, 34], [3, 30, 35], [2, 41, 29], [4, 51, 18], [3.2, 60, 2]];
export const INTO_M2: V3[] = [...SIPHON, ...M1.slice(1), ...UPPER.slice(1)];
/** Skull, base, face and jaw as the beam crosses them. */
export function skull(U: number): VolSpec[] {
  const out = ellipsoid([0, 24, -14], [73, 73, 92]), inn = ellipsoid([0, 25, -14], [67, 66.5, 85.5]), vault: Sdf = (x, y, z) => Math.max(out(x, y, z), -inn(x, y, z), -y - 40 + 0.12 * Math.abs(z)), s: Sdf[] = [vault], a: Sdf[] = [];
  for (const k of [-1, 1]) {
    s.push(capsule([k * 60, -42, -24], [k * 17, -38, -4], 11, 5.4), capsule([k * 58, -58, -28], [k * 56, -44, -26], 9), cut(cut(ellipsoid([k * 31, -26, 56], [22.5, 20.5, 26]), ellipsoid([k * 31, -26, 62], [19, 17, 34])), (_x, _y, z) => z - 42), tube([[k * 50, -14, 44], [k * 62, -4, 20], [k * 34, -9, 22], [k * 8, -14, 24]], (u) => 2.6 - 0.8 * Math.sin(u * 3)), tube([[k * 46, -44, 52], [k * 62, -46, 34], [k * 68, -42, 4]], 4), cut(box([k * 24, -58, 48], [15, 13, 17], 5), box([k * 24, -57, 48], [12.4, 10.6, 15], 4)), tube([[k * 52, -52, 0], [k * 50, -84, 6], [k * 30, -104, 44], [0, -108, 62]], 7));
    for (let i = 0; i < 7; i++) s.push(capsule([k * (3 + i * 4.6), -75, 62 - i * i * 0.7], [k * (3 + i * 4.6), -83, 62 - i * i * 0.7], 2.5, 2), capsule([k * (3 + i * 4.3), -87, 60 - i * i * 0.7], [k * (3 + i * 4.3), -95, 60 - i * i * 0.7], 2, 2.4));
    a.push(ellipsoid([k * 9, 2, 70], [8.4, 10, 7]), box([k * 24, -57, 48], [12, 10, 14.6], 4), ellipsoid([k * 7, -52, 44], [5, 21, 24]), ellipsoid([k * 58, -58, -28], [6, 9, 7]));
  }
  s.push(box([0, -48, 42], [0.9, 24, 24]), box([0, -40, -8], [15, 7, 13], 5), capsule([0, -62, -26], [0, -112, -30], 10), box([0, -73, 46], [24, 2.6, 18], 2));
  const all = rough(union(...s), 0.5, 9, 2), head = (x: number, y: number, z: number): number => Math.max(blend(18, ellipsoid([0, 24, -12], [80, 80, 98]), ellipsoid([0, -52, 20], [66, 66, 66]), capsule([0, -90, -20], [0, -140, -20], 50, 52))(x, y, z), -y - 112);
  return [{ id: "head", solid: cut(head, union(...a), 1), lo: [-86, -114, -114], hi: [86, 106, 92], h: 3.8, moves: 0, still: true, xray: true, layers: [{ kind: "brain" }], mu: 0.0052 * U }, { id: "skull", solid: all, lo: [-78, -114, -108], hi: [78, 100, 84], h: 2.25, moves: 0, still: true, xray: true, layers: [{ kind: "bone" }], mu: 0.0135 * U }];
}
/** Left-sided brain arteries; those beyond the clot fill by `past`. The white copy for the roadmap comes with them. */
export function brainArteries(U: number, o: { run: string; stop: number; past: () => number; late: () => number; blush?: () => number }): { volumes: VolSpec[]; tubes: TubeSpec[] } {
  const w: [string, string] = ["a branch of the left middle cerebral artery", "左大脑中动脉分支"], beyond = (d: number): object => ({ run: o.run, delay: () => d + o.late(), when: o.past, x: 1.85 }), keep = (p: V3): boolean => (p[0] / 66) ** 2 + ((p[1] - 24) / 65) ** 2 + ((p[2] + 14) / 84) ** 2 < 1 && p[0] > 8 && p[1] > -30;
  const m1 = new Curve(M1, 12), part = (p: V3[], a: number, b: number): V3[] => { const c = new Curve(p, 12); return Array.from({ length: 7 }, (_, i) => c.at(a + ((b - a) * i) / 6)); };
  const bush = (id: string, from: V3, dir: V3, r: number, seed: number, d: number, more = {}): TubeSpec[] => arbor(id, w, from, dir, r, { seed, ...beyond(d), min: 0.36, max: 18, wind: 0.7, spread: 0.72, reach: 1.3, flat: 0.8, keep, ...more });
  return {
    volumes: [
      pool("whitemap", ["the roadmap", "路图"], union(tube(SIPHON.slice(1), (u) => 2.4 - 0.5 * u), tube(M1, 1.6), tube(UPPER, 1.25), tube(LOWER, 1.2), tube(ACA.slice(0, 5), 1.15)), [-2, -80, -28], [62, 26, 34], U, { run: "none", map: true, x: 1.5, h: 0.75 }),
      ...(o.blush ? [pool("blush", ["the brain it feeds", "大脑中动脉供血区"], blend(10, ellipsoid([44, 20, -14], [20, 30, 40]), ellipsoid([36, 44, -10], [20, 22, 34])), [8, -22, -64], [74, 78, 36], U, { run: o.run, delay: 1.1, tau: 3, x: 0.02, h: 2.6, amp: 2.4, when: o.blush })] : []),
    ],
    tubes: [
      art("ica", ["the left internal carotid", "左颈内动脉"], SIPHON, (u) => 2.45 - 0.55 * u, { run: o.run, x: 1.75 }), art("m1", ["the left M1", "左大脑中动脉M1段"], part(M1, 0, o.stop), (u) => (1.5 - 0.1 * u) * (o.stop < 1 ? 1 - 0.55 * smooth(0.85, 1, u) : 1), { run: o.run, delay: 0.12, x: 1.85 }), art("m1open", ["the left M1", "左大脑中动脉M1段"], M1, (u) => 1.5 - 0.15 * u, { run: o.run, delay: 0.12, x: 1.85, hidden: true }), art("m1b", ["the left M1", "左大脑中动脉M1段"], part(M1, o.stop - 0.02, 1), 1.4, beyond(0.16)),
      art("aca", ["the left anterior cerebral artery", "左大脑前动脉"], ACA, (u) => 1.05 - 0.5 * u, { run: o.run, delay: 0.18, x: 1.75 }), art("acho", ["the anterior choroidal artery", "脉络膜前动脉"], [[14.4, -12, 4], [18, -13, -4], [21, -9, -14]], 0.42, { run: o.run, delay: 0.25, x: 1.6 }),
      art("up", w, UPPER, (u) => 1.2 - 0.25 * u, beyond(0.24)), art("low", w, LOWER, (u) => 1.12 - 0.25 * u, beyond(0.24)), ...Array.from({ length: 5 }, (_, i) => art(`lsa${i}`, ["a lenticulostriate artery", "豆纹动脉"], [m1.at(0.3 + 0.12 * i), add(m1.at(0.3 + 0.12 * i), [2.2 + i * 0.5, 4, -2]), add(m1.at(0.3 + 0.12 * i), [1 + i * 1.3, 11, -5]), add(m1.at(0.3 + 0.12 * i), [-0.8 + i * 1.2, 19, -6])], 0.36, { run: o.run, delay: 0.3 + (i > 1 ? 0.1 : 0), when: 0.3 + 0.12 * i > o.stop ? o.past : undefined, x: 1.2 })),
      ...([
        [[40, 6, -3], [46.5, 15, 5], [55, 23, 13], [60, 36, 15], [55.6, 51, 14]], [[41, 21, -12], [50.6, 27, -2], [59, 38, 0], [60.4, 53, 1], [51, 67, 2]], [[48, 22, -16], [57.6, 29, -20], [61.4, 44, -24], [55, 60, -25], [42, 72, -22]], [[44, 5, -13], [53.6, 14, -26], [60, 29, -38], [57.6, 45, -45], [48, 59, -46]],
        [[50, 9, -20], [60, 9, -27], [63.4, 19, -40], [60, 30, -52]], [[43, -3, -7], [51.6, -10, -6], [60, -10.6, -14], [63.6, -1, -26]], [[38.6, -8, -1], [45.6, -16, 7], [55, -21, 6], [61, -15.6, 0]], [[37.6, 14, -7], [40, 25, 6], [46, 37, 20], [47, 51, 24], [40, 64, 22]],
      ] as V3[][]).flatMap((q, i) => { const P = wavy(q, 1.7, i * 3 + 1, 8), c = new Curve(P, 12); return [art(`cx${i}`, w, P, (u) => (0.92 - 0.5 * u) * (0.35 + 0.65 * smooth(0, 0.05, u)), beyond(0.32 + 0.02 * i)), ...[0.3, 0.52, 0.74].flatMap((u, k) => bush(`t${i}${k}`, c.at(u), norm(add(c.tangent(u), mul(norm(cross(c.tangent(u), [0.2, 0, 1])), (k % 2 ? 1 : -1) * 1.1))), 0.56, 40 + i * 5 + k, 0.4 + 0.05 * k, { max: 4, wind: 0.9, reach: 0.95 }))]; }),
      ...[[0.45, 5, [0.35, 0.6, 0.7]], [0.6, 9, [0.25, 0.95, 0.2]], [0.78, 14, [0.4, 0.9, -0.2]], [0.95, 21, [0.35, 0.7, -0.6]]].flatMap(([u, seed, d], i) => arbor(`ac${i}`, ["a branch of the left anterior cerebral artery", "左大脑前动脉分支"], new Curve(ACA, 12).at(u as number), norm(d as V3), 0.62, { seed: seed as number, run: o.run, delay: 0.34 + 0.05 * i, x: 1.7, min: 0.38, max: 5, wind: 0.6, reach: 1.1, keep: (p) => (p[0] / 66) ** 2 + ((p[1] - 24) / 65) ** 2 + ((p[2] + 14) / 84) ** 2 < 1 && p[0] > 0.5 && p[0] < 34 })),
    ],
  };
}
/** A net of fine wire on its own wire, to catch what a balloon shakes loose: mouth towards the flow, closed or open. +z with the blood. */
addProp("angio:filter", (_s, a, phase) => {
  const U = num(a, "unit", 1.4), k = smooth(0, 1, phase), R = 0.55 + (num(a, "mm", 6) / 2 - 0.55) * k, L = 12 - 1.5 * k, e: V3[] = [], N = 10, q = (i: number): [number, number] => { const u = i / 5; return [R * Math.sqrt(Math.max(0, 1 - u ** 2.4)) + 0.12, u * L]; }, P = (i: number, t: number): V3 => { const [r, z] = q(i); return [Math.cos(t) * r, Math.sin(t) * r, z]; }, S = Math.PI / N;
  for (let i = 0; i < 5; i++) for (let j = 0; j < N; j++) { const t = j * 2 * S + (i % 2) * S; e.push(P(i, t), P(i + 1, t + S), P(i, t), P(i + 1, t - S)); }
  const hoop = Array.from({ length: 33 }, (_, i): V3 => { const t = (i / 32) * 2 * Math.PI; return [Math.cos(t) * R, Math.sin(t) * R, 0.5 * Math.cos(t) - 0.4]; });
  return { parts: [shade(struts(e, 0.055), 0.4, U), shade(pipe(hoop, 0.16, { seg: 6, rings: 64 }), 1.3, U), shade(join(dot3([0, 0, L + 0.6], [0, 0, 1], 1.4, 0.42), dot3([0, 0, -2.4], [0, 0, 1], 1, 0.4)), 1.6, U), shade(pipe([[0, 0, -3], [0, 0, L], [0, 0, L + 9]], 0.18, { seg: 6, rings: 8 }), 0.9, U)], live: 0.05 };
});
