/**
 * The jaws and teeth. Teeth are lofted from tables of ordinary tooth sizes, stand along a dental arch, and carry enamel, dentine, pulp or
 * a filled canal; bone is built round their roots, gum round the bone, and a lip or cheek held back beyond the fold.
 *
 * Use: `const J = jaw({ arch: "upper", at: 11, teeth: [13, 12, 11, 21, 22, 23] })`. The tooth `at` stands at x = 0 and its outer face looks at the
 * operator (+z); up is up (so upper crowns point down). Patient's right is on the left of the picture. mm.
 * In the shapes `s` runs along the arch (towards the patient's left), `w` across it (+ to the lip or cheek), `v` along the teeth (+ to the biting edge, 0 near the necks).
 */
import type { FieldSpec, MarginSpec, SlitSpec, VolSpec } from "../core/field.ts";
import type { Layer } from "../core/volume.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import type { Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { clamp, Curve, norm, smooth, type V3 } from "../core/vec.ts";
import { MATS, type Mat, type Part } from "../view/instruments.ts";
import { addProp, prop } from "../view/props.ts";
import { ball, bar, block, join, lathe, plate, put, ringOf, rod, sheet } from "../view/shape.ts";
import { n } from "../cases/book.ts";
import { bed } from "./pocket.ts";
import type { Theatre } from "../core/theatre.ts";
import { Volume } from "../core/volume.ts";
import type { Shape } from "../view/gl.ts";

/* ---------------- tissues ---------------- */
addTissue("crown", "enamel", { a: [0.50, 0.43, 0.315], b: [0.60, 0.54, 0.425], c: [0.3, 0.2, 0.1], under: [0.92, 0.74, 0.50], thin: 0.75, pattern: 0, size: 5, relief: [0.010, 0.014, 0.004], rough: 0.13, wet: 1, ooze: 0 });
addTissue("crownEdge", "enamel", { a: [0.42, 0.385, 0.32], b: [0.525, 0.485, 0.405], c: [0.3, 0.2, 0.1], under: [0.70, 0.74, 0.76], thin: 1, pattern: 0, size: 5, relief: [0.010, 0.012, 0.004], rough: 0.11, wet: 1, ooze: 0 });
addTissue("crownNeck", "enamel", { a: [0.475, 0.39, 0.26], b: [0.575, 0.495, 0.36], c: [0.3, 0.2, 0.1], under: [0.92, 0.69, 0.42], thin: 0.65, pattern: 0, size: 5, relief: [0.010, 0.016, 0.006], rough: 0.17, wet: 1, ooze: 0 });
addTissue("root", "dentine", { a: [0.46, 0.335, 0.185], b: [0.58, 0.455, 0.285], c: [0.42, 0.06, 0.04], under: [0.9, 0.6, 0.32], thin: 0.35, pattern: 0, size: 2.2, vessels: 0.12, sheet: 6, relief: [0.02, 0.03, 0.03], rough: 0.36, wet: 0.85, ooze: 0 });
addTissue("dentin", "dentine", { a: [0.50, 0.385, 0.225], b: [0.60, 0.485, 0.31], c: [0.4, 0.2, 0.1], under: [0.9, 0.62, 0.34], thin: 0.4, pattern: 0, size: 1.4, relief: [0.01, 0.015, 0.02], rough: 0.34, wet: 0.8, ooze: 0 });
addTissue("pulp", "granulation", { a: [0.40, 0.045, 0.035], b: [0.56, 0.13, 0.10], pattern: 0, size: 0.6, relief: [0.02, 0.05, 0.05], kPa: 3, ooze: 0.6 });
addTissue("gutta", "dentine", { a: [0.52, 0.16, 0.105], b: [0.64, 0.25, 0.17], c: [0.4, 0.1, 0.1], under: [0.8, 0.3, 0.2], thin: 0.2, pattern: 0, size: 1, relief: [0.01, 0.02, 0.02], rough: 0.5, wet: 0.5, ooze: 0, mu: 0.14 });
addTissue("bioceramic", "cement", { a: [0.55, 0.54, 0.50], b: [0.66, 0.65, 0.61], under: [0.6, 0.6, 0.55], thin: 0.15, pattern: 0, size: 0.8, relief: [0.03, 0.06, 0.06], rough: 0.6, wet: 0.5, ooze: 0, mu: 0.14 });
addTissue("mta", "cement", { a: [0.30, 0.295, 0.28], b: [0.42, 0.41, 0.39], under: [0.4, 0.4, 0.38], thin: 0.1, pattern: 0, size: 0.6, relief: [0.03, 0.08, 0.10], rough: 0.7, wet: 0.45, ooze: 0, mu: 0.14 });
addTissue("attached", "gum", { a: [0.455, 0.185, 0.165], b: [0.565, 0.290, 0.258], c: [0.48, 0.09, 0.08], under: [0.85, 0.27, 0.21], thin: 0.5, pattern: 4, size: 0.62, vessels: 0.10, sheet: 14, relief: [0.03, 0.045, 0.05], rough: 0.34, wet: 0.9, ooze: 1.1 });
addTissue("vestibule", "mucosa", { a: [0.37, 0.112, 0.098], b: [0.50, 0.212, 0.185], c: [0.36, 0.03, 0.04], under: [0.82, 0.20, 0.15], thin: 0.5, pattern: 0, vessels: 0.95, sheet: 17, relief: [0.05, 0.05, 0.02], rough: 0.32, wet: 0.8, ooze: 1.4 });
addTissue("gumInside", "submucosa", { a: [0.50, 0.165, 0.130], b: [0.63, 0.305, 0.245], c: [0.45, 0.03, 0.03], under: [0.85, 0.25, 0.18], thin: 0.5, pattern: 2, size: 0.7, vessels: 0.25, sheet: 9, relief: [0.03, 0.09, 0.06], wet: 1, kPa: 30, ooze: 1.6 });
addTissue("gumBed", "periosteum", { a: [0.46, 0.115, 0.085], b: [0.62, 0.270, 0.205], c: [0.40, 0.02, 0.02], pattern: 2, size: 0.8, vessels: 0.35, sheet: 9, relief: [0.03, 0.08, 0.05], hard: "soft", kPa: 60, ooze: 1.2 });
addTissue("jawbone", "bone", { a: [0.44, 0.315, 0.205], b: [0.58, 0.455, 0.32], c: [0.44, 0.085, 0.055], pattern: 0, size: 2.4, vessels: 0.22, sheet: 7, under: [0.85, 0.42, 0.25], thin: 0.35, relief: [0.05, 0.085, 0.07], rough: 0.5, wet: 0.55, ooze: 0.35 });
addTissue("jawThin", "bone", { a: [0.40, 0.185, 0.125], b: [0.54, 0.345, 0.24], c: [0.44, 0.06, 0.045], pattern: 0, size: 1.6, vessels: 0.5, sheet: 5, under: [0.85, 0.22, 0.14], thin: 0.6, relief: [0.03, 0.06, 0.06], rough: 0.42, wet: 0.8, ooze: 0.8 });
addTissue("granuloma", "granulation", { a: [0.30, 0.070, 0.045], b: [0.50, 0.22, 0.15], c: [0.34, 0.02, 0.02], pattern: 3, size: 1.1, vessels: 0.5, relief: [0.05, 0.12, 0.12], thin: 0.35, ooze: 3 });
addTissue("veinSkin", "skin", { a: [0.335, 0.245, 0.235], b: [0.415, 0.325, 0.315], under: [0.5, 0.22, 0.25] });
addTissue("cloth", "scar", { a: [0.020, 0.105, 0.120], b: [0.032, 0.150, 0.170], c: [0.02, 0.1, 0.12], under: [0.03, 0.15, 0.17], thin: 0.05, pattern: 4, size: 0.9, vessels: 0, relief: [0.05, 0.05, 0.05], rough: 0.9, wet: 0, ooze: 0 });
addTissue("redCells", "clot", { a: [0.15, 0.006, 0.008], b: [0.25, 0.018, 0.016], relief: [0.06, 0.05, 0.02], rough: 0.2, kPa: 3 });
addTissue("porcelain", "crown" as never, { a: [0.52, 0.475, 0.385], b: [0.60, 0.565, 0.475], under: [0.80, 0.76, 0.62], thin: 0.5, rough: 0.09, relief: [0.004, 0.006, 0.002] });
addTissue("palatal", "gum", { a: [0.445, 0.205, 0.180], b: [0.550, 0.310, 0.275], c: [0.45, 0.10, 0.09], under: [0.85, 0.30, 0.24], thin: 0.4, pattern: 0, size: 2.4, vessels: 0.16, sheet: 12, relief: [0.04, 0.05, 0.03], rough: 0.36, wet: 0.85, ooze: 1.2 });
addTissue("ctg", "submucosa", { a: [0.50, 0.32, 0.26], b: [0.63, 0.47, 0.39], c: [0.45, 0.05, 0.04], under: [0.85, 0.4, 0.3], thin: 0.5, pattern: 2, size: 0.7, vessels: 0.3, sheet: 7, relief: [0.04, 0.08, 0.05], wet: 1, kPa: 40, ooze: 0.8 });
addTissue("gelatin", "cartilage", { a: [0.60, 0.53, 0.42], b: [0.66, 0.60, 0.50], thin: 0.3, vessels: 0, relief: [0.03, 0.10, 0.10], rough: 0.85, wet: 0.35, hard: "soft", kPa: 40, ooze: 0 });
addTissue("epulis", "gum", { a: [0.46, 0.130, 0.110], b: [0.585, 0.250, 0.210], c: [0.45, 0.03, 0.03], under: [0.88, 0.22, 0.16], thin: 0.5, pattern: 0, size: 2, vessels: 0.7, sheet: 9, relief: [0.10, 0.08, 0.03], rough: 0.3, wet: 1, ooze: 2 });
addTissue("crownPit", "crown" as never, { a: [0.34, 0.25, 0.14], b: [0.46, 0.36, 0.22], rough: 0.3 });
addTissue("ossFibroma", "tumour", { a: [0.50, 0.33, 0.24], b: [0.60, 0.45, 0.34], c: [0.42, 0.17, 0.12], thin: 0.2, pattern: 3, size: 0.9, vessels: 0.35, sheet: 8, relief: [0.08, 0.12, 0.12], rough: 0.5, wet: 0.9, hard: "tough", kPa: 300, ooze: 2 });
addTissue("ring", "bone", { a: [0.54, 0.44, 0.31], b: [0.66, 0.57, 0.43], thin: 0.2, vessels: 0.1, relief: [0.02, 0.05, 0.04], rough: 0.4, wet: 0.7, ooze: 0.3 });
addTissue("ligament", "granulation", { a: [0.44, 0.20, 0.13], b: [0.57, 0.36, 0.24], c: [0.4, 0.04, 0.03], pattern: 2, size: 0.5, relief: [0.02, 0.06, 0.05], thin: 0.4, kPa: 60, ooze: 0.6 });
addTissue("softDentine", "dentine", { a: [0.22, 0.12, 0.055], b: [0.36, 0.22, 0.11], rough: 0.55, relief: [0.05, 0.08, 0.06], hard: "tough", kPa: 900 });
addTissue("canalOpen", "necrosis", { a: [0.045, 0.028, 0.018], b: [0.12, 0.075, 0.045], c: [0.03, 0.02, 0.01], size: 0.5, relief: [0.05, 0.05, 0.05], wet: 0.7 });
addTissue("jawSpongy", "cancellous", { a: [0.45, 0.215, 0.13], b: [0.62, 0.40, 0.25], c: [0.35, 0.055, 0.034], pattern: 3, size: 0.62, relief: [0.02, 0.11, 0.13], ooze: 2.2 });
addTissue("tongue", "mucosa", { a: [0.36, 0.095, 0.080], b: [0.50, 0.195, 0.165], c: [0.3, 0.02, 0.02], under: [0.8, 0.18, 0.12], pattern: 4, size: 0.9, vessels: 0.2, sheet: 20, relief: [0.05, 0.08, 0.09], rough: 0.42, wet: 0.95, ooze: 1.6 });
addTissue("sinusLining", "mucosa", { a: [0.215, 0.215, 0.285], b: [0.335, 0.345, 0.425], c: [0.34, 0.05, 0.10], under: [0.42, 0.42, 0.58], thin: 0.9, pattern: 0, vessels: 0.8, sheet: 13, relief: [0.05, 0.04, 0.02], rough: 0.2, wet: 1, kPa: 3, ooze: 0.5 });
addTissue("antrum", "mucosa", { a: [0.44, 0.185, 0.150], b: [0.58, 0.335, 0.275], c: [0.42, 0.03, 0.04], under: [0.8, 0.35, 0.25], thin: 0.6, pattern: 0, vessels: 0.9, sheet: 15, relief: [0.06, 0.06, 0.02], rough: 0.25, wet: 1, kPa: 5, ooze: 0.8 });
addTissue("retention", "cyst", { a: [0.52, 0.36, 0.185], b: [0.64, 0.50, 0.30], c: [0.45, 0.05, 0.04], under: [0.85, 0.6, 0.3], thin: 0.9, vessels: 0.9, sheet: 12, relief: [0.02, 0.02, 0.01], rough: 0.14, wet: 1, kPa: 4, ooze: 0.3 });
addTissue("collagen", "submucosa", { a: [0.55, 0.52, 0.45], b: [0.66, 0.63, 0.56], c: [0.5, 0.2, 0.15], under: [0.8, 0.62, 0.5], thin: 0.7, pattern: 2, size: 0.5, vessels: 0, relief: [0.03, 0.07, 0.07], rough: 0.7, wet: 0.35, kPa: 20, ooze: 0 });
addTissue("boneGraft", "graft", { a: [0.40, 0.155, 0.105], b: [0.62, 0.53, 0.40], c: [0.34, 0.03, 0.02], pattern: 3, size: 0.55, vessels: 0.3, sheet: 4, relief: [0.10, 0.22, 0.20], rough: 0.65, wet: 0.7, hard: "tough", kPa: 100, ooze: 0.2 });
addTissue("fibrinGel", "gel", { a: [0.47, 0.385, 0.235], b: [0.585, 0.505, 0.345], c: [0.45, 0.05, 0.03], under: [0.9, 0.65, 0.3], thin: 0.95, pattern: 0, size: 2, vessels: 0.25, sheet: 9, relief: [0.04, 0.05, 0.02], rough: 0.2, wet: 1, kPa: 3, ooze: 0 });
addTissue("dyed", "dentine", { a: [0.16, 0.22, 0.32], b: [0.36, 0.36, 0.34], c: [0.05, 0.1, 0.4], under: [0.3, 0.4, 0.6], thin: 0.3, pattern: 0, size: 0.8, relief: [0.01, 0.015, 0.02], rough: 0.3, wet: 0.9, ooze: 0 });
addTissue("tartar", "calcium", { a: [0.22, 0.155, 0.075], b: [0.36, 0.275, 0.15], c: [0.1, 0.06, 0.03], pattern: 1, size: 0.6, relief: [0.14, 0.16, 0.10], rough: 0.65, wet: 0.5, hard: "tough", ooze: 0 });
addTissue("gauzeWet", "scar", { a: [0.46, 0.45, 0.42], b: [0.60, 0.59, 0.56], c: [0.5, 0.45, 0.4], under: [0.6, 0.5, 0.45], thin: 0.4, pattern: 2, size: 0.7, vessels: 0, relief: [0.06, 0.12, 0.10], rough: 0.85, wet: 0.35, ooze: 0 });

