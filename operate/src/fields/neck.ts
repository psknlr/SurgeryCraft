/**
 * Soft tissue, jaw and neck: tumours under and in the skin (foot, temple, groin, buttock), the inguinal canal and the scrotum, the deep pelvic cyst
 * from behind; the lower jaw with its plates, saw cuts and the fibula put in its place; the front of the neck in layers.
 * mm. +z towards the operator, +y to the head (or to the top of the foot), +x to the right of the picture.
 */
import type { FieldSpec, MarginSpec, PropSpec, SlitSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, box, capsule, cut, ellipsoid, grow, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue, type Kind } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, clamp, cross, Curve, dist, dot, lerp3, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import type { Layer } from "../core/volume.ts";
import type { Shape } from "../view/gl.ts";
import { MATS, type Mat, type Part } from "../view/instruments.ts";
import { addProp } from "../view/props.ts";
import { ball, bar, block, join, lathe, plate, put, ringOf, rod, sheet } from "../view/shape.ts";
import { n } from "../cases/book.ts";
import { meshOf } from "./mouth.ts";

/* ---------------- tissues, set for the theatre lamps ---------------- */
addTissue("nk-skin", "skin", { a: [0.47, 0.255, 0.170], b: [0.57, 0.345, 0.240], c: [0.46, 0.15, 0.105], size: 1.3, relief: [0.03, 0.05, 0.05] });
addTissue("nk-sole", "skin", { a: [0.52, 0.30, 0.205], b: [0.60, 0.385, 0.275], c: [0.46, 0.2, 0.14], size: 2.2, relief: [0.03, 0.07, 0.04], rough: 0.58, wet: 0.06 });
addTissue("nk-dome", "skin", { a: [0.50, 0.265, 0.185], b: [0.60, 0.37, 0.27], c: [0.50, 0.09, 0.08], under: [0.92, 0.42, 0.28], thin: 0.95, pattern: 4, size: 1.6, vessels: 0.55, sheet: 13, relief: [0.02, 0.03, 0.03], rough: 0.36, wet: 0.3 });
addTissue("nk-dermis", "dermis", { a: [0.50, 0.185, 0.165], b: [0.60, 0.335, 0.295], c: [0.5, 0.03, 0.03], pattern: 0, size: 2.4, vessels: 0.85, sheet: 9, relief: [0.05, 0.08, 0.06], rough: 0.4, wet: 0.95, ooze: 2.4 });
addTissue("nk-fat", "fat", { a: [0.395, 0.210, 0.060], b: [0.681, 0.509, 0.159], c: [0.42, 0.022, 0.018], size: 3.4, vessels: 0.75, sheet: 26, relief: [0.2, 0.09, 0.02], wet: 0.9 });
addTissue("nk-fascia", "fascia", { a: [0.45, 0.27, 0.225], b: [0.60, 0.44, 0.37], c: [0.42, 0.04, 0.04], under: [0.75, 0.25, 0.18], size: 1.1, vessels: 0.55, sheet: 24, relief: [0.03, 0.07, 0.03], rough: 0.36, wet: 1 });
addTissue("nk-film", "areolar", { a: [0.46, 0.235, 0.180], b: [0.60, 0.40, 0.315], c: [0.42, 0.03, 0.035], vessels: 0.8, sheet: 12, size: 1.2, relief: [0.10, 0.15, 0.06], wet: 1 });
addTissue("nk-fleshy", "tumour", { a: [0.34, 0.265, 0.225], b: [0.45, 0.375, 0.32], c: [0.42, 0.05, 0.05], under: [0.7, 0.4, 0.32], thin: 0.4, size: 5, vessels: 0.9, sheet: 13, relief: [0.09, 0.06, 0.02], rough: 0.3, wet: 1, ooze: 0.8 });

/* ---------------- things in the wound ---------------- */
Object.assign(MATS, {
  nkSteel: { c: [0.30, 0.305, 0.315], metal: 1, rough: 0.3, coat: 0.15, brush: 0.7 },
  nkLint: { c: [0.50, 0.485, 0.445], metal: 0, rough: 0.92, coat: 0 },
  nkGauze: { c: [0.50, 0.455, 0.335], metal: 0, rough: 0.95, coat: 0 },
  nkInk: { c: [0.055, 0.02, 0.17], metal: 0, rough: 0.6, coat: 0.1 },
  nkCloth: { c: [0.012, 0.090, 0.100], metal: 0, rough: 0.95, coat: 0 },
  nkTape: { c: [0.56, 0.545, 0.50], metal: 0, rough: 0.8, coat: 0.05 },
  nkTi: { c: [0.235, 0.24, 0.255], metal: 1, rough: 0.4, coat: 0.05, brush: 0.4 },
});
export const P = (s: Shape, m: string, o: Partial<Part> = {}): Part => ({ s, m: m as Mat, ...o });
const num = (a: Record<string, unknown>, k: string, d: number): number => (typeof a[k] === "number" ? (a[k] as number) : d);
/** A pen line on the skin, `along` it. */
addProp("nk-ink", (r, a, k) => { const c = new Curve(a.along as V3[], 10), N = Math.max(3, Math.round(c.length / (r * 9))), on = clamp(k, 0.02, 1), dash = a.solid ? 1 : 0.62; return { parts: [P(join(...Array.from({ length: Math.ceil(N * on) }, (_, i): Shape => bar([c.at(i / N), c.at((i + dash * 0.5) / N), c.at(Math.min(1, (i + dash) / N))], r, { seg: 6, rings: 8, flat: 0.4, up: (a.out as V3) ?? [0, 0, 1] }))), "nkInk")], live: 0.04 }; });
/* ---------------- sheets that follow a surface ---------------- */
export type Top = (x: number, y: number) => number;
/** What lies between `a` and `b` mm under a surface given as a height. */
export const under = (top: Top, a: number, b: number, edge?: Sdf): Sdf => (x, y, z) => { const d = top(x, y) - z, q = Math.max(a - d, d - b) * 0.86; return edge ? Math.max(q, edge(x, y, z)) : q; };
/** A layer down to `d` mm under it. */
export const down = (top: Top, d: number): Sdf => (x, y, z) => top(x, y) - z - d;
/** A round window in plan. */
export const oval = (cx: number, cy: number, rx: number, ry: number, p = 2): Sdf => (x, y) => ((Math.abs((x - cx) / rx) ** p + Math.abs((y - cy) / ry) ** p) ** (1 / p) - 1) * Math.min(rx, ry);
export const ringPath = (cx: number, cy: number, rx: number, ry: number, top: Top, a0 = 0, a1 = 360, m = 24): V3[] => Array.from({ length: m + 1 }, (_, i): V3 => { const t = ((a0 + ((a1 - a0) * i) / m) * Math.PI) / 180, x = cx + rx * Math.cos(t), y = cy + ry * Math.sin(t); return [x, y, top(x, y)]; });
/** The height of a shape's near face, found by looking down on it from `z1`. */
export const faceOf = (s: Sdf, z1 = 60, z0 = -60): Top => { const known = new Map<number, number>(); return (x, y) => { const k = Math.round(x * 20) * 100003 + Math.round(y * 20), had = known.get(k); if (had !== undefined) return had; let z = z1; for (let i = 0; i < 90 && z > z0; i++) { const d = s(x, y, z); if (d < 0.02) break; z -= Math.max(0.05, d * 0.8); } known.set(k, z); return z; }; };
/** Clean drapes: call it when a view with `cloth` or `cuff` opens (things fully in are drawn a little bloodied). */
export const clean = (t: Theatre): void => { for (const [id, p] of t.field.props) if (/^(cloth|cuff)/.test(id)) p.phase = p.goalPhase = 0.89; };
/** Cut a wound that is open already into another volume it goes through (one shown in place of the first). */
export const recut = (t: Theatre, slit: string, vol: string): void => { const f = t.field, w = f.slit(slit), h = f.vols.get(vol)!.vol.h; for (let i = 0; i < 60; i++) { const g = f.wedge(w, i / 60, (i + 1) / 60, w.spec.depth, h); f.take(vol, g.shape, g.lo, g.hi, { at: g.at, dry: 0.05 }); } };
/** Swap a flap turned back for the skin it now is part of. */
export const settle = (t: Theatre, margin: string, off: string[], on: string[]): void => { const p = t.field.margins.get(margin)?.piece; if (p) (p.out = true), (p.fade = 0); for (const i of off) t.field.show(i, false); for (const i of on) t.field.show(i); };
/** Looking straight at a place, `see` mm of it from top to bottom. */
export const look = (size: number, see: number, at: V3 = [0, 0, 0], tilt = 0.18, side = 0): Pick<FieldSpec, "view" | "size" | "camera"> => { const far = see / (2 * Math.tan((9 * Math.PI) / 180)); return { view: "open", size, camera: { at: [at[0] + far * side, at[1] - far * tilt, at[2] + far], target: at, up: [0, 1, 0], fov: 18 } }; };
/** Shapes given as functions, drawn as things: `keep` stores one under a name, the model "nk-own" shows it. */
const own = new Map<string, () => Part[]>(), made = new Map<string, Part[]>();
export const keep = (name: string, make: () => Part[]): string => { own.set(name, make); made.delete(name); return name; };
addProp("nk-own", (_S, a) => { const k = a.of as string; if (!made.has(k)) made.set(k, own.get(k)!()); return { parts: made.get(k)! }; });
export const ownProp = (id: string, name: [string, string], make: () => Part[], o: Partial<PropSpec> = {}): PropSpec => ({ id, name: n(...name), model: "nk-own", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], args: { of: keep(id + "@" + (o.args?.key ?? ""), make) }, ...o, ...(o.args ? { args: { ...o.args, of: id + "@" + (o.args.key ?? "") } } : {}) });
/** The drapes on the table: a cloth with folds at level `z0`; `over` lifts it. */
export const cloth = (z0: number, w: number, h: number, o: { at?: [number, number]; seed?: number; id?: string; over?: Top; folds?: number } = {}): PropSpec => {
  const s = o.seed ?? 1, [cx, cy] = o.at ?? [0, 0], z = (x: number, y: number): number => { const f = z0 + (o.folds ?? 1) * (6 * fbm3(x / 62 + s, y / 40, 1, 2) + 3.6 * Math.sin((x * 0.75 + y * 0.35) * 0.075 + 2.4 * fbm3(x / 80, y / 80, s, 2))); return o.over ? Math.max(f, o.over(x, y)) : f; };
  return ownProp(o.id ?? "cloth", ["the drapes", "无菌单"], () => [P(sheet((u, v): V3 => { const x = cx + (u - 0.5) * w, y = cy + (v - 0.5) * h; return [x, y, z(x, y)]; }, 130, 100), "nkCloth")], { shown: true });
};
/** A drape wrapped round a limb: what lies on one side of `edge` (inside < 0). */
export const cuff = (limb: Sdf, edge: Sdf, lo: V3, hi: V3, vox = 2, id = "cuff"): PropSpec => ownProp(id, ["the drapes", "无菌单"], () => [P(meshOf((x, y, z) => { const d = limb(x, y, z), f = 1.5 * fbm3(x / 16, y / 12, z / 12, 2) + 1.4 * Math.sin(x * 0.16 + 2 * fbm3(x / 30, y / 22, z / 22, 2)); return Math.max(d - 4.6 - f, edge(x, y, z) + 2 * fbm3(y / 14, z / 14, 2, 2)); }, lo, hi, vox), "nkCloth")], { shown: true });
/** A pad of gauze under a transparent film, following the skin it lies on. */
export const dressing = (id: string, name: [string, string], top: Top, c: [number, number], w: number, h: number, o: { turn?: number; lift?: number } = {}): PropSpec => {
  const a = o.turn ?? 0, z = top(...c), f = (k: number, up: number, wob: number) => (u: number, v: number): V3 => { const X = (u - 0.5) * w * k, Y = (v - 0.5) * h * k, x = X * Math.cos(a) - Y * Math.sin(a), y = X * Math.sin(a) + Y * Math.cos(a), e = Math.min(1, 14 * (0.5 - Math.max(Math.abs(u - 0.5), Math.abs(v - 0.5)))); return [x, y, Math.max(top(c[0] + x, c[1] + y), z - 60) - z + 0.9 + up * Math.sqrt(Math.max(0, e)) + wob * noise3(x * 0.08, y * 0.1, 3) + wob * 0.3 * noise3(x * 0.4, y * 0.4, 1)]; };
  return ownProp(id, name, () => [P(sheet(f(1, 2.4 + (o.lift ?? 0), 0.4), 70, 50), "nkTape"), P(sheet(f(0.64, 5.6 + (o.lift ?? 0), 0.7), 70, 50), "nkLint")], { at: [c[0], c[1], z] });
};
void [cross, dist, dot, lerp3, mad, mul, norm, smooth, sub, add, union, sphere, capsule, box, both, cut, ellipsoid, grow, tube, block, ball, lathe, plate, put, ringOf, rod, addTool];
export type { FieldSpec, Goal, Kind, Layer, MarginSpec, PropSpec, Sdf, SlitSpec, Theatre, TubeSpec, V3, VolSpec };

/* ---------------- the outer side of the right foot ---------------- */
/** Seen from its outer side: toes to the right, sole below. The lateral border is near z = 0. */
export const footSide = (): Sdf => {
  const leg = blend(10, capsule([-74, 24, -34], [-84, 130, -36], 31, 34), sphere([-78, 38, -9], 12.5)), heel = blend(12, ellipsoid([-98, -14, -34], [36, 31, 31]), capsule([-100, 10, -36], [-100, 70, -40], 14, 9));
  const col = blend(12, capsule([-78, -14, -30], [-6, -15, -25], 29, 23), capsule([-6, -15, -25], [52, -22, -26], 23, 15.5), ellipsoid([-20, -20, -10], [13, 11, 9])), back = capsule([-46, 16, -40], [62, -12, -44], 30, 17);
  const toe = blend(5, capsule([54, -24, -24], [84, -28, -25], 10.5, 8), sphere([91, -30, -25], 8.4)), toe4 = blend(5, capsule([58, -18, -42], [96, -25, -43], 10, 8), sphere([104, -28, -43], 8.8)), toe3 = blend(5, capsule([60, -13, -58], [106, -23, -59], 10, 8.4), sphere([114, -26, -59], 9));
  const nail = ellipsoid([97, -23.4, -23], [4.4, 1.6, 4.6]);
  const all = blend(14, col, back, heel, leg), toes = union(toe, toe4, toe3), sole: Sdf = (_x, y, z) => -46 - y + 0.1 * z;
  return rough((x, y, z) => { const a = all(x, y, z), b = toes(x, y, z), k = Math.max(7 - Math.abs(a - b), 0) / 7, d = Math.min(a, b) - k * k * 7 * 0.25, q = sole(x, y, z), h = Math.max(9 - Math.abs(d - q), 0) / 9; return Math.min(Math.max(d, q) + h * h * 2.2, nail(x, y, z)); }, 0.35, 12, 3);
};

