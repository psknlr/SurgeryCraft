/**
 * What the later spine cases and the neuromodulation cases share, on top of `spine.ts`: the upper thoracic vertebrae, a child's
 * first two vertebrae, the front of the neck, the trunk seen whole (prone or lying on one side), and the things put in:
 * leads, generators, pumps, ports, tunnellers, plates and pins. The axes are those of `spine.ts`: +y to the head, +z the way out.
 */
import type { FieldSpec, PropSpec, SlitSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { blend, both, box, cut, ellipsoid, grow, move, rough, turn, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { fbm3, seeded } from "../core/noise.ts";
import { cross, Curve, dot, mad, norm, type V3 } from "../core/vec.ts";
import type { Shape } from "../view/gl.ts";
import { ball, bar, block, build, join, lathe, plate, put, ringOf, rod, sheet } from "../view/shape.ts";
import { MATS, type Mat } from "../view/instruments.ts";
import { bed, pouch } from "./pocket.ts";
import { addProp } from "../view/props.ts";
import { atlas, column, NECK, neckBone, neckPitch, type Column, type Vert } from "./spine.ts";
import { n } from "../cases/book.ts";

addTissue("greywhite", "scar", { a: [0.36, 0.315, 0.285], b: [0.52, 0.475, 0.435], c: [0.30, 0.03, 0.035], under: [0.55, 0.42, 0.38], thin: 0.5, pattern: 0, size: 3.4, vessels: 0.55, sheet: 13, relief: [0.10, 0.08, 0.03], rough: 0.36, wet: 0.95, ooze: 0.8, kPa: 60 });
addTissue("angioma", "cancellous", { a: [0.27, 0.035, 0.035], b: [0.56, 0.31, 0.20], c: [0.12, 0.006, 0.014], size: 1.9, relief: [0.10, 0.20, 0.14], ooze: 5 });
addTissue("film", "areolar", { a: [0.44, 0.25, 0.20], b: [0.58, 0.41, 0.34], c: [0.40, 0.03, 0.035], vessels: 0.75, sheet: 9, size: 1, relief: [0.10, 0.16, 0.06], wet: 1 });

addTool("thinning-burr", "burr", "High-speed burr, thinning only", "高速磨钻（仅磨薄）", { r: 1.7, takes: ["bone"] });
addTool("stylet", "grasper", "Hand, on the stylet", "拔除针芯");

/* ---------------- the upper chest ---------------- */

/** Upper and middle thoracic vertebrae (mm), after the CT measurements in the notes of case 63; the seventh cervical one only as it shows above them. */
export const HIGH: Record<string, Partial<Vert>> = {
  C7: { w: 27, d: 16, h: 13.5, disc: 5, cw: 24, cd: 15, pw: 6.6, ph: 7.5, tp: [30, 3, 6], tr: 4.6, sp: [0, -9, 36], st: 2.6, sh: 4.4, lt: 5, top: 5, low: -9, kind: "t" },
  T1: { w: 27.5, d: 17, h: 15.5, disc: 4.4, cw: 21, cd: 15.5, pw: 8, ph: 9.6, tp: [33, 4, 11], tr: 5, sp: [0, -11, 37], st: 2.8, sh: 4.8, lt: 5.6, top: 6, low: -10.5, kind: "t", rib: true },
  T2: { w: 26.5, d: 18, h: 16.6, disc: 3.6, cw: 18.5, cd: 15.5, pw: 6.8, ph: 11, tp: [32, 5, 13], tr: 5, sp: [0, -16, 34], st: 2.5, sh: 4.6, lt: 5.8, top: 7, low: -12, kind: "t", rib: true },
  T3: { w: 26, d: 19.5, h: 17, disc: 3.4, cw: 17.5, cd: 16, pw: 5.4, ph: 11.6, tp: [31, 5, 14], tr: 5, sp: [0, -21, 33], st: 2.4, sh: 4.6, lt: 5.8, top: 7, low: -13, kind: "t", rib: true },
  T4: { w: 26, d: 21, h: 17.6, disc: 3.3, cw: 17, cd: 16, pw: 4.6, ph: 11.6, tp: [31, 5, 15], tr: 5, sp: [0, -25, 32], st: 2.4, sh: 4.6, lt: 5.9, top: 7, low: -13.6, kind: "t", rib: true },
  T5: { w: 26.5, d: 22.5, h: 18.2, disc: 3.3, cw: 17, cd: 16, pw: 4.8, ph: 11.8, tp: [31.5, 5, 15.5], tr: 5.1, sp: [0, -28, 31], st: 2.4, sh: 4.6, lt: 6, top: 7, low: -14, kind: "t", rib: true },
  T6: { w: 27.5, d: 24, h: 18.8, disc: 3.6, cw: 17.2, cd: 16, pw: 5.1, ph: 12, tp: [32, 5, 16], tr: 5.2, sp: [0, -29, 30.5], st: 2.4, sh: 4.7, lt: 6.1, top: 7, low: -14.6, kind: "t", rib: true },
  T7: { w: 29, d: 25.5, h: 19.4, disc: 4, cw: 17.4, cd: 16, pw: 5.5, ph: 12.2, tp: [32, 5, 16], tr: 5.3, sp: [0, -30, 30.5], st: 2.4, sh: 4.8, lt: 6.2, top: 7, low: -15, kind: "t", rib: true },
  T8: { w: 31, d: 27, h: 20.4, disc: 4.4, cw: 18, cd: 16.2, pw: 6, ph: 12.6, tp: [31.5, 5, 16], tr: 5.3, sp: [0, -29, 31], st: 2.5, sh: 4.9, lt: 6.3, top: 7, low: -15.4, kind: "t", rib: true },
};
/** `column` for a stretch that may begin above T9. */
export const thorax = (ids: string[], mid: string, o: { bend?: number; own?: Record<string, Partial<Vert>>; scale?: number } = {}): Column => column(ids, mid, { ...o, own: Object.fromEntries(ids.filter((i) => HIGH[i] || o.own?.[i]).map((i) => [i, { ...(HIGH[i] ?? {}), ...(o.own?.[i] ?? {}) }])) });

/** Something put in on one view is there, finished, on another. */
export const seen = (t: Theatre, ids: string[], phase = 1): void => { for (const i of ids) { t.field.show(i); const p = t.field.props.get(i)!; p.phase = p.goalPhase = phase; } };
export const gone = (t: Theatre, ...ids: string[]): void => { for (const i of ids) t.field.show(i, false); };
export type { Column, FieldSpec, PropSpec, Sdf, SlitSpec, V3, VolSpec };
void n;

/* ---------------- a child's first two vertebrae ---------------- */

/** Stretched differently along each axis; near the surface distances stay about right. */
export const scaled = (s: Sdf, k: V3): Sdf => { const m = Math.min(...k); return (x, y, z) => s(x / k[0], y / k[1], z / k[2]) * m; };
export interface Toddler { atlas: Sdf; axis: Sdf; c3: Sdf; c4: Sdf; os: Sdf; dura: Sdf; membrane: Sdf; at: Record<string, V3>; artery(side: -1 | 1): V3[] }
/** C1 to C4 of a child of three, C2 at the origin: the dens stands apart from its body, and C1 with it lies `slip` mm too far forward. */
export function toddler(slip: number): Toddler {
  const K: V3 = [0.72, 0.72, 0.72], K1: V3 = [0.72, 0.74, 0.8], c2 = NECK.C2, bz = (-c2.cd / 2 - c2.d / 2 + 1) * K[2], y1 = 14.4, gapY = 8.4;
  const whole = scaled(neckBone({ ...c2, sp: 13.5, drop: 4, fork: 5, mx: 18, lt: 5.2 }), K), split = box([0, gapY, bz], [7, 0.95, 7], 0.6), crown = both(ellipsoid([0, gapY + 9, bz], [6, 9, 6]), (_x, y) => gapY - y);
  const os = both(whole, crown), axis = cut(cut(whole, split), grow(crown, 0.2));
  const at = { C2: [0, 0, 0] as V3, C1: [0, y1, -slip] as V3, C3: [0, -neckPitch(c2) * K[1], 0.4] as V3, C4: [0, -(neckPitch(c2) + neckPitch(NECK.C3)) * K[1], 0.6] as V3 };
  const ring = scaled(atlas(), K1), c1 = move(ring, at.C1), osNow = move(os, [0, 0, -slip]);
  const c3 = move(scaled(neckBone(NECK.C3), K), at.C3), c4 = move(scaled(neckBone(NECK.C4), K), at.C4);
  // the sac bends round the back of C2 where C1 presses it
  const mid = (y: number): number => -slip * 0.75 * Math.exp(-(((y - 17) / 9) ** 2)) - 0.2;
  const dura = rough((x, y, z) => { const flat = 1 - 0.18 * Math.exp(-(((y - 9) / 5) ** 2)); return (Math.hypot(x / 7.6, (z - mid(y)) / (5.4 * flat)) - 1) * 4.9; }, 0.1, 5, 3);
  const membrane = rough((x, y, z) => { const u = Math.max(0, Math.min(1, (y - 5) / 9)), back = 6.8 - 0.1 * slip - u * slip * 0.62, a = Math.hypot(x / 10.4, z / back) - 1; return Math.max(Math.abs(a * 7) - 0.95, 1.2 - z - slip * u, 3.6 - y, y - 14.6) * 0.9; }, 0.3, 2.6, 5);
  return { atlas: c1, axis, c3, c4, os: osNow, dura, membrane, at,
    artery: (k) => ([[14.6, -36, -5.2], [14, -24.6, -5.6], [13.6, -12.6, -5.8], [12.6, -4, -6], [14.6, 1.4, -5.6], [18.8, 6.4, -5.4 - slip * 0.4], [20.2, y1, -5.6 - slip], [19.6, y1 + 5, -4 - slip], [15.6, y1 + 5.4, 2.6 - slip], [10.6, y1 + 5.8, 4.6 - slip], [6.6, y1 + 9, 1 - slip]] as V3[]).map((p): V3 => [k * p[0], p[1], p[2]]) };
}
/** Nothing to see: for goals that only need a hand's pressure. */
addProp("nothing", () => ({ parts: [] }));

/* ---------------- screws whose head turns to the rod, and bone in chips ---------------- */

/** A shape turned so that its own z and y lie along the two given (in the frame it is drawn in). */
export function facing(s: Shape, z0: V3, y0: V3): Shape {
  const z = norm(z0), x = norm(cross(y0, z)), y = cross(z, x), pos = new Float32Array(s.pos.length), nor = new Float32Array(s.pos.length);
  for (const [a, b] of [[s.pos, pos], [s.nor, nor]] as const) for (let i = 0; i < a.length; i += 3) for (let k = 0; k < 3; k++) b[i + k] = x[k] * a[i] + y[k] * a[i + 1] + z[k] * a[i + 2];
  return { pos, nor, idx: s.idx };
}
/** What a way in the world is in the frame of a prop with this `dir` and `up`. */
export const within = (w: V3, dir: V3, up: V3 = [0, 1, 0]): V3 => { const d = norm(dir), u = norm(mad(up, d, -dot(up, d))), x = cross(u, d); return [dot(w, x), dot(w, u), dot(w, d)]; };
/** A polyaxial pedicle screw: `head` and `rod`, the ways its tulip faces and lets the rod through, in its own frame (`within`). */
addProp("tulip-screw", (r, a) => {
  const L = (a.length as number) ?? 40, p = r * 0.95, turns = Math.round((L - 3) / p), w = r * ((a.wide as number) ?? 1.62), tall = w * 2.1;
  const thread = bar(Array.from({ length: turns * 12 + 1 }, (_, i): V3 => { const u = i / (turns * 12), t = i * 0.5236, q = r * (u > 0.9 ? 0.93 - (u - 0.9) * 4 : 0.93); return [Math.cos(t) * q, Math.sin(t) * q, -2 - u * (L - 3.4)]; }), r * 0.15, { seg: 5, rings: turns * 12 });
  const wall = (k: number): Shape => put(block(w * 0.44, w * 1.86, tall, w * 0.2), [k * w * 0.82, 0, w * 0.5 + tall / 2]);
  const cup = facing(join(lathe([[0, -w * 0.25], [w * 0.8, -w * 0.1], [w * 1.03, w * 0.28], [w * 1.03, w * 0.62], [0, w * 0.62]], 30), wall(1), wall(-1)), (a.head as V3) ?? [0, 0, 1], (a.rod as V3) ?? [0, 1, 0]);
  return { parts: [{ s: join(rod(r * 0.7, -L, 0, 14, r * 0.85), thread, ball(r * 1.05, 14)), m: "satin" }, { s: cup, m: (a.mat as "gold") ?? "gold" }], sink: L };
});
addTissue("chips", "cancellous", { a: [0.56, 0.36, 0.24], b: [0.68, 0.54, 0.39], c: [0.44, 0.12, 0.08], size: 0.8, relief: [0.03, 0.10, 0.10], wet: 0.7, ooze: 0.2 });
/** Morselised bone heaped in a space: lumps of about `size` mm, each turned its own way. */
export function chips(space: Sdf, size: number, seed = 1): Sdf {
  const made = new Map<string, Sdf | null>(), half = size * 0.72;
  const one = (i: number, j: number, k: number): Sdf | null => {
    const key = `${i},${j},${k}`, old = made.get(key);
    if (old !== undefined) return old;
    const g = seeded(((i + 500) * 73856093) ^ ((j + 500) * 19349663) ^ ((k + 500) * 83492791) ^ (seed * 7919)), c: V3 = [(i + 0.2 + 0.6 * g()) * size, (j + 0.2 + 0.6 * g()) * size, (k + 0.2 + 0.6 * g()) * size];
    const s = space(...c) > size * 0.12 ? null : turn(box(c, [half * (0.55 + 0.5 * g()), half * (0.45 + 0.45 * g()), half * (0.4 + 0.4 * g())], size * 0.2), c, [g() - 0.5, g() - 0.5, g() - 0.5], g() * 3);
    made.set(key, s);
    return s;
  };
  // asked for the same places again and again while it is packed in: remembered
  const known = new Map<number, number>();
  return (x, y, z) => { const key = (Math.round(x * 50) + 32768) * 4294967296 + (Math.round(y * 50) + 32768) * 65536 + (Math.round(z * 50) + 32768), had = known.get(key); if (had !== undefined) return had; const i = Math.floor(x / size), j = Math.floor(y / size), k = Math.floor(z / size); let d = size; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) { const s = one(i + a, j + b, k + c); if (s) d = Math.min(d, s(x, y, z)); } known.set(key, d); return d; };
}

/* ---------------- the front of the neck ---------------- */

addTissue("ivory", "sclerotic", { a: [0.50, 0.42, 0.30], b: [0.62, 0.56, 0.44], c: [0.45, 0.10, 0.07], size: 2.2, relief: [0.10, 0.10, 0.05], rough: 0.42, wet: 0.8, kPa: 1.6e7, ooze: 0.6 });
addTissue("endplate", "disc", { a: [0.46, 0.38, 0.31], b: [0.58, 0.52, 0.45], size: 1.2 });
addTissue("straps", "muscle", { a: [0.30, 0.055, 0.040], b: [0.50, 0.17, 0.12], relief: [0.05, 0.12, 0.04], size: 1.7, vessels: 0.5, sheet: 30 });
/** How far in front of the canal's middle the bodies' front faces lie: between the frame of `nape` (from behind) and this one (from in front, front of C5 at z = 0). */
export const FRONT = 21.3;
/** From in front: x runs to the patient's left, +z out through the throat. */
export const turned = (s: Sdf): Sdf => (x, y, z) => s(-x, y, -(z + FRONT));
export const behind = (p: V3): V3 => [-p[0], p[1], -(p[2] + FRONT)];
export const flip = (d: V3): V3 => [-d[0], d[1], -d[2]];

/** The front plate: two pairs of screw holes, windows between, curved to the bodies. `size` its width, `length` along y. */
addProp("neck-plate", (W, a) => {
  const L = (a.length as number) ?? 46, T = 2.1, hy = (a.hole as number) ?? L / 2 - 4.4, waist = (y: number): number => W / 2 - 1.5 * Math.cos((y / L) * 2 * Math.PI * 1.5) ** 2 * (Math.abs(y) < hy - 3 ? 1 : 0.1), curve = (x: number, y: number): number => -0.024 * x * x - 0.0016 * y * y;
  const holes: [number, number, number][] = [...[1, -1].flatMap((i) => [1, -1].map((k): [number, number, number] => [k * W * 0.27, i * hy, 2.5])), [0, 0, 3], [0, hy * 0.5, 2.5], [0, -hy * 0.5, 2.5]], N = 34, M = 90;
  const at = (i: number, j: number): [number, number] => { const y = ((j / M) - 0.5) * L, end = Math.sqrt(Math.max(0, 1 - Math.max(0, (Math.abs(y) - L / 2 + 3) / 3) ** 2)); return [((i / N) * 2 - 1) * (waist(y) - 3 * (1 - end)), y]; };
  const solid = (x: number, y: number): boolean => !holes.some(([hx, y0, r]) => Math.hypot(x - hx, y - y0) < r), pos: number[] = [], idx: number[] = [], id = (i: number, j: number, top: number): number => (j * (N + 1) + i) * 2 + top;
  for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const [x, y] = at(i, j), z = curve(x, y); pos.push(x, y, z, x, y, z + T); }
  const open = (i: number, j: number): boolean => { if (i < 0 || j < 0 || i >= N || j >= M) return false; const [x0, y0] = at(i, j), [x1, y1] = at(i + 1, j + 1); return solid((x0 + x1) / 2, (y0 + y1) / 2); };
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) if (open(i, j)) {
    const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]] as const, t = q.map(([p, s]) => id(p, s, 1)), b = q.map(([p, s]) => id(p, s, 0));
    idx.push(t[0], t[1], t[2], t[0], t[2], t[3], b[0], b[2], b[1], b[0], b[3], b[2]);
    [[i, j - 1], [i + 1, j], [i, j + 1], [i - 1, j]].forEach(([p, s], k) => { if (!open(p, s)) { const e = (k + 1) % 4; idx.push(b[k], b[e], t[e], b[k], t[e], t[k]); } });
  }
  const rims = holes.slice(0, 4).map(([x, y, r]) => put(ringOf(r + 0.25, 0.34, 26), [x, y, curve(x, y) + T]));
  return { parts: [{ s: build(pos, idx, 0.6), m: "titanium" }, { s: join(...rims), m: "satin" }], sink: 8 };
});
/** A pin for the distractor, and the distractor that slides over two of them. */
addProp("spine-pin", (r, a) => { const L = (a.length as number) ?? 14, out = (a.out as number) ?? 34; return { parts: [{ s: join(rod(r, -L, 0, 14, r), bar(Array.from({ length: 61 }, (_, i): V3 => [Math.cos(i * 0.7) * r, Math.sin(i * 0.7) * r, -L + 1 + (i / 60) * (L - 1)]), r * 0.18, { seg: 5, rings: 60 }), lathe([[0, 0], [r * 2.2, 0], [r * 2.2, 1.2], [r, 1.6], [r, out], [0, out]], 18)), m: "steel" }], sink: L }; });
addProp("pin-distractor", (gap, a) => {
  const z = (a.z as number) ?? 30, side1 = (a.side as number) ?? 24, tube1 = (y: number): Shape => put(lathe([[1.5, -20], [3, -20], [3, 3], [1.5, 3], [1.5, -20]], 20), [0, y, z]), arm = (y: number): Shape => bar([[0, y, z + 1], [side1 * 0.5, y, z + 3], [side1, y, z + 3]], 2.2, { seg: 12, flat: 0.8 });
  return { parts: [{ s: join(tube1(gap / 2), tube1(-gap / 2), arm(gap / 2), arm(-gap / 2), put(block(5, gap + 40, 4, 0.8), [side1 + 1, 6, z + 3])), m: "satin" }, { s: join(...Array.from({ length: 22 }, (_, i) => put(block(1.4, 0.9, 3, 0.2), [side1 + 4, -gap / 2 + i * 1.8, z + 3])), put(ball(4.2, 18), [side1 + 7, -gap / 2 - 2, z + 5], [0, 0, 0], [0.7, 1.6, 0.6])), m: "steel" }] };
});
/** Two smooth blades, one against the gullet and windpipe, one against the great vessels, held apart by a frame outside the wound. */
addProp("neck-retractor", (S, a) => {
  const g = (a.gap as number) / 2, L = (a.blade as number) ?? 24, d = (a.deep as number) ?? 38, o: Shape[] = [], end = S * 0.72;
  for (const k of [1, -1]) o.push(sheet((u, v) => { const y = (u - 0.5) * L, z = -v * d; return [k * (g - 1.8 * (2 * u - 1) ** 2 - 1.8 * Math.max(0, v - 0.86) * 7), y, z]; }, 20, 24), sheet((u, v) => { const y = (0.5 - u) * L, z = -v * d; return [k * (g + 1.2 - 1.8 * (2 * u - 1) ** 2 - 1.8 * Math.max(0, v - 0.86) * 7), y, z]; }, 20, 24), bar([[k * (g + 0.5), 0, -1], [k * (g + 1.5), 0, 4], [k * (g + 9), end * 0.25, 6], [k * (g + 9), end * 0.8, 6], [k * g * 0.8, end, 7]], 2.2, { seg: 14, flat: 0.8 }));
  o.push(put(rod(2.2, -g * 1.15, g * 1.15, 16), [0, end, 7], [0, Math.PI / 2, 0]), put(block(9, 8, 6, 1.2), [-g * 0.3, end, 7]));
  return { parts: [{ s: join(...o), m: "satin" }] };
});
/** A two-armed retractor with a sharp hook on each side of the wound, sprung open by its ratchet. */
addProp("gelpi", (gap) => { const g = gap / 2, arm = (k: number): Shape => bar([[k * (g + 2.6), 0, -4], [k * (g + 0.4), 0, -4.6], [k * (g - 0.6), 1, 0.5], [k * (g + 1), 6, 4], [k * (g + 3), 20, 6], [k * 2, 44, 7], [-k * 10, 74, 8], [-k * 12, 96, 9]], (u) => (u < 0.06 ? 0.5 : 1.5), { seg: 12, rings: 60 }); return { parts: [{ s: join(arm(1), arm(-1), put(rod(3, -2, 3, 18), [0, 45, 7.4]), put(ringOf(6, 1.4, 26), [-15, 101, 9]), put(ringOf(6, 1.4, 26), [15, 101, 9]), bar([[-11, 78, 9], [0, 82, 10], [13, 80, 9]], 1, { seg: 8 })), m: "satin" }] }; });

