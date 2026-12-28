/**
 * Skin and what lies under it, shaped like the part of the body it belongs to: buttock and thigh, lower leg and sole, face with
 * nose, lids and lips, breast and chest, belly. Flaps with their fat and vessels, grafts, ulcers and tumours in the skin.
 * A body surface is a height over the picture (`Land`): `z` the skin, `d` the depth under it, `at(x, y, d)` a place `d` mm down.
 */
import type { FieldSpec, MarginSpec, Name, PropSpec, SlitSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3, seeded } from "../core/noise.ts";
import { ball, bar, block, join, lathe, plate, put, ringOf, rod, sheet } from "../view/shape.ts";
import { MATS, type Mat, type Part } from "../view/instruments.ts";
import type { Shape } from "../view/gl.ts";
import { blend, capsule, ellipsoid, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { Volume } from "../core/volume.ts";
import { clamp, cross, Curve, mad, norm, smooth, sub, type V3 } from "../core/vec.ts";
import { addProp } from "../view/props.ts";
import { n } from "../cases/book.ts";
import { auricle, baked, outline, show, vanish, type Dome, type Flat, type P2 } from "./skull.ts";
export { auricle, baked, outline, show, vanish, type Dome, type Flat, type P2 };

/* ---------------- tissues, tools and small things of the table ---------------- */

const mats = MATS as Record<string, (typeof MATS)[Mat]>;
mats.softInk = { c: [0.055, 0.045, 0.30], metal: 0, rough: 0.75, coat: 0 };
mats.softGauze = { c: [0.60, 0.59, 0.55], metal: 0, rough: 0.95, coat: 0 };
mats.softFoil = { c: [0.55, 0.50, 0.38], metal: 0, rough: 0.6, coat: 0.3 };
mats.softHair = { c: [0.030, 0.021, 0.016], metal: 0, rough: 0.55, coat: 0.25 };
mats.softCartilage = { c: [0.52, 0.485, 0.42], metal: 0, rough: 0.3, coat: 0.7 };
mats.softSkinM = { c: [0.54, 0.35, 0.25], metal: 0, rough: 0.55, coat: 0.1 };
mats.softRubber = { c: [0.50, 0.30, 0.10], metal: 0, rough: 0.45, coat: 0.5 };
mats.softSilicone = { c: [0.52, 0.55, 0.56], metal: 0, rough: 0.22, coat: 0.9 };
const M = (s: Shape, m: string): Part => ({ s, m: m as Mat });

addTissue("soft-skin", "skin", { a: [0.50, 0.285, 0.195], b: [0.60, 0.375, 0.268], c: [0.5, 0.17, 0.12], under: [0.85, 0.24, 0.12], size: 1.5 });
addTissue("soft-pale", "skin", { a: [0.53, 0.315, 0.22], b: [0.625, 0.40, 0.29], size: 1.4, thin: 0.55 });
addTissue("soft-red", "skin", { a: [0.50, 0.215, 0.15], b: [0.60, 0.30, 0.21], under: [0.9, 0.16, 0.09], size: 1.5 });
addTissue("soft-dermis", "dermis", { a: [0.50, 0.255, 0.20], b: [0.60, 0.375, 0.305], c: [0.42, 0.04, 0.03], relief: [0.02, 0.06, 0.05], size: 1.1, wet: 0.75 });
addTissue("soft-fat", "fat", { a: [0.372, 0.197, 0.056], b: [0.681, 0.509, 0.159], c: [0.40, 0.024, 0.018], size: 4.2, vessels: 0.45, sheet: 34, relief: [0.20, 0.09, 0.02] });
addTissue("soft-fascia", "fascia", { a: [0.46, 0.30, 0.25], b: [0.60, 0.455, 0.385], c: [0.42, 0.04, 0.035], size: 1.4, vessels: 0.4, sheet: 38, relief: [0.03, 0.07, 0.03], rough: 0.32, wet: 1 });
addTissue("soft-muscle", "muscle", { a: [0.20, 0.026, 0.019], b: [0.33, 0.066, 0.043], size: 2.6, vessels: 0.2, relief: [0.06, 0.16, 0.05] });
addTissue("soft-web", "areolar", { a: [0.46, 0.20, 0.115], b: [0.60, 0.355, 0.215], c: [0.42, 0.03, 0.03], pattern: 0, size: 1.8, vessels: 0.9, sheet: 15, relief: [0.16, 0.16, 0.08], rough: 0.32, wet: 1, thin: 0.7 });
addTissue("soft-film", "areolar", { a: [0.50, 0.255, 0.12], b: [0.62, 0.405, 0.225], c: [0.42, 0.03, 0.025], under: [0.85, 0.35, 0.15], thin: 0.6, pattern: 0, size: 3, vessels: 0.8, sheet: 26, relief: [0.10, 0.10, 0.04], rough: 0.34, wet: 1 });
addTissue("soft-epimysium", "fascia", { a: [0.29, 0.075, 0.054], b: [0.41, 0.17, 0.125], c: [0.40, 0.03, 0.025], under: [0.8, 0.2, 0.12], thin: 0.4, size: 2.2, vessels: 0.7, sheet: 30, relief: [0.05, 0.11, 0.04], rough: 0.34, wet: 1, ooze: 0.3 });
addTissue("soft-vein", "vein", { a: [0.125, 0.040, 0.075], b: [0.225, 0.090, 0.125], under: [0.4, 0.08, 0.15] });
addTissue("soft-artery", "artery", { a: [0.42, 0.075, 0.052], b: [0.57, 0.225, 0.16], under: [0.75, 0.12, 0.07] });
addTissue("soft-wart", "carcinoma", { a: [0.40, 0.115, 0.085], b: [0.60, 0.29, 0.205], c: [0.34, 0.02, 0.02], size: 2.6, vessels: 0.5, sheet: 13, relief: [0.22, 0.16, 0.08], rough: 0.42, wet: 0.85, thin: 0.35 });
addTissue("soft-slough", "pus", { a: [0.46, 0.33, 0.13], b: [0.60, 0.49, 0.25], size: 2.2, relief: [0.10, 0.10, 0.05], wet: 0.9 });
addTissue("soft-dead", "carcinoma", { a: [0.52, 0.37, 0.27], b: [0.66, 0.53, 0.41], c: [0.34, 0.03, 0.03], size: 3, vessels: 0.2, relief: [0.10, 0.08, 0.04], wet: 0.6 });

addTissue("soft-lip", "lip", { a: [0.46, 0.19, 0.145], b: [0.56, 0.275, 0.21], size: 1.1, relief: [0.03, 0.06, 0.02], under: [0.9, 0.22, 0.15], wet: 0.45 });
addTissue("soft-face", "skin", { a: [0.50, 0.29, 0.20], b: [0.59, 0.37, 0.265], size: 1.05, under: [0.9, 0.26, 0.14], thin: 0.55, relief: [0.02, 0.045, 0.045], wet: 0.16 });

addTool("soft-marker", "catheter", "Skin marker", "皮肤标记笔", { model: "probe" });
addTool("soft-doppler", "probe", "Doppler probe", "多普勒探头", { model: "probe" });
addTool("soft-finger", "probe", "Fingertip", "指腹按压", { model: "peanut", r: 2.2 });
addTool("soft-scissors", "elevator", "Dissecting scissors", "解剖剪", { model: "scissors", r: 1.7, sound: "snip" });
addTool("soft-holder", "holder", "Forceps, holding the piece", "组织镊", { model: "forceps" });

/** A line of skin marker (`dash`: broken), drawn as the hand goes along it. */
addProp("soft-line", (r, a, phase) => {
  const c = new Curve(a.along as V3[], 6), k = clamp(phase, 0.012, 1), L = c.length, dash = (a.dash as number) ?? 0, o: Shape[] = [];
  if (!dash) o.push(bar(c.spaced(Math.max(8, Math.round((L * k) / (r * 7)))).map((_, i, l) => c.at((k * i) / (l.length - 1))), r, { seg: 5, flat: 1 }));
  else for (let s = 0; s < L * k; s += dash * 1.7) o.push(bar([c.at(s / L), c.at((s + dash * 0.5) / L), c.at(Math.min(k, (s + dash) / L))], r, { seg: 5, rings: 5 }));
  return { parts: [M(join(...o), (a.mat as string) ?? "softInk")], live: 0.02 };
});
/** Many single hairs: `along` holds root, bend and tip of each. */
addProp("soft-hairs", (r, a) => { const p = a.along as V3[], o: Shape[] = []; for (let i = 0; i + 2 < p.length; i += 3) o.push(bar([p[i], p[i + 1], p[i + 2]], (u) => r * (1 - 0.75 * u), { seg: 4, rings: 5, open: true })); return { parts: [M(join(...o), "softHair")] }; });
/** Gauze lying over a wound, following the skin: `grid` of k × k places, with folds. */
addProp("soft-gauze", (S, a) => {
  const p = a.grid as V3[], k = a.k as number, lift = (a.lift as number) ?? S * 0.03;
  const at = (dz: number, e: number) => (u: number, v: number): V3 => { const U = 0.5 + (u - 0.5) * e, V = 0.5 + (v - 0.5) * e, x = U * (k - 1), y = V * (k - 1), i = Math.min(k - 2, x | 0), j = Math.min(k - 2, y | 0), f = x - i, g = y - j, q = (m: number): number => (p[i + k * j][m] * (1 - f) + p[i + 1 + k * j][m] * f) * (1 - g) + (p[i + k * (j + 1)][m] * (1 - f) + p[i + 1 + k * (j + 1)][m] * f) * g; const X = q(0), Y = q(1); return [X, Y, q(2) + dz + 0.6 * lift * noise3(X / (S * 0.16), Y / (S * 0.05), 3) + 0.25 * lift * noise3(X / (S * 0.03), Y / (S * 0.03), 5)]; };
  return { parts: [M(sheet(at(lift, 1), 44, 36), "softGauze"), M(sheet(at(lift * 2.1, 0.88), 40, 34), "softGauze")] };
});
/** A suction drain: tube with holes in the wound, out through the skin, taped, to its bulb. */
addProp("soft-drain", (r, a, phase) => {
  const c = new Curve(a.along as V3[], 10), k = clamp(phase, 0.03, 1), inside = (a.inside as number) ?? 0.5, pts = Array.from({ length: 44 }, (_, i) => c.at((k * i) / 43)), holes = Array.from({ length: 12 }, (_, i) => c.at(k * inside * (0.04 + i * 0.075)));
  return { parts: [M(bar(pts, r, { seg: 12, rings: 110 }), "softSilicone"), M(join(...holes.map((q) => put(ball(r * 0.36, 8), [q[0], q[1], q[2] + r * 0.82]))), "black")], live: 0.02 };
});
/** A flat strip of rubber drain, drawn in along its way. */
addProp("soft-strip", (w, a, phase) => { const c = new Curve(a.along as V3[], 10), k = clamp(phase, 0.03, 1); return { parts: [M(bar(Array.from({ length: 24 }, (_, i) => c.at((k * i) / 23)), w / 2, { seg: 10, rings: 60, flat: 0.12, up: [0, 0, 1] }), "softRubber")], live: 0.02 }; });
/** Gauze roll tied down with the tails of the stitches. */
addProp("soft-bolster", (S, a) => {
  const w = S, h = (a.h as number) ?? S * 0.7, t = (a.t as number) ?? S * 0.24, f = (u: number, v: number): V3 => { const A = u * 2 * Math.PI, B = (v - 0.5) * Math.PI, c = Math.cos(B) ** 0.6, x = Math.cos(A) * c, y = Math.sin(A) * c, z = Math.sin(B); return [x * w * 0.5 * (1 + 0.05 * noise3(x * 3, y * 3, z * 3)), y * h * 0.5 * (1 + 0.05 * noise3(x * 3 + 5, y * 3, z * 3)), z * t * (1 + 0.16 * noise3(x * 4, y * 4, 2)) * (1 - 0.18 * Math.exp(-((x * 3) ** 2))) + t * 0.75]; };
  const ties = [-0.32, 0, 0.32].map((k) => bar(Array.from({ length: 13 }, (_, i): V3 => { const q = -1 + i / 6; return [k * w + 0.03 * w * q, q * h * 0.56, t * (0.1 + 1.72 * Math.sqrt(Math.max(0, 1 - q * q * 0.94)))]; }), S * 0.011, { seg: 6, rings: 40 })), cross2 = [-0.26, 0.26].map((k) => bar(Array.from({ length: 13 }, (_, i): V3 => { const q = -1 + i / 6; return [q * w * 0.55, k * h, t * (0.1 + 1.72 * Math.sqrt(Math.max(0, 1 - q * q * 0.94)))]; }), S * 0.011, { seg: 6, rings: 40 }));
  const knots = [-0.32, 0, 0.32].map((k) => join(put(ball(S * 0.026, 10), [k * w, 0, t * 1.84]), bar([[k * w, 0, t * 1.84], [k * w + S * 0.07, S * 0.05, t * 1.98], [k * w + S * 0.13, S * 0.04, t * 1.86]], S * 0.009, { seg: 5 }), bar([[k * w, 0, t * 1.84], [k * w - S * 0.05, S * 0.07, t * 1.98], [k * w - S * 0.12, S * 0.10, t * 1.88]], S * 0.009, { seg: 5 })));
  return { parts: [M(sheet(f, 60, 26), "softGauze"), M(join(...ties, ...cross2, ...knots), "black")] };
});

/** A tissue expander: a soft clear bag of ruffled silicone drawn along its way (`along`), full or slack. */
addProp("soft-expander", (S, a, phase) => {
  const way = new Curve(a.along as V3[], 12), full = (a.full as number) ?? 0.28, seed = (a.seed as number) ?? 2, L = (a.length as number) ?? S * 1.1, w = (a.w as number) ?? S * 0.62, k = clamp(phase >= 0.999 && a.still === undefined ? 1 : phase, 0, 1), c = way.at(k * 0.92), t = way.tangent(clamp(k * 0.92, 0.02, 0.98)), l = norm(cross(t, [0, 0, 1])), o = norm(cross(l, t));
  const f = (u: number, v: number): V3 => { const A = (u - 0.5) * 2, B = v * 2 * Math.PI, e = (1 - Math.abs(A) ** 3) ** 0.5, x = A * L * 0.5, y = Math.cos(B) * w * 0.5 * e, z = Math.sin(B) * w * full * e * (0.75 + 0.5 * noise3(x / (S * 0.13), y / (S * 0.10), seed)) + S * 0.035 * noise3(x / (S * 0.08), y / (S * 0.08), seed + 3); return [c[0] + t[0] * x + l[0] * y + o[0] * z, c[1] + t[1] * x + l[1] * y + o[1] * z, c[2] + t[2] * x + l[2] * y + o[2] * z]; };
  return { parts: [M(sheet(f, 40, 48, 1.2), "softSilicone")], live: 0.03 };
});
/** A shape given as a distance, as something to be carried and laid in place: built when first shown. */
const kept = new Map<string, () => Part[]>(), made = new Map<string, Part[]>();
export function solidProp(name: string, f: Sdf, lo: V3, hi: V3, h: number, mat: string): string {
  kept.set(name, () => { const v = new Volume({ id: "mesh", solid: f, lo, hi, h, layers: [{ kind: "bone" }] }), out: Shape[] = []; for (let b = 0; b < v.blocks[0] * v.blocks[1] * v.blocks[2]; b++) { const m = v.mesh(b); if (m && m.index.length) out.push({ pos: m.position, nor: m.normal, idx: m.index }); } return [M(join(...out), mat)]; });
  return name;
}
addProp("soft-solid", (_s, a) => { const k = a.of as string; if (!made.has(k)) made.set(k, kept.get(k)!()); return { parts: made.get(k)! }; });

/* ---------------- a body surface ---------------- */

/** A height worked out once on a grid of `step` mm, with its slope: depth under the skin and places beneath it. */
export function ground(z: Flat, lo: P2, hi: P2, step = 1.5): Dome {
  const nx = Math.ceil((hi[0] - lo[0]) / step) + 3, ny = Math.ceil((hi[1] - lo[1]) / step) + 3, g = new Float32Array(nx * ny);
  for (let j = 0, i = 0; j < ny; j++) for (let a = 0; a < nx; a++) g[i++] = z(lo[0] + (a - 1) * step, lo[1] + (j - 1) * step);
  const read: Flat = (x, y) => { const X = clamp((x - lo[0]) / step + 1, 0, nx - 1.001), Y = clamp((y - lo[1]) / step + 1, 0, ny - 1.001), i = X | 0, j = Y | 0, u = X - i, v = Y - j, p = i + nx * j; return (g[p] * (1 - u) + g[p + 1] * u) * (1 - v) + (g[p + nx] * (1 - u) + g[p + nx + 1] * u) * v; };
  const e = step, gx: Flat = (x, y) => (read(x + e, y) - read(x - e, y)) / (2 * e), gy: Flat = (x, y) => (read(x, y + e) - read(x, y - e)) / (2 * e), up = (x: number, y: number): V3 => norm([-gx(x, y), -gy(x, y), 1]);
  return { rx: 50, ry: 50, z: read, up, d: (x, y, q) => { const a = gx(x, y), b = gy(x, y); return (read(x, y) - q) / Math.sqrt(1 + a * a + b * b); }, at: (x, y, d = 0) => mad([x, y, read(x, y)], up(x, y), -d) };
}
export const bump = (x: number, y: number, cx: number, cy: number, rx: number, ry: number, p = 2): number => Math.exp(-(Math.abs((x - cx) / rx) ** p) - Math.abs((y - cy) / ry) ** p);
/** A soft fold of the skin along a line. */
export const crease = (pts: P2[], deep: number, w: number): Flat => { const c = new Curve(pts.map(([x, y]): V3 => [x, y, 0]), 8); return (x, y) => { const q = c.nearest([x, y, 0]); if (q.d > w * 3) return 0; const e = smooth(0, 0.16, q.u) * smooth(1, 0.84, q.u); return -deep * e * Math.exp(-((q.d / w) ** 1.6)); }; };
export const plate2 = (w: number, h: number, c: P2 = [0, 0], p = 5): Flat => (x, y) => ((Math.abs((x - c[0]) / (w / 2)) ** p + Math.abs((y - c[1]) / (h / 2)) ** p) ** (1 / p) - 1) * Math.min(w, h) * 0.5;

export interface Hide {
  id?: string;
  name?: Name;
  D: Dome;
  /** The box, and the voxel. */
  lo: V3;
  hi: V3;
  h: number;
  fat: Flat | number;
  skin?: string;
  /** Under the fat: fascia `fascia` mm thick, then muscle. */
  fascia?: number;
  under?: string;
  /** How deep the block goes under the skin. */
  deep: Flat | number;
  /** Taken away already (negative inside), whatever its depth. */
  gone?: Sdf;
  /** Added on the skin. */
  plus?: Sdf;
  more?: VolSpec["layers"];
  o?: Partial<VolSpec>;
}
const flatOf = (f: Flat | number): Flat => (typeof f === "number" ? () => f : f);
/** Skin, true skin, fat, fascia, muscle: a block of the body under a surface. */
export function hide(q: Hide): VolSpec {
  const cap2 = 2.6 * q.h;
  const { D } = q, fat = flatOf(q.fat), deep = flatOf(q.deep), fa = q.fascia ?? 1.6, sk = Math.max(0.7, q.h * 0.55), de = 2.1;
  const solid: Sdf = (x, y, z) => { const d = D.d(x, y, z); let s = Math.max(-d - 0.12 * noise3(x / 7, y / 7, 1), d - deep(x, y)) * 0.97; if (q.plus) s = Math.min(s, q.plus(x, y, z)); return Math.min(q.gone ? Math.max(s, -q.gone(x, y, z)) : s, cap2); };
  // (beside a steep flank the height alone says far too much of how far off the skin is: a ray would step right through)
  return {
    id: q.id ?? "skin", name: q.name ?? n("the skin and fat", "皮肤与皮下脂肪"), solid, lo: q.lo, hi: q.hi, h: q.h,
    layers: [...(q.more ?? []), { kind: q.skin ?? "soft-skin", in: (x, y, z) => D.d(x, y, z) - sk }, { kind: "soft-dermis", in: (x, y, z) => D.d(x, y, z) - de }, { kind: "soft-fat", in: (x, y, z) => D.d(x, y, z) - de - fat(x, y) }, { kind: "soft-fascia", in: (x, y, z) => D.d(x, y, z) - de - fat(x, y) - fa }, { kind: q.under ?? "soft-muscle" }],
    ...q.o,
  };
}
/** Looked at from above: `up` degrees tipped towards the feet of the picture, `side` to the right. */
export const above = (size: number, target: V3, up = 14, sideways = 0, far = 3.4): Pick<FieldSpec, "view" | "size" | "camera"> => { const a = (up * Math.PI) / 180, b = (sideways * Math.PI) / 180, R = size * far; return { view: "open", size, camera: { at: [target[0] + Math.sin(b) * R, target[1] - Math.sin(a) * R, target[2] + Math.cos(a) * Math.cos(b) * R], target, up: [0, 1, 0], fov: (2 * Math.atan(0.5 / far / 1.46) * 180) / Math.PI } }; };
/** A run of places on the skin. */
export const on = (D: Dome, pts: P2[], d = 0): V3[] => pts.map(([x, y]) => D.at(x, y, d));
export const closedLine = (pts: P2[], k = 60): P2[] => new Curve([...pts, pts[0]].map(([x, y]): V3 => [x, y, 0]), 8).spaced(k).map((p): P2 => [p[0], p[1]]);
export const openLine = (pts: P2[], k = 40): P2[] => new Curve(pts.map(([x, y]): V3 => [x, y, 0]), 8).spaced(k).map((p): P2 => [p[0], p[1]]);
/** A marker line on the skin, to be drawn by hand. */
export const inked = (id: string, D: Dome, pts: P2[], r: number, name: [string, string], o: { dash?: number; shown?: boolean } = {}): PropSpec => ({ id, name: n(...name), model: "soft-line", at: [0, 0, 0], up: [0, 1, 0], size: r, args: { along: on(D, pts, -r * 0.55 - 0.22), dash: o.dash ?? 0 }, shown: o.shown });
/** A wound along a line of the skin. */
export const cutOn = (id: string, D: Dome, pts: P2[], name: [string, string], o: Partial<SlitSpec> & { depth: number; max: number }): SlitSpec => { const p = openLine(pts, Math.max(9, Math.min(17, pts.length * 3))); return { id, name: n(...name), path: on(D, p), out: p.map(([x, y]) => D.up(x, y)), in: ["skin"], thread: "nylon", ...o }; };
/** Gauze over a wound. */
export const gauze = (id: string, D: Dome, c: P2, w: number, h: number, name: [string, string] = ["the dressing", "敷料"], lift?: number): PropSpec => { const k = 13, grid: V3[] = []; for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) { const x = c[0] + (i / (k - 1) - 0.5) * w, y = c[1] + (j / (k - 1) - 0.5) * h; grid.push([x - c[0], y - c[1], D.z(x, y) - D.z(...c)]); } return { id, name: n(...name), model: "soft-gauze", at: [c[0], c[1], D.z(...c)], up: [0, 1, 0], size: w, args: { grid, k, ...(lift ? { lift } : {}) } }; };
/** There from now on, at the start of its way. */
export const ready = (t: Theatre, ...ids: string[]): void => { for (const id of ids) { t.field.show(id, true); const p = t.field.props.get(id); if (p) p.phase = p.goalPhase = 0; } };
/** What was drawn goes with the first cut. */
export const wipe = (...ids: string[]) => (t: Theatre): void => show(t, false, ...ids);
void [fbm3, seeded, block, lathe, plate, ringOf, rod, cross, sub];
export type { FieldSpec, Goal, MarginSpec, TubeSpec };