/* ---------------- skin tumours and grafts ---------------- */
addTool("nk-pen", "probe", "Skin marker", "皮肤标记笔", { model: "probe" });
addTool("nk-dye", "syringe", "Tissue dye on a fine stick", "组织染料（细棒）", { model: "probe" });
addTool("nk-swabstick", "probe", "Culture swab", "培养拭子", { model: "probe" });
addTool("nk-hand", "probe", "Gloved hand", "手", { model: "hand" });
addTool("nk-push", "catheter", "Hand, on the dermatome", "手持取皮刀", { model: "hand" });
addTool("nk-crank", "catheter", "Hand, on the crank", "摇柄", { model: "hand" });
addTool("nk-calliper", "probe", "Rule", "测量尺", { model: "probe" });
addTissue("nk-stf", "fascia", { a: [0.46, 0.265, 0.205], b: [0.60, 0.42, 0.335], c: [0.46, 0.03, 0.03], under: [0.8, 0.24, 0.16], thin: 0.55, pattern: 2, size: 1.3, vessels: 0.9, sheet: 22, relief: [0.04, 0.07, 0.03], rough: 0.34, wet: 1, kPa: 200, ooze: 0.6 });
addTissue("nk-artery", "artery", { a: [0.46, 0.125, 0.092], b: [0.57, 0.24, 0.175], c: [0.5, 0.05, 0.04], under: [0.8, 0.16, 0.10], thin: 0.4, pattern: 0, size: 4, vessels: 0.7, sheet: 16, relief: [0.03, 0.02, 0.01] });
addTissue("nk-vein", "vein", { a: [0.135, 0.070, 0.090], b: [0.215, 0.125, 0.145], c: [0.32, 0.04, 0.06], under: [0.3, 0.1, 0.22], vessels: 0.45, sheet: 18, relief: [0.04, 0.03, 0.01] });
addTissue("nk-muscle", "muscle", { a: [0.225, 0.036, 0.026], b: [0.365, 0.088, 0.058], under: [0.65, 0.09, 0.05], size: 1.7, vessels: 0.35, sheet: 34, relief: [0.05, 0.12, 0.04], wet: 0.85 });
addTissue("nk-ulcer", "granulation", { a: [0.30, 0.040, 0.034], b: [0.52, 0.235, 0.125], c: [0.25, 0.008, 0.01], pattern: 1, size: 3.2, vessels: 0.5, sheet: 9, relief: [0.14, 0.14, 0.06], rough: 0.3, wet: 1, ooze: 3 });
addTissue("nk-poro", "carcinoma", { a: [0.42, 0.105, 0.080], b: [0.60, 0.235, 0.175], c: [0.30, 0.012, 0.014], under: [0.85, 0.2, 0.13], thin: 0.4, size: 3, vessels: 1, sheet: 9, relief: [0.20, 0.16, 0.06], rough: 0.32, wet: 0.95, ooze: 3 });
addTissue("nk-flush", "skin", { a: [0.52, 0.215, 0.155], b: [0.61, 0.30, 0.22], c: [0.5, 0.1, 0.08], size: 1.2, relief: [0.04, 0.06, 0.05], wet: 0.2 });
addTissue("nk-graft", "skin", { a: [0.50, 0.285, 0.205], b: [0.59, 0.375, 0.275], c: [0.45, 0.17, 0.13], size: 1.2, relief: [0.03, 0.05, 0.05], wet: 0.35 });
/** Pen strokes over some places, and the line they leave (`ink`, a prop). */
export const pen = (spots: string[], ink: string, en: string, zh: string): Goal => ({ do: "look", spots, tool: "nk-pen", s: 0.3, then: (t) => t.field.show(ink), say: n(en, zh) });
export const inkLine = (id: string, along: V3[], r = 0.5, solid = false): PropSpec => ({ id, name: n("the drawn line", "标记线"), model: "nk-ink", at: [0, 0, 0], size: r, args: { along, solid } });
/** A bolster of gauze tied down over a graft by the long ends of its stitches, w × h. */
export const bolster = (id: string, top: Top, c: [number, number], w: number, h: number, o: { ties?: number; up?: number } = {}): PropSpec => {
  const z = top(...c), up = o.up ?? 8, m = o.ties ?? 8, wall = (u: number, v: number): V3 => { const a = u * 2 * Math.PI, r = v, k = 1 + 0.05 * noise3(Math.cos(a) * 2, Math.sin(a) * 2, 4), x = (Math.cos(a) * w * 0.5 * r) * k, y = (Math.sin(a) * h * 0.5 * r) * k, dome = Math.sqrt(Math.max(0, 1 - r ** 3.2)); return [x, y, top(c[0] + x, c[1] + y) - z + 0.4 + up * dome + (1.5 * Math.abs(noise3(x * 0.13 + 3, y * 0.30, 2)) + 1.0 * Math.abs(noise3(x * 0.34, y * 0.16, 5)) + 0.35 * noise3(x * 0.9, y * 0.9, 1)) * dome - 1]; };
  const cord = (a: number): Shape => { const q = (r: number, l: number): V3 => { const p = wall(a / (2 * Math.PI), Math.min(0.995, r)), s = r > 1 ? r : 1; const x = p[0] * s, y = p[1] * s; return [x, y, (r > 1 ? top(c[0] + x, c[1] + y) - z : p[2]) + l]; }; return bar([q(1.12, 0.4), q(1.0, 1.2), q(0.85, 0.7), q(0.5, 0.6), q(0.12, 1.4), [0.6 * Math.cos(a * 3), 0.6 * Math.sin(a * 3), up + 2.4]], 0.34, { seg: 6, rings: 40 }); };
  return ownProp(id, ["the tie-over dressing", "打包加压敷料"], () => [P(sheet(wall, 150, 60), "nkGauze"), P(join(...Array.from({ length: m }, (_, i) => cord(((i + 0.5) / m) * 2 * Math.PI)), put(ball(1.3, 12), [0, 0, up + 2.4]), bar([[0, 0, up + 2.4], [3, 2, up + 4.6], [5, 6, up + 3.6]], 0.34, { seg: 6 }), bar([[0, 0, up + 2.4], [-3, 2, up + 4.2], [-6, -3, up + 3.2]], 0.34, { seg: 6 })), "black")], { at: [c[0], c[1], z] });
};
/** A piece of skin carried on forceps, shaped by `edge` (inside < 0) round [0, 0], bent like the bed at `c`. */
export const skinPiece = (id: string, name: [string, string], top: Top, c: [number, number], edge: Sdf, r: number, o: { thick?: number; mat?: string } = {}): PropSpec => { const z = top(...c); return ownProp(id, name, () => [P(sheet((u, v): V3 => { const a = u * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a); let q = r; for (let i = 0; i < 12; i++) q -= edge(ca * q, sa * q, 0) * 0.9; const x = ca * q * v, y = sa * q * v; return [x, y, top(c[0] + x, c[1] + y) - z + (o.thick ?? 1.4) + 0.35 * noise3(x * 0.15, y * 0.15, 2) - (v > 0.97 ? 1 : 0)]; }, 70, 26), o.mat ?? "nkSkin")], { at: [c[0], c[1], z] }); };
Object.assign(MATS, { nkSkin: { c: [0.55, 0.335, 0.235], metal: 0, rough: 0.5, coat: 0.12 }, nkHair: { c: [0.060, 0.040, 0.030], metal: 0, rough: 0.45, coat: 0.25 } });

/** The outer half of one side of the head, seen from that side: the crown up, the face to the left, the ear at the right. */
export const temple: Top = (() => {
  const g = (x: number, y: number, cx: number, cy: number, rx: number, ry: number): number => Math.exp(-(((x - cx) / rx) ** 2) - ((y - cy) / ry) ** 2);
  return (x, y) => {
    let z = 26 * Math.sqrt(Math.max(0, 1 - ((x - 12) / 118) ** 2 - ((y - 14) / 118) ** 2)) * 1.5 - 39;
    z -= 0.006 * Math.max(0, -x - 34) ** 2; // the face turns away
    z -= 2.6 * g(x, y, -4, 6, 30, 26); // the temple's hollow
    const rim = -40 + 0.012 * (y + 18) ** 2; z += 4.2 * Math.exp(-(((x - rim) / 6.5) ** 2)) * Math.exp(-(((y + 14) / 26) ** 2)); // outer rim of the orbit
    z += 3.6 * Math.exp(-(((y + 41 - 0.05 * x) / 7) ** 2)) * smooth(-52, -38, x) * smooth(66, 34, x); // the zygomatic arch
    z += 3.4 * g(x, y, -58, 9, 17, 8) - 5 * g(x, y, -58, -13, 13, 9) + 6.5 * g(x, y, -66, -21, 14, 11); // brow, hollow over the lid, the eye under it
    return z;
  };
})();
/** The closed eye's lashes and the outer half of the brow, as short hairs. */
export const lashes = (top: Top): PropSpec => ownProp("lashes", ["the lashes and brow", "睫毛与眉"], () => { const h: Shape[] = [];
  for (let i = 0; i < 46; i++) { const u = (i + 0.8 * noise3(i, 5, 5)) / 45, x = -78 + 33 * u, y = -27.4 - 4.2 * Math.sin(Math.PI * Math.min(1, 0.3 + u * 0.8)) + 5.4 * u ** 3, L = 4.2 + 1.8 * noise3(i * 1.7, 1, 2), z = top(x, y), w = 1.4 * noise3(i * 2.3, 4, 1); h.push(bar([[x, y, z - 0.2], [x + w * 0.4 + 1.0 * u, y - L * 0.5, z + 0.9], [x + w + 2.0 * u, y - L * 0.95, z + 2.6]], (q) => 0.12 * (1 - 0.7 * q), { seg: 5, rings: 8 })); }
  for (let i = 0; i < 300; i++) { const u = (i * 0.618034) % 1, w = noise3(i * 1.3, 2, 5) * 1.6, x = -84 + 46 * u, y0 = 5 + 9 * Math.sin(Math.PI * (0.18 + 0.62 * u)) - 7.5 * Math.max(0, u - 0.66) * 1.5, y = y0 + w * 4.2 * (1 - 0.55 * u), z = top(x, y), a = 0.45 - 1.0 * u + 0.35 * noise3(i, 7, 1), L = 5.2 + 2.4 * noise3(i * 1.9, 3, 3); h.push(bar([[x, y, z - 0.3], [x + Math.cos(a) * L * 0.5, y + Math.sin(a) * L * 0.5, top(x + L * 0.5, y) + 0.75], [x + Math.cos(a) * L, y + Math.sin(a) * L, top(x + Math.cos(a) * L, y + Math.sin(a) * L) + 0.3]], (q) => 0.105 * (1 - 0.7 * q), { seg: 4, rings: 5 })); }
  return [P(join(...h), "nkHair")]; }, { shown: true });

/** Strokes of the pen drawn as one thing. */
export const strokes = (id: string, lines: V3[][], r = 0.4): PropSpec => ownProp(id, ["the drawn lines", "标记线"], () => [P(join(...lines.map((l) => bar(l, r, { seg: 6, rings: 30, flat: 0.4, up: [0, 0, 1] }))), "nkInk")]);
/** A dish of green cloth to work on at the side: spread it into a field. */
export const tableTop = (size: number, tilt = 0.3, at: V3 = [0, 0, 0]): Pick<FieldSpec, "view" | "size" | "camera" | "lo" | "hi" | "drape" | "breathes"> => ({ ...look(size, size * 0.95, at, tilt), lo: [-size * 0.6, -size * 0.5, -6], hi: [size * 0.6, size * 0.5, 24], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0] });
/**
 * Skin taken as a lens w × l (long axis at `turn` radians) and its bed closed straight across. Goals: cut "lens", free and take margin "piece",
 * then `t.field.show("skin", false); show("shutting")` and stitch "close".
 */
export function donor(o: { top: Top; w: number; l: number; turn?: number; size: number; see: number; extra?: PropSpec[]; name: [string, string]; fat?: number; drape: [number, number] }): FieldSpec {
  const a = o.turn ?? 0, ca = Math.cos(a), sa = Math.sin(a), fat = o.fat ?? 9, R = (o.l * o.l / 4 + (o.w * o.w) / 4) / o.w, off = R - o.w / 2; // two arcs of radius R
  const lens: Sdf = (x, y) => { const u = x * ca + y * sa, v = -x * sa + y * ca; return Math.max(Math.hypot(u, v - off), Math.hypot(u, v + off)) - R; };
  const half = Math.asin(o.l / 2 / R), arc = (k: 1 | -1, m: number): V3[] => Array.from({ length: m + 1 }, (_, i): V3 => { const t = -half + (2 * half * i) / m, u = R * Math.sin(t) * k, v = k * (R * Math.cos(t) - off), x = u * ca - v * sa, y = u * sa + v * ca; return [x, y, o.top(x, y)]; }), path = [...arc(1, 14).reverse(), ...arc(-1, 14).slice(1).reverse()];
  const W = o.drape[0] / 2 + 12, H = o.drape[1] / 2 + 10, zs = [-W, 0, W].flatMap((x) => [-H, 0, H].map((y) => o.top(x, y))), z0 = Math.min(...zs) - fat - 9, z1 = Math.max(...zs, o.top(0, 0)) + 6;
  const layers: Layer[] = [{ kind: "nk-skin", in: down(o.top, 1.5) }, { kind: "nk-dermis", in: down(o.top, 2.6) }, { kind: "nk-fat", in: down(o.top, fat) }, { kind: "nk-fascia", in: down(o.top, fat + 1.6) }, { kind: "nk-muscle" }], solid = rough(under(o.top, 0, fat + 6), 0.2, 8, 2), L = o.l / 2 + 2;
  return {
    ...look(o.size, o.see, [0, 0, o.top(0, 0)], 0.1),
    volumes: [{ id: "skin", name: n(...o.name), solid, lo: [-W, -H, z0], hi: [W, H, z1], h: 1.35, layers }, { id: "shutting", name: n(...o.name), hidden: true, solid: both(solid, () => -99), lo: [-W, -H, z0], hi: [W, H, z1], h: 1.35, layers }],
    slits: [
      { id: "lens", name: n("round the graft", "皮片轮廓线"), path, out: [0, 0, 1], depth: 3.6, max: 3, in: ["skin"], spring: 0.5, thread: "nylon" },
      { id: "close", name: n("the donor site, edge to edge", "供区切口"), path: [-1, -0.5, 0, 0.5, 1].map((k): V3 => { const x = k * L * ca, y = k * L * sa; return [x, y, o.top(x, y)]; }), out: [0, 0, 1], depth: 4, max: o.w * 0.72, in: ["shutting"], open: true, thread: "nylon" },
    ],
    margins: [{ id: "piece", in: "skin", region: (x, y, z) => Math.max(lens(x, y, z), o.top(x, y) - z - 3.9), lo: [-L, -L, z0], hi: [L, L, z1], width: 1, name: n("the graft", "皮片"), along: Array.from({ length: 15 }, (_, i) => Array.from({ length: 9 }, (_, j): V3 | null => { const u = ((i - 7) / 7) * (o.l / 2 - 3), v = ((j - 4) / 4) * (o.w / 2 - 2), x = u * ca - v * sa, y = u * sa + v * ca; return lens(x, y, 0) < -1.5 ? [x, y, o.top(x, y) - 3.9] : null; }).filter((q): q is V3 => !!q)).flat() }],
    props: o.extra ?? [], spots: { mid: [0, 0, o.top(0, 0)], bed: [0, 0, o.top(0, 0) - 4], a: path[4], b: path[10], c: path[18], d: path[24] }, lo: [-W + 6, -H + 6, z0], hi: [W - 6, H - 6, z1 + 6],
    drape: { shape: "slot", w: o.drape[0], h: o.drape[1], z: o.top(0, 0) - 6 }, breathes: [0, 0, 0.3],
  };
}
/** A figure 1 to 4 written with the pen, `S` mm high, at a place on the skin. */
export const numeral = (k: number, at: V3, S: number): V3[][] => (({ 1: [[[-0.2, 0.3], [0.1, 0.5], [0.1, -0.5]]], 2: [[[-0.3, 0.3], [0, 0.5], [0.3, 0.25], [-0.3, -0.5], [0.35, -0.5]]], 3: [[[-0.3, 0.45], [0.2, 0.45], [0.05, 0.05], [0.3, -0.2], [0, -0.5], [-0.3, -0.35]]], 4: [[[0.15, 0.5], [-0.35, -0.15], [0.35, -0.15]], [[0.15, 0.15], [0.15, -0.5]]] }) as Record<number, [number, number][][]>)[k].map((l) => l.map(([x, y]): V3 => [at[0] + x * S, at[1] + y * S, at[2] + 0.35]));

/* ---------------- the groin: canal and cord, scrotum ---------------- */
addTool("nk-finger", "dissector", "Finger, blunt", "手指钝性分离", { model: "peanut", r: 3.4, speed: 16, dry: 0.25 });
addTool("nk-soft-clamp", "vessel-clamp", "Soft bowel clamp", "无损伤软钳", {});
addTool("nk-mark-stitch", "probe", "Marking stitch", "定位缝线", { model: "needle" });
addTissue("nk-scrotal", "skin", { a: [0.335, 0.150, 0.100], b: [0.455, 0.225, 0.150], c: [0.17, 0.060, 0.045], under: [0.7, 0.2, 0.12], thin: 0.4, pattern: 5, size: 11, vessels: 0.15, sheet: 40, relief: [0.10, 0.10, 0.05], rough: 0.5, wet: 0.2, ooze: 1.4 });
addTissue("nk-dartos", "muscle", { a: [0.44, 0.115, 0.080], b: [0.56, 0.235, 0.165], c: [0.42, 0.02, 0.03], size: 2.2, vessels: 0.8, sheet: 22, relief: [0.05, 0.10, 0.04], wet: 0.95, ooze: 2 });
addTissue("nk-eo", "tendon", { a: [0.40, 0.285, 0.215], b: [0.53, 0.415, 0.325], c: [0.42, 0.05, 0.05], under: [0.8, 0.32, 0.2], thin: 0.4, size: 1.5, vessels: 0.2, sheet: 40, relief: [0.02, 0.09, 0.05], rough: 0.3, kPa: 400 });
addTissue("nk-lipo", "fat", { oil: 0.95, a: [0.372, 0.197, 0.056], b: [0.645, 0.482, 0.150], c: [0.40, 0.025, 0.025], size: 7, vessels: 1, sheet: 24, relief: [0.20, 0.09, 0.02], rough: 0.36, wet: 1, kPa: 6, ooze: 2 });
addTissue("nk-solid", "carcinoma", { a: [0.46, 0.245, 0.170], b: [0.58, 0.385, 0.285], c: [0.42, 0.03, 0.03], size: 6, vessels: 1, sheet: 18, relief: [0.13, 0.08, 0.03], rough: 0.36, wet: 1, ooze: 2.5 });
addTissue("nk-testis", "ovary", { a: [0.40, 0.290, 0.265], b: [0.50, 0.385, 0.350], c: [0.40, 0.06, 0.08], under: [0.7, 0.35, 0.3], size: 8, vessels: 0.95, sheet: 28, relief: [0.03, 0.02, 0.01], rough: 0.26, wet: 1, ooze: 1.5 });
addTissue("nk-cremaster", "muscle", { a: [0.42, 0.145, 0.100], b: [0.56, 0.285, 0.200], c: [0.36, 0.03, 0.05], size: 1.8, vessels: 0.9, sheet: 18, relief: [0.06, 0.10, 0.04], wet: 1, ooze: 1.2, kPa: 6 });
addTissue("nk-vas", "nerve", { a: [0.50, 0.375, 0.285], b: [0.60, 0.48, 0.38], c: [0.48, 0.06, 0.05], under: [0.8, 0.4, 0.28], thin: 0.35, size: 0.7, vessels: 0.7, sheet: 9 });
addTissue("nk-nerve", "nerve", { a: [0.53, 0.42, 0.275], b: [0.635, 0.535, 0.385], c: [0.5, 0.06, 0.05], under: [0.85, 0.55, 0.32], thin: 0.35, size: 0.6, vessels: 0.5, sheet: 9 });
addTissue("nk-dense", "scar", { a: [0.47, 0.28, 0.215], b: [0.60, 0.42, 0.335], c: [0.42, 0.05, 0.05], size: 1.8, vessels: 0.6, sheet: 18, relief: [0.08, 0.13, 0.06], rough: 0.4, wet: 0.9, kPa: 60, hard: "soft", ooze: 1.2 });
const AX: V3 = norm([110, -78, 0]), PV: V3 = [-AX[1], AX[0], 0];
/** Along the canal (from the internal ring down to the tubercle) and across it (up and in). Right side as it lies; mirrored for the left. */
export const canalAt = (u: number, v: number): [number, number] => [AX[0] * u + PV[0] * v, AX[1] * u + PV[1] * v];
export const canalUV = (x: number, y: number): [number, number] => [AX[0] * x + AX[1] * y, PV[0] * x + PV[1] * y];
/** The skin of the right groin: belly above the crease, thigh below, the fullness over the cord at the lower end. */
export const groinTop: Top = (x, y) => { const [u, v] = canalUV(x, y); return -0.0011 * x * x - 0.0006 * y * y - 4.6 * Math.exp(-(((v + 27 + 0.06 * u) / 8) ** 2)) + 2.6 * smooth(-20, 24, v) + 3.4 * Math.exp(-(((u - 52) / 24) ** 2) - ((v + 4) / 22) ** 2) + 4 * Math.exp(-(((u + 78) / 20) ** 2) - ((v - 4) / 18) ** 2); };
/**
 * The inguinal canal through a cut in the groin. `side` 1: the patient's right (left of the picture). `redo`: old scar, mesh and a swollen cord.
 * Wounds "wound" (skin) and "roof" (external oblique); regions "scar" (redo), "loose" (cord freed all round), "bare" (its coverings opened at the
 * internal ring); tubes "vessels", "vas" (0 at the ring, 1 at the tubercle), "nerve"; volumes "cord", "eo".
 */
