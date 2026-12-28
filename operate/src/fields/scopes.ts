/**
 * Seen from inside, down a scope: larynx, windpipe and bronchi; the bladder, its neck and the prostate; the stomach and
 * the bowel with a lining that lifts on blue fluid and is parted from the muscle; and, open, the neck with its arteries,
 * a kidney opened, on ice or on the bench, and the scrotum. Units are mm. A scope looks along −z with +y at the top of
 * its picture. `fly` moves the scope itself: while it is held forward, the eye goes down its own path.
 */
import type { FieldSpec, PropSpec, TubeSpec, VolSpec } from "../core/field.ts";
import { laid } from "./lap.ts";
import { mop } from "./lap2.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue, type Kind } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { add, clamp, cross, Curve, dot, lerp3, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import { addProp } from "../view/props.ts";
import { ball, bar, join, lathe, put, ringOf, rod, sheet } from "../view/shape.ts";
import type { Shape } from "../view/gl.ts";
import { MATS, type Mat, type Part } from "../view/instruments.ts";
import { n } from "../cases/book.ts";

const p = (s: Shape, m: Mat | string, o: Partial<Part> = {}): Part => ({ s, m: m as Mat, ...o });
const num = (a: Record<string, unknown>, k: string, d: number): number => (typeof a[k] === "number" ? (a[k] as number) : d);

/* ---------------- tissues, set for the light of a scope ---------------- */

addTissue("sc-airway", "bronchus", { a: [0.56, 0.195, 0.145], b: [0.68, 0.34, 0.25], c: [0.50, 0.04, 0.04], under: [0.9, 0.24, 0.15], vessels: 0.85, sheet: 15, relief: [0.03, 0.03, 0.015], rough: 0.3 });
addTissue("sc-ring", "bronchus", { a: [0.64, 0.34, 0.25], b: [0.735, 0.465, 0.355], c: [0.52, 0.05, 0.045], under: [0.9, 0.38, 0.25], vessels: 0.75, sheet: 15, relief: [0.02, 0.02, 0.01], rough: 0.28 });
addTissue("sc-rim", "bronchus", { a: [0.61, 0.285, 0.21], b: [0.715, 0.42, 0.315], c: [0.51, 0.045, 0.045], under: [0.9, 0.3, 0.2], vessels: 0.85, sheet: 15, relief: [0.03, 0.03, 0.012], rough: 0.29 });
addTissue("sc-rim2", "bronchus", { a: [0.58, 0.23, 0.17], b: [0.695, 0.37, 0.275], c: [0.505, 0.04, 0.04], under: [0.9, 0.27, 0.17], vessels: 0.85, sheet: 15, relief: [0.03, 0.03, 0.012], rough: 0.3 });
addTissue("sc-sore2", "bronchus", { a: [0.53, 0.14, 0.11], b: [0.655, 0.265, 0.205], c: [0.47, 0.03, 0.03], under: [0.9, 0.2, 0.13], vessels: 1, sheet: 9, relief: [0.04, 0.04, 0.018], rough: 0.27 });
addTissue("sc-web", "scar", { a: [0.56, 0.32, 0.25], b: [0.69, 0.49, 0.40], c: [0.5, 0.08, 0.07], under: [0.9, 0.5, 0.4], pattern: 0, size: 1.2, vessels: 0.5, sheet: 5, relief: [0.05, 0.05, 0.02], rough: 0.28, wet: 1, kPa: 40, hard: "soft", ooze: 1.4 });
addTissue("sc-milk", "gel", { a: [0.60, 0.59, 0.57], b: [0.70, 0.69, 0.67], under: [0.8, 0.78, 0.75], thin: 0.4, pattern: 0, size: 2, relief: [0.01, 0.01, 0.005], rough: 0.14, wet: 1, kPa: 0.2, ooze: 0 });
addTissue("sc-sore", "bronchus", { a: [0.52, 0.115, 0.095], b: [0.64, 0.225, 0.175], c: [0.46, 0.025, 0.03], under: [0.9, 0.17, 0.11], vessels: 1, sheet: 9, relief: [0.05, 0.05, 0.02], rough: 0.26 });
addTissue("sc-cord", "tendon", { a: [0.66, 0.53, 0.43], b: [0.76, 0.65, 0.55], c: [0.55, 0.12, 0.10], under: [0.95, 0.6, 0.45], pattern: 2, size: 1.6, vessels: 0.35, sheet: 12, relief: [0.01, 0.02, 0.01], rough: 0.24, wet: 1, kPa: 60, hard: "soft" });
addTissue("sc-larynx", "mucosa", { a: [0.55, 0.175, 0.13], b: [0.67, 0.31, 0.235], c: [0.48, 0.035, 0.035], vessels: 0.95, sheet: 22, relief: [0.05, 0.04, 0.015], rough: 0.3 });
addTissue("sc-leaf", "mucosa", { a: [0.60, 0.265, 0.19], b: [0.70, 0.385, 0.285], c: [0.52, 0.05, 0.045], vessels: 1, sheet: 17, relief: [0.03, 0.03, 0.01], rough: 0.28 });
addTissue("sc-froth", "gel", { a: [0.60, 0.575, 0.54], b: [0.72, 0.71, 0.68], c: [0.50, 0.40, 0.355], under: [0.95, 0.85, 0.78], thin: 0.9, pattern: 3, size: 0.34, relief: [0.04, 0.10, 0.12], rough: 0.2, wet: 1, kPa: 0.3, ooze: 0 });
addTissue("sc-raw", "granulation", { a: [0.50, 0.11, 0.075], b: [0.63, 0.27, 0.19], under: [0.8, 0.15, 0.1], pattern: 0, size: 1.4, relief: [0.06, 0.08, 0.05], rough: 0.3, kPa: 6, ooze: 2 });
addTissue("sc-hamartoma", "tumour", { a: [0.58, 0.30, 0.215], b: [0.70, 0.45, 0.33], c: [0.50, 0.05, 0.05], under: [0.85, 0.35, 0.24], pattern: 0, size: 5, vessels: 1, sheet: 9, relief: [0.05, 0.04, 0.015], rough: 0.26, wet: 1, kPa: 40, ooze: 1.6 });

/* ---------------- instruments ---------------- */

addTool("sc-apc", "laser", "Argon plasma probe, brushed lightly", "氩气刀（浅表扫凝）", { model: "apc", r: 2, takes: ["soft", "tough"], speed: 8, dry: 0.04 });
addTool("sc-spray", "irrigator", "Spray catheter", "喷洒导管", { model: "suction", r: 3 });
addTool("sc-air", "probe", "Air by syringe, through the channel", "注射器经孔道注气", { model: "suction", r: 2.4 });
addTool("sc-norad", "probe", "Spray catheter, 1:10 000 noradrenaline", "喷洒导管（1:10 000去甲肾上腺素）", { model: "suction", r: 2.4 });
addTool("sc-biopsy", "curette", "Biopsy forceps", "活检钳", { model: "grasper", r: 2.2, sound: "grasp" });

/** The layers of a windpipe or bronchus: cartilage showing pale through the lining. */
export const airLayers = (w: { band: (by: number) => Sdf }, lining = "sc-airway"): VolSpec["layers"] => [{ kind: "sc-ring", in: w.band(-0.2) }, { kind: "sc-rim", in: w.band(0.2) }, { kind: "sc-rim2", in: w.band(0.5) }, { kind: lining }];
/* the scope alone in the picture: a slim catheter waits in its channel */
addTool("sc-scope", "scope", "Flexible scope", "软镜", { model: "syringe" });
addTool("sc-eye", "eye", "Look through the scope", "镜下观察", { model: "syringe" });

/* ---------------- the scope that moves ---------------- */

/** Where each moving scope is: the camera of its field and the way it goes. Kept by name because a prop can carry only plain values. */
const flights = new Map<string, { cam: FieldSpec["camera"]; way: Curve; aim: V3[] | null; ahead: number }>();
let flown = 0;
/** Along places spread evenly over 0 to 1. */
const between = (a: V3[], k: number): V3 => { const x = clamp(k, 0, 1) * (a.length - 1), i = Math.min(a.length - 2, Math.floor(x)); return lerp3(a[i], a[i + 1], smooth(0, 1, x - i)); };
const stand = (key: string, k: number): void => {
  const f = flights.get(key);
  if (!f) return;
  const at = f.way.at(k);
  f.cam.at = at;
  f.cam.target = f.aim ? between(f.aim, k) : add(at, mul(f.way.tangent(Math.min(0.985, k)), f.ahead));
};
addProp("sc-fly", (_S, a, phase) => { stand(a.key as string, phase); return { parts: [], live: 0.002 }; });
/**
 * A scope that goes down `way` while it is held forward (goal `thread` on it). `cam` is the very camera of the field; it
 * looks along its way, or at `aim`: places spread evenly over the journey.
 */
export function fly(cam: FieldSpec["camera"], way: V3[], o: { id?: string; name?: [string, string]; aim?: V3[]; ahead?: number } = {}): PropSpec {
  const key = `fly${flown++}`, c = new Curve(way, 12);
  if (flights.size > 60) flights.delete(flights.keys().next().value!);
  flights.set(key, { cam, way: c, aim: o.aim ?? null, ahead: o.ahead ?? Math.hypot(...sub(cam.target, cam.at)) });
  stand(key, 0);
  return { id: o.id ?? "scope", name: n(...(o.name ?? ["the scope", "内镜"])), model: "sc-fly", at: [0, 0, 0], args: { key, along: [cam.target, mad(cam.target, [0, 0, 1], -1)] as V3[] }, shown: false };
}
/** Put the scope at once at a place along its way (drawn back after a specimen, or for another look). */
export const standAt = (t: Theatre, prop: string, k: number): void => { const q = t.field.props.get(prop)!; q.shown = 1; q.phase = q.goalPhase = k; stand(q.spec.args!.key as string, k); };
/** A wire basket closed on something: `S` its half width, a slim sheath behind it. */
addProp("sc-basket", (S, _a, phase) => { const k = 1.35 - 0.35 * clamp(phase, 0, 1), w = Array.from({ length: 4 }, (_, i): Shape => { const t = (i / 4) * 2 * Math.PI + 0.3, P = (r: number, z: number, tw: number): V3 => [Math.cos(t + tw) * r * S * k, Math.sin(t + tw) * r * S * k, z * S]; return bar([P(0, -1.25, 0), P(0.75, -0.8, 0.2), P(1.02, 0, 0.5), P(0.7, 0.85, 0.8), P(0.05, 1.7, 1)], S * 0.028, { seg: 7, rings: 40 }); }); return { parts: [p(join(...w, put(ball(S * 0.07, 10), [0, 0, -S * 1.25])), "steel"), p(bar([[0, 0, S * 1.66], [S * 0.12, -S * 0.12, S * 2], [S * 0.8, -S * 0.8, S * 2.5]], S * 0.075, { seg: 12 }), "blue")], live: 0.1 }; });
/** Hold to go on down the way; the scope then stands where it ended, in every engine. */
export const go = (prop: string, say: ReturnType<typeof n>, o: { from?: number; to?: number; in?: string; tool?: string; then?: (t: Theatre) => void; first?: (t: Theatre) => void } = {}) => ({
  do: "thread" as const, prop, route: prop, from: o.from, to: o.to ?? 1, tol: 0.12, tool: o.tool ?? "sc-scope", say, in: o.in, first: o.first,
  then: (t: Theatre): void => { const q = t.field.props.get(prop)!; q.phase = q.goalPhase = o.to ?? 1; stand(q.spec.args!.key as string, o.to ?? 1); o.then?.(t); },
});
/** Eye and direction for the inside of a tube. */
export const within = (size: number, at: V3, ahead: V3, fov = 78): Pick<FieldSpec, "view" | "size" | "camera"> => ({ view: "lumen", size, camera: { at, target: ahead, up: [0, 1, 0], fov } });

/** Broken-up patches, `size` mm across; `over` (-0.4 to 0.4) how much of the surface they cover. */
export const patchy = (size: number, over: number, seed = 0): Sdf => (x, y, z) => (fbm3(x / size + seed, y / size, z / size - seed, 2) - over) * size * 0.6;
/** A dilating balloon on its slim catheter, clear, with its two marks: `S` its half width when full. */
addProp("sc-balloon", (S, a, phase) => {
  const L = num(a, "length", S * 4), k = clamp(phase, 0, 1.12), r = S * (0.2 + 0.8 * k), N = 24, prof = Array.from({ length: N + 1 }, (_, i): [number, number] => { const z = (i / N) * 2 - 1, e = Math.max(0, 1 - Math.abs(z) ** 5); return [Math.max(S * 0.1, r * e ** 0.55), (z * L) / 2]; });
  const run: V3[] = [[0, 0, -L * 0.62], [0, 0, L * 0.6], [S * 0.5, -S * 0.5, L * 0.95], [S * 1.6, -S * 1.8, L * 1.35]];
  return { parts: [p(bar(run, S * 0.12, { seg: 10 }), "blue"), p(join(put(ringOf(S * 0.15, S * 0.05, 14), [0, 0, -L * 0.36]), put(ringOf(S * 0.15, S * 0.05, 14), [0, 0, L * 0.36])), "gold"), ...(k > 0.03 ? [p(lathe(prof, 30, 1), "sc-film")] : [])], live: 0.03 };
});
Object.assign(MATS, { "sc-film": { c: [0.50, 0.56, 0.62], metal: 0, rough: 0.1, coat: 1, alpha: 0.5 } });

/* ---------------- hollow ways ---------------- */