/* ================ a flap turned back on its pedicle ================ */

export interface Raised {
  size?: number;
  /** Where the flap still holds: beyond this line it lies turned over, its deep side up. */
  hinge?: number;
  /** The flap: thickness of its fat, and how far it lies turned over. */
  fat?: number;
  reach?: number;
  /** Half the width of the wound, and how far below the hinge its near edge lies. */
  half?: number;
  near?: number;
  /** The bed: its height, what it is made of and the way its fibres run. */
  bed?: Flat;
  bedLayers?: VolSpec["layers"];
  bedName?: [string, string];
  fibre?: V3;
  /** The pedicle, from deep to where it enters the flap, and its artery's radius. */
  way: V3[];
  r?: number;
  veins?: number;
  name?: [string, string];
  /** Muscle to be parted along the pedicle: how wide at its floor. */
  part?: { from: number; to: number; w: number } | null;
  /** Side branches: place along the pedicle, and the way they go. */
  twigs?: { u: number; to: V3; r?: number }[];
  web?: { r: number; from?: number };
  more?: Partial<FieldSpec>;
  up?: number;
  skin?: string;
  seed?: number;
  /** No pedicle: only the flap held up from its bed. */
  bare?: boolean;
  /** What its deep side is made of, given how deep a place lies under that surface. */
  deepSide?: (deep: Sdf, lie: Flat) => VolSpec["layers"];
  flapName?: [string, string];
  /** The view is the whole picture: no skin edge round it. */
  rimless?: boolean;
  /** How round its edges are, and how much it narrows to its tip. */
  round?: number;
  taper?: number;
}
/** The wound with its flap folded back: deep side of the flap above, bed below, and the vessels going from one to the other under a film of loose tissue. */
export function raisedFlap(o: Raised): FieldSpec & { top: Flat; bed: Dome; lie: Flat } {
  const S = o.size ?? 130, hy = o.hinge ?? 16, fat = o.fat ?? 13, reach = o.reach ?? S * 0.24, half = o.half ?? S * 0.62, near = o.near ?? S * 0.27, sd = o.seed ?? 0, thick = fat + 3.4, rd = o.round ?? 4.5;
  const bed: Flat = o.bed ?? ((x, y) => -0.0016 * x * x - 0.0008 * y * y + 0.7 * noise3(x / 22 + sd, y / 16, 1)), D = ground(bed, [-S * 0.8, -S * 0.7], [S * 0.8, S * 0.7], 1.2), way = new Curve(o.way, 10), r = o.r ?? 1.25;
  const nearEdge: Flat = (x, y) => y + near + hy * 0 - 0.10 * x * x / S - 1.6 * noise3(x / 14 + sd, 2, 5);
  // the near wall of the wound: skin and fat standing over the bed
  const rim: Sdf = (x, y, z) => { const e = nearEdge(x, y), sideW = Math.abs(x) - half - 3 * noise3(y / 13, 4 + sd, 1), out = Math.min(e, -sideW, hy + 3 - y + 1.5 * noise3(x / 12, 9, sd)), h = D.z(x, y) + thick - 0.75 * Math.exp(-(((out + 2) / 5) ** 2)); return Math.max(z - h, D.z(x, y) + 0.6 - z, out + 0.12 * (h - z)) * 0.9; };
  const rimTop: Flat = (x, y) => D.z(x, y) + thick;
  // the flap folded over: rises from the hinge, lies on the skin beyond
  const lie: Flat = (x, y) => { const v = y - hy, g = smooth(-4, 13, v); return D.z(x, y) + g * (thick + 1.5) + 0.9 * noise3(x / 19 + sd, y / 15, 3) * g + 2.2 * Math.exp(-(((v - 8) / 7) ** 2)); };
  const end: Flat = (x, y) => y - hy - reach + 0.006 * x * x - 2.2 * noise3(x / 15, 7 + sd, 2), wide: Flat = (x, y) => Math.abs(x) - (half * 0.86 - (o.taper ?? 0.0012) * (y - hy) ** 2) - 2 * noise3(y / 12, x > 0 ? 3 : 8, sd);
  const topOf: Flat = (x, y) => { const e = Math.max(end(x, y), wide(x, y)); return lie(x, y) + thick * smooth(-6, 5, y - hy) - rd * (1 - Math.sqrt(clamp(-e / (rd * 1.55), 0, 1))); };
  const flap: Sdf = (x, y, z) => Math.max(z - topOf(x, y), lie(x, y) - 0.4 - 3 * smooth(4, -3, y - hy) - z, end(x, y), wide(x, y), hy - 7 - y) * 0.8;
  const [ex, ey, ez] = way.at(1), entry: V3 = [ex, ey, topOf(ex, ey) - r * 2.6]; void ez;
  const pts = [...way.spaced(9).slice(0, 8), entry], ped = new Curve(pts, 10), beside = (k: number): V3[] => pts.map((p, i): V3 => { const t = ped.tangent(i / 8), l = norm(cross(t, [0, 0, 1])), w = r * 2.1 * k * (1 + 0.12 * Math.sin(i * 1.3 + k)); return [p[0] + l[0] * w, p[1] + l[1] * w, p[2] + l[2] * w - 0.15 * r]; });
  const vol = o.part, planned = ped.spaced(41), trough: Sdf = (x, y, z) => { let u = 0, best = 1e9; for (let i = 0; i < 40; i++) { const a = planned[i], b = planned[i + 1], ex0 = b[0] - a[0], ey0 = b[1] - a[1], f = clamp(((x - a[0]) * ex0 + (y - a[1]) * ey0) / (ex0 * ex0 + ey0 * ey0 || 1), 0, 1), q = (x - a[0] - ex0 * f) ** 2 + (y - a[1] - ey0 * f) ** 2; if (q < best) (best = q), (u = (i + f) / 40); } const p = ped.at(u), q = ped.tangent(u), dx = x - p[0], dy = y - p[1], a = dx * q[0] + dy * q[1], h = Math.hypot(q[0], q[1]) || 1, off = Math.abs(dx * q[1] - dy * q[0]) / h; void a; const w = (vol?.w ?? 0) + 0.5 * Math.max(0, z - p[2]), endw = Math.max(0, ((vol?.from ?? 0) - u) * 60, (u - (vol?.to ?? 1)) * 60); return Math.max(off - w, p[2] - r * 1.8 - z, endw - 0.6) + 0.35 * noise3(x / 9, y / 9, z / 9); };
  const wr = o.web?.r ?? 5.6, web: Sdf = (x, y, z) => { const { u, d } = ped.nearest([x, y, z]); if (d > wr * 3) return d - wr * 2; const p = ped.at(u), t = ped.tangent(u), l = norm(cross(t, [0, 0, 1])), dx = x - p[0], dy = y - p[1], dz = z - p[2], lat = dx * l[0] + dy * l[1] + dz * l[2], up = Math.sqrt(Math.max(0, d * d - lat * lat)), fan = 1.5 + 1.1 * smooth(0.55, 1, u) + 0.8 * smooth(0.62, 0.45, u); return Math.max((Math.hypot(lat / fan, up) - wr * (0.62 + 0.42 * fbm3(x / 7 + sd, y / 7, z / 7, 3))) * 0.8, ((o.web?.from ?? 0.45) - u) * 40) * 0.85; };
  const X = S * 0.74, Y = S * 0.56, xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), wlo: V3 = [Math.min(...xs) - wr * 2.4, Math.min(...ys) - wr * 1.4, -6], whi: V3 = [Math.max(...xs) + wr * 2.4, Math.max(...ys) + wr * 1.6, thick * 2 + 8], low = Math.min(-26, ...pts.map((p) => p[2] - 8)), m = o.more ?? {};
  const ring: Sdf = (x, y, z) => Math.max(Math.abs(Math.hypot(x - ex, y - ey) - 8.5) - 4, topOf(x, y) - 1.9 - z);
  return {
    top: topOf, bed: D, lie,
    ...above(S, [0, 1, 4], o.up ?? 20), lo: [-X, -Y, low], hi: [X, Y, thick * 2 + 12], drape: { shape: "none", w: S, h: S, z: 0 }, breathes: [0, 0, 0.12],
    ...m,
    volumes: [
      { id: "bed", name: n(...(o.bedName ?? ["the muscle", "肌肉"])), solid: (x, y, z) => { const d = D.d(x, y, z); return Math.max(-d - 0.25 * noise3(x / 5, y / 5, 2), z < low ? low - z : -9); }, lo: [-X, -Y, low], hi: [X, Y, 8], h: S / 125, moves: 0.35, fibre: o.fibre ?? [1, 0.45, 0], layers: o.bedLayers ?? [{ kind: "soft-epimysium", in: (x, y, z) => Math.max(D.d(x, y, z) - 1.1, 1.8 * (fbm3(x / 15 + sd, y / 11, 3, 4) - 0.04)) }, { kind: "soft-muscle" }] },
      ...(o.rimless ? [] : [{ id: "rim", name: n("the edge of the wound", "创缘"), solid: rim, lo: [-X, -Y, -8], hi: [X, Y, thick + 5], h: S / 115, moves: 0.4, layers: [{ kind: o.skin ?? "soft-skin", in: (x, y, z) => rimTop(x, y) - z - 0.9 }, { kind: "soft-dermis", in: (x, y, z) => rimTop(x, y) - z - 2.6 }, { kind: "soft-fat" }] } as VolSpec]),
      { id: "flap", name: n(...(o.flapName ?? ["the deep side of the flap", "皮瓣深面"])), solid: flap, lo: [-X, hy - 9, -5], hi: [X, Math.min(Y, hy + reach + 5), thick * 2 + 9], h: S / 130, moves: 0.4, fibre: [0.2, 1, 0], layers: o.deepSide ? o.deepSide((x, y, z) => topOf(x, y) - z, lie) : [{ kind: o.skin ?? "soft-skin", in: (x, y, z) => Math.max(z - lie(x, y) - 1.1, hy + 7 - y) }, { kind: "soft-dermis", in: (x, y, z) => Math.max(z - lie(x, y) - 2.8, hy + 5 - y) }, { kind: "soft-film", in: (x, y, z) => Math.max(topOf(x, y) - z - 1.3, 1.5 * (fbm3(x / 9 + 4 + sd, y / 9, 1, 4) + 0.03)) }, { kind: "soft-fat" }] },
      ...(o.bare ? [] : [{ id: "web", name: n("the loose tissue round the vessels", "血管周围疏松组织"), solid: web, lo: wlo, hi: whi, h: S / 185, moves: 0.4, loose: true, layers: [{ kind: "soft-web" }] } as VolSpec]),
      ...(m.volumes ?? []),
    ],
    tubes: o.bare ? (m.tubes ?? []) : [
      { id: "perf", name: n(...(o.name ?? ["the perforator artery", "穿支动脉"])), kind: "soft-artery", flow: "artery", critical: true, moves: 0.35, r, pts },
      ...Array.from({ length: o.veins ?? 2 }, (_, i): TubeSpec => ({ id: `perfv${i}`, name: n("its vein", "伴行静脉"), kind: "soft-vein", flow: "vein", critical: true, moves: 0.35, r: r * (i ? 0.85 : 1.05), pts: beside(i ? 1 : -1) })),
      ...(o.twigs ?? []).map((w, i): TubeSpec => { const a = ped.at(w.u); return { id: `twig${i}`, name: n("a side branch to the muscle", "肌支"), kind: "soft-artery", flow: "artery", moves: 0.35, r: w.r ?? r * 0.62, pts: [a, [a[0] + w.to[0] * 0.35, a[1] + w.to[1] * 0.35, a[2] + w.to[2] * 0.2 + 1.2], [a[0] + w.to[0], a[1] + w.to[1], a[2] + w.to[2]]] }; }),
      ...(m.tubes ?? []),
    ],
    regions: o.bare ? (m.regions ?? {}) : {
      web: { in: "web", region: (x, y, z) => web(x, y, z) - 0.8, lo: wlo, hi: whi, name: n("the vessels under the loose tissue", "疏松组织内的穿支血管") },
      ring: { in: "flap", region: ring, lo: [ex - 13, ey - 13, 0], hi: [ex + 13, ey + 13, thick * 2 + 8], name: n("the deep fascia round the pedicle", "血管蒂周围深筋膜") },
      ...(vol ? { part: { in: "bed", region: trough, lo: [Math.min(...xs) - 12, Math.min(...ys) - 12, low + 1] as V3, hi: [Math.max(...xs) + 12, Math.max(...ys) + 12, 6] as V3, name: n("the muscle over the vessels", "血管表面肌束") } } : {}),
      ...(m.regions ?? {}),
    },
    slits: m.slits, margins: m.margins,
    props: m.props,
    spots: { perf: ped.at(0.75), exit: ped.at(0.5), entry, bleed: ped.at(0.45), ...(m.spots ?? {}) },
  };
}

