/**
 * More keyhole anatomy, on top of lap.ts (same places and directions): inflamed and matted bowel, a male pelvis, the
 * wall seen from behind the peritoneum, the left flank, the chest behind a hole in the diaphragm, kidney and adrenal,
 * and what a robot adds. Units are mm; +y towards the front of the belly unless a case says otherwise.
 */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rind, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue, type Kind } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { add, clamp, cross, Curve, dist, lerp3, mad, mul, norm, sub, type V3 } from "../core/vec.ts";
import { addProp } from "../view/props.ts";
import { ball, bar, block, join, lathe, put, ringOf, rod, sheet } from "../view/shape.ts";
import type { Shape } from "../view/gl.ts";
import { MATS, type Mat, type Part } from "../view/instruments.ts";
import { n } from "../cases/book.ts";
import { bowl, fan, nodeFat, patches, wave, scope, sigmoid, type PortAt } from "./lap.ts";
import { bowel, colon } from "./parts.ts";

const p = (s: Shape, m: Mat, o: Partial<Part> = {}): Part => ({ s, m, ...o });

/* ---------------- tissues ---------------- */

addTissue("fibrin", "pus", { a: [0.50, 0.34, 0.185], b: [0.64, 0.51, 0.31], c: [0.46, 0.12, 0.08], under: [0.75, 0.42, 0.2], thin: 0.6, size: 2.6, vessels: 0.5, sheet: 13, relief: [0.10, 0.14, 0.07], rough: 0.4, wet: 0.95, kPa: 2, ooze: 0.2 });
addTissue("inflamed", "jejunal" as Kind, { a: [0.44, 0.125, 0.095], b: [0.54, 0.215, 0.16], c: [0.40, 0.02, 0.025], under: [0.75, 0.15, 0.09], vessels: 1, sheet: 20, relief: [0.07, 0.06, 0.03], ooze: 1.6 });
addTissue("flushed", "jejunal" as Kind, { a: [0.465, 0.17, 0.13], b: [0.565, 0.265, 0.20], vessels: 1, sheet: 24 });
addTissue("gutLining", "mucosa", { a: [0.56, 0.20, 0.13], b: [0.68, 0.34, 0.23], pattern: 5, size: 2.4, relief: [0.10, 0.10, 0.03], vessels: 0.3 });
addTissue("chip", "bone", { a: [0.50, 0.41, 0.27], b: [0.62, 0.54, 0.38], c: [0.34, 0.14, 0.07], relief: [0.05, 0.05, 0.04], rough: 0.46, wet: 0.7, vessels: 0, ooze: 0 });

// a thin wall over clear fluid: bluish, with fine vessels
addTissue("thinCyst", "cyst", { a: [0.30, 0.275, 0.265], b: [0.44, 0.40, 0.365], c: [0.44, 0.035, 0.04], under: [0.62, 0.50, 0.42], thin: 0.9, size: 14, vessels: 1, sheet: 21, relief: [0.012, 0.012, 0.006], rough: 0.2, wet: 1, kPa: 15, ooze: 0.4 });
addTissue("cobweb", "areolar", { a: [0.54, 0.34, 0.26], b: [0.64, 0.46, 0.355], c: [0.5, 0.05, 0.05], under: [0.8, 0.45, 0.3], thin: 0.9, pattern: 2, size: 1.1, vessels: 0.7, sheet: 16, relief: [0.02, 0.05, 0.03], rough: 0.38, wet: 1, kPa: 3, ooze: 0.4 });
addTissue("angioma", "spleen", { a: [0.060, 0.013, 0.026], b: [0.135, 0.030, 0.050], c: [0.03, 0.008, 0.02], under: [0.26, 0.035, 0.06], thin: 0.16, size: 5, vessels: 0.8, sheet: 22, relief: [0.10, 0.06, 0.02], rough: 0.32, wet: 1, kPa: 5, ooze: 9 });
addTissue("liverRaw", "hepar" as Kind, { a: [0.150, 0.034, 0.024], b: [0.225, 0.066, 0.042], c: [0.34, 0.05, 0.04], under: [0.45, 0.08, 0.05], pattern: 0, size: 2.4, vessels: 0.5, sheet: 9, relief: [0.09, 0.08, 0.04], rough: 0.4, wet: 0.95 });
addTissue("collapsed", "lung", { a: [0.27, 0.085, 0.085], b: [0.38, 0.15, 0.14], c: [0.05, 0.03, 0.035], under: [0.5, 0.14, 0.12], thin: 0.25, size: 5, relief: [0.09, 0.07, 0.04], rough: 0.4, wet: 0.95 });
addTissue("chestwall", "pleura", { a: [0.42, 0.17, 0.13], b: [0.54, 0.27, 0.21], c: [0.36, 0.04, 0.05], vessels: 0.9, sheet: 52, relief: [0.04, 0.03, 0.012], rough: 0.36, wet: 1 });
addTissue("dusky", "jejunal" as Kind, { a: [0.40, 0.145, 0.125], b: [0.50, 0.235, 0.195], c: [0.36, 0.03, 0.045], vessels: 1, sheet: 26 });
addTissue("milt", "spleen", { a: [0.105, 0.026, 0.036], b: [0.165, 0.048, 0.060], under: [0.35, 0.06, 0.08], relief: [0.05, 0.04, 0.015], rough: 0.4, wet: 0.85 });
addTissue("sheathing", "fascia", { a: [0.50, 0.36, 0.29], b: [0.63, 0.49, 0.41], c: [0.42, 0.06, 0.06], under: [0.7, 0.42, 0.32], vessels: 0.45, sheet: 34, size: 1.1, relief: [0.02, 0.05, 0.02], rough: 0.4, kPa: 60, hard: "soft" });
addTissue("detrusor", "bladder", { a: [0.46, 0.165, 0.125], b: [0.57, 0.265, 0.205], c: [0.44, 0.04, 0.045], under: [0.75, 0.2, 0.13], pattern: 2, size: 2.4, vessels: 0.9, sheet: 40, relief: [0.05, 0.06, 0.02] });
addTissue("vesicalLining", "urothelium", { a: [0.52, 0.25, 0.185], b: [0.64, 0.375, 0.29], c: [0.5, 0.05, 0.045], relief: [0.09, 0.05, 0.015], size: 7 });
addTissue("swollenNode", "tumour", { a: [0.42, 0.20, 0.145], b: [0.55, 0.32, 0.24], c: [0.44, 0.04, 0.04], under: [0.65, 0.25, 0.17], vessels: 1, sheet: 13, relief: [0.05, 0.03, 0.01], rough: 0.34, wet: 1, ooze: 1.6 });
addTissue("perirenal", "omentum" as Kind, { a: [0.403, 0.214, 0.061], b: [0.715, 0.534, 0.167], size: 5.5, vessels: 0.6, sheet: 60, relief: [0.24, 0.10, 0.025] });
Object.assign(MATS, { polymer: { c: [0.34, 0.20, 0.50], metal: 0, rough: 0.3, coat: 0.7 }, lumen: { c: [0.13, 0.022, 0.02], metal: 0, rough: 0.35, coat: 0.8 }, membrane: { c: [0.42, 0.40, 0.34], metal: 0, rough: 0.15, coat: 1, alpha: 0.62 }, collagen: { c: [0.56, 0.49, 0.38], metal: 0, rough: 0.5, coat: 0.55 }, glue: { c: [0.50, 0.42, 0.24], metal: 0, rough: 0.12, coat: 1, alpha: 0.6 }, powder: { c: [0.66, 0.63, 0.55], metal: 0, rough: 0.95, coat: 0 }, rubber: { c: [0.40, 0.17, 0.062], metal: 0, rough: 0.45, coat: 0.5 } });

