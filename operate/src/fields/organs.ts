/**
 * The open belly in depth: the wound held apart by a frame retractor with its blades and packs, and the organs behind it.
 * Seen from the front with the head at the top, so the patient's right is at the left of the picture (−x). +y to the
 * head, +z out of the wound, skin at z ≈ 0, spine near z = −100, in mm. The middle (0, 0) is the neck of the pancreas
 * for the upper belly (`UPPER`), the womb and bladder for the pelvis, the aortic fork for the great vessels.
 */
import type { FieldSpec, Name, PropSpec, SlitSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rind, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue, type Kind } from "../core/tissue.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, clamp, cross, Curve, dist, dot, lerp3, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import { n } from "../cases/book.ts";
import { addProp } from "../view/props.ts";
import { ball, bar, block, join, lathe, plate, put, ringOf, rod, sheet } from "../view/shape.ts";
import type { Shape } from "../view/gl.ts";
import { MATS, type Mat, type Part } from "../view/instruments.ts";
import { apron, fan, gallbladder, nodeFat, pancreas, patches, strands, wave } from "./lap.ts";
import { colon } from "./parts.ts";

/* ---------------- tissues, set for the theatre lamps ---------------- */

addTissue("caul", "mesentery", { a: [0.395, 0.210, 0.060], b: [0.715, 0.534, 0.167], c: [0.44, 0.03, 0.028], under: [0.86, 0.42, 0.10], pattern: 1, size: 5.5, vessels: 1, sheet: 52, relief: [0.20, 0.10, 0.02], wet: 1, rough: 0.34 });
addTissue("lining", "peritoneum", { a: [0.475, 0.200, 0.125], b: [0.590, 0.315, 0.20], c: [0.40, 0.035, 0.04], vessels: 0.9, sheet: 62, relief: [0.07, 0.05, 0.02], rough: 0.42, wet: 1, thin: 0.5 });
addTissue("retrofat", "fat", { a: [0.357, 0.190, 0.054], b: [0.675, 0.504, 0.157], c: [0.42, 0.03, 0.03], size: 4.2, vessels: 0.8, sheet: 46, relief: [0.17, 0.09, 0.02], wet: 0.95 });
addTissue("gland", "pancreas", { a: [0.50, 0.235, 0.125], b: [0.635, 0.365, 0.205], c: [0.46, 0.04, 0.035], under: [0.8, 0.34, 0.16], size: 4.4, vessels: 0.55, sheet: 34, relief: [0.17, 0.09, 0.02], rough: 0.4, wet: 0.95 });
addTissue("gut", "serosa", { a: [0.50, 0.215, 0.165], b: [0.60, 0.315, 0.235], c: [0.48, 0.045, 0.045], vessels: 0.95, sheet: 44, relief: [0.05, 0.05, 0.02], rough: 0.36 });
addTissue("gastric", "stomach", { a: [0.52, 0.215, 0.165], b: [0.625, 0.325, 0.24], c: [0.48, 0.045, 0.045], vessels: 0.8, sheet: 84, relief: [0.05, 0.05, 0.02], rough: 0.36 });
addTissue("bile", "gallbladder", { a: [0.165, 0.190, 0.130], b: [0.29, 0.275, 0.175], c: [0.38, 0.03, 0.03], under: [0.40, 0.36, 0.12], vessels: 0.85, sheet: 40, relief: [0.04, 0.03, 0.01], rough: 0.32 });
addTissue("hepatic", "liver", { a: [0.128, 0.033, 0.021], b: [0.190, 0.054, 0.034], under: [0.42, 0.08, 0.04], thin: 0.14, size: 8, relief: [0.04, 0.03, 0.012], rough: 0.40, wet: 0.8 });
addTissue("hepaticCut", "liver", { a: [0.27, 0.060, 0.034], b: [0.44, 0.135, 0.075], under: [0.7, 0.14, 0.07], thin: 0.3, pattern: 1, size: 3, relief: [0.10, 0.10, 0.05], rough: 0.5, wet: 1 });
addTissue("pigment", "calcium", { a: [0.085, 0.040, 0.012], b: [0.27, 0.155, 0.045], c: [0.03, 0.015, 0.008], pattern: 0, size: 5, relief: [0.10, 0.10, 0.05], rough: 0.55, wet: 0.8, thin: 0.05, hard: "soft", kPa: 80, ooze: 0 });
addTissue("bileStained", "mucosa", { a: [0.44, 0.27, 0.10], b: [0.58, 0.39, 0.17], c: [0.46, 0.05, 0.04], under: [0.75, 0.42, 0.12], vessels: 0.7, sheet: 16, relief: [0.04, 0.04, 0.015], rough: 0.28, wet: 1 });
addTissue("paragang", "vascularTumour", { a: [0.315, 0.090, 0.062], b: [0.475, 0.205, 0.140], c: [0.25, 0.012, 0.03], under: [0.7, 0.16, 0.10], thin: 0.3, size: 8, vessels: 1, sheet: 34, relief: [0.14, 0.08, 0.03], rough: 0.38, wet: 1, kPa: 14, ooze: 6 });
addTissue("chalk", "calcium", { a: [0.46, 0.385, 0.28], b: [0.60, 0.53, 0.40], size: 2.4, relief: [0.14, 0.14, 0.07], rough: 0.6, wet: 0.5 });
addTissue("intima", "mucosa", { a: [0.50, 0.24, 0.165], b: [0.61, 0.345, 0.24], c: [0.45, 0.02, 0.02], vessels: 0, relief: [0.02, 0.03, 0.01], rough: 0.24, wet: 1, ooze: 0 });
addTissue("gravid", "uterus", { a: [0.47, 0.150, 0.120], b: [0.59, 0.255, 0.200], c: [0.30, 0.03, 0.055], under: [0.78, 0.17, 0.12], thin: 0.35, vessels: 1, sheet: 66, relief: [0.04, 0.05, 0.02], pattern: 2, size: 5, rough: 0.36, wet: 1, ooze: 5 });
addTissue("decidua", "uterus", { a: [0.35, 0.045, 0.040], b: [0.52, 0.135, 0.105], c: [0.16, 0.008, 0.014], under: [0.7, 0.12, 0.08], pattern: 1, size: 6, vessels: 1, sheet: 20, relief: [0.14, 0.12, 0.05], rough: 0.32, wet: 1, ooze: 12 });
addTissue("amnion", "cyst", { a: [0.32, 0.215, 0.225], b: [0.47, 0.355, 0.345], c: [0.32, 0.04, 0.06], under: [0.6, 0.4, 0.4], thin: 0.9, vessels: 0.9, sheet: 44, relief: [0.02, 0.02, 0.01], rough: 0.14, wet: 1, ooze: 0 });
addTissue("scalp", "skin", { a: [0.045, 0.024, 0.017], b: [0.235, 0.125, 0.085], c: [0.02, 0.01, 0.008], under: [0.6, 0.25, 0.16], thin: 0.2, pattern: 2, size: 1.7, relief: [0.03, 0.12, 0.08], rough: 0.36, wet: 1, ooze: 0 });
addTissue("vernix", "skin", { a: [0.50, 0.40, 0.345], b: [0.60, 0.52, 0.46], pattern: 0, size: 3, relief: [0.06, 0.06, 0.03], rough: 0.5, wet: 0.9, ooze: 0 });
addTissue("newborn", "skin", { a: [0.47, 0.205, 0.165], b: [0.58, 0.295, 0.235], pattern: 0, size: 6, relief: [0.03, 0.03, 0.02], rough: 0.45, wet: 0.8, ooze: 0 });
addTissue("funis", "cyst", { a: [0.40, 0.335, 0.335], b: [0.545, 0.485, 0.465], c: [0.22, 0.05, 0.12], under: [0.6, 0.4, 0.42], vessels: 0.9, sheet: 14, relief: [0.03, 0.03, 0.01], rough: 0.2, wet: 1 });
addTissue("gauzy", "gel", { a: [0.43, 0.395, 0.34], b: [0.55, 0.52, 0.46], c: [0.45, 0.03, 0.03], under: [0.6, 0.5, 0.42], thin: 0.2, pattern: 5, size: 7, vessels: 0, relief: [0.10, 0.12, 0.08], rough: 0.85, wet: 0.25, ooze: 0, hard: "soft" });
addTissue("bruised", "bladder", { a: [0.33, 0.055, 0.05], b: [0.48, 0.14, 0.11], c: [0.2, 0.01, 0.02], pattern: 0, size: 5, vessels: 1, sheet: 18, relief: [0.08, 0.06, 0.03], wet: 1 });
addTissue("glisson", "tendon", { a: [0.42, 0.24, 0.165], b: [0.545, 0.36, 0.245], c: [0.45, 0.05, 0.05], under: [0.8, 0.3, 0.2], vessels: 0.5, sheet: 24, size: 1.4, relief: [0.03, 0.06, 0.03], rough: 0.38, wet: 0.95, kPa: 60, hard: "soft", ooze: 0.6 });
addTissue("bulge", "carcinoma", { a: [0.36, 0.175, 0.115], b: [0.545, 0.35, 0.235], c: [0.38, 0.025, 0.03], under: [0.7, 0.28, 0.18], thin: 0.3, size: 9, vessels: 1, sheet: 46, relief: [0.15, 0.08, 0.03], rough: 0.38, wet: 0.95, kPa: 12, ooze: 3 });
addTissue("cystic", "cyst", { a: [0.135, 0.095, 0.100], b: [0.25, 0.180, 0.170], c: [0.36, 0.03, 0.04], under: [0.5, 0.25, 0.25], vessels: 1, sheet: 30, relief: [0.03, 0.02, 0.01], rough: 0.24, wet: 1 });
addTissue("splenic", "spleen", { a: [0.120, 0.026, 0.038], b: [0.190, 0.044, 0.056], relief: [0.05, 0.04, 0.02], rough: 0.36, wet: 0.95 });
addTissue("cord", "nerve", { a: [0.50, 0.38, 0.24], b: [0.62, 0.50, 0.34], c: [0.5, 0.06, 0.05], under: [0.8, 0.5, 0.3], thin: 0.3, size: 0.9 });
addTissue("trunk", "artery", { a: [0.50, 0.165, 0.12], b: [0.61, 0.285, 0.20], c: [0.5, 0.05, 0.04], under: [0.8, 0.16, 0.10], thin: 0.4, pattern: 0, size: 5, vessels: 0.7, sheet: 26, relief: [0.03, 0.02, 0.01], rough: 0.34 });
addTissue("caval", "vein", { a: [0.085, 0.058, 0.088], b: [0.155, 0.108, 0.135], c: [0.32, 0.04, 0.06], under: [0.3, 0.1, 0.28], vessels: 0.4, sheet: 30, relief: [0.04, 0.03, 0.01] });
addTissue("bileduct", "duct", { a: [0.34, 0.27, 0.125], b: [0.46, 0.37, 0.20], c: [0.5, 0.06, 0.05], under: [0.55, 0.48, 0.14], vessels: 0.8, sheet: 16 });
addTissue("scarred", "areolar", { a: [0.52, 0.27, 0.205], b: [0.655, 0.42, 0.32], c: [0.5, 0.04, 0.04], under: [0.8, 0.3, 0.2], vessels: 0.9, sheet: 24, size: 1.7, relief: [0.08, 0.11, 0.05], rough: 0.42, wet: 0.95, kPa: 10, ooze: 0.8 });
addTissue("lymph", "omentum" as Kind, { oil: 0.3, a: [0.47, 0.21, 0.085], b: [0.61, 0.35, 0.165], c: [0.42, 0.03, 0.028], size: 3.6, vessels: 1, sheet: 22, relief: [0.2, 0.1, 0.03], wet: 1 });
addTissue("hardMass", "carcinoma", { a: [0.40, 0.205, 0.145], b: [0.57, 0.375, 0.27], c: [0.42, 0.03, 0.03], under: [0.7, 0.28, 0.2], size: 6, vessels: 1, sheet: 24, relief: [0.17, 0.10, 0.03], rough: 0.42, wet: 0.95 });

