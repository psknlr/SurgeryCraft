/**
 * Keyhole operations in the belly: the skin with its ports, and the organs as the laparoscope shows them.
 * Two ways of looking share this file. Upper abdomen (`up`): the scope at the navel looks to the head, so the patient's
 * right is at the left of the picture. Pelvis (`low`): it looks to the feet, so the patient's right is at the right.
 * In both +y is towards the front of the belly, −z away from the eye, in mm.
 */
import type { FieldSpec, Name, PropSpec, SlitSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rind, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue, type Kind } from "../core/tissue.ts";
import { add, clamp, cross, Curve, dist, dot, lerp3, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import type { Theatre } from "../core/theatre.ts";
import { n } from "../cases/book.ts";
import { colon } from "./parts.ts";
import { addProp } from "../view/props.ts";
import { ball, bar, block, join, lathe, plate, put, ringOf, rod, sheet } from "../view/shape.ts";
import type { Shape } from "../view/gl.ts";
import { MATS, type Mat, type Part } from "../view/instruments.ts";

/* ---------------- tissues the common list lacks ---------------- */

addTissue("diaphragm", "muscle", { a: [0.33, 0.115, 0.085], b: [0.47, 0.215, 0.16], c: [0.36, 0.03, 0.035], under: [0.7, 0.18, 0.11], thin: 0.35, size: 4.2, vessels: 0.45, sheet: 62, relief: [0.05, 0.07, 0.02], rough: 0.42, wet: 0.85, kPa: 40, ooze: 1 });
addTissue("centralTendon", "pericardium", { a: [0.47, 0.285, 0.235], b: [0.58, 0.40, 0.335], c: [0.42, 0.06, 0.07], under: [0.8, 0.34, 0.26], thin: 0.35, size: 5, vessels: 0.95, sheet: 58, relief: [0.03, 0.025, 0.008], rough: 0.4, wet: 0.8, kPa: 200, hard: "soft", ooze: 0.3 });
addTissue("thinPeritoneum", "peritoneum", { a: [0.55, 0.265, 0.195], b: [0.655, 0.385, 0.29], c: [0.42, 0.04, 0.05], vessels: 0.85, sheet: 66, relief: [0.07, 0.05, 0.02], rough: 0.36, wet: 1, thin: 0.55, kPa: 40 });
addTissue("veinVeil", "peritoneum", { a: [0.40, 0.205, 0.195], b: [0.53, 0.31, 0.275], c: [0.36, 0.04, 0.05], vessels: 0.5, sheet: 60, relief: [0.04, 0.03, 0.01], rough: 0.34, wet: 1, thin: 0.5, kPa: 40 });
addTissue("arteryVeil", "peritoneum", { a: [0.58, 0.20, 0.14], b: [0.68, 0.33, 0.23], c: [0.5, 0.05, 0.045], vessels: 0.5, sheet: 60, relief: [0.03, 0.03, 0.01], rough: 0.34, wet: 1, thin: 0.5, kPa: 40 });
addTissue("omentum", "mesentery", { a: [0.437, 0.232, 0.066], b: [0.745, 0.557, 0.174], c: [0.44, 0.03, 0.028], under: [0.87, 0.44, 0.10], pattern: 1, size: 5, vessels: 1, sheet: 44, relief: [0.20, 0.09, 0.02], wet: 1, rough: 0.36 });
addTissue("fatVeil", "omentum" as Kind, { a: [0.437, 0.232, 0.066], b: [0.715, 0.534, 0.167], c: [0.42, 0.04, 0.045], size: 3.6, relief: [0.11, 0.06, 0.02], vessels: 0.8, sheet: 50 });
addTissue("hepar", "liver", { a: [0.118, 0.036, 0.026], b: [0.172, 0.058, 0.039], under: [0.36, 0.08, 0.045], thin: 0.1, relief: [0.05, 0.035, 0.014], rough: 0.42, wet: 0.7 });
addTissue("islet", "tumour", { a: [0.33, 0.10, 0.075], b: [0.47, 0.20, 0.15], c: [0.38, 0.02, 0.03], under: [0.65, 0.14, 0.09], thin: 0.3, size: 3, vessels: 0.9, sheet: 14, relief: [0.08, 0.04, 0.01], rough: 0.36, wet: 1, kPa: 40 });
addTissue("silicone", "cyst", { a: [0.52, 0.54, 0.53], b: [0.62, 0.64, 0.62], c: [0.4, 0.4, 0.4], under: [0.6, 0.6, 0.6], vessels: 0, relief: [0, 0, 0.002], rough: 0.3, wet: 0.6, kPa: 900, hard: "none", ooze: 0 });

/* ---------------- things put in ---------------- */

addTissue("fallopian", "mucosa", { a: [0.50, 0.15, 0.115], b: [0.61, 0.265, 0.20], c: [0.46, 0.035, 0.035], under: [0.8, 0.2, 0.13], thin: 0.4, vessels: 0.85, sheet: 24, relief: [0.06, 0.05, 0.02], rough: 0.36, wet: 0.95, kPa: 20, ooze: 1.4 });
addTissue("ligament", "tendon", { a: [0.52, 0.235, 0.175], b: [0.62, 0.34, 0.255], c: [0.45, 0.05, 0.05], under: [0.8, 0.3, 0.2], vessels: 0.5, sheet: 26, size: 1.4, relief: [0.03, 0.06, 0.03], rough: 0.4, wet: 0.95, kPa: 60, hard: "soft", ooze: 0.6 });
addTissue("ovarian", "ovary", { a: [0.55, 0.38, 0.31], b: [0.66, 0.50, 0.42], c: [0.5, 0.06, 0.05], under: [0.8, 0.4, 0.3], thin: 0.35, vessels: 0.45, sheet: 26, size: 4, relief: [0.10, 0.05, 0.015], rough: 0.4, wet: 0.9 });
addTissue("adhesion", "areolar", { a: [0.58, 0.33, 0.26], b: [0.68, 0.46, 0.36], c: [0.5, 0.04, 0.04], vessels: 0.9, sheet: 20, size: 1.3, relief: [0.05, 0.08, 0.04], rough: 0.4, wet: 1, kPa: 8, ooze: 0.6 });
addTissue("flame", "vascularTumour", { a: [0.40, 0.040, 0.040], b: [0.52, 0.115, 0.085], c: [0.10, 0.02, 0.02], size: 2.2, relief: [0.10, 0.10, 0.04], wet: 1, ooze: 4 });
addTissue("vesicle", "melanoma", { a: [0.13, 0.035, 0.030], b: [0.26, 0.085, 0.060], c: [0.3, 0.03, 0.03], size: 1.8, relief: [0.12, 0.10, 0.04], rough: 0.25, wet: 1, kPa: 8, ooze: 1 });
addTissue("capsule", "cyst", { a: [0.50, 0.33, 0.27], b: [0.61, 0.45, 0.37], c: [0.44, 0.04, 0.045], under: [0.75, 0.4, 0.3], thin: 0.4, vessels: 1, sheet: 40, relief: [0.06, 0.03, 0.01], rough: 0.32, wet: 1, kPa: 60, ooze: 0.8 });
addTissue("fishflesh", "carcinoma", { a: [0.52, 0.34, 0.27], b: [0.64, 0.49, 0.40], c: [0.44, 0.03, 0.03], size: 4, vessels: 0.5, sheet: 16, relief: [0.18, 0.13, 0.05], rough: 0.4, wet: 0.95, kPa: 8, ooze: 2.4 });
addTissue("ductVeil", "peritoneum", { a: [0.42, 0.33, 0.17], b: [0.53, 0.43, 0.25], c: [0.42, 0.05, 0.045], vessels: 0.8, sheet: 26, relief: [0.03, 0.03, 0.01], rough: 0.34, wet: 1, thin: 0.5, kPa: 40 });
addTissue("bigArtery", "artery", { a: [0.50, 0.205, 0.15], b: [0.60, 0.31, 0.225], c: [0.5, 0.05, 0.04], under: [0.8, 0.2, 0.12], thin: 0.35, pattern: 0, size: 5, vessels: 0.6, sheet: 22, relief: [0.03, 0.02, 0.01], rough: 0.34 });
addTissue("bigVein", "vein", { a: [0.17, 0.105, 0.165], b: [0.27, 0.175, 0.235], c: [0.35, 0.05, 0.06], under: [0.3, 0.12, 0.25], vessels: 0.35, sheet: 24, relief: [0.03, 0.03, 0.01] });
addTissue("cordNerve", "nerve", { a: [0.55, 0.44, 0.29], b: [0.66, 0.56, 0.40], c: [0.5, 0.06, 0.05], under: [0.85, 0.55, 0.32], thin: 0.35, size: 0.7 });
addTissue("treated", "carcinoma", { a: [0.24, 0.10, 0.065], b: [0.37, 0.22, 0.135], c: [0.32, 0.03, 0.03], under: [0.6, 0.25, 0.12], thin: 0.25, size: 7, vessels: 1, sheet: 22, relief: [0.17, 0.09, 0.03], rough: 0.48, wet: 0.8, kPa: 12, ooze: 1.2 });
addTissue("gall", "gallbladder", { a: [0.23, 0.235, 0.155], b: [0.34, 0.315, 0.20], c: [0.38, 0.03, 0.03], under: [0.40, 0.34, 0.12], thin: 0.4, vessels: 0.8, sheet: 34, relief: [0.04, 0.03, 0.01], rough: 0.32 });
addTissue("belly", "stomach", { a: [0.50, 0.215, 0.165], b: [0.61, 0.325, 0.245], c: [0.46, 0.045, 0.045], under: [0.75, 0.22, 0.14], thin: 0.35, vessels: 0.7, sheet: 74, relief: [0.05, 0.04, 0.015], rough: 0.38, wet: 0.95 });
addTissue("lobules", "pancreas", { a: [0.54, 0.31, 0.19], b: [0.66, 0.45, 0.29], c: [0.44, 0.04, 0.035], under: [0.8, 0.35, 0.18], thin: 0.4, size: 3.4, vessels: 0.55, sheet: 30, relief: [0.16, 0.08, 0.02], rough: 0.4 });
addTissue("nodes", "omentum" as Kind, { oil: 0.3, a: [0.50, 0.26, 0.11], b: [0.62, 0.40, 0.20], c: [0.44, 0.03, 0.028], size: 3.4, vessels: 1, sheet: 20, relief: [0.2, 0.1, 0.03], wet: 1 });
addTissue("jejunal", "serosa", { a: [0.48, 0.215, 0.165], b: [0.585, 0.315, 0.24], c: [0.46, 0.045, 0.045], under: [0.72, 0.21, 0.14], thin: 0.35, vessels: 0.95, sheet: 34, relief: [0.05, 0.05, 0.02], rough: 0.38 });
addTissue("invaded", "carcinoma", { a: [0.42, 0.185, 0.14], b: [0.60, 0.41, 0.32], c: [0.42, 0.03, 0.03], under: [0.7, 0.28, 0.2], size: 5, vessels: 1, sheet: 16, relief: [0.14, 0.09, 0.03], rough: 0.42, wet: 0.95 });
addTissue("womb", "uterus", { a: [0.49, 0.185, 0.145], b: [0.60, 0.285, 0.225], c: [0.44, 0.035, 0.04], under: [0.78, 0.2, 0.13], thin: 0.35, vessels: 0.75, sheet: 58, relief: [0.04, 0.03, 0.012], rough: 0.36, wet: 0.95 });
// near-infrared picture: the white light dimmed to a cold grey, and what holds the dye shining green
for (const [id, like, a, b] of [["nirFat", "omentum", 0.10, 0.17], ["nirSoft", "thinPeritoneum", 0.075, 0.125], ["nirGland", "lobules", 0.13, 0.20], ["nirDark", "hepar", 0.03, 0.05]] as const) addTissue(id, like as Kind, { a: [a * 0.92, a, a * 1.16], b: [b * 0.92, b, b * 1.14], c: [a * 0.5, a * 0.5, a * 0.6], under: [b * 0.8, b, b * 1.1], thin: 0.25 });
for (const [id, like, k] of [["glow", "islet", 1], ["glowLiver", "hepar", 0.75], ["glowFat", "omentum", 0.35], ["glowGland", "lobules", 0.55]] as const) addTissue(id, like as Kind, { a: [0.03 * k, 0.36 * k, 0.12 * k], b: [0.10 * k, 0.62 * k, 0.24 * k], c: [0.02, 0.2 * k, 0.08], under: [0.1 * k, 0.9 * k, 0.35 * k], thin: 0.7 });
// under the scope's single light bare metal mirrors only the dark: a greyer finish reads as steel there
Object.assign(MATS, { chrome: { c: [0.36, 0.37, 0.385], metal: 0.3, rough: 0.3, coat: 0.7, brush: 0.4 }, violet: { c: [0.10, 0.035, 0.22], metal: 0, rough: 0.45, coat: 0.6 }, dyeBlue: { c: [0.012, 0.045, 0.20], metal: 0, rough: 0.2, coat: 1 }, cloth: { c: [0.60, 0.59, 0.56], metal: 0, rough: 0.8, coat: 0 } });
const CHROME = "chrome" as Mat, VIOLET = "violet" as Mat, DYE = "dyeBlue" as Mat, CLOTH = "cloth" as Mat;
const p = (s: Shape, m: Mat, o: Partial<Part> = {}): Part => ({ s, m, ...o });
/** A laparoscopic port: ribbed sleeve, housing with its valve and the gas tap. */
addProp("lap-port", (S, a) => {
  const L = S * 5.4, r = S * 0.5, mat = (a.mat as Mat) ?? "clear", band = (a.band as Mat) ?? "blue";
  return {
    parts: [
      p(join(lathe([[r * 0.86, -L], [r, -L * 0.94], [r, 0], [r * 1.05, S * 0.2]], 30, 1), ...Array.from({ length: 12 }, (_, i) => put(ringOf(r * 1.02, S * 0.028, 26), [0, 0, -L * 0.62 + i * S * 0.24]))), "white"),
      p(lathe([[r * 1.05, S * 0.18], [S * 0.92, S * 0.42], [S * 1.02, S * 0.62], [S * 1.02, S * 1.5], [S * 0.9, S * 1.72], [r * 0.9, S * 1.78], [r * 0.78, S * 1.6]], 36, 0.9), "white"),
      p(lathe([[S * 1.035, S * 0.78], [S * 1.07, S * 0.84], [S * 1.07, S * 1.12], [S * 1.035, S * 1.18]], 36), band),
      p(rod(r * 0.82, S * 1.52, S * 1.62, 30), "black"),
      p(join(put(rod(S * 0.17, 0, S * 1.1, 14), [S * 0.9, 0, S * 0.98], [0, Math.PI / 2, 0]), put(rod(S * 0.24, 0, S * 0.24, 14), [S * 1.98, 0, S * 0.98], [0, Math.PI / 2, 0])), "white"),
      p(put(block(S * 0.62, S * 0.15, S * 0.16, S * 0.05), [S * 1.45, 0, S * 1.22]), mat === "clear" ? band : mat),
    ],
    sink: L * 0.8,
  };
});
/** Three-fingered liver retractor on its shaft. +z runs back to its port. */
addProp("fan", (S, _a, k) => {
  const w = 0.12 + 0.88 * clamp(k, 0, 1);
  const finger = (t: number): Shape => bar([[0, 0, S * 1.05], [Math.sin(t * w) * S * 0.45, 0, S * 0.55], [Math.sin(t * w) * S, 0, S * 1.05 - Math.cos(t * w) * S]], (u) => S * (0.055 + 0.02 * (1 - u)), { seg: 14, flat: 0.55, up: [0, 1, 0] });
  return { parts: [p(join(finger(-0.55), finger(0), finger(0.55)), CHROME), p(join(rod(S * 0.115, S * 1.0, S * 1.35), rod(S * 0.095, S * 1.3, S * 1.6)), CHROME), p(rod(S * 0.1, S * 1.55, S * 14, 26), "dark")], live: 0.08 };
});
/** A tube of silicone or cloth lying along a path; `stripe` adds the X-ray line, `holes` the side holes of its end. */
addProp("line", (S, a, k) => {
  const c = new Curve(a.along as V3[], 12), g = clamp(k, 0.02, 1), pts = Array.from({ length: 60 }, (_, i) => c.at((g * i) / 59)), holes = typeof a.holes === "number" ? a.holes : 0;
  const parts = [p(bar(pts, S, { seg: 14, rings: 150 }), (a.mat as Mat) ?? "white")];
  if (a.stripe) parts.push(p(bar(pts.map((q, i) => { const t = c.tangent((g * i) / 59), s = norm(cross(t, Math.abs(t[1]) < 0.8 ? [0, 1, 0] : [1, 0, 0])); return add(q, mul(cross(s, t), S * 0.8)); }), S * 0.26, { seg: 6, rings: 150 }), (a.stripe as Mat) ?? "blue"));
  if (holes) parts.push(p(join(...Array.from({ length: holes }, (_, i) => { const u = g * (1 - 0.02 - (i / holes) * 0.42), t = c.tangent(u), s = norm(cross(t, [0, 1, 0])); return put(ball(S * 0.3, 8), add(c.at(u), mul(add(mul(s, Math.sin(i * 2.4)), mul(cross(s, t), Math.cos(i * 2.4))), S * 0.86))); })), "black"));
  return { parts, live: 0.02 };
});
/** A running stitch over a closed wound: `along` its line on the surface, `out` away from the tissue, size: half the bite. */
addProp("running", (S, a, k) => {
  const c = new Curve(a.along as V3[], 12), out = norm(a.out as V3), m = (a.mat as Mat) ?? VIOLET, N = Math.max(3, Math.round(typeof a.n === "number" ? a.n : 9)), r = typeof a.gauge === "number" ? a.gauge : 0.35, g = clamp(k, 0.05, 1), pts: V3[] = [];
  for (let i = 0; i <= N * 8 * g; i++) {
    const t = i / 8, u = clamp(t / N, 0, 1), w = Math.cos(t * Math.PI * 2), lift = Math.sin(t * Math.PI * 2), f = c.at(u), s = norm(cross(c.tangent(u), out));
    pts.push(add(f, add(mul(s, S * w), mul(out, lift > 0 ? r * 1.1 + S * 0.10 * lift : -S * 0.4 * Math.abs(lift)))));
  }
  const knot = (u: number): Shape => { const f = c.at(u), s = norm(cross(c.tangent(u), out)); return join(put(ball(r * 2.1, 10), add(f, mul(out, r * 1.6))), bar([add(f, mul(out, r * 1.6)), add(f, add(mul(out, r * 5), mul(s, S * 0.4))), add(f, add(mul(out, r * 6), mul(s, S * 0.9)))], r * 0.8, { seg: 6 })); };
  return { parts: [p(bar(pts, r, { seg: 7, rings: pts.length * 2 }), m), p(join(knot(0.005), ...(g > 0.98 ? [knot(0.995)] : [])), m)], live: 0.06 };
});
/** A staple line: two rows of small staples along a path on the surface. */
addProp("staples", (S, a) => {
  const c = new Curve(a.along as V3[], 12), out = norm(a.out as V3), N = Math.max(4, Math.round(c.length / (S * 2.6)));
  return { parts: [p(join(...Array.from({ length: N * 2 }, (_, i) => { const u = (Math.floor(i / 2) + 0.5 + (i % 2) * 0.4) / N, t = c.tangent(Math.min(1, u)), s = norm(cross(t, out)), q = add(c.at(Math.min(1, u)), add(mul(s, (i % 2 ? 1 : -1) * S * 0.9), mul(out, S * 0.15))); return bar([mad(q, t, -S * 0.75), mad(q, t, S * 0.75)], S * 0.16, { seg: 6 }); })), CHROME)] };
});
/** Fluid that spreads over a surface from a place: `rows` of points down the way it runs, given on the surface. */
addProp("seep", (S, a, k) => {
  const c = new Curve(a.along as V3[], 12), out = norm(a.out as V3), g = clamp(k, 0.02, 1.1), L = c.length;
  const f = (u: number, v: number): V3 => {
    const t = u * Math.min(1, g), q = c.at(t), s = norm(cross(c.tangent(t), out)), edge = Math.sin(Math.PI * clamp(u * 0.94 + 0.05, 0, 1)) ** 0.5, w = S * edge * (0.75 + 0.45 * noise3(t * L * 0.09, 1, 3) + 0.2 * noise3(t * L * 0.3, 4, 1)) * (0.35 + 0.65 * Math.min(1, g * 1.4)), x = v * 2 - 1;
    return add(q, add(mul(s, x * w), mul(out, 0.25 + 0.55 * (1 - x * x) * edge)));
  };
  return { parts: [p(sheet(f, 60, 12), (a.mat as Mat) ?? DYE)], live: 0.03 };
});
/** Tape round a pedicle, its ends through a short tube (the Pringle tape). */
addProp("tape", (S, _a, k) => {
  const g = clamp(k, 0, 1), loop: V3[] = Array.from({ length: 40 }, (_, i) => { const t = (i / 39) * Math.PI * 1.86 + 0.2; return [Math.sin(t) * S * 0.78, -Math.cos(t) * S * 0.62 + S * 0.1, 0]; });
  return { parts: [p(bar(loop, S * 0.085, { seg: 10, rings: 90, flat: 0.32, up: [0, 0, 1] }), "white"), p(bar([[0, -S * 0.52, S * 0.05], [0, -S * 0.9, S * 0.4], [S * 0.3, -S * 1.3, S * 1.6], [S * 0.8, -S * 1.5, S * 4 * g]], S * 0.1, { seg: 14, open: true }), "clear"), p(bar([[0, -S * 0.5, 0], [0, -S * 0.9, S * 0.4], [S * 0.3, -S * 1.3, S * 1.6], [S * 0.8, -S * 1.5, S * 4.6 * g]], S * 0.04, { seg: 8 }), "white")], live: 0.1 };
});
/** A small ultrasound head held in a grasper: flat on the tissue, its lead running back. */
addProp("dropin", (S) => ({ parts: [p(put(block(S, S * 0.3, S * 0.2, S * 0.08), [0, 0, S * 0.1]), "white"), p(put(block(S * 0.86, S * 0.2, S * 0.02), [0, 0, S * 0.005]), "black"), p(put(block(S * 0.3, S * 0.06, S * 0.3, S * 0.02), [0, 0, S * 0.32]), CHROME), p(bar([[S * 0.5, 0, S * 0.1], [S * 0.85, 0, S * 0.2], [S * 1.4, -S * 0.3, S * 0.9], [S * 1.8, -S * 0.6, S * 2.4]], S * 0.05, { seg: 10 }), "black")] }));
/** The bag closed round what was cut out, at the port it leaves by: size about its width. */
addProp("sack", (S) => {
  const q = (i: number, a: number): number => 1 + 0.10 * noise3(i * 0.7, Math.cos(a) * 1.6, Math.sin(a) * 1.6);
  const skin = sheet((u, v) => { const a = u * 2 * Math.PI, z = v, r = S * 0.5 * Math.sin(Math.PI * clamp(z * 0.86 + 0.07, 0, 1)) ** 0.7 * (z > 0.8 ? 1 - (z - 0.8) * 2.6 : 1) * q(z * 9, a) * (1 + 0.05 * Math.sin(a * 9) * z); return [Math.cos(a) * r, Math.sin(a) * r * 0.8, -S * 0.75 + z * S * 1.5]; }, 60, 40);
  return { parts: [p(skin, "clear"), p(put(ball(S * 0.36, 24), [0, 0, -S * 0.2], [0, 0, 0], [1, 0.78, 1.2]), "red"), p(join(put(ringOf(S * 0.2, S * 0.022, 30), [0, 0, S * 0.6], [0, 0, 0], [1, 0.8, 1]), bar([[S * 0.2, 0, S * 0.6], [S * 0.5, 0, S * 1.0], [S * 0.9, -S * 0.2, S * 1.1], [S * 1.4, -S * 0.5, S * 0.9]], S * 0.02, { seg: 7 })), "thread")] };
});
/** A gauze swab laid flat: `size` its width. */
addProp("lap-swab", (S, a) => {
  const h = typeof a.height === "number" ? a.height : S * 0.7, f = (u: number, v: number): V3 => { const x = u - 0.5, y = v - 0.5; return [x * S, y * h, S * (0.06 * noise3(x * 5, y * 5, 2) + 0.018 * noise3(x * 17, y * 15, 5)) + (typeof a.bow === "number" ? a.bow : 0) * (x * x + y * y)]; };
  const lines = [0, 1].flatMap((d) => Array.from({ length: 17 }, (_, i) => bar(Array.from({ length: 20 }, (_, j) => add(d ? f(j / 19, (i + 0.5) / 17) : f((i + 0.5) / 17, j / 19), [0, 0, S * 0.004])), S * 0.0045, { seg: 4, rings: 30 })));
  return { parts: [p(sheet(f, 30, 24), CLOTH), p(join(...lines), "white"), p(bar(Array.from({ length: 20 }, (_, j) => add(f(j / 19, 0.12), [0, 0, S * 0.006])), S * 0.012, { seg: 6 }), "blue")] };
});

/** Large-pore mesh, w × h, that unrolls as it is laid (phase) and hangs to the curve it lies on (`bow`, mm at the edge; `bowY` the other way). */
addProp("net", (S, a, k0) => {
  const num = (key: string, d: number): number => (typeof a[key] === "number" ? (a[key] as number) : d), H = num("height", S), bx = num("bow", 0), by = num("bowY", bx), k = clamp(k0, 0.04, 1), N = 17, r = S * 0.05;
  const f = (u: number, v: number): V3 => { const c = 0.12, qx = clamp(Math.abs(u - 0.5) * 2, 0, 1), qy = clamp(Math.abs(v - 0.5) * 2, 0, 1), over = Math.max(0, qx + qy - 2 + c) * 0.5, x = (u - 0.5) * S * (1 - over), y = (v - 0.5) * H * (1 - over), flat = k * S * 0.5, ax = Math.abs(x); let X = x, Z = 0; if (ax > flat) { const t = (ax - flat) / r, g = r * (1 - 0.012 * t); X = Math.sign(x) * (flat + Math.sin(t) * g); Z = (1 - Math.cos(t)) * g; } return [X, y, Z + bx * (2 * X / S) ** 2 + by * (2 * y / H) ** 2 + 0.35 * noise3(x * 0.12, y * 0.12, 3)]; };
  const line = (d: number, i: number): Shape => bar(Array.from({ length: 26 }, (_, j) => { const q = (i + 0.5) / N, t = j / 25, z = 0.16 * Math.sin(j * 1.9 + i) / N; return d ? f(t, clamp(q + z, 0, 1)) : f(clamp(q + z, 0, 1), t); }), S * 0.0052, { seg: 5, rings: 60 });
  const knots = join(...Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => put(ball(S * 0.0085, 6), f((i + 0.5) / N, (j + 0.5) / N)))).flat()), film = sheet(f, 30, 24);
  return { parts: [p(join(...[0, 1].flatMap((d) => Array.from({ length: N }, (_, i) => line(d, i)))), "white"), p(knots, "white"), p(film, "glass")], live: k < 0.999 ? 0.05 : undefined };
});