/* ---------------- instruments ---------------- */
addTool("bur-round", "burr", "Surgical handpiece, round bur", "外科手机（球钻）", { r: 1.9 });
addTool("bur-fissure", "piezo", "High-speed handpiece, fissure bur", "高速手机（裂钻）", { r: 1.9, model: "burr", sound: "burr" });
addTool("ultratip", "drill", "Ultrasonic root-end tip", "超声倒预备工作尖", { model: "probe", sound: "ultrasonic" });
addTool("endo-tip", "burr", "Ultrasonic tip", "超声工作尖", { r: 1.6, model: "probe", sound: "ultrasonic", takes: ["tough", "soft", "tooth", "bone"] });
addTool("jaw-elevator", "elevator", "Periosteal elevator", "骨膜剥离器", { r: 3 });
addTool("sinus-elevator", "elevator", "Sinus membrane elevator", "上颌窦膜剥离器", { r: 2.4, model: "curette" });
addTool("sheet-forceps", "packer", "Tissue forceps", "组织镊", { model: "forceps", sound: "tick" });
addTool("scaler", "endo-tip", "Hand scaler", "手用刮治器", { model: "curette", sound: "scrape" });
addTool("de-epith", "debrider", "Micro blade, flat", "显微刀（平切）", { model: "scalpel", sound: "slice", r: 2.6 });
addTool("sheet-hold", "probe", "Tissue forceps", "组织镊", { model: "forceps" });
addTool("periotome", "bovie", "Periotome", "牙周膜刀", { model: "elevator", work: "shears", takes: ["soft", "tough", "tooth", "bone"], sound: "scrape", dry: 1, r: 1.4 });
addTool("sta-wand", "syringe", "Computer-controlled injection wand", "计算机控制局麻注射手柄", { model: "cannula" });
addTool("socket-drill", "drill", "Slow drill with saline", "慢速手机（盐水冷却）", { sound: "burr" });
addTool("micro-packer", "packer", "Micro plugger", "显微充填器", {});
addTool("piezo-ball", "burr", "Piezo, ball tip", "超声骨刀（球形工作尖）", { sound: "ultrasonic", r: 2.1 });
addTool("dental-syringe", "syringe", "Dental cartridge syringe", "口腔局麻注射器", {});
addTool("dye", "syringe", "Methylene blue on a micro-brush", "亚甲蓝（显微毛刷）", { model: "probe" });
addTool("robot-drill", "drill", "Robot arm, on the foot pedal", "机械臂（脚踏控制）", { model: "none", sound: "burr" });
addTool("micro-curette", "debrider", "Micro curette", "显微刮匙", { r: 2.3 });
addTool("rotary", "saw", "Robot-held bur", "机械臂持钻", { r: 3.2, model: "burr", sound: "burr", takes: ["bone", "tooth", "tough"] });

/* ---------------- tooth shapes ---------------- */
type Knots = readonly (readonly [number, number])[];
/** A smooth line through knots, sampled once. */
const line = (k: Knots): ((x: number) => number) => {
  const N = 160, a = k[0][0], b = k[k.length - 1][0], t = new Float64Array(N + 1);
  for (let i = 0; i <= N; i++) {
    const x = a + ((b - a) * i) / N;
    let j = 0;
    while (j < k.length - 2 && x > k[j + 1][0]) j++;
    const [x1, y1] = k[j], [x2, y2] = k[j + 1], h = x2 - x1, m = (p: number, q: number): number => (k[q][1] - k[p][1]) / (k[q][0] - k[p][0]);
    const s = m(j, j + 1), l = j ? m(j - 1, j) : s, r = j < k.length - 2 ? m(j + 1, j + 2) : s, lim = (p: number, q: number): number => (p * q <= 0 ? 0 : (2 * p * q) / (p + q)), d1 = lim(l, s), d2 = lim(s, r), u = (x - x1) / h;
    t[i] = y1 * (1 + 2 * u) * (1 - u) ** 2 + y2 * u * u * (3 - 2 * u) + h * d1 * u * (1 - u) ** 2 - h * d2 * u * u * (1 - u);
  }
  return (x) => {
    const q = clamp((x - a) / (b - a), 0, 1) * N, i = Math.min(N - 1, q | 0);
    return t[i] + (t[i + 1] - t[i]) * (q - i);
  };
};
const smax = (a: number, b: number, k: number): number => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k * 0.25; };
const smin = (a: number, b: number, k: number): number => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
/** Distance to a rounded cross-section (half widths a, b; roundness e). */
const oval = (u: number, w: number, a: number, b: number, e: number): number => {
  const p = Math.abs(u) / a + 1e-6, q = Math.abs(w) / b + 1e-6, p2 = p * p, q2 = q * q, r2 = Math.sqrt(p2 + q2), k = e <= 2 ? 0 : e >= 4 ? 1 : (e - 2) * 0.5;
  if (!k) { const gu = p / a, gw = q / b; return ((r2 - 1) * r2) / Math.sqrt(gu * gu + gw * gw); }
  // between an ellipse and a rounded box, without powers
  const r4 = Math.sqrt(Math.sqrt(p2 * p2 + q2 * q2)), i2 = (1 - k) / r2, i4 = k / (r4 * r4 * r4), gu = (p * i2 + p2 * p * i4) / a, gw = (q * i2 + q2 * q * i4) / b;
  return (r2 + (r4 - r2) * k - 1) / Math.sqrt(gu * gu + gw * gw);
};
interface Root { u: number; w: number; ru: number; rw: number; len: number; /** where the tip lies from its start */ du?: number; dw?: number; /** how it bows on the way */ bow?: number; canals?: number[] }
interface Kind { W: number; B: number; H: number; R: number; front?: boolean; cusp?: boolean; neck: number; neckB: number; roots: Root[]; furc?: number; cusps?: readonly (readonly [number, number, number])[]; groove?: number[]; torque: number; edge?: number }
/** Mean sizes (crown width, depth, height, root length) of permanent teeth, in mm. */
const T: Record<string, Kind> = {
  U1: { W: 8.6, B: 7, H: 10.5, R: 13, front: true, neck: 0.76, neckB: 0.9, roots: [{ u: 0, w: 0, ru: 3.2, rw: 3.1, len: 13, du: 0.4 }], torque: 0.24 },
  U2: { W: 6.6, B: 6, H: 9, R: 13, front: true, neck: 0.74, neckB: 0.9, roots: [{ u: 0, w: 0, ru: 2.35, rw: 2.75, len: 13, du: 1.1 }], torque: 0.18, edge: 0.7 },
  /** Lateral incisor with a deep fold of enamel running to the root (type III dens invaginatus): a broader root. */
  U2i: { W: 7.4, B: 7, H: 9.4, R: 13, front: true, neck: 0.80, neckB: 0.95, roots: [{ u: 0, w: 0, ru: 2.95, rw: 3.3, len: 13, du: 0.3 }], torque: 0.14, edge: 0.7 },
  U3: { W: 7.6, B: 8, H: 10, R: 17, front: true, cusp: true, neck: 0.76, neckB: 0.92, roots: [{ u: 0, w: 0, ru: 2.8, rw: 3.6, len: 17, du: 0.8 }], torque: 0.04 },
  U4: { W: 7.1, B: 9.2, H: 8.5, R: 14, neck: 0.74, neckB: 0.88, roots: [{ u: 0, w: 2.1, ru: 1.9, rw: 1.9, len: 14, dw: 0.5, du: 0.5 }, { u: 0, w: -2.1, ru: 1.8, rw: 1.8, len: 13.4, dw: -0.5, du: 0.5 }], furc: 6.5, cusps: [[0, 0.55, 0], [-0.1, -0.52, 0.9]], torque: -0.10 },
  /** First premolar with one root. */
  U4s: { W: 7.1, B: 9.2, H: 8.5, R: 14, neck: 0.74, neckB: 0.88, roots: [{ u: 0, w: 0, ru: 2.2, rw: 3.8, len: 14, du: 0.5, canals: [1.2, -1.2] }], cusps: [[0, 0.55, 0], [-0.1, -0.52, 0.9]], torque: -0.10 },
  U5: { W: 6.9, B: 9, H: 8, R: 14, neck: 0.75, neckB: 0.88, roots: [{ u: 0, w: 0, ru: 2.2, rw: 3.7, len: 14, du: 0.7 }], cusps: [[0, 0.52, 0], [-0.05, -0.52, 0.25]], torque: -0.10 },
  U6: { W: 10.2, B: 11.2, H: 7.4, R: 12.6, neck: 0.78, neckB: 0.9, roots: [{ u: -2.7, w: 2.5, ru: 1.65, rw: 2.6, len: 12.6, du: 0.1, dw: 0.6, bow: -0.7, canals: [0.9, -0.9] }, { u: 2.5, w: 2.6, ru: 1.5, rw: 1.75, len: 11.8, du: 0.5, dw: 0.5, bow: 0.4 }, { u: 0.2, w: -3.0, ru: 2.0, rw: 1.8, len: 13.2, du: 0.2, dw: -2.4, bow: 0.2 }], furc: 4, cusps: [[-0.45, 0.54, 0.1], [0.47, 0.52, 0.35], [-0.34, -0.5, 0], [0.55, -0.55, 1.1]], groove: [0.02], torque: -0.10 },
  U7: { W: 9.2, B: 11, H: 7, R: 11.8, neck: 0.78, neckB: 0.9, roots: [{ u: -1.9, w: 2.4, ru: 1.55, rw: 2.3, len: 11.6, du: 0.8, dw: 0.2 }, { u: 2.0, w: 2.4, ru: 1.4, rw: 1.6, len: 10.8, du: 0.2, dw: 0.2 }, { u: 0.2, w: -2.8, ru: 1.9, rw: 1.8, len: 12, du: 0.6, dw: -1.4 }], furc: 4.6, cusps: [[-0.44, 0.52, 0.1], [0.44, 0.5, 0.5], [-0.25, -0.5, 0.1], [0.52, -0.5, 1.4]], groove: [0], torque: -0.12 },
  U8: { W: 8.6, B: 10, H: 6.4, R: 10.6, neck: 0.8, neckB: 0.9, roots: [{ u: -0.9, w: 1.8, ru: 2, rw: 2, len: 10.6, du: 1.4 }, { u: 0.8, w: -1.8, ru: 2, rw: 2, len: 10.4, du: 1.2 }], furc: 5.5, cusps: [[-0.42, 0.5, 0.1], [0.42, 0.48, 0.6], [0, -0.5, 0.3]], torque: -0.10 },
  L1: { W: 5.3, B: 6, H: 9, R: 12.5, front: true, neck: 0.7, neckB: 0.9, roots: [{ u: 0, w: 0, ru: 1.7, rw: 2.75, len: 12.5, du: 0.3 }], torque: 0.10 },
  L2: { W: 5.8, B: 6.4, H: 9.4, R: 13.8, front: true, neck: 0.7, neckB: 0.9, roots: [{ u: 0, w: 0, ru: 1.85, rw: 2.9, len: 13.8, du: 0.5 }], torque: 0.08 },
  L3: { W: 6.9, B: 7.6, H: 11, R: 15.8, front: true, cusp: true, neck: 0.78, neckB: 0.92, roots: [{ u: 0, w: 0, ru: 2.6, rw: 3.5, len: 15.8, du: 0.5 }], torque: -0.02 },
  L4: { W: 7, B: 7.6, H: 8.6, R: 14, neck: 0.72, neckB: 0.88, roots: [{ u: 0, w: 0, ru: 2.3, rw: 3.1, len: 14, du: 0.6 }], cusps: [[0, 0.42, 0], [0, -0.6, 3.0]], torque: -0.10 },
  L5: { W: 7.1, B: 8.2, H: 8, R: 14.5, neck: 0.74, neckB: 0.88, roots: [{ u: 0, w: 0, ru: 2.4, rw: 3.2, len: 14.5, du: 0.7 }], cusps: [[0, 0.46, 0], [-0.3, -0.56, 1.0], [0.4, -0.56, 1.3]], torque: -0.14 },
  L6: { W: 11.1, B: 10.5, H: 7.5, R: 14, neck: 0.82, neckB: 0.88, roots: [{ u: -2.9, w: 0, ru: 1.75, rw: 3.7, len: 14, du: 0.4, bow: -1.0, canals: [1.7, -1.7] }, { u: 2.8, w: 0, ru: 1.75, rw: 3.3, len: 13, du: 0.7, bow: 0.3 }], furc: 3.2, cusps: [[-0.55, 0.5, 0.35], [0.12, 0.52, 0.45], [0.72, 0.36, 0.8], [-0.46, -0.52, 0], [0.42, -0.52, 0.15]], groove: [-0.22, 0.47], torque: -0.18 },
  L7: { W: 10.5, B: 10.2, H: 7, R: 13, neck: 0.83, neckB: 0.88, roots: [{ u: -2.3, w: 0, ru: 1.7, rw: 3.5, len: 13, du: 0.9, bow: -0.6, canals: [1.6, -1.6] }, { u: 2.4, w: 0, ru: 1.65, rw: 3.1, len: 12.4, du: 0.5, bow: 0.2 }], furc: 3.4, cusps: [[-0.48, 0.5, 0.3], [0.48, 0.5, 0.4], [-0.46, -0.52, 0], [0.46, -0.52, 0.15]], groove: [0], torque: -0.22 },
  L8: { W: 10, B: 9.6, H: 6.6, R: 10.8, neck: 0.84, neckB: 0.9, roots: [{ u: -1.6, w: 0, ru: 1.8, rw: 3, len: 10.8, du: 1.8 }, { u: 1.7, w: 0, ru: 1.7, rw: 2.7, len: 10.2, du: 1.6 }], furc: 4.2, cusps: [[-0.46, 0.48, 0.3], [0.46, 0.46, 0.5], [-0.42, -0.5, 0.1], [0.44, -0.5, 0.3]], groove: [0], torque: -0.24 },
  /** Lower canine of the first set. */
  l3: { W: 5.1, B: 4.9, H: 6.2, R: 9.4, front: true, cusp: true, neck: 0.74, neckB: 0.9, roots: [{ u: 0, w: 0, ru: 1.75, rw: 2.0, len: 9.4, du: 0.3 }], torque: 0 },
};
export interface ToothShape {
  kind: Kind;
  /** In its own measure: u to its far side (away from the midline), v to the biting edge, w to the lip or cheek. */
  solid: Sdf;
  /** Edge of the enamel: above it (v greater). */
  cej: (u: number, w: number) => number;
  canal: Sdf;
  /** The grooves between the cusps. */
  pit: Sdf | null;
}
/** One tooth in its own measure. `short` mm off its roots (resorbed). */
export function toothShape(code: string): ToothShape {
  const k = T[code];
  if (!k) throw new Error(`no tooth ${code}`);
  const { W, B, H, front } = k, a0 = W / 2, b0 = B / 2;
  const deep = front || k.roots.length < 2 ? 0 : (k.furc ?? 4);
  const crownA = front
    ? k.cusp ? line([[0, k.neck], [0.14, k.neck + 0.09], [0.38, 0.96], [0.58, 1], [0.8, 0.86], [1, 0.58]]) : line([[0, k.neck], [0.15, k.neck + 0.09], [0.45, 0.955], [0.75, 1], [0.9, 0.985], [1, 0.95]])
    : line([[0, k.neck], [0.18, k.neck + 0.1], [0.45, 0.965], [0.66, 1], [0.85, 0.97], [1, 0.90]]);
  const outB = front ? line([[0, k.neckB], [0.14, 0.99], [0.3, 0.98], [0.55, 0.80], [0.8, 0.50], [1, 0.20]]) : line([[0, k.neckB], [0.2, 0.99], [0.4, 0.985], [0.65, 0.90], [0.85, 0.76], [1, 0.62]]);
  const inB = front ? line([[0, k.neckB], [0.13, 0.98], [0.26, 0.90], [0.45, 0.50], [0.7, 0.18], [0.9, 0.06], [1, 0.02]]) : line([[0, k.neckB], [0.25, 0.96], [0.5, 1], [0.72, 0.94], [0.88, 0.8], [1, 0.64]]);
  const round = front ? line([[0, 2.1], [0.3, 2.5], [0.7, 3.2], [1, 3.8]]) : line([[0, 2.3], [0.3, 2.7], [1, 3.3]]);
  // the biting surface: an edge, a point, or cusps with grooves between
  const top = front
    ? (u: number, _w: number): number => { const q = u / a0; return k.cusp ? H - (q < 0 ? 1.7 : 2.3) * smin(Math.abs(q), 1.2, 0.2) - 0.12 / (1 + 30 * q * q) : H - 0.9 * Math.max(0, q - 0.35) ** 2 * 2.2 - 0.25 * Math.max(0, -q - 0.6) ** 2 * 6 - 0.10 * (1 - Math.cos(q * 7.2)) * 0.5; }
    : (u: number, w: number): number => { let m = -9; for (const [cu, cw, drop] of k.cusps!) { const du = (u - cu * a0) / (a0 * 0.62), dw = (w - cw * b0) / (b0 * 0.62), r = Math.sqrt(du * du + dw * dw + 0.03); m = m < -8 ? H - drop - 2.1 * r + 0.34 : smax(m, H - drop - 2.1 * r + 0.34, 0.16); } return smax(m, H - 3.3, 0.7); };
  const crown = (u: number, v: number, w: number): number => {
    const t = clamp(v / H, 0, 1), a = a0 * crownA(t);
    let o = b0 * outB(t);
    const i = b0 * inB(t);
    if (k.groove && t > 0.25) for (const g of k.groove) { const q = (u - g * a0) / 0.55; if (w > 0 && q * q < 9) o -= 0.42 * Math.exp(-q * q) * smooth(0.25, 0.8, t); }
    if (front && w > 0) o -= 0.10 * smooth(0.25, 0.8, t) * (1 - Math.cos((u / a0) * 6.6)) * 0.5; // two faint hollows down the face
    if (k.cusp && w > 0) o += 0.35 * Math.exp(-((u / (a0 * 0.35)) ** 2)) * smooth(0.1, 0.5, t) - 0.1;
    return oval(u, w - (o - i) / 2, a, (o + i) / 2, round(t));
  };
  const roots = k.roots.map((r) => {
    const f = line([[0, 0.12], [0.02, 0.34], [0.07, 0.55], [0.2, 0.74], [0.5, 0.90], [0.8, 0.98], [1, 1]]);
    const start = -deep * 0.35;
    return (u: number, v: number, w: number): number => {
      const L = r.len + start, q = clamp((v + r.len) / L, 0, 1.25), g = 1 - q, cu = r.u + (r.du ?? 0) * g * g + (r.bow ?? 0) * 4 * g * (1 - g) * 0.5, cw = r.w + (r.dw ?? 0) * g * (1.4 - 0.4 * g), m = f(q);
      const d = oval(u - cu, w - cw, r.ru * m, r.rw * m * (r.canals ? 1 - 0.07 * Math.exp(-(((w - cw) / 0.9) ** 2)) : 1), 2);
      return Math.max(d * 0.94, -v - r.len, deep ? v - 1 : v - 0.6);
    };
  });
  const neckA = a0 * k.neck, neckB = b0 * k.neckB;
  const trunk = deep ? (u: number, v: number, w: number): number => { const g = clamp(-v / deep, 0, 1); return Math.max(smax(oval(u, w, neckA * (1 - 0.08 * g), neckB * (1 - 0.12 * g), 2.4), -v - deep, 2.4), v - 0.6); } : null;
  const one = k.roots.length === 1 ? { a: k.roots[0].ru / neckA, b: k.roots[0].rw / neckB } : null;
  const solid: Sdf = (u, v, w) => {
    if (v > H + 5 || v < -k.R - 5) return Math.max(v - H, -v - k.R, Math.sqrt(u * u + w * w) - Math.max(a0, b0) * 1.3);
    const far = Math.sqrt(u * u + w * w) - Math.max(a0, b0) - 1.4;
    if (far > 6) return far;
    let d = 1e3;
    if (v > -6) d = smax(crown(u, v, w), (v - top(u, w)) * (front ? 0.9 : 0.72), front ? 0.75 : 0.9);
    if (v < 0) d = Math.max(d, -v * 1.2 - 0.0);
    let q = 1e3;
    if (v < 6) {
      for (const r of roots) q = Math.min(q, 1e3) === 1e3 ? r(u, v, w) : smin(q, r(u, v, w), 0.5);
      if (trunk) q = smin(q, trunk(u, v, w), 2.2);
      if (one) { const g = clamp(-v / 2.6, 0, 1); q = Math.min(q, Math.max(oval(u, w, neckA * (1 + (one.a - 1) * g), neckB * (1 + (one.b - 1) * g), 2), -v - 2.6, v - 0.4)); }
    }
    return v < 0.6 ? smin(d, q, 0.35) : Math.min(d, q);
  };
  const cej = (u: number, w: number): number => { const e = (u / a0) ** 2, m = front ? 2.6 : 1.1; return Math.min(1, e / (k.neck * k.neck)) * m * 0.8 - 0.1 + (w > 0 ? 0 : 0.2); };
  const canal: Sdf = (u, v, w) => {
    let d = 1e3;
    for (const r of k.roots) {
      const start = -deep * 0.35, L = r.len + start, q = clamp((v + r.len) / L, 0, 1.6), g = 1 - Math.min(1, q), cu = r.u + (r.du ?? 0) * g * g + (r.bow ?? 0) * 2 * g * (1 - g), cw = r.w + (r.dw ?? 0) * g * (1.4 - 0.4 * g), rr = 0.3 + 0.42 * Math.min(1, q) ** 1.4;
      for (const c of r.canals ?? [0]) d = Math.min(d, Math.max(Math.sqrt((u - cu) ** 2 + (w - cw - c * (0.55 + 0.45 * Math.min(1, q))) ** 2) - rr, v - (front ? H * 0.5 : 0.5)));
    }
    if (!front) d = Math.min(d, Math.max(oval(u, w, a0 * 0.42, b0 * 0.42, 2.6), v - H * 0.42, -v - 0.4));
    return d;
  };
  const pit: Sdf | null = front ? null : (u, v, w) => { let a = -9, b = -9; for (const [cu, cw, drop] of k.cusps!) { const du = (u - cu * a0) / (a0 * 0.62), dw = (w - cw * b0) / (b0 * 0.62), q = H - drop - 2.1 * Math.sqrt(du * du + dw * dw + 0.03) + 0.34; if (q > a) (b = a), (a = q); else if (q > b) b = q; } return Math.max((a - b) * 0.55 - 0.10 - 0.10 * noise3(u * 1.7, w * 1.7, 1), top(u, w) - 0.8 - v, Math.hypot(u / a0, w / b0) * 3.2 - 2.3); };
  return { kind: k, solid, cej, canal, pit };
}