addTissue("fistula", "necrosis", { a: [0.022, 0.030, 0.012], b: [0.095, 0.105, 0.040], c: [0.12, 0.03, 0.02], pattern: 0, size: 5, relief: [0.06, 0.05, 0.02], rough: 0.4, wet: 1 });
addTissue("greyMass", "carcinoma", { a: [0.44, 0.36, 0.285], b: [0.585, 0.51, 0.42], c: [0.44, 0.03, 0.03], under: [0.7, 0.5, 0.4], size: 5, vessels: 0.5, sheet: 18, relief: [0.17, 0.12, 0.04], rough: 0.42, wet: 0.95 });
addTissue("ductLining", "mucosa", { a: [0.52, 0.30, 0.22], b: [0.63, 0.41, 0.31], c: [0.46, 0.05, 0.04], under: [0.8, 0.35, 0.22], vessels: 0.6, sheet: 14, relief: [0.03, 0.03, 0.01], rough: 0.26, wet: 1 });
addTissue("rawGland", "pancreas", { a: [0.47, 0.17, 0.10], b: [0.62, 0.32, 0.20], c: [0.46, 0.02, 0.02], size: 3.2, vessels: 0.7, sheet: 18, relief: [0.16, 0.11, 0.04], rough: 0.42, wet: 1, ooze: 1.8 });

/* ---------------- things in the wound ---------------- */

Object.assign(MATS, {
  frame: { c: [0.27, 0.275, 0.285], metal: 1, rough: 0.34, coat: 0.1, brush: 0.7 },
  blade: { c: [0.33, 0.335, 0.345], metal: 1, rough: 0.28, coat: 0.15, brush: 0.8 },
  lint: { c: [0.44, 0.42, 0.385], metal: 0, rough: 0.9, coat: 0 },
  towel: { c: [0.10, 0.20, 0.185], metal: 0, rough: 0.9, coat: 0 },
  goldBile: { c: [0.17, 0.082, 0.006], metal: 0, rough: 0.12, coat: 1 },
  bloodDark: { c: [0.045, 0.002, 0.003], metal: 0, rough: 0.2, coat: 1 },
  veinLip: { c: [0.26, 0.135, 0.15], metal: 0, rough: 0.35, coat: 0.9 },
  latex: { c: [0.44, 0.27, 0.085], metal: 0, rough: 0.4, coat: 0.5 },
  drainRed: { c: [0.34, 0.085, 0.035], metal: 0, rough: 0.45, coat: 0.4 },
});
const FRAME = "frame" as Mat, BLADE = "blade" as Mat, LINT = "lint" as Mat;
const p = (s: Shape, m: Mat, o: Partial<Part> = {}): Part => ({ s, m, ...o });
const num = (a: Record<string, unknown>, k: string, d: number): number => (typeof a[k] === "number" ? (a[k] as number) : d);
/** A wound's edge at an angle: a rounded oblong, w × h, `e` its squareness. */
const rimAt = (w: number, h: number, e: number, t: number): [number, number] => { const c = Math.cos(t), s = Math.sin(t), r = (Math.abs(c) ** e + Math.abs(s) ** e) ** (-1 / e); return [(c * r * w) / 2, (s * r * h) / 2]; };

/** The frame retractor: a jointed oval bar over the wound, and blades clipped to it that draw the edges (and what lies below) aside. `at`: [angle in degrees, width, how far down] for each blade. */
addProp("frame-retractor", (S, a) => {
  const w = num(a, "w", S), h = num(a, "h", S), e = num(a, "e", 2.4), blades = (a.at as unknown as V3[]) ?? [], out = 15, P = (t: number, by: number): [number, number] => rimAt(w + by * 2, h + by * 2, e, t);
  const ring = bar(Array.from({ length: 73 }, (_, i): V3 => { const [x, y] = P((i / 72) * 2 * Math.PI, out); return [x, y, 0]; }), 2.9, { seg: 14, rings: 200, open: true });
  const parts = [p(ring, FRAME)], steel: Shape[] = [], clips: Shape[] = [], dark: Shape[] = [];
  for (const [deg, wide, deep] of blades) {
    const t = (deg * Math.PI) / 180, [x0, y0] = P(t, out), [xa, ya] = P(t - 0.02, out), [xb, yb] = P(t + 0.02, out), along = norm([xb - xa, yb - ya, 0]), o = cross(along, [0, 0, 1]), q = (r: number, z: number): V3 => [x0 + o[0] * r, y0 + o[1] * r, z];
    // the plate: over the edge, down inside, its foot turned back a little
    const U = 30, V = 12, line = new Curve([q(6, 3.5), q(-6, 3.4), q(-13, 1), q(-17, -10), q(-15.5, -deep * 0.6), q(-13, -deep), q(-9, -deep - 5)], 10), t0 = 0.75;
    const face = (k: number): Shape => sheet((u, v) => { const c = line.at(u), tan = line.tangent(u), nn = cross(along, tan), x = (v - 0.5) * wide * (u > 0.94 ? Math.sqrt(Math.max(0.2, 1 - ((u - 0.94) / 0.075) ** 2)) : u < 0.24 ? 0.55 : 0.55 + 0.45 * smooth(0.24, 0.36, u)); return add(c, add(mul(along, x), mul(nn, k * t0 + 1.4 * ((2 * v - 1) ** 2)))); }, U, V);
    steel.push(face(-1), face(1));
    clips.push(put(block(11, 11, 9, 1.6), [x0, y0, 1.6], [0, 0, Math.atan2(along[1], along[0])]), bar([q(1, 5), q(1, 11)], 2.3, { seg: 14 }), put(block(13, 3.4, 3.2, 1), q(1, 11.6), [0, 0, Math.atan2(along[1], along[0]) + 0.5]));
    dark.push(bar([q(5, 3.8), q(17, 4)], 1.7, { seg: 10 }));
  }
  parts.push(p(join(...steel), BLADE), p(join(...clips), FRAME), p(join(...dark), FRAME));
  // the post that holds it to the table
  const [px, py] = P(-0.42, out);
  parts.push(p(join(bar([[px, py, 0], [px + 24, py - 12, 2], [px + 80, py - 40, -6]], 3.4, { seg: 12 }), put(block(13, 13, 11, 2), [px, py, 0.5], [0, 0, -0.45])), FRAME));
  return { parts };
});
/** A damp pack laid over the wound's edge from angle a0 to a1 (degrees), tucked `deep` down inside. */
addProp("edge-pack", (S, a) => {
  const w = num(a, "w", S), h = num(a, "h", S), e = num(a, "e", 2.4), a0 = (num(a, "a0", 0) * Math.PI) / 180, a1 = (num(a, "a1", 90) * Math.PI) / 180, deep = num(a, "deep", 26), far = num(a, "far", 24), seed = a0 * 3.1;
  const f = (u: number, v: number, lift = 0): V3 => {
    const t = a0 + (a1 - a0) * u, ends = Math.sin(Math.PI * clamp(u, 0, 1)) ** 0.25, s = v * (far + deep + 10), over = s < far ? far - s : 0, down = s > far ? s - far : 0, wob = noise3(u * 9 + seed, v * 2, 1), fold = noise3(u * 26 + seed, v * 1.5, 4), by = over + (down ? -3.4 - 1.1 * fold * clamp(down / 14, 0, 1) - 0.5 : 0) + 3 * wob * (over ? 1 : 0.2);
    const [x, y] = rimAt(w + by * 2, h + by * 2, e, t), roll = down ? 0 : 3.4 * Math.exp(-over / 9), z = down ? 3.0 - down * (0.94 + 0.10 * wob) : roll + 0.7 * fold * clamp(over / 8, 0, 1) - 0.05 * over;
    return [x, y, z + lift + 1.2 * ends];
  };
  const thread = (s: number): Shape => bar(Array.from({ length: 40 }, (_, i) => f(i / 39, s, 0.25)), 0.55, { seg: 5, rings: 70 });
  return { parts: [p(sheet((u, v) => f(u, v), 96, 40), LINT), p(join(thread(0.13), thread(0.16)), "blue")] };
});
/** A moist pack folded over bowel to hold it out of the way: S wide, `height` high, bulging `bow` mm. */
addProp("pack", (S, a) => {
  const h = num(a, "height", S * 0.5), bow = num(a, "bow", 10), sd = num(a, "seed", 1);
  const f = (u: number, v: number): V3 => {
    const x = u * 2 - 1, y = v * 2 - 1, edge = 1 - Math.max(Math.abs(x), Math.abs(y)) ** 5, wrinkle = 2.3 * noise3(x * 2.1 + sd, y * 5.5, sd) + 1.3 * noise3(x * 5 + sd, y * 13 + x * 4, 3) + 0.5 * noise3(x * 13, y * 24, sd);
    return [x * S * 0.5 * (1 + 0.05 * noise3(y * 3, sd, 0)), y * h * 0.5 * (1 + 0.08 * noise3(x * 3, sd, 5)), bow * (1 - 0.75 * x * x - 0.9 * y * y) + wrinkle * (0.4 + edge) - (1 - edge) * 5];
  };
  const thread = (v: number): Shape => bar(Array.from({ length: 50 }, (_, i) => add(f(0.02 + (i / 49) * 0.96, v), [0, 0, 0.35])), 0.6, { seg: 5, rings: 90 });
  return { parts: [p(sheet(f, 80, 60), LINT), p(join(thread(0.8), thread(0.84)), "blue")] };
});