/* ---------------- shapes and places ---------------- */

/** A thing drawn along a path given in the field's own places (its frame is the field's). */
export const laid = (id: string, name: [string, string], model: string, size: number, along: V3[], args: Record<string, number | string | boolean | V3 | V3[]> = {}, shown = false): PropSpec => ({ id, name: n(...name), model, at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size, args: { along, ...args }, shown });
/** Where a line first meets a shape, from `at` along `dir`: a place on the surface. */
export function land(s: Sdf, at: V3, dir: V3, lift = 0): V3 {
  const d = norm(dir);
  let t = 0;
  for (let i = 0; i < 400 && t < 600; i++) {
    const q = mad(at, d, t), v = s(q[0], q[1], q[2]);
    if (v < 0.03) return mad(q, d, -lift);
    t += Math.max(0.08, v * 0.7);
  }
  return at;
}
export const slope = (s: Sdf, q: V3, e = 1.2): V3 => norm([s(q[0] + e, q[1], q[2]) - s(q[0] - e, q[1], q[2]), s(q[0], q[1] + e, q[2]) - s(q[0], q[1] - e, q[2]), s(q[0], q[1], q[2] + e) - s(q[0], q[1], q[2] - e)]);
/** Where the scope stands: from `at` to `to`; `size` the width of the picture there. */
export const scope = (at: V3, to: V3, size: number, down: V3, fov = 58): Pick<FieldSpec, "view" | "size" | "camera" | "down"> => ({ view: "scope", size, camera: { at, target: to, up: [0, 1, 0], fov }, down });
/**
 * Patches on a surface: where noise of this size runs above `over` (lesions, fat seen through, bruising). The edge
 * carries a lobule-sized fringe, because fat ends in a scallop of its own lobules and never in a drawn line.
 */