export interface Duct {
  path: V3[];
  r: number | ((u: number) => number);
  /** Height of its cartilage rings, and mm from one to the next. */
  ring?: number;
  gap?: number;
  /** Which way its soft back lies. */
  back?: V3;
}
/** The space inside joined ways, the shell round it, and where cartilage shines through it. */
export function ducts(ways: Duct[], o: { wall?: number; join?: number; seed?: number; rough?: number } = {}): { inside: Sdf; solid: Sdf; rings: Sdf; band: (by: number) => Sdf; along: (x: number, y: number, z: number) => { d: number; u: number; k: number } } {
  const wall = o.wall ?? 2.6, k = o.join ?? 2.6, seed = o.seed ?? 0, amp = o.rough ?? 0.16;
  const W = ways.map((w) => {
    const c = new Curve(w.path, 8), r = typeof w.r === "number" ? (): number => w.r as number : (w.r as (u: number) => number), back = w.back ?? [0, -1, 0], lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9];
    let big = 0;
    for (let i = 0; i <= 20; i++) { const q = c.at(i / 20); big = Math.max(big, r(i / 20)); for (let a = 0; a < 3; a++) (lo[a] = Math.min(lo[a], q[a])), (hi[a] = Math.max(hi[a], q[a])); }
    return { c, r, back, ring: w.ring ?? 0, gap: w.gap ?? 4.5, lo, hi, big, L: c.length };
  });
  const far = (w: (typeof W)[number], x: number, y: number, z: number): number => { const a = Math.max(w.lo[0] - x, 0, x - w.hi[0]), b = Math.max(w.lo[1] - y, 0, y - w.hi[1]), c = Math.max(w.lo[2] - z, 0, z - w.hi[2]); return Math.sqrt(a * a + b * b + c * c) - w.big; };
  /** Cartilage: 1 on the crest of a ring, 0 between them and on the soft back wall. */
  const crest = (w: (typeof W)[number], x: number, y: number, z: number, u: number, d: number): number => {
    const q = w.c.at(u), s = u * w.L, b = ((x - q[0]) * w.back[0] + (y - q[1]) * w.back[1] + (z - q[2]) * w.back[2]) / Math.max(d, 1e-3);
    return (0.5 + 0.5 * Math.cos((s / w.gap) * 2 * Math.PI + 0.5 * noise3(s * 0.2, b * 2 + seed, 3))) ** 1.6 * smooth(0.62, 0.30, b);
  };
  const inside: Sdf = (x, y, z) => {
    let d = 1e9;
    for (const w of W) {
      const f = far(w, x, y, z);
      if (f > d + k || f > wall + 6) { d = Math.min(d, f); continue; }
      const q = w.c.nearest([x, y, z]);
      let r = w.r(q.u);
      if (w.ring && Math.abs(q.d - r) < 4) {
        const at = w.c.at(q.u), b = ((x - at[0]) * w.back[0] + (y - at[1]) * w.back[1] + (z - at[2]) * w.back[2]) / Math.max(q.d, 1e-3);
        r -= w.ring * crest(w, x, y, z, q.u, q.d);
        // the soft back wall stands a little in, in long folds
        const soft = smooth(0.55, 0.85, b);
        r -= soft * (0.10 * r + 0.16 * w.ring * (1 + Math.sin(((x - at[0]) * 1 + (z - at[2]) * 0.0) * (9 / Math.max(r, 1)))));
      }
      const e = q.d - r, h = Math.max(k - Math.abs(d - e), 0) / k;
      d = Math.min(d, e) - h * h * k * 0.25;
    }
    return d + amp * noise3(x * 0.42, y * 0.42, z * 0.42 + seed);
  };
  const rings: Sdf = (x, y, z) => {
    let best = -1, e0 = 1e9;
    for (const w of W) { if (!w.ring || far(w, x, y, z) > 6) continue; const q = w.c.nearest([x, y, z]), e = q.d - w.r(q.u); if (e < e0) (e0 = e), (best = crest(w, x, y, z, q.u, q.d)); }
    return e0 > 2.2 ? 1 : (0.42 - best + 0.25 * noise3(x * 0.5, y * 0.5, z * 0.5)) * 1.6;
  };
  const band = (by: number): Sdf => (x, y, z) => rings(x, y, z) - by;
  const along = (x: number, y: number, z: number): { d: number; u: number; k: number } => { let out = { d: 1e9, u: 0, k: 0 }; W.forEach((w, i) => { const q = w.c.nearest([x, y, z]), e = q.d - w.r(q.u); if (e < out.d) out = { d: e, u: q.u, k: i }; }); return out; };
  return { inside, solid: (x, y, z) => { const d = inside(x, y, z); return Math.max(-d, d - wall); }, rings, band, along };
}
/** From the throat past the cords down to the fork, with the scope that goes there (prop `scope`; the cords are passed near 0.4). `k` its size, `len` cords to fork (mm). The front of the body is up, so the right main bronchus lies to the right. */
export function throat(o: { k?: number; len?: number; sore?: boolean; froth?: number } = {}): FieldSpec {
  const k = o.k ?? 1, len = (o.len ?? 124) * 1, L = larynx({ k, end: -66, sore: o.sore }), z = -44 * k - len, R = 8.2 * k, q = (x: number, y: number, dz: number): V3 => [x * k, y * k, z + dz * k];
  const T: Duct[] = [{ path: [[0, 0, -54 * k], lerp3([0, 0, -54 * k], q(0, -1.5, 0), 0.4), q(0, -1, 18), q(0, -1.5, -4)], r: R, ring: 0.55 * k, gap: 5 * k ** 0.6 }, ended({ path: [q(0, -1.5, 0), q(8, -2, -16), q(17, -3, -38)], r: 0.82 * R, ring: 0.5 * k, gap: 4.4 * k ** 0.6 }), ended({ path: [q(0, -1.5, 0), q(-10, -2, -15), q(-26, -3, -38)], r: 0.71 * R, ring: 0.5 * k, gap: 4.4 * k ** 0.6 })], w = ducts(T, { wall: 2.4, join: 3 * k });
  const eye = within(26 * k, [0, k, 12 * k], [0, 0, -18 * k], 80), way: V3[] = [[0, k, 12 * k], [0, -2 * k, -16 * k], [0, -1.5 * k, -36 * k], [0, -k, -60 * k], lerp3([0, -k, -60 * k], q(0, -1.5, 22), 0.5), q(0, -1.5, 22)], lo: V3 = [-30 * k, -13 * k, z - 40 * k], hi: V3 = [26 * k, 12 * k, -58 * k];
  const foam = o.froth ? froth(T.slice(0, 1).map((d) => new Curve(d.path, 8)), w.inside, [[0, 0.7, 1.2 * o.froth], [0, 0.82, o.froth], [0, 0.93, 1.1 * o.froth]], 2) : null;
  return {
    ...eye, volumes: [L.vol, { id: "wall", name: n("the windpipe", "气管"), solid: w.solid, lo, hi, h: 0.74 * k ** 0.8, moves: 0.5, still: true, layers: airLayers(w, o.sore ? "sc-sore2" : "sc-airway") }, ...(foam ? [{ id: "foam", name: n("the white secretion", "白色分泌物"), solid: foam, lo: [-6 * k, -13 * k, z - 6] as V3, hi: [6 * k, -2 * k, -60 * k] as V3, h: 0.34 * k ** 0.5, layers: [{ kind: "sc-froth" }] }] : [])],
    regions: foam ? { foam: { in: "foam", region: () => -9, lo: [-6 * k, -13 * k, z - 6], hi: [6 * k, -2 * k, -60 * k], name: n("the white secretion", "白色分泌物") } } : undefined,
    props: [fly(eye.camera, way, { ahead: 30 * k, name: ["the bronchoscope", "支气管镜"] })],
    spots: { ...L.spots, back: q(0, -8, 4), carina: q(0.3, -1.5, -8), rightM: q(8, -2, -16), leftM: q(-10, -2, -15) }, breathes: [0, 0.2 * k, 0.4 * k], lo: [-30 * k, -18 * k, z - 38 * k], hi: [26 * k, 18 * k, 12 * k],
  };
}
/** Drops and strings of froth lying on the floor of a way (down is −y). */
export const froth = (ways: Curve[], inside: Sdf, spots: [way: number, u: number, size: number][], seed = 1): Sdf => {
  const b = spots.map(([w, u, s], i): Sdf => { const q = ways[w].at(u); let y = q[1]; while (inside(q[0], y, q[2]) < -0.05 && y > q[1] - 30) y -= 0.15; return ellipsoid([q[0] + 0.5 * s * noise3(i * 3.1, seed, 1), y + 0.25 * s, q[2]], [s * 1.25, s * 0.36, s * (2.2 + noise3(i, seed, 6))]); });
  // bubbles crowded together, big and small
  const base = rough(blend(1.4, ...b), 0.75, 1.7, seed), cell = 0.62, s: Sdf = (x, y, z) => { const d = base(x, y, z); if (d > 1.2 || d < -1.2) return d; let q = 1e9; const X = Math.floor(x / cell), Y = Math.floor(y / cell), Z = Math.floor(z / cell); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) { const a = X + i, e = Y + j, c = Z + k, h = (m: number): number => { const v = Math.sin(a * 12.99 + e * 78.23 + c * 37.72 + m * 4.7 + seed) * 43758.5; return v - Math.floor(v); }; q = Math.min(q, Math.hypot(x - (a + h(1)) * cell, y - (e + h(2)) * cell, z - (c + h(3)) * cell) - cell * (0.3 + 0.42 * h(4))); } return d + 0.42 * clamp(q, -0.4, 0.3); };
  return (x, y, z) => { const d = s(x, y, z); return d > 2 ? d : Math.max(d, inside(x, y, z) - 0.25); };
};

/** Both lungs' first branches, seen from the windpipe's end of each: the front of the body at the top, so the right side lies to the right. */
export const LUNG = {
  right: [{ path: [[0, 0, 14], [0, 0, -14], [-1, -1, -30], [-1, -1.5, -46]], r: (u: number) => 6.7 - 1.6 * u, ring: 0.45, gap: 4.4 }, { path: [[2, 0, -13], [11, 2, -19], [20, 3, -24]], r: 4.3, ring: 0.3, gap: 3.6 }, { path: [[17, 3, -22], [25, 9, -27]], r: 2.7 }, { path: [[17, 3, -22], [27, -1, -30]], r: 2.7 }, { path: [[-1, 0, -41], [0, 6, -51], [1, 10, -62]], r: 3.4, ring: 0.25, gap: 3.2 }, { path: [[-1, -2, -42], [0, -8, -50], [0, -13, -57]], r: 2.9, ring: 0.2, gap: 3 }, { path: [[-1, -1.5, -44], [-1, -2.5, -56], [-1, -3, -64]], r: 4.4, ring: 0.3, gap: 3.6 }, { path: [[-1, -3, -61], [4, 0.5, -70], [8, 3, -80]], r: 2.7, ring: 0.2, gap: 2.8 }, { path: [[-1, -3, -61], [-5, -1, -71], [-9, 1, -80]], r: 2.6, ring: 0.2, gap: 2.8 }, { path: [[-1, -3, -61], [0, -7, -71], [1, -11, -80]], r: 2.7, ring: 0.2, gap: 2.8 }] as Duct[],
  left: [{ path: [[0, 0, 14], [0, 0, -14], [0, 0, -26]], r: (u: number) => 6 - 0.5 * u, ring: 0.42, gap: 4.2 }, { path: [[0, 0, -23], [-6.5, 2.8, -34], [-13, 7, -45]], r: 4.7, ring: 0.3, gap: 3.6 }, { path: [[-11, 6, -42], [-15, 13, -52]], r: 2.8 }, { path: [[-11, 6, -42], [-20, 6, -52]], r: 2.8 }, { path: [[0, 0, -23], [2.6, -3.4, -35], [3.6, -5.6, -50]], r: 4.9, ring: 0.34, gap: 3.8 }, { path: [[2.8, -4, -36], [3, -10, -43], [3, -15, -51]], r: 2.8, ring: 0.2, gap: 3 }, { path: [[3.6, -5.4, -47], [-1, -4, -58], [-5, -3, -70]], r: 2.8, ring: 0.2, gap: 2.8 }, { path: [[3.6, -5.4, -47], [8, -3, -58], [12, -1, -70]], r: 2.7, ring: 0.2, gap: 2.8 }, { path: [[3.6, -5.4, -47], [5, -10, -58], [6, -14, -70]], r: 2.7, ring: 0.2, gap: 2.8 }] as Duct[],
};
/** Shut off the far end of a way beyond the picture: the last stretch of each branch narrows to nothing. */
export const ended = (d: Duct): Duct => { const r = typeof d.r === "number" ? (): number => d.r as number : (d.r as (u: number) => number); return { ...d, r: (u) => r(u) * Math.max(0.02, 1 - smooth(0.45, 1, u) * 0.98) }; };

/**
 * A child's lower lobe, its segments shut by scar a little way in: a trunk ending in round mouths, each with a web across
 * it. `shut`: [id, name, x, y on the picture (mm from the middle), depth of its mouth]. `free` are open ones.
 */
export function shutLobe(o: { shut: { id: string; name: [string, string]; at: [number, number]; z?: number }[]; free: { id: string; at: [number, number]; z?: number }[]; seed?: number }): FieldSpec {
  const sd = o.seed ?? 1, all = [...o.shut.map((s) => ({ ...s, shut: true })), ...o.free.map((s) => ({ ...s, shut: false }))], R = 1.25, dirOf = (a: [number, number]): V3 => norm([a[0] * 0.17, a[1] * 0.17, -1]);
  const mouth = (s: { at: [number, number]; z?: number }): V3 => [s.at[0], s.at[1], s.z ?? -12];
  const W: Duct[] = [{ path: [[0, 0, 14], [0, 0, -4], [0, 0, -12.5]], r: (u) => 4.0 - 0.3 * u, ring: 0.44, gap: 2.1 }, ...all.map((s): Duct => { const m = mouth(s), d = dirOf(s.at); return { path: [mad(m, d, -2), mad(m, d, 3), mad(m, d, 9)], r: (u) => (s.shut ? R : R + 0.3) * (1 - 0.35 * u), ring: 0.13, gap: 1.4 }; })];
  const w = ducts(W, { wall: 1.5, join: 1.1, seed: sd, rough: 0.12 }), eye = within(8.6, [0, 0, 5], [0, 0, -9], 82), at = (s: { at: [number, number]; z?: number }, t: number): V3 => mad(mouth(s), dirOf(s.at), t);
  const webs = o.shut.map((s, i) => { const c = at(s, 3.3), d = dirOf(s.at); return { id: s.id, s, c, d, shape: ((x, y, z) => { const t = (x - c[0]) * d[0] + (y - c[1]) * d[1] + (z - c[2]) * d[2], r = Math.hypot(x - c[0] - t * d[0], y - c[1] - t * d[1], z - c[2] - t * d[2]), bow = -0.5 * (1 - (r / R) ** 2) + 0.42 * noise3(x * 1.3, y * 1.3, i + sd); return Math.max(Math.abs(t - bow) - 0.8, r - R - 0.35); }) as Sdf }; });
  const box = (c: V3, r: number): { lo: V3; hi: V3 } => ({ lo: add(c, [-r, -r, -r]), hi: add(c, [r, r, r]) });
  const milk = froth([new Curve([[0, 0, 4], [0, 0, -12]], 6), ...o.shut.map((s) => new Curve([at(s, -0.5), at(s, 4)], 4))], w.inside, [[0, 0.45, 0.8], [0, 0.62, 0.7], [0, 0.85, 0.9], ...o.shut.map((_, i): [number, number, number] => [i + 1, 0.3, 0.62])], sd + 3), slime = froth([new Curve([[0, 0, 4], [0, 0, -12]], 6)], w.inside, [[0, 0.5, 0.7], [0, 0.78, 0.85]], sd + 8);
  return {
    ...eye,
    volumes: [
      { id: "wall", name: n("the wall of the bronchus", "支气管壁"), solid: w.solid, lo: [-8.5, -8.5, -24], hi: [8.5, 8.5, 9], h: 0.235, moves: 0.5, critical: true, layers: [{ kind: "sc-ring", in: w.band(0.02) }, { kind: "sc-rim2", in: w.band(0.4) }, { kind: "sc-sore", in: patchy(3, 0.1, sd) }, { kind: "sc-sore2" }] },
      ...webs.map((q): VolSpec => ({ id: `web-${q.id}`, name: n(...q.s.name), solid: both(q.shape, grow(w.inside, 0.35)), ...box(q.c, 2.5), h: 0.13, layers: [{ kind: "sc-web" }] })),
      { id: "slime", name: n("a little white secretion", "少量白色分泌物"), solid: slime, lo: [-4, -6, -12], hi: [4, 1, 3], h: 0.17, layers: [{ kind: "sc-froth" }] }, { id: "milk", name: n("the budesonide", "布地奈德混悬液"), solid: milk, lo: [-7, -7, -18], hi: [7, 5, 4], h: 0.2, hidden: true, layers: [{ kind: "sc-milk" }] },
    ],
    regions: { ...Object.fromEntries(webs.map((q) => [q.id, { in: `web-${q.id}`, region: () => -9, ...box(q.c, 2.5), name: n(...q.s.name) }])), slime: { in: "slime", region: () => -9, lo: [-4, -6, -12], hi: [4, 1, 3], name: n("the white secretion", "白色分泌物") } },
    props: [fly(eye.camera, [[0, 0, 5], [0, 0, 1], [0, 0, -3.4]], { aim: [[0, 0, -9], [0, 0, -13], [0, 0, -17]], name: ["the bronchoscope", "支气管镜"] }), ...o.shut.map((s): PropSpec => ({ id: `bal-${s.id}`, name: n("the balloon", "球囊"), model: "sc-balloon", at: at(s, 2.2), dir: mul(dirOf(s.at), -1), up: [0, 1, 0], size: 1.62, args: { length: 6.4 } }))],
    spots: { ...Object.fromEntries(all.map((s) => [`s-${s.id}`, at(s, 0.4)])), trunk: [0, -2.6, -11], floor: [0, -3, -6] }, breathes: [0.06, 0.14, 0.3], lo: [-8.5, -8.5, -22], hi: [8.5, 8.5, 9],
  };
}
/** The scar is through: the mouth stays wider where the balloon was, its lining split a little. */
export const widened = (t: Theatre, id: string): void => { const q = t.field.props.get(`bal-${id}`)!, d = mul(q.dir, -1), a = mad(q.spec.at, d, -1.6), b = mad(q.spec.at, d, 2.6), r = 1.5, lo = [0, 1, 2].map((i) => Math.min(a[i], b[i]) - r - 0.5) as V3, hi = [0, 1, 2].map((i) => Math.max(a[i], b[i]) + r + 0.5) as V3; t.field.take("wall", capsule(a, b, r), lo, hi, { at: q.spec.at, dry: 0.25 }); t.field.show(`bal-${id}`, false); };

/* ---------------- larynx ---------------- */