/* ---------------- instruments ---------------- */

addTool("soft-grasper", "retractor", "Bowel grasper", "无损伤肠钳", { model: "grasper" });
addTool("lap-knife", "hook", "Hook diathermy", "电钩", { model: "hook" });

addTool("blunt-sucker", "dissector", "Suction tip, used bluntly", "吸引器头（钝性剥离）", { model: "suction", takes: ["soft"], speed: 13, dry: 0.3 });
addTool("powder-gun", "probe", "Powder applicator", "止血粉喷洒器", { model: "irrigator", r: 3 });
addTool("glue-gun", "probe", "Glue applicator", "医用胶涂布器", { model: "syringe", r: 2 });
addTool("scope-tip", "dissector", "Tip of the laparoscope, pushed", "腹腔镜镜头（镜推法）", { model: "suction", takes: ["soft"], speed: 14, dry: 0.3, r: 2.4 });
// a yellowish film over the fat round the kidney
addTissue("gerota", "areolar", { a: [0.55, 0.36, 0.17], b: [0.72, 0.545, 0.30], c: [0.46, 0.05, 0.045], under: [0.8, 0.5, 0.25], thin: 0.5, pattern: 7, size: 5.5, vessels: 0.9, sheet: 38, relief: [0.09, 0.05, 0.015], rough: 0.34, wet: 1, kPa: 8, ooze: 0.6 });
addTissue("renalMass", "tumour", { a: [0.50, 0.27, 0.10], b: [0.62, 0.40, 0.18], c: [0.42, 0.04, 0.03], under: [0.7, 0.3, 0.12], pattern: 0, size: 6, vessels: 1, sheet: 17, relief: [0.1, 0.07, 0.03], rough: 0.34, wet: 1, kPa: 9, ooze: 3 });
addTissue("cortex", "kidney", { a: [0.30, 0.062, 0.038], b: [0.40, 0.11, 0.062], under: [0.6, 0.1, 0.06], pattern: 2, size: 1.4, vessels: 0.3, sheet: 12, relief: [0.05, 0.05, 0.03], rough: 0.4, wet: 0.95 });
addTissue("pheo", "tumour", { a: [0.36, 0.115, 0.075], b: [0.50, 0.225, 0.14], c: [0.46, 0.03, 0.03], under: [0.6, 0.2, 0.12], pattern: 0, size: 7, vessels: 1, sheet: 13, relief: [0.07, 0.05, 0.02], rough: 0.32, wet: 1, kPa: 8, ooze: 4 });
addTool("tacker", "probe", "Absorbable tacker", "可吸收钉枪", { model: "suction", r: 2 });
// the robot's instruments, held at the console
addTool("robot-scissors", "hook", "Monopolar curved scissors", "单极弯剪", { model: "scissors", r: 1.4, speed: 10 });
addTool("cold-scissors", "scissors", "Curved scissors, no current", "冷剪刀", { model: "scissors", r: 1.5 });
addTool("robot-bipolar", "dissector", "Fenestrated bipolar forceps", "有孔双极钳", { model: "bipolar" });
addTool("robot-seal", "bipolar", "Fenestrated bipolar forceps", "有孔双极钳", { model: "bipolar" });
addTool("robot-grasper", "grasper", "Cadiere forceps", "Cadiere抓钳", { model: "grasper" });
addTool("robot-spread", "retractor", "Cadiere forceps", "Cadiere抓钳", { model: "grasper" });
addTool("robot-needle", "needle", "Robotic needle driver", "机械臂持针器", { model: "needle" });
/** The field mopped clean: nothing left of what bled before (used where a part is changed for its mended self). */
export const mop = (t: Theatre): void => { const b = t.field.blood; for (const s of b.sources) s.open = 0; b.film.fill(0); b.stain.fill(0); b.pool = b.poolBlood = 0; };
/** Something put in shows whole at once, not from its first phase. */
export const lay = (t: Theatre, ...ids: string[]): void => { for (const id of ids) { t.field.show(id); const q = t.field.props.get(id); if (q) q.phase = q.goalPhase = 1; } };