/* ---------------- the arch ---------------- */
/** Half the arch from the midline back: a flattened ellipse through the middle of the teeth. */
const track = (A: number, B: number, e: number): V3[] => {
  const o: V3[] = [];
  let s = 0, px = 0, pz = B;
  for (let i = 0; i <= 600; i++) {
    const t = (i / 600) * Math.PI * 0.5, x = A * Math.sin(t) ** (2 / e), z = B * Math.cos(t) ** (2 / e);
    s += Math.hypot(x - px, z - pz);
    o.push([s, x, z]);
    (px = x), (pz = z);
  }
  for (let i = 1; i <= 40; i++) o.push([s + i, A - 0.02 * i, -i]);
  return o;
};
const ARCH = { upper: track(26.5, 48, 2.35), lower: track(23.5, 44, 2.35) };
const onTrack = (a: V3[], s0: number): { x: number; z: number; tx: number; tz: number } => {
  const s = Math.abs(s0), k = s0 < 0 ? -1 : 1;
  let i = 1;
  while (i < a.length - 1 && a[i][0] < s) i++;
  const p = a[i - 1], q = a[i], f = clamp((s - p[0]) / (q[0] - p[0] || 1), 0, 1), r = a[Math.max(0, i - 6)], w = a[Math.min(a.length - 1, i + 5)], l = Math.hypot(w[1] - r[1], w[2] - r[2]) || 1;
  return { x: k * (p[1] + (q[1] - p[1]) * f), z: p[2] + (q[2] - p[2]) * f, tx: s < 0.3 ? 1 : (w[1] - r[1]) / l, tz: s < 0.3 ? 0 : (k * (w[2] - r[2])) / l };
};

export interface Placed {
  id: number;
  shape: ToothShape;
  /** Middle of its neck, along the arch and as it stands. */
  s: number;
  half: number;
  at: V3;
  /** Level of its neck. */
  neck: number;
  solid: Sdf;
  enamel: Sdf;
  canal: Sdf;
  /** Its own measure → the field, and back (u is away from the midline). */
  out: (u: number, v: number, w: number) => V3;
  into: (x: number, y: number, z: number) => V3;
  lo: V3;
  hi: V3;
  /** No nearer than this to a place (cheap). */
  least: (x: number, z: number) => number;
}
export interface Jaw {
  up: boolean;
  /** +1 when the crowns point up. */
  cr: 1 | -1;
  teeth: Placed[];
  tooth: (id: number) => Placed;
  /** Along the arch, across it. */
  arch: (x: number, z: number) => [number, number];
  /** A place given along the arch, along the teeth and across. */
  at: (s: number, v: number, w: number) => V3;
  roots: Sdf;
  bone: Sdf;
  /** The bone as it would be with no sockets and nothing lost. */
  whole: Sdf;
  /** Gum with the lip or cheek beyond the fold. */
  gum: Sdf;
  /** Height (v) of the gum's edge and of the bone's. */
  edge: (s: number) => number;
  crest: (s: number) => number;
  /** Border between the firm gum and the loose lining. */
  border: (s: number) => number;
  fold: number;
  /** The place on the outer face of a shape at (s, v). */
  face: (f: Sdf, s: number, v: number, from?: number) => V3;
}
export interface JawSpec {
  arch: "upper" | "lower";
  /** The tooth that faces the operator, or a place between two (11.5: between 11 and 12). */
  at: number;
  teeth: number[];
  /** Teeth lost (a toothless ridge there). */
  gone?: number[];
  /** Tooth in place of the usual one (the first set). */
  as?: Record<number, string>;
  /** Changes to a tooth's stand: moved (u, v, w), turned about its length (degrees). */
  stand?: Record<number, { u?: number; v?: number; w?: number; turn?: number; tip?: number }>;
  /** Crowns broken or cut off at this height above the neck. */
  stump?: Record<number, number>;
  /** How far beyond the necks the fold lies. */
  fold?: number;
  /** Thickness of the gum. */
  gum?: number;
  /** Lip or cheek beyond the fold: how steeply it is drawn back; 0 for none. */
  lip?: number;
  /** Something else taken from the bone (a sinus, a defect) and added to it. */
  hollow?: Sdf;
  /** Bone swollen over something that grows in it. */
  bulge?: Sdf;
  /** Extra height of the crest at a place along the arch (negative: lost). */
  loss?: (s: number) => number;
  /** Edge of the grid on which the teeth are measured for the bone and gum round them (mm). */
  fine?: number;
  /** Loss of gum height. */
  shrink?: (s: number) => number;
}
const quad = (id: number): number => Math.floor(id / 10);
/** Patient's left is +. */
const sideOf = (id: number): 1 | -1 => ([2, 3, 6, 7].includes(quad(id)) ? 1 : -1);
const place8 = (id: number): number => id % 10;