export const patches = (size: number, over: number, seed = 0, fringe = 0.3): Sdf => (x, y, z) =>
  (over - fbm3(x / size + seed, y / size + seed * 0.7, z / size, 2)) * size * 0.6 - fringe * size * 0.55 * fbm3(x / (size * 0.17) + 3.3, y / (size * 0.17), z / (size * 0.17), 2);

/* ---------------- the skin: ports in, ports out ---------------- */

export interface PortAt {
  at: [number, number];
  /** Sleeve width and so the length of the cut (mm). */
  mm: number;
  name: [string, string];
}
/** The blown-up belly from outside. Up the picture is the head, so the patient's right is at the left. Navel at 0, 0. */
export function front(o: { ports: PortAt[]; size?: number; fat?: number; target?: [number, number]; extra?: Partial<Pick<FieldSpec, "tubes" | "props" | "spots">>; volumes?: VolSpec[]; /** A longer cut to bring something out by: its middle, its length (mm) and way. */ mini?: { at: [number, number]; len: number; dir?: "x" | "y"; name: [string, string] } }): FieldSpec {
  const fat = o.fat ?? 14, size = o.size ?? 236, [cx, cy] = o.target ?? [0, 20], W = size * 0.56, H = size * 0.43;
  const top = (x: number, y: number): number => {
    let z = 26 * Math.exp(-((x / 150) ** 2) - ((y / 190) ** 2)) - 0.0011 * x * x - 0.00035 * y * y;
    // the rib edge and the hollow below it, the line down the middle
    const rib = y - (108 - 0.55 * Math.abs(x) - 0.0016 * x * x);
    z += 3.2 / (1 + Math.exp(-rib / 6)) - 1.0 * Math.exp(-((x / 9) ** 2)) * clamp((y - 6) / 24, 0, 1);
    z -= 8.5 * Math.exp(-((x / 6.2) ** 2) - ((y / 7.6) ** 2)) - 1.7 * Math.exp(-(((Math.hypot(x, y * 0.85) - 11.5) / 4.2) ** 2));
    return z;
  };
  const solid: Sdf = rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - fat - 10) * 0.88, 0.3, 11, 4);
  const at = (x: number, y: number): V3 => [x, y, top(x, y)];
  const m = o.mini, wide: SlitSpec[] = m ? [{ id: "mini", name: n(...m.name), path: [-0.5, -0.25, 0, 0.25, 0.5].map((k): V3 => (m.dir === "x" ? at(m.at[0] + k * m.len, m.at[1]) : at(m.at[0], m.at[1] + k * m.len))), out: [0, 0, 1], depth: fat + 5, max: 26, in: ["wall"], spring: 0.2, thread: "nylon" }] : [];
  const slits: SlitSpec[] = o.ports.map((q, i) => { const [x, y] = q.at, L = Math.max(q.mm + 1, size * 0.034); return { id: `port${i}`, name: n(`${q.name[0]} port wound`, `${q.name[1]}切口`), path: [at(x - L / 2, y), at(x, y), at(x + L / 2, y)], out: [0, 0, 1], depth: fat + 3, max: Math.max(4.6, q.mm * 0.5), in: ["wall"], spring: 0.35, thread: "nylon" }; });
  return {
    view: "open", size, camera: { at: [cx, cy - size * 0.92, size * 2.2], target: [cx, cy, 6], up: [0, 1, 0], fov: 21 },
    volumes: [{ id: "wall", name: n("the abdominal wall", "腹壁"), solid, lo: [cx - W, cy - H, -fat - 44], hi: [cx + W, cy + H, 34], h: size / 125, layers: [{ kind: "skin", in: rind(solid, 2.1) }, { kind: "fat", in: (x, y, z) => top(x, y) - z - fat }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - fat - 2.4 }, { kind: "muscle" }] }, ...(o.volumes ?? [])],
    slits: [...wide, ...slits], tubes: o.extra?.tubes,
    props: [...o.ports.map((q, i) => { const [x, y] = q.at, z = top(x, y), w = q.mm + 1.5; return { id: `trocar${i}`, name: n(`the ${q.name[0]} port`, `${q.name[1]}套管`), model: "lap-port", at: [x, y, z + 0.5] as V3, dir: norm([(x - cx) * 0.0022, (y - cy) * 0.0016 - 0.05, 1]), up: norm([0.4, 1, 0]), size: w, args: { band: (q.mm >= 10 ? "blue" : "green") as string } }; }), ...(o.extra?.props ?? [])],
    spots: { navel: at(0, 0), ...(m ? { mini: at(...m.at) } : {}), ...Object.fromEntries(o.ports.map((q, i) => [`fascia${i}`, at(...q.at)])), ...(o.extra?.spots ?? {}) },
    lo: [cx - W, cy - H, -fat - 40], hi: [cx + W, cy + H, 40], drape: { shape: "slot", w: size * 0.98, h: size * 0.72, z: 0 }, breathes: [0, 0, 1.3],
  };
}
/** Skin of the front of the belly at a place, for things laid on it. */
export const cutIn = (i: number, first = false): Goal[] => [{ do: "cut", slit: `port${i}`, ...(first ? { in: "skin" } : {}) }, { do: "place", prop: `trocar${i}`, tool: "trocar", tol: 5 }];
/** The first port by an open cut-down, then the scope and the gas. */
export const openEntry = (ok: [number, number], main = "main"): Goal[] => [
  ...cutIn(0, true),
  { do: "dial", in: main, label: n("gas pressure in the belly", "气腹压力"), unit: "mmHg", min: 0, max: 24, step: 1, start: 6, ok, on: (t, v) => t.body.gas(v) },
];
export const morePorts = (from: number, count: number): Goal[] => Array.from({ length: count }, (_, k) => cutIn(from + k, k === 0)).flat();
/** Gas out, ports out, the deep layer of the wide ones closed, then the skin. */
export const closeUp = (ports: PortAt[], main = "main"): Goal[] => [
  { do: "dial", in: main, label: n("the gas pressure, let down to zero", "气腹压力（放气至零）"), unit: "mmHg", min: 0, max: 14, step: 1, start: 12, ok: [0, 0], on: (t, v) => t.body.gas(v) },
  ...ports.flatMap((q, i): Goal[] => {
    const out = (t: Theatre): void => { for (let k = 0; k <= i; k++) t.field.show(`trocar${k}`, false); };
    return [
      ...(q.mm >= 10 ? [{ do: "hold", in: "skin", at: `fascia${i}`, tool: "needle", s: 1.4, first: out, of: n(`the fascia under the ${q.name[0]} port: close it with a deep stitch`, `${q.name[1]}切口深面筋膜：深部缝合关闭`) } as Goal] : []),
      { do: "stitch", in: "skin", slit: `port${i}`, n: q.mm >= 10 ? 2 : 1, first: out },
    ];
  }),
];
/** Start a loose piece away from where it belongs: `by` mm, to be brought back by hand (`reduce`). */
export const astray = (t: Theatre, piece: string, by: V3, turn = 0): void => { const q = t.pieceOf(piece); q.move = [...by]; q.goal = [...by]; q.turn = q.turnGoal = turn; };
/** Coagulate with the bipolar at a place along a tube, then cut there. */
export const sealCut = (tube: string, u: number, by: number, of: Name, o: { first?: (t: Theatre) => void; then?: (t: Theatre) => void; tool?: string } = {}): Goal[] => [
  { do: "hold", at: `${tube}@`, tool: "bipolar", s: 1.3, of, first: (t) => { (t.field.spec.spots ??= {})[`${tube}@`] = t.field.tubes.get(tube)!.curve.at(u); o.first?.(t); }, then: (t) => { t.field.close(tube, clamp(u - by, 0, 1), "burnt"); t.field.close(tube, clamp(u + by, 0, 1), "burnt"); } },
  { do: "divide", tube, at: u, tool: o.tool ?? "scissors", then: o.then },
];
/** What is cut out round a place: straight sided along the line of sight `along`, so that the cut can be followed, and rounded beneath. `r` its half width across and up, `deep` beneath the place. */
export function core(at: V3, along: V3, r: number, deep = r): Sdf {
  const s = norm(along);
  return (x, y, z) => { const px = x - at[0], py = y - at[1], pz = z - at[2], t = px * s[0] + py * s[1] + pz * s[2], q = (Math.max(0, t) * r) / deep, l = px * px + py * py + pz * pz - t * t; return (Math.sqrt(Math.max(0, l) + q * q) - r) * 0.95; };
}
/** The bag with what was cut out, on its way through the skin at a port. */
export const bagOut = (at: [number, number], size: number): PropSpec => ({ id: "sack", name: n("the bag with the specimen", "装有标本的标本袋"), model: "sack", at: [at[0], at[1], 26 + size * 0.62], dir: [0.12, -0.2, 1], up: [0, 1, 0], size });
/** The stitches of a closed wound become one running thread. */
export const runOn = (slit: string, prop: string) => (t: Theatre): void => { const s = t.field.slit(slit); s.sealed = true; s.stitches.length = 0; t.field.show(prop); const q = t.field.props.get(prop)!; q.phase = q.goalPhase = 1; };