/** A towel spread on the side table, S wide: what a specimen lies on. */
addProp("cloth", (S, a) => { const h = num(a, "height", S * 0.7), f = (u: number, v: number): V3 => { const x = (u - 0.5) * S, y = (v - 0.5) * h; return [x, y, 3.2 * noise3(x * 0.011, y * 0.017, 2) + 1.5 * Math.abs(noise3(x * 0.02 + y * 0.012, y * 0.006, 5)) + 0.25 * noise3(x * 0.6, y * 0.6, 1)]; }; return { parts: [p(sheet(f, 130, 100), "towel" as Mat)] }; });
/** A strip of paper rule, to show how big a thing is: S long, marked in centimetres. */
addProp("rule", (S) => { const n = Math.round(S / 10); return { parts: [p(plate([[-S / 2, -6], [S / 2, -6], [S / 2, 6], [-S / 2, 6]], 0.6, 0.1), "white"), p(join(...Array.from({ length: n * 2 + 1 }, (_, i) => put(block(0.5, i % 2 ? 3 : 6, 0.2, 0.05), [-S / 2 + i * 5, 6 - (i % 2 ? 1.5 : 3), 0.7]))), "black")] }; });

/** A broad clamp holding the edge of the womb: its flat triangular jaw at the place, the handles running out along +z. S: how wide it bites. */
addProp("edge-clamp", (S) => { const tri = (z: number): Shape => put(plate([[-S * 0.5, -S * 0.25], [S * 0.5, -S * 0.25], [S * 0.16, S * 0.75], [-S * 0.16, S * 0.75]], 1.1, 0.35), [0, z, 0], [Math.PI / 2, 0, 0]); return { parts: [p(join(tri(1.6), tri(-2.6)), BLADE), p(join(bar([[-1, 1.4, S * 0.7], [-1.2, 1.6, S * 2], [2.4, 0.8, S * 5]], 1.5, { seg: 12 }), bar([[1, -1.8, S * 0.7], [1.2, -1.6, S * 2], [-2.4, -0.8, S * 5]], 1.5, { seg: 12 }), put(ringOf(4.6, 1.3, 26), [6, 0.8, S * 5.5], [Math.PI / 2, 0, 0]), put(ringOf(4.6, 1.3, 26), [-6, -0.8, S * 5.5], [Math.PI / 2, 0, 0])), FRAME)] }; });
/** The rod under a loop of bowel brought out: S long, its ends turned. */
addProp("bridge", (S) => ({ parts: [p(join(bar([[-S * 0.5, 0, 0], [S * 0.5, 0, 0]], 2.1, { seg: 16 }), put(block(4, 13, 4.4, 1.6), [-S * 0.5, 0, 0]), put(block(4, 13, 4.4, 1.6), [S * 0.5, 0, 0])), "white")] }));
/** A ragged tear in a vein: S across, `long` mm along its +y. */
addProp("rent", (S, a) => { const L = num(a, "long", S * 2.6), sd = num(a, "seed", 1), edge = (t: number, k: number): V3 => { const w = 1 + 0.28 * noise3(Math.cos(t) * 1.7 + sd, Math.sin(t) * 1.7, sd) + 0.14 * noise3(t * 5, sd, 2); return [Math.cos(t) * S * 0.5 * w * k, Math.sin(t) * L * 0.5 * w * k, 0.5 - 1.6 * (Math.cos(t) * k) ** 2 * (S / 8)]; }; return { parts: [p(sheet((u, v) => edge(u * 2 * Math.PI, v), 60, 8), "bloodDark" as Mat), p(bar(Array.from({ length: 49 }, (_, i) => edge((i / 48) * 2 * Math.PI, 1)), (u) => 0.75 + 0.3 * Math.abs(Math.sin(u * 23 + sd)), { seg: 8, rings: 140, open: true }), "veinLip" as Mat)] }; });
/** A T-tube: its short arms along x in the bowel, its stem along `along` (from the place itself). S: its radius. */
addProp("t-tube", (S, a) => { const L = num(a, "arm", S * 9), pts = (a.along as V3[] | undefined) ?? [[0, 0, 0], [0, S * 2, S * 9], [-S * 5, S * 7, S * 18], [-S * 18, S * 16, S * 22]]; return { parts: [p(join(bar([[-L, 0, -S * 1.6], [0, 0, -S * 1.6], [L, 0, -S * 1.6]], S, { seg: 16, open: true }), bar(pts, S, { seg: 16, rings: 90, open: true })), "latex" as Mat)], sink: S * 5 }; });

/* ---------------- the way in ---------------- */

export interface Wound {
  /** Width and height held open (mm), squareness, thickness of the fat. */
  w?: number;
  h?: number;
  e?: number;
  fat?: number;
  /** Width of the work (instruments and brushes scale with it), and mm seen from top to bottom. */
  size?: number;
  see?: number;
  tilt?: number;
  target?: V3;
  /** Blades of the frame: [angle in degrees, width, depth]; none: no frame. */
  blades?: V3[] | null;
  /** Packs over the edge: [from, to] in degrees. */
  packs?: [number, number][];
  lo?: V3;
  hi?: V3;
}
/** Skin goes down under the cloth's edge, so that breathing never lifts it through. */
const underDrape = (x: number, y: number): number => 7 * smooth(1.0, 1.06, (Math.abs(x) ** 5 + Math.abs(y) ** 5) ** 0.2);
/** The wall round the wound and what holds it open. Spread it into a field, and put `wall` and `gear` among its volumes and props. */
export function opened(o: Wound = {}): Pick<FieldSpec, "view" | "size" | "camera" | "drape" | "breathes" | "lo" | "hi" | "down"> & { wall: VolSpec; gear: PropSpec[] } {
  const w = o.w ?? 236, h = o.h ?? 184, e = o.e ?? 2.5, fat = o.fat ?? 17, size = o.size ?? 200, see = o.see ?? h + 30, deep = fat + 17, c = o.target ?? [0, 0, -30];
  const hole = (x: number, y: number): number => ((Math.abs(x / (w / 2)) ** e + Math.abs(y / (h / 2)) ** e) ** (1 / e) - 1) * Math.min(w, h) * 0.5;
  const top = (x: number, y: number): number => { const q = Math.max(0, hole(x, y)); return 5 * Math.exp(-q / 13) - 3 - 0.0006 * (x * x + y * y * 0.6) - underDrape((x - c[0]) / (w / 2 + 29), (y - c[1]) / (h / 2 + 25)); };
  const solid: Sdf = rough((x, y, z) => { const T = top(x, y); return Math.max(z - T, T - z - deep, -hole(x, y) + 0.16 * (T - z)) * 0.85; }, 0.7, 10, 6);
  const W = w / 2 + 34, H = h / 2 + 30, far = see / (2 * Math.tan((11 * Math.PI) / 180)), tilt = o.tilt ?? 0.16;
  const blades = o.blades === undefined ? ([[62, 44, 30], [122, 44, 40], [182, 40, 40], [-2, 40, 40], [-52, 36, 34], [-128, 36, 34]] as V3[]) : o.blades;
  return {
    view: "open", size, camera: { at: [c[0], c[1] - far * tilt, c[2] + far], target: c, up: [0, 1, 0], fov: 22 },
    wall: { id: "wall", name: n("the wound edge", "切口边缘"), solid, lo: [-W, -H, -deep - 24], hi: [W, H, 8], h: 2.7, moves: 0.3, still: true, layers: [{ kind: "skin", in: (x, y, z) => top(x, y) - z - 2.4 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - fat }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - fat - 2.1 }, { kind: "muscle", in: (x, y, z) => top(x, y) - z - deep + 2.4 }, { kind: "peritoneum" }] },
    gear: [
      ...(o.packs ?? []).map(([a0, a1], i): PropSpec => ({ id: `edge${i}`, name: n("the wound packs", "切口保护纱垫"), model: "edge-pack", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: w, args: { w, h, e, a0, a1 }, shown: true })),
      ...(blades ? [{ id: "frame", name: n("the frame retractor", "框架式拉钩"), model: "frame-retractor", at: [0, 0, 7] as V3, dir: [0, 0, 1] as V3, up: [0, 1, 0] as V3, size: w, args: { w, h, e, at: blades }, shown: true }] : []),
    ],
    drape: { shape: "slot", w: w + 58, h: h + 50, z: -8 }, breathes: [0, -0.5, 1.2], lo: o.lo ?? [-w / 2 - 12, -h / 2 - 12, -108], hi: o.hi ?? [w / 2 + 12, h / 2 + 12, 6],
  };
}
/** The back of the belly: a hollow lined with peritoneum over fat, raised by what runs beneath (`under`), kidneys to either side. */
export function backwall(o: { z?: number; rise?: number; w?: number; h?: number; under?: { along: V3[]; r: number; kind: string }[]; bare?: Sdf; kidneys?: boolean; vox?: number; seed?: number } = {}): VolSpec {
  const z0 = o.z ?? -94, w = o.w ?? 260, h = o.h ?? 210, lift = o.rise ?? 48, sd = o.seed ?? 0, under = (o.under ?? []).map((u) => ({ s: tube(u.along, u.r), kind: u.kind })), kid = o.kidneys === false ? null : union(ellipsoid([68, -14, z0 - 9], [31, 54, 24]), ellipsoid([-76, -26, z0 - 9], [31, 52, 23]));
  const floor = (x: number, y: number): number => z0 + lift * (smooth(0.5, 1.06, Math.abs(x) / (w / 2)) + 0.5 * smooth(0.6, 1.1, Math.abs(y) / (h / 2)));
  const solid: Sdf = (x, y, z) => {
    let d = (z - floor(x, y)) * 0.86;
    if (d > 30 || d < -30) return d;
    if (kid) { const k = kid(x, y, z), q = Math.max(14 - Math.abs(d - k), 0) / 14; d = Math.min(d, k) - q * q * 3.5; }
    for (const u of under) { const k = u.s(x, y, z) - 1.2, q = Math.max(7 - Math.abs(d - k), 0) / 7; d = Math.min(d, k) - q * q * 1.7; }
    return Math.max(d + 1.8 * fbm3(x / 24 + sd, y / 24, z / 24, 2) + 0.5 * noise3(x / 6, y / 6, z / 6), floor(x, y) - z - 14 - 14 * smooth(0.5, 1, Math.abs(x) / (w / 2)));
  };
  return { id: "back", name: n("the back of the belly", "后腹膜"), solid, lo: [-w / 2, -h / 2, z0 - 16], hi: [w / 2, h / 2, z0 + lift + 26], h: o.vox ?? 2.6, moves: 0.35, still: true, layers: [...under.map((u) => ({ kind: u.kind, in: rough(grow(u.s, 1.7), 0.8, 7, 2) })), ...(o.bare ? [{ kind: "scarred", in: o.bare }] : []), { kind: "retrofat", in: rough(patches(38, 0.03, 3 + sd), 3, 5, 2) }, { kind: "lining" }] };
}