/** Cross-sections down through the larynx: [z, half width, half height, middle y, how much of a wedge (0 round, 1 an open glottis)]. */
const LARYNX: [number, number, number, number, number][] = [[14, 19, 16, 0, 0], [-6, 18, 15, 0, 0], [-17, 13.5, 13.5, -0.5, 0], [-25, 9, 11.5, 0.5, 0.1], [-32, 7.4, 10.5, 1, 0.2], [-35.5, 6.2, 10.2, 1, 0.45], [-38.4, 7.8, 10.2, 1, 0.35], [-40.4, 4.6, 9.6, 1, 1], [-41.6, 3.9, 9.5, 1, 1], [-44, 4.3, 9.4, 1, 1], [-49, 6.8, 9, 0.4, 0.3], [-56, 8.2, 8.6, 0, 0], [-90, 8.2, 8.4, 0, 0]];
/** From above the epiglottis through the cords into the top of the windpipe. `k` its size, `red` how sore it looks. */
export function larynx(o: { k?: number; z?: number; end?: number; h?: number; sore?: boolean } = {}): { vol: VolSpec; spots: Record<"epiglottis" | "cordL" | "cordR" | "arytenoids" | "between", V3>; inside: Sdf } {
  const k = o.k ?? 1, z0 = o.z ?? 0, end = o.end ?? -62;
  const at = (z: number): [number, number, number, number] => { let i = 0; while (i < LARYNX.length - 2 && z < LARYNX[i + 1][0]) i++; const a = LARYNX[i], b = LARYNX[i + 1], t = smooth(0, 1, clamp((a[0] - z) / (a[0] - b[0]), 0, 1)); return [1, 2, 3, 4].map((j) => a[j] + (b[j] - a[j]) * t) as [number, number, number, number]; };
  const air: Sdf = (x, y, z) => {
    const [w, h, c, v] = at(z), t = (y - c) / h, round = Math.sqrt(Math.max(0, 1 - t * t)), wedge = clamp(1.08 - (t + 1) * 0.56, 0.02, 1) * Math.min(1, Math.sqrt(Math.max(0, (t + 1) * 6)));
    const half = w * (round * (1 - v) + wedge * v), e = Math.abs(x) - half, over = (Math.abs(t) - 1) * h;
    return over > 0 ? Math.max(over, Math.sqrt(over * over + Math.max(0, e) ** 2)) * 0.8 : Math.max(e * 0.72, over);
  };
  // the leaf of the epiglottis hangs from the front; folds run back from it to the two arytenoids
  const leaf: Sdf = (x, y, z) => { const u = clamp((-10 - z) / 15, -0.1, 1.05), bend = 9.4 + 1.2 * u - 0.052 * x * x * (1 - 0.35 * u) + 2.2 * (1 - u) ** 2 - 0.9 * Math.exp(-x * x * 0.5) * u, m = Math.sqrt((x / 9.8) ** 2 + (z > -20 ? ((z + 20) / 10.4) ** 2 : 0)), t = 1.35 * Math.sqrt(Math.max(0, 1 - m * m)) + 0.25; return Math.max((Math.abs(y - bend) - t) * 0.62, (m - 1) * 8, -27 - z); };
  const fold = blend(3, tube([[8.4, 8, -17], [11, 1, -18], [9.2, -6.5, -20.5], [4.4, -10.6, -23]], 2.2), tube([[-8.4, 8, -17], [-11, 1, -18], [-9.2, -6.5, -20.5], [-4.4, -10.6, -23]], 2.2), sphere([4.6, -10, -22], 3.1), sphere([-4.6, -10, -22], 3.1), sphere([8.4, -7, -20.6], 2.3), sphere([-8.4, -7, -20.6], 2.3), capsule([-3, -12, -25], [3, -12, -25], 2.4));
  const solidN: Sdf = (x, y, z) => { const a = air(x, y, z), wall = Math.max(-a, a - 5), f = Math.min(leaf(x, y, z), 1e9), g = fold(x, y, z), q = Math.max(2.6 - Math.abs(wall - g), 0) / 2.6, d = Math.min(wall, g) - q * q * 0.65, q2 = Math.max(1.8 - Math.abs(d - f), 0) / 1.8; return Math.min(d, f) - q2 * q2 * 0.45 + 0.12 * noise3(x * 0.5, y * 0.5, z * 0.5); };
  const S = (f: Sdf): Sdf => (x, y, z) => f(x / k, y / k, (z - z0) / k) * k;
  const cords: Sdf = (x, y, z) => Math.max(Math.abs(z + 42) - 2.6, Math.abs(x) - 7.4, -y - 8.4 + 0.1 * Math.abs(x)) + 0.25 * noise3(x, y * 0.4, z);
  const P = (q: V3): V3 => [q[0] * k, q[1] * k, q[2] * k + z0];
  return {
    inside: S(air), spots: { epiglottis: P([0, 9, -13]), cordL: P([3.6, 1.5, -41.6]), cordR: P([-3.6, 1.5, -41.6]), arytenoids: P([4.6, -9, -20]), between: P([0, -2, -44]) },
    vol: { id: "larynx", name: n("the larynx", "喉部"), solid: S(solidN), lo: P([-22, -19, end]), hi: P([22, 20, 9]), h: o.h ?? 0.52 * k, moves: 0.4, still: true, layers: [{ kind: "sc-cord", in: S(cords) }, { kind: "sc-leaf", in: S(grow(leaf, 0.35)) }, { kind: o.sore ? "sc-sore" : "sc-larynx", in: S((x, y, z) => -48 - z) }, { kind: o.sore ? "sc-sore" : "sc-airway" }] },
  };
}

/* ---------------- bladder, its neck and the prostate ---------------- */

addTissue("sc-bladder", "urothelium", { a: [0.565, 0.265, 0.175], b: [0.68, 0.42, 0.30], c: [0.50, 0.035, 0.035], under: [0.9, 0.3, 0.17], vessels: 1, sheet: 34, relief: [0.05, 0.04, 0.012], rough: 0.28, size: 7, ooze: 1.6 });
addTissue("sc-rayed", "urothelium", { a: [0.54, 0.195, 0.14], b: [0.655, 0.325, 0.235], c: [0.46, 0.018, 0.025], under: [0.9, 0.2, 0.12], vessels: 1, sheet: 13, relief: [0.05, 0.05, 0.02], rough: 0.28, ooze: 2.2 });
addTissue("sc-flush", "urothelium", { a: [0.55, 0.215, 0.15], b: [0.665, 0.355, 0.255], c: [0.48, 0.025, 0.03], under: [0.9, 0.25, 0.15], vessels: 1, sheet: 20, relief: [0.05, 0.045, 0.015], rough: 0.28, size: 7, ooze: 1.8 });
addTissue("sc-fossa", "urothelium", { a: [0.60, 0.33, 0.235], b: [0.70, 0.47, 0.36], c: [0.5, 0.05, 0.045], vessels: 0.8, sheet: 20, relief: [0.08, 0.07, 0.03], rough: 0.32, size: 4 });
addTissue("sc-deepwall", "bladder", { a: [0.50, 0.28, 0.21], b: [0.64, 0.43, 0.34], c: [0.5, 0.04, 0.04], pattern: 2, size: 1.5, vessels: 0.6, sheet: 15, relief: [0.05, 0.12, 0.07], ooze: 2.6 });
addTissue("sc-node", "tumour", { a: [0.50, 0.135, 0.10], b: [0.64, 0.285, 0.21], c: [0.36, 0.012, 0.02], under: [0.8, 0.17, 0.1], pattern: 1, size: 4.4, vessels: 1, sheet: 13, relief: [0.17, 0.11, 0.04], rough: 0.3, wet: 1, kPa: 9, ooze: 7 });
addTissue("sc-clotdark", "clot", { a: [0.040, 0.005, 0.006], b: [0.095, 0.011, 0.011], c: [0.02, 0.002, 0.003], under: [0.10, 0.012, 0.01], thin: 0.04, pattern: 1, size: 5, relief: [0.14, 0.10, 0.03], rough: 0.16 });
addTissue("sc-chip", "tumour", { a: [0.44, 0.165, 0.115], b: [0.60, 0.33, 0.235], c: [0.24, 0.07, 0.04], pattern: 1, size: 1.8, vessels: 0.5, sheet: 7, relief: [0.12, 0.10, 0.05], rough: 0.36, ooze: 0, kPa: 2 });
addTool("sc-ellik", "suction", "Ellik evacuator, squeezed and let go", "Ellik冲洗器（反复挤压抽吸）", { model: "suction", r: 5, speed: 16 });
addTool("sc-loop", "resectoscope", "Bipolar resection loop", "双极电切环", { model: "resectoscope", r: 2.6 });
addTool("sc-ball", "bipolar", "Loop on coagulation", "电切环（电凝）", { model: "resectoscope", r: 2 });

/** The neck of the bladder seen from below: urethra, resected prostatic fossa and a small stiff bladder. z of its neck, middle and half axes. */
export const VESICA = { neck: -52, c: [0, -2, -92] as V3, r: [37, 31, 34] as V3 };
/** Where a line from the middle of the bladder meets its wall: `x`, `y` its direction on the picture, `z` along the scope. */
export function vesica(o: { lesion?: Sdf; seed?: number } = {}): { inside: Sdf; solid: Sdf; wall: (dir: V3, back?: number) => V3; layers: VolSpec["layers"] } {
  const { c, r } = VESICA, sac = ellipsoid(c, r);
  const way = blend(4, tube([[0, 0, 14], [0, 0, -8]], 4.6), tube([[0, 0, -6], [0, 0.4, -12], [0, 0.8, -20]], (u) => 4.1 + 1.6 * u), rough(ellipsoid([0, 0.6, -35], [12.5, 11, 17]), 1.5, 8, 4), tube([[0, 0, -46], [0, 0, -60]], 8.6));
  const veru = blend(1.6, ellipsoid([0, -5.4, -15], [2.3, 3.0, 3.8]), capsule([0, -6.2, -20], [0, -5.6, -10], 0.9));
  // muscle bundles standing out in the dome; the floor by the neck stays smooth (the trigone)
  const trig = (x: number, y: number, z: number): number => smooth(-0.35, -0.75, (y - c[1]) / r[1]) * smooth(-104, -84, z) * smooth(26, 14, Math.abs(x));
  const bands = (x: number, y: number, z: number): number => { const w = 0.5 * noise3(x / 11, y / 11, z / 11 + 7), q = Math.abs(noise3(x / 21 + 3 + w, y / 17, z / 21 + 1)), k = Math.abs(noise3(x / 12 + 9, y / 12 + w, z / 13 + 4)); return 1.5 * smooth(0.30, 0, q) + 0.8 * smooth(0.28, 0, k) - 0.6; };
  const OR: V3[] = [-1, 1].map((k): V3 => { const d = norm([k * 0.40, -0.80, 0.30]); return onSac(d); });
  function onSac(d: V3): V3 { let a = 0, b = 90; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; sac(c[0] + d[0] * m, c[1] + d[1] * m, c[2] + d[2] * m) < 0 ? (a = m) : (b = m); } return mad(c, d, a); }
  const mound = blend(3, ...OR.map((q, i): Sdf => ellipsoid(add(q, [0, -1, 0]), [4.6, 3.2, 3.8 + i * 0.01])), capsule(add(OR[0], [0, -1.4, -0.4]), add(OR[1], [0, -1.4, -0.4]), 1.7)), slits = union(...OR.map((q, i): Sdf => capsule(add(q, [0, 2.4, 1.6]), add(q, [(i ? 1 : -1) * 2.4, -3.4, -4]), 0.85, 0.7)));
  const inside: Sdf = (x, y, z) => {
    let d = sac(x, y, z);
    if (d > -9 && d < 9) d += bands(x, y, z) * (1 - trig(x, y, z)) * smooth(-58, -70, z);
    const w = way(x, y, z), h = Math.max(4 - Math.abs(d - w), 0) / 4;
    d = Math.min(d, w) - h * h;
    d = Math.max(d, -veru(x, y, z), -mound(x, y, z));
    return Math.min(d, slits(x, y, z)) + 0.3 * noise3(x / 5, y / 5, z / 5 + (o.seed ?? 0));
  };
  return {
    inside, solid: (x, y, z) => { const d = inside(x, y, z); return Math.max(-d, d - 5.5); },
    wall: (dir, back = 0) => { const d = norm(dir); let t = 5; for (let i = 0; i < 200 && inside(c[0] + d[0] * t, c[1] + d[1] * t, c[2] + d[2] * t) < 0; i++) t += 0.3; return mad(c, d, t - back); },
    layers: [{ kind: "sc-larynx", in: grow(veru, 0.4) }, { kind: "sc-fossa", in: (_x, _y, z) => -51 - z + 0.8 * noise3(_x / 3, _y / 3, 2) }, { kind: "sc-rayed", in: patchy(9, -0.22, 5) }, { kind: "sc-flush", in: patchy(13, 0.0, 5) }, { kind: "sc-bladder", to: 1.5 }, { kind: "sc-deepwall" }],
  };
}

/* ---------------- a man lying on his back, hips turned out ---------------- */

addTissue("sc-groinskin", "skin", { a: [0.44, 0.235, 0.155], b: [0.54, 0.32, 0.22], c: [0.44, 0.13, 0.09], size: 1.4, relief: [0.04, 0.05, 0.04] });
addTissue("sc-scrotal", "skin", { a: [0.32, 0.125, 0.085], b: [0.43, 0.205, 0.145], c: [0.3, 0.05, 0.04], under: [0.8, 0.18, 0.1], pattern: 5, size: 5.5, vessels: 0.25, sheet: 40, relief: [0.10, 0.11, 0.05], rough: 0.46, wet: 0.35 });
addTissue("sc-angry", "skin", { a: [0.36, 0.095, 0.070], b: [0.475, 0.175, 0.125], c: [0.22, 0.03, 0.03], under: [0.8, 0.12, 0.07], pattern: 5, size: 7, vessels: 0.4, sheet: 34, relief: [0.08, 0.06, 0.03], rough: 0.3, wet: 0.75, ooze: 0.001 });
addTissue("sc-dusky", "skin", { a: [0.20, 0.035, 0.040], b: [0.32, 0.075, 0.065], c: [0.12, 0.01, 0.02], under: [0.5, 0.06, 0.05], pattern: 5, size: 6, vessels: 0.3, sheet: 30, relief: [0.09, 0.09, 0.04], rough: 0.38, wet: 0.5, ooze: 0.001 });
addTissue("sc-eschar", "necrosis", { a: [0.012, 0.011, 0.011], b: [0.065, 0.045, 0.04], c: [0.10, 0.02, 0.02], under: [0.1, 0.03, 0.03], pattern: 5, size: 5, relief: [0.10, 0.09, 0.05], rough: 0.42, wet: 0.55, hard: "soft", kPa: 60 });
addTissue("sc-glans", "mucosa", { a: [0.42, 0.145, 0.125], b: [0.52, 0.225, 0.19], c: [0.4, 0.05, 0.06], vessels: 0.5, sheet: 22, relief: [0.03, 0.03, 0.02], rough: 0.36, wet: 0.7 });
addTissue("sc-dartos", "muscle", { a: [0.36, 0.085, 0.06], b: [0.50, 0.19, 0.135], c: [0.4, 0.02, 0.03], pattern: 2, size: 2.2, vessels: 0.5, sheet: 22, relief: [0.08, 0.10, 0.04], wet: 0.5, rough: 0.6, ooze: 0.001 });
addTissue("sc-soggy", "areolar", { a: [0.50, 0.30, 0.165], b: [0.62, 0.43, 0.26], c: [0.42, 0.04, 0.04], under: [0.8, 0.4, 0.2], thin: 0.6, pattern: 1, size: 3.4, vessels: 0.8, sheet: 24, relief: [0.12, 0.08, 0.03], wet: 0.5, rough: 0.62, ooze: 0.001 });
addTissue("sc-slough", "necrosis", { a: [0.085, 0.075, 0.045], b: [0.27, 0.235, 0.135], c: [0.05, 0.03, 0.02], under: [0.3, 0.22, 0.1], pattern: 1, size: 3.6, relief: [0.16, 0.14, 0.06], rough: 0.36, wet: 1, kPa: 3 });
addTissue("sc-foul", "pus", { a: [0.070, 0.036, 0.014], b: [0.15, 0.085, 0.032], c: [0.05, 0.02, 0.01], under: [0.16, 0.08, 0.03], thin: 0.2, size: 6, relief: [0.03, 0.03, 0.01], rough: 0.10, wet: 1, kPa: 0.2 });
addTissue("sc-tunica", "tendon", { a: [0.52, 0.37, 0.31], b: [0.64, 0.50, 0.43], c: [0.46, 0.04, 0.05], under: [0.85, 0.45, 0.36], vessels: 1, sheet: 26, pattern: 0, size: 6, relief: [0.03, 0.03, 0.01], rough: 0.28, wet: 1 });
Object.assign(MATS, { "sc-latex": { c: [0.50, 0.33, 0.13], metal: 0, rough: 0.36, coat: 0.7 }, "sc-foam": { c: [0.025, 0.026, 0.03], metal: 0, rough: 0.95, coat: 0 }, "sc-white-foam": { c: [0.62, 0.62, 0.58], metal: 0, rough: 0.9, coat: 0 }, "sc-drape": { c: [0.55, 0.62, 0.62], metal: 0, rough: 0.12, coat: 1, alpha: 0.2 }, "sc-pink": { c: [0.46, 0.17, 0.13], metal: 0, rough: 0.12, coat: 1, alpha: 0.75 }, "sc-urine": { c: [0.50, 0.36, 0.09], metal: 0, rough: 0.12, coat: 1, alpha: 0.75 } });