export function canal(o: { side: 1 | -1; redo?: boolean; more?: PropSpec[]; vols?: VolSpec[]; margins?: MarginSpec[] }): FieldSpec {
  const k = o.side, redo = !!o.redo, R = redo ? 12.5 : 8, m3 = (p: V3): V3 => [k * p[0], p[1], p[2]], mir = (s: Sdf): Sdf => (k > 0 ? s : (x, y, z) => s(-x, y, z));
  const top: Top = groinTop, FAT = 17, at = (u: number, v: number, d: number): V3 => { const [x, y] = canalAt(u, v); return [x, y, top(x, y) - d]; };
  const line: V3[] = [at(-58, 1, 42), at(-44, 1, 37), at(-22, 0, 34), at(6, -1, 32.5), at(34, -2, 31), at(56, -4, 30)], cord = tube(line, (u) => R * (0.72 + 0.34 * smooth(0, 0.45, u)));
  const off = (q: V3[], a: number, b: number): V3[] => q.map((p, i) => { const s = Math.sin(i * 1.3 + a); return [p[0] + PV[0] * (a + 0.5 * s), p[1] + PV[1] * (a + 0.5 * s), p[2] + b + 0.4 * s]; });
  const ves = off(line, 1.6, 1.4), vas = off(line, -3.0, 0.4), inner = union(tube(ves, 3.1), tube(vas, 1.9));
  const uv = (f: (u: number, v: number, d: number) => number): Sdf => (x, y, z) => { const [u, v] = canalUV(x, y); return f(u, v, top(x, y) - z); };
  const floorD = (u: number, v: number): number => 21.6 + 24 * smooth(redo ? 25 : 21, 9, Math.abs(v + 1)) - 2 * smooth(30, 60, u) + 1.1 * fbm3(u / 9, v / 7, 1, 2);
  const eo = uv((u, v, d) => Math.max((FAT + 1.9 - d), d - FAT - 4.2, Math.abs(u) - 64, Math.abs(v) - 34) * 0.9);
  const oldScar: Sdf = uv((u, v, d) => Math.max(Math.abs(v - 0.7 * Math.sin(u * 0.13)) - 1.2 - 0.4 * noise3(u * 0.2, 1, 1), Math.abs(u) - 36, d - 2.4));
  const scar = cut(rough(uv((u, v, d) => Math.max(Math.abs(d - 24.6 - 0.010 * v * v) - 2.7 - 1.2 * fbm3(u / 9, v / 9, 3, 2), Math.abs(u - 2) - 50, Math.abs(v + 1) - 21) * 0.85), 0.8, 5, 4), grow(cord, 0.1));
  const coat = cut(rough(cord, redo ? 1.1 : 0.5, redo ? 6 : 5, 7), grow(inner, 0.1));
  const filler = cut(rough(uv((u, v, d) => Math.max(23 - d, d - floorD(u, v) - 0.6, Math.abs(u) - 56, Math.abs(v + 1) - (redo ? 21 : 17)) * 0.8), 0.7, 5, 9), grow(union(cord, redo ? scar : () => 99), 0.2));
  const meshLine = (a: number, b: number): Shape[] => { const out: Shape[] = [], q = (u: number, v: number): V3 => m3(at(u + 1.2 * noise3(u * 0.06, v * 0.06, 2), v + 1.2 * noise3(v * 0.05, u * 0.05, 7), 22.6 + 0.010 * v * v + 1.2 * noise3(u * 0.05, v * 0.07, 3))); for (let v = a; v <= b; v += 2.4) out.push(bar(Array.from({ length: 34 }, (_, i) => q(-42 + (84 * i) / 33, v)), 0.21, { seg: 5, rings: 80 })); for (let u = -42; u <= 42; u += 2.4) out.push(bar(Array.from({ length: 12 }, (_, i) => q(u, a + ((b - a) * i) / 11)), 0.21, { seg: 5, rings: 26 })); return out; };
  const slit = (id: string, us: number[], v: number, d: number, more: Partial<SlitSpec>): SlitSpec => ({ id, path: us.map((u) => m3(at(u, v, d))), out: [0, 0, 1], depth: 3, max: 20, in: ["skin"], thread: "nylon", ...more });
  const f: FieldSpec = {
    ...look(128, 122, [0, -1, -16], 0.14),
    volumes: [
      { id: "skin", name: n("the skin and fat of the groin", "腹股沟皮肤与皮下脂肪"), solid: mir(rough(under(top, 0, FAT + 1.6), 0.25, 9, 2)), lo: [-92, -72, -38], hi: [92, 72, 10], h: 1.35, layers: [...(redo ? [{ kind: "scar", in: mir(oldScar) }] : []), { kind: "nk-skin", in: mir(down(top, 2)) }, { kind: "nk-dermis", in: mir(down(top, 3)) }, { kind: "nk-fat", in: mir(uv((_u, _v, d) => d - FAT + 5.6)) }, { kind: "nk-fascia", in: mir(uv((_u, _v, d) => d - FAT + 4.4)) }, { kind: "nk-fat" }] },
      { id: "eo", name: n("the external oblique", "腹外斜肌腱膜"), solid: mir(eo), lo: [-66, -56, -32], hi: [66, 56, -12], h: 0.85, fibre: [k * AX[0], AX[1], 0], layers: [...(redo ? [{ kind: "nk-dense", in: mir(rough(uv((u, v) => Math.hypot(u / 40, v / 11) * 11 - 8), 4, 7, 2)) }] : []), { kind: "nk-eo" }] },
      { id: "floor", name: n("the walls of the canal", "腹股沟管壁"), solid: mir(rough(uv((u, v, d) => Math.max(floorD(u, v) - d, d - 52) * 0.75), 0.5, 7, 5)), lo: [-84, -66, -58], hi: [84, 66, -10], h: 1.5, moves: 0.3, still: true, fibre: [k * AX[0], AX[1], 0], layers: [{ kind: "nk-eo", in: mir(uv((u, v) => v + 13 + 3 * fbm3(u / 9, 1, 3, 2))) }, { kind: "nk-fascia", in: mir(uv((u, v) => Math.abs(v + 1) - 9 + 0.05 * u + 7 * fbm3(u / 11, v / 6, 6, 2))) }, { kind: "nk-muscle" }] },
      { id: "cord", name: redo ? n("the swollen right cord", "增粗的右侧精索") : n(`the ${k > 0 ? "right" : "left"} cord`, `${k > 0 ? "右" : "左"}侧精索`), solid: mir(coat), lo: [-66, -56, -64], hi: [66, 56, -12], h: 0.95, loose: true, moves: 0.7, fibre: [k * AX[0], AX[1], 0], layers: redo ? [{ kind: "nk-lipo", in: mir(uv((u, v) => 7 * fbm3(u / 13, v / 9, 4, 2) + 0.2)) }, { kind: "nk-cremaster" }] : [{ kind: "nk-cremaster" }] },
      { id: "filler", name: n("the loose tissue round the cord", "精索周围疏松组织"), solid: mir(filler), lo: [-60, -52, -56], hi: [60, 52, -16], h: 1.15, loose: true, layers: [{ kind: "nk-fat", in: mir(uv((u, v) => 5 * fbm3(u / 8, v / 8, 2, 2) + 0.6)) }, { kind: "nk-film" }] },
      ...(redo ? [{ id: "scar", name: n("scar and mesh over the cord", "精索表面瘢痕与补片"), solid: mir(scar), lo: [-56, -48, -38], hi: [56, 48, -14], h: 0.95, layers: [{ kind: "nk-dense" }] } as VolSpec] : []), ...(o.vols ?? []),
    ],
    tubes: [
      { id: "vessels", name: n("the testicular vessels", "精索血管"), kind: "nk-vein", pts: ves.map(m3), r: (u) => 2.7 + 0.35 * Math.sin(u * 40), flow: "artery", moves: 0.7 },
      { id: "vas", name: n("the vas", "输精管"), kind: "nk-vas", pts: vas.map(m3), r: 1.7, moves: 0.7 },
      { id: "nerve", name: n("the ilio-inguinal nerve", "髂腹股沟神经"), kind: "nk-nerve", pts: [at(-50, 13, 22.6), at(-20, 14.5, 22.2), at(10, 13.5, 22), at(44, 10, 21.5)].map(m3), r: 0.8, moves: 0.5 },
    ],
    slits: [
      slit("wound", [-43, -22, 0, 22, 43], 0, 0, { name: redo ? n("the cut along the old scar in the right groin", "沿右腹股沟旧瘢痕切口") : n(`the cut in the ${k > 0 ? "right" : "left"} groin`, `${k > 0 ? "右" : "左"}侧腹股沟切口`), depth: FAT + 2, max: 50 }),
      slit("roof", [-46, -23, 0, 23, 46], 0, FAT + 1.9, { name: n("the external oblique, along its fibres", "腹外斜肌腱膜（顺纤维方向）"), depth: 2.9, max: 34, in: ["eo"], thread: "vicryl" }),
    ],
    regions: {
      loose: { in: "filler", region: mir(uv((u, v, d) => Math.max(Math.abs(u - 2) - 42, Math.abs(v + 1) - (redo ? 20 : 16), d - 43))), lo: [-46, -40, -46], hi: [46, 40, -18], name: n("the cord, free all round", "游离精索全周") },
      bare: { in: "cord", region: mir(uv((u, v, d) => Math.max(Math.abs(u + 26) - 11, Math.abs(v) - 15, d - 41))), lo: k > 0 ? [-42, -4, -42] : [-2, -4, -42], hi: k > 0 ? [2, 32, -14] : [42, 32, -14], name: n("the vessels and the vas, bared at the internal ring", "内环口处的精索血管与输精管") },
      ...(redo ? { scar: { in: "scar", region: mir(uv((u, v) => Math.max(Math.abs(u - 2) - 42, Math.abs(v + 1) - 15))), lo: [-46, -38, -34], hi: [46, 38, -16], name: n("the scar and mesh over the cord", "精索表面瘢痕与补片") } } : {}),
    },
    margins: o.margins ?? [],
    props: [
      ...(redo ? [ownProp(`meshmid`, ["the old mesh", "旧补片"], () => [P(join(...meshLine(-14, 13)), "nkMesh")], { shown: true }), ownProp(`meshup`, ["the old mesh, its upper edge", "旧补片上缘"], () => [P(join(...meshLine(13, 21)), "nkMesh")], { shown: true })] : []),
      { id: "tape", name: n("a tape round the cord", "精索牵引带"), model: "nk-tape", at: m3(at(14, 0, 32)), dir: [k * AX[0], AX[1], 0], up: [0, 0, 1], size: R * 1.35 }, ...(o.more ?? []),
    ],
    spots: { ring: m3(at(-34, 0, 30)), cord: m3(at(6, 0, 20)), stump: m3(at(-34, 0, 34)), bed: m3(at(0, 0, 38)), bleed: m3(at(-10, 8, 30)), low: m3(at(30, -2, 24)), stumpV: m3(ves[1]) },
    lo: [-74, -60, -58], hi: [74, 60, 10], drape: { shape: "slot", w: 150, h: 112, z: -4 }, breathes: [0, 0, 0.8],
  };
  return f;
}
Object.assign(MATS, { nkMesh: { c: [0.40, 0.43, 0.47], metal: 0, rough: 0.4, coat: 0.3 }, nkTapeW: { c: [0.55, 0.54, 0.50], metal: 0, rough: 0.6, coat: 0.2 } });
/** A soft tape passed round a cord, its ends drawn up. +z along the cord. */
addProp("nk-tape", (S) => ({ parts: [P(bar(Array.from({ length: 40 }, (_, i): V3 => { const t = (i / 39) * Math.PI * 1.7 + 1.87 + 1.4; return [Math.cos(t) * S, Math.sin(t) * S * 0.96, 0]; }), S * 0.13, { seg: 10, rings: 90, flat: 0.3, up: [0, 0, 1] }), "nkTapeW"), P(join(bar([[-S * 0.42, S * 0.9, 0], [-S * 0.2, S * 1.6, S * 0.3], [S * 0.5, S * 2.6, S * 1.2], [S * 1.1, S * 3.3, S * 2.2]], S * 0.10, { seg: 10, flat: 0.35 }), bar([[S * 0.42, S * 0.9, 0], [S * 0.3, S * 1.6, S * 0.3], [S * 0.9, S * 2.5, S * 1.3], [S * 1.5, S * 3.1, S * 2.4]], S * 0.10, { seg: 10, flat: 0.35 })), "nkTapeW")] }));