/* ---------------- upper abdomen, seen from the navel towards the head ---------------- */

/** The dome over everything: diaphragm with its central tendon, muscle fibres running up to it, then the front wall. */
export function dome(o: { c?: V3; r?: V3; thick?: number; h?: number; lo: V3; hi: V3; tendon?: { c: V3; r: V3 }[]; still?: boolean; id?: string }): { spec: VolSpec; solid: Sdf } {
  const c = o.c ?? [0, 0, -20], r = o.r ?? [130, 92, 105], e = ellipsoid(c, r), th = o.thick ?? 5;
  const wave: Sdf = (x, y, z) => e(x, y, z) + 1.3 * fbm3(x / 30, y / 30, z / 30, 2) + 0.55 * noise3(x / 7, y / 7, z / 46);
  const solid: Sdf = (x, y, z) => { const d = wave(x, y, z); return Math.max(-d, d - th); };
  // the muscle runs into the tendon in fingers
  const lobes = (o.tendon ?? []).map((t): Sdf => { const s = ellipsoid(t.c, t.r); return (x, y, z) => { const d = s(x, y, z); if (Math.abs(d) > 26) return d; const a = Math.atan2(y - t.c[1], x - t.c[0]); return d + 5 * noise3(a * 7, 3, 1) + 4 * noise3(a * 19, d * 0.03, 5) + 1.5 * noise3(x / 5, y / 5, z / 5); }; });
  return { solid, spec: { id: o.id ?? "diaphragm", name: n("the diaphragm", "膈肌"), solid, lo: o.lo, hi: o.hi, h: o.h ?? 1.8, moves: 0.8, still: o.still, fibre: [0.05, 0.1, 1], layers: [...lobes.map((s) => ({ kind: "centralTendon", in: s })), { kind: "diaphragm" }] } };
}
/**
 * The liver: smooth front, sharp lower edge, the notch of the round ligament, the hollow under surface.
 * `at` moves it, `k` scales it; the shape itself has its edge near y = −20 and spans about x −140 … 95.
 */