/** Where things lie on him: the tip of the penis, the middle of each half of the scrotum. */
export const GROIN = { tip: [10.4, 78, 22] as V3, meatus: [12.6, 87.2, 23] as V3, sac: [0, -8, 8] as V3 };
/** A balloon catheter: out of the mouth of the urethra, over the groin, its two or three limbs at the end. `S` its half width; `along` from its own place; `ways` how many limbs. */
addProp("sc-foley", (S, a, phase) => {
  const c = new Curve(a.along as V3[], 12), k = clamp(phase, 0.02, 1), end = c.at(1), t = c.tangent(1), sd = norm(cross(t, [0, 0, 1])), ways = num(a, "ways", 2), limb = (w: number, l: number): Shape => bar([mad(end, t, -S), mad(mad(end, t, S * 5), sd, w * S * 2.6), mad(mad(end, t, S * l), sd, w * S * 5)], S * 0.8, { seg: 14 });
  const tip = (S0: number): Shape => put(ball(S0, 16), c.at(0.004));
  return { parts: [p(join(bar(Array.from({ length: 50 }, (_, i) => c.at((i / 49))), S, { seg: 16, rings: 150 }), limb(0, 11), limb(-1, 9), ...(ways > 2 ? [limb(1, 9)] : []), ...(k < 0.5 ? [tip(S)] : [])), "sc-latex"), p(join(put(ringOf(S * 0.95, S * 0.28, 18), mad(mad(end, t, S * 9), sd, -S * 5)), ...(ways > 2 ? [put(ringOf(S * 0.95, S * 0.28, 18), mad(mad(end, t, S * 9), sd, S * 5))] : [])), "green")], sink: 0 };
});
/** Black foam cut to the wound, clear film over it, a tube to the pump. `S` its width; the film's edge lies on `along`, points of the skin round it (from its own place). */
addProp("sc-vac", (S, a, phase) => {
  const all = a.along as V3[], N = num(a, "round", all.length), J = Math.round(all.length / N), k = clamp(phase, 0, 1), h = num(a, "height", S * 0.7), lift = num(a, "lift", 7) * (1.5 - 0.5 * k);
  const top = (u: number, v: number, w: number, hh: number, z0: number): V3 => { const t = u * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), q = (Math.abs(c) ** 3 + Math.abs(s) ** 3) ** (-1 / 3), r = v, dome = Math.sqrt(Math.max(0, 1 - r ** 5)); return [c * q * r * w * 0.5, s * q * r * hh * 0.5, z0 * dome + 0.5 * noise3(c * r * 9, s * r * 9, 2) * (1 + k) + num(a, "bow", 6) * (1 - (r * c) ** 2 * 0.9 - (r * s) ** 2 * 0.8)]; };
  const foam = sheet((u, v) => top(u, v, S * (1.04 - 0.05 * k), h * (1.04 - 0.05 * k), lift), 72, 26), film = sheet((u, v) => { const x = u * N, i = Math.floor(x) % N, fx = x - Math.floor(x), f = top(u, Math.min(1, v * 1.7), S * 1.05, h * 1.05, lift + 0.6); if (v < 0.55) return add(f, [0, 0, 0.5]); const y = ((v - 0.55) / 0.45) * J, j = Math.min(J - 1, Math.floor(y)), fy = y - j, ring = (q: number): V3 => (q < 0 ? add(f, [0, 0, 0.5]) : lerp3(all[q * N + i], all[q * N + ((i + 1) % N)], fx)), e = lerp3(ring(j - 1), ring(j), fy); return add(e, [0, 0, 0.7 + 0.35 * noise3(u * 60, v * 7, 5)]); }, 96, 44);
  const tube0: V3[] = [[0, 0, lift + num(a, "bow", 6) + 1], [2, -4, lift + 12], [S * 0.3, -h * 0.4, lift + 14], [S * 0.8, -h * 0.9, 6], [S * 1.3, -h * 1.3, 2]];
  return { parts: [p(foam, "sc-foam"), p(join(lathe([[S * 0.17, lift + num(a, "bow", 6) - 0.2], [S * 0.16, lift + num(a, "bow", 6) + 1.4], [S * 0.06, lift + num(a, "bow", 6) + 3]], 30, 1), bar(tube0, S * 0.035, { seg: 14, rings: 60 })), "clear"), p(film, "sc-drape")], live: 0.2 };
});
/** Groin, penis laid up on the belly, scrotum and thighs, from between the feet. `sick`: swollen, red, black in places, hollowed by pus. */
export function groins(o: { sick?: boolean; props?: PropSpec[]; slits?: FieldSpec["slits"]; size?: number; see?: number; target?: V3 } = {}): FieldSpec & { body: Sdf; onSkin: (x: number, y: number) => V3 } {
  const big = o.sick ? 1 : 0.8, S = GROIN.sac, scr = blend(10, ellipsoid([-17 * big, S[1] - 8 * big, S[2] + 4], [28 * big, 39 * big, 27 * big]), ellipsoid([18 * big, S[1] - 6 * big, S[2] + 4], [29 * big, 40 * big, 28 * big]));
  const raphe = capsule([0, 26, 30], [0, -52, 30], 1.6, 1.2);
  const size0 = o.size ?? 150, mid = o.target ?? [0, 14, 10];
  const ground: Sdf = (x, y, z) => { const hip = -26 + 20 * smooth(24, 76, y) - 0.0016 * x * x, thigh = 30 * Math.exp(-(((Math.abs(x) - 84 - 0.16 * y) / 40) ** 2)) * smooth(60, 0, y), gr = -9 * Math.exp(-(((Math.abs(x) - 46 - 0.30 * y) / 9) ** 2)); return (z - hip - thigh - gr - 0.8 * noise3(x / 24, y / 24, 1)) * 0.72; };
  const shaft = blend(3, tube([[0, 20, 8], [1.6, 38, 17], [5.4, 56, 20.5], [8.6, 68, 21]], (u) => 11.4 + 0.5 * Math.sin(u * 5) + 0.35 * Math.sin(u * 34) * smooth(0.55, 0.9, u)), tube([[8, 66, 21], [9.4, 71.5, 21.4]], 12.2)), glans = blend(1.5, tube([[9.8, 73, 21.6], [11, 78.5, 22], [12.2, 84, 22.4]], (u) => 11.4 - 4.6 * u ** 1.8), ellipsoid([9.9, 73.4, 21.4], [11.8, 3.4, 10.8])), slitM = ellipsoid([12.8, 90, 23.2], [1.0, 4.2, 3.0]);
  const all = blend(7, ground, blend(9, scr, shaft)), out: Sdf = (x, y, z) => { const d = all(x, y, z), r = raphe(x, y, z), g = glans(x, y, z); return Math.max(Math.min(d + 0.7 * Math.exp(-((x / 2) ** 2)) * smooth(6, 0, scr(x, y, z)) * (r < 30 ? 1 : 0), g + 0.6 * Math.exp(-(((d - 0) / 2) ** 2))), -slitM(x, y, z)); };
  const w = 100, body: Sdf = (x, y, z) => Math.max(out(x, y, z) + 16 * smooth(0.97, 1.12, (Math.abs((x - mid[0]) / (size0 * 0.62)) ** 5 + Math.abs((y - mid[1]) / (size0 * 0.63)) ** 5) ** 0.2), -46 - z);
  const pockets: Sdf = o.sick ? blend(5, ellipsoid([-20, S[1] - 9, S[2] + 5], [23, 32, 19]), ellipsoid([21, S[1] - 7, S[2] + 5], [24, 33, 20])) : () => 9, testes = union(ellipsoid([-20, S[1] - 6, S[2] - 1], [12.5, 18.5, 12]), ellipsoid([22, S[1] - 2, S[2] - 1], [12.5, 18.5, 12]));
  const solid = cut(body, pockets), size = o.size ?? 150, see = o.see ?? 176, far = see / (2 * Math.tan((11 * Math.PI) / 180)), at = o.target ?? [0, 14, 10];
  const onSkin = (x: number, y: number): V3 => { let z = 90; for (let i = 0; i < 400 && body(x, y, z) > 0.02; i++) z -= Math.max(0.05, body(x, y, z) * 0.7); return [x, y, z]; };
  const black = (x: number, y: number, z: number): number => Math.min(Math.hypot((x + 21) / 12, (y + 24) / 10) - 1, Math.hypot((x - 24) / 9, (y + 27) / 8) - 1) * 7 + 3 * noise3(x / 6, y / 6, z / 6);
  const inSac = (x: number, y: number, z: number): number => scr(x, y, z) - 5 - 2 * noise3(x / 9, y / 9, 3);
  const deepS = (x: number, y: number, z: number): number => -out(x, y, z);
  const sicks: VolSpec[] = o.sick ? [
    { id: "testes", name: n("the testes in their coats", "睾丸及鞘膜"), solid: rough(testes, 0.5, 9, 2), lo: [-36, -40, -12], hi: [38, 22, 22], h: 0.95, critical: true, layers: [{ kind: "sc-tunica" }] },
    { id: "slough", name: n("the dead tissue lining the pockets", "脓腔内坏死组织"), solid: cut(both(rough((x, y, z) => Math.abs(pockets(x, y, z) + 2) - 2.2, 1.5, 4.5, 3), (x, y, z) => pockets(x, y, z) - 0.6 + 0 * z), grow(testes, 0.8)), lo: [-46, -50, -14], hi: [48, 28, 36], h: 1.1, layers: [{ kind: "sc-slough" }] },
    { id: "foul", name: n("the dark, stinking fluid", "暗褐色恶臭液体"), solid: cut((x, y, z) => pockets(x, y, z) + 4.4, grow(testes, 0.4)), lo: [-42, -46, -10], hi: [44, 24, 32], h: 1.1, layers: [{ kind: "sc-foul" }] },
  ] : [];
  // each side has skin of its own: a wound in one must not draw on the edges of its neighbour
  const half: Sdf = (x, y, z) => Math.max(-0.1 - x, y - 21 + 0.1 * x, scr(x, y, z) - 6.5), layers: VolSpec["layers"] = [
      ...(o.sick ? [{ kind: "sc-eschar", in: ((x, y, z) => Math.max(black(x, y, z), deepS(x, y, z) - 2.6)) as Sdf }, { kind: "sc-dusky", in: ((x, y, z) => Math.max(black(x, y, z) - 6 - 4 * noise3(x / 8, y / 8, z / 8), deepS(x, y, z) - 2.4)) as Sdf }, { kind: "sc-angry", in: ((x, y, z) => Math.max(scr(x, y, z) - 7 - 9 * noise3(x / 12, y / 12, 4), deepS(x, y, z) - 2.4)) as Sdf }] : []),
      { kind: "sc-glans", in: (x, y, z) => Math.max(glans(x, y, z) - 0.8, 71.2 + 0.2 * (x - 9.6) - y) }, ...(o.sick ? [] : [{ kind: "sc-scrotal", in: ((x, y, z) => Math.max(inSac(x, y, z), deepS(x, y, z) - 2.4)) as Sdf }]), { kind: "sc-groinskin", in: (x, y, z) => deepS(x, y, z) - 2.4 }, { kind: "sc-soggy", in: (x, y, z) => Math.max(deepS(x, y, z) - 5.6, scr(x, y, z) - 6) }, { kind: "sc-dartos" }];
  return {
    body, onSkin, view: "open", size, camera: { at: [at[0], at[1] - far * 0.30, at[2] + far * 0.96], target: at, up: [0, 1, 0], fov: 22 },
    volumes: [{ id: "skin", name: n("the skin of the scrotum and groin", "阴囊及会阴部皮肤"), solid: o.sick ? cut(solid, half) : solid, lo: [-w, -92, -52], hi: [w, 106, 46], h: 1.6, layers }, ...(o.sick ? [{ id: "skinL", name: n("the left side of the scrotum", "左侧阴囊皮肤"), solid: both(solid, grow(half, 1.3)), lo: [-3, -62, -30] as V3, hi: [62, 26, 46] as V3, h: 1.5, layers }] : []), ...sicks],
    slits: o.slits, props: o.props, spots: { meatus: GROIN.meatus, limb: add(GROIN.meatus, [66, -44, -18]), bleed: onSkin(-18, -14) }, drape: { shape: "slot", w: size * 1.19, h: size * 1.2, z: -14 }, breathes: [0, 0, 0.3], lo: [-w * 0.82, -72, -40], hi: [w * 0.82, 92, 44],
  };
}
/** A cut edge starts to weep at these places (used where a tissue's own ooze is kept off, since a wide wet cut face mirrors the lamps white). */
export const weep = (t: Theatre, at: V3[], size = 1): void => at.forEach((q, i) => void t.field.blood.open(`weep-${Math.round(q[0] * 9)}-${Math.round(q[1] * 9)}-${i}`, t.field.now(q), "ooze", size * t.field.unit ** 2));
/** A run of fluid (`seep`) let go: it spreads from where it starts. */
export const pour = (t: Theatre, id: string): void => { t.field.show(id); const q = t.field.props.get(id)!; q.phase = 0; q.goalPhase = 1; };
addTool("sc-debrider", "debrider", "Curette, for dead tissue only", "清创刮匙", { model: "curette", takes: ["soft"] });
/** Peroxide at work: white froth in heaps over the points `along` (from its own place). `S` the size of a heap. */
addProp("sc-fizz", (S, a) => { const o: Shape[] = []; (a.along as V3[]).forEach((q, i) => { for (let k = 0; k < 13; k++) { const t = k * 2.4 + i, r = S * 0.17 * Math.sqrt(k) * (1 + 0.3 * noise3(i, k, 1)), b = S * (0.10 + 0.09 * Math.abs(noise3(i * 1.3, k * 1.7, 4))); o.push(put(ball(b, 8), add(q, [Math.cos(t) * r, Math.sin(t) * r, S * 0.16 * (1 - (r / S) ** 2 * 2) + b * 0.3]))); } }); return { parts: [p(join(...o), "sc-bubble")] }; });
Object.assign(MATS, { "sc-bubble": { c: [0.62, 0.60, 0.56], metal: 0, rough: 0.14, coat: 1 }, "sc-foulrun": { c: [0.075, 0.034, 0.012], metal: 0, rough: 0.1, coat: 1 } });
addTool("sc-spread", "retractor", "Artery forceps, opened in the wound", "血管钳撑开", { model: "dissector" });
addTool("sc-inflate", "inflator", "Syringe of water", "注水注射器", { model: "syringe" });
/** Urine spurting from a ureteric orifice: a faint clear plume from its place along `dir`. */
addProp("sc-jet", (S, _a, phase) => ({ parts: [p(join(...[0, 1, 2, 3, 4].map((i) => { const L = S * (1.2 + 0.5 * i) * (0.3 + 0.7 * phase); return bar([[0, 0, 0], [S * 0.05 * (i - 2), S * 0.04 * (i % 2 ? 1 : -1), L * 0.5], [S * 0.16 * (i - 2), S * 0.12 * (i % 2 ? 1 : -1), L]], (u) => S * (0.04 + 0.11 * u ** 0.8 * (1 - u ** 6)), { seg: 10, rings: 20 }); })), "sc-plume")], live: 0.1 }));
Object.assign(MATS, { "sc-plume": { c: [0.56, 0.50, 0.36], metal: 0, rough: 0.3, coat: 0.4, alpha: 0.10 } });
/** The urethral catheter as it lies once passed, for the props of `groins`. */
export const foley = (ways: number, r = 2.9): PropSpec => ({ id: "foley", name: ways > 2 ? n("the three-way balloon catheter", "三腔气囊导尿管") : n("the urethral catheter", "导尿管"), model: "sc-foley", at: GROIN.meatus, dir: [0, 0, 1], up: [0, 1, 0], size: r, args: { ways, along: [[-2.4, -14, -0.6], [0, 0, 0], [3, 12, 1.4], [16, 22, -4], [36, 14, -14], [52, -12, -22], [66, -44, -20]] as V3[] } });

/* ---------------- the wall of stomach or bowel, taken down layer by layer ---------------- */