/* ---------------- the trunk seen whole, and what lies just under its skin ---------------- */

const tones = MATS as unknown as Record<string, { c: V3; metal: number; rough: number; coat: number }>;
tones.skin = { c: [0.55, 0.335, 0.235], metal: 0, rough: 0.55, coat: 0.05 };
tones.rim = { c: [0.62, 0.33, 0.09], metal: 0, rough: 0.4, coat: 0.6 };
tones.flesh = { c: [0.26, 0.022, 0.018], metal: 0, rough: 0.35, coat: 0.8 };
tones.silicone = { c: [0.60, 0.60, 0.56], metal: 0, rough: 0.32, coat: 0.6 };
tones.screen = { c: [0.05, 0.16, 0.12], metal: 0, rough: 0.15, coat: 1 };
const mat = (m: string): Mat => m as Mat;

export interface Trunk { /** Has a cleft that a sheet would bridge. */ cleft?: boolean; solid: Sdf; lo: V3; hi: V3; /** The skin at a place, given across the picture and along the body, and the way out of it. */ on(x: number, y: number): { p: V3; n: V3 } }
const bump = (x: number, c: number, w: number): number => Math.exp(-(((x - c) / w) ** 2));
/** Lying prone: the back from the shoulder blades to the buttocks. y = 0 is about L2. */
export function prone(): Trunk {
  const half = (y: number): number => 158 - 24 * bump(y, -25, 70) + 16 * bump(y, 170, 80) + 14 * bump(y, -150, 60), z0 = (x: number, y: number): number => {
    const a = half(y), q = Math.min(0.995, Math.abs(x) / a), ax = Math.abs(x);
    let z = 92 * (Math.sqrt(1 - q ** 2.3) - 1) - 13 * bump(y, -48, 62);
    z += 6.5 * bump(ax, 36, 19) * (0.35 + 0.65 * bump(y, 10, 110)) - 6.5 * bump(x, 0, 11) * bump(y, 20, 170);
    z += 8 * bump(ax, 88 - 0.10 * (y - 190), 30) * bump(y, 196, 52) - 3.5 * bump(ax, 56, 9) * bump(y, 190, 50);
    z += 34 * bump(ax, 72, 56) * bump(y, -172, 66) - 40 * Math.exp(-ax / 8) * (y < -118 ? Math.min(1, (-118 - y) / 34) : 0);
    z -= 3.2 * (bump(ax, 42, 9) * bump(y, -104, 10)) + 1.6 * bump(ax, 118, 40) * (0.5 + 0.5 * Math.cos((y + 0.28 * ax) * 0.27)) * (y > 40 ? Math.min(1, (y - 40) / 30) : 0);
    return z;
  };
  const solid = rough((x, y, z) => Math.max((z - z0(x, y)) * 0.8, -96 - z, Math.abs(y + 5) - 226, Math.abs(x) - half(y)), 0.5, 26, 4), on = (x: number, y: number): { p: V3; n: V3 } => { const e = 2; return { p: [x, y, z0(x, y)], n: norm([-(z0(x + e, y) - z0(x - e, y)) / (2 * e), -(z0(x, y + e) - z0(x, y - e)) / (2 * e), 1]) }; };
  return { cleft: true, solid, lo: [-180, -234, -99], hi: [180, 224, 40], on };
}
/** Lying on one side: the flank that is up, `front` which way the belly faces (−1 left of the axes, 1 right). `on(turn, y)`: `turn` in degrees round the body, 0 at the top, + towards the back. y = 0 is about the waist. */
export function flank(front: -1 | 1): Trunk {
  const a = (y: number): number => 112 - 8 * bump(y, 0, 60) + 8 * bump(y, 150, 80), b = (y: number): number => 146 - 22 * bump(y, 2, 62) + 12 * bump(y, 150, 90) + 8 * bump(y, -120, 60), C0 = -146;
  const out = (t: number, y: number): number => { const bk = Math.max(0, t), fr = Math.max(0, -t); return 1 + (-0.055 * bump(t, 88, 7) * bump(y, 10, 170) + 0.035 * bump(t, 70, 11) * bump(y, 0, 120) + 0.02 * bump(t, 20, 60) * bump(y, -92, 14) + 0.03 * bump(fr, 62, 40) * bump(y, -30, 90) + 0.05 * bump(bk, 60, 34) * bump(y, -175, 46) + (y > 26 + 0.3 * fr ? 0.0036 * Math.cos((y + 0.9 * t) * 0.27) * Math.min(1, (y - 26 - 0.3 * fr) / 26) : 0) + 0.018 * bump(y, 34 + 0.55 * fr, 9) * (t < 20 ? 1 : 0)); };
  const at = (t: number, y: number, k = 1): V3 => { const r = (t * Math.PI) / 180, q = out(t, y) * k; return [-front * a(y) * q * Math.sin(r), y, C0 + b(y) * q * Math.cos(r)]; };
  const solid = rough((x, y, z) => { const u = (-front * x) / a(y), w = (z - C0) / b(y), t = (Math.atan2(u, w) * 180) / Math.PI; return Math.max((Math.hypot(u, w) - out(t, y)) * 96, Math.abs(y + 6) - 214, C0 - 46 - z); }, 0.2, 30, 9);
  return { solid, lo: [-134, -222, C0 - 48], hi: [134, 210, 20], on: (t, y) => { const e = 1.5, p = at(t, y), u = mad(at(t + e, y), at(t - e, y), -1), v = mad(at(t, y + e), at(t, y - e), -1), m = norm(cross(u, v)); return { p, n: dot(m, [p[0], 0, p[2] - C0]) > 0 ? m : [-m[0], -m[1], -m[2]] }; } };
}
addTissue("linen", "gel", { a: [0.015, 0.118, 0.128], b: [0.018, 0.136, 0.146], c: [0.012, 0.10, 0.11], under: [0.02, 0.1, 0.11], pattern: 0, size: 1.1, relief: [0.05, 0.02, 0.08], rough: 0.88, wet: 0, thin: 0, ooze: 0 });
/** Sheets laid over the trunk and the table, with folds, and the opening they leave. */
function draped(T: Trunk, window: Sdf): VolSpec {
  const lo: V3 = [T.lo[0] - 230, T.lo[1] - 150, T.lo[2] - 12], hi: V3 = [T.hi[0] + 230, T.hi[1] + 150, T.hi[2] + 14], floor = T.lo[2] + 14;
  // (the sheet bridges narrow clefts, and its distance is evened out so that it stays as thick on steep sides)
  const raw = blend(46, (x, y, z) => (T.cleft ? Math.min(T.solid(x, y, z), T.solid(x - 18, y, z), T.solid(x + 18, y, z)) : T.solid(x, y, z)) - 5, (_x, _y, z) => z - floor);
  const over: Sdf = (x, y, z) => { const d = raw(x, y, z), e = 5; return Math.abs(d) > 34 ? d * 0.5 : d / Math.max(1, Math.hypot(raw(x + e, y, z) - d, raw(x, y + e, z) - d, raw(x, y, z + e) - d) / e); };
  const solid: Sdf = (x, y, z) => { const w = window(x, y, z), far = Math.min(1, Math.max(0, w) / 60), fold = far * (3.4 * Math.sin((x * 0.75 + y * 0.35) * 0.062 + 2.2 * fbm3(x / 90, y / 90, 1, 2)) + 5 * fbm3(x / 60, y / 44, 7, 2)); return Math.max(Math.abs(over(x, y, z) - fold - 2.6) - (T.cleft ? 9 : 6), -w); };
  return { id: "drapes", name: n("the drapes", "无菌单"), solid, lo, hi, h: 6.6, still: true, moves: 0, layers: [{ kind: "linen" }] };
}
/** A flat of green cloth to work on at the side table. */
export const bench = (size: number, props: PropSpec[], spots: FieldSpec["spots"], tilt = 0.62): FieldSpec => ({
  view: "open", size, camera: { at: [0, -size * 2.9 * tilt, size * 2.9], target: [0, 0, size * 0.09], up: [0, 1, 0], fov: 18 }, props, spots, down: [0, 0, -1],
  volumes: [{ id: "cloth", name: n("the sterile cloth", "无菌台布"), solid: rough((x, y, z) => Math.max(z - size * (0.012 * Math.sin((x + 0.4 * y) * 5.4 / size) + 0.02 * fbm3(x * 2.4 / size, y * 3.1 / size, 0, 2)) + size * 0.014, -size * 0.09 - z), 0.1, 3), lo: [-size * 1.05, -size * 0.95, -size * 0.1], hi: [size * 1.05, size * 1.15, size * 0.05], h: size / 62, still: true, layers: [{ kind: "linen" }] }],
  lo: [-size, -size, -size * 0.1], hi: [size, size, size * 0.6], drape: { shape: "none", w: 1, h: 1, z: 0 },
});
/** An opening in the drapes over a flank: between two turns round the body and two levels along it. */
export const pane = (front: -1 | 1, t0: number, t1: number, y0: number, y1: number): Sdf => rough((x, y, z) => { if (z < -160) return Math.max(8, -160 - z); const t = (Math.atan2((-front * x) / 112, (z + 146) / 146) * 180) / Math.PI, a = Math.max(t0 - t, t - t1) * 2.2, b = Math.max(y0 - y, y - y1), r = 24; return Math.min(Math.max(a, b) + r, 0) + Math.hypot(Math.max(0, a + r), Math.max(0, b + r)) - r; }, 2, 50, 3);
/** That trunk as a field. `lean` tips the camera sideways (degrees), `up` which way is up in the picture. */
export function whole(T: Trunk, o: { size: number; up: V3; at?: V3; lean?: number; props: PropSpec[]; spots: FieldSpec["spots"]; name: [string, string]; /** The opening left in the drapes (inside < 0). */ window?: Sdf }): FieldSpec {
  const t = o.at ?? [0, 0, -30], l = ((o.lean ?? 0) * Math.PI) / 180, D = o.size * 3.1;
  return {
    view: "open", size: o.size, camera: { at: [t[0] + D * Math.sin(l), t[1], t[2] + D * Math.cos(l)], target: t, up: o.up, fov: 18.4 }, down: [0, 0, -1],
    volumes: [{ id: "skin", name: n(...o.name), solid: T.solid, lo: T.lo, hi: T.hi, h: 3.5, moves: 0.2, layers: [{ kind: "skin", to: 6 }, { kind: "fat" }] }, ...(o.window ? [draped(T, o.window)] : [])],
    props: o.props, spots: o.spots, lo: [T.lo[0], T.lo[1], T.lo[2]], hi: [T.hi[0], T.hi[1], T.hi[2] + 20], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 1.2],
  };
}
/** A way over the skin through some places, `up` mm above it. */
export const over1 = (T: Trunk, pts: [number, number][], up = 0, steps = 10): V3[] => pts.slice(1).flatMap((b, i) => Array.from({ length: steps + (i === pts.length - 2 ? 1 : 0) }, (_, k): V3 => { const a = pts[i], u = k / steps, q = T.on(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u); return mad(q.p, q.n, up); }));