export function liver(o: { at?: V3; k?: number; left?: boolean; edge?: number; big?: number } = {}): Sdf {
  const [ax, ay, az] = o.at ?? [0, 0, 0], k = o.k ?? 1, lift = o.edge ?? 0;
  const g = o.big ?? 1, right = ellipsoid([-62, 2, -58], [80 * g, 62 * g, 72 * g]), left = ellipsoid([44, 16, -56], [58, 34, 46]), mid = ellipsoid([-6, 12, -58], [52, 46, 58]);
  const body = o.left === false ? blend(34, right, mid) : blend(34, right, mid, left);
  const notch = capsule([9, -30, 14], [5, 2, -20], 5.5, 1.5), bed = capsule([-34, -34, 16], [-18, -46, -56], 13, 7);
  return (x0, y0, z0) => {
    const x = (x0 - ax) / k, y = (y0 - ay) / k, z = (z0 - az) / k;
    const d = body(x, y, z);
    if (d > 30) return d * k * 0.9;
    // the under surface runs back and down from the edge; the edge climbs to the left
    const e = -26 + lift + 0.17 * (x + 60) + 5 * Math.sin(x * 0.031 + 0.6) + 1.4 * noise3(x * 0.05, 2, 0), under = (e - y) * 0.94 + (z - 6) * 0.30 - 6 * Math.exp(-((z + 50) ** 2) / 1400);
    const a = d, b = under, h = Math.max(7 - Math.abs(a - b), 0) / 7, m = Math.max(a, b) + h * h * 7 * 0.25;
    const cut1 = -Math.min(notch(x, y, z), bed(x, y, z)), h2 = Math.max(6 - Math.abs(m - cut1), 0) / 6;
    return (Math.max(m, cut1) + h2 * h2 * 6 * 0.25 + 0.5 * fbm3(x / 14, y / 14, z / 14, 2)) * k * 0.9;
  };
}
/** The falciform ligament with the round ligament in its free edge: from the liver at `a` to the wall along `b`. */
export function falciform(a: V3[], b: V3[], rope = 5): Sdf {
  const w = fan(a, b, 2.2, 3), r = rough(tube([a[0], lerp3(a[0], b[0], 0.35), b[0]], rope), 1.2, 6, 3);
  return blend(6, w, r);
}
/**
 * A sheet between two edges, with room for its bounds at both ends: `web` in parts.ts for thin ligaments, but sampled
 * finer, sagging by `sag` mm along `down`, and thicker where fat follows its vessels.
 */
export function fan(a: V3[], b: V3[], thick: number, ribs = 7, o: { sag?: V3; seed?: number; lumps?: number } = {}): Sdf {
  const A = new Curve(a, 10), B = new Curve(b, 10), N = 22, M = 7, s = o.sag ?? [0, 0, 0], P: V3[][] = Array.from({ length: N }, (_, i) => Array.from({ length: M }, (_, j) => { const v = j / (M - 1); return add(lerp3(A.at(i / (N - 1)), B.at(i / (N - 1)), v), mul(s, Math.sin(Math.PI * v))); }));
  const lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9];
  for (const row of P) for (const q of row) for (let k = 0; k < 3; k++) (lo[k] = Math.min(lo[k], q[k])), (hi[k] = Math.max(hi[k], q[k]));
  const tris: { a: V3; e0: V3; e1: V3; m: V3; R: number; d00: number; d01: number; d11: number; den: number; u: number; v: number }[] = [];
  const put3 = (q0: V3, q1: V3, q2: V3, u: number, v: number): void => { const e0 = sub(q1, q0), e1 = sub(q2, q0), m = mul(add(q0, add(q1, q2)), 1 / 3), d00 = dot(e0, e0), d01 = dot(e0, e1), d11 = dot(e1, e1); tris.push({ a: q0, e0, e1, m, R: Math.max(dist(m, q0), dist(m, q1), dist(m, q2)), d00, d01, d11, den: d00 * d11 - d01 * d01 || 1e-9, u, v }); };
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < M - 1; j++) { const u = (i + 0.5) / (N - 1), v = (j + 0.5) / (M - 1); put3(P[i][j], P[i + 1][j], P[i][j + 1], u, v); put3(P[i + 1][j + 1], P[i][j + 1], P[i + 1][j], u, v); }
  const seed = o.seed ?? 2, lumps = o.lumps ?? 0.5;
  return (x, y, z) => {
    const out = Math.max(lo[0] - x, x - hi[0], lo[1] - y, y - hi[1], lo[2] - z, z - hi[2]);
    if (out > thick * 2.4 + 4) return out;
    let d2 = 1e9, u = 0, v = 0;
    for (const t of tris) {
      const mx = x - t.m[0], my = y - t.m[1], mz = z - t.m[2], q = mx * mx + my * my + mz * mz, near = Math.sqrt(d2) + t.R;
      if (q > near * near) continue;
      const wx = x - t.a[0], wy = y - t.a[1], wz = z - t.a[2], d20 = wx * t.e0[0] + wy * t.e0[1] + wz * t.e0[2], d21 = wx * t.e1[0] + wy * t.e1[1] + wz * t.e1[2];
      let a1 = (t.d11 * d20 - t.d01 * d21) / t.den, b1 = (t.d00 * d21 - t.d01 * d20) / t.den;
      if (a1 < 0) (a1 = 0), (b1 = clamp(d21 / t.d11, 0, 1));
      else if (b1 < 0) (b1 = 0), (a1 = clamp(d20 / t.d00, 0, 1));
      else if (a1 + b1 > 1) { a1 = clamp((t.d11 + d20 - t.d01 - d21) / (t.d00 + t.d11 - 2 * t.d01), 0, 1); b1 = 1 - a1; }
      const px = wx - a1 * t.e0[0] - b1 * t.e1[0], py = wy - a1 * t.e0[1] - b1 * t.e1[1], pz = wz - a1 * t.e0[2] - b1 * t.e1[2], r = px * px + py * py + pz * pz;
      if (r < d2) (d2 = r), (u = t.u), (v = t.v);
    }
    const rib = Math.max(0, Math.sin(u * ribs * Math.PI * 2 + 1.2 * Math.sin(v * 4 + seed))) ** 4;
    return Math.sqrt(d2) - thick * (0.66 + 0.55 * rib + lumps * (0.5 * noise3(x * 0.15 + seed, y * 0.15, z * 0.15) + 0.3 * Math.abs(noise3(x * 0.36, y * 0.36 + seed, z * 0.36))));
  };
}