/* ================ the left buttock and the back of the thigh, prone: head to the left, the cleft at the top ================ */

/** Skin of the left buttock and thigh. x runs from the loin (−) to the knee (+); the cleft lies at y ≈ 100. */
export const buttock = (x: number, y: number, fold = 1): number => {
  const thigh = (cy: number, R0: number): number => { const R = R0 - 0.045 * Math.max(0, x), q = clamp(1 - ((y - cy) / (R + 24)) ** 2, 0, 1); return -R0 - 2 + (R + 24) * 0.92 * Math.sqrt(q) - 0.03 * Math.max(0, x) + 6 * bump(x, y, 60, cy + 30, 90, 40); };
  const cheek = (cy: number): number => { const a = (x + 118) / (x > -118 ? 124 : 158), b = (y - cy) / 100; return -30 + 88 * Math.exp(-((a * a + b * b) ** 1.55)); };
  const loin = -20 - 0.0016 * (y - 100) ** 2 + 0.02 * (x + 250), one = (cy: number): number => { const t = thigh(cy, 74), c = cheek(cy), k = 22, h = Math.max(k - Math.abs(t - c), 0) / k; return Math.max(t, c) + h * h * k * 0.25; };
  const l = Math.max(one(0), loin - 8), r = Math.max(one(212), loin - 8), m = Math.max(l, r), v = Math.exp(-(((y - 106 - 2 * Math.sin(x / 60)) / 13) ** 2)) * smooth(-290, -200, x);
  return m - 26 * v + crease([[-16, 100], [6, 72], [16, 40], [12, 8], [-6, -24], [-24, -44]], 11 * fold, 9)(x, y) + 0.8 * noise3(x / 40, y / 40, 2);
};

/* ================ the face, from in front ================
 * The tip of the nose is at (0, 0); the patient's right is −x, the crown +y. The cheeks lie near z = 0, the tip of the nose near z = 26.
 */