/** A rod pushed along under the skin: the ridge it raises, with its handle at one end and its point where it comes out. */
addProp("ridge", (r, a, phase) => {
  const c = new Curve(a.along as V3[], 8), k = Math.max(0.03, Math.min(1, phase)), p0 = c.at(0), t0 = c.tangent(0), back = (d: number, lift: number): V3 => mad(mad(p0, t0, -d), a.out as V3, lift), done = k > 0.985, end = c.at(1), te = c.tangent(1), o2 = (a.out2 as V3) ?? (a.out as V3);
  const pts = Array.from({ length: 40 }, (_, i) => c.at((k * i) / 39));
  return { parts: [
    { s: bar(pts, (u) => r * Math.min(1, Math.sqrt(Math.max(0.02, (1 - u) * 7)), Math.sqrt(0.2 + u * 9)), { seg: 18, rings: 90 }), m: mat("skin") },
    ...(a.bare ? [] : [{ s: join(bar([mad(p0, a.out as V3, 0.5), back(14, 5), back(44, 14)], r * 0.4, { seg: 14 }), bar([back(44, 14), back(70, 21), back(112, 30)], (u) => r * (0.95 + 0.25 * Math.sin(u * 9)), { seg: 18 })), m: "satin" as Mat }]),
    ...(done && !a.bare ? [{ s: bar([mad(end, o2, 0), mad(mad(end, te, 12), o2, 5), mad(mad(end, te, 26), o2, 8)], (u) => r * 0.4 * (u > 0.8 ? (1 - u) * 5 + 0.05 : 1), { seg: 14 }), m: "satin" as Mat }] : []),
  ], live: 0.012 };
});
/** A wound as it looks from across the room: open, or `shut` with stitches. Long axis y. */
addProp("wound-mark", (L, a) => {
  const w = (a.w as number) ?? L * 0.3, lens = (k: number, z: number): Shape => sheet((u, v) => { const t = u * 2 * Math.PI, q = v * k, y = Math.cos(t) * L * 0.5 * q, half = w * 0.5 * Math.max(0, 1 - (2 * Math.cos(t) * 0.5) ** 2) ** 0.7; return [Math.sin(t) * half * q * (Math.abs(Math.sin(t)) > 1e-6 ? 1 : 0), y, z + 0.5 * (1 - v)]; }, 44, 5);
  const many = Math.max(3, Math.round(L / 9)), stitches = Array.from({ length: many }, (_, i): Shape => { const y = ((i + 0.5) / many) * L - L / 2; return bar([[-5, y, 0.4], [0, y, 2.2], [5, y, 0.4]], 0.55, { seg: 6 }); });
  if (a.shut) return { parts: [{ s: bar([[0, -L / 2, 0.4], [0.5, 0, 0.6], [0, L / 2, 0.4]], 0.9, { seg: 8, flat: 0.5, up: [0, 0, 1] }), m: mat("flesh") }, { s: join(...stitches), m: "thread" }] };
  return { parts: [{ s: lens(1, 0.3), m: mat("rim") }, { s: lens(0.8, 0.9), m: mat("flesh") }] };
});
/** An adhesive dressing that follows nothing but its own gentle curve. */
addProp("dressing", (w, a) => { const h = (a.h as number) ?? w * 0.7, f = (k: number, up: number) => (u: number, v: number): V3 => { const x = (u - 0.5) * w * k, y = (v - 0.5) * h * k; return [x, y, up - ((a.bow as number) ?? 0.001) * (x * x + y * y)]; }; return { parts: [{ s: sheet(f(1, 0.8), 20, 16), m: "white" }, { s: sheet(f(0.62, 2), 20, 16), m: "glove" }] }; });
/** Round foam electrode with its press stud. */
addProp("electrode", (S) => ({ parts: [{ s: lathe([[0, 0], [S * 0.5, 0], [S * 0.5, 1.1], [0, 1.3]], 40), m: "white" }, { s: lathe([[0, 1.2], [S * 0.22, 1.2], [S * 0.2, 2.2], [0, 2.3]], 30), m: "poly" }, { s: lathe([[0, 2], [S * 0.1, 2], [S * 0.1, 3.4], [S * 0.13, 4], [S * 0.1, 5], [0, 5.2]], 24), m: "steel" }] }));