/** The great vessels in front of the lower spine: the aortic fork at (4, 0). Lengths run down from the kidneys. */
export const LOWER = {
  aorta: [[10, 126, -78], [10, 70, -76], [9, 34, -75], [5, 0, -75]] as V3[],
  rightA: [[5, 0, -75], [-10, -20, -73], [-32, -50, -79], [-54, -84, -90], [-74, -118, -100]] as V3[],
  leftA: [[5, 0, -75], [20, -22, -76], [42, -54, -82], [66, -88, -92], [84, -118, -100]] as V3[],
  cava: [[-21, 126, -84], [-21, 70, -83], [-20, 30, -82], [-16, -8, -86]] as V3[],
  rightV: [[-16, -8, -86], [-27, -32, -88], [-46, -62, -92], [-68, -96, -102], [-82, -118, -108]] as V3[],
  leftV: [[-16, -8, -86], [2, -28, -88], [28, -56, -92], [56, -92, -102], [74, -118, -108]] as V3[],
  inferior: [[13, 42, -66], [22, 26, -60], [36, 0, -60], [52, -34, -62], [62, -70, -66]] as V3[],
  rightU: [[-66, 126, -74], [-60, 60, -72], [-52, 6, -70], [-49, -46, -68], [-60, -84, -80], [-62, -118, -92]] as V3[],
  leftU: [[70, 126, -74], [66, 60, -72], [62, 6, -72], [62, -46, -74], [74, -84, -84], [74, -118, -94]] as V3[],
};
export const trunkPipe = {
  aorta: (o: Partial<TubeSpec> = {}) => vessel("aorta", ["the aorta", "腹主动脉"], "trunk", LOWER.aorta, 9.4, "artery", { critical: true, ...o }),
  rightA: (o: Partial<TubeSpec> = {}) => vessel("rightA", ["the right common iliac artery", "右髂总动脉"], "trunk", LOWER.rightA, 5.8, "artery", { critical: true, ...o }),
  leftA: (o: Partial<TubeSpec> = {}) => vessel("leftA", ["the left common iliac artery", "左髂总动脉"], "trunk", LOWER.leftA, 5.8, "artery", { critical: true, ...o }),
  cava: (o: Partial<TubeSpec> = {}) => vessel("cava", ["the inferior vena cava", "下腔静脉"], "caval", LOWER.cava, 11.5, "vein", { critical: true, ...o }),
  rightV: (o: Partial<TubeSpec> = {}) => vessel("rightV", ["the right common iliac vein", "右髂总静脉"], "caval", LOWER.rightV, (u) => 9 - 1.6 * u, "vein", { critical: true, ...o }),
  leftV: (o: Partial<TubeSpec> = {}) => vessel("leftV", ["the left common iliac vein", "左髂总静脉"], "caval", LOWER.leftV, (u) => 9 - 1.6 * u, "vein", { critical: true, ...o }),
  inferior: (o: Partial<TubeSpec> = {}) => vessel("inferior", ["the inferior mesenteric artery", "肠系膜下动脉"], "trunk", LOWER.inferior, 2.2, "artery", o),
  rightU: (o: Partial<TubeSpec> = {}) => vessel("rightU", ["the right ureter", "右输尿管"], "ureter", LOWER.rightU, 2.6, "urine", { critical: true, ...o }),
  leftU: (o: Partial<TubeSpec> = {}) => vessel("leftU", ["the left ureter", "左输尿管"], "ureter", LOWER.leftU, 2.6, "urine", { critical: true, ...o }),
};

/* ---------------- the upper belly: where things lie ---------------- */

export const UPPER = {
  aorta: [[8, 112, -98], [8, 40, -100], [8, -40, -98], [6, -112, -94]] as V3[],
  cava: [[-24, 112, -92], [-23, 40, -97], [-22, -40, -97], [-20, -112, -92]] as V3[],
  renal: [[-14, -22, -97], [2, -20, -89], [22, -18, -88.5], [42, -18, -95], [62, -16, -106]] as V3[],
  coeliac: [[8, 36, -92], [7, 37, -82], [4, 35, -74]] as V3[],
  hepatic: [[6, 36, -76], [-4, 32, -68], [-16, 27, -62], [-24, 32, -60], [-29, 44, -60], [-33, 62, -61]] as V3[],
  gda: [[-15, 27, -62], [-20, 17, -51], [-24, 4, -43.5], [-27, -10, -46], [-31, -22, -54], [-34, -30, -64]] as V3[],
  leftGastric: [[5, 37, -76], [8, 48, -68], [18, 60, -60], [30, 66, -56]] as V3[],
  splenicA: [[6, 36, -76], [16, 31, -66], [27, 36, -61], [39, 33, -62], [51, 40, -66], [64, 41, -69], [77, 49, -75], [92, 52, -80], [106, 54, -82]] as V3[],
  splenicV: [[-14, 6, -71], [2, 10, -71], [22, 15, -71], [46, 23, -75], [72, 33, -82], [94, 43, -88], [108, 48, -88]] as V3[],
  sma: [[8, 10, -94], [6, 0, -84], [4, -18, -72], [2, -44, -58], [4, -76, -50], [8, -122, -62]] as V3[],
  smv: [[-4, -122, -62], [-10, -80, -50], [-12, -46, -56], [-13, -22, -62], [-14, 2, -70]] as V3[],
  portal: [[-14, 2, -70], [-17, 16, -72], [-23, 34, -72], [-30, 52, -70], [-37, 70, -68]] as V3[],
  bile: [[-42, 74, -60], [-42, 56, -58], [-42, 36, -58], [-41, 16, -62], [-46, -4, -70], [-52, -18, -68]] as V3[],
  cystic: [[-55, 62, -48], [-50, 58, -50], [-46, 51, -54], [-43, 44, -57]] as V3[],
  cysticA: [[-31, 60, -60], [-40, 66, -54], [-50, 69, -48], [-58, 66, -42]] as V3[],
  duct: [[98, 41, -80], [72, 29, -72], [44, 19, -61], [16, 12, -55], [-10, 4, -55], [-28, -6, -59], [-46, -16, -66]] as V3[],
  gland: [[104, 44, -80], [74, 30, -72], [44, 19, -61], [16, 12, -55], [-10, 4, -55], [-26, -7, -58], [-36, -24, -63]] as V3[],
  stomach: [[24, 112, -86], [36, 96, -74], [60, 76, -56], [68, 42, -42], [46, 12, -34], [14, -3, -31], [-12, 4, -36], [-24, 9, -41]] as V3[],
  duodenum: [[-24, 9, -41], [-42, 15, -46], [-60, 12, -54], [-68, -10, -60], [-68, -36, -64], [-54, -57, -70], [-24, -63, -76], [4, -58, -78], [24, -44, -72], [38, -32, -62]] as V3[],
  colon: [[-122, -22, -60], [-100, -48, -44], [-54, -66, -34], [0, -74, -30], [54, -66, -33], [96, -34, -46], [124, 6, -62]] as V3[],
};
export const vessel = (id: string, name: [string, string], kind: string, pts: V3[], r: TubeSpec["r"], flow: TubeSpec["flow"], o: Partial<TubeSpec> = {}): TubeSpec => ({ id, name: n(...name), kind, pts, r, flow, ...o });