addTissue("sc-gastric", "mucosa", { a: [0.60, 0.235, 0.155], b: [0.715, 0.385, 0.265], c: [0.52, 0.05, 0.045], under: [0.92, 0.28, 0.16], vessels: 0.35, sheet: 24, relief: [0.05, 0.05, 0.02], rough: 0.27, size: 5, kPa: 8 });
addTissue("sc-pits", "mucosa", { a: [0.60, 0.215, 0.14], b: [0.72, 0.375, 0.255], c: [0.50, 0.05, 0.045], under: [0.92, 0.27, 0.15], pattern: 0, size: 3, vessels: 0.42, sheet: 30, relief: [0.035, 0.03, 0.012], rough: 0.3, kPa: 8 });
addTissue("sc-flecks", "mucosa", { a: [0.565, 0.175, 0.115], b: [0.68, 0.32, 0.215], c: [0.48, 0.04, 0.04], under: [0.92, 0.23, 0.13], pattern: 0, size: 3, vessels: 0.5, sheet: 20, relief: [0.035, 0.03, 0.012], rough: 0.3, kPa: 8 });
addTissue("sc-colonic", "colon", { a: [0.60, 0.26, 0.165], b: [0.715, 0.415, 0.285], c: [0.55, 0.045, 0.04], under: [0.92, 0.3, 0.17], vessels: 1, sheet: 21, relief: [0.03, 0.03, 0.01], rough: 0.25, kPa: 8 });
addTissue("sc-blue", "lifted", { a: [0.105, 0.235, 0.375], b: [0.335, 0.50, 0.60], c: [0.36, 0.05, 0.07], under: [0.25, 0.5, 0.7], thin: 0.75, pattern: 2, size: 1.1, vessels: 0.7, sheet: 13, relief: [0.05, 0.13, 0.07], rough: 0.24, wet: 1, kPa: 2, ooze: 1 });
addTissue("sc-coat", "muscle", { a: [0.56, 0.275, 0.21], b: [0.695, 0.46, 0.37], c: [0.5, 0.06, 0.05], under: [0.85, 0.35, 0.25], thin: 0.4, pattern: 2, size: 1.5, vessels: 0.35, sheet: 14, relief: [0.04, 0.13, 0.05], rough: 0.32, wet: 1, kPa: 14, ooze: 1.4 });
addTissue("sc-gist", "tumour", { a: [0.565, 0.40, 0.31], b: [0.69, 0.555, 0.455], c: [0.46, 0.035, 0.04], under: [0.88, 0.5, 0.38], pattern: 0, size: 7, vessels: 1, sheet: 15, relief: [0.08, 0.05, 0.015], rough: 0.24, wet: 1, kPa: 60, ooze: 1.6 });
addTissue("sc-serosa", "peritoneum", { a: [0.50, 0.36, 0.30], b: [0.64, 0.51, 0.44], c: [0.42, 0.04, 0.05], under: [0.8, 0.5, 0.4], thin: 0.9, pattern: 2, size: 0.8, vessels: 0.9, sheet: 13, relief: [0.03, 0.10, 0.05], rough: 0.3, wet: 1, kPa: 30, ooze: 0.4 });
addTissue("sc-lardy", "fat", { oil: 0.25, a: [0.55, 0.32, 0.12], b: [0.68, 0.475, 0.225], c: [0.45, 0.04, 0.035], pattern: 1, size: 1.7, vessels: 0.7, sheet: 10, relief: [0.14, 0.08, 0.02], rough: 0.26, wet: 1, ooze: 0.6 });
addTissue("sc-teratoma", "scar", { a: [0.61, 0.40, 0.30], b: [0.715, 0.53, 0.425], c: [0.52, 0.08, 0.07], under: [0.9, 0.5, 0.38], pattern: 0, size: 6, vessels: 0.75, sheet: 17, relief: [0.05, 0.03, 0.01], rough: 0.24, wet: 1, kPa: 80, hard: "tough", ooze: 1 });
addTool("sc-dual", "esd-knife", "Dual knife", "DUAL刀", { model: "syringe", r: 1.2, speed: 9 });
addTool("sc-touch", "hand", "Gloved fingertip", "手指触诊", { model: "forceps", r: 2 });
addTool("sc-pinner", "forceps", "Forceps with a pin", "持针镊", { model: "forceps", r: 2 });
addTool("sc-fine", "scissors", "Fine scissors", "精细剪", { model: "scissors", r: 1.1 });
addTool("sc-coag", "bipolar", "Coagulating forceps", "热凝钳", { model: "grasper", r: 1.8 });
addTool("sc-needle", "syringe", "Injection needle", "黏膜下注射针", { model: "syringe" });
addTool("sc-sheath", "syringe", "Injector, its needle drawn back in the sheath", "注射针（针头收于外鞘内）", { model: "resectoscope" });
addTool("sc-claw", "grasper", "Grasping forceps, down the channel", "异物钳", { model: "grasper" });
addTool("sc-clipper", "needle", "Endoscopic clips", "软组织夹", { model: "clip", sound: "clip" });
addTool("sc-clipper1", "holder", "Endoscopic clip", "软组织夹", { model: "clip" });
/** An endoscopic clip closed on two edges: `S` its length; stands along +z, its arms gripping along x. */
addProp("sc-clip", (S, a) => { const w = S * 0.07, arm = (k: number): Shape => bar([[k * S * 0.02, 0, S * 0.62], [k * S * 0.13, 0, S * 0.34], [k * S * 0.15, 0, S * 0.12], [k * S * 0.05, 0, -S * 0.06], [k * S * 0.03, 0, -S * 0.14]], w * 0.8, { seg: 8, flat: 2.0, up: [0, 1, 0], rings: 30 }); return { parts: [p(join(arm(1), arm(-1), rod(S * 0.085, S * 0.56, S * 1.0, 14)), (a.mat as Mat) ?? "sc-silver"), p(put(ringOf(S * 0.09, S * 0.03, 16), [0, 0, S * 0.62]), "steel")] }; });
/** Dental floss tied to a clip and drawn back out past the scope: `along` from its own place. */
addProp("sc-floss", (S, a, phase) => { const base = [p(bar(a.along as V3[], (u) => S * 0.03 * (1 - 0.6 * u), { seg: 7, rings: 60 }), "white"), p(put(ringOf(S * 0.12, S * 0.05, 14), [0, 0, S * 0.8]), "white")]; void phase; return { parts: [...addClip(S), ...base] }; });
const addClip = (S: number): Part[] => { const arm = (k: number): Shape => bar([[k * S * 0.02, 0, S * 0.62], [k * S * 0.14, 0, S * 0.3], [k * S * 0.05, 0, -S * 0.08]], S * 0.055, { seg: 8, flat: 2, up: [0, 1, 0], rings: 24 }); return [p(join(arm(1), arm(-1), rod(S * 0.085, S * 0.56, S * 1.0, 14)), "titanium")]; };
/** The scope's own black shaft, seen when its tip is turned back on itself: `along` in the field. */
addProp("sc-shaft", (S, a) => { const c = new Curve(a.along as V3[], 12); return { parts: [p(bar(c, S, { seg: 26, rings: 90 }), "dark"), p(join(...[0.25, 0.5, 0.75].map((u) => bar([c.at(u - 0.004), c.at(u + 0.004)], S * 1.012, { seg: 26, rings: 3 }))), "white")] }; });

/** Burn marks on the lining at the points `along` (from its own place), `S` across: a pale ring round a brown middle. */
addProp("sc-dots", (S, a) => { const q = a.along as V3[], out = (a.outs as V3[]) ?? q.map((): V3 => [0, 0, 1]), disc = (r: number, h: number): Shape => lathe([[0, h], [r * 0.7, h * 0.8], [r, 0], [r * 0.9, -h]], 14, 1), put1 = (r: number, h: number): Shape => join(...q.map((v, i) => put(disc(r * (1 + 0.15 * noise3(i, 2, 5)), h), v, [-Math.asin(clamp(out[i][1], -1, 1)), Math.atan2(out[i][0], out[i][2]), 0]))); return { parts: [p(put1(S * 0.5, S * 0.05), "sc-blanch"), p(put1(S * 0.27, S * 0.08), "sc-burn")] }; });
Object.assign(MATS, { "sc-blanch": { c: [0.62, 0.54, 0.43], metal: 0, rough: 0.6, coat: 0.3 }, "sc-burn": { c: [0.13, 0.055, 0.025], metal: 0, rough: 0.7, coat: 0.2 } });
export interface Bump {
  /** Half width, half height and half depth of what grows in the wall, and how deep its middle lies below the lining. */
  r: V3;
  deep: number;
}
/** A piece of wall seen face on, as nested coats of a cavity `room` (negative inside): lining, blue cushion, muscle, what grows in it, the last thin coat. Depths in mm: lining 0 to 3, cushion to 5.6, muscle to 8.4. */
export function coats(room: Sdf, at: V3, b: Bump, o: { cap: [number, number]; box?: number; lining?: VolSpec["layers"]; linLo: V3; linHi: V3; h?: number; muscle?: VolSpec["layers"]; back?: Sdf }): { vols: VolSpec[]; lump: Sdf; regions: NonNullable<FieldSpec["regions"]>; margins: NonNullable<FieldSpec["margins"]>; ring: (k: number, n: number) => V3[]; on: (x: number, y: number, deep?: number) => V3 } {
  const R = o.box ?? 28, c: V3 = [at[0], at[1], at[2] - b.deep], lump = rough(ellipsoid(c, b.r), 0.5, 6, 3), [ca, cb] = o.cap, oval = (x: number, y: number, sd = 0): number => { const a = Math.atan2(y - at[1], x - at[0]); return (Math.hypot((x - at[0]) / ca, (y - at[1]) / cb) - 1 - 0.045 * Math.sin(a * 3 + 1 + sd) - 0.03 * Math.sin(a * 5 + 2 * sd) - 0.05 * noise3(Math.cos(a) * 3 + sd, Math.sin(a) * 3, sd)) * Math.min(ca, cb); };
  const slab = (a: number, z: number, w: number): Sdf => (x, y, q) => { const r = Math.hypot(x - at[0], y - at[1]); if (r > w + 5) return r - w; const d = room(x, y, q); return Math.max(a - d, d - z, r - w); };
  const on = (x: number, y: number, deep = 0): V3 => { let z = at[2] + 26; for (let i = 0; i < 260 && room(x, y, z) < deep; i++) z -= 0.25; return [x, y, z]; };
  const lo: V3 = [at[0] - R, at[1] - R, at[2] - b.deep - b.r[2] - 6], hi: V3 = [at[0] + R, at[1] + R, at[2] + 9], bag = blend(4, (x, y, z) => Math.max(room(x, y, z) - 9.2, Math.hypot(x - at[0], y - at[1]) - R - 1), grow(lump, 1.5));
  return {
    lump, on, ring: (k, m) => Array.from({ length: m }, (_, i) => { const t = (i / m) * 2 * Math.PI + 0.2; return on(at[0] + Math.cos(t) * ca * k, at[1] + Math.sin(t) * cb * k); }),
    vols: [
      { id: "lining", name: n("the lining", "黏膜"), solid: (x, y, z) => { const d = room(x, y, z); return Math.max(-d, (o.back?.(x, y, z) ?? d) - 3); }, lo: o.linLo, hi: o.linHi, h: o.h ?? 0.82, moves: 0.7, layers: o.lining ?? [{ kind: "sc-blue", in: ((x, y, z) => 1.9 - room(x, y, z)) as Sdf }, { kind: "sc-flecks", in: ((x, y, z) => Math.max(patchy(9, -0.02, 3)(x, y, z), room(x, y, z) - 1.6)) as Sdf }, { kind: "sc-pits", to: 1.6 }, { kind: "sc-blue" }] },
      { id: "cushion", name: n("the submucosa, blue with the fluid", "蓝染的黏膜下层"), solid: slab(2.7, 5.8, R - 3), lo, hi, h: 0.62, moves: 0.7, layers: [{ kind: "sc-blue" }] },
      { id: "coat", name: n("the muscle coat", "固有肌层"), solid: cut(slab(5.5, 8.6, R - 1), grow(lump, 0.15)), lo, hi, h: 0.62, moves: 0.7, layers: o.muscle ?? [{ kind: "sc-coat" }] },
      { id: "lump", name: n("the tumour", "肿瘤"), solid: lump, lo: add(c, mul(b.r, -1.12)), hi: add(c, mul(b.r, 1.12)), h: 0.56, moves: 0.7, critical: true, layers: [{ kind: "sc-gist" }] },
      { id: "serosa", name: n("the last thin coat, like gauze", "薄纱样浆膜层"), solid: (x, y, z) => { const d = bag(x, y, z); return Math.max(-d, d - 1.7, Math.hypot(x - at[0], y - at[1]) - R); }, lo, hi, h: 0.66, moves: 0.7, critical: true, layers: [{ kind: "sc-lardy", in: patchy(5, -0.12, 4) }, { kind: "sc-serosa" }] },
      { id: "gap", name: n("the space opened under the tumour by the fluid", "注射液形成的浆膜下间隙"), solid: both(cut(grow(lump, 1.6), grow(lump, 0.1)), (x, y, z) => Math.max(z - (at[2] - b.deep + b.r[2] * 0.35), 8.0 - room(x, y, z) + 0 * y)), lo, hi, h: 0.5, moves: 0.7, hidden: true, layers: [{ kind: "sc-blue" }] },
    ],
    regions: {
      cushion: { in: "cushion", region: (x, y) => oval(x, y, 2) + 0.9, lo, hi, name: n("the submucosa under the flap", "黏膜瓣下方的黏膜下层") },
      coat: { in: "coat", region: (x, y, z) => Math.max(oval(x, y, 4) + 2.6, -99 + z), lo, hi, name: n("the muscle over the tumour, layer by layer", "肿瘤表面固有肌层（逐层切开）") },
      gap: { in: "gap", region: () => -9, lo, hi, name: n("the subserosal layer round and under the tumour", "肿瘤周围及深面的浆膜下层") },
    },
    margins: [
      { id: "cap", in: "lining", region: (x, y, z) => Math.max(oval(x, y), room(x, y, z) - 4, -4 - room(x, y, z)), lo: [at[0] - ca - 2, at[1] - cb - 2, at[2] - 12], hi: [at[0] + ca + 2, at[1] + cb + 2, at[2] + 9], width: 1.1, name: n("the lining outside the marks", "标记外侧黏膜") },
      { id: "mass", in: "lump", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [c], name: n("the tumour", "肿瘤") },
    ],
  };
}
addTissue("sc-cork", "bone", { a: [0.40, 0.235, 0.115], b: [0.56, 0.37, 0.20], c: [0.16, 0.07, 0.03], under: [0.5, 0.3, 0.15], pattern: 0, size: 1.3, vessels: 0, relief: [0.05, 0.10, 0.08], rough: 0.85, wet: 0, ooze: 0 });
addProp("sc-pin", (S) => ({ parts: [p(rod(S * 0.045, -S * 0.5, S * 1.0, 8), "steel"), p(put(ball(S * 0.2), [0, 0, S * 1.1]), "blue")] }));
/** A growth that sits broad on the submucosa, close to the muscle, with the lining running up to its foot: growth and cuff come away in one ("cap"), the blue layer ("cushion") and then fat mixed in with the muscle ("mixed") are to be divided under it. */
export function sessile(room: Sdf, at: V3, grown: Sdf, o: { cap: [number, number]; linLo: V3; linHi: V3; lining: VolSpec["layers"]; back?: Sdf; box?: number; h?: number }): { vols: VolSpec[]; regions: NonNullable<FieldSpec["regions"]>; margins: NonNullable<FieldSpec["margins"]>; ring: (k: number, n: number) => V3[]; on: (x: number, y: number, deep?: number) => V3 } {
  const R = o.box ?? 24, [ca, cb] = o.cap, oval = (x: number, y: number, sd = 0): number => { const a = Math.atan2(y - at[1], x - at[0]); return (Math.hypot((x - at[0]) / ca, (y - at[1]) / cb) - 1 - 0.045 * Math.sin(a * 3 + sd) - 0.05 * noise3(Math.cos(a) * 3 + sd, Math.sin(a) * 3, sd)) * Math.min(ca, cb); };
  const slab = (a: number, z: number, w: number): Sdf => (x, y, q) => { const r = Math.hypot(x - at[0], y - at[1]); if (r > w + 5) return r - w; const d = room(x, y, q); return Math.max(a - d, d - z, r - w); };
  const on = (x: number, y: number, deep = 0): V3 => { let z = at[2] + 26; for (let i = 0; i < 300 && room(x, y, z) < deep; i++) z -= 0.2; return [x, y, z]; };
  const lo: V3 = [at[0] - R, at[1] - R, at[2] - 26], hi: V3 = [at[0] + R, at[1] + R, at[2] + 14], low: Sdf = (x, y, z) => room(x, y, z) - 3.6;
  const wad = both(slab(4.7, 7, 15), (x, y, z) => (fbm3(x / 5, y / 4, z / 4, 2) + 0.17) * -3.4 + Math.max(0, room(x, y, z) - 5.6) * 2.2 + Math.max(0, oval(x, y) + 4) * 0.8);
  return {
    on, ring: (k, m) => Array.from({ length: m }, (_, i) => { const t = (i / m) * 2 * Math.PI + 0.3; return on(at[0] + Math.cos(t) * ca * k, at[1] + Math.sin(t) * cb * k); }),
    vols: [
      { id: "lining", name: n("the growth and the lining round it", "病变及周围黏膜"), solid: blend(1.6, (x, y, z) => { const d = room(x, y, z); return Math.max(-d, (o.back?.(x, y, z) ?? d) - 3); }, both(grown, low)), lo: o.linLo, hi: o.linHi, h: o.h ?? 0.78, moves: 0.7, layers: [{ kind: "sc-lardy", in: both(grow(grown, 1), (x, y, z) => 2.7 - room(x, y, z)) }, { kind: "sc-teratoma", in: grow(grown, 0.7) }, { kind: "sc-blue", in: ((x, y, z) => 1.9 - room(x, y, z)) as Sdf }, ...o.lining] },
      { id: "cushion", name: n("the submucosa, blue with the fluid", "蓝染的黏膜下层"), solid: slab(2.9, 5.6, R - 3), lo, hi, h: 0.6, moves: 0.7, layers: [{ kind: "sc-blue" }] },
      { id: "mixed", name: n("fat mixed in with the muscle", "与肌纤维混杂的脂肪组织"), solid: wad, lo, hi, h: 0.5, moves: 0.7, layers: [{ kind: "sc-coat", in: (x, y, z) => (fbm3(x / 2.2, y / 6, z / 3, 2) + 0.06) * 2 }, { kind: "sc-lardy" }] },
      { id: "coat", name: n("the muscle coat", "固有肌层"), solid: slab(5.5, 8.8, R), lo, hi, h: 0.6, moves: 0.7, critical: true, layers: [{ kind: "sc-coat" }] },
    ],
    regions: {
      cushion: { in: "cushion", region: (x, y) => oval(x, y, 2) + 0.9, lo, hi, name: n("the submucosa under the growth", "病变基底部黏膜下层") },
      mixed: { in: "mixed", region: () => -9, lo, hi, name: n("the fat and strands that hold it to the muscle", "与固有肌层相连的脂肪及纤维条索") },
    },
    margins: [{ id: "cap", in: "lining", region: (x, y, z) => Math.max(oval(x, y), room(x, y, z) - 4.4), lo: [at[0] - ca - 2, at[1] - cb - 2, at[2] - 14], hi: [at[0] + ca + 2, at[1] + cb + 2, at[2] + 22], width: 1.1, name: n("the outer edge of the base", "病变基底外缘") }],
  };
}
/** The hole in the lining as it is to be shut with clips: `line` across it (x, y), `gape` how wide it stands. Wound "hole", prop "clips" for how it ends. */
export function closing(room: Sdf, at: V3, line: [number, number][], gape: number, o: { linLo: V3; linHi: V3; lining: VolSpec["layers"]; back?: Sdf; floor?: string; n?: number; h?: number }): { vols: VolSpec[]; slits: NonNullable<FieldSpec["slits"]>; props: PropSpec[] } {
  const on = (x: number, y: number): V3 => { let z = at[2] + 26; for (let i = 0; i < 400 && room(x, y, z) < 0; i++) z -= 0.15; return [x, y, z]; }, path = line.map(([x, y]) => on(x, y)), c = new Curve(path, 10), m = o.n ?? 6;
  return {
    vols: [{ id: "lining", name: n("the edges of the hole", "缺损边缘"), solid: (x, y, z) => { const d = room(x, y, z); return Math.max(-d, (o.back?.(x, y, z) ?? d) - 3.4); }, lo: o.linLo, hi: o.linHi, h: o.h ?? 0.82, moves: 0.8, layers: o.lining }, { id: "floor", name: n("the bed", "创面"), solid: (x, y, z) => { const d = room(x, y, z), r = Math.hypot(x - at[0], y - at[1]); return Math.max(4.4 - d + 0.6 * noise3(x / 4, y / 4, 1), d - 8, r - 30); }, lo: add(at, [-31, -31, -22]), hi: add(at, [31, 31, 6]), h: 0.7, moves: 0.8, layers: [{ kind: "sc-lardy", in: patchy(5, -0.16, 4) }, { kind: o.floor ?? "sc-serosa" }] }],
    slits: [{ id: "hole", name: n("the hole in the lining, edge to edge", "黏膜缺损（对合两侧缘）"), path, out: [0, 0, 1], depth: 3.6, max: gape, in: ["lining"], open: true, thread: "steel" }],
    props: [{ id: "clips", name: n("the clips", "软组织夹"), model: "sc-clips", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 7, args: { along: Array.from({ length: m }, (_, i) => c.at((i + 0.5) / m)), turn: Math.atan2(c.tangent(0.5)[1], c.tangent(0.5)[0]) } }],
  };
}
(MATS as Record<string, unknown>)["sc-silver"] = { c: [0.42, 0.43, 0.45], metal: 0.3, rough: 0.34, coat: 0.3 };
/** A row of closed clips standing off the wall: at each of `along`, their jaws turned across the line. */
addProp("sc-clips", (S, a) => { const q = a.along as V3[], w = S * 0.07, one = (k: number): Shape => join(...q.map((v, i) => put(k === 2 ? rod(S * 0.085, S * 0.56, S, 14) : bar([[0, k * S * 0.02, S * 0.62], [0, k * S * 0.13, S * 0.34], [0, k * S * 0.15, S * 0.12], [0, k * S * 0.05, -S * 0.06]], w * 0.8, { seg: 8, flat: 2, up: [1, 0, 0], rings: 24 }), v, [0.75 + 0.4 * noise3(i * 2.1, 1, 3), 0.5 * noise3(i * 1.7, 4, 1), num(a, "turn", 0)]))); return { parts: [p(join(one(1), one(-1), one(2)), "sc-silver" as Mat)] }; });
/** The last clip is on: the steel stitches of the sim give way to the row of clips. */
export const clipped = (t: Theatre): void => { const q = t.field.slit("hole"); q.sealed = true; q.stitches.length = 0; t.field.show("clips"); };
/** The flap of lining bends up on a hinge, drawn by the thread. */
export const hingeUp = (t: Theatre, margin: string, at: V3, along: V3, up: V3, length: number): void => { const q = t.pieceOf(margin); q.hinge = { at, along: norm(along), up: norm(up), length }; };