export function jaw(o: JawSpec): Jaw {
  const up = o.arch === "upper", cr: 1 | -1 = up ? -1 : 1, tr = ARCH[o.arch], F = up ? "U" : "L";
  // where each tooth stands along the arch
  const run = (side: 1 | -1): Map<number, { s: number; half: number }> => { const m = new Map<number, { s: number; half: number }>(); let s = 0; for (let k = 1; k <= 8; k++) { const h = T[F + k].W / 2; m.set(k, { s: side * (s + h), half: h }); s += 2 * h * 0.985; } return m; };
  const R = { 1: run(1), [-1]: run(-1) } as Record<number, Map<number, { s: number; half: number }>>;
  const sOf = (id: number): number => { const a = Math.floor(id), f = id - a, p = R[sideOf(a)].get(place8(a))!.s; if (!f) return p; const q = R[sideOf(a)].get(place8(a) + 1)?.s ?? p; return p + (q - p) * f; };
  const s0 = sOf(o.at), O = onTrack(tr, s0);
  // field ↔ arch plane: x along the tangent there, z out of the mouth
  const nx = -O.tz, nz = O.tx;
  const plane = (s: number, w: number): [number, number] => { const p = onTrack(tr, s), X = p.x - p.tz * w - O.x, Z = p.z + p.tx * w - O.z; return [X * O.tx + Z * O.tz, X * nx + Z * nz]; };
  // table of (s, w) over the field
  const G = 0.75, X0 = -48, Z0 = -40, NX = 129, NZ = 94, sg = new Float32Array(NX * NZ), wg = new Float32Array(NX * NZ);
  const P: number[][] = [];
  for (let s = -86; s <= 86; s += 0.1) { const [x, z] = plane(s, 0), p = onTrack(tr, s); P.push([s, x, z, p.tx * O.tx + p.tz * O.tz, p.tx * nx + p.tz * nz]); }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const x = X0 + i * G, z = Z0 + j * G;
    let b = Infinity, k = 0;
    for (let q = 0; q < P.length; q += 16) { const d = (P[q][1] - x) ** 2 + (P[q][2] - z) ** 2; if (d < b) (b = d), (k = q); }
    const k0 = k;
    for (let q = Math.max(0, k0 - 18); q < Math.min(P.length, k0 + 19); q++) { const d = (P[q][1] - x) ** 2 + (P[q][2] - z) ** 2; if (d < b) (b = d), (k = q); }
    const [s, px, pz, tx, tz] = P[k];
    sg[i + NX * j] = s;
    wg[i + NX * j] = (x - px) * -tz + (z - pz) * tx;
  }
  const A: [number, number] = [0, 0];
  const arch = (x: number, z: number): [number, number] => {
    const gx = clamp((x - X0) / G, 0, NX - 1.001), gz = clamp((z - Z0) / G, 0, NZ - 1.001), i = gx | 0, j = gz | 0, u = gx - i, v = gz - j, p = i + NX * j, q = p + NX;
    A[0] = (sg[p] * (1 - u) + sg[p + 1] * u) * (1 - v) + (sg[q] * (1 - u) + sg[q + 1] * u) * v;
    A[1] = (wg[p] * (1 - u) + wg[p + 1] * u) * (1 - v) + (wg[q] * (1 - u) + wg[q + 1] * u) * v;
    return A;
  };
  const at = (s: number, v: number, w: number): V3 => { const [x, z] = plane(s, w); return [x, cr * v, z]; };
  const level: Record<number, number> = up ? { 1: -0.2, 2: 0.7, 3: -0.3, 4: 1.4, 5: 1.8, 6: 2.4, 7: 2.7, 8: 3 } : { 1: 0, 2: -0.2, 3: -0.9, 4: 0.9, 5: 1.5, 6: 1.9, 7: 2.3, 8: 2.6 };
  const make = (id: number): Placed => {
    const k = place8(id), sd = sideOf(id), q = R[sd].get(k)!, st = o.stand?.[id] ?? {}, code = o.as?.[id] ?? F + k, shape = toothShape(code), K = shape.kind, neck = level[k] + (st.v ?? 0) + (o.as?.[id] ? 0.6 : 0), s = q.s + sd * (st.u ?? 0);
    const c = onTrack(tr, s), [cx, cz] = plane(s, st.w ?? 0);
    let tx = c.tx * O.tx + c.tz * O.tz, tz = c.tx * nx + c.tz * nz; // along the arch, in the field
    const a = ((st.turn ?? 0) * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
    [tx, tz] = [tx * ca - tz * sa, tx * sa + tz * ca];
    const off = o.stump?.[id], nX = -tz, nZ = tx, tilt = K.torque, tip = ((st.tip ?? 0) * Math.PI) / 180 + (k === 3 && up ? 0.09 : 0.04);
    const into = (x: number, y: number, z: number): V3 => { const dx = x - cx, dz = z - cz, v = cr * y - neck, u = (dx * tx + dz * tz) * sd, w = dx * nX + dz * nZ; return [u + v * tip, v - u * tip - w * tilt * 0.0, w - v * tilt * 0.55]; };
    const out = (u: number, v: number, w: number): V3 => { const v2 = v + u * tip, u2 = (u - v2 * tip) * sd, w2 = w + v2 * tilt * 0.55; return [cx + u2 * tx + w2 * nX, cr * (v2 + neck), cz + u2 * tz + w2 * nZ]; };
    const solid: Sdf = (x, y, z) => { const dx = x - cx, dz = z - cz, d = Math.sqrt(dx * dx + dz * dz); if (d > 15) return d - 7; const q2 = into(x, y, z), f = shape.solid(q2[0], q2[1], q2[2]); return off === undefined ? f : smax(f, q2[1] - off - 0.35 * Math.sin(q2[0] * 1.3 + 0.6) - 0.22 * q2[2] - 0.3 * fbm3(q2[0], q2[2], 2, 2), 0.3); };
    const enamel: Sdf = (x, y, z) => { const q2 = into(x, y, z), t = clamp(q2[1] / K.H, 0, 1), thick = 0.25 + (K.front ? 1.1 : 1.7) * smooth(0, 0.7, t); return Math.max(shape.cej(q2[0], q2[2]) - q2[1], -shape.solid(q2[0], q2[1], q2[2]) - thick); };
    const canal: Sdf = (x, y, z) => { const q2 = into(x, y, z); return shape.canal(q2[0], q2[1], q2[2]); };
    const lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9];
    for (const u of [-1, 1]) for (const v of [-K.R - 0.8, K.H + 0.6]) for (const w of [-1, 1]) { const p = out(u * (K.W / 2 + 0.8), v, w * (K.B / 2 + (K.furc ? 1.6 : 0.8))); for (let i = 0; i < 3; i++) (lo[i] = Math.min(lo[i], p[i])), (hi[i] = Math.max(hi[i], p[i])); }
    const rad = Math.hypot(K.W, K.B) / 2 + (K.furc ? 1.8 : 1) + 0.4, least = (x: number, z: number): number => Math.sqrt((x - cx) ** 2 + (z - cz) ** 2) - rad - K.R * Math.max(Math.abs(tilt) * 0.55, tip) * (K.furc ? 0.3 : 1);
    return { least, id, shape, s, half: q.half, at: out(0, 0, 0), neck, solid, enamel, canal, out, into, lo, hi };
  };
  const teeth = o.teeth.map(make).sort((a, b) => a.s - b.s), byId = new Map(teeth.map((t) => [t.id, t]));
  const tooth = (id: number): Placed => { const t = byId.get(id); if (!t) throw new Error(`no tooth ${id} in this jaw`); return t; };
  // heights along the arch: every tooth of the arch counts, shown or not
  const all: { s: number; half: number; neck: number; k: number; gone: boolean; B: number }[] = [];
  for (const sd of [-1, 1] as const) for (let k = 1; k <= 8; k++) { const q = R[sd].get(k)!, qd = up ? (sd > 0 ? 2 : 1) : sd > 0 ? 3 : 4, id = qd * 10 + k; all.push({ s: q.s, half: q.half, neck: level[k], k, gone: !!o.gone?.includes(id), B: T[F + k].B }); }
  all.sort((a, b) => a.s - b.s);
  const near = (s: number): number => { let j = 0; for (let i = 1; i < all.length; i++) if (Math.abs(all[i].s - s) / all[i].half < Math.abs(all[j].s - s) / all[j].half) j = i; return j; };
  const table = (f: (s: number) => number): ((s: number) => number) => { const N = 700, t = new Float32Array(N + 1); for (let i = 0; i <= N; i++) t[i] = f(-70 + (140 * i) / N); return (s) => { const q = clamp((s + 70) / 140, 0, 1) * N, i = Math.min(N - 1, q | 0); return t[i] + (t[i + 1] - t[i]) * (q - i); }; };
  const scallop = (rise: (k: number) => number, base: number, pow: number, bald: number) => (s: number): number => {
    const j = near(s), t = all[j], q = clamp((s - t.s) / t.half, -1, 1), nb = all[clamp(j + (q < 0 ? -1 : 1), 0, all.length - 1)], e = Math.abs(q), tip = (t.neck + nb.neck) / 2 + (t.gone || nb.gone ? bald + 0.6 : base + (rise(t.k) + rise(nb.k)) / 2);
    const mid = t.neck + (t.gone ? bald : base);
    return mid + (tip - mid) * e ** pow;
  };
  const loss = o.loss ?? (() => 0), shrink = o.shrink ?? (() => 0);
  const edge0 = table(scallop((k) => (k <= 3 ? 3.0 : k <= 5 ? 2.2 : 1.7), 1.8, 2.6, -0.2)), crest0 = table(scallop((k) => (k <= 3 ? 1.9 : 0.8), -1.8, 1.8, -2.2));
  const edge = (s: number): number => edge0(s) - shrink(s), crest = (s: number): number => crest0(s) + loss(s);
  const border = table((s) => { const t = all[near(s)]; return t.neck - (t.k <= 2 ? 4.4 : t.k === 3 ? 3.4 : t.k <= 5 ? 2.8 : 3.4) + 0.55 * Math.sin(s * 0.9) + 0.3 * Math.sin(s * 2.1 + 1); });
  const thickB = table((s) => { let a = 0, w = 0; for (const t of all) { const q = Math.exp(-(((s - t.s) / 5) ** 2)); (a += t.B * q), (w += q); } return a / w / 2; });
  // what the bone and the gum both ask for at a place, worked out once
  const Q = { x: NaN, y: 0, z: 0, s: 0, w: 0, v: 0, c: 0, r: 0, near: 0, wide: 0, ridge: 0, bone: 0, full: 0 };
  // distances to the teeth, singly and run together, kept on a grid and filled as they are asked for
  const g = o.fine ?? 0.5, gl: V3 = [-46, -40, -26], gn = [Math.ceil(92 / g), Math.ceil(80 / g), Math.ceil(56 / g)], grid = new Map<number, Float32Array>();
  const node = (i: number, j: number, k: number, out: Float64Array): void => {
    const bi = i >> 3, bj = j >> 3, bk = k >> 3, key = bi + 512 * (bj + 512 * bk), at3 = 3 * ((i & 7) + 8 * ((j & 7) + 8 * (k & 7)));
    let b = grid.get(key);
    if (!b) grid.set(key, (b = new Float32Array(1536).fill(NaN)));
    if (b[at3] !== b[at3]) {
      const x = gl[0] + i * g, y = gl[1] + j * g, z = gl[2] + k * g;
      let r = 60, near = 60, wide = 60;
      for (const t of teeth) { if (t.least(x, z) > Math.min(r, 8) + 3.2) continue; const d = t.solid(x, y, z); r = Math.min(r, d); near = smin(near, d, 1.5); wide = smin(wide, d, 3.2); }
      (b[at3] = r), (b[at3 + 1] = near), (b[at3 + 2] = wide);
    }
    (out[0] = b[at3]), (out[1] = b[at3 + 1]), (out[2] = b[at3 + 2]);
  };
  const c8 = new Float64Array(3), D = new Float64Array(3);
  const toTeeth = (x: number, y: number, z: number): void => {
    const gx = clamp((x - gl[0]) / g, 0, gn[0] - 1.001), gy = clamp((y - gl[1]) / g, 0, gn[1] - 1.001), gz = clamp((z - gl[2]) / g, 0, gn[2] - 1.001), i = gx | 0, j = gy | 0, k = gz | 0, u = gx - i, v = gy - j, w = gz - k;
    D[0] = D[1] = D[2] = 0;
    for (let q = 0; q < 8; q++) { const a = q & 1, b = (q >> 1) & 1, c = q >> 2, m = (a ? u : 1 - u) * (b ? v : 1 - v) * (c ? w : 1 - w); if (m < 1e-6) continue; node(i + a, j + b, k + c, c8); (D[0] += c8[0] * m), (D[1] += c8[1] * m), (D[2] += c8[2] * m); }
  };
  const probe = (x: number, y: number, z: number): typeof Q => {
    if (Q.x === x && Q.y === y && Q.z === z) return Q;
    const [s, w] = arch(x, z);
    toTeeth(x, y, z);
    const r = D[0], near = D[1];
    (Q.x = x), (Q.y = y), (Q.z = z), (Q.s = s), (Q.w = w), (Q.v = cr * y), (Q.c = crest(s)), (Q.r = r), (Q.near = near), (Q.wide = D[2]);
    Q.ridge = ridge(s, w, Q.v, Q.c);
    let d = smin(Q.ridge, smax(near - 0.7, Q.v - Q.c + 0.2, 0.9), 1.6);
    if (d < 0.7 && d > -0.7) { const f = noise3(x / 0.95, y / 1.25, z / 0.95), q = noise3(x / 0.8 + 9, y / 0.8, z / 0.8); d += 0.055 * f + 0.05 * noise3(x / 2.6, y / 3.4 + 4, z / 2.6) + (q > 0.52 ? (q - 0.52) * 1.5 : 0); } // grain and the pinholes of small vessels
    if (o.bulge) d = smin(d, o.bulge(x, y, z), 3);
    Q.full = d;
    d = Math.max(d, 0.2 - r, up ? -Q.v - 30 : -Q.v - 31);
    Q.bone = o.hollow ? Math.max(d, -o.hollow(x, y, z)) : d;
    return Q;
  };
  const roots: Sdf = (x, y, z) => probe(x, y, z).r;
  const sM = R[sideOf(Math.floor(o.at))].get(6)!.s;
  const ridge = (s: number, w: number, v: number, c: number): number => {
    const h = c - v, b = thickB(s), oB = b - 1.5 + 0.06 * h + (up ? 5.5 * smooth(12, 24, h) * Math.exp(-(((s - sM) / 8) ** 2)) : 3.2 * smooth(6, 20, h) * smooth(16, 34, Math.abs(s))) + 0.35 * fbm3(s / 6, v / 7, 3, 2), iB = b - 0.2 + (up ? 0.5 * h : 0.06 * h);
    return smax(smax(w - oB, -w - iB, 1.5), v - c + 0.35 * ((w / b) ** 2), 1.6);
  };
  const bone: Sdf = (x, y, z) => probe(x, y, z).bone, whole: Sdf = (x, y, z) => probe(x, y, z).full;
  const gT = o.gum ?? 1.55, fold = o.fold ?? 15, lean = o.lip ?? 0.62;
  const lipAt = (s: number, w: number, v: number): number => (v + fold + 1.4 * Math.sin(s * 0.16 + 0.5) + lean * (w - thickB(s) - 1.6) + 0.5 * fbm3(s / 5, w / 5, 1, 2)) / Math.sqrt(1 + lean * lean);
  const gum: Sdf = (x, y, z) => {
    const { s, w, v, c, r, wide, ridge: rd, full: b } = probe(x, y, z), e = edge(s), under = e - v;
    if (under < -4) return -under * 0.8;
    const t = clamp(0.5 + 0.48 * under, 0.5, gT), L = lipAt(s, w, v), rag = 0.05 * fbm3(x / 1.6, y / 1.6, z / 1.6, 2);
    // round the necks it is thin; over the bone it is a sheet of its own thickness
    let d = smin(Math.min(b, Math.max(r, v - c)) - gT, wide - t, 1.2);
    d = smin(d, smax(rd - gT, v - c + 0.2, 1.6), 2.2);
    d = smax(d, -under, 0.55);
    if (lean && L < 6) d = smin(d, Math.max(L, -w - 2, -v - 34), 3.2);
    return Math.max(d + rag, 0.05 - r, 0.02 - b);
  };
  const face = (f: Sdf, s: number, v: number, from = 16): V3 => { for (let w = from; w > -12; w -= 0.12) { const p = at(s, v, w); if (f(p[0], p[1], p[2]) < 0) return p; } return at(s, v, 0); };
  return { up, cr, teeth, tooth, arch, at, roots, bone, whole, gum, edge, crest, border, fold, face };
}