/** The liver from the front, its lower edge drawn up so that the under surface shows: edge near y = 46 … 78, left lobe to the right of the picture. `edge` moves the edge down (−) or up. */
export function liverUp(o: { edge?: number; at?: V3; front?: number; left?: boolean } = {}): Sdf {
  const [ax, ay, az] = o.at ?? [0, 0, 0], ed = o.edge ?? 0, zf = o.front ?? -20, right = ellipsoid([-76, 122, -64], [84, 96, 50]), leftL = ellipsoid([36, 126, -48], [74, 68, 30]), mid = ellipsoid([-14, 124, -58], [60, 82, 44]);
  const body = o.left === false ? blend(30, right, mid) : blend(30, right, mid, leftL), notch = capsule([-2, 52 + ed, zf + 12], [-10, 84, -54], 5, 2.5), fissure = capsule([-60, 40 + ed, -26], [-44, 76, -62], 11, 6);
  return (x0, y0, z0) => {
    const x = x0 - ax, y = y0 - ay, z = z0 - az, d = body(x, y, z);
    if (d > 26) return d * 0.9;
    const e = 50 + ed + 0.0022 * (x + 60) * (x + 60) * (x > -60 ? 0.9 : 0.35) + 3.5 * Math.sin(x * 0.045 + 1) + 1.6 * noise3(x * 0.06, 2, 0), under = (e + 0.92 * Math.max(-9, zf - 6 - z) * (1 - 0.28 * smooth(-60, -90, z)) - y) * 0.74;
    const h = Math.max(9 - Math.abs(d - under), 0) / 9, m = Math.max(d, under) + h * h * 9 * 0.25, c = -Math.min(notch(x, y, z), fissure(x, y, z)), h2 = Math.max(6 - Math.abs(m - c), 0) / 6;
    return (Math.max(m, c) + h2 * h2 * 1.5 + 0.7 * fbm3(x / 17, y / 17, z / 17, 2)) * 0.88;
  };
}
/** The spleen by the tail of the pancreas: notched front edge, hilum towards the middle. `big` its size. */
export function spleenAt(c: V3 = [116, 56, -74], big = 1): Sdf {
  const s = (v: V3): V3 => [c[0] + v[0] * big, c[1] + v[1] * big, c[2] + v[2] * big], e = blend(16, ellipsoid(s([0, 10, 0]), [22 * big, 38 * big, 22 * big]), ellipsoid(s([-2, -18, 4]), [19 * big, 28 * big, 19 * big])), hil = capsule(s([-24, 20, -4]), s([-22, -14, -2]), 9 * big), nk = [18, -4, -26].map((y) => capsule(s([-22, y, 22]), s([-4, y + 3, 24]), 2.6 * big, 1));
  return rough(cut(cut(e, hil, 8), union(...nk), 5), 1, 18, 4);
}
/** The pancreas across the spine, its head in the bend of the duodenum with the uncinate process. `fat` how full it is. */
export function glandAt(o: { fat?: number; line?: V3[] } = {}): Sdf {
  const k = o.fat ?? 1, L = pancreas(o.line ?? UPPER.gland, (u) => k * (12.5 + 2 * Math.sin(u * 9 + 1) - 2.5 * Math.exp(-(((u - 0.66) / 0.07) ** 2)) + 4 * smooth(0.72, 0.9, u))), head = rough(blend(9, ellipsoid([-40, -18, -63], [19 * k, 27 * k, 12 * k]), ellipsoid([-24, -34, -71], [17 * k, 11 * k, 8 * k])), 1.6, 5.5, 5);
  return blend(8, L, head);
}
export const gastricR = (u: number): number => 9 + 19 * smooth(0.08, 0.34, u) - 5 * smooth(0.42, 0.66, u) - 10 * smooth(0.72, 0.99, u);
/** Stomach and duodenum as one: `cutAt` ends it there (0 to 1 along the whole). */
export function foregut(o: { fundus?: boolean; d?: number } = {}): Sdf {
  const st = tube(UPPER.stomach, gastricR), f = ellipsoid([76, 88, -62], [30, 30, 28]), du = tube(UPPER.duodenum, (u) => (o.d ?? 13) * (1 + 0.05 * Math.sin(u * 34)) - 2.5 * Math.exp(-((u / 0.05) ** 2)));
  return rough(blend(8, o.fundus === false ? st : blend(20, st, f), du), 1.2, 24, 7);
}
/** Half a shape: what lies behind a plane (or, `other`, before it). */
export const behind = (s: Sdf, at: V3, nn: V3, other = false): Sdf => { const m = norm(nn), k = dot(m, at); return (x, y, z) => { const q = x * m[0] + y * m[1] + z * m[2] - k; return Math.max(s(x, y, z), other ? -q : q); }; };
const box3 = (c: V3, r: V3): { lo: V3; hi: V3 } => ({ lo: sub(c, r), hi: add(c, r) });
/** The organs of the upper belly as volumes, each to be put in a field as it stands or with something changed. */
export const organ = {
  liver: (s: Sdf = liverUp(), o: Partial<VolSpec> = {}): VolSpec => ({ id: "liver", name: n("the liver", "肝脏"), solid: s, lo: [-136, 28, -110], hi: [106, 116, 2], h: 2.2, moves: 0.5, critical: true, still: true, layers: [{ kind: "hepatic" }], ...o }),
  gall: (lv: Sdf, o: Partial<VolSpec> = {}): VolSpec => ({ id: "gall", name: n("the gallbladder", "胆囊"), solid: cut(gallbladder([-70, 41, -28], [-54, 62, -49], 12), grow(lv, -1.5)), lo: [-88, 24, -68], hi: [-38, 80, -12], h: 1.5, critical: true, layers: [{ kind: "bile" }], ...o }),
  spleen: (s: Sdf = spleenAt(), o: Partial<VolSpec> = {}): VolSpec => ({ id: "spleen", name: n("the spleen", "脾"), solid: s, lo: [80, -4, -108], hi: [150, 118, -40], h: 1.9, critical: true, layers: [{ kind: "splenic" }], ...o }),
  gland: (s: Sdf = glandAt(), o: Partial<VolSpec> = {}): VolSpec => ({ id: "gland", name: n("the pancreas", "胰腺"), solid: s, lo: [-68, -56, -96], hi: [122, 66, -34], h: 1.6, moves: 0.3, critical: true, layers: [{ kind: "gland" }], ...o }),
  stomach: (s: Sdf = foregut(), o: Partial<VolSpec> = {}): VolSpec => ({ id: "stomach", name: n("the stomach and duodenum", "胃与十二指肠"), solid: s, lo: [-90, -84, -100], hi: [112, 120, 6], h: 2.5, moves: 0.7, critical: true, layers: [{ kind: "gastric", to: 3.4 }, { kind: "mucosa" }], ...o }),
  colon: (pts: V3[] = UPPER.colon, r = 18, o: Partial<VolSpec> = {}): VolSpec => { const c = colon(pts, r, 3); return { id: "colon", name: n("the transverse colon", "横结肠"), solid: c.solid, lo: [-142, -102, -88], hi: [146, 32, -6], h: 2.2, moves: 0.7, critical: true, layers: [{ kind: "taenia", in: both(c.taenia, rind(c.solid, 0.8)) }, { kind: "gut", to: 2.6 }, { kind: "mucosa" }], ...o }; },
};
/** Its vessels and ducts as tubes. */
export const pipe = {
  splenicA: (o: Partial<TubeSpec> = {}) => vessel("splenicA", ["the splenic artery", "脾动脉"], "trunk", UPPER.splenicA, 3.1, "artery", o),
  splenicV: (o: Partial<TubeSpec> = {}) => vessel("splenicV", ["the splenic vein", "脾静脉"], "caval", UPPER.splenicV, 4.4, "vein", o),
  hepaticA: (o: Partial<TubeSpec> = {}) => vessel("hepaticA", ["the common and proper hepatic artery", "肝总动脉与肝固有动脉"], "trunk", UPPER.hepatic, 3, "artery", { critical: true, ...o }),
  gda: (o: Partial<TubeSpec> = {}) => vessel("gda", ["the gastroduodenal artery", "胃十二指肠动脉"], "trunk", UPPER.gda, 2.5, "artery", o),
  leftGastric: (o: Partial<TubeSpec> = {}) => vessel("leftGastric", ["the left gastric artery", "胃左动脉"], "trunk", UPPER.leftGastric, 2.3, "artery", o),
  portal: (o: Partial<TubeSpec> = {}) => vessel("portal", ["the portal vein", "门静脉"], "caval", UPPER.portal, 7, "vein", { critical: true, ...o }),
  smv: (o: Partial<TubeSpec> = {}) => vessel("smv", ["the superior mesenteric vein", "肠系膜上静脉"], "caval", UPPER.smv, 6.2, "vein", { critical: true, ...o }),
  sma: (o: Partial<TubeSpec> = {}) => vessel("sma", ["the superior mesenteric artery", "肠系膜上动脉"], "trunk", UPPER.sma, 3.8, "artery", { critical: true, ...o }),
  bile: (o: Partial<TubeSpec> = {}) => vessel("bile", ["the common bile duct", "胆总管"], "bileduct", UPPER.bile, 4.2, "bile", o),
  cystic: (o: Partial<TubeSpec> = {}) => vessel("cystic", ["the cystic duct", "胆囊管"], "bileduct", UPPER.cystic, 1.9, "bile", o),
  cysticA: (o: Partial<TubeSpec> = {}) => vessel("cysticA", ["the cystic artery", "胆囊动脉"], "trunk", UPPER.cysticA, 1.5, "artery", o),
};
/** A mass of soft tissue to be taken down, as a volume and the region that covers all of it (same id). `keep`: what lies in it and stays. */
export function mass(id: string, name: [string, string], s: Sdf, c: V3, r: V3, o: { kind?: string; keep?: Sdf[]; h?: number; layers?: VolSpec["layers"]; loose?: boolean; vol?: Partial<VolSpec>; only?: Sdf } = {}): { vol: VolSpec; region: NonNullable<FieldSpec["regions"]> } {
  const solid = o.keep?.length ? cut(s, union(...o.keep)) : s, b = box3(c, r);
  return { vol: { id, name: n(...name), solid, ...b, h: o.h ?? 1.5, loose: o.loose, layers: o.layers ?? [{ kind: o.kind ?? "scarred" }], ...o.vol }, region: { [id]: { in: id, region: (x, y, z) => { const d = s(x, y, z) - 1.2; return o.only ? Math.max(d, o.only(x, y, z)) : d; }, lo: add(b.lo, [1, 1, 1]), hi: add(b.hi, [-1, -1, -1]), name: n(...name) } } };
}
/** Old adhesions: a torn, uneven web strung between two edges, with a few cords in it. `holes` how open it is (0 to 1). */
export function scarWeb(a: V3[], b: V3[], o: { thick?: number; seed?: number; holes?: number; cords?: number; sag?: V3; size?: number } = {}): Sdf {
  const sd = o.seed ?? 1, w = fan(a, b, o.thick ?? 1.9, 5, { lumps: 1.5, seed: sd, sag: o.sag ?? [0, 0, 6] }), c = strands(a, b, o.cords ?? 5, sd + 2, { r: 1.2, sag: o.sag ?? [0, 0, 7], foot: 1.2, veil: 1.2 }), k = o.size ?? 13, open = 0.16 - 0.4 * (o.holes ?? 0.5);
  return blend(2.5, (x, y, z) => { const d = w(x, y, z); return d > 5 ? d : Math.max(d, (fbm3(x / k + sd, y / (k * 1.7), z / k + sd, 2) - open - 0.12) * k * 0.55); }, c);
}
/** The great omentum: from the greater curve over the colon and down, in lobes. */
export function omentumAt(from: V3[], drop: V3[], keep: Sdf[], thick = 3.6): Sdf { return cut(apron(from, drop, thick, 6), union(...keep)); }

/** A piece that comes away whole (no border to follow): for `take`, or `toss` with another. */
export const lump = (id: string, vol: string, at: V3, name: [string, string]): NonNullable<FieldSpec["margins"]>[number] => ({ id, in: vol, region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [at], name: n(...name) });
/** Bowel as a tube to be stapled, with the unevenness of life; `haustra` for colon. */
export const gutR = (r: number, haustra = 0, len = 200) => (u: number): number => r * (1 + 0.05 * Math.sin(u * 31) + 0.03 * Math.sin(u * 13 + 2) - haustra * 0.20 * Math.abs(Math.cos((u * len) / (r * 1.5))) ** 5);
/** Ties at two places and the cut between. */
export const tieCut = (tube: string, a: number, b: number, o: { tool?: string; kind?: "tie" | "clip"; say?: Name; first?: (t: Theatre) => void; then?: (t: Theatre) => void } = {}): Goal[] => [
  { do: "clip", tube, at: [a, b], kind: o.kind ?? "tie", tool: o.tool ?? (o.kind === "clip" ? "clip" : "tie"), first: o.first, ...(o.say ? { say: o.say } : {}) }, { do: "divide", tube, at: (a + b) / 2, then: o.then },
];

/* ---------------- joins, close up ---------------- */

/** A close view in the depth of the wound: no skin to be seen; packs and a blade frame it. */
export const closeUpView = (size: number, see: number, at: V3 = [0, 0, -10], tilt = 0.2): Pick<FieldSpec, "view" | "size" | "camera" | "drape" | "breathes"> => { const far = see / (2 * Math.tan((11 * Math.PI) / 180)); return { view: "open", size, camera: { at: [at[0], at[1] - far * tilt, at[2] + far], target: at, up: [0, 1, 0], fov: 22 }, drape: { shape: "none", w: 0, h: 0, z: 0 }, breathes: [0, -0.3, 0.8] }; };
/** Something of the frame that reaches into a close view. */
addProp("deep-blade", (S, a) => { const L = num(a, "length", S * 2); const line = new Curve([[0, L, S * 0.5], [0, L * 0.4, S * 0.16], [0, 0, 0], [0, -S * 0.14, -S * 0.18]], 10), face = (k: number): Shape => sheet((u, v) => { const c = line.at(u), x = (v - 0.5) * S * (u > 0.9 ? Math.sqrt(Math.max(0.3, 1 - ((u - 0.9) / 0.13) ** 2)) : 1); return [x, c[1], c[2] + k * 0.7 + 2 * (2 * v - 1) ** 2]; }, 30, 14); return { parts: [p(join(face(-1), face(1)), BLADE)] }; });
export const deepBlade = (id: string, at: V3, up: V3, size: number, length: number): PropSpec => ({ id, name: n("a retractor blade", "拉钩叶片"), model: "deep-blade", at, dir: [0, 0, 1], up, size, args: { length }, shown: true });
export const packAt = (id: string, at: V3, size: number, height: number, o: { up?: V3; dir?: V3; bow?: number; seed?: number; shown?: boolean } = {}): PropSpec => ({ id, name: n("a moist pack", "湿纱垫"), model: "pack", at, dir: o.dir ?? [0, 0, 1], up: o.up ?? [0, 1, 0], size, args: { height, bow: o.bow ?? size * 0.1, seed: o.seed ?? 1 }, shown: o.shown ?? true });