export interface FaceSpec {
  /** 0 smooth, 1 deeply lined. */
  age?: number;
  /** How far each upper lid is raised (right, left): 0 closed. */
  open?: [number, number];
  /** More of the surface, or something pulled out of shape. */
  add?: Flat;
  /** Drawn out of place: how far (mm) what is seen at a place has come from (right, up). */
  pull?: (x: number, y: number) => P2;
  /** The nose as this case has it. */
  nose?: (s: Sdf) => Sdf;
}
const EYE = 31.5, two = (x: number): number => Math.abs(x);
/** The line where the lids meet: from the inner corner to the outer one. */
export const LID: P2[] = [[17, 36.4], [22, 34.6], [28, 32.9], [34, 32.7], [40, 34.4], [46.5, 38.2]];
const lidLine = new Curve(LID.map(([x, y]): V3 => [x, y, 0]), 8), foldLine = new Curve(([[17.5, 40.5], [22, 44], [29, 46.2], [36, 46], [42, 44], [47.5, 40.8]] as P2[]).map(([x, y]): V3 => [x, y, 0]), 8), bagLine = new Curve(([[19, 31], [25, 26.6], [33, 25.4], [41, 28]] as P2[]).map(([x, y]): V3 => [x, y, 0]), 8);
const smile = new Curve(([[20.5, 0], [24.5, -7], [29, -16], [31.5, -26], [31.5, -33]] as P2[]).map(([x, y]): V3 => [x, y, 0]), 8);
/** Edge of the red of the lips (half: the other side is its mirror image). */
const UP_LIP: P2[] = [[0, -20.4], [2.4, -19.0], [4.2, -18.9], [8, -20.6], [14, -23.0], [20, -25.4], [25.4, -27.6]], LOW_LIP: P2[] = [[25.4, -27.6], [21, -31.0], [14, -34.6], [7, -36.6], [0, -37.0]];
export const lips = outline([...UP_LIP, ...LOW_LIP.slice(1), ...LOW_LIP.slice(0, -1).reverse().map(([x, y]): P2 => [-x, y]), ...UP_LIP.slice(1, -1).reverse().map(([x, y]): P2 => [-x, y])].filter((p, i, l) => !i || Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) > 0.5), true);
export const mouthLine: Flat = (x) => -27.4 - 0.9 * Math.exp(-((x / 6) ** 2)) + 0.6 * Math.exp(-(((two(x) - 9) / 5) ** 2)) + 0.4 * smooth(16, 26, two(x));
/** The face without its nose. */
export function faceZ(o: FaceSpec = {}): Flat {
  const age = o.age ?? 0.2, [or, ol] = o.open ?? [0, 0];
  return (x, y) => {
    const a = two(x), up = x < 0 ? or : ol, q = 1 - (x / 82) ** 2 - ((y - 26) / 128) ** 2;
    let z = 66 * Math.sqrt(clamp(q, 0.02, 1)) - 66 - 0.0035 * Math.max(0, a - 52) ** 2;
    z += 3.6 * bump(a, y, 25, 59, 26, 7) + 2.2 * bump(x, y, 0, 58, 12, 8) + 2 * bump(a, y, 24, 88, 30, 22) + 5.2 * bump(a, y, 44, 13, 20, 17) - 5 * bump(a, y, 50, -24, 20, 24);
    z -= 10.5 * bump(a, y, 27, 41, 20, 13, 2.6) + 4 * bump(a, y, 15.5, 41, 6, 10);
    z += 8.6 * bump(a, y, EYE, 36.5, 14.6, 11.4, 2.4) - 1.2 * up * bump(a, y, EYE, 42, 13, 7);
    const L = lidLine.nearest([a, y, 0]), end = Math.min(1, 5 * Math.min(L.u, 1 - L.u) + 0.25); z -= 1.5 * end * Math.exp(-((L.d / 0.75) ** 2)) - 0.7 * end * Math.exp(-(((L.d - 1.9) / 1.0) ** 2));
    const F = foldLine.nearest([a, y, 0]), fe = smooth(0, 0.2, F.u) * smooth(1, 0.82, F.u); z -= (1.0 + 0.8 * age) * fe * Math.exp(-((F.d / 1.0) ** 2));
    const B = bagLine.nearest([a, y, 0]); z -= (0.5 + 1.2 * age) * smooth(0, 0.25, B.u) * smooth(1, 0.7, B.u) * Math.exp(-((B.d / 2.2) ** 2));
    // the muzzle, the lips, the chin
    z += 8.2 * bump(x, y, 0, -25, 33, 24) - 1.0 * bump(x, y, 0, -14, 2.1, 6.5, 3) + 0.7 * bump(a, y, 4.2, -14.5, 1.5, 6);
    const l = lips(x, y), m = y - mouthLine(x, y), w = Math.sqrt(clamp(1 - (x / 27) ** 2, 0, 1));
    if (l < 3) z += w * (m > 0 ? 2.9 * Math.sqrt(clamp(-l / 4.4, 0, 1)) * smooth(0, 1.8, m) + 0.55 * Math.exp(-((l / 0.8) ** 2)) : 3.9 * Math.sqrt(clamp(-l / 5.2, 0, 1)) * smooth(0, 2.2, -m)) - 3.4 * w ** 0.6 * Math.exp(-((m / 0.85) ** 2)) * smooth(1.2, -0.6, l);
    z -= 1.8 * bump(a, y, 27.4, -27.8, 2.6, 2.6) + 3.4 * bump(x, y, 0, -45, 22, 5.4) - 5.6 * bump(x, y, 0, -61, 17, 14);
    const S = smile.nearest([a, y, 0]), se = smooth(1, 0.72, S.u); z -= (0.9 + 2.0 * age) * se * Math.exp(-((S.d / 1.7) ** 2)); z += (0.8 + 1.4 * age) * se * bump(a, y, 33 + 0.1 * -y, -10, 9, 16);
    if (age > 0.35) for (const [cy, k] of [[76, 1], [86, 0.9], [97, 0.7]] as const) z -= 0.9 * age * k * smooth(44, 26, a) * Math.exp(-(((y - cy - 2.2 * Math.sin(x / 13 + cy) - 0.0016 * x * x) / 0.95) ** 2));
    if (age > 0.35) for (const k of [-1, 0, 1]) z -= 0.7 * age * smooth(46, 51, a) * smooth(64, 55, a) * Math.exp(-(((y - 37 - k * 0.42 * (a - 45) - k * 1.5) / 0.7) ** 2));
    if (age > 0.35) z -= 0.9 * age * bump(a, y, 5.5, 56, 0.9, 8);
    return z + 0.25 * noise3(x / 9, y / 9, 7) + (o.add?.(x, y) ?? 0);
  };
}
export const NOSTRIL = (s: 1 | -1): Sdf => capsule([s * 7.4, -13, 9.5], [s * 5.6, 4, 8], 3.9, 2.6);
/** The nose: bridge, tip, wings and nostrils. */
export function noseSdf(): Sdf {
  const bridge = capsule([0, 43, -9.5], [0, 8, 9], 5.6, 8.2), tip = blend(3, ellipsoid([-3.2, 0.6, 15.4], [7.6, 8.0, 9.0]), ellipsoid([3.2, 0.6, 15.4], [7.6, 8.0, 9.0])), side2 = capsule([0, 26, -4], [0, 6, 2], 11, 14.5), col = capsule([0, -8.6, 2], [0, -5.8, 18], 3.1, 3.6), wing = (s: number): Sdf => ellipsoid([s * 12.6, -1.8, 8.2], [5.9, 7.4, 9.8]), foot = (s: number): Sdf => capsule([s * 14.8, -6.6, 1], [s * 9, -8.6, 2.4], 3, 2.2);
  const body = blend(7, bridge, side2, tip), all = blend(4.6, body, wing(1), wing(-1)), low = blend(2.2, all, col, foot(1), foot(-1));
  return low;
}
const cutK = (a: number, b: number, k: number): number => { const h = Math.max(k - Math.abs(-a - b), 0) / k; return Math.max(a, -b) + h * h * k * 0.25; };
/** The whole face as one shape. */
export function faceSdf(o: FaceSpec = {}, lo: V3 = [-82, -92, -70], hi: V3 = [82, 128, 34]): { solid: Sdf; Z: Dome } {
  const fz = faceZ({ ...o, add: undefined }), pl = o.pull, Z = ground((x, y) => { const p = pl?.(x, y); return (p ? fz(x - p[0], y - p[1]) : fz(x, y)) + (o.add?.(x, y) ?? 0); }, [lo[0], lo[1]], [hi[0], hi[1]], 0.6), nose0 = o.nose ? o.nose(noseSdf()) : noseSdf(), warp = (f: Sdf): Sdf => (pl ? (x, y, z) => { const p = pl(x, y); return f(x - p[0], y - p[1], z) * 0.85; } : f), nose = warp(nose0), n1 = warp(NOSTRIL(1)), n2 = warp(NOSTRIL(-1));
  const solid: Sdf = (x, y, z) => { const f = -Z.d(x, y, z); if (Math.abs(x) > 27 || y > 58 || y < -24) return f; const s = nose(x, y, z), k = 5.5, h = Math.max(k - Math.abs(f - s), 0) / k; const d = Math.min(f, s) - h * h * k * 0.25; return y < 8 ? cutK(cutK(d, n1(x, y, z), 1.4), n2(x, y, z), 1.4) : d; };
  return { solid, Z };
}

/** Brows and lashes over a face: `sides` −1 the patient's right, 1 the left. */
export function hairs(F: { solid: Sdf }, o: { sides?: (1 | -1)[]; brow?: boolean; seed?: number; grey?: boolean; dy?: Flat } = {}): PropSpec[] {
  const rnd = seeded(o.seed ?? 5), top = (x: number, y: number): number => { let z = 40; for (let i = 0; i < 60; i++) { const d = F.solid(x, y, z); if (d < 0.05) break; z -= Math.max(0.05, d * 0.8); } return z; }, dy = o.dy ?? (() => 0);
  return (o.sides ?? [1, -1]).flatMap((s): PropSpec[] => {
    const b: V3[] = [], l: V3[] = [];
    for (let i = 0; i < 330; i++) { const u = rnd() ** 0.9, x = 13 + 37 * u, mid = 57.6 + 5.6 * Math.sin(Math.min(1, u * 1.25) * 1.75) - 7.5 * Math.max(0, u - 0.62) ** 1.2, w = (3.6 - 1.7 * u) * (u < 0.08 ? 0.75 : 1), v = (rnd() * 2 - 1) * w, y = mid + v, ang = (0.95 - 1.25 * Math.min(1, u * 1.5)) - v * 0.11 + 0.25 * (rnd() - 0.5), L = 6.2 + 2.6 * rnd(), q = (k: number, h: number): V3 => { const X = s * (x + Math.cos(ang) * L * k), Y = y + Math.sin(ang) * L * k + dy(s * x, y); return [X, Y, top(X, Y) + h]; }; b.push(q(0, -0.15), q(0.5, 0.45), q(1, 0.3)); }
    for (let i = 0; i < 96; i++) { const u = 0.1 + 0.88 * ((i + rnd() * 0.7) / 96), p = lidLine.at(u), L = 4.4 + 2.6 * Math.sin(Math.PI * u) + rnd(), fan = (u - 0.42) * 1.5, q = (k: number, h: number): V3 => { const X = s * (p[0] + fan * L * 0.5 * k), Y = p[1] + 0.3 - L * 0.7 * k + dy(s * p[0], p[1]); return [X, Y, top(X, Y) + h]; }; l.push(q(0, 0.1), q(0.45, 0.9), q(1, 1.7)); }
    const mk = (id: string, along: V3[], r: number): PropSpec => ({ id: `${id}${s}`, model: "soft-hairs", at: [0, 0, 0], up: [0, 1, 0], size: r, args: { along }, shown: true });
    return [...(o.brow === false ? [] : [mk("brow", b, 0.115)]), mk("lash", l, 0.09)];
  });
}
/** What the face is made of, from its skin inwards. */
export const faceLayers = (more: VolSpec["layers"] = [], h = 1, by?: Sdf, pull?: FaceSpec["pull"]): VolSpec["layers"] => {
  // `by`: the face as it was, where a hole has been cut already and depth has to be told from the old surface
  const L = (kind: string, to: number, also?: Sdf): VolSpec["layers"][number] => (by ? { kind, in: (x, y, z) => { const d = -by(x, y, z) - to; return also ? Math.max(d, also(x, y, z)) : d; } } : { kind, to, ...(also ? { in: also } : {}) });
  return [...more, L("soft-lip", 3, (x0, y0, z) => { const p = pull?.(x0, y0) ?? [0, 0], x = x0 - p[0], y = y0 - p[1]; return Math.max(lips(x, y) + 0.25 * noise3(x / 1.6, y / 1.6, 3), -12 - z); }), L("soft-face", Math.max(0.6, h * 0.6)), L("soft-dermis", 1.9), L("soft-fat", 5.4), { kind: "soft-muscle" }];
};