/** A soft cyst half way through a narrow cut: waisted at the skin (z = 0), its far part still inside. */
addProp("cyst-out", (S) => ({ parts: [p(lathe([[0, S * 0.62], [S * 0.22, S * 0.585], [S * 0.34, S * 0.48], [S * 0.38, S * 0.34], [S * 0.33, S * 0.2], [S * 0.2, S * 0.09], [S * 0.1, S * 0.02], [S * 0.1, -S * 0.08], [S * 0.2, -S * 0.2]], 48, 3), "membrane" as Mat), p(join(...Array.from({ length: 7 }, (_, i) => { const a = i * 0.93, w = (z: number): number => S * 0.386 * Math.sin(Math.PI * clamp((z + 0.03) / 0.67, 0, 1)) ** 0.62; return bar(Array.from({ length: 9 }, (_, j) => { const z = 0.1 + 0.055 * j, b = a + 0.35 * noise3(j * 0.6, i, 1); return [Math.cos(b) * w(z), Math.sin(b) * w(z), z * S] as V3; }), (u) => S * 0.008 * (1 - 0.6 * u), { seg: 5 }); })), "red")] }));
/** A sheet of biological mesh laid on a surface: `along` its points row by row (`cols` in a row), from its own place; it unrolls from the middle as it is laid (phase). */
addProp("biomesh", (_S, a, k0) => {
  const P = a.along as V3[], C = a.cols as number, R = P.length / C, k = clamp(k0, 0.04, 1), at = (u: number, v: number): V3 => { const x = clamp(u, 0, 1) * (C - 1.0001), y = clamp(v, 0, 1) * (R - 1.0001), i = Math.floor(x), j = Math.floor(y), q = (r: number, c: number): V3 => P[r * C + c]; return lerp3(lerp3(q(j, i), q(j, i + 1), x - i), lerp3(q(j + 1, i), q(j + 1, i + 1), x - i), y - j); };
  const w = dist(at(0, 0.5), at(1, 0.5)), r = w * 0.04;
  const f = (u: number, v: number, up = 0): V3 => { const c = 0.09, qx = Math.abs(u - 0.5) * 2, qy = Math.abs(v - 0.5) * 2, over = Math.max(0, qx + qy - 2 + c) * 0.5, U = 0.5 + (u - 0.5) * (1 - over), V = 0.5 + (v - 0.5) * (1 - over), half = 0.5 * k, d = Math.abs(U - 0.5), s0 = Math.sign(U - 0.5) || 1, e = 0.01, p0 = at(0.5 + s0 * Math.min(d, half), V), tx = norm(sub(at(Math.min(1, 0.5 + s0 * Math.min(d, half) + e), V), at(Math.max(0, 0.5 + s0 * Math.min(d, half) - e), V))), ty = norm(sub(at(U, Math.min(1, V + e)), at(U, Math.max(0, V - e)))), o = norm(cross(tx, ty)), lift = 0.5 + up + 0.2 * noise3(U * 9, V * 6, 2) * k; if (d <= half) return mad(p0, o, lift); const t = ((d - half) * w) / r, g = r * (1 - 0.012 * t); return add(p0, add(mul(tx, s0 * Math.sin(t) * g), mul(o, lift + (1 - Math.cos(t)) * g))); };
  const cuts = join(...Array.from({ length: 12 }, (_, i) => Array.from({ length: 8 }, (_, j) => { const u = (i + 1 + (j % 2) * 0.5) / 13.5, v = (j + 1) / 9; return bar([f(u, v - 0.016, 0.25), f(u, v, 0.25), f(u, v + 0.016, 0.25)], (q) => w * 0.0026 * Math.sin(Math.PI * clamp(q, 0.06, 0.94)), { seg: 6 }); })).flat());
  return { parts: [p(sheet((u, v) => f(u, v), 60, 44), "collagen" as Mat), p(sheet((u, v) => f(1 - u, v, -0.6), 60, 44), "collagen" as Mat), p(cuts, "flesh" as Mat)], live: k < 0.999 ? 0.05 : undefined };
});
/** The points of such a sheet, `w` × `h` mm about `c`, laid on what `down` finds under each of them. */
export const sheetOn = (c: V3, x: V3, y: V3, w: number, h: number, down: (q: V3) => V3, cols = 19, rows = 13, up?: V3): { along: V3[]; cols: number } => {
  let P = Array.from({ length: rows * cols }, (_, i): V3 => sub(down(add(c, add(mul(x, ((i % cols) / (cols - 1) - 0.5) * w), mul(y, (Math.floor(i / cols) / (rows - 1) - 0.5) * h)))), c));
  const first = P, high = (q: V3, i: number): V3 => { const d = up ? (first[i][0] - q[0]) * up[0] + (first[i][1] - q[1]) * up[1] + (first[i][2] - q[2]) * up[2] : 0; return up && d > 0 ? mad(q, up, d) : q; };
  for (let k = 0; k < 4; k++) P = P.map((q, i): V3 => { const u = i % cols, v = Math.floor(i / cols), side = (a: number, b: number): V3 => { const r = P[clamp(v + b, 0, rows - 1) * cols + clamp(u + a, 0, cols - 1)], s = P[clamp(v - b, 0, rows - 1) * cols + clamp(u - a, 0, cols - 1)]; return mul(add(r, s), 0.5); }; const inU = u > 0 && u < cols - 1, inV = v > 0 && v < rows - 1, m = inU && inV ? mul(add(side(1, 0), side(0, 1)), 0.5) : inU ? side(1, 0) : inV ? side(0, 1) : q; return high(lerp3(q, m, 0.6), i); });
  return { cols, along: P };
};
/** Large-pore plastic mesh draped over what lies there: `along` its points row by row (`cols` in a row) from its own place; unrolls with the phase. */
addProp("drape-net", (_S, a, k0) => {
  const P = a.along as V3[], C = a.cols as number, R = P.length / C, k = clamp(k0, 0.05, 1), at = (u: number, v: number): V3 => { const x = clamp(u, 0, 1) * (C - 1.0001), y = clamp(v, 0, 1) * (R - 1.0001), i = Math.floor(x), j = Math.floor(y), q = (r: number, c: number): V3 => P[r * C + c]; return lerp3(lerp3(q(j, i), q(j, i + 1), x - i), lerp3(q(j + 1, i), q(j + 1, i + 1), x - i), y - j); };
  const w = dist(at(0, 0.5), at(1, 0.5)), r = w * 0.035, f = (u: number, v: number): V3 => { const c = 0.12, qx = Math.abs(u - 0.5) * 2, qy = Math.abs(v - 0.5) * 2, over = Math.max(0, qx + qy - 2 + c) * 0.5, U = 0.5 + (u - 0.5) * (1 - over), V = 0.5 + (v - 0.5) * (1 - over), half = 0.5 * k, d = Math.abs(U - 0.5), s0 = Math.sign(U - 0.5) || 1, p0 = at(0.5 + s0 * Math.min(d, half), V); if (d <= half) return p0; const t = ((d - half) * w) / r, g = r * (1 - 0.012 * t); return add(p0, [s0 * Math.sin(t) * g, 0, (1 - Math.cos(t)) * g]); };
  const NU = 34, NV = 26, line = (d: number, i: number, m: number): Shape => bar(Array.from({ length: 30 }, (_, j) => { const q = (i + 0.5) / m, t = j / 29, z = (0.18 * (j % 2 ? 1 : -1)) / m; return d ? f(t, clamp(q + z, 0, 1)) : f(clamp(q + z, 0, 1), t); }), w * 0.0017, { seg: 4, rings: 58 });
  return { parts: [p(join(...Array.from({ length: NU }, (_, i) => line(0, i, NU)), ...Array.from({ length: NV }, (_, i) => line(1, i, NV))), "white"), p(sheet((u, v) => f(u, v), 50, 40), "glass")], live: k < 0.999 ? 0.05 : undefined };
});
/** Absorbable tacks: a small violet coil at each of the points `along`, from their own place. */
addProp("tacks", (S, a) => ({ parts: [p(join(...(a.along as V3[]).map((q) => join(put(ringOf(S * 0.5, S * 0.17, 18), add(q, [0, 0, S * 0.3])), put(ringOf(S * 0.5, S * 0.15, 18), add(q, [0, 0, -S * 0.1])), put(rod(S * 0.17, -S * 0.4, S * 0.5, 10), q)))), "violet" as Mat)] }));
/** An end colostomy on the skin: a low, moist rosette of bowel with its opening. */
addProp("stoma", (S) => {
  const f = (u: number, v: number): V3 => { const t = u * 2 * Math.PI, r = S * (0.09 + 0.42 * v) * (1 + 0.05 * Math.sin(t * 5 + 1) * v + 0.05 * noise3(Math.cos(t) * 2, Math.sin(t) * 2, v * 3)), z = S * (0.24 * Math.sin(Math.PI * Math.min(1, 0.12 + 0.93 * v)) ** 0.7 - (v < 0.12 ? (0.12 - v) * 2.2 : 0)) + S * 0.015 * Math.sin(t * 11 + v * 7); return [Math.cos(t) * r, Math.sin(t) * r, z]; };
  return { parts: [p(sheet((u, v) => f(1 - u, v), 90, 30), "flesh" as Mat), p(put(ball(S * 0.16, 20), [0, 0, S * 0.045]), "lumen" as Mat)] };
});
/** A wristed instrument of the robot, held still in the picture: jaws at the origin along −z, wrist, then the 8 mm shaft going off along `way` (its own directions). `jaws`: "grasper", "scissors" or "needle". */
addProp("wrist", (S, a) => {
  const w = norm((a.way as V3) ?? [0.35, 0.1, 1]), k = S / 8, L = (a.length as number) ?? 170, cut2 = a.jaws === "scissors", gap = (a.open as number) ?? 0.16, P = (q: V3): V3 => mul(q, k);
  const jawOf = (s: number): Shape => put(cut2 ? bar([[0, 0, 0], [0.4, 0, -6], [1.5, 0, -11], [3, 0, -14.5]].map((q) => P(q as V3)), (u) => k * (1.5 - 0.95 * u), { seg: 12, flat: 0.5, up: [0, 1, 0] }) : join(bar([[0, 0, 0], [0.2, 0, -7], [0, 0, -15]].map((q) => P(q as V3)), (u) => k * (1.7 - 0.5 * u), { seg: 14, flat: 0.55, up: [0, 1, 0] }), ...Array.from({ length: 7 }, (_, i) => put(block(k * 2.2, k * 0.3, k * 0.6), P([0, -s * 0.9, -4 - i * 1.5])))), [0, 0, 0], [s * gap, 0, 0]);
  const e = (t: number): V3 => mul(w, k * t), yaw = bar([P([0, 0, -1]), P([0, 0, 3]), P([0, 0, 6])], k * 2.5, { seg: 18 }), cable = [0, 1, 2, 3].map((i) => { const c = Math.cos(i * 1.57 + 0.6) * 1.9, d = Math.sin(i * 1.57 + 0.6) * 1.9; return bar([P([c, d, 4]), add(P([c, d, 6]), e(3)), add(P([c * 0.9, d * 0.9, 6]), e(9))], k * 0.28, { seg: 6 }); });
  return { parts: [p(join(jawOf(1), jawOf(-1)), "steel"), p(join(yaw, put(rod(k * 1.1, -k * 3, k * 3, 16), [0, 0, 0], [0, Math.PI / 2, 0])), "satin"), p(join(...cable), "steel"), p(bar([P([0, 0, 6]), add(P([0, 0, 6]), e(5)), add(P([0, 0, 6]), e(10))], k * 2.9, { seg: 20 }), "satin"), p(bar([add(P([0, 0, 6]), e(9)), add(P([0, 0, 6]), e(14)), add(P([0, 0, 6]), e(16))], k * 4.05, { seg: 26 }), "steel"), p(bar([add(P([0, 0, 6]), e(15)), add(P([0, 0, 6]), e(60)), add(P([0, 0, 6]), e(L))], k * 4, { seg: 26 }), "dark")] };
});
/** The last piece of a robot arm over its port: collar on the sleeve, the carriage with its instrument, and the light that shows it is locked. */
addProp("robot-arm", (S, a, k0) => {
  const k = S / 60, L = (a.length as number) ?? 150, q = (x: number, y: number, z: number): V3 => [x * k, y * k, z * k];
  return { parts: [
    p(lathe([[4.6 * k, 0], [6.4 * k, 2 * k], [6.4 * k, 13 * k], [10.5 * k, 17 * k], [10.5 * k, 26 * k], [7 * k, 28 * k], [4.4 * k, 28 * k]], 34, 1), "satin"), p(put(ringOf(10.8 * k, 0.7 * k, 40), q(0, 0, 21)), "blue"),
    p(put(block(17 * k, 20 * k, 15 * k, 4 * k), q(0, 15, 23)), "white"), p(put(block(27 * k, 17 * k, L * k, 6 * k), q(0, 28, 16 + L / 2)), "white"), p(put(block(9 * k, 2 * k, (L - 24) * k, 0.9 * k), q(0, 19, 20 + L / 2)), "dark"),
    p(put(block(24 * k, 25 * k, 32 * k, 5 * k), q(0, 5, 92)), "black"), p(rod(4.1 * k, 26 * k, 80 * k, 24), a.scope ? "black" : "dark"), p(put(ringOf(8 * k, 1 * k, 40), q(0, 5, 108.5)), (k0 > 0.5 ? "cornea" : "white") as Mat), p(put(block(12 * k, 1.4 * k, 4 * k, 0.6 * k), q(0, 37, 46)), "blue"),
  ] };
});
/** The skin of a flank, the patient lying on the other side: head to the left of the picture, front of the belly up. The twelfth rib runs in from the left, the crest of the hip bone stands at the right. */
export function flank(o: { ports: PortAt[]; /** Length of a cut (mm) where it is more than the sleeve needs. */ lens?: (number | undefined)[]; size?: number; target?: [number, number]; fat?: number; mini?: { at: [number, number]; len: number; name: [string, string] }; props?: PropSpec[]; spots?: Record<string, V3>; left?: boolean }): FieldSpec {
  const size = o.size ?? 226, fat = o.fat ?? 13, [cx, cy] = o.target ?? [4, 0], W = size * 0.56, H = size * 0.43;
  const top = (x: number, y: number): number => { const crest = x - 82 + 0.0035 * (y - 6) ** 2, rib = x + 58 - 0.55 * y; return 16 - 0.0019 * (y - 6) ** 2 - 7 * Math.exp(-(((x - 14) / 56) ** 2)) + 8 / (1 + Math.exp(-crest / 6)) + 3.4 / (1 + Math.exp(rib / 6)) + 1.1 * Math.cos((rib + 6) * 0.3) * clamp(-rib / 24, 0, 1); };
  const solid: Sdf = rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - fat - 11) * 0.88, 0.3, 11, 7), at = (x: number, y: number): V3 => [x, y, top(x, y)], m = o.mini;
  const slits = o.ports.map((q, i) => { const [x, y] = q.at, l = o.lens?.[i], L = l ?? Math.max(q.mm + 1, size * 0.034); return { id: `port${i}`, name: n(`${q.name[0]} port wound`, `${q.name[1]}切口`), path: [-0.5, -0.25, 0, 0.25, 0.5].map((k): V3 => at(x + k * L, y)), out: [0, 0, 1] as V3, depth: fat + 3, max: l ? l * 0.62 : Math.max(4.6, q.mm * 0.5), in: ["wall"], spring: 0.35, thread: "nylon" as const }; });
  return {
    view: "open", size, camera: { at: [cx, cy - size * 0.92, size * 2.2], target: [cx, cy, 8], up: [0, 1, 0], fov: 21 },
    volumes: [{ id: "wall", name: n("the flank", "侧腹壁"), solid, lo: [cx - W, cy - H, -fat - 26], hi: [cx + W, cy + H, 34], h: size / 125, layers: [{ kind: "skin", in: rind(solid, 2.1) }, { kind: "fat", in: (x, y, z) => top(x, y) - z - fat }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - fat - 2.4 }, { kind: "muscle" }] }],
    slits: [...(m ? [{ id: "mini", name: n(...m.name), path: [-0.5, -0.25, 0, 0.25, 0.5].map((k): V3 => at(m.at[0] + k * m.len, m.at[1])), out: [0, 0, 1] as V3, depth: fat + 5, max: 24, in: ["wall"], spring: 0.2, thread: "nylon" as const }] : []), ...slits],
    props: [...o.ports.map((q, i) => { const [x, y] = q.at; return { id: `trocar${i}`, name: n(`the ${q.name[0]} port`, `${q.name[1]}套管`), model: "lap-port", at: [x, y, top(x, y) + 0.5] as V3, dir: norm([(x - cx) * 0.002, (y - cy) * 0.002 - 0.05, 1]), up: norm([0.4, 1, 0]), size: q.mm + 1.5, args: { band: (q.mm >= 10 ? "blue" : "green") as string } }; }), ...(o.props ?? [])],
    spots: { ...(m ? { mini: at(...m.at) } : {}), ...Object.fromEntries(o.ports.map((q, i) => [`fascia${i}`, at(...q.at)])), ...(o.spots ?? {}) },
    lo: [cx - W, cy - H, -fat - 24], hi: [cx + W, cy + H, 40], drape: { shape: "slot", w: size * 0.98, h: size * 0.72, z: 0 }, breathes: [0, 0, 1.1],
  };
}
/** A locking plastic clip pressed against tissue on the end of a thread: two curved legs, a hinge and a hook. Lies on its side: +z out of the tissue. */
addProp("lock-clip", (S) => {
  const h = S * 0.16, leg = (s: number): Shape => bar([[-S * 0.5, s * S * 0.05, h], [-S * 0.2, s * S * 0.16, h], [S * 0.2, s * S * 0.14, h], [S * 0.47, s * S * 0.04, h]], S * 0.085, { seg: 10, flat: 1.7, up: [0, 0, 1] });
  return { parts: [p(join(leg(1), leg(-1), put(rod(S * 0.12, h - S * 0.14, h + S * 0.14, 14), [-S * 0.52, 0, 0]), put(block(S * 0.14, S * 0.26, S * 0.26, S * 0.03), [S * 0.5, 0, h])), "polymer" as Mat), p(join(...[-0.2, 0, 0.2].map((x) => put(block(S * 0.03, S * 0.3, S * 0.05), [x * S, 0, h + S * 0.12]))), "polymer" as Mat)] };
});
/** A bulldog clamp across a vessel at the origin: jaws along x, its spring and tails behind. */
addProp("bulldog", (S) => {
  const jw = (s: number): Shape => join(bar([[-S * 0.24, s * S * 0.012, S * 0.02], [S * 0.1, s * S * 0.03, S * 0.03], [S * 0.34, s * S * 0.09, S * 0.03], [S * 0.62, -s * S * 0.1, S * 0.03], [S * 0.8, -s * S * 0.13, S * 0.03]], (u) => S * (0.03 + 0.018 * Math.min(1, u * 2)), { seg: 12, flat: 0.7, up: [0, 0, 1] }), ...Array.from({ length: 6 }, (_, i) => put(block(S * 0.012, S * 0.02, S * 0.075), [-S * 0.2 + i * S * 0.05, s * S * 0.012, S * 0.02])));
  return { parts: [p(join(jw(1), jw(-1)), "steel"), p(join(put(ringOf(S * 0.075, S * 0.02, 26), [S * 0.47, 0, S * 0.055]), put(ringOf(S * 0.075, S * 0.02, 26), [S * 0.47, 0, S * 0.005]), put(rod(S * 0.03, -S * 0.03, S * 0.1, 14), [S * 0.47, 0, 0])), "gold")] };
});
/** A balloon that opens the space behind the peritoneum, on its stem. */
addProp("dilator-ball", (S, _a, k) => { const r = S * (0.2 + 0.3 * clamp(k, 0, 1)); return { parts: [p(put(ball(r, 36), [0, 0, r * 0.62], [0, 0, 0]), "membrane" as Mat), p(rod(S * 0.09, r * 1.3, S * 2.2, 22), "blue"), p(rod(S * 0.14, S * 1.9, S * 2.2, 22), "white")], live: k < 0.99 ? 0.05 : undefined }; });
/**
 * A hollow organ along a line that will be stapled across: places on its walls, the two staple rows a cut leaves, and the
 * parting itself. `belly` lies inside its bend; `eye` is where it is seen from.
 */