/* ---------------- volumes ---------------- */
type Fill = "pulp" | "gutta";
/** Layers of teeth: canal, enamel in three tones, root, dentine. */
export function toothLayers(ts: Placed[], fill: (id: number) => Fill = () => "pulp", more: Layer[] = [], tones = true): Layer[] {
  const nearest = (x: number, y: number, z: number): Placed => { let b = ts[0], d = 1e9; if (ts.length > 1) for (const t of ts) { const q = (t.at[0] - x) ** 2 + (t.at[2] - z) ** 2; if (q < d) (d = q), (b = t); } void y; return b; };
  const all = (k: "canal" | "enamel", want?: Fill): Sdf => (x, y, z) => { const t = nearest(x, y, z); return want && fill(t.id) !== want ? 9 : t[k](x, y, z); };
  const en = all("enamel"), kinds = new Set(ts.map((t) => fill(t.id)));
  const tone = (from: number): Sdf => (x, y, z) => { const t = nearest(x, y, z), q = t.into(x, y, z), k = t.shape.kind, e = (q[0] / k.W) ** 2 * 4, v = q[1] / k.H - (from > 0 ? -0.05 * e + 0.05 * Math.cos(q[0] * 3.1) * e : 0.30 * e) + 0.05 * fbm3(x * 0.9, y * 0.9, z, 2); return Math.max(en(x, y, z), from > 0 ? (from - v) * 2.4 : (v + from) * 2.4); };
  const pits: Sdf = (x, y, z) => { const t = nearest(x, y, z), f = t.shape.pit; if (!f) return 9; const q = t.into(x, y, z); return f(q[0], q[1], q[2]); };
  return [...more, ...(!tones && more.length < 3 && ts.some((t) => t.shape.pit) ? [{ kind: "crownPit", in: pits } as Layer] : []), ...[...kinds].map((k): Layer => ({ kind: k, in: all("canal", k) })), ...(tones ? [{ kind: "crownEdge", in: tone(0.84) }, { kind: "crownNeck", in: tone(-0.18) }] : []), { kind: "crown", in: en }, { kind: "root", in: (x, y, z) => { const t = nearest(x, y, z); return -t.solid(x, y, z) - 0.32; } }, { kind: "dentin" }];
}
export const boxOf = (ts: Placed[]): { lo: V3; hi: V3 } => { const lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9]; for (const t of ts) for (let i = 0; i < 3; i++) (lo[i] = Math.min(lo[i], t.lo[i])), (hi[i] = Math.max(hi[i], t.hi[i])); return { lo, hi }; };
/** Several teeth as one volume. */
export function teethVol(id: string, ts: Placed[], h: number, o: Partial<VolSpec> & { fill?: (id: number) => Fill; more?: Layer[]; tones?: boolean } = {}): VolSpec {
  const { fill, more, tones, ...rest } = o, { lo, hi } = boxOf(ts);
  return { id, name: ts.length > 1 ? n("the neighbouring teeth", "邻牙") : n(`tooth ${ts[0].id}`, `${ts[0].id}牙`), solid: (x, y, z) => { let d = 9; for (const t of ts) if (t.least(x, z) < d) d = Math.min(d, t.solid(x, y, z)); return d; }, lo, hi, h, moves: 0, layers: toothLayers(ts, fill, more, tones), ...rest };
}
export function gumLayers(J: Jaw): Layer[] {
  const firm: Sdf = (x, y, z) => { const [s] = J.arch(x, z); return (J.border(s) - J.cr * y + 0.7 * fbm3(x / 1.4, y / 1.4, z / 1.4, 2)) * 0.45; };
  return [{ kind: "attached", to: 0.42, in: firm }, { kind: "vestibule", to: 0.42 }, { kind: "gumBed", in: (x, y, z) => Math.min(J.bone(x, y, z), J.roots(x, y, z)) - 0.55 }, { kind: "gumInside" }];
}
export const boneLayers = (more: Layer[] = [], cortex = 1.1): Layer[] => [...more, { kind: "jawbone", to: cortex }, { kind: "jawSpongy" }];

/* ---------------- wounds in the gum ---------------- */
export interface Flap {
  /** The incision: up one side, round the necks, down the other. */
  slit: SlitSpec;
  margin: MarginSpec;
  hinge: { at: V3; along: V3; up: V3; length: number };
  /** Way out of the gum there. */
  out: V3;
}
/**
 * A full-thickness flap: `from` to `to` along the arch (s), as deep as `base` (v, negative). Cut `slit`, free `margin` with the elevator, then turn it back:
 * `{ do: "flap", margin, turn: 2.2, first: (t) => hang(t, F) }`. `sides`: how far each upright cut leans out at the base; null where there is none (a triangular flap).
 */
export function flap(J: Jaw, o: { id?: string; from: number; to: number; base: number; sides?: [number | null, number | null]; in?: string; name?: [string, string]; depth?: number; /** cut this far below the gum's edge (0: in the sulcus) */ low?: number; /** a flap with one upright cut: how fast its base falls away from the other end (1: a straight slope) */ sag?: number }): Flap {
  const id = o.id ?? "flap", [a0, b0] = o.sides ?? [2.5, 2.5], a = o.from, b = o.to, low = o.low ?? 0, eA = J.edge(a) - 0.4 - low, eB = J.edge(b) - 0.4 - low, base = o.base, k = J.cr, sag = o.sag ?? 1;
  const sideA = (v: number): number => a - (a0 ?? 0) * clamp((eA - v) / (eA - base), 0, 1.2), sideB = (v: number): number => b + (b0 ?? 0) * clamp((eB - v) / (eB - base), 0, 1.2);
  const floor = (s: number): number => (a0 === null ? eA - 1 + (base - eA + 1) * clamp((s - a) / (b - a), 0, 1) ** sag : b0 === null ? eB - 1 + (base - eB + 1) * clamp((b - s) / (b - a), 0, 1) ** sag : base);
  const p: V3[] = [], add = (s: number, v: number): void => void p.push(J.face(J.gum, s, v));
  if (a0 !== null) for (let i = 0; i < 6; i++) { const v = base + ((eA - base) * i) / 6; add(sideA(v), v); }
  const m = Math.max(4, Math.round((b - a) / 1.1));
  for (let i = 0; i <= m; i++) { const s = a + ((b - a) * i) / m; add(s, J.edge(s) - 0.45 - low); }
  if (b0 !== null) for (let i = 5; i >= 0; i--) { const v = base + ((eB - base) * i) / 6; add(sideB(v), v); }
  const mid = (a + b) / 2, fm = floor(mid), c = J.face(J.bone, mid, fm + 0.8), q = J.at(mid, 0, 6), r = J.at(mid, 0, 0), up = norm([q[0] - r[0], 0, q[2] - r[2]]);
  const rise = sag < 1 ? 0.3 : 1, e0 = J.at(a, a0 === null ? base + (eA - 1 - base) * rise : base, 5), e1 = J.at(b, b0 === null ? base + (eB - 1 - base) * rise : base, 5), run = norm([e1[0] - e0[0], e1[1] - e0[1], e1[2] - e0[2]]);
  const side = run[0] * up[2] - run[2] * up[0]; // the free edge must lie on the + side of cross(up, along)
  void side;
  const cr3 = (x: V3, y: V3): V3 => [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
  let along = run;
  if (cr3(up, along)[1] * k < 0) along = [-run[0], -run[1], -run[2]];
  const inside = (s: number, v: number): number => Math.max(sideA(v) - s, s - sideB(v), floor(s) - v, low ? v - J.edge(s) + low : -9);
  const region: Sdf = (x, y, z) => { const [s, w] = J.arch(x, z); return Math.max(inside(s, k * y), 0.2 - w); };
  const under: Sdf = (x, y, z) => Math.min(J.bone(x, y, z), J.roots(x, y, z)), pts: V3[] = [], lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9];
  for (let s = a - 6; s <= b + 6; s += 1.0) for (let v = base; v < 6; v += 1.0) { if (inside(s, v) > -0.5 || v > J.edge(s) - 0.8 - low) continue; const f = J.face(under, s, v, 12), g = J.at(s, v, 1), h = J.at(s, v, 0), n3: V3 = [g[0] - h[0], 0, g[2] - h[2]]; pts.push([f[0] + n3[0] * 0.22, f[1], f[2] + n3[2] * 0.22]); }
  for (const f of [...pts, ...p]) for (let i = 0; i < 3; i++) (lo[i] = Math.min(lo[i], f[i] - 4)), (hi[i] = Math.max(hi[i], f[i] + 4));
  const name = n(...(o.name ?? ["the gum flap", "黏骨膜瓣"]));
  return {
    slit: { id: `${id}-cut`, name: n("the incision round the necks and down the sides", "龈沟内切口及纵行松弛切口"), path: p, out: up, depth: o.depth ?? 2.6, max: 1.4, in: [o.in ?? "gum"], thread: "silk" },
    margin: { id, in: o.in ?? "gum", region, lo, hi, along: pts, width: 0.5, name },
    hinge: { at: c, along, up, length: 3.6 }, out: up,
  };
}
/** Hang a freed flap on its base (call it as the turning starts). `back`: it lies turned back already. */
export const hang = (t: Theatre, F: Flap, back?: number): void => { const q = t.pieceOf(F.margin.id); q.hinge = F.hinge; if (back !== undefined) q.turn = q.turnGoal = back; };
/** A line of interdental stitches from papilla to papilla. */
export function papillae(J: Jaw, id: string, at: number[], o: { in?: string; thread?: SlitSpec["thread"]; low?: number } = {}): SlitSpec {
  const p = at.map((s) => J.face(J.gum, s, J.edge(s) - (o.low ?? 4.4))), d = (i: number, j: number): V3 => [p[i][0] + (p[i][0] - p[j][0]) / 2, p[i][1] + (p[i][1] - p[j][1]) / 2, p[i][2] + (p[i][2] - p[j][2]) / 2], m = p.length - 1;
  const g = J.at(at[0], 0, 1), h = J.at(at[0], 0, 0);
  return { id, name: n("the papillae", "龈乳头"), path: m ? [d(0, 1), ...p, d(m, m - 1)] : [[p[0][0] - 3, p[0][1], p[0][2]], p[0], [p[0][0] + 3, p[0][1], p[0][2]]], out: norm([g[0] - h[0], 0, g[2] - h[2]]), depth: 1.5, max: 0.4, in: [o.in ?? "closed"], thread: o.thread ?? "silk" };
}
/** One edge of a flap, for its own stitches (0 the first upright cut, 1 the last). */
export function upright(J: Jaw, F: Flap, which: 0 | 1, o: { in?: string; thread?: SlitSpec["thread"] } = {}): SlitSpec {
  const P = F.slit.path, p = which ? P.slice(-6) : P.slice(0, 6);
  void J;
  return { id: `${F.margin.id}-${which ? "b" : "a"}`, name: n("the upright cut", "纵行切口"), path: p, out: F.out, depth: 1.5, max: 0.4, in: [o.in ?? "closed"], thread: o.thread ?? "silk" };
}

/* ---------------- things put in ---------------- */
Object.assign(MATS, {
  bladeM: { c: [0.27, 0.275, 0.285], metal: 1, rough: 0.34, coat: 0.1, brush: 0.8 },
  toothCrown: { c: [0.60, 0.535, 0.415], metal: 0, rough: 0.16, coat: 0.9 }, toothRoot: { c: [0.55, 0.42, 0.255], metal: 0, rough: 0.4, coat: 0.7 }, resin: { c: [0.30, 0.42, 0.50], metal: 0, rough: 0.2, coat: 0.9 },
  resinClear: { c: [0.46, 0.56, 0.62], metal: 0, rough: 0.12, coat: 1, alpha: 0.42 }, collagenM: { c: [0.62, 0.585, 0.51], metal: 0, rough: 0.8, coat: 0.15 }, fibrin: { c: [0.60, 0.47, 0.24], metal: 0, rough: 0.2, coat: 1, alpha: 0.86 },
  bloodM: { c: [0.13, 0.006, 0.006], metal: 0, rough: 0.25, coat: 0.9 }, boneM: { c: [0.58, 0.455, 0.32], metal: 0, rough: 0.5, coat: 0.5 }, towelM: { c: [0.03, 0.15, 0.17], metal: 0, rough: 0.9, coat: 0 }, plasmaM: { c: [0.62, 0.45, 0.14], metal: 0, rough: 0.15, coat: 1, alpha: 0.6 }, spongeM: { c: [0.66, 0.63, 0.55], metal: 0, rough: 0.9, coat: 0 },
});
export const M = (s: Shape, m: string, o: Partial<Part> = {}): Part => ({ s, m: m as Mat, ...o });
/** A shape given as a distance, as a surface to draw (for parts put in by hand). */
export function meshOf(f: Sdf, lo: V3, hi: V3, h: number, keep?: (x: number, y: number, z: number) => boolean): Shape {
  const v = new Volume({ id: "mesh", solid: f, lo, hi, h, layers: [{ kind: "bone" }] }), out: Shape[] = [];
  for (let b = 0; b < v.blocks[0] * v.blocks[1] * v.blocks[2]; b++) {
    const m = v.mesh(b);
    if (!m) continue;
    let idx = m.index;
    if (keep) { const q: number[] = [], P = m.position; for (let i = 0; i < idx.length; i += 3) { const c = [0, 1, 2].map((k) => (P[idx[i] * 3 + k] + P[idx[i + 1] * 3 + k] + P[idx[i + 2] * 3 + k]) / 3); if (keep(c[0], c[1], c[2])) q.push(idx[i], idx[i + 1], idx[i + 2]); } idx = new Uint32Array(q); }
    if (idx.length) out.push({ pos: m.position, nor: m.normal, idx });
  }
  return join(...out);
}
const store = new Map<string, () => Part[]>(), made = new Map<string, Part[]>();
/** Keep a drawing under a name, for the prop model "mouth:shape" (`args.of`). It is made when first shown. */
export const keepShape = (name: string, make: () => Part[]): string => { store.set(name, make); return name; };
addProp("mouth:shape", (_s, a) => { const k = a.of as string; if (!made.has(k)) made.set(k, store.get(k)!()); return { parts: made.get(k)!, sink: (a.sink as number) ?? 0 }; });
/** One tooth as a thing that can be carried, in its own place about [0, 0, 0] (its neck). `cut`: root end taken off (v). */
export function toothProp(name: string, code: string, h = 0.24, o: { f?: (u: number, v: number, w: number) => V3; cut?: number; side?: 1 | -1; add?: (S: ToothShape) => Part[] } = {}): string {
  return keepShape(name, () => {
    const S = toothShape(code), k = S.kind, sd = o.side ?? 1, f: Sdf = (x, y, z) => { const d = S.solid(x * sd, y, z); return o.cut === undefined ? d : Math.max(d, o.cut - y); }, lo: V3 = [-k.W * 0.75, -k.R - 1, -k.B * 0.85], hi: V3 = [k.W * 0.75, k.H + 1, k.B * 0.85];
    const en = (x: number, y: number, z: number): boolean => y > S.cej(x * sd, z);
    return [M(meshOf(f, lo, hi, h, en), "toothCrown"), M(meshOf(f, lo, hi, h, (x, y, z) => !en(x, y, z)), "toothRoot"), ...(o.add?.(S) ?? [])];
  });
}
/** A broad blade that holds the lip, cheek or flap: its tip at the origin, +y up along it, +z towards the operator. */
addProp("lip-blade", (S, a) => { const L = (a.length as number) ?? S * 2.4, w = S * 0.5, t = 0.55; const f = (k: number) => (u: number, v: number): V3 => { const x = (v * 2 - 1), y = u * L, half = w * (0.86 + 0.14 * Math.sin(Math.min(1, u * 3) * Math.PI * 0.5)) * Math.sqrt(Math.max(0.02, 1 - Math.max(0, 1 - u * 6) ** 2 * 0.7)); return [x * half, y * (1 - 0.0 * u), S * 0.10 + 0.030 * (y - L * 0.18) ** 2 * (y > L * 0.18 ? 1 : 0.6) / (S * 0.12) * 0.30 - 0.05 * S * (1 - x * x) + k * t]; }; return { parts: [M(join(sheet(f(1), 40, 18), sheet(f(0), 40, 18), sheet((u, v) => { const p = f(v)(u, 0); return p; }, 40, 2), sheet((u, v) => f(v)(u, 1), 40, 2), sheet((u, v) => f(v)(0, u), 18, 2)), "bladeM")] }; });
/** Clear cheek retractor: one side, a trough round the corner of the mouth. */
addProp("cheek-guard", (S, a) => { const k = (a.side as number) ?? 1, arc = (r: number): V3[] => Array.from({ length: 17 }, (_, i): V3 => { const t = -1.1 + (i / 16) * 2.2; return [k * (Math.cos(t) * r - S * 0.55), Math.sin(t) * r * 1.05, 0]; }); return { parts: [M(join(bar(arc(S * 0.62).map((p): V3 => [p[0], p[1], 3.4]), S * 0.022, { seg: 10, rings: 60 }), sheet((u, v) => { const t = -1.1 + u * 2.2, r = S * (0.62 - 0.045 * Math.sin(v * Math.PI)); return [k * (Math.cos(t) * r - S * 0.55), Math.sin(t) * r * 1.05, 3.4 - 7 * v]; }, 50, 8)), "clear"), M(bar([[k * S * 0.07, 0, 3.4], [k * S * 0.25, -1, 5], [k * S * 0.7, -4, 7]], S * 0.05, { seg: 14 }), "clear")] }; });
/** Post left in a root: along +y. */
addProp("post", (S, a) => { const L = (a.length as number) ?? 3; return { parts: [M(put(lathe([[S, -6], [S, L * 0.7], [S * 0.8, L], [0, L * 1.02]], 24), [0, 0, 0], [-Math.PI / 2, 0, 0]), "satin")] }; });
/** The arm's handpiece: works along −z, body going away up and to the right; marker balls behind. */
addProp("robot-handpiece", (S, a) => {
  const o: Part[] = [M(join(lathe([[S * 0.28, S * 0.55], [S * 0.5, S * 0.62], [S * 0.55, S * 0.9], [S * 0.55, S * 1.7], [S * 0.42, S * 1.95], [0, S * 2]], 34, 0.7)), "steel"), M(bar([[0, 0, S * 1.3], [S * 0.7, S * 0.12, S * 1.36], [S * 2.2, S * 0.5, S * 1.9], [S * 5, S * 1.3, S * 3]], (u) => S * (0.34 + 0.22 * u), { seg: 24, rings: 50 }), "satin"), M(join(put(ringOf(S * 0.50, S * 0.05, 30), [S * 2.6, S * 0.61, S * 2.05], [0, 1.2, 0.25]), put(ringOf(S * 0.52, S * 0.05, 30), [S * 3.1, S * 0.75, S * 2.25], [0, 1.2, 0.25])), "blue")];
  if (a.marker !== false) o.push(M(join(...[[2.2, 2.0, 3.0], [3.6, 2.6, 3.4], [3.0, 3.6, 3.0], [4.6, 1.9, 4.2]].map(([x, y, z]) => put(ball(S * 0.24, 18), [x * S, y * S, z * S]))), "poly"), M(join(...[[2.2, 2.0, 3.0], [3.6, 2.6, 3.4], [3.0, 3.6, 3.0], [4.6, 1.9, 4.2]].map(([x, y, z]) => bar([[3 * S, 1.0 * S, 2.3 * S], [x * S, y * S, z * S]], S * 0.07, { seg: 8 }))), "black"));
  return { parts: o };
});
/** A hollow bur: outer radius S, cutting towards −z. */
addProp("trephine-bur", (S, a) => { const L = (a.length as number) ?? 10; return { parts: [M(join(lathe([[S * 0.86, -L], [S, -L], [S, 0], [S * 0.6, 0.6], [S * 0.6, 4], [0, 4]], 40), lathe([[S * 0.86, -L], [S * 0.86, -1], [0, -1]], 30), ...Array.from({ length: 12 }, (_, i) => put(block(S * 0.16, S * 0.30, 0.7, 0.05), [Math.cos(i * 0.5236) * S * 0.93, Math.sin(i * 0.5236) * S * 0.93, -L - 0.2], [0, 0, i * 0.5236 + 0.4]))), "steel"), M(join(...[0.25, 0.5, 0.75].map((k) => put(ringOf(S * 1.005, 0.07, 40), [0, 0, -L * k]))), "black")], sink: 0 }; });
/** Bur and head of the arm together, going in as it cuts. */
addProp("robot-cut", (S, a) => { const L = (a.length as number) ?? 10, H = (a.head as number) ?? 3.2, up = (q: Shape, z: number): Shape => put(q, [0, 0, z]), bur = prop(a.burr ? "robot-burr" : "trephine-bur", S, { length: L }).parts; return { parts: [...bur, ...prop("robot-handpiece", H, { marker: a.marker ?? true }).parts.map((q) => ({ ...q, s: up(q.s, 3 - H * 0.55) }))], sink: (a.travel as number) ?? L }; });
addProp("robot-burr", (S, a) => { const L = (a.length as number) ?? 10; return { parts: [M(join(lathe([[0, -L - S], [S * 0.7, -L - S * 0.7], [S, -L], [S * 0.72, -L + S * 0.7], [S * 0.4, -L + S * 1.2], [S * 0.4, 3], [0, 3]], 26, 0.8), ...Array.from({ length: 8 }, (_, i) => bar([[0, 0, -L - S * 0.98], [Math.cos(i * 0.785) * S, Math.sin(i * 0.785) * S, -L], [Math.cos(i * 0.785 + 0.5) * S * 0.5, Math.sin(i * 0.785 + 0.5) * S * 0.5, -L + S]], S * 0.09, { seg: 5 }))), "steel")] }; });
/** A small mirror on its stem, looking at +z. */
addProp("micro-mirror", (S) => ({ parts: [M(put(lathe([[0, 0], [S, 0], [S * 1.06, S * 0.08], [S * 1.06, S * 0.2], [0, S * 0.24]], 40), [0, 0, 0]), "steel"), M(rod(S * 0.93, S * 0.2, S * 0.26, 40), "cobalt"), M(bar([[S * 1.0, 0, S * 0.1], [S * 1.8, -S * 0.2, S * 0.6], [S * 4, -S * 1.2, S * 2.6]], S * 0.14), "satin")] }));