/* ---------------- needles, leads, catheters ---------------- */

/** A curved-tip epidural needle: winged hub, tip at the origin, shaft along +z. `sink` how far it goes in under a drill goal. */
addProp("tuohy", (r, a) => {
  const L = (a.length as number) ?? 90, seg = Math.round(L / 6), tip = bar([[0, r * 1.6, -r * 0.4], [0, r * 0.5, r * 1.6], [0, 0, r * 5], [0, 0, r * 8]], (u) => r * (0.5 + 0.5 * Math.min(1, u * 4)), { seg: 16 });
  return { parts: [{ s: join(tip, ...Array.from({ length: seg }, (_, i) => lathe([[0, r * 7 + ((L - r * 7) * i) / seg], [r, r * 7 + ((L - r * 7) * i) / seg], [r, r * 7 + ((L - r * 7) * (i + 1)) / seg], [0, r * 7 + ((L - r * 7) * (i + 1)) / seg]], 18))), m: "steel" }, { s: lathe([[0, L - 1], [r * 2.2, L - 1], [r * 3, L + 5], [r * 3, L + 15], [r * 3.6, L + 15.5], [r * 3.6, L + 17], [0, L + 17]], 26), m: "clear" }, { s: join(put(block(26, 1.4, 9, 0.6), [0, 0, L + 5]), ...(a.stylet === false ? [] : [rod(r * 2.4, L + 17, L + 22, 20)])), m: "blue" }], sink: (a.sink as number) ?? 40 };
});
/** The eight-contact lead of a spinal cord stimulator. Contacts 3 mm long, 4 mm apart, from the tip back. */
addProp("scs-lead", (r, a, phase) => {
  const c = new Curve(a.along as V3[], 12), L = c.length, k = Math.max(0.02, Math.min(1, phase)), m = (a.poles as number) ?? 8, pts = Array.from({ length: 60 }, (_, i) => c.at((k * i) / 59));
  const ring = Array.from({ length: m }, (_, i) => { const e = k - (1.6 + i * 7) / L, b = e - 3 / L; return b > 0.004 ? bar([c.at(b), c.at((b + e) / 2), c.at(e)], r * 1.14, { seg: 14, rings: 4 }) : null; }).filter((x): x is Shape => !!x);
  return { parts: [{ s: bar(pts, r, { seg: 12, rings: 120 }), m: mat((a.mat as string) ?? "silicone") }, ...(ring.length ? [{ s: join(...ring), m: "steel" as Mat }] : [])], live: 0.01 };
});
/** An intrathecal catheter with its dense tip. */
addProp("it-catheter", (r, a, phase) => {
  const c = new Curve(a.along as V3[], 12), k = Math.max(0.02, Math.min(1, phase)), pts = Array.from({ length: 60 }, (_, i) => c.at((k * i) / 59)), e = 3 / c.length;
  return { parts: [{ s: bar(pts, r, { seg: 12, rings: 130 }), m: mat((a.mat as string) ?? "silicone") }, ...(a.tip === false ? [] : [{ s: bar([c.at(Math.max(0, k - e)), c.at(Math.max(0, k - e / 2)), c.at(k)], r * 1.25, { seg: 12, rings: 4 }), m: "steel" as Mat }])], live: 0.01 };
});
/** Clear fluid at a needle's hub: a bead hanging, and drops on their way down (`fall`, the way down). */
addProp("drip", (S, a, phase) => { const d = (a.fall as V3) ?? [0, 0, -1], q = 0.4 + 0.6 * phase; return { parts: [{ s: join(put(ball(S * q, 18), [0, 0, 0], [0, 0, 0], [1, 1, 1]), ...[1.9, 4.4, 8.2].map((k, i) => put(ball(S * q * (0.62 - i * 0.1), 14), [d[0] * S * k, d[1] * S * k, d[2] * S * k]))), m: "glass" }], live: 0.05 }; });
/** A silicone sleeve over a lead or catheter, tied down to the fascia. Its bore runs along y. */
addProp("sleeve", (r, a) => { const L = (a.length as number) ?? 20, tube1 = put(lathe([[r * 0.8, -L / 2], [r * 1.5, -L / 2], [r * 2, -L * 0.36], [r * 1.7, -L * 0.2], [r * 2, 0], [r * 1.7, L * 0.2], [r * 2, L * 0.36], [r * 1.5, L / 2], [r * 0.8, L / 2]], 24), [0, 0, 0], [Math.PI / 2, 0, 0]); return { parts: [{ s: join(tube1, put(block(r * 9, L * 0.34, r * 1, r * 0.3), [0, 0, -r * 0.9])), m: mat("silicone") }, ...(a.tied === false ? [] : [{ s: join(...[-0.2, 0.2].flatMap((q) => [put(ringOf(r * 1.95, 0.32, 22), [0, q * L, 0], [Math.PI / 2, 0, 0]), bar([[0, q * L, r * 1.9], [2.2, q * L + 1.6, r * 2.8], [4.4, q * L + 1, r * 2.2]], 0.3, { seg: 6 }), bar([[0, q * L, r * 1.9], [-2, q * L + 1.8, r * 3], [-3.6, q * L + 3.2, r * 2.4]], 0.3, { seg: 6 })])), m: "thread" as Mat }])], sink: 10 }; });
/** One silk stitch, tied. */
addProp("knot", (S) => ({ parts: [{ s: join(put(ringOf(S, S * 0.13, 22), [0, 0, -S * 0.25], [Math.PI / 2, 0, 0]), put(ball(S * 0.26, 12), [0, 0, S * 0.75]), bar([[0, 0, S * 0.8], [S * 0.8, S * 0.6, S * 1.3], [S * 1.7, S * 0.7, S * 1]], S * 0.11, { seg: 6 }), bar([[0, 0, S * 0.8], [-S * 0.7, S * 0.8, S * 1.4], [-S * 1.3, S * 1.5, S * 1.1]], S * 0.11, { seg: 6 })), m: "black" }] }));