/* ================ the ear: its hollow from in front, and its back ================ */

addTissue("soft-earcartilage", "cartilage", { a: [0.47, 0.40, 0.33], b: [0.58, 0.515, 0.44], c: [0.45, 0.08, 0.06], vessels: 0.25, sheet: 12, relief: [0.03, 0.03, 0.012], rough: 0.24, wet: 1 });
addTissue("soft-perichondrium", "fascia", { a: [0.48, 0.255, 0.20], b: [0.59, 0.38, 0.31], c: [0.42, 0.03, 0.03], pattern: 0, size: 2, vessels: 0.85, sheet: 10, relief: [0.04, 0.05, 0.02], wet: 1 });
/** Skin over cartilage over skin, `t` mm of skin on either face; the lobe has none. */
const earLayers = (more: VolSpec["layers"], f: Sdf, t = 1.15): VolSpec["layers"] => [...more, { kind: "soft-face", to: 0.45 }, { kind: "soft-dermis", to: t }, { kind: "soft-fat", in: (_x, y) => y + 17 }, { kind: "soft-perichondrium", in: (x, y, z) => -f(x, y, z) - t - 0.3 }, { kind: "soft-earcartilage" }];
/** The left ear as it lies, its canal at the origin; or (`back`) the right ear drawn forward, its back to the operator, the bowl standing out at (4.6, −1.5). */
export function earField(o: { back?: boolean; size?: number; at?: P2; h?: number; gone?: Sdf; more?: VolSpec["layers"]; extra?: Partial<FieldSpec>; up?: number; side?: number }): FieldSpec & { ear: Sdf; top: Flat } {
  const b0 = auricle(), web1 = ellipsoid([2, 7, -2.0], [5.6, 5, 1.3]), web2 = ellipsoid([-1.4, -0.5, -3.5], [6.4, 6.4, 1.3]), base: Sdf = (x, y, z) => { const d = o.back ? b0(x, y, z) : Math.min(b0(x, y, z), Math.max(Math.min(b0(x, y, z + 2.4), b0(x, y, z + 4.8)), Math.hypot(x - 11, y + 2.6) - 9)), e = o.back ? Math.min(web1(x, y, z), web2(x, y, z)) : web1(x, y, z), h = Math.max(1.6 - Math.abs(d - e), 0) / 1.6; return Math.min(d, e) - h * h * 0.4; }, k = o.back ? -1 : 1, f: Sdf = (x, y, z) => base(x, y, k * z), lo: V3 = o.back ? [-14, -36, -23] : [-14, -36, -14], hi: V3 = o.back ? [32, 37, 13] : [32, 37, 24], solid: Sdf = o.gone ? (x, y, z) => Math.max(f(x, y, z), -o.gone!(x, y, z)) : f;
  const top: Flat = (x, y) => { let z = 26; for (let i = 0; i < 90; i++) { const d = f(x, y, z); if (d < 0.04) break; z -= Math.max(0.05, d); if (z < -26) break; } return z; };
  // the side of the head behind (or in front of) it
  const head: Flat = o.back ? (x, y) => -14 - 0.0035 * y * y - 0.003 * x * x + 24 * smooth(6 - 0.007 * y * y, -5, x) : (x, y) => -7.6 - 0.0035 * (x + 10) ** 2 - 0.0028 * y * y - 2.4 * bump(x, y, 24, 4, 14, 26) + 11 * smooth(-3 - 0.004 * y * y, -13, x), H = ground(head, [-60, -58], [60, 58], 1.5), m = o.extra ?? {};
  return {
    ear: f, top, ...above(o.size ?? 88, [o.at?.[0] ?? 6, o.at?.[1] ?? 0, 0], o.up ?? 8, o.side ?? 0), lo: [-50, -42, -30], hi: [56, 44, 28], drape: { shape: "slot", w: 92, h: 82, z: 0 }, breathes: [0, 0, 0.1], ...m,
    volumes: [
      { id: "ear", name: o.back ? n("the back of the right ear", "右耳廓背面") : n("the left ear", "左耳廓"), solid, lo, hi, h: o.h ?? 0.46, moves: 0.6, layers: earLayers(o.more ?? [], f) },
      { id: "head", name: n("the side of the head", "耳周皮肤"), solid: (x, y, z) => Math.max(-H.d(x, y, z), H.d(x, y, z) - 9, o.back ? -9 : 3.6 - Math.hypot(x + 1.6, y + 0.5)), lo: [-50, -44, -36], hi: [58, 46, 13], h: 1.2, moves: 0.4, layers: [{ kind: "soft-face", in: (x, y, z) => H.d(x, y, z) - 0.9 }, { kind: "soft-dermis", in: (x, y, z) => H.d(x, y, z) - 2 }, { kind: "soft-fat" }] },
      ...(m.volumes ?? []),
    ],
  };
}

/* ================ the nose close to, with a wing lost and rebuilt ================ */

addTissue("soft-lining", "mucosa", { a: [0.42, 0.135, 0.105], b: [0.54, 0.235, 0.185], wet: 0.9 });
addTissue("soft-scar", "scar", { a: [0.52, 0.30, 0.245], b: [0.62, 0.425, 0.36], c: [0.46, 0.05, 0.045], vessels: 0.5, sheet: 9, size: 1.2, relief: [0.06, 0.09, 0.04], wet: 0.35, ooze: 1 });
addTissue("soft-graft", "dermis", { a: [0.50, 0.285, 0.225], b: [0.60, 0.40, 0.33], pattern: 4, size: 1.2, wet: 0.5, relief: [0.03, 0.05, 0.05], vessels: 0 });
export interface NoseSpec {
  size?: number;
  at?: P2;
  up?: number;
  side?: number;
  lo?: V3;
  hi?: V3;
  h?: number;
  face?: FaceSpec;
  more?: VolSpec["layers"];
  gone?: Sdf;
  plus?: Sdf;
  extra?: Partial<FieldSpec>;
  drape?: FieldSpec["drape"];
  hair?: PropSpec[];
  /** How softly `plus` runs into the face. */
  soft?: number;
}
addTissue("soft-cloth", "gel", { a: [0.030, 0.135, 0.150], b: [0.040, 0.175, 0.190], c: [0.03, 0.14, 0.15], under: [0.04, 0.16, 0.17], thin: 0.05, pattern: 0, size: 3, vessels: 0, relief: [0.06, 0.05, 0.03], rough: 0.95, wet: 0, ooze: 0 });
/** A green cloth lying behind what is shown, at height `z`. */
export const cloth = (z: number, half: number, c: P2 = [0, 0]): VolSpec => ({ id: "cloth", solid: (x, y, q) => Math.max(q - z - 2.6 * noise3(x / 34, y / 22, 4) - 1.2 * Math.abs(noise3(x / 9, y / 30, 8)), z - Math.max(5, half / 14) - q) * 0.8, lo: [c[0] - half, c[1] - half, z - Math.max(7, half / 11)], hi: [c[0] + half, c[1] + half, z + 5], h: half / 38, moves: 0, still: true, layers: [{ kind: "soft-cloth" }] });
/** A green towel lying on whatever stands at height `top`, with a hole over the work (`hole` < 0), its edge turned in. */
export const towel = (top: Flat, hole: Flat, lo: V3, hi: V3, h: number, id = "towel"): VolSpec => {
  const s = ground((x, y) => { let z = 0; for (const [a, b] of [[0, 0], [5, 0], [-5, 0], [0, 5], [0, -5]]) z += top(x + a, y + b) / 5; const k = smooth(0, 26, hole(x, y)); return Math.max(z, top(x, y)) + 1.4 + k * (3.4 * Math.max(0, noise3(x / 31, y / 17, 6)) + 1.8 * Math.abs(noise3(x / 11, y / 26, 9))); }, [lo[0], lo[1]], [hi[0], hi[1]], Math.max(0.8, h));
  return { id, solid: (x, y, z) => { const d = -s.d(x, y, z), e = hole(x, y), roll = 1.1 * Math.exp(-((e - 2.4) ** 2) / 4); return Math.max(d - roll, -d - Math.max(3, 2.2 * h), 0.4 - e) * 0.85; }, lo, hi, h, moves: 0.2, still: true, layers: [{ kind: "soft-cloth" }] };
};
/** The nose and what is round it, at close quarters. */
export function noseField(o: NoseSpec = {}): FieldSpec & { whole: Sdf; F: { solid: Sdf; Z: Dome } } {
  const lo = o.lo ?? [-46, -34, -22], hi = o.hi ?? [34, 40, 30], F = faceSdf(o.face ?? {}, [-78, lo[1] - 4, -60], [78, hi[1] + 4, 40]), m = o.extra ?? {}, sk = o.soft ?? 1.6, plus = o.plus, gone = o.gone;
  const whole: Sdf = plus ? (x, y, z) => { const a = F.solid(x, y, z), b = plus(x, y, z), h = Math.max(sk - Math.abs(a - b), 0) / sk; return Math.min(a, b) - h * h * sk * 0.25; } : F.solid, solid: Sdf = (x, y, z) => { const d = Math.max(whole(x, y, z), lo[2] + 2 - z); return gone ? Math.max(d, -gone(x, y, z)) : d; };
  const n1 = NOSTRIL(1), n2 = NOSTRIL(-1), inside: Sdf = (x, y, z) => (y > 9 || Math.abs(x) > 14 ? 9 : Math.max(Math.min(n1(x, y, z), n2(x, y, z)) - 1.1, y + 6.8 > 0 ? -9 : -(y + 6.8)));
  return {
    whole, F, ...above(o.size ?? 74, [o.at?.[0] ?? -8, o.at?.[1] ?? 1, 8], o.up ?? 16, o.side ?? -24), lo: [lo[0] - 1, lo[1] - 1, lo[2]], hi: [hi[0] + 1, hi[1] + 1, hi[2] + 10], drape: o.drape ?? { shape: "none", w: 60, h: 60, z: 0 }, breathes: [0, 0, 0.06], ...m,
    volumes: [{ id: "nose", name: n("the nose", "鼻"), solid, lo, hi, h: o.h ?? 0.72, moves: 0.35, layers: faceLayers([...(o.more ?? []), { kind: "soft-lining", in: inside }], o.h ?? 0.72, gone ? F.solid : undefined, o.face?.pull) },
      // the rest of the face and the cloth behind it, only looked at
      ...([[hi[0] - 0.4, 74], [-74, lo[0] + 0.4]] as const).map(([a, b], i): VolSpec => ({ id: `cheek${i}`, solid: (x, y, z) => Math.max(F.solid(x, y, z), a - x, x - b, -52 - z), lo: [a - 1.5, lo[1], -54], hi: [b + 1.5, hi[1], hi[2]], h: 1.7, moves: 0, still: true, layers: faceLayers(o.more?.filter((l) => l.kind !== "soft-scar") ?? [], 1.7, undefined, o.face?.pull) })),
      cloth(-46, 150), ...(m.volumes ?? [])],
    props: [...(o.hair ?? []), ...(m.props ?? [])],
  };
}
/** A marker line, a wound, laid on any shape from in front. */
export const onto = (f: Sdf, pts: P2[], lift = 0, from: V3 = [0, 0, 1], start = 34): V3[] => { const d = norm(from); return pts.map(([x, y]) => { let t = start; for (let i = 0; i < 160; i++) { const q: V3 = [x + d[0] * t, y + d[1] * t, d[2] * t], s = f(...q); if (s < 0.03) break; t -= Math.max(0.05, s * 0.7); if (t < -40) break; } return [x + d[0] * (t + lift), y + d[1] * (t + lift), d[2] * (t + lift)] as V3; }); };
export const slope = (f: Sdf, p: V3, e = 0.7): V3 => norm([f(p[0] + e, p[1], p[2]) - f(p[0] - e, p[1], p[2]), f(p[0], p[1] + e, p[2]) - f(p[0], p[1] - e, p[2]), f(p[0], p[1], p[2] + e) - f(p[0], p[1], p[2] - e)]);

/** A strip of skin lying free over what is under it: `way` its middle line, `half` its half width, `lift` how far off the surface, along it. */
export const strip = (F: { solid: Sdf }, way: P2[], half: (u: number) => number, lift: (u: number) => number, thick: number): { f: Sdf; c: Curve; own: (x: number, y: number, z: number) => { u: number; lat: number; up: number } } => {
  const pts = way.map(([x, y], i): V3 => { const p = onto(F.solid, [[x, y]])[0]; return [x, y, p[2] + lift(i / (way.length - 1))]; }), c = new Curve(pts, 10);
  const own = (x: number, y: number, z: number): { u: number; lat: number; up: number } => { const { u } = c.nearest([x, y, z]), p = c.at(u), t = c.tangent(u), l = norm(cross(t, [0, 0, 1])), o = norm(cross(l, t)), d: V3 = [x - p[0], y - p[1], z - p[2]]; return { u, lat: d[0] * l[0] + d[1] * l[1] + d[2] * l[2], up: d[0] * o[0] + d[1] * o[1] + d[2] * o[2] }; };
  return { c, own, f: (x, y, z) => { const q = c.nearest([x, y, z]); if (q.d > 22) return q.d - 18; const a = own(x, y, z), w = half(a.u), e = Math.abs(a.lat) - w, end = q.u > 0.999 || q.u < 0.001 ? Math.sqrt(Math.max(0, q.d * q.d - a.lat * a.lat - a.up * a.up)) : 0, curl = 0.028 * a.lat * a.lat; return Math.max(Math.abs(a.up - curl * 0.6) - thick * (0.5 + 0.5 * Math.sqrt(clamp(-e / 2.5, 0, 1))), e, end - 0.3) * 0.75; } };
};