const hollowed = (outer: Sdf, inner: Sdf): Sdf => cut(outer, inner);
/**
 * Bile ducts under the liver joined to a loop of jejunum. The ducts come down from the hilum (`ducts`, each a path to
 * its open end near [0, 9, −9]), the limb runs across below. Wounds: "entero" (the bowel opened), "back" and "front"
 * (the two rows). Volumes "stump" and "limb" give way to "half" (`joinBack`), then "whole" (`joinFront`).
 */
export function bileJoin(o: { ducts?: V3[][]; r?: number; wide?: number; limb?: V3[]; props?: PropSpec[]; spots?: Record<string, V3>; tubes?: TubeSpec[]; volumes?: VolSpec[]; thread?: SlitSpec["thread"]; /** The two ducts are first sewn into one (wound "septum"), and the join is reinforced (wound "again"). */ shaped?: boolean } = {}): FieldSpec {
  const r = o.r ?? 7.5, W = o.wide ?? r, ways = o.ducts ?? [[[3, 58, -40], [2, 38, -26], [0, 22, -15], [0, 9, -9]] as V3[]], LIMB = o.limb ?? ([[-84, -44, -34], [-52, -22, -20], [-22, -8, -12], [0, -5, -10], [24, -8, -12], [54, -24, -20], [86, -50, -34]] as V3[]);
  const ductAt = (k: number): Sdf => blend(5, ...ways.map((q) => tube(q, (u) => (r + k) * (0.86 + 0.14 * u) + (ways.length > 1 ? 0 : (W - r) * smooth(0.6, 1, u)))), ...(ways.length > 1 ? [capsule([-W + r * 0.8, 10, -9], [W - r * 0.8, 10, -9], r * 0.86 + k)] : []));
  const outer = ductAt(0), inner = ductAt(-2.3), gut = rough(tube(LIMB, (u) => 13 * (1 + 0.04 * Math.sin(u * 38))), 0.7, 14, 3), lumen = tube(LIMB.slice(1, -1), 10.4), near: Sdf = (x) => Math.abs(x) - W - 9;
  const duct = cut(rough(outer, 0.4, 8, 2), blend(1, inner, (x, y, z) => y - 9.5 + 0.35 * (z + 9))), one = blend(3.5, both(outer, (_x, y) => 2 - y), gut);
  const win = (x: number, y: number, z: number): number => Math.max(Math.sqrt((x / (W + 0.6)) ** 2 + ((y - 7.6) / 6.2) ** 2 + (Math.max(0, -5 - z) / 9) ** 2) * 6 - 6, -(6.4 + r * 0.86) - z);
  const cavity = union(inner, both(lumen, near)), half = cut(hollowed(one, cavity), win), whole = rough(one, 0.35, 9, 4);
  const line = (z: number): V3[] => [-1, -0.5, 0, 0.5, 1].map((k): V3 => [k * (W + 0.5), 7.6 - 1.2 * k * k, z]);
  const lv = liverUp({ at: [16, -26, -8], front: -2 }), inside = (sd: Sdf): Sdf => (x, y, z) => sd(x, y, z) - 0.8;
  const layers: VolSpec["layers"] = [{ kind: "mucosa", in: (x, y, z) => Math.max(inside(cavity)(x, y, z), 6.6 - y + 0.4 * (z + 9)) }, { kind: "bileduct", in: (_x, y, z) => 9.6 - y - 0.25 * (z + 9) }, { kind: "mucosa", in: inside(union(cavity, win)) }, { kind: "gut" }];
  return {
    ...closeUpView(88, 104, [2, 2, -10], 0.24),
    volumes: [
      { ...backwall({ z: -58, rise: 40, w: 220, h: 190, kidneys: false, under: [{ along: [[14, 90, -62], [12, 30, -52], [10, -20, -54], [10, -90, -58]], r: 9, kind: "caval" }], seed: 4 }) },
      { ...organ.liver(lv), lo: [-120, 0, -100], hi: [116, 92, 0], h: 2.3 },
      { id: "stump", name: n("the bile duct, open end", "胆管断端"), solid: duct, lo: [-W - 24, 2, -52], hi: [W + 24, 66, 6], h: 0.95, critical: true, layers: [{ kind: "mucosa", in: (x, y, z) => inner(x, y, z) - 0.9 }, { kind: "bileduct" }] },
      { id: "limb", name: n("the loop of jejunum", "空肠袢"), solid: cut(gut, (x, y, z) => inner(x, y, z) - 2.2), lo: [-94, -66, -50], hi: [96, 14, 8], h: 1.5, layers: [{ kind: "gut", to: 2.8 }, { kind: "mucosa" }] },
      { id: "half", name: n("the back row of the join", "吻合口后壁"), solid: half, lo: [-94, -66, -52], hi: [96, 66, 8], h: 1.45, hidden: true, layers },
      { id: "whole", name: n("the join of duct and bowel", "胆肠吻合口"), solid: whole, lo: [-94, -66, -52], hi: [96, 66, 8], h: 1.45, hidden: true, layers: [{ kind: "bileduct", in: (_x, y, z) => 9.6 - y - 0.25 * (z + 9) }, { kind: "gut", to: 2.8 }, { kind: "mucosa" }] },
      { id: "meso", name: n("the mesentery of the loop", "空肠系膜"), solid: cut(fan(LIMB.slice(1, -1).map((q) => add(q, [0, -9, -3])), [[-56, -78, -44], [-20, -72, -46], [20, -72, -46], [58, -80, -44]], 3, 7, { lumps: 0.9, seed: 5, sag: [0, 0, 5] }), grow(gut, -1.5)), lo: [-68, -84, -52], hi: [70, -8, 0], h: 1.9, layers: [{ kind: "caul" }] },
      ...(o.volumes ?? []),
    ],
    tubes: [vessel("artery", ["the hepatic artery", "肝动脉"], "trunk", [[52, 8, -48], [34, 16, -40], [22, 28, -36], [16, 46, -40], [10, 62, -46]], 2.6, "artery", { critical: true }), ...(o.tubes ?? [])],
    slits: [
      { id: "entero", name: n("the opening in the jejunum, as wide as the duct", "与胆管等宽的空肠切口"), path: line(4).map((q): V3 => [q[0], 2.5, 6]), out: [0, 0.35, 1], depth: 4, max: 6.5, in: ["limb"], spring: 0.75 },
      { id: "back", name: n("the back row, duct to bowel", "吻合口后壁：胆管对空肠"), path: line(-14).map((q): V3 => [q[0] * 0.78, q[1], q[2]]), out: [0, 0, 1], depth: 1.6, max: 2.6, in: ["half"], open: true, thread: o.thread ?? "vicryl" },
      { id: "front", name: n("the front row, duct to bowel", "吻合口前壁：胆管对空肠"), path: line(6), out: [0, 0.3, 1], depth: 3, max: 4.5, in: ["whole"], open: true, thread: o.thread ?? "vicryl" },
      ...(o.shaped ? ([
        { id: "septum", name: n("the walls between the two ducts, to make one mouth", "两支胆管相邻管壁，整形为一个开口"), path: [[0, 21, 6], [0, 16.5, 6], [0, 12, 6]], out: [0, 0, 1], depth: 1.6, max: 2.2, in: ["stump"], open: true, thread: o.thread ?? "vicryl" },
        { id: "again", name: n("a second layer over the join, bowel to the tissue of the hilum", "吻合口外层加固：空肠浆肌层对肝门组织"), path: line(6).map((q): V3 => [q[0] * 1.1, q[1] - 5.5, 6]), out: [0, 0.25, 1], depth: 1.2, max: 1, in: ["whole"], thread: o.thread ?? "vicryl" },
      ] as SlitSpec[]) : []),
    ],
    ...(o.shaped ? { margins: [{ id: "trim", in: "stump", region: (_x: number, y: number, z: number) => y - 12.2 + 0.35 * (z + 9), lo: [-W - 14, 2, -22], hi: [W + 14, 20, 2], width: 1.6, name: n("the scarred rim of the ducts", "胆管断缘瘢痕组织") }] as FieldSpec["margins"] } : {}),
    props: [packAt("packL", [-74, -52, -10], 96, 50, { seed: 3, bow: 14 }), packAt("packR", [72, -56, -10], 100, 48, { seed: 6, bow: 14 }), deepBlade("blade", [-38, 46, 10], [-0.1, 1, 0], 44, 70), ...(o.props ?? [])],
    spots: { duct: [0, 10, -4], limb: [0, -6, 4], join: [0, 7, 3], bleed: [10, 18, -20], ...(o.spots ?? {}) }, lo: [-90, -64, -70], hi: [92, 66, 12],
  };
}
/** A drain laid under the liver, its tip behind the join, for the props of such a view. */
export const joinDrain = (name: [string, string]): PropSpec => ({ id: "drain", name: n(...name), model: "line", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 2.6, args: { mat: "white", stripe: "blue", holes: 12, along: [[-112, 2, 2], [-84, 14, -16], [-54, 24, -36], [-26, 20, -46], [0, 24, -48]] as V3[] } });
/** The goals of such a join, in the view called `view`. `first` runs as the view opens. */
export const bileJoinGoals = (view: string, o: { back?: number; front?: number; say?: Name } = {}): Goal[] => [
  { do: "cut", in: view, slit: "entero", tool: "bovie" },
  { do: "stitch", slit: "back", n: o.back ?? 5, first: (t) => { const f = t.field; f.show("stump", false); f.show("limb", false); f.show("half"); }, say: n("Sew the back row, mucosa to mucosa", "黏膜对黏膜缝合后壁") },
  { do: "stitch", slit: "front", n: o.front ?? 6, first: (t) => { const f = t.field; f.show("half", false); f.show("whole"); f.slit("back").stitches.length = 0; f.epoch++; }, say: o.say ?? n("Then the front row, square and even", "再缝合前壁，针距边距均匀") },
  { do: "look", spots: ["join"], s: 0.9, say: n("Look at the join: no tension, pink, no bile leaking", "检查吻合口：无张力，血运良好，无胆漏") },
];
/**
 * What is left of the pancreas joined to the side of a jejunal limb. The gland comes from the right of the picture, the
 * limb rises at the left. Wounds "back" and "front"; prop "stent" runs from the bowel into the duct.
 */