/* ---------------- pumps and ports ---------------- */

/** The implantable pump: a round can with its filling port in the middle, four suture eyes and the catheter spout. `size` across. */
addProp("it-pump", (S, a) => {
  const R = S / 2, H = (a.high as number) ?? S * 0.29, ink = Array.from({ length: 5 }, (_, i) => put(block([26, 20, 30, 17, 23][i] * S / 88, 1.3, 0.06, 0.02), [0, -S * 0.17 - i * S * 0.045, H + 0.02]));
  const eyes = [0.75, 2.4, 3.9, 5.5].map((t) => put(ringOf(S * 0.034, S * 0.013, 18), [Math.cos(t) * (R + S * 0.028), Math.sin(t) * (R + S * 0.028), H * 0.4]));
  return { parts: [
    { s: lathe([[0, 0], [R * 0.93, 0], [R * 0.985, H * 0.08], [R, H * 0.2], [R, H * 0.52], [R * 0.985, H * 0.7], [R * 0.93, H * 0.86], [R * 0.84, H * 0.96], [R * 0.7, H], [0, H]], 72, 0.5), m: "titanium" }, { s: join(...eyes, put(ringOf(R * 0.985, S * 0.006, 72), [0, 0, H * 0.6])), m: "satin" },
    { s: lathe([[S * 0.052, H], [S * 0.085, H], [S * 0.075, H + S * 0.016], [S * 0.052, H + S * 0.018]], 36), m: "satin" }, { s: rod(S * 0.052, H - 0.2, H + S * 0.011, 28), m: mat("silicone") }, { s: put(rod(S * 0.028, H - 0.2, H + S * 0.012, 20), [S * 0.31, S * 0.12, 0]), m: mat("silicone") }, { s: join(...ink, put(ringOf(S * 0.13, 0.16, 40), [0, 0, H + 0.05])), m: "dark" },
    { s: join(put(rod(S * 0.045, 0, S * 0.1, 20, S * 0.034), [R * 0.97, 0, H * 0.42], [0, Math.PI / 2, 0]), put(rod(S * 0.016, S * 0.1, S * 0.16, 14), [R * 0.97, 0, H * 0.42], [0, Math.PI / 2, 0])), m: "steel" },
    ...(a.tail ? [{ s: bar((a.tail as V3[]).map((p): V3 => p), S * 0.014, { seg: 12, rings: 120 }), m: mat("silicone") }, { s: put(lathe([[S * 0.016, 0], [S * 0.034, 0], [S * 0.034, S * 0.12], [S * 0.02, S * 0.2], [S * 0.016, S * 0.2]], 22), [R + S * 0.1, 0, H * 0.42], [0, Math.PI / 2, 0]), m: mat("silicone") }] : []),
  ], sink: 20 };
});
/** A port to be felt through the skin: base with three eyes, dome of silicone, spout. */
addProp("it-port", (S, a) => {
  const R = S / 2, H = S * 0.42, foot: [number, number][] = Array.from({ length: 48 }, (_, i) => { const t = (i / 48) * 2 * Math.PI, q = R * (1 + 0.14 * Math.cos(3 * (t - Math.PI / 2))); return [Math.cos(t) * q, Math.sin(t) * q]; }), eye = [Math.PI / 2, Math.PI * 7 / 6, Math.PI * 11 / 6].map((t): V3 => [Math.cos(t) * R * 0.95, Math.sin(t) * R * 0.95, S * 0.1]);
  return { parts: [{ s: join(plate(foot, S * 0.1, S * 0.03), lathe([[R * 0.8, S * 0.09], [R * 0.76, H * 0.62], [R * 0.66, H * 0.92], [R * 0.5, H], [R * 0.44, H]], 44)), m: "poly" }, { s: lathe([[R * 0.45, H * 0.96], [R * 0.3, H * 1.04], [0, H * 1.08]], 36, 1), m: mat("silicone") }, { s: join(...eye.map((p) => put(rod(S * 0.045, 0, 0.12, 16), [p[0], p[1], S * 0.1]))), m: "black" }, { s: join(put(rod(S * 0.075, 0, S * 0.2, 18, S * 0.06), [R * 0.74, 0, S * 0.18], [0, Math.PI / 2, 0]), ringOf(R * 0.47, S * 0.012, 36)), m: "steel" }, ...(a.tail ? [{ s: bar(a.tail as V3[], S * 0.036, { seg: 12, rings: 110 }), m: mat("silicone") }, { s: put(lathe([[S * 0.04, 0], [S * 0.085, 0], [S * 0.085, S * 0.22], [S * 0.045, S * 0.3], [S * 0.04, S * 0.3]], 22), [R * 0.74 + S * 0.16, 0, S * 0.18], [0, Math.PI / 2, 0]), m: "blue" as Mat }] : [])], sink: 12 };
});
/** The right-angled needle with its butterfly, taped lines away. Tip at the origin, wings above. */
addProp("huber", (r, a) => { const h = (a.high as number) ?? 16, wing = (k: number): Shape => put(sheet((u, v) => [k * (2 + 15 * u), (v - 0.5) * (11 - 5 * u * u), 0.9 + 2.2 * u * u], 14, 10), [0, 0, h]); return { parts: [{ s: join(rod(r, 0.5, h, 14), put(rod(r, 0, 6, 12), [0, 0, h], [Math.PI / 2, 0, 0])), m: "steel" }, { s: join(wing(1), wing(-1), put(block(5, 12, 3, 1), [0, 0, h + 1.6])), m: "blue" }, { s: bar((a.line as V3[]) ?? [[0, -6, h + 1], [2, -22, h - 2], [18, -44, h - 8], [52, -52, h - 14]], 1.25, { seg: 12, rings: 70 }), m: mat("silicone") }], sink: h * 0.9 }; });
/** A bedside pump in its case with a screen and keys, its line coming out below. */
addProp("line-pump", (S, a) => {
  const h = S * 1.5, d = S * 0.42, key = (x: number, y: number): Shape => put(block(S * 0.2, S * 0.12, 1.4, 0.5), [x * S, y * h, d]);
  return { parts: [{ s: put(block(S, h, d, S * 0.07), [0, 0, d / 2]), m: "poly" }, { s: put(block(S * 0.8, h * 0.3, 1, 0.4), [0, h * 0.26, d]), m: mat("screen") }, { s: join(...[0, 1, 2].map((i) => put(block(S * [0.5, 0.36, 0.44][i], S * 0.035, 0.2, 0.05), [-S * [0.1, 0.17, 0.13][i], h * (0.34 - 0.075 * i), d + 0.55]))), m: "green" }, { s: join(...[-0.27, 0, 0.27].flatMap((x) => [0.02, -0.1].map((y) => key(x, y)))), m: "blue" }, { s: key(0, -0.24), m: "green" }, { s: put(block(S * 0.86, h * 0.2, d * 0.9, S * 0.05), [0, -h * 0.55, d * 0.46]), m: "clear" }, ...(a.line ? [{ s: bar(a.line as V3[], 1.4, { seg: 12, rings: 90 }), m: mat("silicone") }] : [])] };
});
/** A barrel full of the drug, on a needle that stands in the filling port. Tip at the origin. */
addProp("filler", (r, a, phase) => { const L = r * 6, left = a.full ? 1 : 1 - 0.92 * Math.max(0, Math.min(1, phase)), z = 30; return { parts: [{ s: join(rod(0.45, 0, z, 12), lathe([[1.6, z], [3.6, z + 2], [3.6, z + 8], [1.6, z + 9]], 20)), m: "steel" }, { s: lathe([[1.8, z + 9], [r, z + 12], [r, z + 12 + L], [r * 1.35, z + 12 + L], [r * 1.35, z + 14 + L], [r * 0.95, z + 14 + L], [r * 0.95, z + 13]], 34), m: "clear" }, { s: rod(r * 0.93, z + 12.5, z + 12.8 + (L - 6) * left, 28), m: "glass" }, { s: join(rod(r * 0.94, z + 12.8 + (L - 6) * left, z + 17 + (L - 6) * left, 28), rod(r * 0.3, z + 17 + (L - 6) * left, z + 24 + L + (L - 10) * left, 14), rod(r * 1.1, z + 23 + L + (L - 10) * left, z + 25 + L + (L - 10) * left, 28)), m: "dark" }], live: 0.02, sink: (a.sink as number) ?? 0 }; });
/** The patient's word for where the stimulation is felt: a soft sheen over that skin, spreading with `phase`. */
addProp("tingle", (_s, a, phase) => { const g = a.grid as V3[], nu = a.nu as number, nv = g.length / nu, k = Math.max(0.02, Math.min(1, phase)); return { parts: phase < 0.03 ? [] : [{ s: sheet((u, v) => { const uu = 0.5 + (u - 0.5) * k, x = uu * (nu - 1), y = v * (nv - 1), i = Math.min(nu - 2, Math.floor(x)), j = Math.min(nv - 2, Math.floor(y)), p = (q: number, w: number): V3 => g[w * nu + q], m = (c: number): number => (p(i, j)[c] * (1 - x + i) + p(i + 1, j)[c] * (x - i)) * (1 - y + j) + (p(i, j + 1)[c] * (1 - x + i) + p(i + 1, j + 1)[c] * (x - i)) * (y - j); return [m(0), m(1), m(2)]; }, 40, 14), m: "clear" }], live: 0.02 }; });