/** A scrotum swollen by a fatty tumour, seen from the front: the drape covers what lies above it. */
export function scrotum(): FieldSpec {
  const body = blend(30, ellipsoid([-12, -6, -38], [60, 66, 42]), ellipsoid([20, -4, -42], [47, 58, 36]), ellipsoid([0, 70, -62], [88, 48, 40])), raphe = (y: number): number => 7 + 2.4 * Math.sin(y * 0.045);
  const outer: Sdf = rough((x, y, z) => body(x, y, z) + 1.5 * Math.exp(-(((x - raphe(y)) / 1.6) ** 2)) - 0.6 * Math.exp(-(((Math.abs(x - raphe(y)) - 3) / 1.8) ** 2)) + 0.8 * Math.sin(y * 0.36 + 2.6 * fbm3(x / 30, y / 26, 2, 2)) * smooth(60, 30, Math.abs(x)), 0.6, 12, 5);
  const tum = rough(blend(9, ellipsoid([-14, 4, -36], [42, 42, 26]), ellipsoid([-22, -26, -37], [31, 30, 24]), ellipsoid([4, 26, -38], [27, 24, 22]), ellipsoid([-34, 16, -37], [20, 22, 18]), ellipsoid([2, -24, -34], [20, 21, 18])), 2.6, 13, 6), testis = ellipsoid([3, -37, -25], [17, 11.5, 13]), stem = tube([[-18, 24, -44], [-24, 44, -48], [-34, 62, -56], [-48, 84, -66]], 11.5);
  const spec = blend(5, tum, testis), whole = blend(8, spec, stem), hollow = union(both(grow(body, -8), (_x, y, z) => Math.max(y - 58, -63 - z)), grow(whole, 1.2)), top = faceOf(outer, 20, -70), line = [-46, -26, 0, 22, 40].map((y): V3 => [raphe(y) - 15, y, top(raphe(y) - 15, y)]);
  const film = both(cut(hollow, grow(whole, 0.15)), (_x, _y, z) => -47 - z);
  return {
    ...look(168, 158, [0, -4, -10], 0.2),
    volumes: [
      { id: "thighs", solid: rough(blend(8, capsule([-74, 100, -84], [-92, -130, -92], 58, 50), capsule([74, 100, -84], [92, -130, -92], 58, 50), ellipsoid([0, -100, -96], [70, 60, 42])), 0.4, 14), lo: [-150, -120, -96], hi: [150, 104, -18], h: 3, still: true, moves: 0.2, layers: [{ kind: "nk-skin" }] },
      { id: "skin", name: n("the scrotum", "阴囊"), solid: cut(outer, hollow), lo: [-84, -76, -74], hi: [78, 92, 9], h: 1.75, layers: [{ kind: "nk-scrotal", in: (x, y, z) => -outer(x, y, z) - 2.6 }, { kind: "nk-dartos" }] },
      { id: "film", name: n("the loose layer round the mass", "肿物周围疏松层"), solid: rough(film, 0.5, 6), lo: [-68, -68, -50], hi: [62, 62, 0], h: 1.25, loose: true, layers: [{ kind: "nk-film" }] },
      { id: "mass", name: n("the right testis, cord and mass", "右侧睾丸、精索及肿物"), solid: whole, lo: [-62, -62, -68], hi: [36, 78, -6], h: 1.3, critical: true, layers: [{ kind: "nk-testis", in: (x, y, z) => testis(x, y, z) - tum(x, y, z) - 2 }, { kind: "nk-cremaster", in: (x, y, z) => stem(x, y, z) - tum(x, y, z) - 1 }, { kind: "nk-solid", in: (x, y, z) => 0.10 - fbm3(x / 22 + 4, y / 22, z / 22, 2) - 0.12 }, { kind: "nk-lipo" }] },
    ],
    tubes: [{ id: "guber", name: n("the band holding the lower pole", "睾丸引带"), kind: "nk-film", pts: [[4, -50, -36], [4, -57, -34], [5, -66, -36]], r: 3.4, flow: "vein" }],
    slits: [{ id: "scrotal", name: n("the cut down the scrotum", "阴囊纵行切口"), path: line, out: [-0.05, 0, 1], depth: 11, max: 66, in: ["skin"], thread: "vicryl" }],
    regions: { film: { in: "film", region: (x, y, z) => Math.max(-44 - z, Math.abs(y + 2) - 58, x - 46), lo: [-64, -60, -44], hi: [46, 56, -2], name: n("the plane round the mass", "肿物周围间隙") } },
    margins: [{ id: "whole", in: "mass", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [[-10, 4, -20]], name: n("the right testis, cord and mass in one piece", "右侧睾丸、精索及肿物（整块）") }],
    props: [
      { id: "drain", name: n("the drain", "阴囊引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 2.6, args: { along: [[64, -86, 4], [48, -66, -6], [36, -54, -22], [16, -38, -50], [-10, -14, -62], [-24, 14, -64]] as V3[], mat: "clear" } },
      ...["d0", "d1", "d2"].map((id, i): PropSpec => ({ id, name: n("a marking stitch", "定位缝线"), model: "nk-mark", at: ([[-28, 62, -44], [-14, 10, -15], [-52, 6, -34]] as V3[])[i], dir: ([[0, 0.3, 1], [0, 0, 1], [-0.8, 0, 0.6]] as V3[])[i], up: [0, 1, 0], size: 3, args: { knots: i + 1 } })),
    ],
    spots: { bed: [-8, 0, -64], m0: [-28, 62, -44], m1: [-14, 10, -15], m2: [-52, 6, -34], testis: [5, -46, -25], bleed: [-20, -20, -58], mass: [-14, 0, -16] },
    lo: [-70, -62, -70], hi: [60, 70, 12], drape: { shape: "slot", w: 214, h: 142, z: -34 }, breathes: [0, 0, 0],
  };
}
/** A long-ended silk stitch that marks a side of a specimen. */
addProp("nk-mark", (S, a) => { const k = num(a, "knots", 1); return { parts: [P(join(bar([[-S * 0.5, 0, -S * 0.2], [-S * 0.3, 0, S * 0.3], [S * 0.3, 0, S * 0.3], [S * 0.5, 0, -S * 0.2]], S * 0.09, { seg: 6 }), ...Array.from({ length: k * 2 }, (_, i) => { const t = i * 2.1 + 0.4; return bar([[0, 0, S * 0.36], [Math.cos(t) * S * 0.9, Math.sin(t) * S * 0.9, S * 0.9], [Math.cos(t + 0.4) * S * 2.6, Math.sin(t + 0.4) * S * 2.6, S * 0.5]], S * 0.09, { seg: 6 }); }), put(ball(S * 0.2, 10), [0, 0, S * 0.36])), "black")] }; });

/* ---------------- the femoral triangle ---------------- */
addTissue("nk-node", "thyroid", { a: [0.40, 0.165, 0.120], b: [0.53, 0.275, 0.205], c: [0.36, 0.03, 0.03], under: [0.75, 0.22, 0.15], pattern: 0, size: 4, vessels: 0.8, sheet: 12, relief: [0.05, 0.05, 0.02], rough: 0.34, wet: 1, kPa: 12, ooze: 2 });
/** Under the right inguinal ligament: node-bearing fat over the femoral nerve, artery and vein. (0, 0) is the middle of the wound; u runs along the ligament towards the midline, v up. */
export function femoral(): FieldSpec {
  const V0 = -38, [ox, oy] = canalAt(0, V0), top: Top = (x, y) => groinTop(x + ox, y + oy) + 3, FLAP = 8.4, at = (u: number, v: number, d: number): V3 => { const [x, y] = canalAt(u, v); return [x, y, top(x, y) - d]; };
  const uv = (f: (u: number, v: number, d: number) => number): Sdf => (x, y, z) => { const [u, v] = canalUV(x, y); return f(u, v, top(x, y) - z); };
  const art = [at(4, 40, 40), at(1, 16, 32), at(-2, -8, 33), at(-6, -34, 36), at(-9, -64, 41)], vein = [at(17, 40, 42), at(14, 16, 34), at(11, -8, 35), at(6, -34, 38), at(2, -64, 43)], nerve = [at(-14, 40, 38), at(-16, 16, 31), at(-19, -6, 32), at(-24, -30, 34), at(-28, -60, 38)];
  const gsv = [at(12.4, 3, 30), at(15, 0, 24.5), at(20, -9, 20), at(29, -26, 18.5), at(40, -58, 17)], epi = [at(14, 1, 25), at(9, 8, 20), at(2, 22, 15), at(-6, 44, 12)], pud = [at(16, -2, 24), at(27, 3, 21), at(44, 7, 18), at(64, 9, 16)];
  const keep = union(tube(art, 5.4), tube(vein, 6.4), tube(nerve, 3.3), tube(gsv, 3.3), tube(epi, 1.7), tube(pud, 1.6));
  const floorD = (u: number, v: number): number => { const g = 9 * Math.exp(-(((u + 4 + 0.1 * v) / 21) ** 2)), sart = -7.5 * Math.exp(-(((u + 42 + 0.42 * v) / 13) ** 2)), add2 = -5.5 * Math.exp(-(((u - 43 - 0.35 * v) / 15) ** 2)), lig = -17 * smooth(7, 34, v); return 31 + g + sart * smooth(26, 12, v) + add2 * smooth(26, 12, v) + lig + 0.8 * fbm3(u / 10, v / 10, 2, 2); };
  const nodes = [[-31, 7, 20, 8], [-20, 12, 17, 6], [24, 9, 18, 7], [35, 3, 19, 6], [20, -22, 21, 8.5], [10, -31, 20, 7], [-6, -12, 20, 7], [-14, 2, 21, 6.5], [29, -12, 20, 6], [-4, 9, 22, 5.5], [-1, -26, 23, 6]].map(([u, v, d, r]) => ellipsoid(at(u, v, d - 0.14 * r - 1.2), [r * 1.3, r * 0.98, r * 0.86]));
  const lump = union(...nodes), edge = uv((u, v) => oval(2, -6, 50, 38, 2.6)(u, v, 0)), packet = cut(blend(3, rough(both(uv((u, v, d) => Math.max(12.4 - d + 1.6 * fbm3(u / 8, v / 8, 1, 2), d - floorD(u, v) + 0.4)), edge), 1.2, 7, 3), both(grow(lump, 0.6), edge)), grow(keep, 0.15));
  const film = rough(uv((u, v, d) => Math.max(FLAP + 0.3 - d, d - FLAP - 2.8, oval(0, -4, 60, 44, 2.6)(u, v, 0))), 0.3, 5, 2), depth = 60;
  return {
    ...look(150, 142, [0, -2, -14], 0.14),
    volumes: [
      { id: "skin", name: n("the skin of the groin", "腹股沟皮肤及浅筋膜"), solid: rough(under(top, 0, FLAP), 0.2, 9, 2), lo: [-104, -78, -38], hi: [104, 78, 12], h: 1.5, layers: [{ kind: "nk-skin", in: down(top, 2) }, { kind: "nk-dermis", in: down(top, 3) }, { kind: "nk-fat" }] },
      { id: "film", name: n("the plane under the skin flaps", "皮瓣深面疏松层"), solid: film, lo: [-74, -66, -40], hi: [74, 64, 0], h: 1.05, loose: true, layers: [{ kind: "nk-fat", in: uv((u, v) => 5 * fbm3(u / 9, v / 9, 5, 2) + 0.4) }, { kind: "nk-film" }] },
      { id: "packet", name: n("the node-bearing fat of the right groin", "右腹股沟淋巴脂肪组织"), solid: packet, lo: [-62, -62, -60], hi: [62, 52, -4], h: 1.25, layers: [{ kind: "nk-node", in: grow(lump, 1.3) }, { kind: "nk-film", in: uv((u, v, d) => Math.max(5.5 * fbm3(u / 10 + 3, v / 7, d / 9, 2) + 0.55, d - 40)) }, { kind: "nk-fat" }] },
      { id: "floor", name: n("the muscles of the femoral triangle", "股三角肌性底"), solid: rough(uv((u, v, d) => Math.max(floorD(u, v) - d, d - depth) * 0.78), 0.5, 7, 5), lo: [-92, -78, -66], hi: [92, 76, -8], h: 1.7, moves: 0.3, still: true, fibre: [0.25, 1, 0], layers: [{ kind: "nk-fascia", in: uv((u, v) => 15.5 - v + 1.2 * fbm3(u / 8, 1, 2, 2)) }, { kind: "nk-fascia", in: uv((u, v) => Math.abs(u + 4 + 0.1 * v) - 17 + 9 * fbm3(u / 12, v / 9, 6, 2)) }, { kind: "nk-muscle" }] },
    ],
    tubes: [
      { id: "artery", name: n("the femoral artery", "股动脉"), kind: "nk-artery", pts: art, r: 4.7, flow: "artery", critical: true, moves: 0.4 }, { id: "vein", name: n("the femoral vein", "股静脉"), kind: "nk-vein", pts: vein, r: 5.6, flow: "vein", critical: true, moves: 0.4 },
      { id: "nerve", name: n("the femoral nerve", "股神经"), kind: "nk-nerve", pts: nerve, r: 2.6, critical: true, moves: 0.4 }, { id: "gsv", name: n("the great saphenous vein", "大隐静脉"), kind: "nk-vein", pts: gsv, r: 2.7, flow: "vein", moves: 0.5 },
      { id: "epi", name: n("the superficial epigastric vein", "腹壁浅静脉"), kind: "nk-vein", pts: epi, r: 1.2, flow: "vein", moves: 0.5 }, { id: "pud", name: n("the external pudendal artery", "阴部外动脉"), kind: "nk-artery", pts: pud, r: 1.0, flow: "artery", moves: 0.5 },
    ],
    slits: [{ id: "wound", name: n("the cut below the right inguinal ligament", "右腹股沟韧带下方切口"), path: [-60, -30, 0, 30, 58].map((u) => at(u, 0.004 * u * u - 6, 0)), out: [0, 0, 1], depth: FLAP + 1, max: 74, in: ["skin"], thread: "staples" }],
    regions: {
      upper: { in: "film", region: uv((u, v) => Math.max(-6 - v, v - 36, Math.abs(u) - 52)), lo: [-70, -40, -34], hi: [70, 60, 0], name: n("the upper skin flap", "上方皮瓣") }, lower: { in: "film", region: uv((u, v) => Math.max(v + 5, -44 - v, Math.abs(u) - 52)), lo: [-74, -64, -36], hi: [60, 32, 0], name: n("the lower skin flap", "下方皮瓣") },
      show: { in: "packet", region: uv((u, v, d) => Math.max(Math.min((Math.hypot((u + 2) / 30, (v - 12) / 11.5) - 1) * 13, Math.hypot(u - 16, v - 1) - 12.5) + 3.4 * fbm3(u / 7, v / 7, d / 9, 3) + 0.22 * (d - 22), d - 35)), lo: [-34, -26, -46], hi: [36, 40, -6], name: n("the fat under the ligament, off the vessels and nerve", "韧带下方血管神经表面脂肪") },
    },
    margins: [{ id: "block", in: "packet", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], width: 1.6, name: n("the nodes and fat of the right groin, in one piece", "右腹股沟淋巴脂肪组织（整块）"), along: Array.from({ length: 46 }, (_, i): V3 => { const t = (i / 46) * 2 * Math.PI, u = 2 + 49 * Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** 0.77, v = -6 + 37 * Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** 0.77; return at(u, v, 15.4); }).filter((_p, i) => { const t = (i / 46) * 2 * Math.PI; return Math.sin(t) < 0.35; }) }],
    props: [{ id: "drain", name: n("the suction drain", "负压引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 2.4, args: { along: [at(-66, -52, -3), at(-52, -46, 6), at(-40, -40, 18), at(-24, -30, 28), at(-8, -8, 25), at(14, 10, 24), at(34, 8, 22)], mat: "clear" } }],
    spots: { artery: art[1], vein: vein[1], nerve: nerve[1], bed: at(0, -10, 32), low: at(-7, -36, 31), bleed: at(20, -14, 30), sfj: gsv[1] },
    lo: [-80, -66, -62], hi: [80, 66, 12], drape: { shape: "slot", w: 176, h: 134, z: -6 }, breathes: [0, 0, 0.4],
  };
}
/** One node in the fat of the left groin, through a small cut. */
export function oneNode(): FieldSpec {
  const top: Top = (x, y) => groinTop(-(x + 18), y - 18) + 2, N: V3 = [0, -1, top(0, 0) - 19], node = blend(3, ellipsoid(N, [10.5, 6.5, 5.6]), ellipsoid([N[0] + 4, N[1] + 2, N[2]], [7, 6, 5.4])), D = 13, dir: V3 = norm([1, 0.7, 0]), hil: V3[] = [[N[0] - 5, N[1] - 3, N[2] - 3], [N[0] - 11, N[1] - 7, N[2] - 3.4], [N[0] - 19, N[1] - 9, N[2] - 6]];
  const deepTop: Top = (x, y) => top(x, y) - 29 + 9 * smooth(10, 24, Math.hypot(x, y * 1.2)) + 1.4 * fbm3(x / 6, y / 6, 2, 2), fat = cut(rough(under((x, y) => top(x, y) - D - 0.4, 0, 14, oval(0, 0, 30, 25)), 0.8, 5), union(grow(node, 1.2), tube(hil, 1.3)));
  return {
    ...look(84, 80, [0, -1, -10], 0.12),
    volumes: [
      { id: "skin", name: n("the skin and fat of the left groin", "左腹股沟皮肤及皮下组织"), solid: rough(under(top, 0, D), 0.2, 8, 3), lo: [-62, -46, -30], hi: [62, 46, 8], h: 1.05, layers: [{ kind: "nk-skin", in: down(top, 1.7) }, { kind: "nk-dermis", in: down(top, 2.6) }, { kind: "nk-fat" }] },
      { id: "fat", name: n("the fat over the node", "淋巴结表面脂肪"), solid: fat, lo: [-32, -27, -44], hi: [32, 27, -8], h: 0.85, loose: true, layers: [{ kind: "nk-fat" }] },
      { id: "veil", name: n("the loose tissue on the node", "淋巴结包膜外疏松组织"), solid: cut(cut(grow(node, 1.1), grow(node, 0.05)), tube(hil, 1.3)), lo: [-14, -11, -30], hi: [15, 11, -8], h: 0.45, loose: true, layers: [{ kind: "nk-film" }] },
      { id: "node", name: n("the node", "淋巴结"), solid: rough(node, 0.3, 4), lo: [-13, -10, -30], hi: [14, 10, -9], h: 0.5, layers: [{ kind: "nk-node" }] },
      { id: "floor", solid: under(deepTop, 0, 12), lo: [-60, -46, -60], hi: [60, 46, -14], h: 1.5, still: true, moves: 0.3, layers: [{ kind: "nk-fascia", in: (x, y) => 6 * fbm3(x / 11, y / 9, 1, 2) }, { kind: "nk-fat" }] },
    ],
    tubes: [{ id: "hilum", name: n("the vessels at the hilum of the node", "淋巴结门血管"), kind: "nk-vein", pts: hil, r: 0.95, flow: "vein" }],
    slits: [{ id: "wound", name: n("a small cut in the left groin", "左腹股沟小切口"), path: [-20, -10, 0, 10, 20].map((k): V3 => { const x = dir[0] * k, y = dir[1] * k; return [x, y, top(x, y)]; }), out: [0, 0, 1], depth: D + 1, max: 25, in: ["skin"], thread: "nylon" }],
    regions: { fat: { in: "fat", region: (x, y, z) => Math.max(oval(0, 0, 15, 11)(x, y, z), N[2] - 4 - z), lo: [-15, -12, N[2] - 4], hi: [15, 12, -8], name: n("the fat over the node", "淋巴结表面脂肪") }, veil: { in: "veil", region: (_x, _y, z) => N[2] - 3 - z, lo: [-13, -10, N[2] - 3], hi: [14, 10, -9], name: n("the tissue round the node", "淋巴结周围组织") } },
    margins: [{ id: "one", in: "node", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [N], name: n("the left groin node", "左腹股沟淋巴结") }],
    spots: { node: [N[0], N[1], N[2] + 6], bed: [N[0], N[1], N[2] - 6], bleed: N }, lo: [-40, -34, -44], hi: [40, 34, 8], drape: { shape: "slot", w: 102, h: 76, z: -6 }, breathes: [0, 0, 0.4],
  };
}

/* ---------------- the buttock, seen lying prone ---------------- */
addTissue("nk-hs", "skin", { a: [0.195, 0.078, 0.062], b: [0.345, 0.145, 0.108], c: [0.14, 0.035, 0.035], under: [0.6, 0.14, 0.09], thin: 0.3, pattern: 5, size: 7, vessels: 0.4, sheet: 20, relief: [0.14, 0.13, 0.07], rough: 0.44, wet: 0.45, ooze: 2 });
addTissue("nk-scc", "carcinoma", { a: [0.44, 0.165, 0.115], b: [0.60, 0.345, 0.240], c: [0.34, 0.015, 0.018], size: 5, vessels: 0.7, sheet: 14, relief: [0.22, 0.20, 0.09], rough: 0.5, wet: 0.8, ooze: 3 });
addTissue("nk-raw", "granulation", { a: [0.50, 0.190, 0.150], b: [0.58, 0.300, 0.240], c: [0.40, 0.045, 0.038], pattern: 3, size: 0.95, vessels: 0.9, sheet: 7, relief: [0.03, 0.05, 0.04], rough: 0.34, wet: 1, ooze: 1.6 });
export const BUTT = { c: [10, -4] as [number, number], tum: [72, 62] as [number, number], line: [93, 83] as [number, number] };
const sores: [number, number, number][] = [[-24, 20, 13], [8, -14, 16], [36, 18, 11], [-40, -20, 9], [30, -32, 8], [2, 34, 8]], pits: [number, number][] = [[-52, 12], [50, -8], [-12, -42], [22, 42], [-30, -38], [58, 16]];
/** Lies under the skin as the gluteus does; the cleft at the left of the picture. */
export const buttTop: Top = (x, y) => 34 * (Math.sqrt(Math.max(0, 1 - (Math.max(-1, Math.min(1, (x - 24) / 176))) ** 2 - ((y + 6) / 190) ** 2)) - 1) - 30 * Math.exp(-(Math.max(0, x + 112) / 11)) - 6 * Math.exp(-(((y + 104 - 0.0016 * x * x) / 10) ** 2));
const scab = (x: number, y: number): number => { const e = oval(BUTT.c[0], BUTT.c[1], BUTT.tum[0], BUTT.tum[1])(x, y, 0), k = smooth(3, -12, e + 7 * fbm3(x / 24, y / 24, 2, 2)); let z = k * (3.4 + 5 * Math.abs(fbm3(x / 13, y / 11, 4, 3))); for (const [a, b, r] of sores) { const q = Math.hypot(x - BUTT.c[0] - a, y - BUTT.c[1] - b) / r; z += 2.6 * Math.exp(-(((q - 1.05) / 0.26) ** 2)) - 3.8 * smooth(1, 0.55, q); } return z; };
/** The right buttock with its lesion. Margin "block"; wound "line" round it; wound "rim" fixes the graft; `spots` p0 to p5 are the sinus mouths. */
export function buttock(): FieldSpec {
  const top: Top = (x, y) => buttTop(x, y) + scab(x, y), [cx, cy] = BUTT.c, [lx, ly] = BUTT.line, ring = oval(cx, cy, lx, ly, 2.2), tumO = oval(cx, cy, ...BUTT.tum), D = 23, dive = (x: number, y: number): number => D + 7.5 * smooth(0, -0.75, ring(x, y, 0) / Math.min(lx, ly));
  const mouth = (i: number, d = 0): V3 => { const [a, b] = pits[i], x = cx + a, y = cy + b; return [x, y, top(x, y) - d]; }, tract = union(...pits.map(([a, b], i) => { const p = mouth(i, -4), q: V3 = [cx + a * 0.55, cy + b * 0.55, buttTop(cx + a * 0.55, cy + b * 0.55) - 14]; return capsule(p, q, 2.6, 2); }));
  const bedAt: Top = (x, y) => buttTop(x, y) - dive(x, y), sore = union(...sores.map(([a, b, r]) => oval(cx + a, cy + b, r * 1.0, r * 0.95)));
  const net = (): Shape => { const L: Shape[] = [], g = 7.2, z = (x: number, y: number): V3 => { const q = ring(x, y, 0), k = smooth(-13, 1, q); return [x, y, bedAt(x, y) * (1 - k) + (buttTop(x, y) - 0.5) * k + 1.3 + 0.4 * noise3(x * 0.2, y * 0.2, 3)]; };
    for (const s of [1, -1]) for (let c = -34; c <= 34; c++) { let run: V3[] = []; for (let i = -70; i <= 70; i++) { const t = i * 2.6, x = cx + t * 0.80 + 0.9 * Math.sin((i * 2.6) / g * Math.PI + (c % 2) * Math.PI) * 0.5, y = cy + s * t * 0.60 + c * g; if (ring(x, y, 0) < 1.5) run.push(z(x, y)); else { if (run.length > 2) L.push(bar(run, 0.95, { seg: 5, rings: run.length, flat: 0.6, up: [0, 0, 1] })); run = []; } } if (run.length > 2) L.push(bar(run, 0.95, { seg: 5, rings: run.length, flat: 0.6, up: [0, 0, 1] })); } return join(...L); };
  return {
    ...look(214, 212, [4, -4, -20], 0.1),
    volumes: [{ id: "skin", name: n("the buttock", "臀部皮肤及软组织"), solid: cut(rough((x, y, z) => Math.max(z - top(x, y), buttTop(x, y) - z - 44) * 0.8, 0.3, 14, 2), tract), lo: [-134, -116, -92], hi: [146, 112, 14], h: 2.15, layers: [
      { kind: "nk-ulcer", in: both(sore, (x, y, z) => buttTop(x, y) - z - 5) }, { kind: "nk-hs", in: both(rough(tumO, 8, 22, 5), down(buttTop, 3.4)) }, { kind: "nk-scc", in: both(grow(tumO, -8), rough(down(buttTop, 13), 5, 12, 4)) }, { kind: "nk-skin", in: down(buttTop, 3.6) }, { kind: "nk-fat", in: rough(down(buttTop, D - 1), 1.5, 9, 7) }, { kind: "nk-fascia", in: down(buttTop, D + 1.6) }, { kind: "nk-muscle" }], fibre: [0.8, 0.6, 0] }],
    slits: [
      { id: "line", name: n("the excision line, 2 cm outside the lesion and its sinuses", "病灶及窦道外2 cm切除线"), path: ringPath(cx, cy, lx, ly, buttTop, -90, 270, 44), out: [0, 0, 1], depth: D - 3, max: 7, in: ["skin"], spring: 0.6, thread: "staples" },
      { id: "rim", name: n("the edge of the graft", "皮片边缘"), path: ringPath(cx, cy, lx + 2.5, ly + 2.5, buttTop, -90, 270, 44), out: [0, 0, 1], depth: 3, max: 0.5, in: ["skin"], thread: "staples" },
    ],
    margins: [{ id: "block", in: "skin", region: (x, y, z) => Math.max(ring(x, y, z), buttTop(x, y) - z - dive(x, y)), lo: [cx - lx - 4, cy - ly - 4, -90], hi: [cx + lx + 4, cy + ly + 4, 14], width: 2.6, name: n("the lesion with its margin, in one piece", "病灶及切缘组织（整块）"), along: [0.96, 0.76, 0.52, 0.26, 0].flatMap((k, j) => Array.from({ length: [34, 26, 16, 8, 1][j] }, (_, i): V3 => { const a = (i / [34, 26, 16, 8, 1][j]) * 2 * Math.PI, x = cx + lx * k * Math.cos(a), y = cy + ly * k * Math.sin(a); return [x, y, bedAt(x, y)]; })) }],
    props: [
      { ...inkLine("mark", ringPath(cx, cy, lx, ly, buttTop, -90, 270, 60).map((p): V3 => [p[0], p[1], p[2] + 0.5]), 0.95) },
      ownProp("net", ["the meshed graft", "网状皮片"], () => [P(net(), "nkSkin")]), { ...bolster("tie", buttTop, BUTT.c, lx * 2 + 6, ly * 2 + 6, { ties: 16, up: 26 }) },
      ...[0, 1].map((i): PropSpec => ({ id: `s${i}`, name: n("a marking stitch", "定位缝线"), model: "nk-mark", at: i ? [cx + lx - 9, cy, buttTop(cx + lx - 9, cy) + 0.6] : [cx, cy + ly - 9, buttTop(cx, cy + ly - 9) + 0.6], up: [0, 1, 0], size: 5, args: { knots: i + 1 } })),
    ],
    spots: { ...Object.fromEntries(pits.map((_, i) => [`p${i}`, mouth(i)])), ...Object.fromEntries(Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 2 * Math.PI, x = cx + lx * Math.cos(a), y = cy + ly * Math.sin(a); return [`r${i}`, [x, y, buttTop(x, y)] as V3]; })), top: [cx, cy + ly - 9, buttTop(cx, cy + ly - 9)], side: [cx + lx - 9, cy, buttTop(cx + lx - 9, cy)], bed: [cx, cy, bedAt(cx, cy)], bedA: [cx - 46, cy + 22, bedAt(cx - 46, cy + 22)], bedB: [cx + 40, cy - 30, bedAt(cx + 40, cy - 30)], bleed: [cx + 20, cy + 20, bedAt(cx + 20, cy + 20)] },
    lo: [-110, -100, -80], hi: [126, 96, 16], drape: { shape: "slot", w: 262, h: 206, z: -40 }, breathes: [0, 0, 0.5],
  };
}
/** The back of a thigh, for a split-skin graft: prop "derma" planes it off as it is pushed along, volume "raw" is what it leaves. */
export function thighBack(): FieldSpec {
  const top: Top = (x, y) => 52 * (Math.sqrt(Math.max(0, 1 - ((y - 3) / 82) ** 2)) - 1) - 0.0007 * x * x + 1.4 * Math.sin(x * 0.02 + 1), HW = 34, X0 = -62, X1 = 66, strip: Sdf = (x, y) => Math.max(Math.abs(y - 3 - 0.8 * noise3(x * 0.06, 1, 2)) - HW - 0.5 * noise3(x * 0.3, y > 0 ? 2 : 5, 1), X0 - x + 0.02 * (y - 3) ** 2 * 0.3, x - X1);
  const base = rough(under(top, 0, 24), 0.25, 10, 3), lo: V3 = [-110, -76, -78], hi: V3 = [110, 76, 4], lay: Layer[] = [{ kind: "nk-skin", in: down(top, 2.2) }, { kind: "nk-dermis", in: down(top, 3.4) }, { kind: "nk-fat" }];
  return {
    ...look(160, 140, [0, 0, -8], 0.16),
    volumes: [{ id: "skin", name: n("the back of the left thigh", "左大腿后侧皮肤"), solid: base, lo, hi, h: 1.75, layers: lay }, { id: "raw", name: n("the donor site", "供皮区"), hidden: true, solid: cut(base, both(strip, (x, y, z) => top(x, y) - z - 0.7)), lo, hi, h: 1.75, layers: [{ kind: "nk-raw", in: both(strip, down(top, 4)) }, ...lay] }],
    props: [{ id: "derma", name: n("the dermatome", "电动取皮刀"), model: "nk-dermatome", at: [0, 0, 0], size: HW * 2, args: { along: [-62, -30, 0, 34, 66].map((x): V3 => [x, 3, top(x, 3)]), key: "thigh" } }, dressing("tulle", ["paraffin gauze and pad", "凡士林纱布及敷料"], top, [2, 3], 150, 88, { lift: 1 })],
    spots: { start: [X0, 3, top(X0, 3)], mid: [0, 3, top(0, 3)], a: [-40, 22, top(-40, 22)], b: [30, -16, top(30, -16)] }, lo: [-96, -66, -60], hi: [96, 66, 10], drape: { shape: "slot", w: 196, h: 122, z: -30 }, breathes: [0, 0, 0],
  };
}
Object.assign(MATS, { nkRaw: { c: [0.46, 0.155, 0.120], metal: 0, rough: 0.35, coat: 0.7 }, nkDark: { c: [0.05, 0.055, 0.065], metal: 0, rough: 0.45, coat: 0.3 } });
/** An electric dermatome pushed along a path: the raw strip behind it, the thin sheet of skin riding up over it. */
addProp("nk-dermatome", (W, a, k) => {
  const c = new Curve(a.along as V3[], 12), u = clamp(k, 0.02, 1), p = c.at(u), t = c.tangent(u), z = 52, prof = (y: number): number => z * (Math.sqrt(Math.max(0, 1 - (y / 82) ** 2)) - 1), at = (s: number, y: number, up: number): V3 => { const q = c.at(s); return [q[0], q[1] + y, q[2] + prof(y) + up]; };
  const raw = sheet((s, v) => at(s * u, (v - 0.5) * W * (s < 0.03 ? 0.9 : 1), 0.45), 60, 24), hs = (s: number, v: number): V3 => { const y = (v - 0.5) * W * 0.97, d = s * 46, L = Math.min(1, u * 6); return [p[0] - d * 0.72 * L + 1.4 * Math.sin(s * 9 + v * 3) * s, p[1] + y, p[2] + 6 + 15 * Math.sin(s * 2.1) * L + 1.2 * noise3(v * 5, s * 5, 2)]; };
  const body = join(put(block(12, W + 12, 7, 1.6), [p[0] + 3, p[1], p[2] + 5.4]), bar([[p[0] + 8, p[1], p[2] + 9], [p[0] + 32, p[1], p[2] + 28], [p[0] + 84, p[1], p[2] + 58], [p[0] + 128, p[1], p[2] + 76]], (q) => 8.5 - 1.8 * Math.sin(q * 3) + 2, { seg: 22 })), edge = put(block(2, W + 4, 0.7, 0.2), [p[0] - 3.6, p[1], p[2] + 1.6]);
  void t;
  return { parts: [P(raw, "nkRaw"), P(body, "nkSteel"), P(join(edge, put(block(3, W + 14, 9, 1), [p[0] + 9, p[1], p[2] + 6])), "steel"), P(sheet(hs, 30, 30), "nkSkin"), P(bar([[p[0] + 128, p[1], p[2] + 76], [p[0] + 160, p[1] - 14, p[2] + 86], [p[0] + 210, p[1] - 50, p[2] + 60]], 3, { seg: 12 }), "nkDark")], live: 0.012 };
});
/** A graft going through the rollers of a mesher: phase 0 before, 1 through and meshed. */
addProp("nk-mesher", (W, _a, k) => {
  const L = W * 1.75, x0 = -L * 0.5 - 14 + k * (L + 28), solid = (u: number, v: number): V3 => { const x = x0 - L / 2 + u * L, y = (v - 0.5) * W; return [x, y, 7.4 + 0.5 * noise3(x * 0.1, y * 0.1, 2)]; }, parts: Part[] = [], a0 = clamp((0 - (x0 - L / 2)) / L, 0, 1);
  if (a0 > 0.02) parts.push(P(sheet((u, v) => solid(u * a0, v), 50, 24), "nkSkin"));
  if (a0 < 0.98) { const net: Shape[] = [], xA = x0 - L / 2 + a0 * L, xB = x0 + L / 2, N = Math.max(2, Math.round((xB - xA) / 2.4)); for (let r = 0; r <= 16; r++) net.push(bar(Array.from({ length: N + 1 }, (_, i): V3 => { const x = xA + ((xB - xA) * i) / N, s = (i % 2 ? 1 : -1) * (r % 2 ? 1 : -1); return [x, ((r + 0.5 * s * 0.92) / 16.6 - 0.5) * W * 1.12 + 1, 7.6]; }), 0.85, { seg: 5, rings: N * 2, flat: 0.5, up: [0, 0, 1] })); parts.push(P(join(...net), "nkSkin")); }
  const rollers = join(put(rod(9, -W * 0.72, W * 0.72, 30), [0, 0, 17], [Math.PI / 2, 0, 0]), ...[1, -1].map((s) => put(block(30, 7, 34, 2), [0, s * W * 0.76, 15]))), grooves = join(...Array.from({ length: 27 }, (_, i) => put(ringOf(9.05, 0.35, 30), [0, (i / 26 - 0.5) * W * 1.36, 17], [Math.PI / 2, 0, 0])));
  parts.push(P(rollers, "nkSteel"), P(grooves, "nkDark"), P(join(put(block(L * 2.1, W * 1.22, 2.4, 0.8), [0, 0, 5.4])), "white"), P(join(put(rod(3, 0, 34, 16), [0, W * 0.8 + 3, 22], [-Math.PI / 2, 0, 0]), bar([[0, W * 0.8 + 34, 22], [22, W * 0.8 + 36, 40], [28, W * 0.8 + 50, 44]], 3.4, { seg: 14 })), "satin"));
  return { parts, live: 0.02 };
});
/** The mesher on the side table. */
export const mesherTable = (): FieldSpec => ({ ...tableTop(230, 0.42), volumes: [{ id: "base", still: true, solid: (x, y, z) => box([0, 0, -6], [40, 30, 1])(x, y, z), lo: [-44, -34, -9], hi: [44, 34, -3], h: 2, layers: [{ kind: "nk-fat" }] }], props: [cloth(0, 640, 520, { seed: 3, folds: 0.3 }), { id: "mesh", name: n("the graft, through the mesher", "皮片经网状切割机"), model: "nk-mesher", at: [0, 0, 2], up: [0, 1, 0], size: 68, shown: true, args: { along: [[-100, 0, 8], [0, 0, 8], [100, 0, 8]] } }], spots: { mid: [0, 0, 12] } });

/* ---------------- plates, screws, bone put in ---------------- */
addTissue("nk-stain", "skin", { a: [0.20, 0.110, 0.080], b: [0.36, 0.205, 0.145], c: [0.12, 0.05, 0.04], size: 1.2, relief: [0.04, 0.06, 0.05] });
addTissue("nk-bone", "bone", { a: [0.50, 0.375, 0.255], b: [0.62, 0.505, 0.37], c: [0.44, 0.10, 0.07], size: 5, vessels: 0.25, sheet: 12, relief: [0.03, 0.05, 0.04] });
addTissue("nk-allograft", "bone", { a: [0.55, 0.49, 0.40], b: [0.64, 0.585, 0.49], c: [0.5, 0.42, 0.3], vessels: 0, size: 4, relief: [0.02, 0.05, 0.04], rough: 0.6, wet: 0.35, ooze: 0 });
addTissue("nk-allomarrow", "cancellous", { a: [0.50, 0.415, 0.315], b: [0.62, 0.545, 0.44], c: [0.38, 0.27, 0.18], ooze: 0 });
addTissue("nk-tendon", "tendon", { a: [0.475, 0.385, 0.305], b: [0.555, 0.470, 0.385], under: [0.8, 0.45, 0.3], size: 0.5, vessels: 0.25, sheet: 16, relief: [0.01, 0.06, 0.05] });
addTissue("nk-melano", "tumour", { a: [0.315, 0.235, 0.165], b: [0.455, 0.365, 0.262], c: [0.10, 0.03, 0.03], under: [0.7, 0.45, 0.3], size: 3.4, vessels: 0.65, sheet: 12, relief: [0.17, 0.12, 0.05], rough: 0.34, wet: 1, kPa: 60, ooze: 3 });
Object.assign(MATS, { nkBone: { c: [0.56, 0.47, 0.35], metal: 0, rough: 0.55, coat: 0.25 }, nkTendon: { c: [0.52, 0.43, 0.34], metal: 0, rough: 0.35, coat: 0.7 } });
/** A plate laid along a path: `size` its width; `along` the path on the bone, `holes` places along it (0 to 1) as the x of points, `out` the way it faces (one, or one at each end). */
addProp("nk-plate", (W, a) => {
  const c = new Curve(a.along as V3[], 14), T = num(a, "thick", W * 0.2), outs = Array.isArray((a.out as unknown[])?.[0]) ? (a.out as V3[]) : [(a.out as V3) ?? [0, 0, 1]], us = ((a.holes as V3[]) ?? []).map((q) => q[0]), L = c.length, N = Math.round(L / 1.2), M = 12, mat = (a.mat as string) ?? "nkTi";
  const fr = (u: number): { p: V3; o: V3; s: V3 } => { const p = c.at(u), t = c.tangent(u), x = u * (outs.length - 1), i = Math.min(outs.length - 2, Math.floor(x)), o0 = outs.length > 1 ? norm(lerp3(outs[i], outs[i + 1], x - i)) : norm(outs[0]), o = norm(mad(o0, t, -dot(o0, t))); return { p, o, s: cross(t, o) }; };
  const waist = (u: number): number => { let k = 0.72; for (const h of us) k = Math.max(k, 1 - 0.34 * smooth(0.35 * W, 0.95 * W, Math.abs(u - h) * L)); const e = Math.min(u, 1 - u) * L; return k * W * (e < W / 2 ? Math.sqrt(Math.max(0.02, 1 - (1 - e / (W / 2)) ** 2)) : 1); };
  const face = (up: number, flip: boolean): Shape => sheet((v, u) => { const f = fr(u), y = ((flip ? 1 - v : v) - 0.5) * waist(u); return mad(mad(f.p, f.s, y), f.o, up - 0.10 * T * (2 * v - 1) ** 2); }, M, N), side1 = (k: 1 | -1): Shape => sheet((v, u) => { const f = fr(u); return mad(mad(f.p, f.s, (k * waist(u)) / 2), f.o, (k > 0 ? v : 1 - v) * T); }, 3, N);
  const at3 = (u: number, z: number): { p: V3; o: V3; s: V3 } => { const f = fr(u); return { ...f, p: mad(f.p, f.o, z) }; }, ringAt = (u: number, r: number, z: number, w: number): Shape => { const f = at3(u, z), t = cross(f.o, f.s); return bar(Array.from({ length: 25 }, (_, i): V3 => mad(mad(f.p, f.s, Math.cos(i * 0.2618) * r), t, Math.sin(i * 0.2618) * r)), w, { seg: 6, rings: 40, open: true }); }, disc = (u: number, r: number, z: number): Shape => { const f = at3(u, z), t = cross(f.o, f.s); return sheet((v, w) => mad(mad(f.p, f.s, Math.cos(v * 6.2832) * r * w), t, Math.sin(v * 6.2832) * r * w), 26, 3); };
  return { parts: [P(join(face(T, false), face(0, true), side1(1), side1(-1)), mat), P(join(...us.map((u) => disc(u, W * 0.235, T + 0.03))), "black"), P(join(...us.map((u) => ringAt(u, W * 0.25, T, W * 0.035))), "satin")], sink: W * 0.6 };
});
/** The place and the way out of the plate's hole at `u`. */
export const holeAt = (along: V3[], u: number, out: V3 = [0, 0, 1]): { at: V3; dir: V3 } => { const c = new Curve(along, 14), t = c.tangent(u); return { at: c.at(u), dir: norm(mad(out, t, -dot(out, t))) }; };
/** A screw put in through a hole: `prop` and the goal that drives it. */
export const screwProp = (id: string, name: [string, string], at: V3, dir: V3, r: number, length: number, up = 0): PropSpec => ({ id, name: n(...name), model: "screw", at: mad(at, dir, up), dir, up: Math.abs(dir[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], size: r, args: { length } });
export const driveIn = (p: PropSpec, vol: string, o: { beyond?: string; say?: Goal["say"]; in?: string } = {}): Goal => { const L = p.args!.length as number, d = p.dir!; return { do: "drill", at: p.at, to: mad(p.at, d, -L), r: (p.size ?? 1.5) * 0.7, vol, prop: p.id, tool: "driver", ...(o.beyond ? { beyond: o.beyond } : {}), ...(o.say ? { say: o.say } : {}), ...(o.in ? { in: o.in } : {}) }; };

/* ---------------- the back of the right foot, seen from the toes: the great toe's side to the right ---------------- */
const footBones = (() => {
  const dn = -2.6, B = (c: V3, h: V3, r: number): Sdf => box([c[0], c[1], c[2] + dn], h, r), E = (c: V3, r: V3): Sdf => ellipsoid([c[0], c[1], c[2] + dn], r), K = (a: V3, b: V3, r0: number, r1: number): Sdf => capsule([a[0], a[1], a[2] + dn], [b[0], b[1], b[2] + dn], r0, r1);
  const head = E([3, 43, -22], [15.5, 10, 12]), talus = rough(blend(7, head, E([1, 62, -25], [17.5, 18, 15])), 0.4, 6, 2);
  const nav = rough(cut(blend(5, E([1, 25.5, -21], [19.5, 9.4, 12.6]), E([19, 27, -24], [7.5, 6.5, 8.5])), grow(head, 1.1), 1.5), 0.35, 5, 3);
  const cun = B([10, 3.6, -22.6], [8.6, 11.8, 12.4], 4.6), mt1base = blend(6, B([10, -16, -23], [9.6, 6.6, 12.6], 4), K([10.5, -24, -23], [13, -92, -24], 9.6, 7.6)), mt1 = rough(mt1base, 0.35, 6, 4);
  const lesser = rough(union(B([-8.6, 7, -19.4], [6.6, 8.4, 9.2], 3), B([-23.4, 5, -20.6], [7, 10.6, 10], 3), B([-39, 7, -26], [8.4, 16, 11], 4), K([-7, -7, -19], [-3.4, -96, -21.4], 6.4, 4.4), K([-21.6, -10, -20], [-20, -94, -23], 5.9, 4), K([-34.6, -14, -24], [-34, -90, -26.6], 5.4, 3.8)), 0.35, 5, 5);
  return { talus, nav, cun: rough(cun, 0.4, 5, 6), mt1, lesser };
})();
export const footDorsum = { ...footBones, L: [8, 4] as [number, number], cutY: -23, faceY: 15.6 };
export const dorsumTop: Top = (x, y) => -0.0068 * (x + 3) ** 2 - 0.035 * Math.max(0, x - 22) ** 1.6 + 0.045 * y + 0.0016 * Math.max(0, y - 20) ** 2 + 0.9 * Math.exp(-(((x + 6 - 0.12 * y) / 4) ** 2)) + 0.7 * Math.exp(-(((x + 22) / 5) ** 2));

/* ---------------- deep beside the rectum, from behind ---------------- */
addTissue("nk-wall", "cyst", { a: [0.41, 0.280, 0.225], b: [0.545, 0.405, 0.325], c: [0.42, 0.035, 0.04], under: [0.7, 0.36, 0.26], thin: 0.35, pattern: 0, size: 6, vessels: 1, sheet: 34, relief: [0.07, 0.05, 0.02], rough: 0.32, wet: 1, kPa: 60, ooze: 1.4 });
addTissue("nk-paste", "pus", { a: [0.235, 0.190, 0.120], b: [0.365, 0.310, 0.205], c: [0.16, 0.12, 0.07], pattern: 1, size: 5, relief: [0.14, 0.10, 0.05], rough: 0.62, wet: 0.45, thin: 0.1 });
addTissue("nk-rectum", "bladder", { a: [0.42, 0.135, 0.100], b: [0.555, 0.265, 0.195], c: [0.42, 0.03, 0.04], pattern: 2, size: 2.4, vessels: 0.95, sheet: 34, relief: [0.05, 0.08, 0.03], rough: 0.34, wet: 1, ooze: 1.6 });
addTissue("nk-slough", "areolar", { a: [0.44, 0.195, 0.140], b: [0.58, 0.345, 0.240], c: [0.40, 0.025, 0.03], vessels: 1, sheet: 16, size: 2, relief: [0.13, 0.15, 0.06], wet: 1, ooze: 0.7 });
export const cheekTop: Top = (x, y) => 30 * (Math.sqrt(Math.max(0, 1 - ((x - 42) / 150) ** 2 - ((y + 4) / 200) ** 2)) - 1) + 3 - 8 * Math.exp(-(Math.max(0, x + 76) / 16)) + 7 * Math.exp(-(((x - 8) / 40) ** 2) - ((y - 2) / 46) ** 2);
/**
 * A gourd-shaped cyst from the fossa beside the anus, past the tip of the coccyx, up in front of the sacrum. Lying prone: the head is up, the cleft at the left.
 * Wounds "wound", "mouth" (in the wall), "mend" (the same, in the emptied sac); regions "over", "inner", "outer", "tip", "paste", "rectal"; volumes "cyst", then "slack"; margin "sac".
 */
export function pelvicCyst(): FieldSpec {
  const top = cheekTop, FAT = 21, path: [number, number][] = [[-7, -46], [2, -26], [6, 0], [4, 28], [-6, 54]], line = path.map(([x, y]): V3 => [x, y, top(x, y)]);
  const low: V3 = [10, -10, -56], up: V3 = [-4, 58, -84], full = rough(blend(13, ellipsoid(low, [38, 47, 34]), ellipsoid(up, [35, 37, 33])), 1.2, 15, 3), coccyx = rough(blend(4, ellipsoid([-25, 62, -42], [9.5, 11, 7]), ellipsoid([-22, 47, -46], [7, 8, 5.6]), ellipsoid([-19.5, 36, -50.5], [5, 6.4, 4.6]), ellipsoid([-30, 80, -38], [15, 13, 8])), 0.5, 4, 2);
  const slack0 = rough(blend(12, ellipsoid([6, -10, -69], [28, 37, 18]), ellipsoid([-4, 44, -82], [29, 32, 21])), 3.0, 9, 5);
  const rectum: V3[] = [[-38, -84, -52], [-38, -40, -60], [-35, 0, -70], [-30, 38, -82], [-20, 74, -100], [-8, 104, -112]], rec = rough(tube(rectum, (u) => 17 * (1 + 0.05 * Math.sin(u * 26))), 0.7, 10, 4), gourd = cut(full, union(grow(coccyx, 1), grow(rec, 1.6)), 4), slack = cut(slack0, union(grow(coccyx, 1.4), grow(rec, 2.6)), 3);
  const nvb: V3[] = [[34, 96, -97], [37, 54, -91], [37, 12, -83], [29, -32, -79], [13, -62, -70]], shift = (d: V3) => nvb.map((p): V3 => add(p, d)), bundle = tube(nvb, 5.2);
  const shell = grow(full, 3.4), film = cut(rough(shell, 0.7, 6, 8), union(grow(gourd, 0.1), grow(rec, 0.1), grow(coccyx, 0.1), bundle)), well: Sdf = (x, y, z) => Math.max(oval(4, 8, 37, 53, 2.6)(x, y, z) + 0.16 * (z + 20) * -1, -78 - z), hollow: Sdf = ((h: Sdf): Sdf => (x, y, z) => Math.max(h(x, y, z), -106 - z + 3 * fbm3(x / 12, y / 12, 4, 2)))(blend(6, union(shell, grow(slack0, 2)), well)), wavy = (a: number, b: number, k: number): number => 9 * fbm3(a / 11, b / 11, k, 2);
  const plane = cut(rough(both(cut(grow(slack, 4.4), grow(slack, 0.15)), (_x, _y, z) => -96 - z), 0.9, 5, 3), union(grow(rec, 0.05), grow(coccyx, 0.1), bundle));
  const block = rough((x, y, z) => Math.max(top(x, y) - FAT - 1 - z > 0 ? -99 : z - top(x, y) + FAT + 1, -118 - z, -hollow(x, y, z)) * 0.9, 0.6, 9, 6), glut: Sdf = (x, y, z) => 0.62 * x + 0.5 * y - 34 - 0.15 * (z + 40) + 4 * fbm3(x / 16, y / 16, 3, 2);
  const mouth = [-12, -4, 4, 12].map((k): V3 => [9 + 0.12 * k, -8 + k, -20]), mend = [-12, -4, 4, 12].map((k): V3 => [6 + 0.1 * k, -8 + k, -40]);
  return {
    ...look(150, 142, [2, 4, -30], 0.10, 0.03),
    volumes: [
      { id: "skin", name: n("the skin and fat of the right buttock", "右臀部皮肤与皮下脂肪"), solid: rough(under(top, 0, FAT), 0.25, 12, 2), lo: [-84, -80, -58], hi: [104, 88, 14], h: 1.7, layers: [{ kind: "nk-skin", in: down(top, 2.4) }, { kind: "nk-dermis", in: down(top, 3.8) }, { kind: "nk-fat" }] },
      { id: "around", name: n("the fat of the fossa and the gluteus", "坐骨直肠窝脂肪与臀大肌"), solid: cut(block, union(rec, coccyx, bundle)), lo: [-78, -80, -120], hi: [92, 108, -12], h: 2.5, moves: 0.4, still: true, fibre: [0.75, -0.6, 0], layers: [{ kind: "nk-muscle", in: (x, y, z) => -glut(x, y, z) }, { kind: "nk-slough", in: (x, y, z) => Math.max(hollow(x, y, z) - 3.4, 4.5 * fbm3(x / 13, y / 13, z / 13, 2) - 0.7) }, { kind: "nk-fat" }] },
      { id: "film", name: n("the plane on the cyst wall", "囊壁外疏松间隙"), solid: film, lo: [-46, -64, -96], hi: [54, 98, -10], h: 1.5, loose: true, layers: [{ kind: "nk-fat", in: (x, y, z) => 5 * fbm3(x / 10, y / 10, z / 10, 2) + 0.7 }, { kind: "nk-film" }] },
      { id: "cyst", name: n("the cyst", "囊肿"), solid: gourd, lo: [-42, -60, -120], hi: [50, 98, -14], h: 1.6, layers: [{ kind: "nk-wall", to: 3.4 }, { kind: "nk-paste" }] },
      { id: "plane", name: n("the plane between the sac and the rectum", "囊壁与直肠壁之间间隙"), hidden: true, solid: plane, lo: [-44, -54, -96], hi: [42, 80, -40], h: 1.25, loose: true, layers: [{ kind: "nk-film" }] },
      { id: "slack", name: n("the emptied sac", "减压后的囊壁"), hidden: true, solid: slack, lo: [-40, -52, -108], hi: [40, 80, -44], h: 1.3, layers: [{ kind: "nk-wall", to: 3 }, { kind: "nk-paste" }] },
      { id: "rectum", name: n("the right wall of the rectum", "右侧直肠壁"), solid: rec, lo: [-68, -80, -120], hi: [6, 108, -30], h: 1.8, critical: true, moves: 0.5, fibre: [0.05, 1, -0.2], layers: [{ kind: "nk-rectum" }] },
      { id: "coccyx", name: n("the coccyx", "尾骨"), solid: coccyx, lo: [-48, 26, -58], hi: [-10, 96, -26], h: 1.2, moves: 0, still: true, layers: [{ kind: "periosteum", to: 1.2 }, { kind: "cancellous" }] },
    ],
    tubes: [
      { id: "nerve", name: n("the pudendal nerve", "阴部神经"), kind: "nk-nerve", pts: shift([2.6, 0, 1]), r: 1.7, critical: true, moves: 0.4 }, { id: "artery", name: n("the internal pudendal artery", "阴部内动脉"), kind: "nk-artery", pts: shift([-1.6, 0, 1.6]), r: 1.6, flow: "artery", critical: true, moves: 0.4 }, { id: "vein", name: n("its vein", "阴部内静脉"), kind: "nk-vein", pts: shift([-0.4, 0, -2]), r: 2.1, flow: "vein", critical: true, moves: 0.4 },
    ],
    slits: [
      { id: "wound", name: n("a curved cut, 10 cm, outside the sphincter", "括约肌外侧弧形纵切口，长约10 cm"), path: line, out: [0, 0, 1], depth: FAT + 1.6, max: 72, in: ["skin"], thread: "nylon" },
      { id: "mouth", name: n("a small opening in the wall of the cyst", "囊壁切口"), path: mouth, out: [0, 0, 1], depth: 6, max: 17, in: ["cyst"], spring: 0.95, thread: "vicryl" },
      { id: "mend", name: n("the opening in the wall", "囊壁切口"), path: mend, out: [0, 0, 1], depth: 4.6, max: 9, in: ["slack"], open: true, thread: "vicryl" },
    ],
    regions: {
      over: { in: "film", region: (x, y, z) => Math.max(oval(7, 2, 31, 47, 2.4)(x, y, z), -44 - z), lo: [-24, -45, -44], hi: [38, 49, -10], name: n("the front of the cyst", "囊壁浅面") },
      inner: { in: "film", region: (x, y, z) => Math.max(x + 4 + wavy(y, z, 1), Math.abs(y) - 46 + wavy(x, z, 2), -76 - z, z + 24), lo: [-44, -48, -76], hi: [-4, 48, -24], name: n("the inner side of the cyst, towards the coccyx and rectum", "囊壁内侧（尾骨及直肠侧）") },
      outer: { in: "film", region: (x, y, z) => Math.max(14 - x + wavy(y, z, 3), Math.abs(y) - 46 + wavy(x, z, 4), -76 - z, z + 24), lo: [10, -48, -76], hi: [52, 48, -24], name: n("the outer side, down towards the pubis", "囊壁外侧（向耻骨后方）") },
      paste: { in: "cyst", region: capsule([9, -17, -42], [10, 1, -42], 12.5), lo: [-4, -30, -55], hi: [23, 14, -29], name: n("the grey-brown paste", "灰褐色膏状内容物") },
      rectal: { in: "plane", region: (x, y, z) => Math.max(x - 2 + wavy(y, z, 5), -90 - z), lo: [-42, -54, -90], hi: [7, 80, -44], name: n("the plane between the sac and the rectum, on the sac", "囊壁与直肠壁之间（紧贴囊壁）") },
      high: { in: "plane", region: (x, y, z) => Math.max(2 - x - wavy(y, z, 5), -88 - z), lo: [-4, -54, -88], hi: [42, 80, -44], name: n("the top and outer side of the sac", "囊顶及外侧") },
    },
    margins: [{ id: "sac", in: "slack", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], width: 1.4, name: n("the cyst, whole", "完整囊肿"), along: [[-11, 30], [-11, 41], [-9, 52], [-5, 61], [2, 66], [10, 64], [16, 57], [20, 47]].map(([x, y]): V3 => [x, y, faceOf(slack, -30, -110)(x, y) - 1]) }],
    props: [
      { id: "packA", name: n("a wet pack round the wound", "切口保护湿纱垫"), model: "nk-wetpack", at: [-52, -6, 1.5], dir: [-0.16, 0, 1], up: [0, 1, 0], size: 40, args: { h: 104, seed: 2 } }, { id: "packB", name: n("a second pack", "另一侧湿纱垫"), model: "nk-wetpack", at: [67, -4, 7], dir: [0.10, 0, 1], up: [0, 1, 0], size: 40, args: { h: 104, seed: 5 } },
      { id: "drain", name: n("the suction drain", "负压引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 2.6, args: { along: [[66, -72, 1], [58, -60, -4], [48, -50, -22], [36, -36, -52], [18, -10, -80], [2, 24, -92], [-4, 52, -94]] as V3[], mat: "clear" } },
    ],
    spots: { cyst: [8, 0, -20], neck: [-14, 38, -52], coccyx: [-20, 40, -46], low: [14, -44, -44], paste: [9, -8, -30], rectum: [-20, 8, -62], rectum2: [-16, 34, -72], bundle: [37, 8, -80], bed: [4, 10, -96], apex: [-6, 62, -74], bleed: [-14, 10, -60] },
    lo: [-72, -72, -118], hi: [86, 98, 14], drape: { shape: "slot", w: 146, h: 136, z: -14 }, breathes: [0, 0, 0.5],
  };
}
Object.assign(MATS, { nkWet: { c: [0.46, 0.44, 0.40], metal: 0, rough: 0.85, coat: 0.15 } });
/** A folded wet pack, S wide and h long. */
addProp("nk-wetpack", (S, a) => { const h = num(a, "h", S * 2), sd = num(a, "seed", 1), f = (u: number, v: number): V3 => { const x = (u - 0.5) * S * (1 + 0.06 * noise3(v * 4, sd, 1)), y = (v - 0.5) * h * (1 + 0.04 * noise3(u * 3, sd, 2)), e = Math.min(1, 9 * (0.5 - Math.max(Math.abs(u - 0.5), Math.abs(v - 0.5)))); return [x, y, 5 * Math.sqrt(Math.max(0, e)) + 1.6 * noise3(x * 0.07 + sd, y * 0.045, 2) + 0.9 * Math.abs(noise3(x * 0.2, y * 0.06 + sd, 5)) + 0.3 * noise3(x * 0.7, y * 0.7, 1)]; }; return { parts: [P(sheet(f, 50, 90), "nkWet"), P(bar(Array.from({ length: 30 }, (_, i) => add(f(0.14, 0.02 + (0.96 * i) / 29), [0, 0, 0.4])), 0.5, { seg: 5, rings: 60 }), "blue")] }; });

/* ---------------- the lower jaw from the side and below ---------------- */
addTissue("nk-platysma", "muscle", { a: [0.36, 0.085, 0.060], b: [0.50, 0.170, 0.120], c: [0.46, 0.22, 0.17], size: 1.0, vessels: 0.4, sheet: 18, relief: [0.03, 0.10, 0.04], wet: 1 });
addTissue("nk-cuff", "muscle", { a: [0.30, 0.070, 0.050], b: [0.45, 0.150, 0.105], c: [0.48, 0.27, 0.20], size: 1.3, vessels: 0.6, sheet: 14, relief: [0.09, 0.13, 0.05], rough: 0.36, wet: 1, ooze: 2.4 });
addTissue("nk-oldscar", "scar", { a: [0.48, 0.300, 0.245], b: [0.61, 0.450, 0.375], c: [0.42, 0.05, 0.05], vessels: 0.75, sheet: 13, size: 2.2, relief: [0.09, 0.16, 0.06], rough: 0.36, wet: 1, ooze: 1.4 });
addTissue("nk-gland", "parotid", { a: [0.46, 0.250, 0.165], b: [0.60, 0.395, 0.275], c: [0.40, 0.06, 0.05], size: 3.2, vessels: 0.6, sheet: 16, relief: [0.22, 0.12, 0.04], rough: 0.36, wet: 1 });
Object.assign(MATS, { nkGuide: { c: [0.40, 0.47, 0.50], metal: 0, rough: 0.45, coat: 0.35 }, nkMeat: { c: [0.36, 0.095, 0.065], metal: 0, rough: 0.35, coat: 0.7 }, nkRed: { c: [0.46, 0.13, 0.10], metal: 0, rough: 0.3, coat: 0.8 }, nkBlue: { c: [0.20, 0.09, 0.16], metal: 0, rough: 0.3, coat: 0.8 } });
/** A bar of bone from place to place: `h` half its height (y), `d` half its depth, a ridge along it like a fibula's. Sharp turns are mitred. */
export const beam = (pts: V3[], h: number, d: number, r = 2.4): Sdf => { const seg = pts.slice(1).map((b, i) => { const a = pts[i], t = norm(sub(b, a)), s = norm(cross(t, [0, 1, 0])), u = cross(s, t); return { a, t, s, u, L: dist(a, b), first: i === 0, last: i === pts.length - 2 }; }); return (x, y, z) => { let m = 1e9; for (const g of seg) { const q: V3 = [x - g.a[0], y - g.a[1], z - g.a[2]], l = dot(q, g.t), v = dot(q, g.u), w = dot(q, g.s), e = Math.max(g.first ? -l : -l - d, l - g.L - (g.last ? 0 : d)), hh = h - 1.1 * smooth(0, d, Math.abs(w)) - r, dd = d - 1.6 * smooth(0, h, Math.abs(v + 1)) - r, a = Math.max(0, Math.abs(v) - hh), b = Math.max(0, Math.abs(w) - dd); m = Math.min(m, Math.max(Math.hypot(a, b) + Math.min(0, Math.max(Math.abs(v) - hh, Math.abs(w) - dd)) - r, e)); } return m; }; };
/** Places over a flat cut through a bone: at `at`, spread along `u` and `v`, only where it is bone. */
export const across = (s: Sdf, at: V3, u: V3, v: V3, U: [number, number], V: [number, number], step = 1.5): V3[] => { const out: V3[] = []; for (let a = U[0]; a <= U[1]; a += step) for (let b = V[0]; b <= V[1]; b += step) { const p = mad(mad(at, u, a), v, b); if (s(...p) < -0.15) out.push(p); } return out; };
/** Turn a screw out of a plate and take it away. */
export const outScrew = (id: string, at: V3, say?: Goal["say"], then?: Goal["then"]): Goal => ({ do: "hold", at, tool: "driver", s: 0.8, cue: "ratchet", first: (t) => { t.field.props.get(id)!.goalPhase = 0.35; }, then: (t) => { t.field.show(id, false); then?.(t); }, ...(say ? { say } : {}) });
/** Lift a thing off and away: needs a second prop `id`-off with its place outside the picture. */
export const liftOff = (p: PropSpec, to: V3): PropSpec => ({ ...p, id: `${p.id}-off`, at: to, shown: false });
export const lifted = (id: string, from: V3, say: Goal["say"], then?: (t: Theatre) => void): Goal => ({ do: "place", prop: `${id}-off`, tol: 9, from, tool: "clamp-forceps", say, first: (t) => { const q = t.field.props.get(`${id}-off`)!; t.field.show(id, false); q.phase = q.goalPhase = 1; }, then: (t) => { t.field.show(`${id}-off`, false); then?.(t); } });
addTool("nk-fine-saw", "saw", "Fine saw", "微型骨锯", { r: 4.6, takes: ["bone", "tough"], speed: 12, model: "piezo", sound: "saw" });
/** A bone distractor that lies on the face of the bone: +y the way it lengthens. `part`: all, base (foot, barrel, rod) or top (the foot that travels). */
addProp("nk-distractor", (S, a) => {
  const part = (a.part as string) ?? "all", up = num(a, "upY", 5), dn = num(a, "dnY", -5), rodTo = (a.rod as V3[]) ?? [[0, -14, 5], [0, -24, 12], [0, -34, 20]], parts: Part[] = [], X = S;
  const foot = (y: number, k: 1 | -1): void => { const w = X * 1.0, hx = X * 0.72; parts.push(P(join(put(block(w * 2.1, 3.6, 1.0, 0.45), [0, y, 0.5]), ...[1, -1].map((s) => put(rod(2.35, 0, 1.0, 22), [s * hx, y, 0])), put(block(5, 5.5, 1.3, 0.5), [0, y - k * 1.6, 0.8])), "nkTi")); parts.push(P(join(...[1, -1].map((s) => put(ringOf(1.35, 0.3, 20), [s * hx, y, 1.05]))), "satin"), P(join(...[1, -1].map((s) => put(rod(1.15, 0, 0.04, 16), [s * hx, y, 1.02]))), "black")); };
  if (part !== "base") { foot(up, 1); parts.push(P(put(block(4.6, 4.2, 4.6, 0.7), [0, up - 0.5, 3.1]), "nkTi")); }
  if (part !== "top") {
    foot(dn, -1);
    const Z = 3.3, thread: V3[] = Array.from({ length: 220 }, (_, i) => [Math.cos(i * 0.6) * 1.05, up + 3 - (i / 219) * (up - dn + 1), Z + Math.sin(i * 0.6) * 1.05]);
    parts.push(P(join(bar([[0, up + 3.4, Z], [0, dn, Z]], 1.0, { seg: 14 }), bar(thread, 0.22, { seg: 5, rings: 440 }), put(block(4.8, 5, 4.4, 0.8), [0, dn, Z - 0.2])), "satin"));
    parts.push(P(join(bar([[0, dn - 1, Z], [0, dn - 6, Z]], 1.9, { seg: 16 }), put(ball(2.1, 16), [0, dn - 7, Z])), "nkTi"));
    const line: V3[] = [[0, dn - 7, Z], ...rodTo], end = rodTo[rodTo.length - 1], prev = rodTo[rodTo.length - 2] ?? line[0], t = norm(sub(end, prev));
    parts.push(P(bar(line, 1.25, { seg: 14, rings: 40 }), "nkSteel"), P(bar([end, mad(end, t, 5)], 1.55, { seg: 6 }), "satin"));
  }
  return { parts, sink: 9 };
});

/* ---------------- the front of the neck, in layers ---------------- */
addTissue("nk-strap", "muscle", { a: [0.325, 0.072, 0.052], b: [0.47, 0.150, 0.108], c: [0.52, 0.30, 0.23], size: 1.25, vessels: 0.4, sheet: 18, relief: [0.03, 0.12, 0.05], wet: 1 });
addTissue("nk-thyroid", "thyroid", { a: [0.32, 0.085, 0.060], b: [0.45, 0.150, 0.105], c: [0.26, 0.015, 0.02], pattern: 0, size: 2.6, vessels: 1, sheet: 11, relief: [0.09, 0.06, 0.02], rough: 0.26, wet: 1, ooze: 4 });
addTissue("nk-gristle", "cartilage", { a: [0.52, 0.440, 0.345], b: [0.635, 0.560, 0.455], c: [0.44, 0.06, 0.05], vessels: 0.35, sheet: 13, size: 4, relief: [0.04, 0.05, 0.03], rough: 0.3, wet: 1 });
addTissue("nk-between", "areolar", { a: [0.46, 0.225, 0.175], b: [0.59, 0.365, 0.290], c: [0.44, 0.03, 0.035], vessels: 0.9, sheet: 8, size: 1, relief: [0.03, 0.08, 0.03], rough: 0.3, wet: 1 });
addTissue("nk-nodes", "mesentery", { oil: 0.3, a: [0.47, 0.205, 0.078], b: [0.615, 0.365, 0.155], c: [0.44, 0.03, 0.025], size: 3, vessels: 0.95, sheet: 15, relief: [0.17, 0.12, 0.04], rough: 0.3, wet: 1, ooze: 1.5 });
addTissue("nk-nodule", "tumour", { a: [0.40, 0.200, 0.150], b: [0.53, 0.325, 0.250], c: [0.40, 0.03, 0.035], under: [0.75, 0.35, 0.28], thin: 0.4, size: 4, vessels: 0.9, sheet: 8, relief: [0.05, 0.05, 0.02], rough: 0.24, wet: 1, ooze: 2 });
addTissue("nk-cancer", "carcinoma", { a: [0.46, 0.270, 0.215], b: [0.61, 0.440, 0.360], c: [0.34, 0.02, 0.025], size: 3.6, vessels: 0.9, sheet: 9, relief: [0.17, 0.17, 0.08], rough: 0.42, wet: 1, ooze: 3 });
addTissue("nk-pharynx", "mucosa", { a: [0.50, 0.165, 0.135], b: [0.63, 0.290, 0.240], c: [0.46, 0.03, 0.04], under: [0.85, 0.3, 0.22], thin: 0.5, size: 2.4, vessels: 1, sheet: 10, relief: [0.03, 0.04, 0.02], rough: 0.2, wet: 1, ooze: 2 });
addTissue("nk-cordband", "tendon", { a: [0.60, 0.510, 0.440], b: [0.70, 0.620, 0.545], c: [0.5, 0.12, 0.1], under: [0.8, 0.5, 0.4], thin: 0.4, size: 1, vessels: 0.15, sheet: 6, relief: [0.01, 0.03, 0.02], rough: 0.2, wet: 1 });
addTissue("nk-para", "parotid", { a: [0.47, 0.225, 0.095], b: [0.60, 0.345, 0.165], c: [0.42, 0.04, 0.03], size: 1.4, vessels: 1, sheet: 4, relief: [0.03, 0.03, 0.02], rough: 0.25, wet: 1 });
Object.assign(MATS, { nkBit: { c: [0.50, 0.26, 0.11], metal: 0, rough: 0.35, coat: 0.7 } });
export const NK = { hyoid: 46, notch: 29, low: 9, cric: -4.5, stern: -66 };
/** The skin of the neck: chin up, the notch above the breast bone below; the patient's right at the left of the picture. z = 0 in the middle. */
export const neckTop: Top = (x, y) => 42 * (Math.sqrt(Math.max(0.03, 1 - (x / 80) ** 2)) - 1) + 0.014 * Math.max(0, y - 60) ** 2 + 4.4 * Math.exp(-((x / 9) ** 2) - ((y - 27) / 12) ** 2) + 2.2 * Math.exp(-(((Math.abs(x) - 30 - 0.36 * (y + 10)) / 8) ** 2)) - 3.6 * Math.exp(-((x / 13) ** 2) - ((y + 60) / 13) ** 2) + 0.5 * Math.sin(y * 0.09 + 1);
const NT = 7.4, sa = (x: number): number => Math.sqrt(x * x + 16) - 4;
/** Thyroid cartilage: two plates meeting in front. */
const plates3: Sdf = (x, y, z) => { const a = Math.abs(x), ap = -13.6 - 0.16 * Math.max(0, 27 - y), d = Math.abs(0.70 * sa(x) + 0.72 * (z - ap)) - 1.35, upE = NK.notch + 7.5 * smooth(1, 9, a) - 2.2 * smooth(13, 20, a), lowE = NK.low - 1.4 * Math.cos(a * 0.3); return Math.max(d, y - upE, lowE - y, a - 19.8); };
export const thyroidCart: Sdf = blend(1.6, plates3, capsule([18.6, 33, -36], [17.6, 47, -39], 2.0, 1.6), capsule([-18.6, 33, -36], [-17.6, 47, -39], 2.0, 1.6), capsule([18.6, 11, -35], [15.4, 1, -34], 1.9), capsule([-18.6, 11, -35], [-15.4, 1, -34], 1.9));
export const hyoidBone: Sdf = blend(2, box([0, NK.hyoid, -14.2], [10, 3.9, 2.4], 2), ...[1, -1].map((k) => tube([[k * 8, NK.hyoid, -14.6], [k * 16, NK.hyoid + 1, -21], [k * 21, NK.hyoid + 3, -33], [k * 21.5, NK.hyoid + 4, -39]], (u) => 3.1 - 1.2 * u)));
const cricoid: Sdf = (x, y, z) => { const c = z + 27.5, r = Math.hypot(x / 1.02, c), h = 3.2 + 7 * smooth(2, -10, c), m = 3.2 - 3.4 + (h - 3.2) * 0.9; return Math.max(Math.abs(r - 11.2) - 1.9, Math.abs(y + 1 - m) - h); };
const inner: Sdf = blend(5, capsule([0, -6, -28], [0, 14, -28], 9.4, 11), ellipsoid([0, 30, -31], [15, 20, 11.5]), ellipsoid([0, 44, -29], [19, 10, 12]));
export const TR = 10.2, trachAt = (y: number): V3 => [0, y, -26.5 - 0.10 * Math.max(0, -8 - y)], RING = 4.7;
/** The windpipe between two heights, its rings standing out; the back of it soft. */
export const windpipe = (y0: number, y1: number, r = TR, y00 = 0): Sdf => (x, y, z) => { const c = trachAt(y), a = x - c[0], b = z - c[2], d = Math.hypot(a, b * (b < 0 ? 1.12 : 1)) - r - 0.55 * Math.cos(((y - y00) / RING) * 2 * Math.PI) * smooth(-6, -2, b); return Math.max(d, y0 - y, y - y1); };
export const isRing = (x: number, y: number, z: number, y00 = 0): number => Math.max(0.12 - Math.cos(((y - y00) / RING) * 2 * Math.PI), (trachAt(y)[2] - 4.5 - z) * 0.4 + 0 * x);
export const sheath = (k: 1 | -1): Record<"art" | "vein" | "vag" | "acc" | "sln" | "sla" | "rln", V3[]> => ({
  art: [[k * 24, -78, -41], [k * 26, -40, -40], [k * 28, 0, -38.6], [k * 29.5, 26, -37], [k * 30, 40, -36], [k * 33, 60, -37], [k * 36, 84, -41]],
  vein: [[k * 31, -78, -38], [k * 33.5, -40, -36], [k * 36, 0, -34], [k * 38.5, 26, -33], [k * 41, 50, -34], [k * 44, 84, -39]],
  vag: [[k * 27, -78, -44], [k * 30.4, -40, -43], [k * 32.6, 0, -42], [k * 34.4, 30, -41], [k * 37, 60, -42]],
  acc: [[k * 41, 74, -37], [k * 44, 60, -31.5], [k * 50, 46, -30], [k * 56, 36, -29.4], [k * 64, 26, -31]],
  sln: [[k * 31, 56, -40], [k * 26, 44, -34], [k * 20, 38.6, -30], [k * 15, 37, -26.6]], sla: [[k * 30.6, 44, -34], [k * 24.6, 40, -31], [k * 19, 36, -29], [k * 14.4, 34.6, -25.6]],
  rln: [[k * 17, -78, -42], [k * 15.4, -46, -39.6], [k * 14.6, -22, -37.4], [k * 14.8, -6, -35.4], [k * 14.6, 5, -34]],
});
export const scmOf = (k: 1 | -1): Sdf => { const c = new Curve([[k * 66, 92, -32], [k * 60, 58, -27], [k * 53, 20, -24], [k * 42, -18, -19.5], [k * 27, -52, -15], [k * 14, -80, -13]], 24); return rough((x, y, z) => { const q = c.nearest([x, y, z]), t = c.tangent(q.u), p = c.at(q.u), r = sub([x, y, z], p), w: V3 = norm([-t[1], t[0], 0]), a = dot(r, w), o = norm([k * 0.5, 0.05, 0.86]), b = dot(r, o); void t; return (Math.hypot(a / (1.72), b) - 6.2) * 0.72; }, 0.45, 8, k + 3); };
const neckBed: Top = (x, y) => -49 + 9 * smooth(26, 62, Math.abs(x)) + 3.4 * Math.exp(-((x / 12) ** 2)) + 1.5 * fbm3(x / 14, y / 20, 2, 2);
export const laySkin = (top: Top): Layer[] => [{ kind: "nk-skin", in: down(top, 1.9) }, { kind: "nk-dermis", in: down(top, 2.9) }, { kind: "nk-fat", in: down(top, 5.6) }, { kind: "nk-platysma" }];
/** The line of an apron cut: from below the ears down along both sternomastoids, meeting `low` in the middle. */
export const apronAt = (low: number, up: number, half: number): ((x: number) => number) => (x) => low + (up - low) * (Math.abs(x) / half) ** 2.6;
const edgeN = (x: number, z: number, y: number): number => 5 * fbm3(x / 9, z / 11, y * 0.37, 2);
export interface NeckOpts { skinT?: Top; nodes?: { id: string; k: 1 | -1; y: [number, number]; name: [string, string]; big?: V3[] }[]; apron: { low: number; up: number; half: number; hinge: number }; view?: [number, number]; quiet?: (1 | -1)[]; keepOut?: Sdf; strapLow?: number }
/**
 * The front of the neck. Volumes skin, bed, scm-1, scm1, straps, larynx (thyroid cartilage, cricoid and what lies in them), hyoid, node packets `N…` with margins of the same name;
 * tubes art/vein/vag/acc/sln/sla/rln with the side (-1 his right, 1 his left); wound "apron", margin "flap" (freed with `sep`, turned up with `flapUp`).
 */
export function openNeck(o: NeckOpts): FieldSpec & { slits: SlitSpec[]; margins: MarginSpec[]; tubes: TubeSpec[]; props: PropSpec[]; regions: NonNullable<FieldSpec["regions"]>; spots: Record<string, V3> } {
  const top = o.skinT ?? neckTop, line = apronAt(o.apron.low, o.apron.up, o.apron.half), HW = o.apron.half, HY = o.apron.hinge, T = NT;
  const inside: Sdf = (x, y) => Math.max(line(x) - y, Math.abs(x) - HW, y - HY), roof = (d: number): Sdf => (x, y, z) => z - top(x, y) + T + d;
  const S: Record<string, Sdf> = {}; for (const k of [1, -1] as const) S[k] = scmOf(k);
  const pipes = ([1, -1] as const).flatMap((k) => { const s = sheath(k); return [tube(s.art, 4.2), tube(s.vein, 6.4), tube(s.vag, 1.8), tube(s.acc, 1.4)]; }), pipe = union(...pipes);
  const box3 = blend(2, thyroidCart, cricoid, inner), low = o.strapLow ?? -82;
  const strapOf = (k: 1 | -1): Sdf => { const c = (y: number): number => k * (9.6 - 0.02 * (y + 20)), zz = (x: number, y: number): number => (y > 34 ? -10.6 - 0.30 * (y - 34) : -10.6) - 0.012 * (Math.abs(x) - 2) ** 2 - 0.12 * Math.max(0, Math.abs(x) - 12); return (x, y, z) => { const a = Math.max(0, Math.abs(x - c(y)) - 6.6), b = z - zz(x, y); return Math.max((Math.hypot(a, b * 1.0) - 2.3) * 0.85, y - NK.hyoid + 0.6, low - y); }; };
  const straps = cut(rough(union(strapOf(1), strapOf(-1), tube([[17, NK.hyoid - 1, -17], [27, 20, -17.6], [40, -14, -20], [52, -46, -26]], 2.6), tube([[-17, NK.hyoid - 1, -17], [-27, 20, -17.6], [-40, -14, -20], [-52, -46, -26]], 2.6)), 0.3, 5, 9), union(S[1], S[-1]));
  const bed = cut(rough((x, y, z) => Math.max(z - Math.min(neckBed(x, y), top(x, y) - T - 1), -72 - z) * 0.85, 0.6, 7, 4), union(...pipes.map((p) => grow(p, -1.2))));
  const jawM = rough(union(ellipsoid([36, 66, -21], [17, 10, 9]), ellipsoid([-36, 66, -21], [17, 10, 9])), 1.4, 6, 5), chin = rough(union(tube([[5, 50, -13], [9, 92, -9]], 5.6), tube([[-5, 50, -13], [-9, 92, -9]], 5.6)), 0.4, 6, 2);
  const packs = (o.nodes ?? []).map((q, i): { v: VolSpec; m: MarginSpec } => {
    const k = q.k, [y0, y1] = q.y, nods = union(...(q.big ?? []).map((c) => rough(ellipsoid(c, [7, 8.6, 6]), 0.5, 5, i)), ...[0, 1, 2, 3].map((j) => ellipsoid([k * (30 + 7 * ((j * 7) % 3)), y0 + ((y1 - y0) * (j + 0.5)) / 4, -27 - 2 * (j % 2)], [3.4, 4.6, 3.2])));
    const s0: Sdf = (x, y, z) => { const a = k * x; return Math.max(23.5 + 2.5 * fbm3(y / 9, z / 9, i, 2) - a, a - 62, y0 + edgeN(x, z, y0) - y, y - y1 - edgeN(x, z, y1), z - (-20.5 - 0.17 * (a - 24) + 4.2 * fbm3(x / 12, y / 12, 3, 2)), neckBed(x, y) + 0.5 - z); };
    const solid = cut(rough(blend(3, s0, nods), 0.9, 6, 3), union(grow(pipe, 0.5), grow(S[k], 0.4), grow(box3, 0.6), grow(straps, 0.4), jawM, ...(o.keepOut ? [grow(o.keepOut, 0.4)] : [])));
    const face = faceOf(solid, 0, -60), along: V3[] = []; for (let y = y0 + 3; y < y1 - 1; y += 4.4) for (const a of [27, 32, 37, 42, 47]) { const z = face(k * a, y); if (z > -50) { const zz = faceOf(union(pipe, (x, yy, z2) => z2 - neckBed(x, yy)), 0, -70)(k * a, y); along.push([k * a, y, Math.min(z - 1.5, zz + 1.2)]); } }
    return { v: { id: q.id, name: n(...q.name), solid, lo: [k > 0 ? 18 : -64, y0 - 4, -50], hi: [k > 0 ? 64 : -18, y1 + 4, -10], h: 1.15, moves: 0.3, loose: true, layers: [{ kind: "nk-nodule", in: nods }, { kind: "nk-nodes" }] }, m: { id: q.id, in: q.id, region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], width: 2.2, name: n(...q.name), along } };
  });
  const apron = Array.from({ length: 21 }, (_, i): V3 => { const s = (i / 20) * 2 - 1, x = HW * Math.sign(s) * Math.abs(s) ** 0.72, y = line(x); return [x, y, top(x, y)]; });
  const tubes = ([-1, 1] as const).flatMap((k): TubeSpec[] => { const s = sheath(k), w = k < 0 ? "right" : "left", z = k < 0 ? "右侧" : "左侧", t = (id: string, name: [string, string], kind: string, pts: V3[], r: number, flow?: TubeSpec["flow"]): TubeSpec => ({ id: `${id}${k}`, name: n(`the ${w} ${name[0]}`, `${z}${name[1]}`), kind, pts, r, critical: true, moves: 0.2, ...(flow ? { flow } : {}) }); return [
    t("art", ["common carotid artery", "颈总动脉"], "nk-artery", s.art, 3.8, "artery"), t("vein", ["internal jugular vein", "颈内静脉"], "nk-vein", s.vein, 5.8, "vein"), t("vag", ["vagus nerve", "迷走神经"], "nk-nerve", s.vag, 1.45), t("acc", ["accessory nerve", "副神经"], "nk-nerve", s.acc, 1.05), t("sln", ["superior laryngeal nerve", "喉上神经"], "nk-nerve", s.sln, 0.75), t("sla", ["superior laryngeal artery", "喉上动脉"], "nk-artery", s.sla, 0.85, "artery"), t("rln", ["recurrent laryngeal nerve", "喉返神经"], "nk-nerve", s.rln, 0.85),
  ]; });
  const flapPts: V3[] = []; for (let y = o.apron.low + 6; y < HY - 4; y += 9) for (let x = -HW + 7; x <= HW - 7; x += 9.6) if (inside(x, y, 0) < -4) flapPts.push([x, y, top(x, y) - T + 0.4]);
  const L3: Layer[] = [{ kind: "nk-gristle", in: union((x, y, z) => thyroidCart(x, y, z) - 0.3, (x, y, z) => cricoid(x, y, z) - 0.2) }, { kind: "nk-strap", in: (x, y, z) => Math.max(y - 9, -3 - y, 4 - Math.abs(x), -17 - z - 9) }, { kind: "nk-fascia" }], see = o.view ?? [2, 4];
  return {
    ...look(172, 158, [see[0], see[1], -22], 0.13),
    volumes: [
      { id: "skin", name: n("the skin and platysma of the neck", "颈部皮肤与颈阔肌"), solid: rough(under(top, 0, T), 0.22, 10, 2), lo: [-79, -92, -52], hi: [79, 96, 24], h: 1.8, layers: laySkin(top), fibre: [0.2, 1, 0] },
      { id: "bed", name: n("the deep muscles of the neck", "颈深部肌群"), solid: bed, lo: [-80, -92, -74], hi: [80, 96, -28], h: 2.3, still: true, moves: 0.1, fibre: [0.2, 1, 0], layers: [{ kind: "nk-fat", in: (x, y) => 6 * fbm3(x / 12, y / 10, 3, 3) + 2.6 }, { kind: "nk-between", in: (x, y, z) => 4 * fbm3(x / 9, y / 26, z / 9, 3) - 0.5 }, { kind: "nk-strap" }] },
      ...([-1, 1] as const).map((k): VolSpec => ({ id: `scm${k}`, name: n(`the ${k < 0 ? "right" : "left"} sternomastoid`, `${k < 0 ? "右" : "左"}侧胸锁乳突肌`), solid: both(S[k], roof(0.6)), lo: [k > 0 ? 2 : -80, -92, -46], hi: [k > 0 ? 80 : -2, 96, -4], h: 1.5, moves: 0.2, fibre: [k * -0.36, -1, 0], layers: [{ kind: "nk-fascia", in: (x, y, z) => Math.max(-S[k](x, y, z) - 0.7, 3.4 * fbm3(x / 6, y / 24, z / 6, 2) - 0.2) }, { kind: "nk-strap" }] })),
      { id: "straps", name: n("the strap muscles", "带状肌"), solid: both(straps, roof(0.5)), lo: [-58, -84, -34], hi: [58, 48, -5], h: 1.1, moves: 0.3, fibre: [0, 1, 0], layers: [{ kind: "nk-fascia", in: (x, y, z) => 3 * fbm3(x / 4, y / 24, z / 5, 2) - 0.35 }, { kind: "nk-strap" }] },
      { id: "larynx", name: n("the larynx", "喉"), solid: rough(box3, 0.25, 5, 7), lo: [-24, -8, -46], hi: [24, 56, -9], h: 0.98, moves: 0.3, critical: true, layers: L3 },
      { id: "hyoid", name: n("the hyoid bone", "舌骨"), solid: rough(hyoidBone, 0.25, 5, 4), lo: [-26, 38, -44], hi: [26, 54, -9], h: 0.9, moves: 0.3, layers: [{ kind: "nk-bone", to: 1.3 }, { kind: "cancellous" }] },
      { id: "above", name: n("the muscles under the chin and the submandibular glands", "舌骨上肌群及下颌下腺"), solid: both(cut(union(jawM, chin), grow(hyoidBone, 0.1)), roof(0.6)), lo: [-56, 42, -32], hi: [56, 94, 0], h: 1.5, moves: 0.2, still: true, fibre: [0.05, 1, 0], layers: [{ kind: "nk-gland", in: (x) => 18.5 - Math.abs(x) }, { kind: "nk-strap" }] },
      ...packs.map((p) => p.v),
    ],
    tubes, slits: [{ id: "apron", name: n("the apron cut", "围裙式切口"), path: apron, out: [0, 0, 1], depth: T + 2.4, max: 5, in: ["skin"], spring: 0.5, thread: "staples" }],
    margins: [{ id: "flap", in: "skin", region: inside, lo: [-HW - 1, o.apron.low - 2, -50], hi: [HW + 1, HY + 1, 20], width: 1.6, name: n("the skin flap with platysma", "颈阔肌皮瓣"), along: flapPts }, ...packs.map((p) => p.m)],
    props: [], regions: {}, spots: { carotidR: [-28, 8, -34], carotidL: [28, 8, -34], accR: [-50, 46, -29], accL: [50, 46, -29], veinR: [-37, 14, -28], veinL: [37, 14, -28], vagR: [-33, -6, -40], vagL: [33, -6, -40], slnR: [-20, 38, -29], slnL: [20, 38, -29], rlnR: [-14.6, -14, -36], rlnL: [14.6, -14, -36], bleedR: [-40, 20, -34], bleedL: [40, 20, -34], bed: [0, 0, -20], cart: [0, 20, -12] },
    lo: [-74, -84, -60], hi: [74, 90, 20], drape: { shape: "slot", w: 150, h: 156, z: -30 }, breathes: [0, 0, 0.2],
  };
}
/** The neck closed again: the same skin with the apron cut in it, to be sewn (wound "apron2"). */
export const sewnSkin = (o: NeckOpts["apron"], top: Top = neckTop): { v: VolSpec; s: SlitSpec } => { const line = apronAt(o.low, o.up, o.half), path = Array.from({ length: 21 }, (_, i): V3 => { const s = (i / 20) * 2 - 1, x = o.half * Math.sign(s) * Math.abs(s) ** 0.72, y = line(x); return [x, y, top(x, y)]; }); return { v: { id: "sewn", name: n("the skin of the neck, laid back", "复位后的颈部皮肤"), hidden: true, solid: rough(under(top, 0, NT), 0.22, 10, 2), lo: [-79, -92, -52], hi: [79, 96, 24], h: 1.8, layers: laySkin(top), fibre: [0.2, 1, 0] }, s: { id: "apron2", name: n("the edge of the flap", "皮瓣切缘"), path, out: [0, 0, 1], depth: NT + 1, max: 5, in: ["sewn"], open: true, thread: "nylon" } }; };
/** The flap goes back down: the turned piece makes way for the whole skin. */
export const layBack = (t: Theatre): void => { settle(t, "flap", ["skin"], ["sewn"]); };
/** A cuffed tube through the front of the windpipe: `at` the skin, `hole` in the windpipe. */
export const trachTube = (id: string, at: V3, hole: V3, o: { down?: number; key?: string } = {}): PropSpec => ownProp(id, ["the cuffed tracheostomy tube", "带气囊气管切开套管"], () => {
  const c = trachAt(hole[1] - 16), w: V3[] = [[at[0], at[1] - 1, at[2] + 13], [at[0], at[1], at[2] + 2], [hole[0], hole[1] - 1, hole[2] + 1], [c[0], hole[1] - 14, c[2]], [c[0], hole[1] - 40, c[2] - 3]];
  const flange = sheet((u, v): V3 => { const x = (u - 0.5) * 48, e = Math.abs(u - 0.5) * 2, y = (v - 0.5) * (17 - 7 * e * e); return [at[0] + x, at[1] + y, at[2] + 3.2 - 7 * e * e + (v < 0.03 || v > 0.97 || e > 0.97 ? -1 : 0)]; }, 40, 14), tie = (k: 1 | -1): Shape => bar(Array.from({ length: 12 }, (_, i): V3 => { const u = i / 11, x = at[0] + k * (21 + 60 * u); return [x, at[1] + 10 * u, neckTop(x, at[1] + 10 * u) + 1.2]; }), 2.6, { seg: 8, flat: 0.25, up: [0, 0, 1] });
  return [P(bar(w, 4.3, { seg: 18, rings: 60 }), "white"), P(flange, "white"), P(join(put(rod(7.4, 0, 13, 26), [at[0], at[1] - 1, at[2] + 11], [0.12, 0, 0]), bar([[at[0], at[1] - 3, at[2] + 23], [at[0] + 3, at[1] - 16, at[2] + 28], [at[0] + 14, at[1] - 40, at[2] + 20], [at[0] + 30, at[1] - 76, at[2] + 8]], 7.2, { seg: 20, rings: 60 })), "clear"), P(join(tie(1), tie(-1)), "nkTape"), P(bar([[at[0] - 6, at[1] + 2, at[2] + 4], [at[0] - 18, at[1] - 10, at[2] + 6], [at[0] - 26, at[1] - 26, at[2] + 4]], 0.8, { seg: 7 }), "clear"), P(put(ball(3.4, 16), [at[0] - 27, at[1] - 28, at[2] + 4], [0, 0, 0]), "blue")];
}, { args: { key: o.key ?? "" } });
/** Turn the freed apron flap up over the chin. */
export const flapUp = (hinge: number, top: Top = neckTop, say?: Goal["say"], then?: Goal["then"]): Goal => ({ do: "flap", margin: "flap", turn: 2.5, first: (t) => { t.pieceOf("flap").hinge = { at: [0, hinge - 1, top(0, hinge) - NT], along: [-1, 0, 0], up: [0, 0, 1], length: 12 }; }, ...(say ? { say } : {}), ...(then ? { then } : {}) });