export function tract(pts: V3[], r: (u: number) => number, belly: V3, eye: V3) {
  const line = new Curve(pts, 12), at = (u: number): V3 => line.at(u), past = (u: number) => { const c = at(u), t = line.tangent(u); return (q: V3): number => (q[0] - c[0]) * t[0] + (q[1] - c[1]) * t[1] + (q[2] - c[2]) * t[2]; };
  const flat = (q: V3, t: V3): V3 => { const k = q[0] * t[0] + q[1] * t[1] + q[2] * t[2]; return norm(mad(q, t, -k)); };
  /** On the outer (1) or inner (−1) side of the bend, `by` mm off the wall, turned `fore` towards the viewer. */
  const edge = (u: number, side: 1 | -1, by = 0, fore = 0.25): V3 => mad(at(u), norm(add(mul(flat(sub(at(u), belly), line.tangent(u)), side), [0, 0, fore])), r(u) + by);
  const rows = (id: string, u: number): PropSpec[] => [-1, 1].map((k): PropSpec => { const t = line.tangent(u), c = mad(at(u), t, k * 3.4), out = flat(sub(eye, c), t), w = norm(cross(t, out)), R = r(u) - 0.2; return { id: `${id}${k}`, name: n("the staple line", "钉线"), model: "staples", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 1.05, args: { along: [-1.25, -0.65, 0, 0.65, 1.25].map((a) => add(c, add(mul(w, Math.sin(a) * R), mul(out, Math.cos(a) * R)))), out } }; });
  const part = (vol: string, id: string, u: number) => (t: Theatre): void => { const c = at(u), s = past(u), R = r(u) + 5; t.field.take(vol, (x, y, z) => Math.max(Math.abs(s([x, y, z])) - 1.3, dist([x, y, z], c) - R - 4), add(c, [-R - 5, -R - 5, -R - 5]), add(c, [R + 5, R + 5, R + 5]), { at: c, dry: 0 }); lay(t, `${id}-1`, `${id}1`); };
  return { at, past, edge, rows, part };
}
/** The end of a balloon catheter in the bladder: the balloon with its tip, the shaft running back into the neck. */
addProp("foley", (S) => ({ parts: [p(put(ball(S * 0.5, 30), [0, 0, 0], [0, 0, 0], [1, 1, 0.92]), "membrane" as Mat), p(lathe([[0, S * 0.86], [S * 0.1, S * 0.82], [S * 0.15, S * 0.7], [S * 0.15, -S * 1.6]], 20, 1.2), "rubber" as Mat), p(put(ball(S * 0.05, 10), [S * 0.13, 0, S * 0.66], [0, 0, 0], [0.5, 1, 1.8]), "black")] }));
/** Haemostatic powder dusted over a raw surface: grains and small drifts within `size` of its place, on the ground given by `on`. */
addProp("dust", (S, a) => { const pts = a.along as V3[], out = norm(a.out as V3); return { parts: [p(join(...pts.map((q, i) => put(ball(S * (0.55 + 0.45 * Math.abs(noise3(i * 1.7, 2, 1))), 7), mad(q, out, S * 0.12), [noise3(i, 1, 1) * 2, noise3(i, 5, 1) * 2, i], [1.2, 0.8, 0.3]))), "powder" as Mat)] }; });