/* ================ the right eye: its lids and what shows between them ================ */

addTissue("soft-sclera", "sclera", { a: [0.40, 0.345, 0.31], b: [0.49, 0.44, 0.405], c: [0.42, 0.05, 0.045], vessels: 1, sheet: 6 });
addTissue("soft-pupil", "sclera", { a: [0.012, 0.010, 0.010], b: [0.016, 0.012, 0.012], c: [0.01, 0.01, 0.01], vessels: 0, relief: [0, 0, 0], rough: 0.08, wet: 1 });
addTissue("soft-conjunctiva", "mucosa", { a: [0.46, 0.10, 0.08], b: [0.58, 0.20, 0.16], c: [0.42, 0.02, 0.02], vessels: 0.9, sheet: 8, rough: 0.24, wet: 1 });
/** A smooth shield on the eye, to keep the cornea safe. */
addProp("soft-shield", (S) => ({ parts: [M(lathe(Array.from({ length: 12 }, (_, i) => { const t = (i / 11) * 0.92; return [Math.sin(t) * S * 0.62, Math.cos(t) * S * 0.62 - S * 0.62] as [number, number]; }).reverse(), 48, 1), "green"), M(put(ringOf(S * 0.493, S * 0.016, 48), [0, 0, -S * 0.245]), "green")] }));
export interface Lids {
  /** Edges of the opening: upper and lower, from the inner corner to the outer (x to the patient's right counts positive). */
  upper: P2[];
  lower: P2[];
  face?: FaceSpec;
  /** The lower lid turned out: how wide a band of its red lining shows. */
  out?: number;
  more?: VolSpec["layers"];
  size?: number;
  h?: number;
  extra?: Partial<FieldSpec>;
}
export const EYEC: P2 = [-31.5, 36];
export function lidField(o: Lids): FieldSpec & { solid: Sdf; Z: Dome } {
  const lo: V3 = [-60, 6, -30], hi: V3 = [-9, 62, 12], F = faceSdf(o.face ?? {}, [-78, -24, -60], [78, 72, 40]), Z = F.Z, dn = new Curve(o.lower.map(([x, y]): V3 => [-x, y, 0]), 8), m = o.extra ?? {}, zc = Z.z(-31.5, 37) - 2.2;
  const hole = outline([...openLine(o.upper, 14), ...openLine(o.lower, 14).reverse().slice(1, -1)].map(([x, y]): P2 => [-x, y]), false), R = 12, gc: V3 = [EYEC[0], EYEC[1], zc - R], globe = ellipsoid(gc, [R, R, R]), roll: Sdf = (x, y, z) => { if (!o.out) return 99; const q = dn.nearest([x, y, 0]), e = Math.sin(Math.PI * clamp(q.u, 0, 1)) ** 0.5, d = Math.hypot(q.d, (z - Z.z(x, y) - 0.2) * 0.8); return d - o.out * (0.25 + 0.75 * e); };
  const solid: Sdf = (x, y, z) => { const f0 = F.solid(x, y, z), g = globe(x, y, z) - 2.7, kk = Math.max(5 - Math.abs(f0 - g), 0) / 5, f = Math.min(f0, g) - kk * kk * 1.25, r = roll(x, y, z), k = 1.4, h = Math.max(k - Math.abs(f - r), 0) / k, a = Math.min(f, r) - h * h * k * 0.25, e = hole(x, y), inner = -(globe(x, y, z) - 0.25); return Math.max(a, inner, e < 1 ? -e * 0.9 : -9, lo[2] + 2 - z); };
  const margin: Sdf = (x, y) => Math.abs(hole(x, y) - 0.55) - 0.5, red: Sdf = (x, y, z) => Math.min(roll(x, y, z) - 0.35, globe(x, y, z) - 1.5);
  return {
    solid, Z, ...above(o.size ?? 58, [-31, 33, 0], 10, -8), lo: [lo[0] - 1, lo[1] - 1, lo[2]], hi: [hi[0] + 1, hi[1] + 1, 24], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.04], ...m,
    volumes: [
      { id: "lids", name: n("the eyelids", "眼睑"), solid, lo, hi, h: 0.5, moves: 0.4, layers: [...(o.more ?? []), { kind: "soft-conjunctiva", in: red }, { kind: "soft-lip", in: margin, to: 1 }, ...faceLayers([], 0.5)] },
      { id: "globe", name: n("the eye", "眼球"), solid: globe, lo: gc.map((v) => v - 13) as V3, hi: gc.map((v) => v + 13) as V3, h: 0.5, moves: 0, still: true, critical: true, layers: [{ kind: "soft-pupil", in: (x, y) => Math.hypot(x - gc[0], y - gc[1]) - 1.9 }, { kind: "iris", in: (x, y) => Math.hypot(x - gc[0], y - gc[1]) - 5.6 }, { kind: "soft-conjunctiva", in: (x, y) => 10.4 + 0.8 * noise3(y / 3, 1, 2) - Math.abs(x - gc[0]) }, { kind: "soft-sclera" }] },
      { id: "corner", solid: (x, y, z) => Math.max(z - gc[2] - 4.5 - 0.009 * Math.max(0, Math.abs(x - gc[0]) - 9) ** 3, gc[2] - 4 - z, F.solid(x, y, z) + 2.6, Math.hypot((x - gc[0]) / 16.8, (y - gc[1]) / 11) * 11 - 11), lo: [gc[0] - 20, gc[1] - 12, gc[2] - 5], hi: [gc[0] + 20, gc[1] + 12, gc[2] + 12], h: 0.7, moves: 0, still: true, layers: [{ kind: "soft-conjunctiva" }] },
      { id: "back", name: n("the fat behind the lid", "眶脂肪"), solid: (x, y, z) => Math.max(F.solid(x, y, z) + 5.4 + 0.8 * noise3(x / 4, y / 4, 1), 0.3 - globe(x, y, z), -29 - z, Math.min(4.5 - hole(x, y) + 1.2 * noise3(x / 3, 1, 1), z - gc[2] - 3 - noise3(x / 4, y / 4, 2))), lo: [-56, 8, -30], hi: [-12, 34, 4], h: 0.8, moves: 0.2, still: true, layers: [{ kind: "soft-conjunctiva", in: (x, y, z) => Math.min(globe(x, y, z) - 1.4, hole(x, y) - 5) }, { kind: "soft-fat" }] },
      ...([[-9.6, 14], [-78, -59]] as const).map(([a, b], i): VolSpec => ({ id: `cheek${i}`, solid: (x, y, z) => Math.max(F.solid(x, y, z), a - x, x - b, -28 - z), lo: [a - 1.5, lo[1] - 6, -30], hi: [b + 1.5, hi[1], 30], h: 1.15, moves: 0, still: true, layers: faceLayers([], 1.15) })),
      ...(m.volumes ?? []),
    ],
    props: [
      { id: "shield", name: n("a shield on the cornea", "角膜保护罩"), model: "soft-shield", at: [gc[0], gc[1], gc[2] + R + 0.9], dir: [0, 0, 1], up: [0, 1, 0], size: 19 },
      ...(m.props ?? []),
    ],
    spots: { cornea: [gc[0], gc[1], gc[2] + R], ...(m.spots ?? {}) },
  };
}

/* ================ the right leg from its inner side, and the sole of the left foot ================ */

/** A smooth run through given heights. */
export const through = (xs: number[], ys: number[]): ((x: number) => number) => { const m = xs.map((_, i) => { const a = Math.max(0, i - 1), b = Math.min(xs.length - 1, i + 1); return (ys[b] - ys[a]) / (xs[b] - xs[a]); }); return (x) => { if (x <= xs[0]) return ys[0] + m[0] * (x - xs[0]); const e = xs.length - 1; if (x >= xs[e]) return ys[e] + m[e] * (x - xs[e]); let i = 0; while (x > xs[i + 1]) i++; const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, u = 1 - t; return ys[i] * (1 + 2 * t) * u * u + m[i] * h * t * u * u + ys[i + 1] * t * t * (3 - 2 * t) - m[i + 1] * h * t * t * u; }; };
const maxK = (a: number, b: number, k: number): number => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k * 0.25; };
/** An arch over a strip: `v` across it, −1 to 1. */
const archOf = (v: number, high: number, low: number, p = 2.4): number => { const a = Math.abs(v); return a < 0.995 ? low + (high - low) * (1 - a ** p) ** (1 / 2.1) : low - (a - 0.995) * 1400; };
export const TABLE = -70;
const legF = through([-60, -20, 0, 30, 60, 100, 150, 200, 260, 320, 380], [20, 24, 29, 30, 33, 38, 44, 48, 51, 53, 64]), legB = through([-60, -20, 0, 30, 60, 100, 150, 200, 260, 320, 380], [-44, -42, -40, -38, -38, -42, -56, -70, -78, -72, -62]), legT = through([-60, -20, 0, 30, 60, 100, 150, 200, 260, 320, 380], [30, 31, 31, 28, 29, 33, 40, 48, 55, 56, 58]);
const footS = through([-60, -30, 0, 40, 80, 120, 170, 200], [-60, -66, -64, -60, -60, -65, -66, -62]), footD = through([-60, -30, 0, 40, 80, 120, 170, 200], [-24, 6, 16, 14, -6, -28, -42, -47]), footT = through([-60, -30, 0, 40, 80, 120, 150, 175, 200], [20, 27, 28, 25, 27, 37, 36, 33, 22]);
/** Skin of the inner side of the right leg: x from the tip of the inner ankle (0) to the knee, y to the front, foot at the left, toes up. `k` 1 for an adult. */
export const shank = (k = 1, o: { thin?: number } = {}): Flat => (x0, y0) => {
  const x = x0 / k, y = y0 / k, f = legF(x), b = legB(x), c = (f + b) / 2, w = (f - b) / 2, low = TABLE / k;
  let z = x > -58 ? archOf((y - c) / w, legT(x), low * 0.35, 2.3) : low;
  z += 2.0 * bump(x, y, 130, 14, 90, 13) - 2.6 * bump(x, y, 24, -20, 26, 8) + 2.4 * bump(x, y, 20, -34, 50, 5) - 2.6 * smooth(120, 170, x) * bump(x, y, x, c - w * 0.28 + 5 * Math.sin(x / 40), 60, 6) * (o.thin ?? 1) + 1.3 * noise3(x / 45, y / 30, 2);
  const nar = y < -24 ? Math.sqrt(Math.max(0.0001, 1 - ((-24 - y) / 39.5) ** 3.2)) : 1, s = footS(y), d = footD(y), foot = y > -63 && y < 206 ? archOf((x - (s + d) / 2) / (((d - s) / 2) * nar), footT(y), low * 0.45, 2.2) * 1 - 44 * smooth(182, 206, y) - (y < -38 ? footT(y) * 1.5 * (1 - Math.sqrt(Math.max(0, 1 - ((-38 - y) / 26) ** 2))) : 0) : low;
  z = maxK(z, foot, 16) + 8.5 * bump(x, y, 6, 5, 15, 14, 2.4) + 3.4 * bump(x, y, -26, 44, 16, 14) + 3.6 * bump(x, y, -42, 122, 14, 15) - 3 * bump(x, y, -22, -12, 16, 14);
  return Math.max(TABLE, z * k + 0.25 * noise3(x0 / 9, y0 / 9, 5));
};
const cap = (x: number, y: number, cx: number, cy: number, rx: number, ry: number, top: number, low: number, p = 2.6): number => archOf(((Math.abs((x - cx) / rx) ** p + Math.abs((y - cy) / ry) ** p) ** (1 / p)), top, low, 2.6);
/** The sole of the left foot: x from the middle of the heel (0) to the toes, y to the inner side. */
export const sole = (k = 1): Flat => (x0, y0) => {
  const x = x0 / k, y = y0 / k, L = -34;
  let z = cap(x, y, 6, 0, 40, 31, 0, L);
  z = maxK(z, cap(x, y, 80, -11, 84, 27, -1.5, L), 22); z = maxK(z, cap(x, y, 84, 7, 84, 25 + 5 * smooth(60, 150, x) + 4 * smooth(60, 20, x), -8, L), 20); z = maxK(z, cap(x, y, 150, 0, 38, 44, -0.5, L), 20); z = maxK(z, cap(x, y, 152, 26, 25, 21, 4.5, L), 10);
  for (const [a, b, r, s, h] of [[203, 31, 24, 14.5, -1], [202, 9.5, 17, 9.8, -5], [196, -8, 16, 9.2, -7], [187, -23.5, 15, 8.8, -8], [176, -37.5, 15, 8.8, -9]] as const) z = maxK(z, cap(x, y, a, b, r, s, h, L, 2.2), 5);
  z += crease([[184, 46], [185, 26], [183, 4], [175, -18], [163, -44]], 3.0, 4)(x, y) + crease([[128, 34], [112, 18], [108, 0]], 0.9, 3)(x, y) + crease([[92, 24], [84, 6], [86, -14]], 0.8, 3)(x, y) + 0.8 * noise3(x / 22, y / 16, 3);
  return Math.max(TABLE, z * k + 0.2 * noise3(x0 / 6, y0 / 6, 5));
};
addTissue("soft-sole", "skin", { a: [0.56, 0.30, 0.215], b: [0.66, 0.42, 0.315], c: [0.54, 0.20, 0.15], under: [0.9, 0.24, 0.15], size: 2.6, relief: [0.05, 0.07, 0.03], rough: 0.5, wet: 0.2 });
addTissue("soft-periosteum", "periosteum", { a: [0.44, 0.295, 0.215], b: [0.56, 0.415, 0.315], c: [0.48, 0.05, 0.04], vessels: 1, sheet: 9, wet: 0.8 });
addTissue("soft-capsule", "tendon", { a: [0.52, 0.40, 0.33], b: [0.66, 0.56, 0.48], c: [0.5, 0.07, 0.06], vessels: 0.8, sheet: 6, size: 1.4, wet: 1, relief: [0.05, 0.08, 0.03] });
addTissue("soft-nerve", "nerve", { a: [0.56, 0.47, 0.32], b: [0.68, 0.60, 0.44], c: [0.5, 0.05, 0.04], vessels: 0.7, sheet: 6, size: 0.7 });