export function glandJoin(o: { props?: PropSpec[] } = {}): FieldSpec {
  const G: V3[] = [[92, 26, -50], [58, 16, -34], [28, 6, -19], [3, 1, -11]], LIMB: V3[] = [[-84, -66, -44], [-44, -44, -26], [-20, -20, -15], [-11, 3, -12], [-14, 24, -17], [-24, 38, -26]];
  const cutX = 5, gland = pancreas(G, (u) => 15.5 - 1.5 * u), stump = rough(cut(gland, (x, _y, z) => x - cutX + 0.35 * (z + 10)), 0.5, 5, 3), gut = rough(tube(LIMB, (u) => 13.2 * (1 + 0.04 * Math.sin(u * 30))), 0.7, 14, 5), pd: V3[] = [[40, 9, -22], [18, 3, -14], [-1, 0, -9]];
  const duct = tube(pd, 1.9), ring = tube(pd, 3.4), one = blend(4, gut, gland), win: Sdf = (x, y, z) => Math.max((Math.sqrt(((x - 3) / 5.6) ** 2 + ((y - 1) / 12.5) ** 2 + (Math.max(0, -4 - z) / 8) ** 2) - 1) * 5.6, -12.5 - z);
  const edge = (x: number, z: number, k = 1): V3[] => [-12, -6, 0, 6, 12].map((y): V3 => [x - 0.012 * y * y, 1 + y * k, z]), raw: Sdf = (x, y, z) => Math.max(gland(x, y, z) + 1.7, cutX - 2.2 - x), hole = blend(1, tube([[-9, 0, -8], [2, 0, -8]], 3), win);
  return {
    ...closeUpView(88, 104, [4, -4, -10], 0.2),
    volumes: [
      backwall({ z: -62, rise: 36, w: 230, h: 190, kidneys: false, under: [{ along: [[-28, 90, -66], [-22, 30, -58], [-16, -20, -58], [-14, -90, -60]], r: 8, kind: "caval" }, { along: [[2, 90, -72], [4, 0, -64], [6, -90, -66]], r: 8, kind: "trunk" }], bare: ellipsoid([24, 20, -56], [54, 34, 18]), seed: 7 }),
      { id: "stump", name: n("the pancreatic remnant", "残余胰腺"), solid: cut(stump, duct), lo: [-6, -20, -66], hi: [104, 46, 8], h: 1.25, critical: true, layers: [{ kind: "duct", in: ring }, { kind: "rawGland", in: (x, y, z) => x - cutX - 1.6 + 0.35 * (z + 10) }, { kind: "gland" }] },
      { id: "limb", name: n("the jejunal limb", "上提的空肠袢"), solid: gut, lo: [-102, -84, -62], hi: [8, 56, 8], h: 1.7, layers: [{ kind: "gut", to: 2.8 }, { kind: "mucosa" }] },
      { id: "half", name: n("the back row, gland to bowel", "胰肠吻合后壁"), solid: cut(one, union(win, duct, hole)), lo: [-102, -84, -66], hi: [104, 56, 8], h: 1.6, hidden: true, layers: [{ kind: "duct", in: ring }, { kind: "rawGland", in: raw }, { kind: "mucosa", in: (x, y, z) => Math.max(hole(x, y, z) - 1.6, x - cutX + 1.2) }, { kind: "gland", in: (x, y, z) => gland(x, y, z) - gut(x, y, z) }, { kind: "gut" }] },
      { id: "whole", name: n("the join of pancreas and bowel", "胰肠吻合口"), solid: rough(one, 0.4, 7, 2), lo: [-102, -84, -66], hi: [104, 56, 8], h: 1.6, hidden: true, layers: [{ kind: "gland", in: (x, y, z) => gland(x, y, z) - gut(x, y, z) }, { kind: "gut", to: 2.8 }, { kind: "mucosa" }] },
    ],
    tubes: [vessel("splenicA", ["the splenic artery", "脾动脉"], "trunk", [[4, 40, -60], [24, 34, -46], [44, 38, -46], [66, 44, -54], [100, 58, -66]], 3, "artery", { critical: true })],
    slits: [
      { id: "back", name: n("the back row: gland capsule to bowel wall", "后壁：胰腺被膜与空肠浆肌层"), path: edge(3, -14, 0.8), out: [0, 0, 1], depth: 1.5, max: 2.4, in: ["half"], open: true, thread: "prolene" },
      { id: "front", name: n("the front row: gland capsule to bowel wall", "前壁：胰腺被膜与空肠浆肌层"), path: edge(0.6, 6), out: [-0.1, 0, 1], depth: 3, max: 4.4, in: ["whole"], open: true, thread: "prolene" },
    ],
    props: [
      { id: "stent", name: n("the fine tube across the join, into the pancreatic duct", "胰管支架管"), model: "line", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 1.5, args: { along: [[-30, -14, 14], [-14, -4, 3], [-3, 0, -7], [10, 1.6, -11.5], [32, 7, -20]], mat: "clear", stripe: "blue" } },
      packAt("packR", [66, -48, -16], 110, 60, { seed: 2, bow: 14 }), packAt("packT", [-62, 46, -24], 84, 56, { seed: 8, bow: 12, up: [0.4, 1, 0] }), deepBlade("blade", [44, 52, 0], [0.1, 1, 0], 46, 60), ...(o.props ?? []),
    ],
    spots: { duct: [5, 0, -8], join: [4, 1, 2], limb: [-12, 4, 2], bleed: [30, 10, -8] }, lo: [-92, -66, -74], hi: [100, 62, 12],
  };
}
export const glandJoinGoals = (view: string): Goal[] => [
  { do: "stitch", in: view, slit: "back", n: 5, first: (t) => { const f = t.field; f.show("stump", false); f.show("limb", false); f.show("half"); } },
  { do: "thread", prop: "stent", tool: "forceps", route: "stent", from: 0.2, to: 1, tol: 0.1, say: n("Pass a fine tube from the bowel into the pancreatic duct", "经空肠切口将细支架管送入主胰管") },
  { do: "stitch", slit: "front", n: 6, first: (t) => { const f = t.field; f.show("half", false); f.show("stent", false); f.show("whole"); f.slit("back").stitches.length = 0; f.epoch++; } },
  { do: "look", spots: ["join"], s: 0.9, say: n("Look at the join: gland and bowel lie flat together, no juice leaking", "检查胰肠吻合口：对合平整，无渗漏") },
];

/** Jejunum below the colon, where the limb is made (`limb` staples at u = 0.36) and the bowel joined again, end to side: "foot" is the wound to sew. */
export function loopView(o: { props?: PropSpec[] } = {}): FieldSpec {
  const f = opened({ w: 200, h: 156, size: 170, see: 176, packs: [[20, 160]], blades: [[182, 40, 34], [-2, 40, 34], [-90, 44, 30]] }), J: V3[] = [[40, 66, -58], [14, 54, -38], [-22, 44, -26], [-52, 22, -22], [-44, -8, -20], [-10, -14, -18], [28, -8, -20], [56, -26, -24], [44, -54, -34], [8, -66, -44]];
  const under = union(...[[[-20, 66, -70], 150, 46, 3, 4], [[10, -46, -66], 170, 64, 3, 6]].map(([c, w, h, k, sd]) => { const pts: V3[] = Array.from({ length: (k as number) * 4 }, (_, i): V3 => { const row = Math.floor(i / 4), q = [-1, -0.35, 0.35, 1][i % 4] * (row % 2 ? -1 : 1), C = c as V3; return [C[0] + (q * (w as number)) / 2, C[1] - (h as number) / 2 + ((h as number) * (row + 0.5)) / (k as number) + 5 * noise3(i, sd as number, 0), C[2] + 6 * noise3(i, 4, sd as number)]; }); return rough(tube(pts, 14), 1, 16, sd as number); }));
  const root: V3[] = [[36, 34, -56], [20, 24, -52], [6, 14, -50], [0, 8, -50], [4, 2, -50], [14, 0, -50], [26, 6, -52]], jr = gutR(13.5), jej = tube(J, jr);
  const fanS = cut(fan(J.slice(1, 8).map((q): V3 => [q[0] * 0.92, q[1] * 0.92, q[2] - 5]), root, 3, 8, { lumps: 1, seed: 7 }), grow(jej, -1.6));
  // up goes the limb, and its foot takes the short end
  const LIMB: V3[] = [[-96, 74, -30], [-60, 56, -24], [-44, 24, -20], [-34, -8, -18], [-4, -20, -17], [30, -12, -20], [56, -28, -24], [44, -56, -34], [8, -68, -44]], END: V3[] = [[40, 66, -58], [22, 50, -36], [6, 28, -24], [-2, 6, -18], [-3, -8, -15]];
  const joined = rough(blend(4, tube(LIMB, jr), tube(END, 12.5)), 0.7, 14, 3);
  return {
    ...f,
    volumes: [
      f.wall, backwall({ z: -88, kidneys: false, w: 220, h: 180 }),
      { id: "loops", name: n("the other loops of small bowel", "其余小肠袢"), solid: under, lo: [-108, -90, -92], hi: [108, 96, -40], h: 2.3, critical: true, layers: [{ kind: "gut", to: 2.6 }, { kind: "mucosa" }] },
      { id: "mesentery", name: n("its mesentery", "空肠系膜"), solid: fanS, lo: [-58, -34, -62], hi: [60, 62, -10], h: 1.9, layers: [{ kind: "caul" }] },
      { id: "joined", name: n("the limb with the bowel joined to its foot", "肠袢及空肠空肠吻合口"), solid: joined, lo: [-108, -86, -74], hi: [76, 92, 2], h: 1.9, hidden: true, layers: [{ kind: "gut", to: 2.8 }, { kind: "mucosa" }] },
    ],
    tubes: [vessel("jejunum", ["the jejunum", "空肠"], "gut", J, jr, "bowel"), ...[[[8, 10, -46], [-14, 16, -34], [-36, 18, -27]], [[10, 20, -47], [-2, 32, -36], [-16, 40, -31]], [[12, 4, -46], [14, -6, -34], [16, -10, -28]]].map((pts, i) => vessel(`arcade${i}`, [`jejunal vessel ${i + 1}`, `空肠血管${i + 1}`], "trunk", pts as V3[], 1.6, "artery"))],
    slits: [{ id: "foot", name: n("the join at the foot of the limb", "空肠空肠吻合口"), path: [[-17, -3, -10], [-10, 3.5, -4], [-2, 5, -2], [6, 2, -4], [13, -5, -9]], out: [0, 0.3, 1], depth: 3.4, max: 6, in: ["joined"], open: true, thread: "vicryl" }],
    regions: { nick: { in: "mesentery", region: (x, y, z) => Math.max(fanS(x, y, z) - 1.2, Math.abs(y - 28 - 0.42 * x) - 4.4, 2 - x - 60), lo: [-56, -10, -60], hi: [30, 48, -12], name: n("the mesentery, in a line beside its arcade", "沿血管弓离断系膜") } },
    props: [...f.gear, ...(o.props ?? [])], spots: { measure: [-46, 8, -8], foot: [-2, 0, -2], treitz: [30, 60, -40] },
  };
}
export const loopGoals = (view = "loop"): Goal[] => [
  { do: "eat", in: view, region: "nick", tool: "harmonic", share: 0.55 },
  { do: "staple", tube: "jejunum", at: 0.36, say: n("Staple across the jejunum below the duodenojejunal bend: the lower end will go up as the limb", "于屈氏韧带远侧横断空肠，远端作为上提肠袢") },
  { do: "stitch", slit: "foot", n: 8, first: (t) => { const f = t.field; f.show("jejunum", false); f.show("mesentery", false); for (const i of [0, 1, 2]) f.show(`arcade${i}`, false); f.show("joined"); }, say: n("Sew the short end into the limb about 45 cm down, end to side", "距上提端约45 cm处行空肠空肠端侧吻合") },
];