/** Loose areolar tissue filling a space: films and strands with gaps between, `open` for how airy it is; `grain` the size of its strands along x, y, z. */
export const froth = (s: Sdf, open = 0.1, grain: V3 = [3, 9, 9], seed = 1): Sdf => { const [gx, gy, gz] = grain, m = Math.min(gx, gy, gz) * 0.9; return (x, y, z) => { const d = s(x, y, z); if (d > 2) return d; const k = Math.abs(noise3(x / gx + seed, y / gy, z / gz)) + 0.45 * Math.abs(noise3(x / gx / 0.45, y / gy / 0.6 + seed, z / gz / 0.6)); return Math.max(d + 0.7 * noise3(x / 4, y / 4 + seed, z / 4), (k - 0.42 + open) * m); }; };
/**
 * Peritoneum shrink-wrapped over what lies beneath it, as seen from the front (+z): a sheet `thick` mm that follows `s`
 * over the window from `lo` to `hi`, smoothed so that it bridges the grooves. `at` gives its place over x, y.
 */
export function wrap(s: Sdf, lo: [number, number], hi: [number, number], from: number, o: { step?: number; thick?: number; lift?: number; soft?: number } = {}): { solid: Sdf; at: (x: number, y: number) => V3; z: (x: number, y: number) => number } {
  const st = o.step ?? 3, W = Math.ceil((hi[0] - lo[0]) / st) + 1, H = Math.ceil((hi[1] - lo[1]) / st) + 1, t = (o.thick ?? 2.4) / 2, F = new Float32Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const x = lo[0] + i * st, y = lo[1] + j * st; let z = from; for (let k = 0; k < 120 && z > from - 260; k++) { const d = s(x, y, z); if (d < 0.15) break; z -= Math.max(0.3, d * 0.8); } F[j * W + i] = z; }
  const base = F.slice(), blur = (keep: boolean): void => { const G = F.slice(); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let q = 0, n = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const x = Math.min(W - 1, Math.max(0, i + a)), y = Math.min(H - 1, Math.max(0, j + b)), w = a && b ? 1 : a || b ? 2 : 4; q += G[y * W + x] * w; n += w; } const m = q / n; F[j * W + i] = keep ? Math.max(m, base[j * W + i]) : m; } };
  for (let k = 0; k < (o.soft ?? 8); k++) blur(true);
  blur(false);
  const lift = (o.lift ?? 1) + t, z = (x: number, y: number): number => { const u = clamp((x - lo[0]) / st, 0, W - 1.001), v = clamp((y - lo[1]) / st, 0, H - 1.001), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * W + i; return (F[k] * (1 - a) + F[k + 1] * a) * (1 - b) + (F[k + W] * (1 - a) + F[k + W + 1] * a) * b + lift; };
  return {
    z, at: (x, y) => [x, y, z(x, y) + t],
    solid: (x, y, zz) => { const d0 = zz - z(x, y); if (d0 > 14 || d0 < -14) return Math.abs(d0) * 0.4; const gx = (z(x + st, y) - z(x - st, y)) / (2 * st), gy = (z(x, y + st) - z(x, y - st)) / (2 * st); return Math.max(Math.abs(d0) / Math.sqrt(1 + gx * gx + gy * gy) - t * (1 + 0.25 * noise3(x / 7, y / 7, 3)), lo[0] + 1 - x, x - hi[0] + 1, lo[1] + 1 - y, y - hi[1] + 1); },
  };
}