/* ================ sewing under the microscope: a vessel or a nerve joined end to end ================ */

addTissue("soft-sheet", "gel", { a: [0.055, 0.16, 0.30], b: [0.07, 0.20, 0.36], c: [0.05, 0.15, 0.28], under: [0.05, 0.16, 0.30], thin: 0.05, size: 5, vessels: 0, relief: [0.01, 0.01, 0.01], rough: 0.4, wet: 0.5, ooze: 0 });
addTissue("soft-sheet-y", "gel", { a: [0.52, 0.40, 0.055], b: [0.58, 0.45, 0.07], c: [0.5, 0.38, 0.05], under: [0.5, 0.38, 0.06], thin: 0.05, size: 5, vessels: 0, relief: [0.01, 0.01, 0.01], rough: 0.4, wet: 0.5, ooze: 0 });
addTissue("soft-vesselwall", "artery", { a: [0.56, 0.27, 0.20], b: [0.68, 0.41, 0.33], c: [0.5, 0.06, 0.05], vessels: 0.9, sheet: 3.2, size: 0.9, wet: 1, relief: [0.03, 0.05, 0.02] });
addTissue("soft-veinwall", "vein", { a: [0.27, 0.115, 0.17], b: [0.38, 0.20, 0.26], c: [0.34, 0.04, 0.08], vessels: 0.7, sheet: 3.5, size: 1, wet: 1, relief: [0.03, 0.05, 0.02] });
addTissue("soft-inside", "artery", { a: [0.62, 0.40, 0.31], b: [0.72, 0.52, 0.42], vessels: 0, size: 0.8, wet: 1, relief: [0.01, 0.02, 0.01] });
addTissue("soft-fascicle", "nerve", { a: [0.68, 0.60, 0.42], b: [0.78, 0.71, 0.53], vessels: 0.2, sheet: 2, size: 0.3 });
/** A small spring clamp across a vessel: jaws over and under it, the spring to the near side. */
addProp("soft-microclamp", (S) => ({ parts: [M(join(...[1, -1].map((k) => join(bar([[0, S * 1.05, k * S * 0.42], [0, S * 0.5, k * S * 0.5], [0, -S * 0.7, k * S * 0.52], [0, -S * 1.5, k * S * 0.3], [0, -S * 2.1, k * S * 0.24]], S * 0.13, { seg: 14 }))), put(ringOf(S * 0.34, S * 0.12, 24), [0, -S * 2.3, 0], [0, Math.PI / 2, 0])), "satin")] }));
export interface Joined {
  id: string;
  kind: "artery" | "vein" | "nerve";
  /** Height in the picture, outer radius (left, right) and where the two ends meet. */
  y: number;
  r: [number, number];
  x?: number;
  name: [string, string];
  /** Already sewn: closed, with its stitches. */
  done?: boolean;
  /** Another vessel it is let into, end to side is drawn as a T: goes off this way. */
  tee?: P2;
  /** How far beyond the join the branch leaves. */
  teeAt?: number;
}
/** Ends laid side by side on a coloured sheet, over the bed of the wound. Slits are named by their ids; the clamps `ca-<id>`, `cb-<id>`. */
export function micro(o: { size?: number; joins: Joined[]; sheet?: "soft-sheet" | "soft-sheet-y"; bed?: string; clamps?: boolean; more?: Partial<FieldSpec>; seed?: number }): FieldSpec {
  const S = o.size ?? 26, X = S * 0.72, Y = S * 0.52, sd = o.seed ?? 0, m = o.more ?? {}, bedZ: Flat = (x, y) => -S * 0.12 + S * 0.05 * fbm3(x / (S * 0.3) + sd, y / (S * 0.24), 2, 3) + S * 0.10 * smooth(0.27, 0.5, Math.abs(y) / S), top: Flat = (x, y) => -S * 0.088 + 0.010 * S * noise3(x / (S * 0.3), y / (S * 0.2), 4 + sd);
  const vols: VolSpec[] = o.joins.map((j) => {
    const x0 = j.x ?? 0, line = (x: number): P2 => [j.y + S * 0.022 * Math.sin(x / (S * 0.21) + j.y) * smooth(0, S * 0.2, Math.abs(x - x0)), top(x, j.y) + j.r[x < x0 ? 0 : 1] + 0.02 * S], big = Math.max(...j.r), rad = (x: number): number => { const s = smooth(-S * 0.1, S * 0.1, x - x0); return (j.r[0] * (1 - s) + j.r[1] * s) * (1 + 0.035 * noise3(x / (big * 1.4), j.y, sd)); }, wall = j.kind === "vein" ? 0.17 : 0.28;
    const T = j.tee, tl = T ? Math.hypot(...T) : 1;
    const dist = (x: number, y: number, z: number): number => { const [cy, cz] = line(x), flat = j.kind === "vein" ? 1.28 : 1; let d = Math.hypot((y - cy) / flat, (z - cz) * (j.kind === "vein" ? 1.1 : 1)) - rad(x); if (T) { const ax = x - x0 - (j.teeAt ?? 0), ay = y - j.y, a = (ax * T[0] + ay * T[1]) / tl, b = (-ax * T[1] + ay * T[0]) / tl, t = Math.hypot(b, z - cz, Math.min(0, a)) - j.r[1] * 0.92; const k = big * 0.5, h = Math.max(k - Math.abs(d - t), 0) / k; d = Math.min(d, t) - h * h * k * 0.25; } return d; };
    const solid: Sdf = (x, y, z) => { const d = dist(x, y, z) - 0.02 * big * noise3(x / big, y / big, z / big); return j.kind === "nerve" ? d : Math.max(d, -(dist(x, y, z) + big * wall)); };
    const spots = Array.from({ length: 14 }, (_, i): P2 => { const a = i * 2.4, q = Math.sqrt((i + 0.4) / 14) * 0.78; return [Math.cos(a) * q * big, Math.sin(a) * q * big]; });
    const ty = T ? Math.abs(T[1]) / tl : 0;
    return { id: `v-${j.id}`, name: n(...j.name), solid, lo: [-X, j.y - big * 1.6 - (T && T[1] < 0 ? Y * ty : 0), -S * 0.13], hi: [X, j.y + big * 1.6 + (T && T[1] > 0 ? Y * ty : 0), top(0, 0) + big * 2.6 + 0.08 * S], h: Math.max(big / 11, S / 210), moves: 0.3, layers: j.kind === "nerve" ? [{ kind: "soft-fascicle", in: (x, y, z) => { const [cy, cz] = line(x); return Math.min(...spots.map(([a, b]) => Math.hypot(y - cy - a, z - cz - b))) - big * 0.17; } }, { kind: "soft-nerve" }] : [{ kind: "soft-inside", in: (x, y, z) => dist(x, y, z) + big * wall * 0.55 }, { kind: j.kind === "vein" ? "soft-veinwall" : "soft-vesselwall" }] };
  });
  const slits: SlitSpec[] = o.joins.map((j) => { const x0 = j.x ?? 0, r = (j.r[0] + j.r[1]) / 2, cz = top(x0, j.y) + r + 0.02 * S, fy = j.kind === "vein" ? 1.28 : 1, an = Array.from({ length: 11 }, (_, i) => -1.25 + (i / 10) * 2.5); return { id: j.id, name: n(...j.name), path: an.map((a): V3 => [x0 + (j.tee ? 0 : 0.0), j.y + Math.sin(a) * r * fy, cz + Math.cos(a) * r * (j.kind === "vein" ? 0.91 : 1)]), out: an.map((a): V3 => [0, Math.sin(a), Math.cos(a)]), depth: r * (j.kind === "nerve" ? 1.5 : 1.2), max: r * 1.25, in: [`v-${j.id}`], open: !j.done, spring: 0.2, thread: "nylon" }; });
  const clamps: PropSpec[] = o.clamps === false ? [] : o.joins.flatMap((j) => j.kind === "nerve" ? [] : ([-1, 1] as const).map((s): PropSpec => { const x = (j.x ?? 0) + s * S * 0.27, r = j.r[s < 0 ? 0 : 1]; return { id: `c${s < 0 ? "a" : "b"}-${j.id}`, name: n(s < 0 ? "the clamp on the left" : "the clamp on the right", s < 0 ? "左侧显微血管夹" : "右侧显微血管夹"), model: "soft-microclamp", at: [x, j.y, top(x, j.y) + r + 0.02 * S], dir: [0, 0, 1], up: [s * 0.12, 1, 0], size: Math.max(r * 2, S * 0.06), shown: true }; }));
  return {
    ...above(S, [0, 0, -S * 0.05], 16), lo: [-X, -Y, -S * 0.3], hi: [X, Y, S * 0.3], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, S * 0.001], ...m,
    volumes: [
      { id: "bed", solid: (x, y, z) => Math.max(z - bedZ(x, y), -S * 0.3 - z), lo: [-X * 1.1, -Y * 1.2, -S * 0.3], hi: [X * 1.1, Y * 1.2, S * 0.12], h: S / 110, moves: 0.3, still: true, fibre: [1, 0.3, 0], layers: [{ kind: "soft-fat", in: (x, y) => S * 0.30 - Math.abs(y) + S * 0.1 * noise3(x / (S * 0.2), 2, sd) }, { kind: "soft-epimysium", in: (x, y) => 0.06 + fbm3(x / (S * 0.12), y / (S * 0.1), 7, 3) }, { kind: o.bed ?? "soft-muscle" }] },
      { id: "sheet", name: n("the background sheet", "显微背景片"), solid: (x, y, z) => Math.max(Math.abs(z - top(x, y) + S * 0.006) - S * 0.006, plate2(S * 1.0, S * 0.5, [0, 0], 9)(x, y)), lo: [-S * 0.52, -S * 0.27, -S * 0.13], hi: [S * 0.52, S * 0.27, -S * 0.05], h: S / 190, moves: 0.3, still: true, layers: [{ kind: o.sheet ?? "soft-sheet" }] },
      ...vols, ...(m.volumes ?? []),
    ],
    slits: [...slits, ...(m.slits ?? [])], props: [...clamps, ...(m.props ?? [])],
    spots: { ...Object.fromEntries(o.joins.flatMap((j) => [[j.id, [j.x ?? 0, j.y, top(0, j.y) + 2 * Math.max(...j.r)] as V3], [`${j.id}-out`, [(j.x ?? 0) + S * 0.16, j.y, top(0, j.y) + 2 * j.r[1]] as V3]])), ...(m.spots ?? {}) },
  };
}
/** Off come the clamps of these joins. */
export const undone = (...ids: string[]) => (t: Theatre): void => show(t, false, ...ids.flatMap((i) => [`ca-${i}`, `cb-${i}`]));

/* ================ two legs laid against each other: the back of the right leg below, the sole of the left foot above, its inner side down ================ */