/* ---------------- the kidney ---------------- */

addTissue("sc-cortex", "kidney", { a: [0.36, 0.085, 0.052], b: [0.46, 0.155, 0.092], c: [0.30, 0.02, 0.02], under: [0.7, 0.13, 0.07], pattern: 2, size: 1.1, vessels: 0.2, sheet: 10, relief: [0.05, 0.06, 0.04], rough: 0.4, wet: 0.95 });
addTissue("sc-pyramid", "medulla", { a: [0.27, 0.030, 0.030], b: [0.40, 0.075, 0.062], c: [0.2, 0.01, 0.02], under: [0.5, 0.05, 0.04], pattern: 2, size: 1.3, relief: [0.05, 0.10, 0.04], rough: 0.36, wet: 0.95 });
addTissue("sc-coldkidney", "kidney", { a: [0.43, 0.245, 0.17], b: [0.54, 0.355, 0.255], c: [0.38, 0.12, 0.10], under: [0.7, 0.35, 0.22], thin: 0.3, size: 9, vessels: 0.35, sheet: 26, relief: [0.03, 0.04, 0.02], rough: 0.34, wet: 1, ooze: 0.001 });
addTissue("sc-coldcortex", "kidney", { a: [0.46, 0.27, 0.185], b: [0.57, 0.38, 0.275], c: [0.40, 0.14, 0.11], under: [0.7, 0.35, 0.22], pattern: 2, size: 1.2, vessels: 0, relief: [0.05, 0.06, 0.04], rough: 0.4, wet: 0.95, ooze: 0.001 });
addTissue("sc-coldpyramid", "medulla", { a: [0.38, 0.165, 0.125], b: [0.49, 0.26, 0.195], c: [0.3, 0.08, 0.07], pattern: 2, size: 1.3, relief: [0.05, 0.10, 0.04], rough: 0.36, wet: 0.95, ooze: 0.001 });
addTissue("sc-fish", "tumour", { a: [0.60, 0.37, 0.29], b: [0.72, 0.53, 0.43], c: [0.50, 0.12, 0.11], under: [0.85, 0.5, 0.4], thin: 0.5, pattern: 1, size: 2.6, vessels: 0.6, sheet: 9, relief: [0.09, 0.05, 0.015], rough: 0.2, wet: 1, kPa: 2.5, ooze: 1.5 });
Object.assign(MATS, { "sc-water": { c: [0.30, 0.33, 0.33], metal: 0, rough: 0.04, coat: 1, alpha: 0.32 }, "sc-ice": { c: [0.66, 0.74, 0.78], metal: 0, rough: 0.22, coat: 1, alpha: 0.86 } });
export interface Renal { body: Sdf; sinus: Sdf; calyx: Sdf; at: (u: number, v: number, w: number) => V3; loc: (x: number, y: number, z: number) => V3; layers: VolSpec["layers"]; skin: (u: number, v: number, w: number, lift?: number) => V3 }
/** A kidney: `long` towards its upper pole, `lat` towards its outer border; places in it are given along these and (third) to its face. `lumps`: [u, v, w, r] that raise its surface. */
export function renal(o: { at: V3; long: V3; lat: V3; half?: V3; lumps?: [number, number, number, number][]; seed?: number; more?: VolSpec["layers"]; cold?: boolean }): Renal {
  const a = norm(o.long), b = norm(sub(o.lat, mul(a, dot(o.lat, a)))), c = cross(a, b), [L, W, T] = o.half ?? [54, 28, 21], sd = o.seed ?? 1;
  const loc = (x: number, y: number, z: number): V3 => { const q: V3 = [x - o.at[0], y - o.at[1], z - o.at[2]]; return [dot(q, a), dot(q, b), dot(q, c)]; }, at = (u: number, v: number, w: number): V3 => add(o.at, add(add(mul(a, u), mul(b, v)), mul(c, w)));
  const bean = blend(5, ellipsoid([0, 0, 0], [L, W, T]), ...(o.lumps ?? []).map(([u, v, w, r]) => ellipsoid([u, v, w], [r, r * 0.94, r * 0.9]))), notch = ellipsoid([0, -W * 1.02, 0], [L * 0.36, W * 0.56, T * 0.6]), whole = cut(bean, notch, 5);
  const local = (f: Sdf): Sdf => (x, y, z) => { const [u, v, w] = loc(x, y, z); return f(u, v + 7 * (u / L) ** 2, w); };
  const cups = Array.from({ length: 7 }, (_, i): [number, number] => { const t = -1.25 + (i / 6) * 2.5; return [Math.sin(t) * L * 0.56, -W * 0.28 + Math.cos(t) * W * 0.38]; });
  const calyx = blend(3, capsule([-L * 0.26, -W * 0.36, 0], [L * 0.26, -W * 0.36, 0], 5.4), ...cups.map(([u, v]) => capsule([u * 0.45, -W * 0.34, 0], [u, v, 0], 3.2))), pyr = union(...cups.map(([u, v]): Sdf => { const d = norm([u, v + W * 0.4, 0]); const tip: V3 = [u, v, 0]; return (x, y, z) => { const q: V3 = [x - tip[0], y - tip[1], z - tip[2]], s = dot(q, d), r = Math.hypot(q[0] - d[0] * s, q[1] - d[1] * s, q[2]); return Math.max(r - 2.2 - s * 0.62, -s - 0.5, s - W * 0.42) * 0.8; }; }));
  const body: Sdf = local((x, y, z) => { const d = whole(x, y, z); return d > 8 ? d : d + 0.75 * noise3(x / 17 + sd, y / 15, z / 15) + 0.18 * noise3(x / 5, y / 5, z / 5 + sd); }), k = o.cold ? ["sc-coldkidney", "sc-coldcortex", "sc-coldpyramid"] : ["kidney", "sc-cortex", "sc-pyramid"], cal = local(calyx);
  return { body, sinus: local(ellipsoid([0, -W * 0.72, 0], [L * 0.44, W * 0.4, T * 0.5])), calyx: cal, at, loc, skin: (u, v, w, lift = 0) => { let p = at(u, v, w); const away = norm(sub(p, o.at)); p = mad(p, away, 40); for (let i = 0; i < 300 && body(p[0], p[1], p[2]) > 0; i++) p = mad(p, away, -0.25); return mad(p, away, lift); }, layers: [...(o.more ?? []), { kind: k[0], to: 1.3 }, { kind: "urothelium", in: grow(cal, 1.1) }, { kind: k[2], in: rough(local(pyr), 0.8, 5, sd) }, { kind: "sc-lardy", in: local(ellipsoid([0, -W * 0.62, 0], [L * 0.40, W * 0.26, T * 0.46])) }, { kind: k[1] }] };
}
/** Clear fluid standing in a hollow: an uneven oval sheet, `rx` × `ry` mm, that rises by S as it fills. */
addProp("sc-pool", (S, a, k) => { const rx = num(a, "rx", 14), ry = num(a, "ry", 9), f = 0.45 + 0.55 * clamp(k, 0, 1); return { parts: [p(sheet((u, v) => { const t = v * 2 * Math.PI, r = u * (1 + 0.07 * Math.sin(t * 3 + 1) + 0.05 * Math.sin(t * 5)); return [Math.cos(t) * r * rx * f, Math.sin(t) * r * ry * f, -S * (1 - clamp(k, 0, 1)) + 0.25 * noise3(r * 4 * Math.cos(t), r * 4 * Math.sin(t), 2)]; }, 14, 44), "sc-water" as Mat)] }; });
/**
 * The bed a tumour left in a kidney, close to, a groove `long` × `wide` and `deep` mm. Wounds: "pelvis" (the collecting system, open in its floor),
 * "floor", and after `drawTight` "groove". `cold`: bloodless on ice. `mass` stands in it at first where given.
 */
