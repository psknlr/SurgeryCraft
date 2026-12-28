/**
 * The chest from its side: keyhole and open operations on lung, mediastinum and diaphragm, the patient lying on the other side.
 * Units mm. In every view the head is up the picture and the eye stands in the side wall of the chest looking inwards (−z), so the
 * patient's front is at the right of the picture in a right chest and at its left in a left one. Everything is modelled for the
 * right chest (−x towards the spine, +x towards the breastbone); `left` mirrors it and puts the structures of that side in.
 */
import type { FieldSpec, Name, PropSpec, SlitSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rind, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue, type Kind } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { add, clamp, cross, Curve, dist, dot, lerp3, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import { n } from "../cases/book.ts";
import { addProp } from "../view/props.ts";
import { ball, bar, block, join, lathe, plate, put, ringOf, rod, sheet } from "../view/shape.ts";
import type { Shape } from "../view/gl.ts";
import { MATS, type Mat, type Part } from "../view/instruments.ts";
import { fan, laid, land, patches, scope, sealCut, slope, strands, wave } from "./lap.ts";
import { froth, lay, mop } from "./lap2.ts";
import { cleanCut, towels, unyoke, yoke } from "./heart.ts";

/* ---------------- tissues ---------------- */

// parietal pleura and what shows through it
addTissue("thorax-pleura", "pleura", { a: [0.47, 0.185, 0.14], b: [0.58, 0.29, 0.22], c: [0.38, 0.035, 0.045], under: [0.75, 0.2, 0.13], thin: 0.4, vessels: 0.85, sheet: 54, size: 8, relief: [0.05, 0.03, 0.012], rough: 0.36, wet: 1, ooze: 0.5 });
addTissue("thorax-rib", "pleura", { a: [0.475, 0.235, 0.175], b: [0.59, 0.36, 0.272], c: [0.42, 0.05, 0.05], under: [0.8, 0.36, 0.24], thin: 0.3, vessels: 0.7, sheet: 44, size: 9, relief: [0.03, 0.03, 0.012], rough: 0.34, wet: 1, ooze: 0.4 });
addTissue("thorax-between", "muscle", { a: [0.375, 0.128, 0.097], b: [0.505, 0.235, 0.175], c: [0.36, 0.035, 0.045], under: [0.7, 0.16, 0.10], pattern: 2, size: 2.0, vessels: 0.5, sheet: 40, relief: [0.04, 0.07, 0.02], rough: 0.38, wet: 1, ooze: 1.2 });
addTissue("thorax-veinveil", "pleura", { a: [0.235, 0.115, 0.155], b: [0.35, 0.185, 0.215], c: [0.36, 0.04, 0.05], under: [0.35, 0.12, 0.25], vessels: 0.4, sheet: 60, size: 9, relief: [0.04, 0.03, 0.01], rough: 0.32, wet: 1 });
addTissue("thorax-arteryveil", "pleura", { a: [0.54, 0.245, 0.18], b: [0.63, 0.345, 0.255], c: [0.46, 0.05, 0.045], under: [0.8, 0.26, 0.16], vessels: 0.65, sheet: 38, size: 10, relief: [0.03, 0.03, 0.01], rough: 0.33, wet: 1 });
addTissue("thorax-gullet", "muscle", { a: [0.40, 0.135, 0.105], b: [0.52, 0.225, 0.17], c: [0.42, 0.04, 0.04], under: [0.75, 0.18, 0.12], pattern: 2, size: 1.7, vessels: 0.7, sheet: 40, relief: [0.04, 0.06, 0.02], rough: 0.36, wet: 1, ooze: 1.2 });
addTissue("thorax-windpipe", "cartilage", { a: [0.50, 0.29, 0.225], b: [0.61, 0.40, 0.315], c: [0.44, 0.05, 0.05], under: [0.8, 0.4, 0.28], thin: 0.4, vessels: 0.75, sheet: 26, size: 5, relief: [0.05, 0.05, 0.02], rough: 0.36, hard: "soft", kPa: 60, ooze: 0.8 });
addTissue("thorax-sac", "pericardium", { a: [0.47, 0.235, 0.17], b: [0.58, 0.345, 0.255], c: [0.42, 0.045, 0.05], under: [0.78, 0.28, 0.18], pattern: 0, size: 8, vessels: 0.9, sheet: 46, relief: [0.05, 0.04, 0.015], rough: 0.34, wet: 1 });
addTissue("thorax-fat", "fat", { a: [0.379, 0.202, 0.058], b: [0.645, 0.482, 0.150], c: [0.42, 0.03, 0.03], under: [0.85, 0.34, 0.09], size: 4.4, vessels: 0.85, sheet: 30, relief: [0.17, 0.08, 0.02], rough: 0.36, wet: 1, ooze: 0.4 });
// visceral pleura: a let-down lung is dark and mottled, an aired one pale pink; both carry the black lines of city air
addTissue("thorax-lung", "lung", { a: [0.195, 0.070, 0.078], b: [0.415, 0.205, 0.19], c: [0.030, 0.022, 0.030], under: [0.52, 0.17, 0.15], thin: 0.32, pattern: 5, size: 6, vessels: 0.14, sheet: 34, relief: [0.12, 0.095, 0.045], rough: 0.42, wet: 0.92, ooze: 2.2 });
addTissue("thorax-lung-aired", "lung", { a: [0.50, 0.25, 0.225], b: [0.62, 0.375, 0.33], c: [0.075, 0.050, 0.060], under: [0.85, 0.34, 0.26], thin: 0.55, pattern: 5, size: 9, vessels: 0.14, sheet: 40, relief: [0.05, 0.045, 0.03], rough: 0.40, wet: 0.95, ooze: 2 });
addTissue("thorax-lung-young", "lung", { a: [0.31, 0.105, 0.105], b: [0.50, 0.245, 0.215], c: [0.26, 0.085, 0.09], under: [0.65, 0.2, 0.16], thin: 0.4, pattern: 5, size: 4, vessels: 0.2, sheet: 24, relief: [0.10, 0.07, 0.03], rough: 0.36, wet: 1, ooze: 2 });
addTissue("thorax-lung-raw", "granulation", { a: [0.20, 0.032, 0.032], b: [0.36, 0.105, 0.09], c: [0.07, 0.008, 0.01], pattern: 3, size: 1.5, relief: [0.06, 0.12, 0.08], rough: 0.4, wet: 1, kPa: 2, ooze: 3.4 });
addTissue("thorax-lung-edge", "lung", { a: [0.20, 0.060, 0.064], b: [0.345, 0.135, 0.125], c: [0.06, 0.012, 0.018], under: [0.5, 0.13, 0.11], thin: 0.3, pattern: 0, size: 3, vessels: 0.5, sheet: 11, relief: [0.10, 0.10, 0.05], rough: 0.4, wet: 1, kPa: 20, ooze: 0.4 }); // squeezed flat by staples
addTissue("thorax-lung-sick", "lung", { a: [0.215, 0.048, 0.060], b: [0.385, 0.145, 0.135], c: [0.05, 0.012, 0.024], under: [0.5, 0.11, 0.09], thin: 0.3, pattern: 5, size: 5, vessels: 0.34, sheet: 20, relief: [0.10, 0.08, 0.04], rough: 0.36, wet: 1, ooze: 4 });
addTissue("thorax-artery", "artery", { a: [0.50, 0.215, 0.17], b: [0.61, 0.325, 0.255], c: [0.46, 0.05, 0.045], under: [0.75, 0.2, 0.15], thin: 0.35, pattern: 0, size: 6, vessels: 0.6, sheet: 20, relief: [0.03, 0.025, 0.01], rough: 0.32 });
addTissue("thorax-lung-artery", "artery", { a: [0.34, 0.145, 0.165], b: [0.46, 0.235, 0.245], c: [0.36, 0.04, 0.06], under: [0.5, 0.14, 0.2], thin: 0.35, pattern: 0, size: 6, vessels: 0.55, sheet: 18, relief: [0.03, 0.025, 0.01], rough: 0.32 });
addTissue("thorax-lung-vein", "vein", { a: [0.255, 0.080, 0.100], b: [0.37, 0.150, 0.170], c: [0.3, 0.03, 0.05], under: [0.55, 0.1, 0.12], vessels: 0.4, sheet: 22, relief: [0.03, 0.03, 0.01], rough: 0.32 });
addTissue("thorax-vein", "vein", { a: [0.155, 0.085, 0.145], b: [0.26, 0.155, 0.215], c: [0.32, 0.04, 0.06], under: [0.3, 0.1, 0.24], vessels: 0.4, sheet: 24, relief: [0.03, 0.03, 0.01], rough: 0.32 });
addTissue("thorax-nerve", "nerve", { a: [0.55, 0.42, 0.28], b: [0.66, 0.545, 0.395], c: [0.5, 0.06, 0.05], under: [0.85, 0.5, 0.3], thin: 0.35, size: 0.6, vessels: 0.7, sheet: 8, relief: [0.01, 0.05, 0.03] });
addTissue("thorax-fascicle", "nerve", { a: [0.52, 0.35, 0.235], b: [0.68, 0.545, 0.41], c: [0.5, 0.08, 0.07], under: [0.85, 0.5, 0.3], pattern: 3, size: 0.55, vessels: 0, relief: [0.02, 0.08, 0.06], kPa: 200 });
addTissue("thorax-capsule", "cyst", { a: [0.50, 0.315, 0.205], b: [0.62, 0.445, 0.315], c: [0.46, 0.04, 0.045], under: [0.8, 0.42, 0.24], thin: 0.4, size: 7, vessels: 1, sheet: 22, relief: [0.05, 0.03, 0.01], rough: 0.30, wet: 1, kPa: 40, ooze: 1.4 });
addTissue("thorax-film", "areolar", { a: [0.54, 0.29, 0.215], b: [0.65, 0.41, 0.315], c: [0.46, 0.04, 0.045], under: [0.8, 0.36, 0.24], thin: 0.7, pattern: 2, size: 1.3, vessels: 0.95, sheet: 20, relief: [0.04, 0.07, 0.03], rough: 0.34, wet: 1, kPa: 5, ooze: 0.7 });
addTissue("thorax-tumour", "tumour", { a: [0.49, 0.265, 0.20], b: [0.62, 0.41, 0.315], c: [0.42, 0.035, 0.04], under: [0.7, 0.3, 0.2], thin: 0.3, size: 7, vessels: 1, sheet: 24, relief: [0.09, 0.05, 0.02], rough: 0.34, wet: 1, kPa: 60, ooze: 3 });

addTissue("thorax-aneurysm", "vein", { a: [0.165, 0.045, 0.095], b: [0.32, 0.105, 0.145], c: [0.38, 0.02, 0.04], under: [0.55, 0.06, 0.12], thin: 0.5, size: 6, vessels: 0.95, sheet: 18, relief: [0.05, 0.03, 0.01], rough: 0.26, wet: 1, kPa: 20, ooze: 12 });
addTissue("thorax-bronchus", "cartilage", { a: [0.50, 0.33, 0.265], b: [0.62, 0.45, 0.365], c: [0.46, 0.05, 0.05], under: [0.8, 0.42, 0.3], thin: 0.35, pattern: 0, size: 3, vessels: 0.85, sheet: 14, relief: [0.09, 0.05, 0.02], rough: 0.36, hard: "soft", kPa: 200, ooze: 0.8 });

addTissue("thorax-slough", "necrosis", { a: [0.44, 0.35, 0.24], b: [0.60, 0.51, 0.385], c: [0.4, 0.1, 0.07], under: [0.7, 0.5, 0.32], thin: 0.3, pattern: 1, size: 2.2, relief: [0.10, 0.12, 0.06], rough: 0.4, wet: 1, kPa: 6, ooze: 0.2 });

addTissue("thorax-cystwall", "cyst", { a: [0.335, 0.27, 0.285], b: [0.475, 0.39, 0.385], c: [0.42, 0.035, 0.045], under: [0.66, 0.44, 0.38], thin: 0.75, size: 9, vessels: 1, sheet: 17, relief: [0.03, 0.02, 0.008], rough: 0.24, wet: 1, kPa: 15, ooze: 0.5 });
addTissue("thorax-cystlining", "mucosa", { a: [0.50, 0.24, 0.19], b: [0.62, 0.37, 0.30], vessels: 0.6, sheet: 12, relief: [0.05, 0.05, 0.02], ooze: 0.4 });
addTissue("thorax-giant", "tumour", { a: [0.44, 0.25, 0.195], b: [0.575, 0.395, 0.315], c: [0.38, 0.035, 0.045], under: [0.65, 0.3, 0.22], thin: 0.25, pattern: 0, size: 16, vessels: 1, sheet: 74, relief: [0.10, 0.05, 0.018], rough: 0.33, wet: 1, kPa: 120, ooze: 3 });
addTissue("thorax-stem", "vascularTumour", { a: [0.42, 0.175, 0.13], b: [0.55, 0.285, 0.21], c: [0.36, 0.025, 0.035], under: [0.7, 0.2, 0.14], pattern: 2, size: 2.4, vessels: 1, sheet: 26, relief: [0.09, 0.08, 0.03], rough: 0.36, wet: 1, kPa: 20, ooze: 3 });
addTissue("thorax-plum", "vascularTumour", { a: [0.16, 0.024, 0.055], b: [0.29, 0.068, 0.108], c: [0.40, 0.022, 0.035], under: [0.5, 0.06, 0.09], thin: 0.35, pattern: 0, size: 7, vessels: 1, sheet: 19, relief: [0.10, 0.05, 0.02], rough: 0.28, wet: 1, kPa: 12, ooze: 12 });
addTissue("thorax-brachial", "nerve", { a: [0.54, 0.43, 0.29], b: [0.655, 0.56, 0.42], c: [0.5, 0.06, 0.05], under: [0.85, 0.5, 0.3], thin: 0.3, size: 1.1, vessels: 0.6, sheet: 14, relief: [0.02, 0.06, 0.03] });
// the picture in near-infrared light: tissue as cold grey, dye as green light
addTissue("thorax-nir-pale", "pericardium", { a: [0.088, 0.096, 0.112], b: [0.135, 0.146, 0.166], c: [0.045, 0.05, 0.06], under: [0.12, 0.13, 0.15], thin: 0.25, pattern: 0, size: 6, vessels: 0.7, sheet: 54, relief: [0.03, 0.03, 0.01], rough: 0.4, wet: 0.8 });
addTissue("thorax-nir-dark", "muscle", { a: [0.040, 0.044, 0.052], b: [0.078, 0.085, 0.098], c: [0.03, 0.03, 0.035], under: [0.07, 0.08, 0.09], thin: 0.2, pattern: 2, size: 3, vessels: 0.4, sheet: 60, relief: [0.05, 0.07, 0.02], rough: 0.42, wet: 0.8 });
addTissue("thorax-nir-glow", "cyst", { a: [0.04, 0.52, 0.17], b: [0.16, 0.74, 0.32], c: [0.03, 0.4, 0.12], under: [0.1, 0.95, 0.35], thin: 0.9, pattern: 0, size: 3, vessels: 0, relief: [0.01, 0.01, 0.005], rough: 0.25, wet: 1 });
addTissue("thorax-nir-faint", "cyst", { a: [0.045, 0.19, 0.095], b: [0.085, 0.29, 0.15], c: [0.04, 0.1, 0.07], under: [0.06, 0.4, 0.16], thin: 0.6, pattern: 0, size: 3, vessels: 0.3, sheet: 20, relief: [0.02, 0.02, 0.01], rough: 0.35, wet: 0.9 });
addTissue("thorax-tendon", "pericardium", { a: [0.50, 0.315, 0.255], b: [0.605, 0.43, 0.355], c: [0.42, 0.055, 0.065], under: [0.8, 0.36, 0.28], thin: 0.4, pattern: 2, size: 2.6, vessels: 0.95, sheet: 46, relief: [0.02, 0.05, 0.02], rough: 0.34, wet: 1, kPa: 200, hard: "soft", ooze: 0.3 });
addTissue("thorax-midriff", "muscle", { a: [0.335, 0.105, 0.080], b: [0.465, 0.20, 0.15], c: [0.36, 0.03, 0.035], under: [0.7, 0.17, 0.1], pattern: 2, size: 2.8, vessels: 0.7, sheet: 52, relief: [0.05, 0.08, 0.025], rough: 0.36, wet: 1, ooze: 1.2 });

/* ---------------- materials, instruments, things put in ---------------- */

Object.assign(MATS, {
  "thorax-water": { c: [0.34, 0.42, 0.42], metal: 0, rough: 0.05, coat: 1, alpha: 0.34 },
  "thorax-pvc": { c: [0.58, 0.62, 0.60], metal: 0, rough: 0.22, coat: 1, alpha: 0.55 },
  "thorax-steel": { c: [0.30, 0.31, 0.325], metal: 0.35, rough: 0.32, coat: 0.6, brush: 0.4 },
  "thorax-glue": { c: [0.62, 0.60, 0.50], metal: 0, rough: 0.12, coat: 1, alpha: 0.5 },
  "thorax-gauze": { c: [0.56, 0.50, 0.38], metal: 0, rough: 0.85, coat: 0 },
  "thorax-felt": { c: [0.58, 0.57, 0.54], metal: 0, rough: 0.9, coat: 0 },
  "thorax-dye": { c: [0.05, 0.62, 0.20], metal: 0, rough: 0.2, coat: 1 },
  "thorax-glycolic": { c: [0.60, 0.575, 0.52], metal: 0, rough: 0.8, coat: 0.1 },
  "thorax-ink": { c: [0.02, 0.05, 0.22], metal: 0, rough: 0.4, coat: 0.3 },
});
const m = (s: string): Mat => s as Mat;
const P = (s: Shape, mat: string, o: Partial<Part> = {}): Part => ({ s, m: m(mat), ...o });
addTool("thorax-jaws", "vessel-clamp", "Endoscopic stapler, closed and not fired", "腔镜切割缝合器（夹闭未击发）", { model: "stapler", sound: "staple", r: 3 });
addTool("thorax-stim", "probe", "Tip of the hook, used to stimulate", "电钩尖端（用于刺激）", { model: "hook", r: 1.2 });
addTool("thorax-round", "hook", "Hook diathermy, led round behind", "电钩（绕至深面）", { r: 5, model: "hook" });
addTool("thorax-lift", "retractor", "Lung grasper", "肺钳", { model: "grasper" });
addTool("thorax-hold", "probe", "Lung grasper", "肺钳", { model: "grasper", r: 2 });
addTool("thorax-spray", "probe", "Spray applicator", "喷洒器", { model: "irrigator", r: 3 });
/** Ring forceps that hold the lung out of the way: the rings at the origin, the shaft along +z. */
addProp("thorax-ring", (S) => {
  const oval = (k: number): Shape => put(bar(Array.from({ length: 41 }, (_, i): V3 => [Math.cos(i * 0.15708) * S * 0.34, 0, Math.sin(i * 0.15708) * S * 0.52]), S * 0.075, { seg: 10, rings: 70, open: true }), [0, k * S * 0.1, S * 0.45], [k * 0.05, 0, 0]);
  return { parts: [P(join(oval(1), oval(-1), bar([[0, S * 0.12, S * 0.96], [0, S * 0.14, S * 1.5], [0, 0, S * 2.3]], S * 0.085, { seg: 10 }), bar([[0, -S * 0.12, S * 0.96], [0, -S * 0.14, S * 1.5], [0, 0, S * 2.3]], S * 0.085, { seg: 10 }), rod(S * 0.15, S * 2.2, S * 2.7, 18)), "thorax-steel"), P(rod(S * 0.17, S * 2.6, S * 30, 22), "dark")] };
});
/** A chest drain along a path in the field: clear wall, side holes, X-ray stripe. */
addProp("thorax-drain", (S, a) => {
  const c = new Curve(a.along as V3[], 14), L = c.length, pts = Array.from({ length: 70 }, (_, i) => c.at(i / 69)), up = (u: number): V3 => { const t = c.tangent(u), s = norm(cross(t, Math.abs(t[2]) < 0.85 ? [0, 0, 1] : [0, 1, 0])); return cross(s, t); };
  const top = (u: number, k: number): V3 => { const q = up(u), z = q[2] < 0 ? -1 : 1; return add(c.at(u), mul(q, k * z)); };
  return { parts: [P(bar(pts, S, { seg: 20, rings: 160 }), "thorax-pvc"), P(bar(pts, S * 0.72, { seg: 14, rings: 120 }), (a.inside as string) ?? "white"), P(bar(pts.map((_, i) => top(i / 69, S * 0.96)), S * 0.12, { seg: 6, rings: 140 }), "blue"), ...(a.holes === false ? [] : [P(join(...Array.from({ length: 5 }, (_, i) => put(ball(S * 0.34, 10), top(clamp((S * (3 + i * 5)) / L, 0, 0.9), S * 0.84)))), "black")])] };
});
/** Saline standing over the lung for the leak test: a sheet of water with its ripples, and with `leak` a string of bubbles from there. */
addProp("thorax-water", (S, a, k) => {
  const h = typeof a.height === "number" ? a.height : S, g = clamp(k, 0.05, 1);
  const f = (u: number, v: number): V3 => { const t = u * 2 * Math.PI, r = v * g, w = 1 + 0.05 * Math.sin(t * 5) + 0.04 * Math.sin(t * 3 + 1); return [Math.cos(t) * r * S * 0.5 * w, Math.sin(t) * r * h * 0.5 * w, 0.7 * noise3(Math.cos(t) * r * 5, Math.sin(t) * r * 5, 2) + 0.35 * noise3(Math.cos(t) * r * 13, Math.sin(t) * r * 13, 5)]; };
  const leak = a.leak as V3 | undefined;
  return { parts: [P(sheet(f, 70, 26), "thorax-water"), ...(leak ? [P(join(...Array.from({ length: 34 }, (_, i) => { const u = i / 33, q = noise3(i * 1.7, 1, 2), w = noise3(i * 1.3, 6, 4); return put(ball(S * (0.007 + 0.009 * u + 0.006 * Math.abs(q)), 12), [leak[0] + q * S * 0.07 * (0.3 + u * 1.6), leak[1] + w * S * 0.07 * (0.3 + u * 1.6), leak[2] * (1 - Math.min(1, u * 1.5))]); })), "glass")] : [])], live: 0.08 };
});
/** Two felt pledgets with the mattress stitch between them: `S` their length, `gap` between them. */
addProp("thorax-pledgets", (S, a) => {
  const g = typeof a.gap === "number" ? a.gap : S * 0.9, w = typeof a.w === "number" ? a.w : S * 0.6, h = S * 0.24, thread = (a.thread as string) ?? "blue";
  const pad = (y: number): Shape => put(block(S, w, h, h * 0.35), [0, y, h * 0.5]);
  const stitch = (x: number): Shape => bar([[x, -g / 2, h * 1.02], [x, -g / 4, h * 0.9], [x, 0, h * 0.75], [x, g / 4, h * 0.9], [x, g / 2, h * 1.02]], S * 0.032, { seg: 6 });
  return { parts: [P(join(pad(g / 2 + w * 0.2), pad(-g / 2 - w * 0.2)), "thorax-felt"), P(join(stitch(S * 0.27), stitch(-S * 0.27), bar([[-S * 0.3, g / 2 + w * 0.2, h * 1.05], [S * 0.3, g / 2 + w * 0.2, h * 1.05]], S * 0.03, { seg: 6 }), put(ball(S * 0.075, 10), [S * 0.05, -g / 2 - w * 0.2, h * 1.15]), bar([[S * 0.05, -g / 2 - w * 0.2, h * 1.15], [S * 0.22, -g / 2 - w * 0.4, h * 1.7], [S * 0.36, -g / 2 - w * 0.35, h * 1.5]], S * 0.028, { seg: 5 }), bar([[S * 0.05, -g / 2 - w * 0.2, h * 1.15], [-S * 0.12, -g / 2 - w * 0.5, h * 1.6], [-S * 0.24, -g / 2 - w * 0.55, h * 1.3]], S * 0.028, { seg: 5 })), thread)], sink: S * 0.3 };
});
/** A soft sheet laid on a surface: `along` its points row by row (`cols` to a row) in the field's places; settles with the phase. */
addProp("thorax-cover", (S, a, k0) => {
  const g = a.along as V3[], cols = a.cols as number, rows = g.length / cols, k = clamp(k0, 0, 1), up = (a.up as V3) ?? [0, 0, 1];
  const f = (u: number, v: number, lift = 0): V3 => { const x = clamp(u, 0, 1) * (cols - 1), y = clamp(v, 0, 1) * (rows - 1), i = Math.min(cols - 2, Math.floor(x)), j = Math.min(rows - 2, Math.floor(y)), p = lerp3(g[j * cols + i], g[j * cols + i + 1], x - i), q = lerp3(g[(j + 1) * cols + i], g[(j + 1) * cols + i + 1], x - i), e = lerp3(p, q, y - j), w = S * (0.35 * fbm3(u * 6, v * 6, 3, 2) + 0.12 * noise3(u * 23, v * 21, 1)); return mad(e, up, 0.5 * S + w + lift + (1 - k) * S * 5 * (0.4 + Math.abs(u - 0.5) * 2)); };
  const lines = a.weave ? [0, 1].flatMap((d) => Array.from({ length: 26 }, (_, i) => bar(Array.from({ length: 26 }, (_, j) => (d ? f(j / 25, (i + 0.5) / 26, S * 0.06) : f((i + 0.5) / 26, j / 25, S * 0.06))), S * 0.055, { seg: 4, rings: 40 }))) : [];
  return { parts: [P(sheet((u, v) => f(u, v), 60, 44), (a.mat as string) ?? "thorax-gauze"), ...(lines.length ? [P(join(...lines), (a.mat as string) ?? "thorax-gauze")] : [])], live: 0.06 };
});
/** A sling of soft tape round a vessel, its ends drawn off along `way`. The vessel runs along x at the origin. */
addProp("thorax-sling", (S, a) => { const w = (a.way as V3) ?? [0.2, 1, 1], L = S * 14; return { parts: [P(join(bar(Array.from({ length: 33 }, (_, i): V3 => { const t = (i / 32) * Math.PI * 1.75 + 0.4; return [S * 0.25 * Math.sin(t * 0.5), Math.sin(t) * S * 1.12, -Math.cos(t) * S * 1.12]; }), S * 0.17, { seg: 10, rings: 60, flat: 0.4, up: [1, 0, 0] }), ...[0, 1].map((i) => bar([[i * S * 0.2, S * (0.3 + 0.35 * i), S * 1.02], [w[0] * L * 0.2, w[1] * L * 0.2 + i * S * 0.4, S * 1.2 + w[2] * L * 0.2], [w[0] * L * 0.6, w[1] * L * 0.6 + i * S * 0.3, w[2] * L * 0.6], [w[0] * L, w[1] * L, w[2] * L]], S * 0.16, { seg: 8, rings: 40, flat: 0.45 }))), (a.mat as string) ?? "yellow")] }; });

/** Fine stitches round a mended nerve or duct: `S` its radius, its axis along y. */
addProp("thorax-join", (S, a) => { const N = Math.round(typeof a.n === "number" ? a.n : 7), r = S * 0.055; return { parts: [P(join(...Array.from({ length: N }, (_, i) => { const t = ((i + 0.5) / N - 0.5) * 2.7, c = Math.sin(t) * S, z = Math.cos(t) * S, k = 1.04; return join(bar([[c * 0.93, -S * 0.62, z * 0.93], [c * k, -S * 0.5, z * k], [c * 1.07, 0, z * 1.07], [c * k, S * 0.5, z * k], [c * 0.93, S * 0.62, z * 0.93]], r, { seg: 6 }), put(ball(r * 2.2, 8), [c * 1.08, S * 0.3, z * 1.08]), bar([[c * 1.08, S * 0.3, z * 1.08], [c * 1.3, S * 0.62, z * 1.32]], r * 0.85, { seg: 5 })); })), (a.mat as string) ?? "thread")] }; });

/** A curved sliver of fish bone, its thick end down. */
addProp("thorax-fishbone", (S) => ({ parts: [P(join(bar([[-S * 0.46, -S * 0.12, 0], [-S * 0.2, 0, S * 0.03], [S * 0.12, S * 0.05, S * 0.02], [S * 0.5, S * 0.01, -S * 0.03]], (u) => S * (0.052 - 0.043 * u), { seg: 12, rings: 50, flat: 0.7 }), bar([[-S * 0.46, -S * 0.12, 0], [-S * 0.5, -S * 0.2, S * 0.02], [-S * 0.43, -S * 0.26, S * 0.03]], (u) => S * (0.045 - 0.02 * u), { seg: 10 })), "bone")] }));
/** A link between two rods: a bar with a clamp at each end, `S` its length, along x. */
addProp("thorax-crosslink", (S) => ({ parts: [P(join(put(block(S, 4.6, 2.6, 0.8), [0, 0, 3.4]), ...[-1, 1].flatMap((k) => [put(block(6.6, 7.4, 6.4, 1), [k * S * 0.5, 0, 1.4]), put(rod(2.2, 0, 2.2, 6), [k * S * 0.5, 0, 4.4])])), "satin")], sink: 12 }));
/** A metal rule, its near edge along x from 0, marked in millimetres. */
addProp("thorax-rule", (S) => ({ parts: [P(put(block(S, S * 0.16, S * 0.012, S * 0.003), [S / 2, -S * 0.08, S * 0.006]), "thorax-steel"), P(join(...Array.from({ length: Math.floor(S) + 1 }, (_, i) => put(block(S * 0.0028, S * (i % 10 ? (i % 5 ? 0.03 : 0.045) : 0.07), S * 0.004), [i, -S * (i % 10 ? (i % 5 ? 0.017 : 0.024) : 0.037), S * 0.0145]))), "black")] }));

/* ---------------- shapes ---------------- */

export const other = (q: V3): V3 => [-q[0], q[1], q[2]];
/** A place, or a shape, given for the right chest and wanted on this side. */
export const on = (q: V3, left = false): V3 => (left ? other(q) : q);
export const onS = (s: Sdf, left = false): Sdf => (left ? (x, y, z) => s(-x, y, z) : s);
const all = (q: V3[], left = false): V3[] => (left ? q.map(other) : q);
/** The hollow of the chest: its middle and half its size. */
export const HOLLOW: { c: V3; r: V3 } = { c: [-2, 8, -4], r: [80, 128, 70] };
const RIB = 27;
/** Along the ribs: they run down from the spine and rise again towards the breastbone. Returns how far inside a rib a place lies (mm). */
const ribIn = (x: number, y: number, z: number): number => { const q = y + 0.46 * (z + 62) - 0.34 * Math.max(0, x) + 1.6 * noise3(x / 40, y / 40, z / 40) + 9, k = ((q % RIB) + RIB) % RIB; return 5.9 + 0.7 * noise3(x / 15, y / 60, z / 15) - Math.abs(k - RIB / 2); };
/** The side walls and dome of the chest seen from inside: ribs, the muscle between them, a bundle under each rib. */
export function cage(left: boolean, o: { lo: V3; hi: V3; h?: number; thick?: number }): { spec: VolSpec; solid: Sdf; bundles: TubeSpec[] } {
  const e = ellipsoid(HOLLOW.c, HOLLOW.r), th = o.thick ?? 7;
  const inner: Sdf = (x, y, z) => { const d = e(x, y, z); if (Math.abs(d) > 16) return d; return d + 2.3 * smooth(-3.4, 2.6, ribIn(x, y, z)) + 0.9 * fbm3(x / 24, y / 24, z / 24, 2); };
  const shape: Sdf = (x, y, z) => { const d = inner(x, y, z); return Math.max(-d, d - th); };
  const bundles = [-3, -2, -1, 0, 1, 2, 3].flatMap((i): TubeSpec[] => {
    const at = (z: number): V3 | null => { const y = i * RIB - 9 - 0.46 * (z + 62) + 5.4, q = 1 - ((y - HOLLOW.c[1]) / HOLLOW.r[1]) ** 2 - ((z - HOLLOW.c[2]) / HOLLOW.r[2]) ** 2; return q > 0.02 ? [HOLLOW.c[0] - HOLLOW.r[0] * Math.sqrt(q) + 0.7, y, z] : null; };
    const pts = [-56, -48, -40, -30, -20, -8, 4, 16].map(at).filter((q): q is V3 => !!q);
    return pts.length > 3 ? [{ id: `bundle${i + 3}`, name: n("an intercostal vein under its rib", "肋间静脉"), kind: "thorax-vein", pts: all(wave(pts, 0.6, i), left), r: 1.15, flow: "vein", moves: 0.1 }] : [];
  });
  return { solid: onS(shape, left), bundles, spec: { id: "cage", name: n("the chest wall from inside", "胸壁内面"), solid: onS(shape, left), lo: o.lo, hi: o.hi, h: o.h ?? 2.5, moves: 0.1, still: true, fibre: left ? [0.5, 0.7, 0.5] : [-0.5, 0.7, 0.5], layers: [{ kind: "thorax-fat", in: onS((x, y, z) => Math.max(Math.abs(ribIn(x, y, z) + 0.6) - 1.5, (0.18 - fbm3(x / 13, y / 13, z / 13 + 4, 2)) * 14), left) }, { kind: "thorax-rib", in: onS((x, y, z) => 1.4 * noise3(x / 6, y / 4, z / 6) + 0.6 - ribIn(x, y, z), left) }, { kind: "thorax-between" }] } };
}
/** Where things run in the wall between the lungs, for the right chest; `R` right, `L` left (still given for −x = spine). */
export const RUN = {
  spine: [[-66, -120, -58], [-63, -40, -61], [-62, 40, -61], [-58, 130, -56]] as V3[],
  R: {
    azygos: [[-49, -120, -58], [-47, -40, -59], [-46, 14, -57], [-43, 34, -51], [-31, 45, -46], [-14, 46, -46], [2, 42, -51]] as V3[],
    gullet: [[-33, -120, -60], [-33, -30, -63], [-31, 40, -66], [-28, 130, -62]] as V3[],
    trachea: [[-13, 132, -58], [-13, 80, -62], [-13, 52, -62], [-10, 30, -60], [-4, 12, -54]] as V3[],
    cava: [[14, 130, -58], [10, 84, -58], [9, 40, -58], [13, 8, -60], [20, -20, -66]] as V3[],
    phrenic: [[17, 128, -47], [14, 88, -47], [15, 48, -46], [20, 20, -45], [26, -8, -39], [27, -44, -35], [20, -86, -38]] as V3[],
    ivc: [[4, -52, -62], [2, -80, -58], [2, -122, -56]] as V3[],
    heart: { c: [40, -26, -82] as V3, r: [42, 62, 46] as V3 },
  },
  L: {
    arch: [[24, 26, -76], [10, 46, -64], [-10, 57, -54], [-32, 50, -50], [-45, 28, -50], [-48, -4, -52], [-46, -60, -56], [-42, -122, -56]] as V3[],
    subclavian: [[-26, 60, -52], [-27, 82, -46], [-22, 106, -36], [-8, 124, -26]] as V3[],
    carotid: [[-6, 62, -60], [-4, 92, -60], [0, 130, -58]] as V3[],
    trunk: [[24, 8, -72], [10, 24, -60], [-6, 26, -54], [-22, 16, -52]] as V3[],
    gullet: [[-28, -122, -60], [-32, -60, -66], [-30, 20, -76]] as V3[],
    phrenic: [[6, 128, -52], [8, 88, -52], [14, 50, -50], [24, 18, -45], [31, -10, -33], [30, -46, -29], [20, -88, -34]] as V3[],
    vagus: [[-12, 126, -50], [-14, 84, -46], [-20, 56, -38], [-27, 34, -40], [-30, 10, -46]] as V3[],
    heart: { c: [34, -34, -78] as V3, r: [52, 62, 52] as V3 },
  },
};
/** The wall between the lungs under its pleura, with what raises it. */
export function between(left: boolean, o: { lo: V3; hi: V3; h?: number; more?: { s: Sdf; kind: string }[]; still?: boolean; nerve?: boolean; flat?: number; /** More that runs under the pleura, given for −x = spine. */ runs?: { pts: V3[]; r: number; kind: string }[] }): { spec: VolSpec; solid: Sdf; tubes: TubeSpec[] } {
  const floor: Sdf = (x, y, z) => (z + 66 + (o.flat ?? 0) - 2.6 * fbm3(x / 26, y / 30, 3, 2) - 0.0022 * x * x) * 0.94;
  const spine = tube(RUN.spine, 15), beads: Sdf = (x, y, z) => spine(x, y, z) - 1.4 * Math.cos((y * 2 * Math.PI) / 25);
  const g = left ? RUN.L : RUN.R, heart = ellipsoid(g.heart.c, g.heart.r);
  const run: { s: Sdf; kind: string; rise: number }[] = left
    ? [{ s: tube(RUN.L.arch, 12.5), kind: "thorax-arteryveil", rise: 1 }, { s: tube(RUN.L.subclavian, 5), kind: "thorax-arteryveil", rise: 1 }, { s: tube(RUN.L.carotid, 4), kind: "thorax-arteryveil", rise: 1 }, { s: tube(RUN.L.trunk, 11), kind: "thorax-veinveil", rise: 1 }, { s: tube(RUN.L.gullet, 9), kind: "thorax-gullet", rise: 0.8 }]
    : [{ s: tube(RUN.R.azygos, 4.6), kind: "thorax-veinveil", rise: 0.8 }, { s: tube(RUN.R.cava, 9.5), kind: "thorax-veinveil", rise: 1 }, { s: tube(RUN.R.ivc, 11), kind: "thorax-veinveil", rise: 1 }, { s: tube(RUN.R.gullet, 8.5), kind: "thorax-gullet", rise: 0.8 }, { s: tube(RUN.R.trachea, (u) => 8.6 + 0.45 * Math.cos(u * 190)), kind: "thorax-windpipe", rise: 0.8 }];
  for (const q of o.runs ?? []) run.push({ s: tube(q.pts, q.r), kind: q.kind, rise: 1 });
  const parts = [...run.map((u) => u.s), heart, beads], S = (x: number, y: number, z: number): number => { let d = floor(x, y, z); if (d > 34) { let e = heart(x, y, z); if (e > 20) { for (const u of run) e = Math.min(e, u.s(x, y, z)); return Math.min(d, Math.max(e - 2, 4)); } } for (const s of parts) { const q = s(x, y, z) - 1, h = Math.max(7 - Math.abs(d - q), 0) / 7; d = Math.min(d, q) - h * h * 1.75; } return d; };
  const solid = onS((x, y, z) => Math.max(S(x, y, z), -88 - z), left);
  const layer = (s: Sdf, by: number): Sdf => rough(grow(s, by), 0.9, 8, 2);
  const kinds = new Map<string, Sdf[]>();
  for (const u of run) kinds.set(u.kind, [...(kinds.get(u.kind) ?? []), layer(u.s, 1.5 + u.rise)]);
  const fat: Sdf = (x, y, z) => Math.max(Math.min(heart(x, y, z) - 4, 99), (left ? 0.10 : 0.06) * 60 - 60 * fbm3(x / 22 + 3, y / 22, z / 22, 2) - 0.25 * Math.max(0, x - 34));
  const layers = [...(o.more ?? []).map((q) => ({ kind: q.kind, in: onS(q.s, left) })), ...[...kinds].map(([kind, s]) => ({ kind, in: onS(union(...s), left) })), { kind: "thorax-fat", in: onS(fat, left) }, { kind: "thorax-sac", in: onS(layer(heart, 2.4), left) }, { kind: "thorax-pleura" }];
  const nerve = (id: string, name: [string, string], pts: V3[], r: number, kind = "thorax-nerve", o2: Partial<TubeSpec> = {}): TubeSpec => { const c = new Curve(pts, 12), K = 26; return { id, name: n(...name), kind, r, pts: Array.from({ length: K }, (_, i) => { const q = c.at(i / (K - 1)), p = on(q, left), a: V3 = [p[0], p[1], 60]; const e = Math.max(0, 1 - i / 2.5, 1 - (K - 1 - i) / 2.5); return add(land(solid, a, [0, 0, -1]), [0, 0, r * (0.45 - 1.9 * e)]); }), moves: 0.3, ...o2 }; };
  const tubes = [
    ...(o.nerve === false ? [] : [nerve("phrenic", ["the phrenic nerve", "膈神经"], g.phrenic, 1.35, "thorax-nerve", { critical: true })]),
    nerve("beside", ["the vessels beside the phrenic nerve", "心包膈血管"], g.phrenic.map((q): V3 => [q[0] + 3.1, q[1], q[2]]), 0.8, "thorax-artery", { flow: "artery" }),
    nerve("chain", ["the sympathetic chain", "交感干"], [[-53, -110, 0], [-54, -40, 0], [-52, 30, 0], [-50, 100, 0]], 1.1),
    ...(left ? [nerve("vagus", ["the vagus nerve", "迷走神经"], RUN.L.vagus, 1.5), nerve("superior", ["the superior intercostal vein", "肋间上静脉"], [[-54, 62, 0], [-36, 66, 0], [-16, 60, 0], [6, 50, 0]], 1.7, "thorax-vein", { flow: "vein" })] : [...[-78, -52, -26, 0].map((y, i) => nerve(`seg${i}`, ["a vein running to the azygos", "汇入奇静脉的肋间静脉"], [[-66, y + 6, 0], [-57, y + 3, 0], [-48, y, 0]], 1.2, "thorax-vein", { flow: "vein" }))]),
  ];
  return { solid, tubes, spec: { id: "between", name: n("the mediastinum under its pleura", "纵隔胸膜及其深面结构"), solid, lo: o.lo, hi: o.hi, h: o.h ?? 2, moves: 0.35, still: o.still ?? true, critical: true, layers: layers.slice(-8) } };
}

/* ---------------- the lung ---------------- */

/** Fissures of a let-down lung (positive above the oblique one, above the horizontal one). */
export const oblique: Sdf = (x, y, z) => 0.74 * (x + 6) + 0.67 * (y + 2) + 0.18 * (z + 34) + 2.6 * noise3(x / 24, y / 24, 3) + 1;
export const horizontal: Sdf = (x, y, z) => y + 1 - 0.10 * x - 0.12 * (z + 34) + 2.2 * noise3(x / 22, y / 26, 8);
export interface LungLook { c?: V3; r?: V3; seed?: number; aired?: boolean; soft?: number }
/** A lung lying on the mediastinum: thin edges in front and below, its fold and dimples; lobes meet in rounded fissures. */
export function lungs(o: LungLook = {}): { whole: Sdf; upper: Sdf; middle: Sdf; lower: Sdf; high: Sdf } {
  const c = o.c ?? [-4, 0, -38], r = o.r ?? [58, 80, 26], sd = o.seed ?? 1, e = ellipsoid(c, r), soft = o.soft ?? (o.aired ? 9 : 7);
  const whole: Sdf = (x, y, z) => { const d = e(x, y, z); if (d > 14 || d < -30) return d; const k = o.aired ? 0.45 : 1; return (d + k * (3.6 * fbm3(x / 27 + sd, y / 27, z / 27, 2) + 1.0 * noise3(x / 8, y / 8 + sd, z / 8))) * 0.9; };
  const over: (s: Sdf) => Sdf = (s) => (x, y, z) => s(x, y, z) - 0.7, under: (s: Sdf) => Sdf = (s) => (x, y, z) => -s(x, y, z) - 0.7; // what is taken off, with a gap between
  const above = cut(whole, over(oblique), soft), below = cut(whole, under(oblique), soft);
  return { whole, lower: below, high: above, upper: cut(above, over(horizontal), soft), middle: cut(above, under(horizontal), soft) };
}
/** What a lung volume is made of: pleura outside, spongy tissue within; `more` first. */
export const lungSkin = (aired = false, more: VolSpec["layers"] = []): VolSpec["layers"] => [...more, { kind: aired ? "thorax-lung-aired" : "thorax-lung", to: 1.7 }, { kind: "thorax-lung-raw" }];
/** A lobe held aside: a flattened fold of lung, `c` its middle, `r` half its size, turned by `spin` in the picture and `tip` about its length. */
export function fold(c: V3, r: V3, o: { spin?: number; tip?: number; seed?: number; aired?: boolean } = {}): Sdf {
  const cs = Math.cos(o.spin ?? 0), sn = Math.sin(o.spin ?? 0), ct = Math.cos(o.tip ?? 0), st = Math.sin(o.tip ?? 0), e = ellipsoid([0, 0, 0], r), sd = o.seed ?? 2, k = o.aired ? 0.5 : 1;
  return (x, y, z) => { const px = x - c[0], py = y - c[1], pz = z - c[2], a = px * cs + py * sn, b0 = -px * sn + py * cs, b = b0 * ct + pz * st, q = -b0 * st + pz * ct, d = e(a, b, q); return d > 14 || d < -24 ? d : (d + k * (3.4 * fbm3(x / 23 + sd, y / 23, z / 23, 2) + 1.1 * noise3(x / 7.5, y / 7.5 + sd, z / 7.5))) * 0.88; };
}

/** The dome of the diaphragm at the foot of the picture: red muscle running up to a pale tendon. `top` how high it stands. */
export function dome(left: boolean, o: { top?: number; lo: V3; hi: V3; h?: number; seed?: number } ): { spec: VolSpec; solid: Sdf } {
  const t = o.top ?? -78, c: V3 = [6, t - 66, -40], e = ellipsoid(c, [92, 66, 74]), solid = onS(rough((x, y, z) => { const d = e(x, y, z); return Math.max(d, -d - 9); }, 1.3, 24, o.seed ?? 3), left);
  const tendon: Sdf = (x, y, z) => { const a = Math.atan2(z - c[2], x - c[0]), q = Math.hypot((x - c[0] - 4) / 1.15, z - c[2] + 6); return q - 34 - 5 * noise3(a * 6, 2, 1) - 3 * noise3(a * 17, 3, 5); };
  return { solid, spec: { id: "dome", name: n("the diaphragm", "膈肌"), solid, lo: o.lo, hi: o.hi, h: o.h ?? 2.4, moves: 0.8, still: true, critical: true, fibre: [0.1, 0.3, 1], layers: [{ kind: "centralTendon", in: onS(tendon, left) }, { kind: "diaphragm" }] } };
}

/* ---------------- stapling lung ---------------- */

/** Places brought on to a surface along `dir`; those that miss it are left out. */
export const onSurface = (s: Sdf, pts: V3[], dir: V3, lift = 0.25): V3[] => { const out = pts.map((q) => { const a = mad(q, dir, -40), p = land(s, a, dir, lift); return dist(p, a) < 0.5 || dist(p, a) > 80 ? null : p; }).filter((q): q is V3 => !!q); return out.length > 2 ? out : []; };
/**
 * Lung divided by a line of staple firings: each is the stapler set across the marked stretch, held closed and fired. `a` → `b` along the line on
 * the surface, `n` the way across it (into the part that comes out), `eye` where the scope stands. Gives the hidden marks the stapler is
 * set on, the staple rows it leaves, and what a firing does to the lung.
 */
export function stapling(o: { id: string; vol: string; solid: Sdf; line: V3[]; count: number; across: V3; eye: V3; deep: number; lobe?: Name; spare?: Sdf; size?: number }): { tubes: TubeSpec[]; props: PropSpec[]; goals: Goal[]; side: Sdf; /** Lung the jaws will squeeze: a layer of its own, beneath the pleura. */ edge: { kind: string; in: Sdf } } {
  const c = new Curve(o.line, 16), S = o.size ?? 1.05, look = norm(sub(c.at(0.5), o.eye));
  const wayAt = (u: number): V3 => { const t = c.tangent(u), w = cross(t, look); return norm(dot(w, o.across) < 0 ? mul(w, -1) : w); };
  // which side of the cut a place lies on: the surface through the line and the line of sight
  const side: Sdf = (x, y, z) => { const q: V3 = [x, y, z], p = add(o.eye, mul(norm(sub(q, o.eye)), 1)); void p; const h = dot(sub(q, c.at(0.5)), look), flat = mad(q, look, -h * 0.999), { u } = near(flat); return dot(sub(flat, press(c.at(u))), wayAt(u)); };
  const press = (q: V3): V3 => mad(q, look, -dot(sub(q, c.at(0.5)), look) * 0.999), flatC = new Curve(o.line.map(press), 16), near = (q: V3): { u: number; d: number } => flatC.nearest(q);
  const tubes: TubeSpec[] = [], props: PropSpec[] = [], goals: Goal[] = [];
  for (let i = 0; i < o.count; i++) {
    const u0 = i / o.count, u1 = (i + 1) / o.count, mid = (u0 + u1) / 2, id = `${o.id}${i}`, p = c.at(mid), w = wayAt(mid);
    tubes.push({ id, name: o.lobe ?? n("the lung in the jaws of the stapler", "钉仓内的肺组织"), kind: "thorax-lung", pts: [mad(p, w, -7), mad(p, w, 7)], r: 2.4, hidden: true });
    for (const k of [-1, 1] as const) { const row = onSurface((x, y, z) => o.solid(x, y, z) + 1.5, Array.from({ length: 13 }, (_, j): V3 => { const u = u0 + 0.012 + (u1 - u0 - 0.024) * (j / 12); return mad(c.at(u), wayAt(u), k * 3.1); }), look); props.push(laid(`${id}row${k}`, ["a line of staples", "钉线"], "staples", S, row.length ? row : [mad(p, look, 60), mad(p, look, 61)], { out: mul(look, -1) })); }
    goals.push({
      do: "staple", tube: id, at: 0.5,
      then: (t) => {
        const f = t.field, e = 0.035, r = c.length / o.count / 2 + 9, at = c.at(mid), solid = o.solid;
        // the jaws have crushed the edge thin and parted it down the middle
        const bite: Sdf = (x, y, z) => { const g = dot(sub([x, y, z], c.at(0.5)), look), q = mad([x, y, z] as V3, look, -g * 0.999), { u } = near(q); if (u < u0 - (i ? e : 1) || u > u1 + (i < o.count - 1 ? e : 1)) return 9; const s = Math.abs(dot(sub(q, press(c.at(u))), wayAt(u))), crush = -solid(x, y, z) - 3.0 * (1 - smooth(1.5, 8, s)); return Math.max(Math.min(s - 1.35, crush), o.spare ? 0.6 - o.spare(x, y, z) : -99); };
        f.take(o.vol, bite, add(at, [-r, -r, -o.deep]), add(at, [r, r, 14]), { at, dry: 0.02 });
        lay(t, `${id}row-1`, `${id}row1`);
      },
    });
  }
  const edge: Sdf = (x, y, z) => { const d = -o.solid(x, y, z); return d < 1.2 || d > 40 ? 9 : Math.max(Math.abs(side(x, y, z)) - 6.5, 1.5 - d); };
  return { tubes, props, goals, side, edge: { kind: "thorax-lung-edge", in: edge } };
}

/* ---------------- the way in ---------------- */

export interface PortAt { at: [number, number]; mm: number; name: [string, string]; /** A cut this long (mm) held open by a soft ring, in place of a sleeve. */ cut?: number }
const flankTop = (left: boolean) => (x0: number, y: number): number => { const x = left ? -x0 : x0; const q = y + 0.24 * x + 0.0012 * x * x + 6, fade = smooth(98, 40, Math.abs(y - 4)); return 10 - 0.0030 * x * x - 0.0006 * (y - 10) ** 2 + 1.25 * Math.cos((q * 2 * Math.PI) / RIB) * fade + 5.5 * smooth(28, 76, x) * Math.exp(-(((y - 30) / 46) ** 2)); };
/** The side of the chest, the patient on the other side: head up, front to the right in a right chest. Ribs show under the skin. */
export function sideOn(o: { left?: boolean; ports: PortAt[]; size?: number; target?: [number, number]; fat?: number; props?: PropSpec[]; spots?: Record<string, V3>; tiny?: number }): FieldSpec {
  const k = o.tiny ?? 1, size = (o.size ?? 214) * k, fat = (o.fat ?? 9) * k, [cx, cy] = o.target ?? [0, 0], W = size * 0.56, H = size * 0.43, top0 = flankTop(!!o.left), top = (x: number, y: number): number => top0(x / k, y / k) * k;
  const solid: Sdf = rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - fat - 10 * k) * 0.9, 0.3 * k, 11 * k, 4), at = (x: number, y: number): V3 => [x, y, top(x, y)], fall = o.left ? 0.24 : -0.24;
  const slits: SlitSpec[] = o.ports.map((q, i) => { const [x, y] = q.at, L = q.cut ?? Math.max(q.mm + 1.5, size * 0.034); return { id: `port${i}`, name: n(`${q.name[0]} wound`, `${q.name[1]}切口`), path: [-0.5, -0.25, 0, 0.25, 0.5].map((u): V3 => at(x + u * L, y + u * L * fall)), out: [0, 0, 1], depth: fat + (q.cut ? 7 : 3) * k, max: q.cut ? q.cut * 0.62 : Math.max(4.6 * k, q.mm * 0.5), in: ["wall"], spring: 0.3, thread: "nylon" }; });
  return {
    view: "open", size, camera: { at: [cx, cy - size * 0.8, size * 2.24], target: [cx, cy, 4 * k], up: [0, 1, 0], fov: 21 },
    volumes: [{ id: "wall", name: n("the side of the chest", "侧胸壁"), solid, lo: [cx - W, cy - H, -fat - 56 * k], hi: [cx + W, cy + H, 22 * k], h: size / 128, layers: [{ kind: "skin", in: (x, y, z) => top(x, y) - z - 2 * k }, { kind: "fat", in: (x, y, z) => top(x, y) - z - fat }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - fat - 2 * k }, { kind: "muscle" }] }],
    slits,
    props: [...o.ports.map((q, i): PropSpec => { const [x, y] = q.at, z = top(x, y); return q.cut ? { id: `trocar${i}`, name: n("the soft wound protector", "软质切口保护套"), model: "wound-guard", at: [x, y, z + 0.8], dir: [0, 0, 1], up: norm([-fall, 1, 0]), size: q.cut * 0.8, args: { rx: q.cut * 0.42, ry: q.cut * 0.3, deep: fat + 8 * k } } : { id: `trocar${i}`, name: n(`the ${q.name[0]} port`, `${q.name[1]}套管`), model: "lap-port", at: [x, y, z + 0.5], dir: norm([(x - cx) * 0.002, (y - cy) * 0.002, 1]), up: norm([0.4, 1, 0]), size: q.mm + 1.5 * k, args: { band: (q.mm >= 9 ? "blue" : "green") as string } }; }), ...(o.props ?? [])],
    spots: { ...Object.fromEntries(o.ports.map((q, i) => [`port${i}`, at(...q.at)])), ...(o.spots ?? {}) },
    lo: [cx - W, cy - H, -fat - 50 * k], hi: [cx + W, cy + H, 30 * k], drape: { shape: "slot", w: size * 0.98, h: size * 0.72, z: 0 }, breathes: [0, 0, 0.9 * k],
  };
}
/** Skin of the side of the chest at a place. */
export const sideAt = (x: number, y: number, left = false): V3 => [x, y, flankTop(left)(x, y)];
/** A drain as it leaves the skin beside its stitch. */
export const drainOut = (at: V3, r = 4, way: V3 = [0.6, -1, 0.1]): PropSpec => ({ id: "drain-out", name: n("the chest drain", "胸腔引流管"), model: "thorax-drain", at, dir: [0, 0, 1], up: [0, 1, 0], size: r, args: { holes: false, along: [[-way[0] * r, -way[1] * r, -r * 5], [0, 0, r * 0.4], [way[0] * r * 3, way[1] * r * 3, r * 1.6], [way[0] * r * 9, way[1] * r * 9, r * 1.4], [way[0] * r * 26, way[1] * r * 26, r * 0.6]] as V3[] } });
/** Cut and port, one after another. */
export const portsIn = (o: { ports: PortAt[]; from?: number; to?: number; inn?: string }): Goal[] => Array.from({ length: (o.to ?? o.ports.length) - (o.from ?? 0) }, (_, j): Goal[] => { const i = (o.from ?? 0) + j, q = o.ports[i]; return [{ do: "cut", slit: `port${i}`, ...(j ? {} : { in: o.inn ?? "skin" }) }, ...(q.cut ? [{ do: "open", slit: `port${i}`, share: 0.9 } as Goal] : []), { do: "place", prop: `trocar${i}`, tool: q.cut ? "hand" : "trocar", tol: 5 }]; }).flat();
/** Ports out, wounds sewn; the one the drain leaves by keeps it. */
export const portsOut = (o: { ports: PortAt[]; keep?: number; inn?: string }): Goal[] => o.ports.map((q, i): Goal => ({ do: "stitch", slit: `port${i}`, n: q.cut ? Math.max(3, Math.round(q.cut / 9)) : q.mm >= 9 ? 2 : 1, ...(i ? {} : { in: o.inn ?? "skin" }), first: (t) => { for (let k = 0; k <= i; k++) t.field.show(`trocar${k}`, false); } }));