/* ---------------- the skin over it all ---------------- */

/** The belly from outside: rib edge, navel, and a planned cut along `path` (x, y, mm; navel at 0, 0; up is the head). Old scars are drawn in. */
export function abdomen(o: { path: [number, number][]; id?: string; name?: [string, string]; fat?: number; size?: number; target?: [number, number]; max?: number; scars?: [number, number][][]; thread?: SlitSpec["thread"]; bulge?: number; w?: number; h?: number; see?: number; extra?: { slits?: SlitSpec[]; props?: PropSpec[]; spots?: Record<string, V3>; volumes?: VolSpec[]; tubes?: TubeSpec[]; margins?: FieldSpec["margins"]; regions?: FieldSpec["regions"] }; round?: (x: number, y: number) => number }): FieldSpec & { top: (x: number, y: number) => number } {
  const fat = o.fat ?? 17, [cx, cy] = o.target ?? [0, 40], w = o.w ?? 300, h = o.h ?? 250, size = o.size ?? 200, see = o.see ?? h * 0.8, far = see / (2 * Math.tan((11 * Math.PI) / 180));
  const top = (x: number, y: number): number => {
    let z = (o.bulge ?? 8) * Math.exp(-((x / 130) ** 2) - (((y - 10) / 150) ** 2)) - 0.0009 * x * x - 0.00028 * y * y;
    const rib = y - (124 - 0.62 * Math.abs(x) - 0.0010 * x * x);
    z += 3.4 / (1 + Math.exp(-rib / 7)) - 1.4 * Math.exp(-((x / 11) ** 2)) * clamp((y - 8) / 30, 0, 1) * clamp((150 - y) / 40, 0, 1);
    z -= 8.5 * Math.exp(-((x / 6.4) ** 2) - ((y / 8) ** 2)) - 1.9 * Math.exp(-(((Math.hypot(x, y * 0.85) - 12) / 4.4) ** 2));
    return z + (o.round ? o.round(x, y) : 0) - underDrape((x - cx) / (w / 2 - 12), (y - cy) / (h / 2 - 12));
  };
  const deep = fat + 26, solid: Sdf = rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - deep) * 0.9, 0.3, 11, 4), at = (x: number, y: number): V3 => [x, y, top(x, y)];
  const scar = (o.scars ?? []).map((q): Sdf => { const c = tube(q.map(([x, y]) => at(x, y)), 1.9); return (x, y, z) => c(x, y, z) + 0.7 * noise3(x * 0.25, y * 0.25, 3); });
  return {
    top, view: "open", size, camera: { at: [cx, cy - far * 0.22, far], target: [cx, cy, 0], up: [0, 1, 0], fov: 22 },
    volumes: [{ id: "skin", name: n("the abdominal wall", "腹壁"), solid, lo: [cx - w / 2, cy - h / 2, -deep - 36], hi: [cx + w / 2, cy + h / 2, (o.bulge ?? 8) + 8], h: 2.2, layers: [...scar.map((s) => ({ kind: "scar", in: both(s, rind(solid, 2.6)) })), { kind: "skin", in: rind(solid, 2.6) }, { kind: "fat", in: (x, y, z) => top(x, y) - z - fat }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - fat - 2.6 }, { kind: "muscle", in: (x, y, z) => top(x, y) - z - fat - 6.6 }, { kind: "caul" }] }, ...(o.extra?.volumes ?? [])],
    slits: [{ id: "wound", name: n(...(o.name ?? ["the incision", "切口"])), path: o.path.map(([x, y]) => at(x, y)), out: [0, 0, 1], depth: fat + 8, max: o.max ?? 62, in: ["skin"], thread: o.thread ?? "staples", spring: 0.2 }, ...(o.extra?.slits ?? [])],
    tubes: o.extra?.tubes, props: o.extra?.props, margins: o.extra?.margins, regions: o.extra?.regions, spots: { navel: at(0, 0), ...(o.extra?.spots ?? {}) },
    drape: { shape: "slot", w: w - 24, h: h - 24, z: -6 }, breathes: [0, 0, 1.4], lo: [cx - w / 2, cy - h / 2, -deep - 14], hi: [cx + w / 2, cy + h / 2, 16],
  };
}
/** The way of a midline cut past the navel, from `a` down to `b`: a slow bend, since the skin tears where it turns sharply. */
export const roundNavel = (a: number, b: number): [number, number][] => [a, ...[78, 58, 40, 22, 6, -10, -26, -44, -62, -80].filter((y) => y < a - 9 && y > b + 9), b].map((y) => [-11 * Math.exp(-((Math.abs(y) / 34) ** 2.4)), y]);
/** Skin with the knife, the deep layers with diathermy, bleeding points, then the edges apart. */
export const goIn = (say?: Name, o: { slit?: string; in?: string } = {}): Goal[] => [
  { do: "cut", in: o.in ?? "skin", slit: o.slit ?? "wound", to: 4, ...(say ? { say } : {}) },
  { do: "cut", slit: o.slit ?? "wound", tool: "bovie", say: n("Go on through fat and fascia with diathermy, into the belly", "电刀逐层切开皮下脂肪与筋膜，进入腹腔") },
  { do: "seal" }, { do: "open", slit: o.slit ?? "wound" },
];
/** Count, then the wall in layers. */
export const goOut = (stitches = 11, o: { slit?: string; in?: string; staples?: boolean } = {}): Goal[] => [
  { do: "press", label: n("Swabs, needles and instruments: count correct", "纱布、缝针、器械清点无误"), cue: "tick" },
  { do: "hold", in: o.in ?? "skin", at: o.slit ?? "wound", tool: "needle", s: 2.2, of: n("the fascia, from end to end: a running stitch in small bites, five millimetres back and five on", "筋膜层：自一端至另一端小针距连续缝合，边距与针距各约5 mm"), first: (t) => { t.field.slit(o.slit ?? "wound").want *= 0.55; } },
  { do: "stitch", slit: o.slit ?? "wound", n: stitches, tool: o.staples ? "skin-stapler" : undefined, say: o.staples ? n("Staple the skin", "用皮肤缝合器钉合皮肤") : undefined },
];
export type { Goal, Name, SlitSpec, Theatre };
export { apron, fan, gallbladder, nodeFat, patches, strands, wave, colon, fbm3, cut, both, blend, capsule, ellipsoid, grow, rind, rough, sphere, tube, union, dist, dot, lerp3, mad, ball, lathe, plate, ringOf, rod };

/** Lower spine and pelvis for the X-ray screen, the vertebrae as a thin hard shell and what it holds, the flat bones (`plates`) whole: L1 to L5 (each 34 mm on the last, L4 at y ≈ 0), sacrum, hip bones with their crests, sockets and rings, heads of the thigh bones. */
export function lowSkeleton(z = -58): { shell: Sdf; core: Sdf; plates: Sdf } {
  const box = (at: V3, r: V3, e: number): Sdf => (x, y, q) => { const a = Math.max(Math.abs(x - at[0]) - r[0] + e, 0), b = Math.max(Math.abs(y - at[1]) - r[1] + e, 0), c = Math.max(Math.abs(q - at[2]) - r[2] + e, 0); return Math.hypot(a, b, c) - e + Math.min(0, Math.max(Math.abs(x - at[0]) - r[0], Math.abs(y - at[1]) - r[1], Math.abs(q - at[2]) - r[2]) + e); };
  const bodies: Sdf[] = [], arches: Sdf[] = [];
  for (let i = 0; i < 5; i++) {
    const y = -34 + i * 35, b = box([0, y, z], [23 - i * 0.7, 13.6, 16], 3.4);
    bodies.push((x, Y, q) => b(x * (1 + 0.13 * (1 - Math.min(1, ((Y - y) / 13) ** 2))), Y, q));
    for (const k of [-1, 1]) arches.push(capsule([k * 13, y + 3, z - 14], [k * 13, y + 3, z - 25], 4.6), capsule([k * 14, y + 14, z - 27], [k * 15, y - 16, z - 28], 4, 5), capsule([k * 19, y + 3, z - 20], [k * 40, y + 5 + k, z - 22], 4, 2.6));
    arches.push(capsule([0, y - 1, z - 28], [0, y - 13, z - 34], 2.8, 4.4));
  }
  const wing = (k: 1 | -1): Sdf[] => {
    const blade: Sdf = (x, y, q) => { const X = k * x, e = (Math.hypot((X - 78) / 48, (y + 62) / 46) - 1) * 46, flare = z + 6 + 0.35 * (X - 70); return Math.max(e, Math.abs(q - flare) - 2.6 - 3.2 * smooth(-9, 0, e), 34 - X + 0.25 * (y + 60)); };
    const sock = ellipsoid([k * 86, -112, z + 12], [29, 27, 25]), cup = ellipsoid([k * 88, -115, z + 14], [23.5, 23.5, 23.5]);
    return [cut(blend(7, blade, sock), cup), ellipsoid([k * 88, -115, z + 14], [21.5, 21.5, 21.5]), capsule([k * 98, -122, z + 14], [k * 124, -140, z + 12], 13, 15), tube([[k * 66, -112, z + 18], [k * 40, -122, z + 34], [k * 12, -134, z + 42], [k * 11, -150, z + 38]], 7), tube([[k * 60, -118, z - 8], [k * 56, -142, z - 6]], 9)];
  };
  const sacrum: Sdf = rough(cut((x, y, q) => { const t = clamp((-50 - y) / 66, 0, 1), half = 50 - 40 * t ** 0.8 + 1.6 * Math.cos(y * 0.36), bow = z - 8 - 15 * Math.sin(t * 1.9); return Math.max((Math.abs(x) - half) * 0.8, y + 50 - 6 * Math.exp(-((x / 16) ** 2)), -118 - y, Math.abs(q - bow) - 13 + 7 * t); }, union(...[-68, -84, -98].flatMap((y, i) => [-1, 1].map((k) => ellipsoid([k * (19 - i * 3.4), y, z - 20], [4.6 - i * 0.6, 3.6, 60]))))), 1.2, 14, 3);
  const all = union(...bodies, ...arches), core = grow(all, -2.1);
  return { shell: cut(all, core), core, plates: rough(union(...wing(1), ...wing(-1), sacrum), 0.9, 11, 5) };
}