export function renalBed(o: { long: number; wide: number; deep: number; cold?: boolean; calyx?: { r: V3; at?: V3 }; round?: "fat" | "ice"; stumps?: [V3, "artery" | "vein"][]; volumes?: VolSpec[]; props?: PropSpec[]; tubes?: TubeSpec[]; spots?: Record<string, V3>; slits?: FieldSpec["slits"]; regions?: FieldSpec["regions"]; margins?: FieldSpec["margins"]; see?: number; pelvis?: boolean; extraHole?: Sdf; floor?: boolean }): FieldSpec & { bed: Sdf; put: (x: number, y: number) => V3 } {
  const A = o.long / 2, B = o.wide / 2, body: Sdf = (x, y, z) => Math.max((z + 12 + 0.0052 * (y + 2) ** 2 + 0.0024 * (x - 6) ** 2 - 1.1 * noise3(x / 26, y / 26, 3)) * 0.9, -z - 70);
  const at0 = o.calyx?.at ?? [0, 1, -12 - o.deep - 1], hole = rough(blend(3, ellipsoid([0, 1, -13], [A, B, o.deep]), ellipsoid([-A * 0.3, 2, -15], [A * 0.55, B * 0.9, o.deep * 0.9])), 1.3, 9, 5), cal = o.calyx ? rough(ellipsoid(at0, o.calyx.r), 0.4, 5, 3) : null, open = union(hole, ...(cal ? [cal] : []), ...(o.extraHole ? [o.extraHole] : [])), K = cut(body, open, 1.6), put = (x: number, y: number): V3 => { let z = 2; for (let i = 0; i < 500 && K(x, y, z) > 0; i++) z -= 0.15; return [x, y, z]; };
  const kinds = o.cold ? ["sc-coldkidney", "sc-coldcortex", "sc-coldpyramid"] : ["kidney", "sc-cortex", "sc-pyramid"], PEL = [-9, -4.5, 0, 4.5, 9].map((x) => put(at0[0] + x, at0[1] + 0.03 * x * x)), RUN = [-0.62, -0.38, -0.13, 0.13, 0.38, 0.62].map((k) => put(k * A, -B * 0.4 + 0.17 * k * A - 0.004 * (k * A) ** 2));
  const furrow = rough(tube([[-A - 1, 3, -11], [-A / 2, 4, -17], [0, 3, -19], [A / 2, 4, -18], [A + 1, 6, -12]], (u) => 1.8 + 4.6 * Math.sin(Math.PI * u) ** 0.6), 0.8, 6, 4), pucker: Sdf = (x, y, z) => { const r = Math.hypot(x / (A * 1.3), (y - 3) / 24), k = Math.exp(-r * r * 1.7); return body(x, y, z + 3 * k) - 1.0 * k * Math.sin(x * 0.72) * Math.exp(-(((y - 3) / 11) ** 2)); };
  const K2 = cut(pucker, furrow, 3), on2 = (x: number, y: number): V3 => { let z = 4; for (let i = 0; i < 500 && K2(x, y, z) > 0; i++) z -= 0.12; return [x, y, z]; }, seam = Array.from({ length: 8 }, (_, i) => { const x = -A * 0.98 + (i / 7) * A * 1.96; return on2(x, 3.4 + 0.002 * x * x); });
  const lock = (id: string, q: V3, up: V3): PropSpec => ({ id, name: n("a locking clip", "Hem-o-lok夹"), model: "lock-clip", at: q, dir: [0, 0, 1], up, size: 7 });
  const fatRim = cut(rough(blend(9, tube([[-96, 40, -24], [-40, 45, -18], [20, 45, -20], [90, 36, -34]], 13), tube([[-96, 6, -36], [-88, -30, -40], [-60, -46, -40]], 12)), 3, 9, 3), grow(body, -0.4)), rays: Sdf = (x, y, z) => { const a = Math.atan2(y - 1, x * (B / A)), r = Math.hypot(x * (B / A), y - 1), w = noise3(x / 6, y / 6, z / 6); return Math.max(B * 0.42 + 2 * w - r, r - B * 0.92 + 1.5 * w, 3.4 * Math.sin(a * 6 + 0.6 + 0.5 * w), -12 - z + 6 - o.deep * 1.6); };
  return {
    bed: K, put, view: "open", size: o.see ?? 96, camera: { at: [2, -(o.see ?? 96) * 0.62, (o.see ?? 96) * 2.1], target: [0, 0, -20], up: [0, 1, 0], fov: 22 }, down: [0, -0.2, -0.98],
    volumes: [
      { id: "kidney", name: n("the bed in the kidney", "肾创面"), solid: K, lo: [-74, -52, -60], hi: [74, 52, -6], h: 1.25, moves: 0.5, critical: true, layers: [...(cal ? [{ kind: "urothelium", in: grow(cal, 1.5) }] : []), { kind: kinds[0], in: (x: number, y: number, z: number) => -body(x, y, z) - 1.6 }, { kind: kinds[2], in: rays }, { kind: kinds[1] }] },
      { id: "drawn", name: n("the bed, drawn together", "收拢后的肾创面"), solid: K2, lo: [-74, -52, -60], hi: [74, 52, -4], h: 1.3, moves: 0.5, critical: true, hidden: true, layers: [{ kind: kinds[0], in: (x, y, z) => -pucker(x, y, z) - 1.6 }, { kind: kinds[1] }] },
      ...(o.round === "ice" ? [] : [{ id: "rim", name: n("the perirenal fat", "肾周脂肪"), solid: fatRim, lo: [-100, -60, -58], hi: [100, 62, 2], h: 2, layers: [{ kind: "perirenal" }] } as VolSpec]),
      { id: "back", name: o.round === "ice" ? n("the crushed ice", "碎冰") : n("the fat beyond", "深部脂肪"), solid: (x, y, z) => (z + 44 - 0.003 * (x * x + y * y) + (o.round === "ice" ? 7 : 3) * noise3(x / 11, y / 11, 4) + (o.round === "ice" ? 3 * Math.abs(noise3(x / 3.6, y / 3.6, z / 3.6)) : 0)) * 0.7, lo: [-104, -72, -66], hi: [104, 72, -2], h: 2.4, still: true, layers: [{ kind: o.round === "ice" ? "sc-slush" : "perirenal" }] },
      ...(o.volumes ?? []),
    ],
    tubes: [...(o.stumps ?? []).map(([q, f], i): TubeSpec => { const s = put(q[0], q[1]); return { id: `stump${i}`, name: n("a small vessel in the bed", "创面小血管残端"), kind: f === "vein" ? "bigVein" : "bigArtery", pts: [add(s, [-q[0] * 0.05, -q[1] * 0.05, 1.5]), s, add(s, [q[0] * 0.12, q[1] * 0.12, -4]), add(s, [q[0] * 0.2, q[1] * 0.2, -8])], r: 0.95, flow: f }; }), ...(o.tubes ?? [])],
    slits: [...(o.pelvis === false ? [] : [{ id: "pelvis", name: n("the opening in the collecting system", "集合系统缺损"), path: PEL, out: [0, 0, 1] as V3, depth: 5.5, max: 6.5, in: ["kidney"], open: true, thread: "vicryl" as const }]), ...(o.floor === false ? [] : [{ id: "floor", name: n("the bed, edge to edge", "肾创面两侧缘"), path: RUN, out: [0, 0, 1] as V3, depth: 3.5, max: 1.2, in: ["kidney"], open: true, thread: "vicryl" as const }]), { id: "groove", name: n("the edges of the kidney", "肾实质创缘"), path: seam.slice(1, 7), out: [0, 0, 1], depth: 4, max: 4, in: ["drawn"], open: true, thread: "vicryl" }, ...(o.slits ?? [])],
    regions: o.regions, margins: o.margins,
    props: [laid("runner", ["the barbed suture, drawn tight", "收紧的倒刺缝线"], "running", 9, seam, { out: [0, 0, 1], n: 9, gauge: 0.62 }), lock("lock0", seam[0], [0, 1, 0]), lock("lock1", seam[7], [0.3, 1, 0]), ...(o.props ?? [])],
    spots: { end0: seam[0], end1: seam[7], middle: put(0, 1), thread: add(seam[7], [6, 2, 6]), ...(o.spots ?? {}) },
    drape: { shape: "none", w: 0, h: 0, z: 0 }, lo: [-96, -64, -60], hi: [96, 62, 24], breathes: o.cold ? [0, 0, 0] : [-0.4, 0.3, 0.4], pulses: o.cold ? 0 : undefined,
  };
}
/** The thread is drawn up and the bed closes: the open bed gives way to its closed self. */
export const drawTight = (t: Theatre): void => { t.field.show("kidney", false); for (const q of t.field.tubes.keys()) if (q.startsWith("stump")) t.field.show(q, false); for (const id of ["pelvis", "floor"]) if (t.field.slits.some((s) => s.spec.id === id)) { const q = t.field.slit(id); q.stitches.length = 0; q.sealed = true; } t.field.show("drawn"); mop(t); };
addTissue("sc-slush", "gel", { a: [0.60, 0.68, 0.72], b: [0.80, 0.86, 0.88], c: [0.5, 0.6, 0.65], under: [0.6, 0.75, 0.85], thin: 0.8, pattern: 1, size: 3, relief: [0.10, 0.16, 0.10], rough: 0.16, wet: 1, kPa: 3, ooze: 0 });
addTissue("sc-pale", "kidney", { a: [0.33, 0.085, 0.058], b: [0.45, 0.17, 0.115], c: [0.34, 0.03, 0.03], under: [0.6, 0.12, 0.07], thin: 0.2, size: 6, vessels: 0.6, sheet: 18, relief: [0.05, 0.05, 0.02], rough: 0.36, wet: 0.95 });
addTissue("sc-aml", "fat", { oil: 0.6, a: [0.55, 0.33, 0.13], b: [0.68, 0.475, 0.235], c: [0.46, 0.05, 0.04], under: [0.85, 0.45, 0.2], pattern: 1, size: 4.5, vessels: 1, sheet: 13, relief: [0.10, 0.06, 0.02], rough: 0.26, wet: 1, kPa: 5, ooze: 2.5 });
addTissue("sc-intima", "vein", { a: [0.56, 0.31, 0.285], b: [0.68, 0.45, 0.415], c: [0.42, 0.10, 0.15], under: [0.8, 0.3, 0.3], thin: 0.5, pattern: 0, size: 5, vessels: 0.5, sheet: 9, relief: [0.03, 0.03, 0.01], rough: 0.2, wet: 1 });
addTissue("sc-thrombus", "fat", { oil: 0, a: [0.56, 0.36, 0.16], b: [0.70, 0.51, 0.28], c: [0.36, 0.05, 0.05], under: [0.8, 0.45, 0.2], pattern: 1, size: 1.7, vessels: 0.6, sheet: 6, relief: [0.12, 0.09, 0.03], rough: 0.24, wet: 1, kPa: 2, ooze: 0.5 });
/** A side clamp of the vascular surgeon: long fine jaws along x at the origin, shanks running off along +z and −y. */
addProp("sc-vclamp", (S) => { const jaw = (s: number): Shape => bar([[-S * 0.5, s * S * 0.022, 0], [S * 0.1, s * S * 0.03, S * 0.01], [S * 0.42, s * S * 0.04, S * 0.05], [S * 0.62, s * S * 0.05, S * 0.3], [S * 0.66, s * S * 0.09, S * 0.9], [S * 0.7, s * S * 0.2, S * 1.7]], S * 0.032, { seg: 12, rings: 50 }); return { parts: [p(join(jaw(1), jaw(-1), put(rod(S * 0.05, -S * 0.05, S * 0.05, 16), [S * 0.65, 0, S * 0.72])), "steel"), p(join(put(ringOf(S * 0.12, S * 0.03, 26), [S * 0.7, S * 0.29, S * 1.78]), put(ringOf(S * 0.12, S * 0.03, 26), [S * 0.7, -S * 0.29, S * 1.78])), "steel")] }; });
/** Light of a scope shining through tissue: a soft warm spot. */
addProp("sc-glow", (S) => ({ parts: [p(put(ball(S * 0.5, 20), [0, 0, -S * 0.28], [0, 0, 0], [1, 1, 0.4]), "sc-lit" as Mat)], glow: undefined }));
Object.assign(MATS, { "sc-lit": { c: [1.0, 0.62, 0.32], metal: 0, rough: 0.9, coat: 0, alpha: 0.26 } });
addTissue("sc-suprarenal", "fat", { oil: 0, a: [0.60, 0.33, 0.10], b: [0.70, 0.45, 0.17], c: [0.42, 0.06, 0.04], under: [0.85, 0.45, 0.15], pattern: 0, size: 4, vessels: 0.7, sheet: 14, relief: [0.10, 0.08, 0.03], rough: 0.3, wet: 1, ooze: 2 });
addTissue("sc-coldmass", "tumour", { a: [0.55, 0.36, 0.165], b: [0.66, 0.48, 0.265], c: [0.40, 0.10, 0.07], under: [0.75, 0.42, 0.18], pattern: 0, size: 6, vessels: 0.8, sheet: 15, relief: [0.1, 0.07, 0.03], rough: 0.32, wet: 1, kPa: 9, ooze: 0.001 });
addTissue("sc-coldvein", "vein", { a: [0.50, 0.38, 0.375], b: [0.61, 0.50, 0.485], c: [0.38, 0.16, 0.20], under: [0.7, 0.4, 0.4], thin: 0.5, vessels: 0.4, sheet: 18, relief: [0.03, 0.03, 0.01], rough: 0.26, wet: 1, ooze: 0.001 });
addTissue("sc-coldartery", "artery", { a: [0.60, 0.44, 0.36], b: [0.70, 0.55, 0.465], c: [0.5, 0.15, 0.12], under: [0.85, 0.45, 0.35], pattern: 0, size: 5, vessels: 0.4, sheet: 18, relief: [0.03, 0.02, 0.01], rough: 0.32, ooze: 0.001 });
/** A steel basin seen from above: `S` half its length, `ry` half its width; its rim at the origin. */
addProp("sc-basin", (S, a) => { const ry = num(a, "ry", S * 0.7), pr: [number, number][] = [[1.09, 0], [1.075, 2.2], [1.04, 2.6], [1.0, 0.5], [0.97, -10], [0.93, -30], [0.86, -40]]; return { parts: [p(sheet((u, v) => { const t = v * 2 * Math.PI, i = Math.min(pr.length - 1.001, u * (pr.length - 1)), j = Math.floor(i), f = i - j, r = pr[j][0] + (pr[j + 1][0] - pr[j][0]) * f, z = pr[j][1] + (pr[j + 1][1] - pr[j][1]) * f, c = Math.cos(t), s = Math.sin(t), q = (Math.abs(c) ** 2.6 + Math.abs(s) ** 2.6) ** (-1 / 2.6); return [c * q * r * S, s * q * r * ry, z]; }, 36, 90), "steel")] }; });
addTissue("sc-dusk", "kidney", { a: [0.20, 0.045, 0.055], b: [0.31, 0.090, 0.088], c: [0.12, 0.02, 0.03], under: [0.5, 0.08, 0.07], thin: 0.2, size: 9, vessels: 0.4, sheet: 24, relief: [0.03, 0.04, 0.02], rough: 0.34, wet: 1, ooze: 0.001 });
addTissue("sc-towel", "skin", { a: [0.030, 0.150, 0.165], b: [0.055, 0.215, 0.23], c: [0.02, 0.09, 0.1], under: [0.05, 0.2, 0.2], thin: 0, pattern: 0, size: 14, vessels: 0, relief: [0.10, 0.05, 0.05], rough: 0.85, wet: 0.15, ooze: 0 });

/* ---------------- the side of the neck, opened ---------------- */