/* ---------------- how the field is seen ---------------- */
/** Seen from in front, `up` degrees from above (negative: from below); `size` is the width of the picture (mm). */
export const seen = (size: number, target: V3, up = 0, o: { view?: "open" | "micro"; side?: number } = {}): Pick<FieldSpec, "view" | "size" | "camera" | "drape"> => { const D = size * 3.4, a = (up * Math.PI) / 180, b = ((o.side ?? 0) * Math.PI) / 180; return { view: o.view ?? "open", size, camera: { at: [target[0] + D * Math.sin(b) * Math.cos(a), target[1] + D * Math.sin(a), target[2] + D * Math.cos(a) * Math.cos(b)], target, up: [0, 1, 0], fov: 11.7 }, drape: { shape: "none", w: 1, h: 1, z: 0 } }; };
/** What lies behind the teeth: the tongue in shadow, and the far cheek. */
export function behind(J: Jaw, w = 34): VolSpec {
  const y = J.up ? -22 : 19, r = J.up ? 13 : 12;
  return { id: "tongue", name: n("the tongue", "舌"), solid: (x, yy, z) => { const [s, a] = J.arch(clamp(x, -44, 44), clamp(z, -38, 28)), v = J.cr * yy; void s; const d = Math.max(a + 8.5 + 0.02 * (yy - y) ** 2, z + 7) * 0.8; return smax(d, Math.sqrt(((yy - y) / r) ** 2 + ((z + 24) / 20) ** 2) * r - r - (J.up ? 0 : 3), 5) + 0.4 * fbm3(x / 7, yy / 7, z / 7, 2) + 0 * v; }, lo: [-w, J.up ? -40 : 4, -34], hi: [w, J.up ? -9 : 36, -4], h: 1.1, moves: 0.3, still: true, layers: [{ kind: "tongue" }] };
}
/** Gum, bone and the teeth not worked on, ready for a field `w` wide seen between y0 and y1. */
export function mouthVols(J: Jaw, o: { w: number; y: [number, number]; z?: [number, number]; h?: number; own?: number[]; fill?: (id: number) => Fill; crowned?: number[]; boneMore?: Layer[]; gumH?: number; boneH?: number; teethH?: number; tones?: boolean; /** how much of the other teeth's roots is kept (mm) */ deep?: number }): VolSpec[] {
  const w = o.w / 2 + 4, [y0, y1] = o.y, [z0, z1] = o.z ?? [-7, 15], h = o.h ?? 0.32, own = new Set(o.own ?? []), rest = J.teeth.filter((t) => !own.has(t.id) && t.lo[0] < w + 1 && t.hi[0] > -w - 1);
  const v: VolSpec[] = [];
  // each tooth in a box of its own; the ends of roots that stay in bone are never seen
  for (const t of rest) { const q = teethVol(`T${t.id}`, [t], o.teethH ?? 0.27, { fill: o.fill, tones: o.tones ?? false, critical: true }), end = J.cr * (t.neck - (o.deep ?? 8)); if (J.up) q.hi = [q.hi[0], Math.min(q.hi[1], end), q.hi[2]]; else q.lo = [q.lo[0], Math.max(q.lo[1], end), q.lo[2]]; v.push(q); }
  v.push({ id: "bone", name: n("the jaw bone", "颌骨"), solid: J.bone, lo: [-w, y0, z0], hi: [w, y1, Math.min(z1, 10)], h: o.boneH ?? h, moves: 0, layers: boneLayers(o.boneMore) });
  v.push({ id: "gum", name: n("the gum", "牙龈"), solid: J.gum, lo: [-w - 1, y0, z0], hi: [w + 1, y1, z1 + (o.z ? 2 : 0)], h: o.gumH ?? h + 0.02, moves: 0.35, layers: gumLayers(J) });
  return v;
}

/** A film of periosteum left on the bone inside a region, to be scraped off (loose). */
export const film = (J: Jaw, within: Sdf, lo: V3, hi: V3, h = 0.25): VolSpec => ({ id: "film", name: n("the periosteum", "骨膜"), solid: (x, y, z) => { const b = Math.min(J.bone(x, y, z), J.roots(x, y, z)); return Math.max(b - 0.62 - 0.12 * fbm3(x / 1.5, y / 1.5, z / 1.5, 2), 0.02 - b, within(x, y, z)); }, lo, hi, h, moves: 0, loose: true, layers: [{ kind: "gumBed" }] });

/* ---------------- blood for growth factors (CGF) ---------------- */
/** The crook of the arm, a band above it, a vein to draw from, and the tube it fills. Goals: `drill` at "vein0" to "vein1" (vol "skin", tool "cannula"), then `inflate` prop "tube". */
export function arm(): FieldSpec {
  const b = bed({ w: 150, h: 112, fat: 5, deep: 26, dome: [26, 3], len: 10, vox: 1.15, name: ["the skin at the elbow", "肘窝皮肤"] }), z = (x: number, y: number): number => b.top(x, y);
  const off = (x: number, y: number): number => { let d = 99; for (let i = 0; i < 4; i++) { const p = pts[i], r = pts[i + 1], t = clamp((y - p[1]) / (r[1] - p[1]), 0, 1), k = t * t * (3 - 2 * t); d = Math.min(d, Math.abs(x - p[0] - (r[0] - p[0]) * k)); } return d; };
  const pts: V3[] = [[-10, 56, z(-10, 56) - 2.6], [-6, 30, z(-6, 30) - 2.2], [0, 6, z(0, 6) - 2.0], [4, -18, z(4, -18) - 2.2], [2, -54, z(2, -54) - 2.6]];
  return {
    ...seen(96, [4, -2, 0], -12), limb: true,
    volumes: [{ ...b.volume, solid: (x, y, q) => b.volume.solid(x, y, q) - 1.0 * Math.exp(-((off(x, y) / 2.4) ** 2)), layers: [{ kind: "veinSkin", in: (x, y, q) => Math.max(off(x, y) - 1.9, z(x, y) - q - 1.9) * 0.4 }, ...b.volume.layers] }],
    tubes: [{ id: "vein", name: n("the vein", "肘正中静脉"), kind: "vein", pts, r: 1.7 }],
    props: [
      { id: "band", model: "arm-band", at: [0, 27, 0], up: [0, 1, 0], size: 150, shown: true },
      { id: "needle", model: "wire", at: pts[2], dir: norm([0.12, -0.86, 0.5]), size: 0.5, args: { length: 2, out: 20 } },
      { id: "tube", name: n("the tube of blood", "采血管"), model: "blood-tube", at: [42, -14, 14], dir: [0, 0, 1], up: [0.12, 0.99, 0], size: 7, args: { length: 52 } },
    ],
    spots: { vein0: [pts[2][0] - 0.6, pts[2][1] - 6, z(pts[2][0], pts[2][1] - 6)], vein1: pts[2], swab: [pts[2][0], pts[2][1], z(0, 6)] },
    lo: [-75, -56, -40], hi: [75, 56, 20], skin: "light",
  };
}
addProp("arm-band", (S) => ({ parts: [M(sheet((u, v) => { const x = (u - 0.5) * S, y = (v - 0.5) * 11; return [x, y, 26 * -((2 * x / S) ** 2) - 3 * ((27 + y) / 56) ** 2 + 2.6 + 0.5 * Math.cos((v - 0.5) * 5)]; }, 50, 8), "blue")] }));
addProp("blood-tube", (S, a, phase) => { const L = (a.length as number) ?? 50, k = clamp(phase, 0, 1), turn = (q: Shape): Shape => put(q, [0, 0, 0], [-Math.PI / 2, 0, 0]); return { parts: [...(k > 0.02 ? [M(turn(lathe([[0, -L / 2 + 1], [S * 0.62, -L / 2 + 2], [S * 0.84, -L / 2 + 5], [S * 0.84, -L / 2 + 5 + (L - 12) * k], [0, -L / 2 + 5 + (L - 12) * k]], 34)), "bloodM")] : []), M(turn(lathe([[0, -L / 2], [S * 0.7, -L / 2 + 1], [S, -L / 2 + 6], [S, L / 2]], 36, 1)), "clear"), M(turn(lathe([[S * 1.12, L / 2 - 4], [S * 1.16, L / 2 + 6], [0, L / 2 + 7]], 30)), "red"), M(turn(lathe([[S * 0.9, -4], [S * 1.01, -4], [S * 1.01, 9], [S * 0.9, 9]], 30)), "white")], live: 0.03 }; });
/** The side table after the centrifuge: the gel is cut from the red cells and pressed flat. Goals: `sep` "red", `take` "red", `place` "press" (hits), then `flat(t)`. */
export function bench(): FieldSpec {
  const x0 = -10, col: Sdf = (x, y, z) => { const r = 6.6 + 0.35 * Math.sin(x * 0.35) + 0.4 * fbm3(x / 5, y / 5, z / 5, 2), k = clamp(x, -21, 19); return Math.sqrt((x - k) ** 2 + y * y + ((z - 5.2) * 1.15) ** 2) - r; };
  const sheetOf: Sdf = (x, y, z) => { const a = Math.atan2(y, x), r = 1 + 0.05 * Math.sin(a * 3 + 1) + 0.03 * Math.sin(a * 7); return Math.max((Math.sqrt((x / 20) ** 2 + (y / 12) ** 2) - r) * 11, Math.abs(z - 1.1 - 0.12 * Math.sin(x * 0.5)) - 0.85) + 0.12 * fbm3(x / 2, y / 2, z / 2, 2); };
  return {
    ...seen(84, [0, 0, 0], -26),
    volumes: [
      { id: "towel", solid: (x, y, z) => (z - 0.5 * fbm3(x / 22, y / 22, 1, 2) - 0.8 * Math.exp(-(((y - 30 - x * 0.1) / 3) ** 2)) + 0.9) * 0.9, lo: [-68, -50, -5], hi: [68, 50, 3], h: 1.0, moves: 0, still: true, layers: [{ kind: "cloth" }] },
      { id: "gel", name: n("the clot from the centrifuge", "离心后的凝胶"), solid: col, lo: [-30, -9, -2.5], hi: [29, 9, 14], h: 0.5, moves: 0.4, layers: [{ kind: "redCells", in: (x, y, z) => x - x0 - 0.8 * fbm3(y / 3, z / 3, 1, 2) }, { kind: "gumInside", in: (x) => x - x0 - 1.6 }, { kind: "fibrinGel" }] },
      { id: "sheet", name: n("the CGF membrane", "CGF膜"), solid: sheetOf, lo: [-24, -15, -0.5], hi: [24, 15, 3.4], h: 0.36, moves: 0.3, hidden: true, layers: [{ kind: "fibrinGel" }] },
    ],
    margins: [{ id: "red", in: "gel", region: (x) => x - x0 - 1.2, lo: [-13, -9, -2.5], hi: [-5, 9, 14], width: 0.8, name: n("the red cells, off the end of the gel", "凝胶末端的红细胞层") }],
    props: [{ id: "dish", model: "press-base", at: [0, 0, 0.9], up: [0, 1, 0], size: 58, shown: true }, { id: "press", name: n("the press", "压膜器"), model: "press-lid", at: [4, 0, 2.4], up: [0, 1, 0], size: 50 }],
    lo: [-60, -42, -5], hi: [60, 42, 24], spots: { gel: [6, 0, 12], sheet: [0, 0, 2] },
  };
}
addProp("press-base", (S) => ({ parts: [M(plate([[-S * 0.62, -S * 0.36], [S * 0.62, -S * 0.36], [S * 0.62, S * 0.36], [-S * 0.62, S * 0.36]], 1.2, 0.5), "satin"), M(join(...[1, -1].map((k) => put(block(S * 1.24, 1.6, 3.4, 0.5), [0, k * S * 0.36, 1.5])), ...[1, -1].map((k) => put(block(1.6, S * 0.72, 3.4, 0.5), [k * S * 0.62, 0, 1.5]))), "satin")].map((q) => ({ ...q, s: put(q.s, [0, 0, -0.9]) })) }));
addProp("press-lid", (S) => ({ parts: [M(put(block(S * 1.05, S * 0.66, 3, 0.8), [0, 0, 1.5]), "satin"), M(join(put(ringOf(S * 0.13, 1.5, 30), [0, 0, 11], [Math.PI / 2, 0, 0]), rod(3, 2.5, 6)), "satin")], sink: 9 }));
/** The gel pressed into a membrane. */
export const flat = (t: Theatre): void => { t.toss("red"); t.field.show("gel", false); t.field.show("press", false); t.field.show("sheet"); };