const calfW = through([-60, -30, 0, 30, 60, 100, 150, 200, 260], [27, 30, 33, 27, 27, 32, 42, 52, 57]), calfT = through([-60, -30, 0, 30, 60, 100, 150, 200, 260], [2, 6, 4, 0, 2, 7, 15, 23, 28]);
/** The back of the right leg: x from the inner ankle to the knee, its inner border at the top. */
export const calf = (k = 1): Flat => (x0, y0) => {
  const x = x0 / k, y = y0 / k, nar = x < -30 ? Math.sqrt(Math.max(0.0001, 1 - ((-30 - x) / 36) ** 2)) : 1;
  let z = x > -66 ? archOf(y / (calfW(x) * nar), calfT(x) - (x < -34 ? 26 * (1 - Math.sqrt(Math.max(0, 1 - ((-34 - x) / 32.5) ** 2))) : 0), -30, 2.3) : TABLE;
  z += 5.5 * smooth(118, 60, x) * smooth(-34, -6, x) * Math.exp(-((y / 7) ** 2)) - 3 * smooth(95, 40, x) * smooth(-20, 6, x) * (bump(x, y, x, 15, 40, 6) + bump(x, y, x, -15, 40, 6)) + 5 * bump(x, y, 4, 27, 13, 7) + 0.8 * noise3(x / 40, y / 22, 6);
  return Math.max(TABLE, z * k + 0.2 * noise3(x0 / 9, y0 / 9, 5));
};

/* ================ the front of the chest: midline at x 0, nipples at y 0, head up; the patient's right on the left ================ */

export interface Bust {
  /** How full each breast is, right and left: 1 as it is, 0 taken off. */
  full?: [number, number];
  /** The right arm out on its board. */
  arm?: boolean;
  /** Whether there is a nipple, right and left. */
  nipple?: [boolean, boolean];
  /** More or less of the skin. */
  add?: Flat;
}
export const NIPPLE = (s: 1 | -1): P2 => [s * 96, -4];
const nippleAt = (x: number, y: number, s: 1 | -1, k: number): number => { const [a, b] = NIPPLE(s), r = Math.hypot(x - a, y - b); if (r > 30) return 0; const th = Math.atan2(y - b, x - a); return k * (1.6 * smooth(21, 17, r) + 6.4 * smooth(6.8, 3.8, r) * (1 - 0.12 * smooth(3, 0, r)) + 0.55 * smooth(19, 16, r) * smooth(8, 11, r) * Math.max(0, Math.sin(th * 11 + Math.sin(r * 1.1) * 2)) ** 6); };
export const bust = (o: Bust = {}): Flat => {
  const [R, L] = o.full ?? [1, 1], under = ([1, -1] as const).map((s) => crease([[s * 34, -34], [s * 58, -57], [s * 92, -66], [s * 128, -54], [s * 152, -26]], 1, 9));
  return (x, y) => {
    const a = Math.abs(x), side = 118 * Math.sqrt(Math.max(0.0004, 1 - (a / 176) ** 2.5)) - 118;
    let z = side - 0.0016 * Math.max(0, y - 60) ** 2 - 0.0009 * Math.max(0, -y - 90) ** 2 - 2.5 * Math.exp(-((x / 13) ** 2)) * smooth(-110, -60, y) + 1.2 * noise3(x / 60, y / 50, 4);
    z += 5 * bump(x, y, x < 0 ? -62 : 62, 128 + 0.10 * a, 70, 9) + 2.4 * Math.exp(-(((y - 0.45 * (a - 60) - 74) / 26) ** 2)) * smooth(30, 80, a);
    for (const [s, k, i] of [[-1, R, 1], [1, L, 0]] as const) { if (k <= 0) continue; const u = (x - s * 97) / (x * s > 97 ? 74 : 70), v = (y + 2 - 6 * smooth(0, 60, y)) / (y < 0 ? 62 : 78), r = Math.hypot(u, v); z += k * 40 * Math.max(0, 1 - r * r) ** 1.25 * (1 + 0.10 * u * s) + k * 4.4 * under[i ? 1 : 0](x, y) + ((o.nipple ?? [true, true])[s < 0 ? 0 : 1] ? nippleAt(x, y, s, Math.min(1, k * 1.4)) : 0); }
    if (o.arm !== false) { const c = 116 + 0.10 * (-x - 150), r = 47 - 0.03 * (-x - 150), w = (y - c) / r, arm = x < -96 ? -34 - 0.05 * (-x - 150) + archOf(w, 0, -76, 2.2) - 60 * smooth(-130, -96, x) : -999; z = maxK(z, arm, 34) - 13 * bump(x, y, -166, 62, 26, 16) - 5 * bump(x, y, -146, 74, 22, 14); }
    return Math.max(-150, z + (o.add?.(x, y) ?? 0) + 0.2 * noise3(x / 10, y / 10, 5));
  };
};
addTissue("soft-areola", "skin", { a: [0.34, 0.145, 0.105], b: [0.45, 0.225, 0.17], c: [0.35, 0.11, 0.09], under: [0.8, 0.2, 0.13], size: 1.2, relief: [0.07, 0.09, 0.05], rough: 0.5, wet: 0.2 });
addTissue("soft-breast", "fat", { oil: 0.55, a: [0.60, 0.41, 0.19], b: [0.70, 0.56, 0.38], c: [0.55, 0.06, 0.04], pattern: 1, size: 5.5, vessels: 0.7, sheet: 16, relief: [0.2, 0.12, 0.04], wet: 1, rough: 0.3 });
addTissue("soft-duct", "mucosa", { a: [0.60, 0.33, 0.26], b: [0.72, 0.50, 0.42], c: [0.55, 0.06, 0.06], vessels: 0.7, sheet: 4, size: 1.2, wet: 1, relief: [0.05, 0.07, 0.03] });
export const areola = (s: 1 | -1, r = 19): Flat => (x, y) => Math.hypot(x - NIPPLE(s)[0], y - NIPPLE(s)[1]) - r - 1.4 * noise3(x / 4, y / 4, 2);
addTissue("soft-skin-calm", "skin", { a: [0.525, 0.305, 0.212], b: [0.585, 0.362, 0.258], c: [0.5, 0.17, 0.12], under: [0.85, 0.24, 0.12], size: 1.7 });
addTissue("soft-lymph", "thyroid", { a: [0.33, 0.115, 0.08], b: [0.48, 0.225, 0.155], c: [0.36, 0.02, 0.02], pattern: 0, size: 3, vessels: 1, sheet: 5, relief: [0.05, 0.05, 0.02], rough: 0.28, wet: 1 });
addTissue("soft-bag", "gel", { a: [0.50, 0.44, 0.38], b: [0.58, 0.53, 0.47], c: [0.5, 0.42, 0.36], under: [0.55, 0.45, 0.38], thin: 0.35, size: 9, vessels: 0, relief: [0.02, 0.03, 0.03], rough: 0.2, wet: 0.8, ooze: 0 });
/** Inside a rectangle with round corners. */
export const rounded = (x0: number, y0: number, x1: number, y1: number, r: number): Flat => (x, y) => { const a = Math.abs(x - (x0 + x1) / 2) - (x1 - x0) / 2 + r, b = Math.abs(y - (y0 + y1) / 2) - (y1 - y0) / 2 + r; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r; };
/** A wound held open in skin and fat, seen from above: `hole` its edge, `floor` how deep it goes, over muscle. */
export function pit(o: { size: number; hole: Flat; floor: number; fat?: number; h?: number; up?: number; fibre?: V3; wall?: number; more?: Partial<FieldSpec>; layers?: VolSpec["layers"]; name?: [string, string]; seed?: number; skin?: string; deep?: number }): FieldSpec & { D: Dome; bed: Flat } {
  const S = o.size, X = S * 0.72, Y = S * 0.52, sd = o.seed ?? 0, m = o.more ?? {}, D = ground((x, y) => -0.10 * (x * x + 1.6 * y * y) / S + S * 0.006 * noise3(x / (S * 0.16), y / (S * 0.14), 2 + sd), [-X, -Y], [X, Y], S / 90), bed: Flat = (x, y) => D.z(x, y) - o.floor - S * 0.012 * noise3(x / (S * 0.09), y / (S * 0.07), 1 + sd), wall = o.wall ?? 0.35;
  return {
    D, bed, ...above(S, [0, 0, -o.floor * 0.4], o.up ?? 18), lo: [-X, -Y, -o.floor - (o.deep ?? 14) - S * 0.05], hi: [X, Y, S * 0.2], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, S * 0.001], ...m,
    volumes: [hide({ D, lo: [-X, -Y, -o.floor - (o.deep ?? 14) - S * 0.05], hi: [X, Y, S * 0.03], h: o.h ?? S / 110, fat: o.fat ?? o.floor - 4, deep: o.floor + (o.deep ?? 14), skin: o.skin, gone: (x, y, z) => Math.max(o.hole(x, y) + wall * (D.z(x, y) - z) * 0.5, bed(x, y) - z), more: o.layers, o: { name: n(...(o.name ?? ["the edge of the wound", "切口边缘"])), fibre: o.fibre ?? [1, 0.3, 0] } }), ...(m.volumes ?? [])],
  };
}

/* ================ the belly: midline at x 0, navel at y 0, head up ================ */

export const belly = (o: { navel?: P2 | null; slack?: number; add?: Flat } = {}): Flat => {
  const N = o.navel === undefined ? ([0, 0] as P2) : o.navel, k = o.slack ?? 1;
  return (x, y) => {
    const a = Math.abs(x), wide = 172 + 6 * smooth(-20, -100, y) - 5 * bump(x, y, x, 40, 60, 46);
    let z = 98 * Math.sqrt(Math.max(0.0004, 1 - (a / wide) ** 2.7)) - 98;
    z += k * (9 * bump(x, y, 0, -62, 116, 62) + 3.4 * bump(x, y, 0, 60, 34, 80)) + 4 * bump(x, y, x < 0 ? -134 : 134, -72, 22, 40) + 5 * bump(x, y, 0, -170, 62, 26) - 3.5 * k * Math.exp(-(((y + 128 - 0.0016 * x * x) / 11) ** 2)) * smooth(150, 60, a);
    z += 6 * Math.exp(-(((y - 152 + 0.0062 * x * x) / 15) ** 2)) + 3 * smooth(-6, 20, y - 152 + 0.0062 * x * x) - 1.2 * Math.exp(-((x / 9) ** 2)) * smooth(10, 50, y);
    if (N) { const r = Math.hypot((x - N[0]) / 1.05, (y - N[1]) / 0.9); z += -12 * Math.exp(-((r / 6.2) ** 2.6)) + 1.4 * Math.exp(-(((r - 11) / 4) ** 2)) + (r < 6 ? 2.4 * Math.exp(-(((y - N[1] + 1) / 2) ** 2) - ((x - N[0]) / 3) ** 2) : 0); }
    return Math.max(-150, z + (o.add?.(x, y) ?? 0) + 1.0 * noise3(x / 55, y / 45, 7) + 0.22 * noise3(x / 11, y / 11, 5));
  };
};
addTissue("soft-sheath", "fascia", { a: [0.56, 0.435, 0.36], b: [0.70, 0.60, 0.52], c: [0.52, 0.09, 0.07], vessels: 0.7, sheet: 22, size: 2.4, wet: 1, relief: [0.05, 0.09, 0.03] });
/** What a deep surface is pulled along as its piece is turned: the piece goes from `from` to where it stands, as the hand moves. Give the way it has to go. */
export const drawn = (t: Theatre, margin: string, by: V3, turn: number): void => { const q = t.pieceOf(margin); Object.defineProperty(q, "goal", { configurable: true, get: () => { const k = clamp(q.turnGoal / turn, 0, 1); return [by[0] * k, by[1] * k, by[2] * k]; } }); };
/** A smooth metal nail or wire pushed along its way, its far end bent over. */
addProp("soft-nail", (r, a, phase) => { const c = new Curve(a.along as V3[], 10), k = clamp(phase, 0.02, 1), tail = (a.tail as number) ?? 60, L = c.length, b = c.tangent(0), p0 = c.at(0), pts: V3[] = [mad(p0, b, -tail * (1 - k) - (k > 0.98 ? 3 : 6)), ...Array.from({ length: 40 }, (_, i) => c.at((k * i) / 39))]; void L; return { parts: [M(bar(pts, r, { seg: 14, rings: 90 }), "steel")], live: 0.02 }; });
/** Bone lying bare in a wound, or a tendon end: a bar from `a` along x, broken off roughly at `x0`; `side` 1 keeps what lies beyond. */
export const stump = (f: Sdf, x0: number, side: 1 | -1, rag = 2, slant = 0): Sdf => (x, y, z) => Math.max(f(x, y, z), (x0 - x + slant * y + rag * noise3(y / 2.6, z / 2.6, x0) + rag * 0.5 * noise3(y / 1.1, z / 1.1, x0 + 3)) * side * 0.6);