/* ---------------- bowel ---------------- */

/** A torn film between two edges: filmy adhesions, fibrin strung between loops. */
export const veil = (a: V3[], b: V3[], thick = 1.3, holes = 0.05, seed = 1, sag: V3 = [0, 0, 0]): Sdf => { const w = fan(a, b, thick, 2, { lumps: 0.6, seed, sag }); return (x, y, z) => { const d = w(x, y, z); return d > 3 ? d : Math.max(d, (fbm3(x / 7 + seed, y / 7, z / 7, 2) - holes) * 6); }; };

/** Bowel that can be opened: a wall of `wall` mm round an empty lumen. */
export const pipe = (pts: V3[], r: number, wall: number, seed = 0): Sdf => cut(bowel(pts, r, seed), bowel(pts, r - wall, seed));
/** Reddened round a place: deep red in the middle, paling outwards, its edges broken up. */
export const flush = (c: V3, r: number, deep: number, outer: Sdf): VolSpec["layers"] => {
  const d = (x: number, y: number, z: number): number => Math.hypot(x - c[0], y - c[1], z - c[2]) + r * 0.75 * fbm3(x / (r * 0.42), y / (r * 0.42), z / (r * 0.42), 3), top = (x: number, y: number, z: number): number => -outer(x, y, z) - deep;
  return [{ kind: "inflamed", in: (x, y, z) => Math.max(d(x, y, z) - r * 0.62, top(x, y, z)) }, { kind: "flushed", in: (x, y, z) => Math.max(d(x, y, z) - r, top(x, y, z)) }];
};
/** Pus and fibrin lying over and between things: a ragged skin on `on`, where `where` allows. */
export const slough = (on: Sdf, where: Sdf, thick = 2.2, seed = 1): Sdf => (x, y, z) => {
  const w = where(x, y, z);
  if (w > 6) return w;
  const d = on(x, y, z);
  if (d > thick * 3 + 3 || d < -3) return Math.max(3, Math.abs(d) - 3);
  const k = fbm3(x / 9 + seed, y / 9, z / 9, 2);
  return Math.max(d - thick * (0.8 + 0.9 * k + 0.25 * noise3(x * 0.5, y * 0.5, z * 0.5)), -d - 1.2, w + 6 * noise3(x / 5, y / 5 + seed, z / 5), (-0.2 - k) * 9);
};
/** A man's pelvis for a look, a washout and a drain: bladder in front, rectum and sigmoid behind, a loop of small bowel. */
export function malePelvis(o: { props?: PropSpec[]; spots?: Record<string, V3>; fluid?: FieldSpec["fluid"]; pus?: boolean } = {}): FieldSpec {
  const b = bowl(), sig = colon(sigmoid(), 15, 2), loop = bowel([[86, -40, 52], [66, -50, 30], [40, -50, 14], [24, -36, 6], [40, -26, -6], [62, -34, 4], [80, -20, 30]], 12, 5), film = slough(loop, (x, y, z) => Math.hypot(x - 36, y + 38, z - 12) - 22, 1.8, 4);
  return {
    ...scope([0, 40, 104], [0, -8, -26], 100, [0, -0.9, 0.3]),
    volumes: [
      b.spec,
      { id: "sigmoid", name: n("the sigmoid colon and rectum", "乙状结肠与直肠"), solid: sig.solid, lo: [-100, -76, -92], hi: [22, 16, 60], h: 1.7, critical: true, layers: [{ kind: "taenia", in: both(sig.taenia, rind(sig.solid, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
      { id: "small", name: n("the small bowel", "小肠"), solid: loop, lo: [10, -70, -26], hi: [98, -4, 66], h: 1.6, critical: true, layers: [{ kind: "jejunal", to: 2.4 }, { kind: "mucosa" }] },
      ...(o.pus ? [{ id: "film", name: n("flakes of pus", "脓苔"), solid: film, lo: [8, -66, -16], hi: [64, -12, 38], h: 1.1, loose: true, layers: [{ kind: "fibrin" }] } as VolSpec] : []),
    ],
    props: o.props, spots: { bladder: [0, 34, -30], pouch: [4, -34, -56], left: [-60, -4, -40], ...(o.spots ?? {}) }, fluid: o.fluid, lo: [-90, -76, -90], hi: [90, 76, 50], breathes: [0.2, 0.5, 0.8],
  };
}

/* ---------------- the side wall of the pelvis, met face on ---------------- */

/**
 * External iliac vessels, obturator fossa, nerve and ureter on one side, with the peritoneum over them and the nodes in
 * their fat. The head end is to the left on the right side (`side` 1) and to the right on the left side (−1).
 */
export function iliac(side: 1 | -1, o: { swollen?: boolean; props?: PropSpec[] } = {}): FieldSpec {
  const m = (q: V3[]): V3[] => q.map((x) => [x[0] * side, x[1], x[2]]), en = side > 0 ? "right" : "left", zh = side > 0 ? "右侧" : "左侧", at = (x: number, y: number, z: number): V3 => [x * side, y, z];
  const EIA = m(wave([[-92, 6, -30], [-56, 8, -20], [-18, 13, -15], [20, 21, -18], [56, 31, -30], [92, 44, -52]], 1.6, 3)), EIV = m(wave([[-92, -8, -36], [-56, -6, -27], [-18, -1, -23], [20, 7, -26], [56, 17, -38], [90, 29, -58]], 1.4, 7));
  const NERVE = m(wave([[-88, -40, -60], [-50, -33, -52], [-14, -26, -47], [22, -17, -47], [54, -6, -54], [84, 6, -66]], 1, 5)), OBA = m(wave([[-60, -46, -48], [-28, -36, -47], [6, -28, -47], [38, -18, -50], [72, -4, -62]], 1.2, 9)), IIA = m(wave([[-58, 2, -26], [-50, -14, -30], [-40, -32, -34], [-22, -50, -38], [4, -64, -46], [20, -80, -58]], 1.2, 4)), URETER = m(wave([[-92, 20, -16], [-70, 8, -12], [-58, -12, -14], [-44, -34, -22], [-26, -62, -26], [-10, -112, -34]], 1.4, 2)), VAS = m([[96, 30, -36], [70, 8, -26], [40, -20, -20], [16, -58, -24], [-2, -112, -34]]);
  const psoas = rough(capsule(at(-150, 46, -52), at(140, 84, -78), 34, 28), 1.2, 16, 3), bed = rough(ellipsoid(at(0, -14, -190), [330, 260, 140]), 1.6, 20, 5), base = blend(10, psoas, bed);
  const lines = union(tube(EIA, 4.9), tube(EIV, 6), tube(NERVE, 1.9), tube(OBA, 1.8), tube(IIA, 3.6), tube(URETER, 2.4)), free = grow(lines, 0.25), big = o.swollen ? 1 : 0;
  const nodes = (c: V3, r: V3, seed: number, size: number): Sdf => blend(3, nodeFat(at(...c), r, seed), ...Array.from({ length: big ? 3 : 1 }, (_, i): Sdf => ellipsoid(at(c[0] + (i - 1) * r[0] * 0.5, c[1] + (i % 2 ? 4 : 0), c[2] + r[2] * 0.55), [size * (1 + 0.25 * i), size * 0.72, size * 0.7])));
  const packA = cut(cut(rough(tube(EIA.slice(1, 8).map((q) => add(q, [0, 6, 4])), (u) => 8.5 + 1.8 * Math.sin(u * 13)), 1.8, 6, 3), grow(base, -1)), free), lumpA = big ? union(ellipsoid(at(-22, 22, -8), [11, 7.5, 6.5]), ellipsoid(at(12, 28, -10), [9, 6.5, 6])) : ellipsoid(at(-6, 23, -10), [6.5, 4.5, 4.5]), extA = cut(blend(3, packA, lumpA), free);
  const FOSSA: V3 = [4, -13, -36], packB = nodes(FOSSA, [40, 11.5, 12], 4, big ? 9 : 5.5), lumpB = big ? union(ellipsoid(at(-14, -12, -27), [10, 7, 6]), ellipsoid(at(22, -8, -28), [8, 6, 5.5])) : ellipsoid(at(6, -10, -27), [6, 4.5, 4.5]), extB = cut(cut(blend(3, packB, lumpB), grow(union(tube(NERVE, 1.9), tube(OBA, 1.8)), 1.6)), union(tube(EIV, 6.2), grow(base, -1)));
  const over = union(base, lines, grow(extA, 0.4), grow(extB, 0.4), tube(VAS, 2.6)), film = wrap(over, [-112, -88], [112, 88], 40, { step: 3, thick: 3, lift: 0.6, soft: 5 }), beneath: Sdf = (x, y, z) => z + 2 - film.z(x, y);
  const box = (c: V3, r: V3): { lo: V3; hi: V3 } => ({ lo: add(at(...c), mul(r, -1)), hi: add(at(...c), r) }), opened: Sdf = (x, y) => (Math.hypot((x * side + 4) / 60, (y - 0.14 * x * side - 1) / 37) - 1) * 36 + 3 * Math.sin(x * 0.17) + 2 * Math.sin(y * 0.3);
  const line = [-48, -30, -10, 10, 30, 46].map((x): V3 => film.at(x * side, 13 + 0.17 * x));
  return {
    ...scope([0, -6, 98], [0, -2, -28], 112, [0, -0.9, 0.44]),
    volumes: [
      { id: "wall", name: n("the side wall of the pelvis", "侧盆壁"), solid: base, lo: [-116, -94, -88], hi: [116, 94, -8], h: 2.7, moves: 0.1, still: true, layers: [{ kind: "fatVeil", in: patches(20, 0.24, 3) }, { kind: "muscle" }] },
      { id: "leaf", name: n("the peritoneum over the iliac vessels", "髂血管表面腹膜"), solid: film.solid, lo: [-112, -88, -74], hi: [112, 88, 14], h: 1.6, layers: [{ kind: "veinVeil", in: grow(tube(EIV, 6), 5) }, { kind: "arteryVeil", in: grow(tube(EIA, 4.9), 5) }, { kind: "fatVeil", in: patches(18, 0.12, 5) }, { kind: "thinPeritoneum" }] },
      { id: "ext", name: n("the external iliac nodes", "髂外淋巴结"), solid: both(extA, beneath), ...box([-4, 20, -16], [58, 27, 20]), h: 1.2, layers: [{ kind: "swollenNode", in: lumpA }, { kind: "nodes" }] },
      { id: "obt", name: n("the obturator nodes", "闭孔淋巴结"), solid: both(extB, beneath), ...box([4, -13, -36], [50, 21, 17]), h: 1.15, layers: [{ kind: "swollenNode", in: lumpB }, { kind: "nodes" }] },
      { id: "haze", name: n("the loose tissue over the obturator nerve", "闭孔神经表面疏松组织"), solid: cut(cut(both(froth(tube(NERVE.slice(2, 9).map((q) => add(q, [0, -3, 3])), 6), 0, [9, 3, 9], 4), beneath), union(grow(union(tube(NERVE, 1.9), tube(OBA, 1.8)), 0.4), extB)), grow(base, -0.5)), ...box([-6, -26, -46], [62, 26, 18]), h: 1.05, loose: true, layers: [{ kind: "cobweb" }] },
    ],
    tubes: [
      { id: "artery", name: n(`the ${en} external iliac artery`, `${zh}髂外动脉`), kind: "bigArtery", pts: EIA, r: 4.9, flow: "artery", critical: true }, { id: "vein", name: n(`the ${en} external iliac vein`, `${zh}髂外静脉`), kind: "bigVein", pts: EIV, r: 6, flow: "vein", critical: true },
      { id: "nerve", name: n(`the ${en} obturator nerve`, `${zh}闭孔神经`), kind: "cordNerve", pts: NERVE, r: 1.9, critical: true }, { id: "obv", name: n(`the ${en} obturator vessels`, `${zh}闭孔血管`), kind: "bigVein", pts: OBA, r: 1.8, flow: "vein" },
      { id: "internal", name: n(`the ${en} internal iliac artery`, `${zh}髂内动脉`), kind: "bigArtery", pts: IIA, r: 3.6, flow: "artery", critical: true }, { id: "ureter", name: n(`the ${en} ureter`, `${zh}输尿管`), kind: "ureter", pts: URETER, r: 2.4, flow: "urine", critical: true },
    ],
    slits: [{ id: "line", name: n("the peritoneum along the external iliac artery", "沿髂外动脉的腹膜"), path: line, out: [0, 0.1, 1], depth: 3.4, max: 8, in: ["leaf"], spring: 0.5 }],
    regions: {
      [`${en}Leaf`]: { in: "leaf", region: (x, y, z) => Math.max(film.solid(x, y, z) - 1.5, opened(x, y, z)), lo: [-68, -44, -70], hi: [68, 48, 6], name: n("the peritoneum and vessel sheath", "腹膜及血管鞘") },
      [`${en}Ext`]: { in: "ext", region: (x, y, z) => extA(x, y, z) - 1, ...box([-4, 20, -16], [58, 27, 20]), name: n("the external iliac nodes, along and above the artery", "沿髂外动脉的淋巴脂肪组织") },
      [`${en}Haze`]: { in: "haze", region: () => -9, ...box([-6, -26, -46], [62, 26, 18]), name: n("the obturator nerve, before any energy is used here", "闭孔神经（使用能量器械前）") },
      [`${en}Obt`]: { in: "obt", region: (x, y, z) => extB(x, y, z) - 1, ...box([4, -13, -36], [50, 21, 17]), name: n("the obturator nodes, off the nerve and under the vein", "神经上方、静脉下方的闭孔淋巴结") },
    },
    props: [{ id: "bag", name: n("the bag for these nodes", "淋巴结标本袋"), model: "bag", at: at(34, -36, 6), dir: [0.1, 0.4, 0.9], size: 34 }, ...(o.props ?? [])],
    spots: { nerveAt: NERVE[5], arteryAt: EIA[5], ureterAt: URETER[4], fossa: at(4, -14, -40) },
    lo: [-104, -78, -84], hi: [104, 80, 30], breathes: [0.1, 0.4, 0.6], pulses: 0.4,
  };
}