addTissue("sc-carotid", "artery", { a: [0.55, 0.255, 0.185], b: [0.655, 0.375, 0.28], c: [0.50, 0.05, 0.045], under: [0.85, 0.24, 0.15], thin: 0.35, pattern: 0, size: 5, vessels: 0.95, sheet: 14, relief: [0.03, 0.03, 0.01], rough: 0.32 });
addTissue("sc-hardened", "artery", { a: [0.60, 0.395, 0.225], b: [0.70, 0.51, 0.32], c: [0.48, 0.06, 0.05], under: [0.85, 0.42, 0.2], thin: 0.3, pattern: 0, size: 3, vessels: 0.9, sheet: 10, relief: [0.06, 0.06, 0.02], rough: 0.32 });
addTissue("sc-jugular", "vein", { a: [0.15, 0.10, 0.165], b: [0.25, 0.17, 0.24], c: [0.30, 0.05, 0.08], under: [0.3, 0.12, 0.28], vessels: 0.4, sheet: 22, relief: [0.03, 0.03, 0.01], rough: 0.24 });
addTissue("sc-plaque", "fat", { oil: 0.2, a: [0.58, 0.39, 0.175], b: [0.71, 0.555, 0.32], c: [0.22, 0.03, 0.03], under: [0.8, 0.5, 0.25], pattern: 1, size: 2.2, vessels: 0.25, sheet: 4, relief: [0.14, 0.12, 0.05], rough: 0.36, wet: 0.95, kPa: 40, ooze: 0.001 });
addTissue("sc-media", "artery", { a: [0.62, 0.335, 0.27], b: [0.715, 0.455, 0.375], c: [0.5, 0.08, 0.07], under: [0.9, 0.35, 0.25], pattern: 2, size: 0.9, vessels: 0, relief: [0.02, 0.05, 0.03], rough: 0.24, wet: 1, ooze: 0.001 });
addTissue("sc-ptfe", "tendon", { a: [0.66, 0.655, 0.63], b: [0.74, 0.735, 0.71], c: [0.6, 0.3, 0.28], under: [0.8, 0.75, 0.7], thin: 0.2, pattern: 0, size: 2, vessels: 0, relief: [0.02, 0.05, 0.05], rough: 0.6, wet: 0.5, ooze: 0.001 });
addTissue("sc-sheath", "areolar", { a: [0.55, 0.36, 0.265], b: [0.67, 0.50, 0.38], c: [0.46, 0.05, 0.05], under: [0.85, 0.42, 0.3], thin: 0.7, pattern: 1, size: 3.2, vessels: 0.8, sheet: 13, relief: [0.08, 0.08, 0.03], rough: 0.3, wet: 1, kPa: 4, ooze: 0.5 });
/** A self-retaining retractor in a long wound: toothed arms along both edges, `w` long and `h` apart, joined past the end at −x. S: how thick it is. */
addProp("sc-selfheld", (S, a) => { const w = num(a, "w", 60) / 2, h = num(a, "h", 50) / 2, arm = (k: number): Shape => join(bar([[-w * 0.6, k * h, S * 1.4], [w * 0.6, k * h, S * 1.4]], S * 0.62, { seg: 14, flat: 0.55, up: [0, 0, 1] }), ...[-0.52, -0.26, 0, 0.26, 0.52].map((u) => bar([[u * w, k * (h + S * 0.1), S * 1.5], [u * w, k * (h - S * 0.35), -S * 0.6], [u * w, k * (h - S * 0.45), -S * 3.6], [u * w, k * (h - S * 0.3), -S * 4.8]], S * 0.42, { seg: 10, flat: 0.5, up: [1, 0, 0] })), bar([[-w * 0.6, k * h, S * 1.4], [-w * 1.0, k * h * 0.92, S * 2.4], [-w * 1.36, k * h * 0.52, S * 3], [-w * 1.62, -k * h * 0.16, S * 3.2 + k * S * 0.5], [-w * 2.2, -k * h * 0.5, S * 3.4]], S * 0.62, { seg: 14 })); return { parts: [p(join(arm(1), arm(-1), put(rod(S * 1.1, 0, S * 1.6, 20), [-w * 1.55, 0, S * 2.4])), "steel")] }; });
export interface Neck { w: number; h: number; size: number; see?: number; target?: V3; fat?: number; floor?: number }
/** A long wound in the neck held open: the wall round it, the retractor, and the deep floor with `muscle` down one side (−y) and what lies by the windpipe on the other. */
export function neckOpen(o: Neck): { frame: Pick<FieldSpec, "view" | "size" | "camera" | "drape" | "breathes" | "lo" | "hi" | "down">; wall: VolSpec; gear: PropSpec; floor: VolSpec; ground: Sdf } {
  const { w, h } = o, fat = o.fat ?? 7, z0 = o.floor ?? -40, deep = fat + 15, c = o.target ?? [0, 0, -20], see = o.see ?? h + 34, far = see / (2 * Math.tan((10 * Math.PI) / 180));
  const gap = (x: number, y: number): number => ((Math.abs(x / (w / 2)) ** 2.3 + Math.abs(y / (h / 2)) ** 2.3) ** (1 / 2.3) - 1) * Math.min(w, h) * 0.5, top = (x: number, y: number): number => 3 * Math.exp(-Math.max(0, gap(x, y)) / 9) - 2 - 0.0016 * y * y - 0.0004 * x * x;
  const wall = rough((x, y, z) => { const T = top(x, y); return Math.max(z - T, T - z - deep, -gap(x, y) + 0.12 * (T - z) - 0.9 * Math.exp(-(((T - z - fat * 0.6) / 3) ** 2))) * 0.85; }, 0.5, 6, 4);
  const lateral = rough(capsule([-w, -h * 0.62, z0 + 18], [w, -h * 0.7, z0 + 13], 11), 1, 15, 3), medial = rough(blend(6, capsule([-w, h * 0.66, z0 + 14], [w, h * 0.72, z0 + 12], 11), ellipsoid([w * 0.05, h * 0.62, z0 + 17], [w * 0.24, 9, 9])), 1, 13, 6), ground = blend(7, lateral, medial, (x, y, z) => (z - z0 - 7 * smooth(h * 0.2, h * 0.62, Math.abs(y)) + 1.3 * noise3(x / 13, y / 11, z / 13) + 0.4 * noise3(x / 4, y / 4, z / 4)) * 0.85), W = w / 2 + 34, H = h / 2 + 30;
  return {
    ground, frame: { view: "open", size: o.size, camera: { at: [c[0], c[1] - far * 0.2, c[2] + far], target: c, up: [0, 1, 0], fov: 20 }, down: [0, 0, -1], drape: { shape: "slot", w: w + 46, h: h + 42, z: -5 }, breathes: [0, 0, 0.25], lo: [-w / 2 - 10, -h / 2 - 10, z0 - 12], hi: [w / 2 + 10, h / 2 + 10, 10] },
    wall: { id: "wall", name: n("the edges of the neck wound", "颈部切口边缘"), solid: wall, lo: [-W, -H, -deep - 10], hi: [W, H, 5], h: Math.max(1.2, w / 95), moves: 0.3, still: true, layers: [{ kind: "skin", in: (x, y, z) => top(x, y) - z - 1.8 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - fat }, { kind: "muscle", in: (x, y, z) => top(x, y) - z - fat - 2.6 }, { kind: "sc-sheath", in: (x, y, z) => top(x, y) - z - fat - 5 }, { kind: "muscle" }] },
    floor: { id: "floor", name: n("the muscles beside and behind the vessels", "血管旁及深面肌群"), solid: ground, lo: [-w / 2 - 22, -h / 2 - 16, z0 - 9], hi: [w / 2 + 22, h / 2 + 16, z0 + 32], h: Math.max(1.3, w / 88), moves: 0.3, still: true, fibre: [1, 0.12, 0], layers: [{ kind: "sc-sheath", in: patchy(13, 0.02, 6) }, { kind: "sc-lardy", in: patchy(10, 0.02, 2) }, { kind: "muscle" }] },
    gear: { id: "self", name: n("the self-retaining retractor", "自动牵开器"), model: "sc-selfheld", at: [0, 0, 0.5], dir: [0, 0, 1], up: [0, 1, 0], size: 2.4, args: { w: w * 0.72, h: h * 0.93 }, shown: true },
  };
}
/** Skin over any rounded part, given by its height `top`: one cut along `path`. */
export function hide(o: { top: (x: number, y: number) => number; path: [number, number][]; name: [string, string]; w: number; h: number; size: number; at?: [number, number]; fat?: number; max?: number; depth?: number; props?: PropSpec[]; spots?: Record<string, V3>; thread?: "nylon" | "staples" }): FieldSpec {
  const fat = o.fat ?? 7, [cx, cy] = o.at ?? [0, 0], deep = fat + 12, solid = rough((x, y, z) => Math.max(z - o.top(x, y), o.top(x, y) - z - deep) * 0.8, 0.22, 7, 5), on = (x: number, y: number): V3 => [x, y, o.top(x, y)];
  return {
    view: "open", size: o.size, camera: { at: [cx, cy - o.size * 0.75, o.size * 2.9], target: [cx, cy, o.top(cx, cy) - 6], up: [0, 1, 0], fov: 20 }, down: [0, 0, -1],
    volumes: [{ id: "skin", name: n("the skin of the neck", "颈部皮肤"), solid, lo: [cx - o.w / 2, cy - o.h / 2, -deep - 34], hi: [cx + o.w / 2, cy + o.h / 2, 30], h: Math.max(1.3, o.w / 125), layers: [{ kind: "skin", in: (x, y, z) => o.top(x, y) - z - 1.8 }, { kind: "fat", in: (x, y, z) => o.top(x, y) - z - fat }, { kind: "muscle", in: (x, y, z) => o.top(x, y) - z - fat - 2.8 }, { kind: "sc-sheath" }] }],
    slits: [{ id: "wound", name: n(...o.name), path: o.path.map(([x, y]) => on(x, y)), out: [0, 0, 1], depth: o.depth ?? fat + 5, max: o.max ?? 34, in: ["skin"], spring: 0.15, thread: o.thread ?? "nylon" }],
    props: o.props, spots: { middle: on(...o.path[Math.floor(o.path.length / 2)]), ...(o.spots ?? {}) }, drape: { shape: "slot", w: o.w - 16, h: o.h - 16, z: -4 }, breathes: [0, 0, 0.3], lo: [cx - o.w / 2, cy - o.h / 2, -40], hi: [cx + o.w / 2, cy + o.h / 2, 36],
  };
}
/** Two vessel ends brought together at x = 0, hollow, with the front of the ring still open: wound "ring" (and "last" at its right end). `r` left and right. */
export function endToEnd(o: { r: [number, number]; kinds: [string, string]; seam?: number; inside?: PropSpec[]; props?: PropSpec[]; bend?: number; size?: number; ground?: string }): FieldSpec {
  const [a, b] = o.r, wall = 1.15, c = [[-46, -3, -7], [-20, -1, -2], [0, 0, 0], [20, 1, -2], [46, 4, -8]] as V3[], r = (u: number): number => a + (b - a) * smooth(0.42, 0.58, u) + 0.5 * Math.exp(-(((u - 0.5) / 0.03) ** 2)), out = rough(tube(c, r), 0.12, 3, 2), whole = cut(out, tube(c, (u) => r(u) - wall)), seamAt = (t: number, k = 0): V3 => { const q = r(0.5) + k; return [0.5 * Math.sin(t * 3), -Math.cos(t) * q, Math.sin(t) * q]; }, ring = [0.5, 0.95, 1.35, 1.75, 2.15].map((t) => seamAt(t)), last = [2.2, 2.45, 2.7].map((t) => seamAt(t));
  const bed: Sdf = (x, y, z) => (z + 15 - 0.004 * (x * x + y * y) + 1.6 * noise3(x / 8, y / 8, 3) + 0.5 * noise3(x / 3, y / 3, z / 3)) * 0.8, sheetIn = rough((x, y, z) => Math.max(Math.abs(z + 8.6 - 0.4 * noise3(x / 7, y / 7, 2)) - 0.35, Math.abs(x) - 21, Math.abs(y) - 13) * 0.9, 0.12, 4, 1);
  return {
    view: "open", size: o.size ?? 46, camera: { at: [0, -34, 136], target: [0, 0, -2], up: [0, 1, 0], fov: 20 }, down: [0, 0, -1], drape: { shape: "none", w: 0, h: 0, z: 0 }, breathes: [0, 0, 0.12],
    volumes: [
      { id: "ends", name: n("the two ends, edge to edge", "对合的血管两断端"), solid: whole, lo: [-44, -12, -18], hi: [44, 14, 9], h: 0.4, moves: 0.6, layers: [{ kind: "sc-media", in: (x, y, z) => -out(x, y, z) - wall * 0.62 > 0 ? -1 : 1 }, { kind: o.kinds[0], in: (x) => x }, { kind: o.kinds[1] }] },
      { id: "sheet", name: n("the blue sheet under the join", "吻合口下方衬垫"), solid: sheetIn, lo: [-23, -15, -11], hi: [23, 15, -6], h: 0.42, moves: 0.1, still: true, layers: [{ kind: "sc-bluesheet" }] },
      { id: "bed", name: n("the tissue behind", "深面组织"), solid: bed, lo: [-54, -38, -26], hi: [54, 38, 4], h: 0.95, still: true, moves: 0.1, layers: [{ kind: "sc-lardy", in: patchy(7, -0.05, 3) }, { kind: o.ground ?? "sc-sheath" }] },
    ],
    slits: [{ id: "ring", name: n("the join, end to end", "端端吻合口"), path: ring, out: ring.map((q) => norm([0, q[1], q[2]])), depth: 1.6, max: 2.2, in: ["ends"], open: true, thread: "prolene" }, { id: "last", name: n("the last few stitches", "最后数针"), path: last, out: last.map((q) => norm([0, q[1], q[2]])), depth: 1.6, max: 2.2, in: ["ends"], open: true, thread: "prolene" }],
    props: [...(o.inside ?? []), ...(o.props ?? [])], spots: { join: seamAt(1.3), left: [-10, 0, a - 1], right: [10, 0.5, b - 1], gap: seamAt(2.45) }, lo: [-46, -30, -22], hi: [46, 32, 24],
  };
}
addTissue("sc-bluesheet", "skin", { a: [0.045, 0.15, 0.30], b: [0.07, 0.21, 0.39], c: [0.03, 0.1, 0.2], under: [0.05, 0.15, 0.3], thin: 0.1, pattern: 0, size: 4, vessels: 0, relief: [0.01, 0.02, 0.01], rough: 0.4, wet: 0.6, ooze: 0 });
addTool("sc-doppler", "ultrasound", "Doppler probe", "多普勒血流探头", { model: "probe", r: 1.4 });
Object.assign(MATS, { "sc-bright": { c: [0.36, 0.012, 0.010], metal: 0, rough: 0.08, coat: 1 }, "sc-softblue": { c: [0.12, 0.30, 0.52], metal: 0, rough: 0.35, coat: 0.6 } });
/** A thin stream of blood from an open tube, falling along `along` as it grows with the phase. */
addProp("sc-spurt", (S, a, k) => { const c = new Curve(a.along as V3[], 12), g = clamp(k, 0.05, 1), q = Array.from({ length: 40 }, (_, i) => c.at((i / 39) * g)); return { parts: [p(bar(q, (u) => S * (0.8 + 0.35 * Math.sin(u * 17) * u + 0.5 * u), { seg: 10, rings: 70 }), "sc-bright" as Mat), ...(g > 0.95 ? [p(sheet((u, v) => { const t = v * 2 * Math.PI, r = u * S * 5 * (1 + 0.16 * Math.sin(t * 3 + 1) + 0.1 * Math.sin(t * 5)); return add(c.at(1), [Math.cos(t) * r * 1.3, Math.sin(t) * r, 0.5 * S * (1 - u * u)]); }, 8, 36), "sc-bright" as Mat)] : [])], live: 0.05 }; });
/** A shunt between two places in vessels: clear tube along `along`, a soft balloon near each end, and a side arm with its tap half way. S: its radius. `a`, `b` (0 or 1): which balloons are filled. */
addProp("sc-shunt", (S, a) => { const c = new Curve(a.along as V3[], 14), m = c.at(0.5), t = c.tangent(0.5), s = norm(cross(t, [0, 0, 1])), bal = (u: number, on: number): Shape => put(ball(S * (on ? 1.95 : 1.12), 18), c.at(u), [0, 0, Math.atan2(c.tangent(u)[1], c.tangent(u)[0])], [1.5, 1, 1]); return { parts: [p(bar(c, S, { seg: 18, rings: 120 }), "sc-tubing" as Mat), p(bar(c, S * 0.62, { seg: 12, rings: 120 }), (a.full ? "sc-bright" : "sc-softblue") as Mat), p(join(bal(0.1, num(a, "a", 1)), bal(0.9, num(a, "b", 1))), "sc-latex" as Mat), p(bar([m, add(m, add(mul(s, S * 4), [0, 0, S * 2])), add(m, add(mul(s, S * 9), [0, 0, S * 2.6]))], S * 0.62, { seg: 14 }), "sc-tubing" as Mat), p(join(put(rod(S * 1.1, -S * 1.2, S * 1.2, 16), add(m, add(mul(s, S * 9.6), [0, 0, S * 2.6]))), bar([add(m, add(mul(s, S * 9.6), [-S * 1.7, 0, S * 3.9])), add(m, add(mul(s, S * 9.6), [S * 1.7, 0, S * 3.9]))], S * 0.45, { seg: 10 })), "red")] }; });
Object.assign(MATS, { "sc-tubing": { c: [0.55, 0.60, 0.64], metal: 0, rough: 0.12, coat: 1, alpha: 0.38 } });
/** A limb sewn end to side on a vessel that runs along x, both clamped, the near half of the ring still open: wound "ring" and "last". `r`: host and limb. `lean`: which way the limb goes. */
export function endToSide(o: { r: [number, number]; kinds: [string, string]; lean?: V3; props?: PropSpec[]; size?: number; clamps?: number; ground?: string; behind?: VolSpec[] }): FieldSpec {
  const [R, r] = o.r, lean = o.lean ?? [0.3, 0.62, 0.72], host: V3[] = [[-52, -3, -9], [-22, -1, -4.5], [0, 0, -3], [22, 0, -4.5], [52, -3, -10]], l = norm(lean), limb: V3[] = [[0, 0.5, -3], mad([0, 0.8, -2.4], l, R + 2), mad([0, 2, -1], l, R + 14), add(mad([0, 4, 0], l, R + 28), [6, 6, -5]), add(mad([0, 6, 0], l, R + 44), [16, 16, -16])], a = rough(tube(host, R), 0.12, 4, 2), b = rough(tube(limb, (u) => r * (1 + 0.24 * smooth(0.22, 0.05, u))), 0.08, 3, 5), whole = blend(1.3, a, b);
  const seat = mad([0, 0.8, -2.4], l, R + 0.4), ringAt = (t: number): V3 => { let q: V3 = [seat[0] + Math.cos(t) * r * 1.42, seat[1] + Math.sin(t) * r * 1.3, R + 1.5]; if (whole(...q) < 0) for (let i = 0; i < 80 && whole(...q) < 0; i++) q = add(q, [Math.cos(t) * 0.1, Math.sin(t) * 0.1, 0]); for (let i = 0; i < 220 && whole(...q) > 0.03; i++) q = add(q, [0, 0, -0.08]); return q; }, dir = (t: number): V3 => norm([Math.cos(t) * 0.7, Math.sin(t) * 0.45, 0.85]), path = (t: number[]): V3[] => t.map(ringAt), A = [3.2, 3.6, 4.05, 4.5, 4.95, 5.3], B = [5.36, 5.6, 5.85, 6.08];
  const bed: Sdf = (x, y, z) => (z + 8 + R - 0.0035 * (x * x + y * y) + 1.6 * noise3(x / 9, y / 9, 3) + 0.5 * noise3(x / 3.4, y / 3.4, z / 3.4)) * 0.8, C = new Curve(host, 10), size = o.size ?? 54;
  return {
    view: "open", size, camera: { at: [0, -size * 1.15, size * 2.75], target: [0, 1, 0], up: [0, 1, 0], fov: 20 }, down: [0, 0, -1], drape: { shape: "none", w: 0, h: 0, z: 0 }, breathes: [0, 0, 0.12],
    volumes: [
      { id: "ends", name: n("the join", "吻合口"), solid: whole, lo: [-44, -12, -22], hi: [44, 40, 32], h: 0.62, moves: 0.5, layers: [{ kind: o.kinds[1], in: (x, y, z) => Math.max(b(x, y, z) - a(x, y, z) * 0.9 - 0.4, -dot(sub([x, y, z], seat), l) - r * 0.62) }, { kind: o.kinds[0] }] },
      { id: "bed", name: n("the tissue behind", "深面组织"), solid: cut(bed, grow(a, -0.3)), lo: [-62, -42, -R - 18], hi: [62, 46, 2], h: 1.1, still: true, moves: 0.1, layers: [{ kind: "sc-lardy", in: patchy(8, -0.05, 3) }, { kind: "muscle", in: patchy(12, -0.2, 7) }, { kind: o.ground ?? "sc-sheath" }] }, ...(o.behind ?? []),
    ],
    slits: [{ id: "ring", name: n("the join, end to side", "端侧吻合口"), path: path(A), out: A.map(dir), depth: 1.8, max: 1.7, in: ["ends"], open: true, thread: "prolene" }, { id: "last", name: n("the last few stitches", "最后数针"), path: path(B), out: B.map(dir), depth: 1.8, max: 1.7, in: ["ends"], open: true, thread: "prolene" }],
    props: [...[0.2, 0.8].map((u, i): PropSpec => ({ id: `side${i}`, name: n("a vessel clamp", "血管阻断钳"), model: "bulldog", at: add(C.at(u), [0, 1, R]), dir: [0, -0.1, 1], up: [i ? -0.15 : 0.15, 1, 0], size: (o.clamps ?? 5) * R, shown: true })), ...(o.props ?? [])],
    spots: { join: ringAt(4.6), gap: ringAt(5.9), host: [-12, 0, R - 4], limb: mad(seat, l, 12) }, lo: [-46, -34, -R - 14], hi: [46, 36, 34],
  };
}
/** A coil let out in a vessel on the X-ray screen: one tangled wire along `way`, that fills as its phase goes on. */
export const tangle = (at: V3, r: number, long: V3, turns: number, seed: number): V3[] => { const d = norm(long), e = norm(cross(d, [0.3, 0.2, 1])), w = cross(d, e), L = Math.hypot(...long); return Array.from({ length: turns * 9 }, (_, i) => { const u = i / (turns * 9 - 1), t = (i / 9) * 2 * Math.PI, q = r * (0.72 + 0.28 * noise3(i * 0.31, seed, 2)), s = (u - 0.5) * L + 1.4 * noise3(i * 0.4, 3, seed); return add(at, add(mul(d, s), add(mul(e, Math.cos(t) * q), mul(w, Math.sin(t) * q)))); }); };