/** The gallbladder: `base` its fundus at the liver's edge, `neck` where the cystic duct begins. */
export const gallbladder = (base: V3, neck: V3, r = 13): Sdf => { const m = lerp3(base, neck, 0.45), bend = add(neck, [3, 5, 4]); return rough(blend(14, sphere(base, r), capsule(base, m, r, r * 0.9), capsule(m, neck, r * 0.84, r * 0.42), capsule(neck, bend, r * 0.4, r * 0.24)), 0.7, 13, 5); };
/** The stomach along its middle line from the gullet to the pylorus, `r` its fullness: greater curve to the left (+x) and below. */
export const STOMACH: V3[] = [[22, 34, -104], [30, 28, -88], [48, 22, -70], [54, 2, -48], [44, -18, -28], [22, -28, -18], [-2, -24, -22], [-16, -16, -32]];
export const stomachR = (u: number): number => 7 + 21 * smooth(0.1, 0.32, u) - 4 * smooth(0.35, 0.6, u) - 11 * smooth(0.62, 0.96, u) + (u > 0.95 ? 1.5 : 0);
export function stomach(o: { pts?: V3[]; r?: (u: number) => number; flat?: number; fundus?: boolean } = {}): Sdf {
  const q = o.pts ?? STOMACH, body = tube(q, o.r ?? stomachR), f = o.fundus === false ? null : ellipsoid(add(q[2], [10, 14, -14]), [24, 24, 24]);
  return rough(f ? blend(16, body, f) : body, 1.4, 30, 7);
}
/** The apron of fat hanging from a line (the greater curve, the transverse colon): `drop` how it falls, thick and lobed. */
export const apron = (from: V3[], to: V3[], thick = 3.4, seed = 3): Sdf => { const f = fan(from, to, thick, 9, { lumps: 1.25, seed, sag: [0, 3, 6] }); return (x, y, z) => { const d = f(x, y, z); return d > thick * 2 || d < -thick * 2 ? d : d - 0.9 * Math.abs(fbm3(x / 5 + seed, y / 5, z / 5, 2)) * 1.8 + 0.3; }; };
/** A bed of fat with lymph nodes in it, round a place: `r` its half sizes. */
export const nodeFat = (c: V3, r: V3, seed = 1): Sdf => { const e = ellipsoid(c, r), k = Array.from({ length: 6 }, (_, i): Sdf => sphere([c[0] + r[0] * 0.75 * noise3(i * 1.7, seed, 0.3) * 1.3, c[1] + r[1] * 0.75 * noise3(i * 1.3, seed, 4.3) * 1.3, c[2] + r[2] * (0.55 + 0.3 * noise3(i, seed, 8))], 3 + 1.6 * Math.abs(noise3(i * 2.3, seed, 2)))); return rough(blend(3.5, rough(e, 2.2, 7, seed), ...k), 0.9, 3.4, seed); };
/** The pancreas along its line, flattened, in lobes. `line` runs from the tail (+x) to the head. */
export function pancreas(line: V3[], r: (u: number) => number, up: V3 = [0, 1, 0]): Sdf {
  const c = new Curve(line, 10), big = Math.max(...[0, 0.25, 0.5, 0.75, 1].map(r)), lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9];
  for (let i = 0; i <= 20; i++) { const q = c.at(i / 20); for (let k = 0; k < 3; k++) (lo[k] = Math.min(lo[k], q[k])), (hi[k] = Math.max(hi[k], q[k])); }
  return (x, y, z) => {
    const out = Math.max(lo[0] - x, x - hi[0], lo[1] - y, y - hi[1], lo[2] - z, z - hi[2]);
    if (out > big + 6) return out - big;
    const q: V3 = [x, y, z], { u } = c.nearest(q), t = c.tangent(u), d = sub(q, c.at(u)), w = norm(sub(up, mul(t, dot(up, t)))), v = cross(t, w), a = dot(d, w), b = dot(d, v), l = dot(d, t), R = r(u);
    const e = Math.sqrt(a * a + (b * 1.55) ** 2 + l * l) - R;
    return (e - 1.1 * Math.abs(noise3(x * 0.21, y * 0.21, z * 0.21)) * 2.2 - 0.5 * Math.abs(noise3(x * 0.5, y * 0.5, z * 0.5)) + 0.9) * 0.75;
  };
}

/**
 * The porta hepatis with the liver lifted: gallbladder, the ligament that carries bile duct (left, in front), artery and
 * portal vein, the duodenum below, the thin lesser omentum to its left. Scope from the navel.
 */
export const PORTA = { top: [2, 14, -50] as V3, foot: [-4, -36, -12] as V3, eye: [16, 2, 96] as V3, to: [-2, -14, -26] as V3 };
export function porta(o: { props?: PropSpec[]; spots?: Record<string, V3> } = {}): FieldSpec {
  const L = liver({ at: [-4, 46, -8], k: 1, big: 1.1 }), gb = gallbladder([-34, 8, 6], [-14, 2, -44], 11);
  const duct: V3[] = wave([[-8, 16, -48], [-9, -4, -34], [-12, -24, -20], [-14, -42, -14]], 0.8, 1), art: V3[] = wave([[8, 14, -50], [5, -2, -36], [8, -20, -22], [18, -30, -20], [36, -30, -30]], 1, 4);
  const vein: V3[] = [[0, 14, -54], [0, -8, -42], [0, -30, -28], [2, -44, -24]];
  const fold = rough(blend(10, tube([[-1, 18, -52], [-1, -2, -38], [-3, -22, -22], [-5, -42, -14]], (u) => 11 + 3 * u), capsule([-6, -20, -20], [6, -30, -16], 9)), 0.8, 9, 2);
  const v = veiled(fold, [{ along: duct.map((q) => land(fold, [q[0], q[1], 40], [0, 0, -1])), r: 2.7, kind: "ligament" }, { along: art.slice(0, 5).map((q) => land(fold, [q[0], q[1], 40], [0, 0, -1])), r: 1.9, kind: "arteryVeil" }], { rise: 0.6 });
  const duo = rough(tube([[34, -38, -10], [14, -40, -4], [-8, -46, 0], [-34, -44, -6], [-48, -58, -16], [-46, -80, -24]], (u) => 13.5 + 1.2 * Math.sin(u * 21)), 0.8, 12, 4), stom = tube([[34, -38, -10], [56, -44, 2], [84, -40, 10]], (u) => 14 + 12 * u);
  const film = cut(fan([[10, 14, -54], [28, 16, -56], [52, 20, -52]], [[12, -26, -24], [30, -28, -20], [58, -26, -10]], 1.6, 5, { lumps: 0.7, seed: 6, sag: [0, 0, 4] }), union(grow(v.solid, -1), grow(L, -1), grow(stom, -1)));
  const back = dome({ c: [0, 4, 10], r: [118, 88, 96], lo: [-120, -94, -96], hi: [118, 96, 70], h: 2.9, thick: 8.5, still: true });
  return {
    ...scope(PORTA.eye, PORTA.to, 96, [0.1, -0.95, 0.2]),
    volumes: [
      { ...back.spec, name: n("the back wall", "后腹壁"), layers: [{ kind: "fatVeil", in: patches(26, 0.02, 3) }, { kind: "thinPeritoneum" }] },
      { id: "liver", name: n("the liver", "肝脏"), solid: L, lo: [-118, -14, -104], hi: [98, 96, 24], h: 2.3, moves: 0.7, critical: true, layers: [{ kind: "hepar" }] },
      { id: "gall", name: n("the gallbladder", "胆囊"), solid: cut(gb, grow(L, -1.5)), lo: [-52, -14, -58], hi: [2, 26, 24], h: 1.4, critical: true, layers: [{ kind: "gall" }] },
      { id: "pedicle", name: n("the hepatoduodenal ligament", "肝十二指肠韧带"), solid: v.solid, lo: [-26, -60, -74], hi: [44, 34, 8], h: 1.35, critical: true, layers: [{ kind: "ductVeil", in: v.layers[0].in }, v.layers[1], { kind: "omentum", in: patches(14, 0.18, 7) }, { kind: "thinPeritoneum" }] },
      { id: "lesser", name: n("the lesser omentum", "小网膜"), solid: film, lo: [4, -34, -64], hi: [64, 26, 0], h: 1.2, loose: true, layers: [{ kind: "omentum", in: patches(15, 0.22, 2) }, { kind: "thinPeritoneum" }] },
      { id: "duodenum", name: n("the duodenum and stomach", "十二指肠与胃"), solid: blend(4, duo, stom), lo: [-66, -88, -42], hi: [98, -10, 42], h: 2, critical: true, layers: [{ kind: "belly", to: 3 }, { kind: "mucosa" }] },
    ],
    regions: { window: { in: "lesser", region: (x, y, z) => Math.max(film(x, y, z) - 1, Math.hypot(x - 22, (y + 4) * 0.7) - 11), lo: [9, -24, -62], hi: [36, 16, -10], name: n("a window beside the ligament", "肝十二指肠韧带旁的小网膜窗") } },
    props: o.props, spots: { duct: land(v.solid, [-10, -10, 40], [0, 0, -1]), gall: [-34, 8, 17], ...(o.spots ?? {}) }, lo: [-110, -88, -90], hi: [106, 90, 60], breathes: [0.2, -0.8, 0.9],
  };
}