/** Work done through the microscope, shown in the wide view when it comes back: tissue taken away, and something laid in. */
export function sameIn(t: Theatre, vol: string, gone: Sdf | null, lo: V3, hi: V3, fill?: { f: Sdf; layer: number }): void {
  const v = t.field.vols.get(vol)!.vol;
  if (gone) v.carve(gone, lo, hi);
  if (fill) v.add(fill.f, lo, hi, fill.layer);
  t.field.shapes++;
  t.field.blood.touch();
}
/** Remembers a costly shape at the places it is asked for again and again (material pressed in is measured every frame). */
export function kept(f: Sdf): Sdf { const m = new Map<number, number>(); return (x, y, z) => { const k = Math.round((x + 60) * 50) + 6500 * (Math.round((y + 60) * 50) + 6500 * Math.round((z + 60) * 50)); let d = m.get(k); if (d === undefined) m.set(k, (d = f(x, y, z))); return d; }; }
/** A sheet lying on a surface: `thick` mm, over what lies inside `edge` (negative inside). */
export const laid = (on: Sdf, edge: Sdf, thick = 0.6, lift = 0): Sdf => kept((x, y, z) => { const q = edge(x, y, z); if (q > 1) return q - 0.2; const d = on(x, y, z) - lift; return Math.max(d - thick - 0.06 * noise3(x / 0.9, y / 0.9, z / 0.9), -0.4 - d, q + 0.18 * noise3(x / 1.3, y / 1.3, 3)); });
/** Dye, washed off again. */
export const undye = (t: Theatre): void => { t.field.wheals.length = 0; };
/** The frame of a front-tooth field: lip blade and a clear guard at each corner of the mouth. */
export const guards = (y: number, o: { up?: boolean; x?: number; w?: number; at?: V3; blade?: number } = {}): NonNullable<FieldSpec["props"]> => { const k = o.up === false ? -1 : 1, x = o.x ?? 26; return [
  { id: "blade", model: "lip-blade", at: o.at ?? [0.5, y, 6.8], dir: [0, -0.35 * k, 0.94], up: [0, 0.94 * k, 0.35], size: o.blade ?? 24, shown: true },
  { id: "cheekL", model: "cheek-guard", at: [-x, 4 * k, 2], up: [0, 1, 0], size: 50, args: { side: -1 }, shown: true },
  { id: "cheekR", model: "cheek-guard", at: [x, 4 * k, 2], up: [0, 1, 0], size: 50, args: { side: 1 }, shown: true },
]; };

/** The gum laid back and closed: whole again but for a red line where each flap was cut. Hidden until `shut`. Stitches go in this ("closed"). */
export function closed(gum: VolSpec, F: Flap[], o: Partial<VolSpec> = {}): VolSpec {
  const c = F.map((f) => new Curve(f.slit.path, 6)), seam: Sdf = (x, y, z) => { let d = 9; for (const q of c) d = Math.min(d, q.nearest([x, y, z]).d); return d - 0.3; };
  const near = F.map((f) => { const lo: V3 = [9e9, 9e9, 9e9], hi: V3 = [-9e9, -9e9, -9e9]; for (const p of f.slit.path) for (let i = 0; i < 3; i++) (lo[i] = Math.min(lo[i], p[i] - 1.5)), (hi[i] = Math.max(hi[i], p[i] + 1.5)); return { lo, hi }; });
  const line: Sdf = (x, y, z) => (near.some((b) => x > b.lo[0] && x < b.hi[0] && y > b.lo[1] && y < b.hi[1] && z > b.lo[2] && z < b.hi[2]) ? seam(x, y, z) : 9);
  return { ...gum, id: "closed", hidden: true, layers: [{ kind: "clot", in: line }, ...gum.layers].slice(0, 8), ...o };
}
/** The flap has been laid back: from here on the gum is one piece, held by stitches. */
export const shut = (t: Theatre, ...F: Flap[]): void => { for (const f of F) { const p = t.field.margins.get(f.margin.id)?.piece; if (p) (p.out = true), (p.fade = 0); } t.field.show("gum", false); t.field.show("closed"); };

/** A hard resin splint over the crowns of some teeth, as a thing to be seated (`place`): returns the name of its shape. `more`: anything printed with it. */
export function splint(J: Jaw, name: string, ids: number[], o: { from?: number; more?: Sdf; lo?: V3; hi?: V3; parts?: () => Part[]; mat?: string; h?: number } = {}): string {
  const ts = ids.map(J.tooth), b = boxOf(ts), f0 = o.from ?? 2.6;
  const f: Sdf = (x, y, z) => { let d = 60, v = -9; for (const t of ts) { if (t.least(x, z) > 6) continue; const q = t.solid(x, y, z); if (q < d) (d = q), (v = J.cr * y - t.neck); } const body = smax(smax(d - 1.5, f0 - v, 0.8), v - 13, 0.8), all = o.more ? smin(body, o.more(x, y, z), 1.2) : body; return Math.max(all, 0.12 - J.roots(x, y, z)); };
  return keepShape(name, () => [M(meshOf(f, o.lo ?? [b.lo[0] - 2.5, b.lo[1] - 2.5, b.lo[2] - 2.5], o.hi ?? [b.hi[0] + 2.5, b.hi[1] + 2.5, b.hi[2] + 2.5], o.h ?? 0.4), o.mat ?? "resin"), ...(o.parts?.() ?? [])]);
}
/** Marker balls on a stem, as the camera sees them. */
export const markers = (at: V3, lean: V3, S = 2.6): Part[] => { const e: V3 = [at[0] + lean[0], at[1] + lean[1], at[2] + lean[2]], P: V3[] = [[0, 0, 0], [S * 3.2, S * 0.4, 0], [S * 1.2, S * 2.8, 0], [-S * 2, S * 1.8, 0]], q = P.map((p): V3 => [e[0] + p[0], e[1] + p[1], e[2] + p[2]]); return [M(join(bar([at, [at[0] + lean[0] * 0.4, at[1] + lean[1] * 0.2, at[2] + lean[2] * 0.6], e], 0.7, { seg: 12 }), ...q.slice(1).map((p) => bar([e, p], 0.5, { seg: 8 }))), "black"), M(join(...q.map((p) => put(ball(S * 0.5, 18), p))), "poly")]; };

/** The uneven top of packed granules. */
export const grains = (x: number, y: number, z: number): number => 0.42 * noise3(x / 0.55, y / 0.55, z / 0.55) + 0.25 * noise3(x / 1.9, y / 1.9, z / 1.9);

/** Turning a sheet about a hinge, undone: where a place of the turned sheet lay before. */
const unbend = (F: Flap, a: number): ((x: number, y: number, z: number) => V3) => {
  const { at: h, along: l, up: u, length: L } = F.hinge, o: V3 = [u[1] * l[2] - u[2] * l[1], u[2] * l[0] - u[0] * l[2], u[0] * l[1] - u[1] * l[0]], R = L / a, ca = Math.cos(a), sa = Math.sin(a);
  return (x, y, z) => {
    const rx = x - h[0], ry = y - h[1], rz = z - h[2], X = rx * o[0] + ry * o[1] + rz * o[2], Y = rx * u[0] + ry * u[1] + rz * u[2], Z = rx * l[0] + ry * l[1] + rz * l[2];
    let px = X, py = Y;
    const th = Math.atan2(X, R - Y), ex = X - R * sa, ey = Y - R * (1 - ca), bx = ex * ca + ey * sa;
    if (bx > 0) (px = L + bx), (py = -ex * sa + ey * ca);
    else if (th > 0) (px = (L * Math.min(th, a)) / a), (py = R - Math.hypot(X, R - Y));
    return [h[0] + o[0] * px + u[0] * py + l[0] * Z, h[1] + o[1] * px + u[1] * py + l[1] * Z, h[2] + o[2] * px + u[2] * py + l[2] * Z];
  };
};
/** The flap as it lies turned back, as tissue that can be cut from beneath: its periosteum is scored to let it stretch. Shown by `reversed`. */
export function reverse(J: Jaw, F: Flap, a: number, h = 0.34): VolSpec {
  const back = unbend(F, a), lo: V3 = [9e9, 9e9, 9e9], hi: V3 = [-9e9, -9e9, -9e9], { at: c, along: l, up: u, length: L } = F.hinge, o: V3 = [u[1] * l[2] - u[2] * l[1], u[2] * l[0] - u[0] * l[2], u[0] * l[1] - u[1] * l[0]], R = L / a;
  const fwd = (X: number, Y: number, Z: number): V3 => { const t = Math.min(1, Math.max(0, X / L)) * a, w = Math.max(0, X - L), px = R * Math.sin(t) + w * Math.cos(a) - Y * Math.sin(t), py = R * (1 - Math.cos(t)) + w * Math.sin(a) + Y * Math.cos(t); return [0, 1, 2].map((i) => c[i] + o[i] * px + u[i] * py + l[i] * Z) as V3; };
  for (const p of [...(F.margin.along ?? []), ...F.slit.path]) { const r: V3 = [p[0] - c[0], p[1] - c[1], p[2] - c[2]], X = r[0] * o[0] + r[1] * o[1] + r[2] * o[2], Y = r[0] * u[0] + r[1] * u[1] + r[2] * u[2], Z = r[0] * l[0] + r[1] * l[1] + r[2] * l[2]; for (const y of [Y - 0.4, Y + 2]) { const q = fwd(Math.max(0, X), y, Z); for (let i = 0; i < 3; i++) (lo[i] = Math.min(lo[i], q[i] - 1)), (hi[i] = Math.max(hi[i], q[i] + 1)); } }
  const gum: Sdf = (x, y, z) => Math.max(J.gum(x, y, z) + 0.02, F.margin.region(x, y, z), -((x - c[0]) * o[0] + (y - c[1]) * o[1] + (z - c[2]) * o[2]) - 0.3);
  return { id: "turned", name: n("the underside of the flap", "瓣的骨膜面"), solid: (x, y, z) => { const q = back(x, y, z); return gum(q[0], q[1], q[2]); }, lo, hi, h, moves: 0.3, hidden: true, layers: gumLayers(J).map((k) => (k.in ? { ...k, in: (x: number, y: number, z: number) => { const q = back(x, y, z); return k.in!(q[0], q[1], q[2]); } } : k)) };
}
/** The line on the underside of a turned flap where the periosteum is scored, `d` mm out from its base. */
export function scoring(J: Jaw, F: Flap, a: number, d = 3.4, share = 0.84): SlitSpec {
  const { at: c, along: l, up: u, length: L } = F.hinge, o: V3 = [u[1] * l[2] - u[2] * l[1], u[2] * l[0] - u[0] * l[2], u[0] * l[1] - u[1] * l[0]], R = L / a, t = Math.min(1, d / L) * a, w = Math.max(0, d - L), px = R * Math.sin(t) + w * Math.cos(a), py = R * (1 - Math.cos(t)) + w * Math.sin(a);
  let z0 = 9e9, z1 = -9e9;
  for (const p of F.margin.along ?? []) { const Z = (p[0] - c[0]) * l[0] + (p[1] - c[1]) * l[1] + (p[2] - c[2]) * l[2]; (z0 = Math.min(z0, Z)), (z1 = Math.max(z1, Z)); }
  const m = (z0 + z1) / 2, k = ((z1 - z0) / 2) * share; void J;
  const out = norm([0, 1, 2].map((i) => o[i] * Math.sin(t) - u[i] * Math.cos(t)) as V3);
  return { id: "score", name: n("the periosteum on the underside of the flap", "瓣基底部骨膜"), path: Array.from({ length: 7 }, (_, i) => [0, 1, 2].map((q) => c[q] + o[q] * px + u[q] * py + l[q] * (m + k * (i / 3 - 1))) as V3), out, depth: 0.9, max: 2.6, in: ["turned"], spring: 0.75, thread: "vicryl" };
}
/** Swap the freed flap for the one that can be cut from beneath, and back. */
export const reversed = (t: Theatre, F: Flap, on = true): void => { const p = t.pieceOf(F.margin.id); p.out = on; p.fade = on ? 0 : 1; if (!on) p.vol.touchAll(); t.field.show("turned", on); };