/* ---------------- a stretch of skin close to, with its wound and its pocket ---------------- */

export interface Nook { size?: number; fat?: number; len?: number; dir?: "x" | "y"; max?: number; cut?: number; at?: [number, number]; pocket?: { c: V3; r: V3; name: [string, string] }; name: [string, string]; props?: PropSpec[]; spots?: Record<string, V3>; dome?: [number, number]; up?: V3; w?: number; h?: number; tilt?: number; wound?: [string, string]; thread?: SlitSpec["thread"]; open?: boolean; look?: [number, number]; /** How deep the block goes, and its voxel. */ deep?: number; vox?: number }
export function nook(o: Nook): FieldSpec {
  const w = o.w ?? 132, h = o.h ?? 108, b = bed({ fat: o.fat, len: o.len, dir: o.dir, max: o.max, cut: o.cut, at: o.at, dome: o.dome ?? [9, 7], w, h, vox: o.vox ?? 1.05, deep: o.deep, thread: o.thread }), size = o.size ?? 100, [tx, ty] = o.look ?? [0, 0], up = o.up ?? [0, 1, 0], T = o.tilt ?? 0.24, D = size * 3.2, r = o.pocket?.r;
  return {
    view: "open", size, camera: { at: [tx - up[0] * D * T, ty - up[1] * D * T, D], target: [tx, ty, -4], up, fov: 18 }, volumes: [{ ...b.volume, name: n(...o.name) }], slits: [{ ...b.slit, name: n(...(o.wound ?? ["the incision", "切口"])), open: o.open || undefined }],
    regions: o.pocket ? { pocket: { in: "skin", region: pouch(o.pocket.c, r!), lo: [o.pocket.c[0] - r![0], o.pocket.c[1] - r![1], o.pocket.c[2] - r![2]], hi: [o.pocket.c[0] + r![0], o.pocket.c[1] + r![1], o.pocket.c[2] + r![2] * 0.7], name: n(...o.pocket.name) } } : {},
    props: o.props ?? [], spots: { bleed: o.pocket ? [o.pocket.c[0], o.pocket.c[1], o.pocket.c[2]] : [o.at?.[0] ?? 0, o.at?.[1] ?? 0, -8], ...(o.spots ?? {}) },
    lo: [-w / 2, -h / 2, -58], hi: [w / 2, h / 2, 16], drape: { shape: "slot", w: w * 0.86, h: h * 0.84, z: 1.7 }, breathes: [0, 0, 0.6],
  };
}
/** How high the skin of such a stretch lies. */
export const nookTop = (x: number, y: number, dome: [number, number] = [9, 7], w = 132, h = 108): number => -dome[0] * ((2 * x) / w) ** 2 - dome[1] * ((2 * y) / h) ** 2 + 0.8 * Math.sin(x * 0.05 + 1) * Math.cos(y * 0.06);
addTool("lor", "probe", "Loss-of-resistance syringe", "阻力消失注射器", { model: "syringe" });
addTool("tunneller", "catheter", "Tunnelling rod", "皮下隧道器", { model: "driver" });
addTool("tie-needle", "probe", "Needle holder with silk", "持针器（丝线）", { model: "needle" });
addTool("programmer", "probe", "Programmer", "程控仪", { model: "ultrasound" });
addTool("torque-key", "probe", "Torque key", "扭力扳手", { model: "driver" });
addTool("drug", "inflator", "Filling syringe", "加药注射器", { model: "syringe" });
addTool("two-fingers", "dissector", "Two fingers, blunt", "双指钝性分离", { model: "peanut", r: 4.4, speed: 17, dry: 0.25 });