/* ---------------- pelvis, seen from the navel towards the feet: the patient's right is at the right (+x) ---------------- */

/** Vessels, ureter and cord raise the peritoneum they run under: a wall with their colour showing through. */
export function veiled(base: Sdf, under: { along: V3[]; r: number; kind: "veinVeil" | "arteryVeil" | "thinPeritoneum" | "ligament" }[], o: { rise?: number } = {}): { solid: Sdf; layers: VolSpec["layers"] } {
  const t = under.map((u) => ({ s: tube(u.along, u.r), kind: u.kind })), rise = o.rise ?? 1;
  return {
    solid: (x, y, z) => { let d = base(x, y, z); if (d > 24) return d; for (const u of t) { const q = u.s(x, y, z) - rise, h = Math.max(6 - Math.abs(d - q), 0) / 6; d = Math.min(d, q) - h * h * 1.5; } return d; },
    layers: t.map((u) => ({ kind: u.kind, in: rough(grow(u.s, rise + 0.4), 0.8, 7, 2) })),
  };
}
const flip = (p: V3, k: 1 | -1): V3 => [p[0] * k, p[1], p[2]];
/** Where things lie on the right (+x); `flip` gives the left. */
export const PELVIS = {
  artery: [[50, -40, 46], [58, -30, 22], [66, -8, -8], [70, 18, -34], [70, 42, -54]] as V3[],
  vein: [[46, -46, 44], [56, -40, 20], [66, -20, -10], [72, 6, -36], [74, 32, -56]] as V3[],
  internal: [[57, -33, 24], [56, -46, 4], [58, -52, -20], [56, -50, -46]] as V3[],
  ureter: [[40, -44, 46], [48, -42, 20], [50, -44, -8], [44, -42, -34], [30, -34, -54], [16, -22, -66]] as V3[],
  round: [[20, 16, -30], [34, 28, -34], [50, 40, -44], [66, 50, -58]] as V3[],
  tube: [[21, 12, -24], [31, 17, -20], [44, 16, -14], [55, 9, -9], [60, -2, -6], [57, -12, -3]] as V3[],
  ovary: [46, -13, -22] as V3,
  own: [[17, 5, -28], [25, -3, -27], [33, -9, -25]] as V3[],
  hang: [[58, -14, -20], [64, -22, -4], [62, -36, 18], [56, -46, 40]] as V3[],
};
/** The bony pelvis lined with peritoneum, bladder in front, bowel behind. */
export function bowl(o: { ureter?: "both" | "left"; bladder?: boolean; h?: number; veins?: boolean; lo?: V3; hi?: V3; r?: V3; near?: number; bed?: VolSpec["layers"]; c?: V3; blad?: [V3, V3]; thick?: number } = {}): { spec: VolSpec; solid: Sdf } {
  const near = o.near ?? 66, c: V3 = o.c ?? [0, 4, 0], r = o.r ?? [84, 66, 88], e = ellipsoid(c, r), blad = ellipsoid(...(o.blad ?? [[0, 40, -62], [46, 26, 36]] as [V3, V3])), sacrum = ellipsoid([0, -74, 20], [22, 26, 70]);
  const hollow: Sdf = (x, y, z) => { const d = e(x, y, z) + 1.6 * fbm3(x / 26, y / 26, z / 26, 2); let q = Math.max(-d, d - (o.thick ?? 7), z - near); const s = Math.min(o.bladder === false ? 99 : blad(x, y, z), sacrum(x, y, z)), h = Math.max(16 - Math.abs(q - s), 0) / 16; q = Math.min(q, s) - h * h * 4; return q; };
  const P = PELVIS, both2 = (k: V3[]): V3[][] => [k, k.map((q) => flip(q, -1))];
  const v = veiled(hollow, o.veins === false ? [] : [...both2(P.vein).map((along) => ({ along, r: 5.4, kind: "veinVeil" as const })), ...both2(P.artery).map((along) => ({ along, r: 3.6, kind: "arteryVeil" as const })), ...both2(P.ureter).map((along) => ({ along, r: 1.5, kind: "ligament" as const })).filter((_, i) => !(o.ureter === "left" && i === 0))]);
  return { solid: v.solid, spec: { id: "bowl", name: n("the pelvic wall", "盆壁"), solid: v.solid, lo: o.lo ?? [-94, -80, -98], hi: o.hi ?? [94, 78, near - 6], h: o.h ?? 2, moves: 0.25, still: true, layers: [...(o.bed ?? []), ...v.layers.slice(0, 6),  { kind: "fatVeil", in: both(patches(19, 0.30, 5), (x, y) => Math.abs(y) - 58) }, { kind: "thinPeritoneum" }] } };
}
/** Sigmoid and rectum along the back of the pelvis, from the patient's left (−x). */
export const sigmoid = (r = 14): V3[] => (void r, [[-82, -8, 44], [-70, -30, 28], [-48, -44, 12], [-26, -50, 0], [-8, -52, -18], [0, -50, -44], [2, -44, -74]]);
/** Womb: `fundus` its top, `neck` where it meets the vagina, `wide` across the top. */
export function womb(o: { fundus?: V3; neck?: V3; wide?: number; deep?: number; horn?: [number, number]; r?: number } = {}): Sdf {
  const f = o.fundus ?? [0, 14, -16], nk = o.neck ?? [0, -16, -66], w = o.wide ?? 23, r = o.r ?? 14, flat = r / (o.deep ?? 17) * 1.12, ax = norm(sub(f, nk)), L = dist(f, nk), s = norm(cross(ax, [0, 0, 1])), sx: V3 = s[0] < 0 ? mul(s, -1) : s, fr = cross(ax, sx), [hl, hr] = o.horn ?? [-1, 1];
  // worked in its own frame: across, front to back (flattened), along
  const top = L - r, bar1 = capsule([hl * (w - r * 0.62), 0, top - 5], [hr * (w - r * 0.62), 0, top - 5], r * 0.8), dome1 = capsule([hl * (w - r) * 0.5, 0, top - 2], [hr * (w - r) * 0.5, 0, top - 2], r), body = capsule([0, 0, top - 4], [0, 0, L * 0.36], r * 1.06, r * 0.74), neck = capsule([0, 0, L * 0.3], [0, 0, 0], r * 0.76, r * 0.9);
  const tips = [hl, hr].filter((k) => Math.abs(k) > 0.4).map((k) => capsule([k * (w - r * 0.7), 0, top - 5], [k * (w + 3), 0, top - 7], r * 0.62, r * 0.3)), all = blend(9, body, dome1, bar1, neck, ...tips);
  return (x, y, z) => { const q: V3 = [x - nk[0], y - nk[1], z - nk[2]]; const d = all(dot(q, sx), dot(q, fr) * flat, dot(q, ax)); return (d > 14 ? d : d + 0.55 * fbm3(x / 13, y / 13, z / 13, 2)) / Math.max(1, flat); };
}
/** The two horns of a womb: where its tubes begin. */
export function cornua(o: { fundus?: V3; neck?: V3; wide?: number; r?: number } = {}): [V3, V3] {
  const f = o.fundus ?? [0, 14, -16], nk = o.neck ?? [0, -16, -66], w = (o.wide ?? 23) + 2, r = o.r ?? 14, ax = norm(sub(f, nk)), s = norm(cross(ax, [0, 0, 1])), sx: V3 = s[0] < 0 ? mul(s, -1) : s, c = mad(f, ax, -r - 7);
  return [mad(c, sx, -w), mad(c, sx, w)];
}
/** Scar strung between two surfaces: strands with splayed feet, and torn veils between some of them. */
export function strands(a: V3[], b: V3[], count: number, seed = 1, o: { r?: number; sag?: V3; veil?: number; foot?: number } = {}): Sdf {
  const A = new Curve(a, 8), B = new Curve(b, 8), r0 = o.r ?? 1.3, sag = o.sag ?? [0, 0, 0], rows = Array.from({ length: count }, (_, i): V3[] => { const u = clamp((i + 0.5 + 0.7 * noise3(i * 1.9, seed, 0)) / count, 0, 1), v = clamp((i + 0.5 + 0.9 * noise3(i * 1.7, seed, 5)) / count, 0, 1), p0 = A.at(u), p1 = B.at(v), k = 1.6 + noise3(i * 2.3, seed, 2); return [0, 0.25, 0.5, 0.75, 1].map((t) => add(lerp3(p0, p1, t), add(mul(sag, Math.sin(Math.PI * t)), [k * noise3(t * 3, i * 1.3, seed), k * noise3(t * 3, i * 1.3, seed + 4), k * noise3(t * 3, i * 1.3, seed + 8)]))); });
  const lines = rows.map((q, i) => tube(q, (u) => r0 * (0.75 + 0.5 * Math.abs(noise3(i * 2.1, seed, 3))) + (o.foot ?? 2.2) * (Math.max(0, 1 - u / 0.2) ** 2 + Math.max(0, 1 - (1 - u) / 0.2) ** 2)));
  const veils = rows.slice(1).flatMap((q, i): Sdf[] => { if ((i + seed) % 3) return []; const w = fan(q, rows[i], o.veil ?? 1.05, 2, { lumps: 0.5, seed: i + seed }); return [(x, y, z) => { const d = w(x, y, z); return d > 3 ? d : Math.max(d, (fbm3(x / 9 + seed, y / 9, z / 9 + i, 2) + 0.02) * 7); }]; });
  return blend(2.2, ...lines, ...veils);
}
export const ovary = (c: V3, r: V3 = [16, 9.5, 10], seed = 0): Sdf => { const e = rough(ellipsoid(c, r), 0.9, 5, seed), f = [0, 1, 2].map((i): Sdf => sphere([c[0] + (i - 1) * r[0] * 0.55, c[1] + r[1] * 0.55 * (i % 2 ? 1 : 0.6), c[2] + r[2] * 0.5], 3.4)); return blend(3, e, ...f); };
/** The same path, a little less straight. */
export const wave = (q: V3[], amp: number, seed = 0): V3[] => { const c = new Curve(q, 8), N = Math.max(q.length * 2, 9); return Array.from({ length: N }, (_, i) => { const u = i / (N - 1), k = Math.sin(Math.PI * u) ** 0.5 * amp; return add(c.at(u), [k * noise3(u * 7, seed * 2.3, 1), k * noise3(u * 7, seed * 2.3, 4), k * noise3(u * 7, seed * 2.3, 9)]); }); };
/** Tube, ovary and the bands that hold them on one side; `from` its horn when that is not in the usual place. */
export function adnexa(side: 1 | -1, o: { cornu?: V3; thick?: number; at?: V3; prefix?: string } = {}): { tubes: TubeSpec[]; ovary: Sdf; broad: Sdf; pts: Record<"tube" | "round" | "own" | "hang", V3[]> } {
  const m = (q: V3[]): V3[] => q.map((x) => flip(x, side)), sh = o.at ?? [0, 0, 0], P = PELVIS, id = o.prefix ?? (side > 0 ? "right" : "left"), en = side > 0 ? "right" : "left", zh = side > 0 ? "右侧" : "左侧";
  const pull = (q: V3[]): V3[] => { if (!o.cornu) return q; const d = sub(o.cornu, flip(P.tube[0], side)); return q.map((x, i) => add(x, mul(d, Math.max(0, 1 - i / (q.length - 1)) ** 1.2))); };
  const tb = pull(m(P.tube)).map((x, i, l) => (i > 1 ? add(x, mul(flip(sh, side), i / (l.length - 1))) : x)), rd = pull(m(P.round)), ow = pull(m(P.own)).map((x, i, l) => add(x, mul(flip(sh, side), i / (l.length - 1)))), hg = m(P.hang).map((x, i, l) => add(x, mul(flip(sh, side), 1 - i / (l.length - 1)))), T = o.thick ?? 1, ov = flip(add(P.ovary, sh), side), base: V3[] = [flip([18, -10, -50], side), flip([34, -20, -52], side), flip([52, -28, -40], side), flip([66, -24, -22], side)].map((x, i) => (o.cornu ? add(x, [(o.cornu[0] - side * 21) * (1 - i / 3), 0, 0]) : x));
  return {
    pts: { tube: tb, round: rd, own: ow, hang: hg },
    tubes: [
      { id: `${id}Tube`, name: n(`the ${en} tube`, `${zh}输卵管`), kind: "fallopian", pts: wave(tb, 1.5, side), r: (u) => T * (1.8 + 1.7 * smooth(0.25, 0.75, u) + 0.25 * Math.sin(u * 31 + side) + (u > 0.88 ? 1.8 * (u - 0.88) / 0.12 : 0)) },
      { id: `${id}Round`, name: n(`the ${en} round ligament`, `${zh}圆韧带`), kind: "ligament", pts: wave(rd, 1.1, side + 2), r: (u) => 3 - 1.1 * u + 0.25 * Math.sin(u * 17) },
      { id: `${id}Own`, name: n(`the ${en} utero-ovarian ligament`, `${zh}卵巢固有韧带`), kind: "ligament", pts: ow, r: (u) => 2.7 - 0.5 * Math.sin(u * Math.PI) },
      { id: `${id}Hang`, name: n(`the ${en} ovarian vessels`, `${zh}卵巢血管`), kind: "ligament", pts: wave(hg, 1.4, side + 5), r: (u) => 3 + 1.6 * u + 0.4 * Math.sin(u * 23), flow: "vein" },
    ],
    ovary: ovary(ov, [16, 9.5, 10], side + 3),
    broad: fan(tb.slice(0, 5).map((x) => add(x, [0, -2, -2])), base, 2.1, 5, { sag: [0, 0, 5], seed: side + 4, lumps: 0.6 }),
  };
}
/** The fringe where it belongs, at the outer end of a tube. */
export const fringe = (id: string, pts: V3[], size: number): PropSpec => { const e = pts[pts.length - 1], d = norm(sub(e, pts[pts.length - 2])); return { id, name: n("the fimbriae", "输卵管伞"), model: "fimbria", at: mad(e, d, size * 0.06), dir: d, size, shown: true }; };
/** Fringed end of a tube. */
addProp("fimbria", (S) => ({ parts: [p(join(...Array.from({ length: 13 }, (_, i) => { const t = (i / 13) * 2 * Math.PI, w = 0.7 + 0.4 * noise3(i * 1.7, 2, 0); return bar([[Math.cos(t) * S * 0.3, Math.sin(t) * S * 0.3, 0], [Math.cos(t) * S * 0.75 * w, Math.sin(t) * S * 0.75 * w, S * 0.35], [Math.cos(t + 0.3) * S * 1.05 * w, Math.sin(t + 0.3) * S * 1.05 * w, S * 0.2]], (u) => S * 0.15 * (1 - 0.5 * u), { seg: 7, flat: 0.6 }); })), "flesh" as Mat)] }));
Object.assign(MATS, { flesh: { c: [0.50, 0.15, 0.125], metal: 0, rough: 0.35, coat: 0.9 } });
/** A healthy female pelvis, for a look round before the work begins elsewhere. */
export function pelvisView(o: { props?: PropSpec[]; spots?: Record<string, V3> } = {}): FieldSpec {
  const b = bowl(), u = womb(), R = adnexa(1, { at: [2, 1, 0] }), L = adnexa(-1, { at: [-3, 3, -2] }), sig = colon(sigmoid(), 14, 2);
  return {
    ...scope([0, 40, 104], [0, -6, -24], 100, [0, -0.9, 0.3]),
    volumes: [
      b.spec,
      { id: "womb", name: n("the womb", "子宫"), solid: u, lo: [-40, -40, -84], hi: [40, 42, 4], h: 1.4, critical: true, layers: [{ kind: "womb" }] },
      { id: "ovaries", name: n("the ovaries", "卵巢"), solid: union(R.ovary, L.ovary), lo: [-68, -28, -40], hi: [70, 6, -4], h: 1.2, critical: true, layers: [{ kind: "ovarian" }] },
      { id: "broad", name: n("the broad ligaments", "阔韧带"), solid: cut(union(R.broad, L.broad), grow(u, -1)), lo: [-76, -40, -60], hi: [76, 26, 0], h: 1.25, layers: [{ kind: "thinPeritoneum" }] },
      { id: "sigmoid", name: n("the sigmoid colon", "乙状结肠"), solid: sig.solid, lo: [-100, -76, -90], hi: [22, 16, 60], h: 1.7, critical: true, layers: [{ kind: "taenia", in: both(sig.taenia, rind(sig.solid, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
    ],
    tubes: [...R.tubes, ...L.tubes], props: [fringe("fimR", R.tubes[0].pts, 7), fringe("fimL", L.tubes[0].pts, 7), ...(o.props ?? [])],
    spots: { bladder: [0, 34, -30], womb: [0, 20, -4], ...(o.spots ?? {}) }, lo: [-90, -76, -90], hi: [90, 76, 50], breathes: [0.2, 0.5, 0.8],
  };
}