/** The back of the open mouth for a block of the lower jaw's nerve: the last molars, the ramus under its lining, the fold of the raphe, the tongue. `side` 1 the patient's left (seen on the right). */
export function ramus(side: 1 | -1): FieldSpec {
  const J = jaw({ arch: "lower", at: side > 0 ? 37 : 47, teeth: side > 0 ? [35, 36, 37, 38] : [45, 46, 47, 48], fold: 16, lip: 0.9 }), k = side, sx = (x: number): number => x * k;
  // seen from in front and above, from the tongue's side: the arch runs back into the picture
  const wall: Sdf = (x, y, z) => { const a = sx(x), hollow = 2.2 * Math.exp(-(((z + 3) / 5) ** 2) - ((y - 9) / 9) ** 2), front = 15.5 + 0.16 * Math.max(0, z + 1) ** 1.5 + 0.05 * (y - 6) + hollow, fold = Math.hypot(a - 15.8 - 0.06 * y, (z + 13 - 0.10 * y) * 1.2) - 3.4, throat = Math.max(-z - 21 + 0.12 * (y - 4), 6 - a) * -1; return smin(smin((front - a) * 0.92, fold, 5), Math.max(z + 24 - 0.1 * y, 2 - a), 6) + 0.45 * fbm3(x / 6, y / 6, z / 6, 2) + 0 * throat; };
  const g = J.gum, all: Sdf = (x, y, z) => { const lin = Math.max(J.whole(x, y, z) - 1.5, y - 1.5), soft = smin(lin, wall(x, y, z), 6); return Math.max(smin(g(x, y, z), soft, 2.5), 0.06 - J.roots(x, y, z)); };
  const E: V3 = [12.6 * k, 17.5, -4.6];
  return {
    ...seen(62, [7 * k, 7, -4], 24, { side: -58 * k }),
    volumes: [
      teethVol("teeth", J.teeth, 0.36, { tones: false }),
      { id: "wall", name: n("the lining over the ramus", "下颌升支内侧黏膜"), solid: all, lo: [k > 0 ? -24 : -44, -16, -40], hi: [k > 0 ? 44 : 24, 40, 20], h: 0.82, moves: 0.5, layers: [{ kind: "attached", to: 0.6, in: (x, y, z) => { const [s] = J.arch(x, z); return Math.max((J.border(s) - y) * 0.4, sx(x) - 12); } }, { kind: "vestibule", to: 0.7 }, { kind: "jawbone", in: (x, y, z) => Math.max(sx(x) < 16 ? 22 - sx(x) : 0, 0) + J.whole(x, y, z) * 0 - (sx(x) - 22) }, { kind: "gumInside" }] },
      { id: "tongue", solid: (x, y, z) => ellip([-4 * k, -2, -26], [34, 17, 14], x, y, z) + 0.6 * fbm3(x / 7, y / 7, z / 7, 2), lo: [-40, -20, -42], hi: [40, 18, -10], h: 1.2, moves: 0.4, still: true, layers: [{ kind: "tongue" }] },
    ],
    spots: { entry: E, bone: [E[0] + 9.2 * k, E[1] + 1.2, E[2] + 3], fold: [14 * k, 12, -10], notch: [11.6 * k, 9.5, -2] },
    props: [], lo: [-34, -18, -34], hi: [34, 34, 16],
  };
}
const ellip = (c: V3, r: V3, x: number, y: number, z: number): number => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2]; return (Math.sqrt(a * a + b * b + d * d) - 1) * Math.min(r[0], r[1], r[2]); };

/* ---------------- the palate, seen from the mouth ---------------- */
export interface Palate { J: Jaw; /** field → jaw */ to: (X: number, Y: number, Z: number) => V3; /** the lining over the bone, `thick` mm of it, and the bone */ gum: Sdf; bone: Sdf; surf: Sdf; /** a place on the lining: along the arch, and across (negative: towards the midline) */ at: (s: number, w: number, up?: number) => V3; teeth: (ids: number[], h?: number, o?: { fill?: (id: number) => Fill; more?: Layer[] }) => VolSpec[]; gumLayers: Layer[] }
/** The roof of the mouth: up is the front, towards the operator is down, the patient's right on the left. `mid` = the place (jaw x, z about the midline between the front teeth) that lies in the middle of the picture. */
export function palate(o: { teeth: number[]; mid: [number, number]; thick?: number; deep?: number; stand?: JawSpec["stand"]; hollow?: Sdf }): Palate {
  const J = jaw({ arch: "upper", at: 11, teeth: o.teeth, lip: 0, stand: o.stand }), cx = 4.3 + o.mid[0], cz = o.mid[1], T3 = o.thick ?? 3, D = o.deep ?? 16;
  const to = (X: number, Y: number, Z: number): V3 => [X + cx, -Z, Y + cz];
  const level = (s: number, w: number, x: number, z: number): number => {
    const q = -w - 4.2, e0 = J.edge(s), e = e0 + (2.6 - e0) * smooth(0.5, 6, q); // inside the arch
    if (w > 3.2) return e0 + (2.4 - e0) * smooth(3, 7, w) - 0.3 - (w - 3.2) * 2.2;
    const vault = q > 0 ? D * (1 - Math.exp(-((q / 8.5) ** 1.25))) : 0, front = smooth(-24, -9, z), mx = x - 4.3;
    const ruga = front * Math.exp(-(((Math.abs(mx) - 6.5) / 5) ** 2)) * 0.55 * Math.max(0, Math.sin(z * 1.25 + Math.abs(mx) * 0.32 + 0.7 * Math.sin(mx * 0.7))) * smooth(1, 4, q);
    const papilla = 1.1 * Math.exp(-((mx / 1.7) ** 2) - (((z + 7.2) / 2.8) ** 2)), raphe = 0.35 * Math.exp(-((mx / 0.8) ** 2)) * smooth(-10, -16, z);
    return e - 0.25 - vault + ruga + papilla + raphe - 0.22 * Math.max(0, 1 - q * q);
  };
  const surf: Sdf = (X, Y, Z) => { const [x, , z] = to(X, Y, Z), [s, w] = J.arch(x, z); return (Z - level(s, w, x, z)) * 0.72 + 0.05 * fbm3(X / 1.8, Y / 1.8, Z / 1.8, 2); };
  const roots: Sdf = (X, Y, Z) => { const q = to(X, Y, Z); return J.roots(q[0], q[1], q[2]); };
  const gum: Sdf = (X, Y, Z) => { const d = surf(X, Y, Z); return Math.max(d, -d - T3, 0.05 - roots(X, Y, Z)); };
  const bone: Sdf = (X, Y, Z) => { const d = Math.max(surf(X, Y, Z) + T3 + 0.05 + 0.05 * noise3(X / 0.95, Y / 0.95, Z / 0.95), 0.2 - roots(X, Y, Z)); return o.hollow ? Math.max(d, -o.hollow(X, Y, Z)) : d; };
  const at = (s: number, w: number, up = 0): V3 => { const p = J.at(s, 0, w), X = p[0] - cx, Y = p[2] - cz, [a, b] = J.arch(p[0], p[2]); return [X, Y, level(a, b, p[0], p[2]) + up]; };
  const teeth: Palate["teeth"] = (ids, h = 0.27, q = {}) => ids.map((id) => { const t = J.tooth(id), v = teethVol(`T${id}`, [t], h, { ...q, tones: false, critical: true }); const turn3 = (f: Sdf): Sdf => (X, Y, Z) => { const p = to(X, Y, Z); return f(p[0], p[1], p[2]); }; return { ...v, solid: turn3(v.solid), layers: v.layers.map((l) => (l.in ? { ...l, in: turn3(l.in) } : l)), lo: [t.lo[0] - cx, t.lo[2] - cz, Math.max(-t.hi[1], -7)] as V3, hi: [t.hi[0] - cx, t.hi[2] - cz, -t.lo[1]] as V3 }; });
  return { J, to, gum, bone, surf, at, teeth, gumLayers: [{ kind: "palatal", to: 0.5 }, { kind: "ctg", to: 2.0 }, { kind: "gumBed", in: (X, Y, Z) => -surf(X, Y, Z) - T3 + 0.5 > 0 ? -1 : 1 }, { kind: "gumInside" }, { kind: "gelatin" }] };
}

/** A steel dish on the tray where bone is crushed and mixed: prop "crusher" to strike, volumes "chip" and "crumbs", region "mix" (layer 1). */
export function meal(): FieldSpec {
  const chip: Sdf = (x, y, z) => Math.max(smax(smax(Math.abs(x + 1) - 7, Math.abs(y) - 4.2, 3), Math.abs(z - 2.2 - 0.02 * x * x) - 0.7, 0.6), -9) + 0.15 * fbm3(x / 1.5, y / 1.5, z / 1.5, 2);
  const heap = (R: number, H: number): Sdf => (x, y, z) => { const r = Math.hypot(x, y * 1.1); return Math.max((z - 1.2 - H * Math.exp(-((r / R) ** 2)) - 1.5 * grains(x * 0.75, y * 0.75, 2) * Math.min(1, H / 3)) * 0.7, r - R * 1.25 - 1.2 * noise3(x / 2, y / 2, 1), 1.0 - z); };
  return {
    ...seen(56, [0, 0, 0], -28),
    volumes: [
      { id: "towel", solid: (x, y, z) => (z - 0.4 * fbm3(x / 20, y / 20, 1, 2) + 1.4) * 0.9, lo: [-46, -34, -5], hi: [46, 34, 2], h: 0.8, moves: 0, still: true, layers: [{ kind: "cloth" }] },
      { id: "chip", name: n("the bone from the window", "骨窗骨片"), solid: chip, lo: [-9, -6, 0], hi: [8, 6, 5], h: 0.24, moves: 0, layers: [{ kind: "jawbone", to: 0.4 }, { kind: "jawSpongy" }] },
      { id: "crumbs", name: n("the crushed bone", "骨粉"), solid: heap(5, 1.6), lo: [-13, -13, 0.6], hi: [13, 13, 8], h: 0.3, moves: 0, hidden: true, layers: [{ kind: "jawSpongy" }, { kind: "boneGraft" }] },
    ],
    regions: { mix: { in: "crumbs", region: heap(8.6, 4.4), lo: [-12.6, -12.6, 0.8], hi: [12.6, 12.6, 7.4], name: n("the mixture", "混合植骨材料") } },
    props: [{ id: "dish", model: "bone-dish", at: [0, 0, 0], up: [0, 1, 0], size: 17, shown: true }, { id: "crusher", name: n("the bone crusher", "碎骨器"), model: "bone-crusher", at: [-1, 0, 3], up: [0, 1, 0], size: 6.4, shown: true }],
    spots: { heap: [0, 0, 5] }, lo: [-40, -30, -5], hi: [40, 30, 20],
  };
}
addProp("bone-dish", (S) => ({ parts: [M(lathe([[0, 0], [S * 0.9, 0], [S * 1.08, 1.4], [S * 1.2, 4.6], [S * 1.26, 4.8], [S * 1.22, 4.2], [S * 1.1, 0.8], [S * 0.92, -1], [0, -1]], 60, 0.8), "satin")] }));
addProp("bone-crusher", (S) => ({ parts: [M(lathe([[0, 0], [S, 0], [S * 1.05, 1], [S * 1.05, 5], [S * 0.6, 7], [S * 0.45, 9], [S * 0.45, 30], [S * 0.8, 31], [S * 0.8, 35], [0, 35.4]], 40, 0.7), "satin"), M(join(...[11, 14, 17, 20].map((z) => put(ringOf(S * 0.46, 0.35, 30), [0, 0, z]))), "black")], sink: 3 }));

/** What parts a tooth from its socket: the whole tooth, freed along the ring of its neck. */
export function luxate(t: Placed, id: string, vol: string, J: Jaw): MarginSpec {
  const k = t.shape.kind, ring: V3[] = [], e = J.edge(t.s) - t.neck;
  for (let i = 0; i < 26; i++) { const a = (i / 26) * 2 * Math.PI, cu = Math.cos(a), cw = Math.sin(a); for (const v of [e + 0.2, e - 0.8]) { let r = 1; while (r < 8 && t.shape.solid(cu * r, v, cw * r) < 0) r += 0.1; ring.push(t.out(cu * r, v, cw * r)); } }
  return { id, in: vol, region: () => -9, along: ring.filter((p) => p[2] - t.at[2] > -k.B * 0.12), width: 0.15, lo: t.lo, hi: t.hi, name: n(`tooth ${t.id}`, `${t.id}牙`) };
}
/** A tooth out of the mouth, held by its crown in wet gauze, its root bare: crown to the left. `face` which side looks up: 1 the lip side, −1 the tongue's. */
export interface InHand { S: ToothShape; /** field → the tooth's own measure */ own: (x: number, y: number, z: number) => V3; out: (u: number, v: number, w: number) => V3; spec: (o: { solid?: Sdf; layers: Layer[]; h?: number; more?: VolSpec[]; size?: number; up?: number; side?: number }) => FieldSpec }
export function inHand(code: string, face: 1 | -1, side: 1 | -1, o0: { /** the root is wrapped and the crown left bare */ crown?: boolean } = {}): InHand {
  const S = toothShape(code), k = S.kind, x0 = -k.R / 2 + 2, Z = 5.4;
  const own = (x: number, y: number, z: number): V3 => [y * side * face, x0 - x, (z - Z) * face], out = (u: number, v: number, w: number): V3 => [x0 - v, u * side * face, w * face + Z];
  return {
    S, own, out,
    spec: (o) => {
      const root: Sdf = (x, y, z) => { const q = own(x, y, z); return S.solid(q[0], q[1], q[2]); }, cx = x0 - k.H * 0.72, wrap: Sdf = (x, y, z) => { const r = Math.hypot((y - 0.4) / 1.25, (z - Z + 1.4)) - 5.0 - 0.10 * (cx - x) - 0.5 * Math.sin(Math.atan2(z - Z, y) * 5 + x * 0.7) * smooth(0, 5, cx - x) - 0.45 * fbm3(x / 2.4, y / 2.4, z / 2.4, 2); return smax(r - (o0.crown ? 1.7 : 0), (o0.crown ? x0 + 1.4 - x : x - cx) - 0.7 * Math.sin(Math.atan2(z - Z, y) * 3), 1.6); };
      return {
        ...seen(o.size ?? 32, [0.5, 0, Z - 1], o.up ?? -18, { side: o.side ?? 0 }),
        volumes: [
          { id: "wet", solid: (x, y, z) => (z - 0.7 * fbm3(x / 7, y / 7, 1, 2) - 1.0 * Math.exp(-(((y - 7 - x * 0.2) / 2.2) ** 2)) - 0.8 * Math.exp(-(((y + 8 - x * 0.12) / 2) ** 2)) + 0.4 + 0.05 * Math.sin(x * 5.4) * Math.sin(y * 5.4)) * 0.8, lo: [-24, -18, -3], hi: [26, 18, 4], h: 0.28, moves: 0, still: true, layers: [{ kind: "gauzeWet" }] },
          { id: "wrap", solid: (x, y, z) => Math.max(wrap(x, y, z), 0.05 - root(x, y, z)), lo: [o0.crown ? x0 - 1 : -26, -11, -2.6], hi: [o0.crown ? 26 : cx + 2, 11, 13.6], h: 0.32, moves: 0, still: true, layers: [{ kind: "gauzeWet" }] },
          { id: "tooth", name: n("the tooth, held by its crown", "夹持牙冠的离体牙"), solid: o.solid ?? root, lo: [x0 - k.H - 0.6, -k.B * 0.72, Z - k.B * 0.72], hi: [x0 + k.R + 0.8, k.B * 0.72, Z + k.B * 0.72], h: o.h ?? 0.16, moves: 0, layers: o.layers }, ...(o.more ?? []),
        ],
        lo: [-24, -16, -3], hi: [24, 16, 16],
      };
    },
  };
}