/**
 * One cut between two ribs, from skin to pleura: wound "wound" (skin, fat, muscle) and "space" (along the upper edge of the lower rib), a soft
 * ring "guard" that keeps it open. Picture as in `sideOn`. `len` of the cut (mm).
 */
export function interspace(o: { left?: boolean; len: number; name: [string, string]; space: [string, string]; fat?: number; muscle?: number; size?: number; beyond?: VolSpec[]; props?: PropSpec[]; max?: number; spots?: Record<string, V3>; /** Voxels across the picture. */ fine?: number }): FieldSpec {
  const L = o.len, fat = o.fat ?? 9, mus = o.muscle ?? 7, size = o.size ?? 116, W = size * 0.75, H = size * 0.56, s = o.left ? 1 : -1, deep = fat + mus + 3, rake = 0.16 * s;
  const flat = Math.min(1, 116 / size) ** 1.4, top = (x: number, y: number): number => (-0.0026 * x * x - 0.0012 * y * y) * flat + 0.7 * Math.sin(x * 0.05 + 1) * Math.cos(y * 0.06) + 0.9 * Math.cos(((y - rake * x) * 2 * Math.PI) / RIB);
  const skin = rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - deep) * 0.95, 0.25, 9, 2), line = (z: number, l: number): V3[] => Array.from({ length: 7 }, (_, i): V3 => { const x = l * (i / 6 - 0.5); return [x, rake * x, z]; });
  const zr = (x: number): number => -deep - 9 - 0.0030 * flat * x * x, rib = (y0: number): Sdf => { const c = tube([-1.1, -0.55, 0, 0.55, 1.1].map((k): V3 => [k * W, y0 + rake * k * W + 3 * k * k, zr(k * W)]), 1); return (x, y, z) => { const d = c(x, y, z); if (d > 14) return d; const q = zr(x), dy = Math.sqrt(Math.max(0, d * d - 0)); void q; void dy; return d + 1 - 6.2; }; };
  const ribs = union(rib(-RIB * 0.5 - 1), rib(RIB * 0.5 + 1), rib(-RIB * 1.5 - 1), rib(RIB * 1.5 + 1)), slab: Sdf = (x, y, z) => Math.max(z - zr(x) - 2.4, zr(x) - z - 3.2) * 0.95, bony = rough(blend(4, ribs, slab), 0.4, 7, 3);
  const lungS = o.beyond ? null : rough(ellipsoid([10 * s, -8, -deep - 70], [80, 60, 34]), 3, 20, 5);
  return {
    view: "open", size, camera: { at: [0, -size * 0.7, size * 3.12], target: [0, 0, -8], up: [0, 1, 0], fov: 20 }, down: [0, 0, -1],
    volumes: [
      { id: "skin", name: n("the skin, fat and muscle of the chest wall", "皮肤、皮下脂肪与胸壁肌层"), solid: skin, lo: [-W, -H, -deep - 24], hi: [W, H, 6], h: size / (o.fine ?? 84), layers: [{ kind: "skin", in: (x, y, z) => top(x, y) - z - 1.9 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - 1.9 - fat }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - 3.2 - fat }, { kind: "muscle" }], fibre: [0.4 * s, 1, 0] },
      towels(W - 8, H - 3, -3),
      { id: "ribs", name: n("the ribs and the muscle between them", "肋骨与肋间肌"), solid: bony, lo: [-W + 4, -H + 2, -deep - 34], hi: [W - 4, H - 2, -deep + 1], h: size / (o.fine ?? 80), moves: 0.15, fibre: [1, 0.6, 0], layers: [{ kind: "periosteum", in: (x, y, z) => Math.max(ribs(x, y, z) - 0.3, -1.3 - ribs(x, y, z)) }, { kind: "bone", in: ribs }, { kind: "muscle", to: 3.4 }, { kind: "thorax-pleura" }] },
      ...(o.beyond ?? [{ id: "lung", name: n("the lung, let down", "萎陷的肺"), solid: lungS!, lo: [-W, -H, -deep - 84], hi: [W, H, -deep - 32], h: 2.6, moves: 0.5, still: true, critical: true, layers: [{ kind: "thorax-lung" }] } as VolSpec]),
    ],
    slits: [{ id: "wound", name: n(...o.name), path: line(0, L), out: [0, 0, 1], depth: deep + 1, max: o.max ?? Math.max(24, L * 0.72), in: ["skin"], spring: 0.1, thread: "nylon" }, { id: "space", name: n(...o.space), path: line(-deep - 6, L + 6).map((q): V3 => [q[0], q[1] - 3.2, q[2]]), out: [0, 0, 1], depth: 9, max: Math.max(17, L * 0.42), in: ["ribs"], spring: 0.05, thread: "vicryl" }],
    props: [{ id: "guard", name: n("the soft wound protector", "软质切口保护套"), model: "wound-guard", at: [0, 0, 1.5], dir: [0, 0, 1], up: norm([-rake, 1, 0]), size: L * 0.8, args: { rx: L * 0.46, ry: L * 0.33, deep: deep + 12 } }, ...(o.props ?? [])],
    spots: o.spots, drape: { shape: "slot", w: W * 2.1, h: H * 2.15, z: 0 }, breathes: [0, 0, 0.7], lo: [-W, -H, -deep - 82], hi: [W, H, 8],
  };
}
/** The edges of a long cut between two ribs held apart by a spreader: skin, fat, muscle and the two ribs all round a gap `w` × `h` (halves). */
export function frame(o: { w: number; h: number; size: number; fat?: number; muscle?: number; /** Without ribs in its edges (a cut in the neck). */ soft?: boolean }): { rim: VolSpec; spreader: PropSpec; drape: FieldSpec["drape"] } {
  const { w, h } = o, fat = o.fat ?? 10, mus = o.muscle ?? 13, deep = fat + mus + 14;
  const gap = (x: number, y: number): number => ((Math.abs(x / w) ** 2.5 + Math.abs(y / h) ** 2.1) ** (1 / 2.25) - 1) * Math.min(w, h);
  const top = (x: number, y: number): number => 5 * Math.exp(-Math.max(0, gap(x, y)) / 14) - 0.0012 * x * x - 0.0009 * y * y, down = (x: number, y: number, z: number): number => top(x, y) - z;
  const ribs = union(...[-1, 1].map((s) => tube([-1.5, -0.8, 0, 0.8, 1.5].map((k): V3 => [k * w, s * (h * Math.sqrt(Math.max(0.16, 1 - Math.min(1, Math.abs(k)) ** 2.2)) + 7), -fat - mus - 7 - 0.0012 * (k * w) ** 2]), 7.5)));
  const solid = rough((x, y, z) => Math.max(z - top(x, y), down(x, y, z) - deep, -gap(x, y) + 0.12 * down(x, y, z) - 1.6 * Math.exp(-(((down(x, y, z) - fat * 0.6) / 5) ** 2))) * 0.85, 1.0, 8, 6);
  return {
    rim: { id: "rim", name: n("the edges of the thoracotomy", "开胸切口边缘"), solid: o.soft ? solid : blend(4, solid, ribs), lo: [-w - 60, -h - 50, -deep - 16], hi: [w + 60, h + 50, 7], h: o.size / 105, moves: 0.1, still: true, fibre: [0.4, 1, 0], layers: [{ kind: "skin", in: (x, y, z) => down(x, y, z) - 2.4 }, { kind: "fat", in: (x, y, z) => down(x, y, z) - fat }, { kind: "fascia", in: (x, y, z) => down(x, y, z) - fat - 1.8 }, ...(o.soft ? [] : [{ kind: "periosteum", in: ((x, y, z) => ribs(x, y, z) - 0.8) as Sdf }]), { kind: "muscle", in: (x, y, z) => down(x, y, z) - deep + 2.5 }, { kind: "thorax-pleura" }] },
    spreader: { id: "spreader", name: n("the rib spreader", "肋骨牵开器"), model: "spreader", at: [0, 0, 1], dir: [0, 0, 1], up: [1, 0, 0], size: h * 0.72, args: { w: h - 1, h: w * 0.8 }, shown: true },
    drape: { shape: "slot", w: w * 2 + 82, h: h * 2 + 72, z: -6 },
  };
}
/** Skin to pleura through one space by hand, and the soft ring in. */
export const goIn = (o: { inn: string; cut: Name; space: Name; spread?: Name }): Goal[] => [
  { do: "cut", in: o.inn, slit: "wound", say: o.cut },
  { do: "open", slit: "wound", share: 0.4, then: (t) => { const s = t.field.slit("wound"); s.want = s.spec.max * 0.4; }, say: n("Hook the edges apart until the ribs and the muscle between them show", "牵开切缘，显露肋骨及肋间肌") },
  { do: "cut", slit: "space", tool: "bovie", say: o.space },
  { do: "open", slit: "wound", share: 0.98, first: (t) => { yoke(t, "wound", "space"); t.field.slit("wound").want = 5; }, then: (t) => unyoke(t, "space"), say: o.spread ?? n("Spread the space gently: the lung has fallen away", "轻柔撑开肋间，可见肺已萎陷") },
  { do: "place", prop: "guard", tol: 5, say: n("Seat the soft wound protector", "放置软质切口保护套") },
];
/** Ribs drawn together, then the layers over them. */
export const goOut = (o: { inn: string; ribs?: number; skin?: number; ribSay?: Name; before?: (t: Theatre) => void }): Goal[] => [
  { do: "stitch", in: o.inn, slit: "space", n: o.ribs ?? 3, first: (t) => { t.field.show("guard", false); const s = t.field.slit("wound"); s.want = s.spec.max * 0.6; o.before?.(t); }, say: o.ribSay ?? n("Close the muscle between the ribs", "缝合肋间肌") },
  { do: "stitch", slit: "wound", n: o.skin ?? 5, say: n("Close muscle, fat and skin in layers", "逐层缝合肌层、皮下和皮肤") },
];
/** A specimen on a wet green towel. `at` lets the rule lie beside it. */
export function bench(o: { size: number; volumes: VolSpec[]; slits?: SlitSpec[]; props?: PropSpec[]; spots?: Record<string, V3>; tubes?: TubeSpec[]; rule?: V3; name?: [string, string] }): FieldSpec {
  const Z = o.size, cloth: Sdf = rough((x, y, z) => Math.max(Math.abs(z + 3 - 2.4 * fbm3(x / 34, y / 30, 2, 2) - 0.8 * noise3(x / 9, y / 26, 7)) - 2.6, Math.abs(x) - Z * 1.1, Math.abs(y) - Z * 0.9) * 0.85, 0.3, 6, 2);
  return {
    view: "open", size: Z, camera: { at: [0, -Z * 1.1, Z * 2.95], target: [0, 0, 2], up: [0, 1, 0], fov: 20 },
    volumes: [{ id: "cloth", name: n("the towel", "治疗巾"), solid: cloth, lo: [-Z * 1.05, -Z * 0.85, -12], hi: [Z * 1.05, Z * 0.85, 6], h: Z / 80, moves: 0, still: true, layers: [{ kind: "wetTowel" }] }, ...o.volumes],
    slits: o.slits, tubes: o.tubes, spots: o.spots, props: [...(o.rule ? [{ id: "rule", name: n("the rule", "标尺"), model: "thorax-rule", at: o.rule, dir: [0, 0, 1], up: [0, 1, 0], size: 50 } as PropSpec] : []), ...(o.props ?? [])],
    drape: { shape: "none", w: 0, h: 0, z: 0 }, breathes: [0, 0, 0], pulses: 0, lo: [-Z * 0.6, -Z * 0.45, -10], hi: [Z * 0.6, Z * 0.45, Z * 0.35],
  };
}
/** Water in, the lung blown up under it, no bubbles, water out. Needs a hidden prop "water" and a place `at`. */
export const underWater = (o: { inn?: string; at: string; ml?: number; ok?: [number, number]; look: Name; what?: Name; before?: (t: Theatre) => void; spots?: string[] }): Goal[] => [
  { do: "wash", ...(o.inn ? { in: o.inn } : {}), at: o.at, ml: o.ml ?? 800, of: o.what ?? n("warm saline into the chest, until the staple line is under it", "温盐水注入胸腔，浸没钉合处"), then: (t) => lay(t, "water") },
  { do: "dial", label: n("airway pressure held for the leak test", "试漏时维持的气道压"), unit: "cmH₂O", min: 0, max: 45, step: 1, start: 5, ok: o.ok ?? [15, 25], on: (t, v) => { if (v > 32) t.field.say({ type: "note", code: "overpressure" }); }, then: o.before },
  { do: "look", spots: o.spots ?? [o.at], s: 1.1, say: o.look },
  { do: "dry", say: n("Suck the water out", "吸净胸腔内盐水"), then: (t) => { t.field.show("water", false); mop(t); } },
];
/** A vessel or bronchus as a tube with rounded ends. */
export const pipe = (id: string, name: [string, string], kind: string, pts: V3[], r: number | ((u: number) => number), flow: TubeSpec["flow"], o: Partial<TubeSpec> = {}): TubeSpec => { const f = typeof r === "number" ? () => r : r, L = new Curve(pts, 8).length; return { id, name: n(...name), kind, pts, r: (u) => { const q = f(u), e = clamp((Math.min(u, 1 - u) * L) / (q * 1.2), 0, 1); return q * Math.max(0.12, Math.sqrt(1 - (1 - e) ** 2)); }, flow, moves: 0.4, ...o }; };
/** One lung is down: the shunt shows on the monitor. `drop` points of saturation. */
export const oneLung = (t: Theatre, drop = 4): void => t.body.add({ id: "one-lung", spo2: -drop, etco2: 3, on: 40, last: Infinity, off: 30 });
export const twoLungs = (t: Theatre): void => t.body.end("one-lung");
export const lump = (id: string, vol: string, at: V3, name: Name): NonNullable<FieldSpec["margins"]>[number] => ({ id, in: vol, region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [at], name });
/** A small vessel sealed with the shears, then cut with them. */
export const sealOff = (tube: string, u: number, by: number, of: Name, o: { then?: (t: Theatre) => void; tool?: string } = {}): Goal[] => sealCut(tube, u, by, of, { tool: o.tool ?? "harmonic", then: o.then }).map((g): Goal => (g.do === "hold" ? { ...g, tool: o.tool ?? "harmonic" } : g));
/** Fine loose tissue round what is to be freed: `of` grown by `by`, left airy, kept off `keep`. */
export const sleeve = (of: Sdf, by: number, keep: Sdf[], seed = 1, open = 0.06): Sdf => cut(froth(grow(of, by), open, [2.6, 5, 5], seed), union(...keep));
export { ball, bar, blend, block, both, capsule, cleanCut, cut, dist, ellipsoid, fan, fbm3, froth, grow, join, laid, land, lathe, lay, lerp3, mop, n, noise3, patches, plate, put, rind, ringOf, rod, rough, scope, sheet, slope, sphere, strands, tube, union, wave };
export type { FieldSpec, Goal, Kind, PropSpec, Sdf, SlitSpec, Theatre, TubeSpec, V3, VolSpec };
