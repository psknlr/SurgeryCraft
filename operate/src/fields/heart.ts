/**
 * The open chest and the heart. Units mm, adult size; `small(field, k)` makes the same thing in a child's size.
 * x to the patient's left, y towards the head, z out of the chest (skin at z ≈ 0). The surgeon stands on the patient's right,
 * so the picture has the head to its left and the patient's left side at its top (camera.up = +x).
 */
import type { FieldSpec, Name, PropSpec, SlitSpec, VolSpec } from "../core/field.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { clamp, Curve, type V3 } from "../core/vec.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { MATS, type Mat, type Part } from "../view/instruments.ts";
import type { Shape } from "../view/gl.ts";
import { addProp } from "../view/props.ts";
import { ball, bar, block, join, lathe, plate, put, ringOf, rod, sheet } from "../view/shape.ts";
import { n } from "../cases/book.ts";
import { fatty } from "./parts.ts";
import { bed } from "./pocket.ts";

/* ---------------- tissues, materials, instruments ---------------- */

addTissue("epicardium", "heart", { a: [0.235, 0.050, 0.036], b: [0.375, 0.128, 0.080], c: [0.30, 0.02, 0.03], under: [0.62, 0.13, 0.08], thin: 0.32, vessels: 0.62, sheet: 40, size: 4.2, relief: [0.05, 0.05, 0.02], ooze: 5 });
addTissue("atrium", "heart", { a: [0.25, 0.070, 0.066], b: [0.40, 0.165, 0.135], c: [0.22, 0.02, 0.035], pattern: 0, vessels: 0.55, sheet: 30, size: 3, relief: [0.09, 0.08, 0.02], thin: 0.5, ooze: 3 });
addTissue("aortic", "artery", { a: [0.52, 0.27, 0.19], b: [0.62, 0.41, 0.31], c: [0.46, 0.05, 0.045], under: [0.85, 0.28, 0.16], vessels: 0.5, sheet: 26, size: 1.3, relief: [0.03, 0.04, 0.02], rough: 0.4, ooze: 1.2 });
addTissue("pulmonary", "artery", { a: [0.44, 0.19, 0.17], b: [0.57, 0.33, 0.28], c: [0.34, 0.035, 0.05], under: [0.7, 0.2, 0.2], vessels: 0.45, sheet: 30, size: 1.4, relief: [0.04, 0.05, 0.02], ooze: 1.2 });
addTissue("caval", "vein", { a: [0.17, 0.085, 0.13], b: [0.31, 0.17, 0.215], under: [0.42, 0.12, 0.25], relief: [0.05, 0.05, 0.02], ooze: 1.2 });
addTissue("epifat", "fat", { a: [0.363, 0.193, 0.055], b: [0.686, 0.512, 0.160], size: 3.6, relief: [0.16, 0.07, 0.02], ooze: 0.3 });
addTissue("coronary", "artery", { a: [0.40, 0.060, 0.045], b: [0.52, 0.13, 0.09], ooze: 6 });
addTissue("cardiacVein", "vein", { a: [0.13, 0.045, 0.085], b: [0.22, 0.085, 0.13], ooze: 3 });
addTissue("cavityWall", "endocardium", { a: [0.44, 0.120, 0.090], b: [0.57, 0.245, 0.185], under: [0.8, 0.2, 0.12], thin: 0.45, vessels: 0.2, sheet: 34, relief: [0.09, 0.08, 0.02], ooze: 1.2 });
addTissue("cavityMuscle", "heart", { a: [0.30, 0.050, 0.036], b: [0.45, 0.125, 0.085], pattern: 2, size: 2.4, vessels: 0, relief: [0.05, 0.10, 0.02], ooze: 1.5 });
addTissue("septumFossa", "endocardium", { a: [0.50, 0.21, 0.165], b: [0.62, 0.34, 0.27], under: [0.8, 0.3, 0.2], thin: 0.75, vessels: 0.35, sheet: 20, relief: [0.03, 0.04, 0.02], ooze: 0.8 });
addTissue("leaflet", "valve", { a: [0.47, 0.29, 0.20], b: [0.60, 0.44, 0.33], pattern: 0, size: 2.4, vessels: 0.18, sheet: 14, under: [0.9, 0.45, 0.28], thin: 0.7, relief: [0.02, 0.04, 0.02], hard: "soft", ooze: 0.1 });
addTissue("leafletCalcium", "calcium", { a: [0.48, 0.37, 0.22], b: [0.62, 0.53, 0.36], c: [0.34, 0.20, 0.10], pattern: 0, size: 2, relief: [0.10, 0.16, 0.07], rough: 0.6, wet: 0.55, ooze: 0 });
addTissue("ownPericardium", "pericardium", { a: [0.50, 0.33, 0.25], b: [0.62, 0.46, 0.36], c: [0.40, 0.03, 0.03], vessels: 0.5, relief: [0.03, 0.05, 0.02] });
addTissue("tannedPericardium", "pericardium", { a: [0.52, 0.42, 0.26], b: [0.62, 0.53, 0.36], under: [0.8, 0.6, 0.35], vessels: 0, thin: 0.4, relief: [0.02, 0.05, 0.03], ooze: 0 });
addTissue("presternal", "periosteum", { a: [0.46, 0.21, 0.15], b: [0.62, 0.42, 0.31], pattern: 2, size: 1.6, vessels: 0.5 });
addTissue("thymus", "thyroid", { a: [0.42, 0.21, 0.155], b: [0.56, 0.34, 0.255], c: [0.40, 0.04, 0.04], under: [0.8, 0.3, 0.2], size: 4.5, vessels: 0.5, sheet: 26, relief: [0.16, 0.07, 0.02], ooze: 0.6 });
addTissue("marrowBone", "cancellous", { a: [0.36, 0.075, 0.048], b: [0.52, 0.21, 0.13], c: [0.24, 0.02, 0.014], ooze: 2.2 });
const M = MATS as Record<string, (typeof MATS)[Mat]>;
M.bloodA = { c: [0.34, 0.012, 0.010], metal: 0, rough: 0.16, coat: 0.9 };
M.bloodV = { c: [0.115, 0.006, 0.014], metal: 0, rough: 0.16, coat: 0.9 };
M.rubber = { c: [0.36, 0.045, 0.030], metal: 0, rough: 0.55, coat: 0.25 };
M.felt = { c: [0.66, 0.65, 0.61], metal: 0, rough: 0.9, coat: 0 };
M.dacron = { c: [0.58, 0.59, 0.57], metal: 0, rough: 0.75, coat: 0.08 };
M.tissueValve = { c: [0.60, 0.47, 0.30], metal: 0, rough: 0.38, coat: 0.6 };
M.pericard = { c: [0.54, 0.395, 0.285], metal: 0, rough: 0.62, coat: 0.16 };
M.tubing = { c: [0.30, 0.34, 0.36], metal: 0, rough: 0.1, coat: 1, alpha: 0.13 };
M.blade = { c: [0.20, 0.203, 0.212], metal: 1, rough: 0.42, coat: 0, brush: 0.8 };
const mat = (s: string): Mat => s as Mat;
addTool("sternotome", "scalpel", "Sternal saw", "胸骨锯", { model: "saw", sound: "saw", r: 1.2, takes: ["bone", "tough", "soft"] });
addTool("coring-knife", "scalpel", "Coring knife", "环形打孔刀", { model: "trephine", r: 1.6, takes: ["soft", "tough"], work: "energy", sound: "slice", dry: 0.5, speed: 9 });
addTool("dilator", "probe", "Hegar dilator", "Hegar扩张器", { model: "hegar" });

/* ---------------- things put in ---------------- */

const P = (s: Shape, m: string, o: Partial<Part> = {}): Part => ({ s, m: mat(m), ...o });
const num = (a: Record<string, unknown>, k: string, d: number): number => (typeof a[k] === "number" ? (a[k] as number) : d);
/** A bypass or suction line: clear wire-wound tube with what runs in it. `along` from its tip outwards, about its place. */
addProp("line", (S, a) => {
  const c = new Curve(a.along as V3[], 12), rings = Math.max(24, Math.round(c.length / S)), wind = Math.round(num(a, "wound", 0.5) * c.length / (S * 0.55)), parts: Part[] = [P(bar(c, S * 0.80, { seg: 14, rings }), (a.blood as string) ?? "bloodV"), P(bar(c, S, { seg: 18, rings }), "tubing")];
  if (wind > 2) {
    const pts: V3[] = [];
    for (let i = 0; i <= wind * 10; i++) {
      const u = 0.02 + (num(a, "wound", 0.5) * i) / (wind * 10), p = c.at(u), t = c.tangent(u), s0: V3 = Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], b: V3 = [t[1] * s0[2] - t[2] * s0[1], t[2] * s0[0] - t[0] * s0[2], t[0] * s0[1] - t[1] * s0[0]], l = Math.hypot(...b), bb: V3 = [b[0] / l, b[1] / l, b[2] / l], q: V3 = [bb[1] * t[2] - bb[2] * t[1], bb[2] * t[0] - bb[0] * t[2], bb[0] * t[1] - bb[1] * t[0]], w = i * 0.6283, x = Math.cos(w) * S * 0.88, y = Math.sin(w) * S * 0.88;
      pts.push([p[0] + bb[0] * x + q[0] * y, p[1] + bb[1] * x + q[1] * y, p[2] + bb[2] * x + q[2] * y]);
    }
    parts.push(P(bar(pts, S * 0.05, { seg: 4, rings: wind * 10 }), "steel"));
  }
  if (a.tip) parts.push(P(put(ringOf(S * 1.18, S * 0.2, 28), [0, 0, 0]), a.tip as string));
  return { parts };
});
/** Purse-string round a cannula site, with its rubber snare standing up. */
addProp("purse", (S, a) => {
  const bites = Array.from({ length: 9 }, (_, i) => { const t = (i / 9) * 2 * Math.PI, u = t + 0.42; return bar([[Math.cos(t) * S, Math.sin(t) * S, -S * 0.06], [Math.cos((t + u) / 2) * S * 1.02, Math.sin((t + u) / 2) * S * 1.02, S * 0.10], [Math.cos(u) * S, Math.sin(u) * S, -S * 0.06]], S * 0.045, { seg: 6 }); });
  const L = num(a, "snare", S * 4.5), lean = (a.lean as V3) ?? [0.5, 0.2, 1], e: V3 = [lean[0] * L, lean[1] * L, lean[2] * L], at: V3 = [Math.sign(lean[0]) * S * 0.95, 0, 0];
  return { parts: [P(join(...bites), "thread"), ...(a.bare ? [] : [P(bar([at, [at[0] + e[0] * 0.5, e[1] * 0.5, e[2] * 0.6], [at[0] + e[0], e[1], e[2]]], S * 0.2, { seg: 14 }), "rubber"), P(bar([[at[0] + e[0], e[1], e[2]], [at[0] + e[0] * 1.2, e[1] * 1.3, e[2] * 1.12], [at[0] + e[0] * 1.5, e[1] * 1.9, e[2] * 0.9]], S * 0.045, { seg: 6 }), "thread")])] };
});
/** A tape round a great vein, run through a rubber snare; with phase it is drawn tight. */
addProp("tape", (S, a, phase) => { const L = num(a, "snare", S * 4), l = (a.lean as V3) ?? [0.2, 0.2, 1], k = 1 - 0.22 * clamp(phase, 0, 1), at: V3 = [0, 0, S], e: V3 = [l[0] * L, l[1] * L, S + l[2] * L]; return { parts: [P(put(ringOf(S * 1.06, S * 0.085, 40), [0, 0, 0], [1.5708, 0, 0], [k, 1, k]), "felt"), P(bar([at, [(at[0] + e[0]) / 2 + S * 0.1, (at[1] + e[1]) / 2, (at[2] + e[2]) / 2 + S * 0.2], e], S * 0.23, { seg: 14 }), "rubber"), P(bar([e, [e[0] * 1.15, e[1] * 1.3, e[2] * 1.14], [e[0] * 1.4, e[1] * 1.9 + S * 0.6, e[2] * 1.02]], S * 0.08, { seg: 6 }), "felt")], live: 0.2 }; });
/** A soft drain, or pacing wires with their needles gone and the coil sewn to the muscle. */
addProp("chest-drain", (S, a) => { const c = new Curve(a.along as V3[], 12); return { parts: [P(bar(c, S, { seg: 18, rings: 90 }), "white"), P(join(...Array.from({ length: 7 }, (_, i) => { const q = c.at(0.04 + i * 0.05); return put(ball(S * 0.36, 10), [q[0], q[1], q[2] + S * 0.8]); })), "black"), P(bar(Array.from({ length: 12 }, (_, i) => { const q = c.at(i / 11); return [q[0], q[1], q[2] + S * 0.98] as V3; }), S * 0.10, { seg: 5 }), "blue")] }; });
/** A long clamp across a great vessel: jaws along x, one above and one below it (`gap` from the middle), shafts rising away to its rings. */
addProp("cross-clamp", (S, a) => {
  const g = num(a, "gap", S * 0.13), way = num(a, "way", 1), jaw = (s: number): Shape => bar([[-S * 0.66, 0, s * g * 0.9], [-S * 0.2, 0, s * g], [S * 0.3, 0, s * g], [S * 0.62, 0, s * g * 1.05 + S * 0.03], [S * 0.92, way * S * 0.03, s * g * 0.8 + S * 0.20]], (u) => S * (0.05 + 0.035 * u), { seg: 16, flat: 0.62, up: [0, 0, 1], rings: 44 });
  const shaft = (s: number): Shape => bar([[S * 0.90, way * S * 0.03, s * g * 0.8 + S * 0.19], [S * 1.06, way * S * 0.05, S * 0.34], [S * 1.5, way * S * 0.22 + s * S * 0.09, S * 0.86 - s * S * 0.03], [S * 2.0, way * S * 0.42 + s * S * 0.17, S * 1.22 - s * S * 0.05], [S * 2.5, way * S * 0.58 + s * S * 0.21, S * 1.36 - s * S * 0.05]], S * 0.06, { seg: 14, flat: 0.75, rings: 50 });
  const teeth = [-1, 1].map((s) => join(...Array.from({ length: 18 }, (_, i) => put(block(S * 0.016, S * 0.09, S * 0.02), [-S * 0.6 + i * S * 0.062, 0, s * (g - S * 0.042)]))));
  return { parts: [P(join(jaw(1), jaw(-1), shaft(1), shaft(-1), put(rod(S * 0.085, -S * 0.1, S * 0.1, 20), [S * 1.06, way * S * 0.05, S * 0.34], [0.5, 0.7, 0])), "steel"), P(join(...teeth), "dark"), P(join(...[-1, 1].map((s) => put(ringOf(S * 0.16, S * 0.045, 30), [S * 2.66, way * S * 0.62 + s * S * 0.30, S * 1.40 - s * S * 0.05], [0.1, -0.3, 0]))), "steel")], sink: S * 0.25 };
});
/** The chest spreader: rack at the foot end, an arm down each side, blades over the cut bone. `w`, `h` half the opening. */
addProp("spreader", (S, a) => {
  const w = num(a, "w", 56), h = num(a, "h", 92), y0 = -h - S * 0.42, z = S * 0.30, arm = (s: number): Shape => join(bar([[s * (w + S * 0.18), y0, z], [s * (w + S * 0.30), y0 + S * 0.5, z + 1], [s * (w + S * 0.24), -h * 0.30, z], [s * (w + S * 0.15), h * 0.28, z * 0.9]], S * 0.075, { seg: 16, flat: 1.5, up: [0, 0, 1], rings: 40 }));
  const blade = (s: number, y: number): Shape => sheet((u, v) => { const t = v, x = t < 0.35 ? S * 0.20 * (1 - t / 0.35) : 0, zz = t < 0.35 ? z * 0.6 + Math.sin((t / 0.35) * 1.57) * 0 + S * 0.06 : z * 0.6 + S * 0.06 - (t - 0.35) * S * 1.15; return [s * (w - S * 0.03 + x + 1.2 * Math.sin(u * Math.PI) * 0), y + (u - 0.5) * S * 0.95 * (1 - 0.12 * t), zz - Math.abs(u - 0.5) ** 3 * S * 0.5]; }, 14, 18, 0.7);
  const back = (s: number, y: number): Shape => put(blade(s, y), [s * S * 0.045, 0, S * 0.02]);
  const teeth = join(...Array.from({ length: 26 }, (_, i) => put(block(S * 0.05, S * 0.05, S * 0.10), [-w * 0.95 + (i / 25) * w * 1.9, y0 + S * 0.13, z])));
  return { parts: [P(join(arm(-1), arm(1)), "satin"), P(join(...[-1, 1].flatMap((s) => [-h * 0.42, h * 0.20].flatMap((y) => [blade(s, y), back(s, y)]))), "blade"), P(join(put(block(w * 2 + S * 0.9, S * 0.22, S * 0.13, S * 0.02), [0, y0, z])), "steel"), P(teeth, "steel"), P(join(put(block(S * 0.42, S * 0.42, S * 0.30, S * 0.05), [w + S * 0.16, y0, z]), put(rod(S * 0.07, 0, S * 0.42, 16), [w + S * 0.16, y0, z + S * 0.1]), put(rod(S * 0.055, -S * 0.36, S * 0.36, 16), [w + S * 0.16, y0, z + S * 0.52], [0, 1.57, 0.5])), "steel")] };
});
/** Threads: each a line of points (`n` to a line, given one after another in `along`), as stays that hold an edge up. */
addProp("threads", (S, a) => { const p = a.along as V3[], k = num(a, "count", 3), o: Shape[] = []; for (let i = 0; i + k <= p.length; i += k) o.push(bar(p.slice(i, i + k), S, { seg: 6, rings: 16 })); return { parts: [P(join(...o), (a.mat as string) ?? "thread")] }; });
/** A stented porcine or pericardial valve, posts along +z. `open` 0–1 how far its leaflets part. */
addProp("bioprosthesis", (S, a, phase) => {
  const R = S * 0.5, H = S * 0.46, open = num(a, "open", 0.12), cuff = Array.from({ length: 61 }, (_, i) => { const t = (i / 60) * 2 * Math.PI, w = Math.cos(3 * t); return [Math.cos(t) * R * 0.98, Math.sin(t) * R * 0.98, S * 0.03 - 0.012 * S * w] as V3; });
  const post = (t: number): number => { const k = Math.abs(((t / 2.0944 + 0.5) % 1 + 1) % 1 - 0.5) * 2; return H * (0.20 + 0.80 * Math.max(0, 1 - k * 2.1) ** 0.8 + 0.10 * k); };
  const stent = sheet((u, v) => { const t = u * 2 * Math.PI, r = R * (0.80 - 0.03 * v); return [Math.cos(t) * r, Math.sin(t) * r, v * post(t)]; }, 120, 10), inner = sheet((u, v) => { const t = u * 2 * Math.PI, r = R * (0.75 - 0.03 * v); return [Math.cos(t) * r, Math.sin(t) * r, v * post(t)]; }, 120, 10), lip = sheet((u, v) => { const t = u * 2 * Math.PI, r = R * (0.72 + 0.05 * v); return [Math.cos(t) * r, Math.sin(t) * r, post(t) + Math.sin(v * Math.PI) * S * 0.008]; }, 120, 4);
  // three cusps: fixed along the scallop, free edge from post to post sagging to the middle
  const cusp = (k: number): Shape => sheet((u, v) => { const t0 = k * 2.0944 + u * 2.0944, r0 = R * 0.745, z0 = post(t0) * 0.96, m = k * 2.0944 + 1.0472, s = (u - 0.5) * 2, e0 = (1 - Math.abs(s)), A = k * 2.0944, B = A + 2.0944, q = u < 0.5 ? A : B, f = e0, ex = Math.cos(q) * r0 * (1 - f) + Math.cos(m) * r0 * open * f, ey = Math.sin(q) * r0 * (1 - f) + Math.sin(m) * r0 * open * f, ez = H * (0.94 - 0.30 * Math.sin(f * 1.57) + 0.02), x0 = Math.cos(t0) * r0, y0 = Math.sin(t0) * r0, sag = Math.sin(v * Math.PI) * S * 0.10 * Math.sin(u * Math.PI); return [x0 + (ex - x0) * v, y0 + (ey - y0) * v, z0 + (ez - z0) * v - sag]; }, 26, 14);
  const stitches = join(...Array.from({ length: 30 }, (_, i) => { const t = (i / 30) * 2 * Math.PI; return bar([[Math.cos(t) * R * 0.86, Math.sin(t) * R * 0.86, S * 0.07], [Math.cos(t + 0.05) * R * 0.98, Math.sin(t + 0.05) * R * 0.98, S * 0.105], [Math.cos(t + 0.1) * R * 1.09, Math.sin(t + 0.1) * R * 1.09, S * 0.03]], S * 0.006, { seg: 4 }); }));
  void phase;
  return { parts: [P(bar(cuff, S * 0.075, { seg: 12, rings: 90, open: true }), "felt"), P(join(stent, inner, lip), "dacron"), P(join(cusp(0), cusp(1), cusp(2)), "tissueValve"), P(stitches, "thread")], sink: num(a, "sink", S * 0.5) };
});
/** A sheet of pericardium or graft over a hole: `w` × `h`, domed by `bow`. */
addProp("patch-sheet", (S, a) => {
  const w = num(a, "w", S) / 2, h = num(a, "h", S) / 2, bow = num(a, "bow", S * 0.08), sq = num(a, "sq", 2.3), f = (u: number, v: number): V3 => { const t = u * 2 * Math.PI, k = v, c = Math.cos(t), s = Math.sin(t), r = (Math.abs(c) ** sq + Math.abs(s) ** sq) ** (-1 / sq), x = c * r * w * k, y = s * r * h * k; return [x, y, bow * (1 - k * k) + S * 0.010 * noise3(x * 0.4 + 3, y * 0.4, 1) + S * 0.012 * noise3(u * 9, 2, 5) * k]; };
  const N = Math.round(num(a, "stitches", 18)), edge = Array.from({ length: N }, (_, i) => { const u = i / N, p = f(u, 0.93), q = f(u + 0.35 / N, 1.10); return bar([[p[0], p[1], p[2] - S * 0.01], [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.max(p[2], q[2]) + S * 0.03], [q[0], q[1], q[2] - S * 0.03]], S * 0.012, { seg: 5 }); });
  return { parts: [P(sheet(f, 64, 14), (a.mat as string) ?? "pericard"), ...(a.sewn ? [P(join(...edge), "thread")] : [])], sink: S * 0.3 };
});
addProp("pledget-row", (S, a) => { const N = Math.round(num(a, "n", 12)), rx = num(a, "rx", S * 2), ry = num(a, "ry", rx), from = num(a, "from", 0), to = num(a, "to", 6.2832), z = num(a, "z", 0); return { parts: [P(join(...Array.from({ length: N }, (_, i) => { const t = from + ((to - from) * (i + 0.5)) / N; return put(block(S * 0.5, S, S * 0.28, S * 0.06), [Math.cos(t) * rx, Math.sin(t) * ry, z], [0, 0, t]); })), "felt"), P(join(...Array.from({ length: N }, (_, i) => { const t = from + ((to - from) * (i + 0.5)) / N, c = Math.cos(t), s = Math.sin(t), up = num(a, "up", S * 5); return join(...[-0.3, 0.3].map((d) => bar([[c * rx - s * d * S, s * ry + c * d * S, z], [c * (rx + S * 1.2) - s * d * S, s * (ry + S * 1.2) + c * d * S, z + up * 0.4], [c * (rx + up) - s * d * S, s * (ry + up) + c * d * S, z + up * 0.7]], S * 0.05, { seg: 5 }))); })), i2(a))] }; });
const i2 = (a: Record<string, unknown>): string => (a.mat as string) ?? "thread";
addProp("hegar", (S) => ({ parts: [P(lathe([[0, 0], [S * 0.3, S * 0.1], [S * 0.5, S * 0.5], [S * 0.5, S * 6], [0, S * 6]], 24), "steel")] }));
export { P as part, ball, bar, block, join, lathe, plate, put, ringOf, rod, sheet };

/* ---------------- shapes ---------------- */

/** Points laid on a shape, coming down on it along −z (or `dir`), `off` mm above it. */
export function laid(s: Sdf, pts: V3[], off = 0, top = 20): V3[] {
  return pts.map(([x, y]) => { let z = top; for (let i = 0; i < 400; i++) { const d = s(x, y, z); if (d < 0.05) break; z -= Math.max(0.08, d * 0.7); if (z < -120) break; } return [x, y, z + off]; });
}
/** Distance in the plane to a rounded slot (|x/w|^p + |y/h|^p = 1), about mm. */
export const slot = (w: number, h: number, p = 2.4): ((x: number, y: number) => number) => (x, y) => ((Math.abs(x / w) ** p + Math.abs(y / h) ** p) ** (1 / p) - 1) * Math.min(w, h);
/** Valve leaflets in the plane z = c[2]: `ang` where they meet the wall, `seam` how far their meeting lines rise (+, an arterial valve seen from beyond) or dip (−, an inflow valve seen from its atrium), `gap` the opening left between them. */
export function leaflets(c: V3, r: [number, number], ang: number[], o: { thick?: number; sag?: number; seam?: number; seamW?: number; gap?: number; hub?: [number, number]; lumpy?: number } = {}): Sdf {
  const th = o.thick ?? 1.8, sag = o.sag ?? 4, seam = o.seam ?? -5, W = o.seamW ?? 3, gap = o.gap ?? 0, H = o.hub ?? [0, 0], ends = ang.map((a): [number, number] => [Math.cos(a) * r[0], Math.sin(a) * r[1]]), m = Math.min(...r);
  return (x, y, z) => {
    const px = x - c[0], py = y - c[1], q = Math.hypot(px / r[0], py / r[1]), out = (q - 1) * m;
    if (out > 6) return out;
    let d = 1e9;
    for (const [ex, ey] of ends) { const ax = ex - H[0], ay = ey - H[1], t = clamp(((px - H[0]) * ax + (py - H[1]) * ay) / (ax * ax + ay * ay), 0, 1); d = Math.min(d, Math.hypot(px - H[0] - ax * t, py - H[1] - ay * t)); }
    const wav = seam > 0 ? 0 : noise3(x * 0.23 + 7, y * 0.23, 2), dd = Math.max(0, d + 0.9 * wav * (1 - 0.7 * Math.min(1, q))), k = Math.min(1, q), belly = Math.sin(Math.PI * clamp(dd / (m * 0.62), 0, 1) * 0.5), fold = Math.exp(-((dd / W) ** 2)), slope = Math.hypot((Math.abs(seam) * 2 * dd * fold) / (W * W), (sag * 1.6 * k) / m), lean = Math.sqrt(1 + slope * slope);
    const z0 = c[2] - sag * (1 - k * k) * (seam > 0 ? belly : 1 - 0.75 * belly) + seam * fold * (1 - 0.6 * k ** 4) + (o.lumpy ? o.lumpy * fbm3(x * 0.16, y * 0.16, 4, 2) : 0);
    let s = ((Math.abs(z - z0) - (th / 2) * lean * (1 - 0.25 * fold)) / lean) * 0.8;
    s = Math.max(s, out);
    if (gap) s = Math.max(s, (gap * (1 - 0.8 * k) - dd) * 0.8);
    return s;
  };
}
/** The whole field in another size (a child's chest): every length times `k`. */
export function small(f: FieldSpec, k: number): FieldSpec {
  const v = (p: V3): V3 => [p[0] * k, p[1] * k, p[2] * k], S = (s: Sdf): Sdf => (x, y, z) => s(x / k, y / k, z / k) * k;
  const args = (a: PropSpec["args"]): PropSpec["args"] => a && Object.fromEntries(Object.entries(a).map(([q, x]) => [q, typeof x === "number" ? (/^(n|count|way|open|wound|sq|stitches|from|to)$/.test(q) ? x : x * k) : Array.isArray(x) ? (q === "lean" ? x : typeof x[0] === "number" ? v(x as V3) : (x as V3[]).map(v)) : x]));
  return {
    ...f, size: f.size * k, camera: { ...f.camera, at: v(f.camera.at), target: v(f.camera.target) }, lo: v(f.lo), hi: v(f.hi), breathes: f.breathes && v(f.breathes),
    basin: f.basin && ((x, y, z) => f.basin!(x / k, y / k, z / k)), drape: f.drape && { ...f.drape, w: f.drape.w * k, h: f.drape.h * k, z: f.drape.z * k },
    volumes: f.volumes.map((q) => ({ ...q, solid: S(q.solid), lo: v(q.lo), hi: v(q.hi), h: q.h * k, beats: q.beats && q.beats * k, layers: q.layers.map((l) => ({ ...l, in: l.in && S(l.in), to: l.to && l.to * k })) })),
    tubes: f.tubes?.map((t) => ({ ...t, pts: t.pts.map(v), r: typeof t.r === "number" ? t.r * k : ((g) => (u: number): number => g(u) * k)(t.r) })),
    slits: f.slits?.map((s) => ({ ...s, path: s.path.map(v), depth: s.depth * k, max: s.max * k })),
    regions: f.regions && Object.fromEntries(Object.entries(f.regions).map(([q, r]) => [q, { ...r, region: S(r.region), lo: v(r.lo), hi: v(r.hi) }])),
    margins: f.margins?.map((m) => ({ ...m, region: S(m.region), lo: v(m.lo), hi: v(m.hi), width: m.width && m.width * k, plane: m.plane && { at: v(m.plane.at), n: m.plane.n }, along: m.along?.map(v) })),
    props: f.props?.map((p) => ({ ...p, at: v(p.at), size: (p.size ?? 10) * k, args: args(p.args) })),
    spots: f.spots && Object.fromEntries(Object.entries(f.spots).map(([q, p]) => [q, v(p)])),
  };
}
/** The surgeon's view from the patient's right side: head to the left of the picture. `at` what is in its middle. */
export const fromRight = (size: number, at: V3 = [0, 0, -20], tilt = 0.24, far = 3.2): Pick<FieldSpec, "view" | "size" | "camera"> => ({ view: "open", size, camera: { at: [at[0] - size * far * tilt, at[1], at[2] + size * far], target: at, up: [1, 0, 0], fov: 20 } });

/* ---------------- the way in: skin and breastbone ---------------- */

/** Folded towels round the skin that is left bare (half its size w × h): they hide the edges of the skin as it is drawn about. */
export const towels = (w: number, h: number, z0 = 1): VolSpec => ({ id: "towels", name: n("the towels round the wound", "切口周围治疗巾"), solid: rough((x, y, z) => { const q = slot(w, h, 5)(x, y); return Math.max(Math.hypot(Math.max(0, 5 - q), Math.max(0, z - z0 + 0.02 * q)) - 5, -q, q - 34, -z - 22) * 0.9; }, 1.6, 26, 4), lo: [-w - 33, -h - 35, -24], hi: [w + 33, h + 35, z0 + 8], h: 2.6, moves: 0, still: true, layers: [{ kind: "wetTowel" }] });
/** The breastbone from its notch to the xiphoid, with the rib cartilages that join it. Its front lies at z ≈ −14. */
const sternumShape = (): Sdf => {
  const plank: Sdf = (x, y, z) => { const w = y > 58 ? 21 + (y - 58) * 0.42 : y > -62 ? 17.5 + 3 * Math.cos(y * 0.105) + (62 - Math.abs(y)) * 0.02 : Math.max(2, 17 + (y + 62) * 0.62), qx = Math.abs(x) - w + 3, qz = Math.abs(z + 20 - 0.0006 * y * y) - 6 + 3, qy = Math.max(y - 92 + 6 * Math.exp(-((x / 12) ** 2)), -88 - y); return Math.max(Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - 3, qy); };
  const ribs = [70, 40, 14, -10, -32, -52].flatMap((y, i) => [-1, 1].map((s) => capsule([s * 15, y, -20], [s * 66, y - 6 + i * 5, -25], 7.2, 6.4)));
  return rough(blend(7, plank, ...ribs), 0.7, 7, 5);
};
/**
 * Skin, fat and breastbone over the heart, before the heart is seen. Wounds: "wound" (skin and fat) and "bone" (the breastbone);
 * cut the skin, part it a little, saw the bone, then spread the bone, which takes the skin with it (`wide`).
 */
export function breast(o: { len?: number; fat?: number; infant?: boolean; name?: [string, string] } = {}): FieldSpec {
  const len = o.len ?? 178, fat = o.fat ?? 11, w = 236, h = 262, st = sternumShape();
  const top = (x: number, y: number): number => -13 * (2 * x / w) ** 2 - 5 * (2 * y / h) ** 2 - 2.6 * Math.exp(-((x / 26) ** 2)) + 0.7 * Math.sin(x * 0.05 + 1) * Math.cos(y * 0.06);
  const nipple = (x: number, y: number): number => Math.hypot(Math.abs(x) - 92, y + 6);
  const solid = rough((x, y, z) => Math.max(z - top(x, y) - 1.8 * Math.exp(-((nipple(x, y) / 4) ** 2)), top(x, y) - z - fat - 3.2 - clamp((Math.abs(x) - 18) * 0.5, 0, 9), 1.2 - st(x, y, z), Math.abs(x) - 95, Math.abs(y) - 124) * 0.95, 0.25, 9, 2);
  const line = (z: number, a: number, b: number): V3[] => Array.from({ length: 7 }, (_, i) => [0, a + ((b - a) * i) / 6, z]);
  const deep = rough((x, y, z) => { const f = -31 - 0.0024 * x * x - 0.0012 * y * y + (y < -70 ? (y + 70) * 0.5 : 0); return Math.max(z - f, -52 - z) * 0.9; }, 1, 14, 3), lobes = fatty(deep, 1.6, 7, 2);
  const thymus: Sdf = (x, y) => Math.hypot((x - 4) / 30, (y - 62) / 40) * 30 - 30 + 5 * noise3(x * 0.08, y * 0.08, 2), pleura: Sdf = (x, y) => 38 + 7 * noise3(1, y * 0.05, 3) - Math.abs(x + 4);
  return {
    ...fromRight(168, [0, 2, -8], 0.3), down: [0, 0, -1],
    volumes: [
      { id: "skin", name: o.name ? n(...o.name) : n("the skin and fat over the breastbone", "胸骨前皮肤与皮下组织"), solid, lo: [-w / 2, -h / 2, -44], hi: [w / 2, h / 2, 6], h: 1.8, layers: [{ kind: "areola", in: (x, y, z) => Math.max(nipple(x, y) - 11, top(x, y) - z - 3) }, { kind: "skin", in: (x, y, z) => top(x, y) - z - 2.2 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - fat }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - fat - 1.7 }, { kind: "muscle" }] },
      { id: "sternum", name: n("the breastbone", "胸骨"), solid: st, lo: [-68, -92, -32], hi: [68, 96, -10], h: 1.5, moves: 0, layers: [{ kind: "cartilage", in: (x, _y, z) => 22 + 0.1 * z - Math.abs(x) }, { kind: "presternal", to: 0.9 }, { kind: "bone", to: 2.3 }, { kind: "marrowBone" }] },
      towels(89, 117),
      { id: "sac", name: n("the pericardium and the fat before it", "心包与胸腺脂肪"), solid: lobes, lo: [-88, -110, -54], hi: [88, 112, -26], h: 2.1, moves: 0.3, still: true, layers: [{ kind: o.infant ? "thymus" : "epifat", in: both(thymus, (_x, _y, z) => -44 - z) }, { kind: "pleura", in: pleura }, { kind: "ownPericardium" }] },
    ],
    slits: [
      { id: "wound", name: n("the midline incision, notch to xiphoid", "胸骨正中切口（胸骨上切迹至剑突）"), path: line(2, len / 2 + 2, -len / 2 + 2), out: [0, 0, 1], depth: fat + 3.5, max: 74, in: ["skin"], thread: "nylon", spring: 0.09 },
      { id: "bone", name: n("the breastbone, down its middle", "胸骨正中线"), path: line(-14, 91, -84), out: [0, 0, 1], depth: 15, max: 66, in: ["sternum"], thread: "steel", spring: 0.02 },
    ],
    props: [{ id: "spreader", name: n("the chest spreader", "胸骨牵开器"), model: "spreader", at: [0, 0, -4], up: [0, 1, 0], size: 34, args: { w: 34, h: 80 } }],
    drape: { shape: "slot", w: 206, h: 262, z: 4 }, breathes: [0, 0, 1.2], lo: [-w / 2, -h / 2, -54], hi: [w / 2, h / 2, 10],
  };
}

/* ---------------- the open chest ---------------- */

/** The heart as seen from in front: `lv`, `rv`, `ra` how much larger than normal each is, `ao`, `pa` radii of the great vessels. */
export interface HeartLook { lv?: number; rv?: number; ra?: number; ao?: number; pa?: number; fat?: number }
export interface HeartParts {
  /** Ventricles, atria and their appendages in one. */
  solid: Sdf;
  aorta: V3[];
  pa: V3[];
  rca: V3[];
  lad: V3[];
  volumes: VolSpec[];
  aoR: (u: number) => number;
  paR: (u: number) => number;
}
export function heartParts(o: HeartLook = {}): HeartParts {
  const lv = o.lv ?? 1, rv = o.rv ?? 1, ra = o.ra ?? 1, A = o.ao ?? 15.5, B = o.pa ?? 14, F = o.fat ?? 1;
  const vent = blend(16, ellipsoid([2, -24, -56], [42 * rv, 35 * rv, 27 * rv]), ellipsoid([36 * lv, -26, -64], [27 * lv, 44 * lv, 31 * lv]), ellipsoid([44 * lv, -56 * lv, -62], [16, 17, 17]), capsule([8, -8, -50], [21, 30, -50], 23 * rv, 15.5));
  const right = blend(9, ellipsoid([-39, -10, -61], [23 * ra, 37 * ra, 25 * ra]), ellipsoid([-36, 20, -58], [16 * ra, 18 * ra, 18 * ra])), ear = tube([[-37, 21, -46], [-29, 32, -40], [-17, 37, -36], [-6, 38, -37]], (u) => (11 - 5.5 * u * u) * (0.75 + 0.25 * ra));
  const frill: Sdf = (x, y, z) => ear(x, y, z) + 1.1 * Math.sin(x * 0.85 + 0.4 * y) * Math.sin(y * 0.7) + 0.8 * noise3(x * 0.2, y * 0.2, z * 0.2);
  const leftEar: Sdf = ((q: Sdf): Sdf => (x, y, z) => q(x, y, z) + 1.0 * Math.sin(y * 0.8 + x * 0.3) * Math.sin(x * 0.7))(tube([[48, 16, -76], [46, 28, -66], [40, 36, -58], [35, 38, -55]], (u) => 10 - 4 * u));
  const body = blend(5, vent, right), bulk = blend(4, body, frill, leftEar);
  // grooves, filled with fat, with their vessels in it
  const avLine = laid(bulk, [[-14, 30, 0], [-19, 14, 0], [-20 - 2 * (ra - 1), -4, 0], [-17, -22, 0], [-10, -38, 0], [0, -51, 0], [14, -60, 0]]), ivLine = laid(bulk, [[33, 32, 0], [31, 18, 0], [33, 2, 0], [37, -16, 0], [42, -36, 0], [46, -56, 0], [45, -70, 0]]);
  const sink = (l: V3[], by: number): V3[] => l.map((p) => [p[0], p[1], p[2] - by]);
  const avFat = tube(sink(avLine, 3.4), (u) => (6.4 + 2 * Math.sin(u * 9)) * F), ivFat = tube(sink(ivLine, 3.0), (u) => (5.6 - 2.4 * u + Math.sin(u * 11)) * F), marginFat = tube(sink(laid(bulk, [[-6, -54, 0], [12, -62, 0], [30, -66, 0]]), 4), 6.5 * F), rootFat = tube(sink(laid(bulk, [[-12, 28, 0], [-2, 27, 0], [8, 30, 0]]), 3), 6 * F);
  const fatS = rough(blend(3, avFat, ivFat, marginFat, rootFat), 1.8, 7, 4), lumps = fatty(blend(3, avFat, ivFat, marginFat, rootFat), 0.9, 5, 6);
  const whole = blend(3.5, bulk, lumps), patches: Sdf = (x, y, z) => Math.max(vent(x, y, z) - 1.5, 2.6 - 7.5 * (fbm3(x * 0.055 + 4, y * 0.055, z * 0.055, 2) - 0.12 + 0.3 * Math.exp(-Math.max(0, fatS(x, y, z)) / 5) - 0.22));
  const on = (pts: [number, number][], by = 0.5): V3[] => laid(whole, pts.map(([x, y]): V3 => [x, y, 0]), -by);
  const rca = on([[-11, 31], [-17, 18], [-19, 2], [-17, -16], [-12, -31], [-4, -45], [8, -56], [20, -61]]), lad = on([[32, 34], [31, 20], [33, 4], [36, -13], [41, -33], [45, -54], [44, -68]]);
  const small1 = [on([[-18, -9], [-6, -16], [6, -20], [14, -28]]), on([[-13, -30], [2, -38], [16, -40]]), on([[-13, 27], [0, 20], [9, 18], [17, 12]]), on([[33, 6], [42, -2], [52, -14]]), on([[36, -12], [46, -22], [55, -36]]), on([[-7, -42], [10, -52], [28, -56]])];
  const art = union(tube(rca, (u) => 1.45 - 0.4 * u), tube(lad, (u) => 1.5 - 0.6 * u), ...small1.map((p) => tube(p, (u) => 0.95 - 0.35 * u)));
  const vein = union(tube(on([[35, 32], [34.5, 18], [36.5, 2], [40, -16], [45, -36], [48, -54]]), 1.05), tube(on([[-14, -8], [-3, -11], [10, -12]]), 0.8), tube(on([[-9, -34], [5, -43], [22, -47]]), 0.8));
  const solid = blend(1.4, whole, art, vein), atrial: Sdf = (x, y, z) => Math.min(blend(6, right, frill)(x, y, z), leftEar(x, y, z)) - Math.min(1.2, vent(x, y, z) * 0.4 + 0.6);
  const aorta: V3[] = [[6, 12, -66], [0, 30, -53], [-6, 52, -48], [-9, 74, -53], [-4, 92, -66], [8, 104, -82]], pa: V3[] = [[15, 22, -52], [21, 36, -47], [28, 52, -51], [36, 66, -62], [46, 78, -78]];
  const aoR = (u: number): number => A * (1 + 0.16 * Math.exp(-(((u - 0.16) / 0.10) ** 2)) - 0.05 * u), paR = (u: number): number => B * (1 + 0.07 * Math.exp(-(((u - 0.24) / 0.10) ** 2)) - 0.10 * u);
  const caval = blend(6, tube([[-38, 22, -60], [-40, 44, -61], [-38, 66, -62], [-34, 92, -66], [-33, 110, -70]], (u) => 10.5 - 1 * u), tube([[-36, 84, -64], [-14, 93, -47], [14, 95, -45], [44, 100, -52]], 6.2), tube([[-34, -34, -72], [-32, -56, -80], [-31, -74, -88]], 13));
  const adv = (s: Sdf, seed: number): Sdf => rough(s, 0.5, 8, seed);
  return {
    solid, aorta, pa, rca, lad, aoR, paR,
    volumes: [
      { id: "heart", name: n("the heart", "心脏"), solid: rough(solid, 0.35, 6, 3), lo: [-66 - 22 * (ra - 1), -82 - 30 * (lv - 1), -86], hi: [70 + 60 * (lv - 1), 56, -20 + 20 * (rv - 1)], h: 1.3, moves: 0.8, beats: 2.6, critical: true, layers: [{ kind: "coronary", in: grow(art, 0.15) }, { kind: "cardiacVein", in: grow(vein, 0.1) }, { kind: "epifat", in: union(grow(fatS, 0.5), patches) }, { kind: "clot", in: grow(right, -3.4) }, { kind: "atrium", in: atrial }, { kind: "epicardium", to: 2.5 }, { kind: "cavityMuscle" }] },
      { id: "aorta", name: n("the ascending aorta", "升主动脉"), solid: adv(tube(aorta, aoR), 1), lo: [-28, 10, -90], hi: [30, 112, -28], h: 1.3, moves: 0.5, beats: 0.5, critical: true, layers: [{ kind: "epifat", in: rough((x, y) => y - 33 + 0.35 * x, 5, 9, 3) }, { kind: "aortic", to: 2.6 }, { kind: "clot" }] },
      { id: "aorta-clamped", name: n("the ascending aorta, clamped", "已阻断的升主动脉"), solid: ((q: Sdf): Sdf => (x, y, z) => { const f = Math.exp(-(((y - 60) / 6.5) ** 2)), zc = -49; return q(-7 + (x + 7) / (1 + 0.26 * f), y, zc + (z - zc) / (1 - 0.74 * f)) * (1 - 0.6 * f); })(adv(tube(aorta, aoR), 1)), lo: [-32, 10, -90], hi: [30, 112, -28], h: 1.3, moves: 0.5, critical: true, hidden: true, layers: [{ kind: "epifat", in: rough((x, y) => y - 33 + 0.35 * x, 5, 9, 3) }, { kind: "aortic", to: 2.6 }, { kind: "clot" }] },
      { id: "pa", name: n("the main pulmonary artery", "主肺动脉"), solid: adv(tube(pa, paR), 5), lo: [-4, 14, -92], hi: [66, 92, -28], h: 1.3, moves: 0.5, beats: 0.6, critical: true, layers: [{ kind: "pulmonary", to: 2.4 }, { kind: "clot" }] },
      { id: "cavae", name: n("the great veins", "上、下腔静脉"), solid: adv(caval, 7), lo: [-54, -80, -100], hi: [50, 114, -34], h: 1.7, moves: 0.4, critical: true, layers: [{ kind: "caval", to: 2.4 }, { kind: "clot" }] },
    ],
  };
}
/** The chest held open: cut edges with the breastbone in them, spreader, the pericardium slung up to the wound edges, and the heart. */
export function openChest(o: HeartLook & { w?: number; h?: number; size?: number; at?: V3; closed?: boolean; infant?: boolean } = {}): FieldSpec & { heart: HeartParts } {
  const w = o.w ?? 57, h = o.h ?? 90, size = o.size ?? 134, e = slot(w, h, 2.15), heart = heartParts(o), fat = 12;
  const top = (x: number, y: number): number => 5 * Math.exp(-Math.max(0, e(x, y)) / 13) - 0.0011 * x * x - 0.0003 * y * y, dz = (x: number, y: number, z: number): number => top(x, y) - z;
  const wall = rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - 30, -e(x, y) + 0.17 * dz(x, y, z) - 1.5 * Math.exp(-(((dz(x, y, z) - 9) / 4) ** 2))) * 0.85, 0.8, 8, 6), bony: Sdf = (_x, y) => Math.abs(y - 4) - 74;
  const cradleS = ellipsoid([4, 0, -22], [w + 6, h + 1, 60]), cradle: Sdf = (x, y, z) => { const d = cradleS(x, y, z) + 2.2 * fbm3(x / 26, y / 26, z / 26, 2) + 0.7 * Math.sin((x + y * 0.7) * 0.32) * Math.exp(-(((z + 18) / 16) ** 2)); return Math.max(Math.abs(d) - 1.9, z + 17 + 0.05 * Math.abs(y) - 1.4 * Math.sin(y * 0.36)) * 0.85; };
  const stay = (s: number, y: number, dy: number): V3[] => { const x0 = s * (w + 3) * Math.sqrt(Math.max(0.1, 1 - (y / (h + 2)) ** 2)) + 4 * 0, xr = s * w * Math.max(0.1, 1 - Math.abs(y / h) ** 2.15) ** (1 / 2.15); return [[x0 - s * 3, y, -21], [x0 - s * 1.5, y + dy * 0.1, -13], [xr + s * 1, y + dy * 0.3, 5.4], [xr + s * 12, y + dy * 0.6, 4.2], [xr + s * 40, y + dy, 1]]; };
  const stays = [-1, 1].flatMap((s) => [-52, -26, 2, 30, 56].flatMap((y) => stay(s, y, y * 0.16)));
  // the sac before it is opened: a taut sheet over the heart, thymic fat on its upper part
  const lid = (x: number, y: number): number => -20.5 - 0.0042 * x * x - 0.0016 * (y + 8) ** 2 + 0.9 * noise3(x * 0.045, y * 0.045, 2), thymus: Sdf = (x, y) => Math.hypot((x - 3) / (o.infant ? 37 : 30), (y - (o.infant ? 48 : 58)) / (o.infant ? 52 : 44)) * 30 - 30 + 6 * noise3(x * 0.07, y * 0.07, 2);
  const sac = fatty((x, y, z) => { const f = clamp(-thymus(x, y, z) / 6, 0, 1); return Math.max(z - lid(x, y) - 4.5 * f, lid(x, y) - 3.4 - z, slot(w + 9, h + 6)(x, y)) * 0.9; }, 0.5, 6, 2), Ly = h - 18;
  return {
    heart, ...fromRight(size, o.at ?? [2, 0, -34], 0.24), down: [0, 0, -1], breathes: [0, 0, 0.8],
    volumes: [
      { id: "wall", name: n("the wound edge and breastbone", "切口边缘与胸骨断面"), solid: wall, lo: [-w - 44, -h - 40, -36], hi: [w + 44, h + 40, 7], h: 1.8, moves: 0.1, still: true, layers: [{ kind: "skin", in: (x, y, z) => dz(x, y, z) - 2.2 }, { kind: "fat", in: (x, y, z) => dz(x, y, z) - fat }, { kind: "muscle", in: (x, y, z) => -bony(x, y, z) * 0.5 }, { kind: "presternal", in: (x, y, z) => dz(x, y, z) - fat - 1.8 }, { kind: "bone", in: (x, y, z) => Math.min(dz(x, y, z) - fat - 3.6, 27 - dz(x, y, z)) }, { kind: "marrowBone" }] },
      { id: "cradle", name: n("the pericardium, slung", "悬吊的心包"), solid: cradle, lo: [-w - 12, -h - 8, -90], hi: [w + 18, h + 8, -14], h: 1.9, moves: 0.5, still: true, layers: [{ kind: "ownPericardium" }], hidden: o.closed },
      ...(o.closed ? [{ id: "sac", name: n("the pericardium", "心包"), solid: sac, lo: [-w - 10, -h - 7, -56] as V3, hi: [w + 10, h + 7, -12] as V3, h: 1.35, moves: 0.5, layers: [{ kind: o.infant ? "thymus" : "epifat", in: both(thymus, (x: number, y: number, z: number) => lid(x, y) + 0.4 - z) }, { kind: "ownPericardium" }] }] : []),
      ...heart.volumes,
    ],
    props: [
      { id: "spreader", name: n("the chest spreader", "胸骨牵开器"), model: "spreader", at: [0, 0, 1], up: [0, 1, 0], size: 40, args: { w: w - 1, h }, shown: true },
      { id: "stays", name: n("the pericardial stay sutures", "心包悬吊线"), model: "threads", at: [0, 0, 0], up: [0, 1, 0], size: 0.45, args: { along: stays, count: 5, mat: "black" }, shown: !o.closed },
    ],
    regions: o.closed ? { thymus: { in: "sac", region: both(thymus, (x, y, z) => lid(x, y) + 0.4 - z), lo: [-38, -8, -36], hi: [44, h, -12], name: o.infant ? n("the pericardium under the thymus", "胸腺下的心包") : n("the pericardium under the thymic fat", "胸腺脂肪下的心包") } } : {},
    slits: o.closed ? [{ id: "peri", name: n("the pericardium, down its front", "心包前壁正中"), path: Array.from({ length: 7 }, (_, i): V3 => [1, Ly - (2 * Ly * i) / 6, -20]), out: [0, 0, 1], depth: 8.5, max: 96, in: ["sac"], spring: 0.05 }] : [],
    spots: {}, drape: { shape: "slot", w: w * 2 + 66, h: h * 2 + 62, z: -6 }, lo: [-w - 14, -h - 12, -92], hi: [w + 14, h + 12, 8],
  };
}

/* ---------------- inside the chambers ---------------- */

/** Threads drawing the edge of an opening outwards all round it. */
const mouthStays = (w: number, h: number, z: number, count: number, out: number, seed = 0): V3[] => Array.from({ length: count }, (_, i) => { const t = ((i + 0.5 + seed) / count) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), r = (Math.abs(c) ** 2.3 + Math.abs(s) ** 2.3) ** (-1 / 2.3), at = (k: number, zz: number): V3 => [c * r * (w + k), s * r * (h + k), zz]; return [at(1.5, z - 1.5), at(3, z + 1.6), at(8, z + 1.2), at(out, z + 0.5)]; }).flat();
/** Cords from the edges of leaflets to the heads of the muscles that hold them. */
export const chords = (edges: V3[], heads: V3[]): V3[] => edges.flatMap((e, i) => { const h = heads[i % heads.length]; return [e, [(e[0] + h[0]) / 2 + 0.6, (e[1] + h[1]) / 2, (e[2] + h[2]) / 2] as V3, h]; });
export interface Room {
  /** Half length (picture x) and half height of the opening the chamber is seen through, and how the edge lies (z). */
  mouth: [number, number];
  /** The hollow, and what stands in it. */
  hollow: Sdf;
  stands?: Sdf;
  /** The outside of the heart round the opening. */
  outside: VolSpec["layers"];
  /** The lining, first match first. */
  inside: VolSpec["layers"];
  /** Wall thickness at the edge. */
  wall?: number;
  deep?: number;
  size: number;
  at?: V3;
  tilt?: number;
  h?: number;
  name: [string, string];
  skirt?: (x: number, y: number) => number;
  stays?: number;
  seed?: number;
}
/** A chamber or vessel seen through its opened wall. Picture axes: x to the right (the patient's feet), y up the picture (the patient's left), z towards the surgeon. The volume is "room". */
export function room(o: Room): FieldSpec {
  const [w, h] = o.mouth, deep = o.deep ?? 58, S = o.size, W = S * 0.93, H = S * 0.66, m = slot(w, h, 2.2), wall = o.wall ?? 3.4, seed = o.seed ?? 1;
  const top = (x: number, y: number): number => -0.0034 * x * x - 0.0055 * y * y + 2.8 * Math.exp(-Math.max(0, m(x, y)) / 5) + 1.6 * fbm3(x / 17 + seed, y / 17, 1, 2) + (o.skirt?.(x, y) ?? 0);
  const throat: Sdf = (x, y, z) => Math.max(m(x, y) + 0.32 * Math.max(0, top(x, y) - z - 1.5) - 1.6 * clamp(top(x, y) - z, 0, 1.2) + 0.6 * noise3(x * 0.25, y * 0.25, seed), -z - 15 - 0.25 * Math.abs(x));
  const hollow = blend(5, throat, o.hollow), solid0: Sdf = (x, y, z) => Math.max(z - top(x, y), -deep - z), carved = cut(solid0, hollow, 1.6), solid = o.stands ? union(carved, both(o.stands, solid0)) : carved;
  const edge: Sdf = (x, y, z) => Math.max(top(x, y) - z - wall, -m(x, y) - 1);
  return {
    ...over2(S, o.at ?? [0, 0, -16], o.tilt ?? 0.12), down: [0, 0, -1],
    volumes: [{ id: "room", name: n(...o.name), solid: rough(solid, 0.4, 6, seed), lo: [-W, -H, -deep - 2], hi: [W, H, 8], h: o.h ?? 1.15, moves: 0.7, critical: true, layers: [...o.outside.map((l) => ({ ...l, in: l.in ? both(l.in, edge) : edge })), ...o.inside] }],
    props: o.stays === 0 ? [] : [{ id: "edge-stays", name: n("the stay sutures", "牵引线"), model: "threads", at: [0, 0, 0], up: [0, 1, 0], size: 0.0034 * S, args: { along: mouthStays(w, h, 1.6, o.stays ?? 6, S * 0.7, 0.2), count: 4 }, shown: true }],
    drape: { shape: "none", w: 10, h: 10, z: 0 }, lo: [-W * 0.75, -H * 0.85, -deep], hi: [W * 0.75, H * 0.85, 8],
  };
}
const over2 = (size: number, at: V3, tilt: number): Pick<FieldSpec, "view" | "size" | "camera"> => ({ view: "open", size, camera: { at: [at[0], at[1] - size * 3.2 * tilt, at[2] + size * 3.2], target: at, up: [0, 1, 0], fov: 20 } });
/** Where the tricuspid leaflets meet the wall, in the surgeon's view: anteroseptal (left, below), posteroseptal (right, by the coronary sinus), anteroposterior (above right). */
export const TV = { c: [0, 12, -31] as V3, r: [20, 16.5] as [number, number], as: 3.45, ps: -0.45, ap: 0.95 };
/** The right atrium opened: tricuspid valve above, atrial septum with its fossa below, coronary sinus between valve and lower cava. */
export function rightAtrium(o: { size?: number; dilate?: number; gap?: number; sag?: number; thick?: number; pfo?: boolean } = {}): FieldSpec {
  const d = o.dilate ?? 1, c = TV.c, r: [number, number] = [TV.r[0] * d, TV.r[1] * d], FO: V3 = [-6, -21, -33], CS: V3 = [24, -8, -36];
  const ring = (x: number, y: number): number => (Math.hypot((x - c[0]) / r[0], (y - c[1]) / r[1]) - 1) * Math.min(...r), oval = (x: number, y: number): number => (Math.hypot((x - FO[0]) / 11, (y - FO[1]) / 8) - 1) * 8;
  const comb = (x: number, y: number, z: number): number => 1.5 * Math.max(0, Math.sin((x * 0.9 + y * 0.5) * 0.62)) ** 2 * clamp((z + 27) / 8, 0, 1) * clamp((y - 0) / 10 + 0.4, 0, 1);
  const bowl0 = blend(8, ellipsoid([0, -2, -20], [43, 35, 17]), ellipsoid([-30, -6, -21], [18, 18, 14]), ellipsoid([31, -8, -21], [17, 18, 15]));
  const bowl: Sdf = (x, y, z) => bowl0(x, y, z) + comb(x, y, z) + 1.6 * Math.exp(-((ring(x, y) / 2.6) ** 2)) * clamp((-z - 24) / 5, 0, 1) - (o.pfo ? -2.6 : 2.4) * clamp(-oval(x, y) / 1.8, 0, 1) * clamp((-z - 22) / 5, 0, 1) + 1.7 * Math.exp(-(((oval(x, y) - 1.8) / 1.8) ** 2)) * clamp((-z - 22) / 5, 0, 1);
  const hollow = union(bowl, ...(o.pfo ? [capsule([FO[0] + 4, FO[1] + 5.5, -24], [FO[0] + 7, FO[1] + 8, -44], 2.2)] : []), both((x, y) => ring(x, y) + 0.5, (_x, _y, z) => Math.max(z + 25, -z - 52)), ellipsoid([2, 13, -46], [28, 21, 11.5]), tube([[CS[0], CS[1], -28], [CS[0] + 1, CS[1] + 1, -37], [CS[0] - 6, CS[1] + 4, -46]], 4.6), capsule([-34, -8, -26], [-58, -9, -34], 9.5), capsule([33, -10, -27], [56, -12, -36], 11));
  const f = room({
    mouth: [42, 30], hollow, size: o.size ?? 82, at: [0, -1, -20], deep: 60, name: ["the right atrium", "右心房"],
    outside: [{ kind: "epifat", in: (x, y) => 5 * Math.abs(fbm3(x / 12, y / 12, 3, 2)) + Math.abs(y - 42 - 0.002 * x * x) - 9 }, { kind: "epicardium", in: (_x, y) => 44 - y }, { kind: "atrium" }],
    inside: [{ kind: "septumFossa", in: (x, y, z) => Math.max(oval(x, y) + 1, z + 25) }, { kind: "cavityMuscle", in: (x, y, z) => Math.max(z + 36, ring(x, y) - 9, -30 - 9e9 * 0) }, { kind: "cavityWall" }],
  });
  f.volumes.push({ id: "tricuspid", name: n("the tricuspid leaflets", "三尖瓣瓣叶"), solid: leaflets(c, [r[0] + 1.6, r[1] + 1.6], [TV.as, TV.ps, TV.ap], { thick: o.thick ?? 1.5, sag: o.sag ?? 3, seam: -6.5, seamW: 4.4, gap: o.gap ?? 1.1, hub: [1.5, -3], lumpy: 1.4 }), lo: [c[0] - r[0] - 3, c[1] - r[1] - 3, c[2] - 14], hi: [c[0] + r[0] + 3, c[1] + r[1] + 3, c[2] + 4], h: 0.6, moves: 0.9, critical: true, layers: [{ kind: "leaflet" }] });
  f.props!.push({ id: "chordae", name: n("the chordae and papillary muscles", "腱索与乳头肌"), model: "threads", at: [0, 0, 0], up: [0, 1, 0], size: 0.3, args: { along: chords([[-9, 5, -38], [-3, 8, -40], [4, 8, -40], [9, 14, -40], [3, 2, -39], [-6, 11, -39], [11, 9, -39], [6, 18, -40]], [[-4, 9, -56], [7, 10, -57]]), count: 3, mat: "tissueValve" }, shown: true });
  f.spots = { anterior: [-6, 20, -32], posterior: [14, 12, -32], septal: [2, 3, -32], fossa: [FO[0], FO[1], -35], sinus: [CS[0], CS[1], -33], valve: [2, 10, -33], svc: [-36, -8, -24], ivc: [36, -10, -25] };
  return f;
}

/** A place of its own: origin `c`, its z along `nn`, its x as near the picture's x as can be. `at` gives a point of it, `in` puts a shape in it. */
export function facing(c: V3, nn: V3): { at: (p: V3) => V3; put: (s: Sdf) => Sdf; z: V3; x: V3; y: V3 } {
  const l = Math.hypot(...nn), z: V3 = [nn[0] / l, nn[1] / l, nn[2] / l], k = z[0], x0: V3 = [1 - k * z[0], -k * z[1], -k * z[2]], m = Math.hypot(...x0) || 1, x: V3 = [x0[0] / m, x0[1] / m, x0[2] / m], y: V3 = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
  return {
    x, y, z, at: (p) => [c[0] + x[0] * p[0] + y[0] * p[1] + z[0] * p[2], c[1] + x[1] * p[0] + y[1] * p[1] + z[1] * p[2], c[2] + x[2] * p[0] + y[2] * p[1] + z[2] * p[2]],
    put: (s) => (a, b, d) => { const p = a - c[0], q = b - c[1], r = d - c[2]; return s(p * x[0] + q * x[1] + r * x[2], p * y[0] + q * y[1] + r * y[2], p * z[0] + q * z[1] + r * z[2]); },
  };
}
/** Points on a circle of a place (for the line of stitches round a ring or a hole). */
export const circle = (f: ReturnType<typeof facing>, r: number, z = 0, from = 0, to = 6.2832, k = 24, ry = r): V3[] => Array.from({ length: k + 1 }, (_, i) => { const t = from + ((to - from) * i) / k; return f.at([Math.cos(t) * r, Math.sin(t) * ry, z]); });
/** The arterial valve seen down an opened great vessel: `cusps` the angles where they meet the wall. */
export interface Vessel { cusps?: number[]; R?: number; thick?: number; gap?: number; lumpy?: number; seam?: number; size?: number; mouth?: [number, number]; kind: "pulmonary" | "aortic"; calcium?: number; vsd?: boolean; extra?: Sdf; stays?: number; tilt?: number; name?: [string, string]; valve?: [string, string] }
/** Where the valve sits in each vessel, and which way it faces. */
export const VALVE = { pulmonary: facing([7, 1, -27], [-0.34, -0.34, 0.88]), aortic: facing([3, 0, -26], [-0.30, 0.06, 0.95]) };
export const VSD = ((F = VALVE.pulmonary, a = 4.0, r = 12.9, z = -8.5) => { const c = Math.cos(a), q = Math.sin(a), k = 0.45; return facing(F.at([c * r, q * r, z]), [0, 1, 2].map((i) => -c * F.x[i] - q * F.y[i] + k * F.z[i]) as V3); })();
export function openVessel(o: Vessel): FieldSpec {
  const pul = o.kind === "pulmonary", R = o.R ?? 12.5, F = VALVE[o.kind], mouth = o.mouth ?? (pul ? [30, 17] : [25, 21]), ang = o.cusps ?? (pul ? [0.6, 2.7, 4.8] : [1.05, 3.14, 5.24]);
  const lumen = F.put(union(ellipsoid([0, 0, 7], [R + 3.4, R + 3.4, 9.5]), (x, y, z) => Math.max(Math.hypot(x, y) - R, Math.abs(z + 1) - 5))), beyond = F.put(blend(4, ellipsoid([1, 0, -15], [R + 2.5, R + 2, 13]), capsule([0, 0, -4], [0, 0, -12], R - 0.6)));
  // the sinuses bulge behind each cusp
  const bulges = F.put(union(...ang.map((a, i) => { const b = ang[(i + 1) % ang.length] + (i + 1 === ang.length ? 6.2832 : 0), mid = (a + b) / 2; return ellipsoid([Math.cos(mid) * R * 0.62, Math.sin(mid) * R * 0.62, 5], [R * 0.72, R * 0.72, 7.5]); })));
  const holes: Sdf[] = pul ? [tube([[-10, 0, -20], [-26, 1, -21], [-40, 8, -30], [-50, 14, -40]], 11), tube([[-24, 0, -22], [-37, -9, -31], [-46, -16, -42]], 9)] : [tube([[-4, 0, -18], [-20, 0, -19], [-40, 1, -28]], 12.5), ...([[2.09, R * 1.05, 9.5, R * 1.34 + 8.6, 8, 2.4], [0.3, R * 1.5, 6.4, R * 2.3, -4, 2.3]]).map(([a, r0, z0, r1, z1, w]) => capsule(F.at([Math.cos(a) * r0, Math.sin(a) * r0, z0]), F.at([Math.cos(a) * r1, Math.sin(a) * r1, z1]), w))];
  const ostia = pul ? [] : holes.slice(1), hollow = union(blend(3.5, blend(5, lumen, bulges, ...holes.slice(0, pul ? 2 : 1)), beyond), ...ostia), defect = o.vsd ? VSD.put((x, y, z) => Math.max(Math.hypot(x, y) - 5, -z - 14, z - 4)) : null;
  const f = room({
    mouth, hollow: defect ? union(hollow, defect) : hollow, stands: o.extra, size: o.size ?? 62, at: [0, -1, -18], deep: 60, stays: o.stays ?? 6, tilt: o.tilt ?? 0.1, wall: 2.6, seed: pul ? 4 : 7, h: 0.95,
    name: o.name ?? (pul ? ["the main pulmonary artery", "主肺动脉"] : ["the aortic root", "主动脉根部"]),
    outside: pul ? [{ kind: "epifat", in: (x, y) => Math.min(4 * fbm3(x / 9, y / 9, 3, 2) + 27 - x, 5 * fbm3(x / 10, 2, 3, 2) + Math.abs(y + 29) - 3.4) }, { kind: "aortic", in: (_x, y) => y + 29 }, { kind: "pulmonary" }] : [{ kind: "epifat", in: (x, y) => 4 * fbm3(x / 9, y / 9, 3, 2) + 23 - x }, { kind: "aortic" }],
    inside: [...(ostia.length ? [{ kind: "clot", in: both(grow(union(...ostia), 0.5), F.put((x, y) => R * 1.5 + 0.4 - Math.hypot(x, y))) }] : []), ...(defect ? [{ kind: "leaflet", in: VSD.put((x, y, z) => Math.max(Math.hypot(x, y) - 6.6, Math.abs(z) - 6)) }, { kind: "clot", in: VSD.put((x, y, z) => Math.max(Math.hypot(x, y) - 7, z + 6)) }] : []), { kind: "leaflet", in: F.put((x, y, z) => Math.max(Math.abs(z + 1) - 1.6, Math.hypot(x, y) - R - 5)) }, { kind: "cavityMuscle", in: F.put((_x, _y, z) => z + 2.4) }, { kind: pul ? "pulmonary" : "aortic" }],
  });
  const cusp = F.put(leaflets([0, 0, 1], [R + 3.4, R + 3.4], ang, { thick: o.thick ?? 1.3, sag: 5.5, seam: o.seam ?? 3.4, seamW: 2.4, gap: o.gap ?? 0.8, lumpy: o.lumpy ?? 0.5 })), b = F.at([0, 0, 0]), e = R + 5;
  const chalk: Sdf = (x, y, z) => 0.55 - (o.calcium ?? 0) * 0.55 - fbm3(x * 0.30 + 3, y * 0.30, z * 0.30, 2) * 1.6;
  f.volumes.push({ id: "cusps", name: n(...(o.valve ?? (pul ? ["the pulmonary valve", "肺动脉瓣"] : ["the aortic valve", "主动脉瓣"]))), solid: o.calcium ? rough(cusp, 1.1, 2.6, 3) : cusp, lo: [b[0] - e, b[1] - e, b[2] - 13], hi: [b[0] + e, b[1] + e, b[2] + 13], h: 0.55, moves: 0.9, layers: [...(o.calcium ? [{ kind: "leafletCalcium", in: chalk }] : []), { kind: "leaflet" }] });
  const lobe = (x: number, y: number): number => { const a = Math.atan2(y, x); let m = 9; for (const q of ang) m = Math.min(m, Math.abs(((a - q + 9.4248) % 6.2832) - 3.1416)); return clamp(m / 0.8, 0, 1) ** 0.6; };
  if (pul) f.volumes.push({ id: "cusps-back", name: n("the valve leaflets, drawn aside", "牵开的瓣叶"), solid: F.put((x, y, z) => { const q = Math.hypot(x, y), t = 1 + 7.5 * lobe(x, y); return Math.max(Math.abs(q - R - 0.9 + 0.16 * z - 0.5 * noise3(x * 0.4, y * 0.4, 3)) - 0.75, z - t, -1.6 - z) * 0.85; }), lo: [b[0] - e, b[1] - e, b[2] - 12], hi: [b[0] + e, b[1] + e, b[2] + 14], h: 0.55, moves: 0.9, hidden: true, critical: true, layers: [{ kind: "leaflet" }] });
  f.spots = { valve: F.at([0, 0, 3]), ...Object.fromEntries(ang.map((a, i) => { const q = ang[(i + 1) % ang.length] + (i + 1 === ang.length ? 6.2832 : 0), mid = (a + q) / 2; return [`cusp${i + 1}`, F.at([Math.cos(mid) * R * 0.6, Math.sin(mid) * R * 0.6, 0])]; })), outflow: F.at([0, 0, -8]), branches: [-26, -2, -30], ...(pul ? {} : { left: F.at([Math.cos(2.09) * R * 1.2, Math.sin(2.09) * R * 1.3, 9]), right: F.at([Math.cos(0.3) * R * 1.66, Math.sin(0.3) * R * 1.66, 5]) }), ...(o.vsd ? { vsd: VSD.at([0, 0, 0]) } : {}) };
  return f;
}
/** The mitral valve in the surgeon's view through the opened atrial septum: anterior leaflet above, posterior below, appendage to the left. */
export const MV = { c: [3, 3, -31] as V3, r: [18, 14.5] as [number, number], al: 3.05, pm: 0.05 };
export function leftAtrium(o: { size?: number; calcium?: number; gap?: number; clot?: boolean } = {}): FieldSpec {
  const c = MV.c, r = MV.r, LA: V3 = [-25, 8, -29], ring = (x: number, y: number): number => { const v = (y - c[1]) / (y > c[1] ? r[1] * 0.86 : r[1]); return (Math.hypot((x - c[0]) / r[0], v) - 1) * r[1]; };
  const bowl0 = blend(8, ellipsoid([0, -1, -20], [36, 27, 15]), ellipsoid([-22, 4, -21], [15, 14, 11])), bowl: Sdf = (x, y, z) => bowl0(x, y, z) + 1.4 * Math.exp(-((ring(x, y) / 2.4) ** 2)) * clamp((-z - 24) / 5, 0, 1);
  const sack = blend(3, capsule([LA[0] + 2, LA[1], -25], [LA[0] - 5, LA[1] + 3, -38], 6.2), ellipsoid([LA[0] - 7, LA[1] + 4, -41], [9, 8, 9]));
  const hollow = union(bowl, both((x, y) => ring(x, y) + 0.4, (_x, _y, z) => Math.max(z + 25, -z - 52)), ellipsoid([4, 2, -46], [25, 19, 11.5]), sack, capsule([-14, -17, -26], [-20, -27, -40], 5), capsule([13, -18, -26], [18, -28, -40], 5.4));
  const f = room({
    mouth: [33, 22], hollow, size: o.size ?? 70, at: [-2, 0, -20], deep: 60, name: ["the left atrium", "左心房"], stays: 6, seed: 3, wall: 3,
    outside: [{ kind: "cavityWall" }], inside: [{ kind: "cavityMuscle", in: (x, y, z) => Math.max(z + 36, ring(x, y) - 9) }, { kind: "septumFossa" }],
  });
  const lf = leaflets(c, [r[0] + 1.5, r[1] + 1.5], [MV.al, MV.pm], { thick: o.calcium ? 2.8 : 1.6, sag: 3, seam: -5, seamW: 3.6, gap: o.gap ?? 1, hub: [0, -4.5], lumpy: o.calcium ? 2.4 : 1.2 });
  const chalk: Sdf = (x, y, z) => 0.55 - (o.calcium ?? 0) * 0.55 - fbm3(x * 0.26 + 1, y * 0.26, z * 0.26, 2) * 1.6 - 0.3 * Math.exp(-((ring(x, y) / 3) ** 2));
  f.volumes.push({ id: "mitral", name: n("the mitral valve", "二尖瓣"), solid: o.calcium ? rough(lf, 1.5, 3.2, 5) : lf, lo: [c[0] - r[0] - 3, c[1] - r[1] - 3, c[2] - 15], hi: [c[0] + r[0] + 3, c[1] + r[1] + 3, c[2] + 5], h: 0.68, moves: 0.9, layers: [...(o.calcium ? [{ kind: "leafletCalcium", in: chalk }] : []), { kind: "leaflet" }] });
  if (o.clot) f.volumes.push({ id: "thrombus", name: n("the thrombus in the appendage", "左心耳血栓"), solid: rough(blend(4, ellipsoid([LA[0] - 1, LA[1] + 1, -30], [5.4, 5.6, 6]), ellipsoid([LA[0] - 6, LA[1] + 4, -38], [7, 6.4, 7])), 1.2, 4, 2), lo: [LA[0] - 17, LA[1] - 9, -48], hi: [LA[0] + 7, LA[1] + 14, -20], h: 0.8, moves: 0.6, loose: true, layers: [{ kind: "thrombus", in: (x, y, z) => 0.1 - fbm3(x * 0.2, y * 0.2, z * 0.2, 2) }, { kind: "clot" }] });
  f.props!.push({ id: "chordae", name: n("the chordae", "腱索"), model: "threads", at: [0, 0, 0], up: [0, 1, 0], size: 0.45, args: { along: chords([[-9, -2, -37], [-3, -3, -38], [4, -4, -38], [11, -3, -38], [15, -1, -37], [0, -2, -38]], [[-6, 0, -55], [12, -2, -56]]), count: 3, mat: "tissueValve" }, shown: true });
  f.spots = { appendage: [LA[0], LA[1], -26], anterior: [3, 11, -33], posterior: [3, -8, -33], valve: [3, 1, -34], veins: [-14, -17, -26], annulus: [20, 0, -30] };
  return f;
}
addTissue("thrombus", "clot", { a: [0.20, 0.035, 0.028], b: [0.36, 0.12, 0.085], relief: [0.10, 0.08, 0.03], rough: 0.4, kPa: 6 });

/** Inside the right ventricle, looked into through the tricuspid valve held open: ribs of muscle, papillary muscles, the apex. `occluder`: a lost septal occluder grown into the apex. */
export const APEX = facing([16, -5, -44], [-0.28, 0.10, 0.95]);
export function rightVentricle(o: { size?: number; occluder?: boolean } = {}): FieldSpec {
  const ribs: Sdf[] = [], R = (a: V3, b: V3, r: number, k = 0.7): void => void ribs.push(capsule(a, b, r, r * k));
  for (let i = 0; i < 9; i++) { const y = -21 + i * 5.4, d = 7 * Math.cos(y * 0.07); R([-24 + (i % 3) * 5, y, -35 - d * 0.6], [26 - (i % 2) * 6, y * 0.72 + 2 * Math.sin(i * 2.2), -45 - d], 2.0 + 0.5 * Math.sin(i * 1.7), 0.9); }
  R([-10, 17, -30], [14, 16, -43], 3); R([-20, -14, -33], [2, 12, -44], 2.4); R([4, -20, -40], [22, 10, -46], 2.2);
  const pap = [capsule([-8, 13, -44], [-9, 8, -27], 4.6, 2.6), capsule([8, 19, -44], [5, 13, -29], 4, 2.2), capsule([-14, -16, -40], [-13, -11, -28], 3, 1.8)], band = tube([[-24, -8, -30], [-10, -3, -33], [2, 5, -39], [9, 14, -44]], (u) => 2.6 + 0.8 * Math.abs(u - 0.5));
  const hollow = blend(5, ellipsoid([0, 0, -28], [36, 27, 20]), ellipsoid([13, -3, -37], [22, 20, 16]));
  const f = room({
    mouth: [31, 22], hollow, stands: blend(2.2, ...ribs, ...pap, band), size: o.size ?? 66, at: [1, -1, -24], deep: 62, stays: 6, wall: 4, seed: 9, h: 0.95, name: ["the right ventricle", "右心室"],
    outside: [{ kind: "leaflet", in: (x, y) => slot(31, 22, 2.2)(x, y) - 9 - 2 * noise3(x * 0.14, y * 0.14, 2) }, { kind: "cavityWall" }], inside: [{ kind: "leaflet", in: (x, y, z) => Math.max(-16 - z, -9e9) }, { kind: "tendinous", in: union(...pap.map((q, i) => both(grow(q, 1), (_x, _y, z) => [-31, -33, -31][i] - z))) }, { kind: "trabecula", in: grow(blend(2.2, ...ribs, ...pap, band), 0.7) }, { kind: "cavityMuscle" }],
  });
  f.props!.push({ id: "chordae", name: n("the chordae", "腱索"), model: "threads", at: [0, 0, 0], up: [0, 1, 0], size: 0.42, args: { along: [[-9, 8, -27], [-14, 15, -16], [-19, 17, -9], [-9, 8, -27], [-6, 16, -16], [-5, 20, -8], [-9, 8, -27], [-18, 9, -17], [-27, 8, -9], [5, 13, -29], [8, 18, -17], [9, 20, -8], [5, 13, -29], [14, 15, -18], [21, 15, -8], [5, 13, -29], [0, 18, -16], [1, 21, -8], [-13, -11, -28], [-17, -14, -17], [-20, -16, -9], [-13, -11, -28], [-10, -16, -16], [-8, -20, -8]].map((q, i): V3 => { const g = i % 3 === 2 ? 1.06 / Math.hypot(q[0] / 31, q[1] / 22) : 1; return [q[0] * g, q[1] * g, q[2]]; }), count: 3, mat: "tissueValve" }, shown: true });
  if (o.occluder) {
    const c = APEX.at([0, 0, 0]), film = APEX.put(rough((x, y, z) => { const q = Math.hypot(x, y); return Math.max(q - 9.2 - 1.5 * noise3(x * 0.3, y * 0.3, 1), Math.abs(z - 2.5 + 0.09 * q * q - 1.6 * Math.exp(-(((q - 6) / 3) ** 2))) - 1.7, 2.4 - Math.hypot(x + 2, y - 2)) * 0.8; }, 0.9, 3, 2));
    f.volumes.push({ id: "adhesion", name: n("the scar holding the occluder", "包裹封堵器的粘连组织"), solid: film, lo: [c[0] - 14, c[1] - 14, c[2] - 12], hi: [c[0] + 14, c[1] + 14, c[2] + 12], h: 0.65, moves: 0.7, loose: true, layers: [{ kind: "adherent" }] });
    f.regions = { adhesion: { in: "adhesion", region: APEX.put((x, y, z) => Math.max(Math.hypot(x, y) - 12, Math.abs(z) - 11)), lo: [c[0] - 13, c[1] - 13, c[2] - 11], hi: [c[0] + 13, c[1] + 13, c[2] + 11], name: n("the occluder, free all round", "周缘完全游离的封堵器") } };
    f.props!.push({ id: "occluder", name: n("the lost occluder, about 1 cm", "脱落的封堵器（约1 cm）"), model: "occluder-grown", at: APEX.at([0, 0, 1.4]), dir: APEX.z, up: APEX.y, size: 11, shown: true });
  }
  f.spots = { apex: APEX.at([0, 0, 4]), papillary: [-9, 9, -30], chordae: [-15, 12, -18], band: [-6, -1, -34] };
  return f;
}
addTissue("trabecula", "cavityMuscle" as never, { a: [0.36, 0.080, 0.058], b: [0.50, 0.185, 0.130], vessels: 0, relief: [0.05, 0.08, 0.02] });
addTissue("tendinous", "leaflet" as never, { a: [0.46, 0.24, 0.17], b: [0.58, 0.40, 0.30], pattern: 2, size: 1, hard: "soft" });
addTissue("adherent", "granulation", { a: [0.44, 0.17, 0.12], b: [0.58, 0.33, 0.25], pattern: 2, size: 1.4, vessels: 0.7, sheet: 12, relief: [0.10, 0.12, 0.04], kPa: 12, ooze: 1.2 });
/** A nitinol double disc with its waist and hub, dulled by years in the blood. */
addProp("occluder-grown", (S) => {
  const disc = (z: number, dome: number): Shape => join(...Array.from({ length: 30 }, (_, i) => bar(Array.from({ length: 11 }, (_, k) => { const t = k / 10, r = S * 0.5 * Math.sin(t * Math.PI * 0.5), a = i * 0.2094 + t * (i % 2 ? 0.75 : -0.75); return [Math.cos(a) * r, Math.sin(a) * r, z + dome * (1 - t * t)] as V3; }), S * 0.011, { seg: 5, rings: 12 }))), rim = (z: number): Shape => put(ringOf(S * 0.5, S * 0.018, 40), [0, 0, z]);
  const skin = (z: number, d: number): Shape => lathe([[0, z + d - S * 0.012], [S * 0.25, z + d * 0.75 - S * 0.012], [S * 0.49, z - S * 0.004]], 40, 2);
  return { parts: [P(join(disc(S * 0.10, S * 0.07), disc(-S * 0.10, -S * 0.07), rim(S * 0.10), rim(-S * 0.10), put(rod(S * 0.24, -S * 0.1, S * 0.1, 24))), "titanium"), P(join(skin(S * 0.095, S * 0.06), skin(-S * 0.095, -S * 0.06)), "felt"), P(join(put(rod(S * 0.075, S * 0.14, S * 0.30, 16)), put(ringOf(S * 0.075, S * 0.02, 20), [0, 0, S * 0.30])), "steel")], sink: 0 };
});
/** The side table: a sheet of the patient's own pericardium pinned out, with the patch to be cut from it drawn on (margin "patch"). */
export function patchTable(o: { w: number; h: number; tanned?: boolean; name?: [string, string]; k?: number }): FieldSpec {
  const W = Math.max(o.w, o.h) * 1.55, S = W * 1.5, wave = (x: number, y: number): number => 0.5 * noise3((x / W) * 5, (y / W) * 5, 1) + 0.35 * noise3((x / W) * 11, (y / W) * 11, 3), k = W / 60, th = Math.max(1.1, 1.5 * k), edge = (x: number, y: number): number => (Math.abs((x / W) * 2) ** 5 + Math.abs((y / W) * 2.5) ** 5) ** 0.2 * W * 0.42 - W * 0.42 + 1.6 * k * noise3((x / W) * 9, (y / W) * 9, 6);
  const oval: Sdf = (x, y) => (Math.hypot((x * 2) / o.w, (y * 2) / o.h) - 1) * Math.min(o.w, o.h) * 0.5;
  return {
    ...over2(S, [0, 0, 0], 0.22), down: [0, 0, -1],
    volumes: [
      { id: "towel", name: n("the wet towel", "湿巾"), solid: (x, y, z) => (z + th * 1.7 - 0.9 * k * fbm3((x / W) * 3, (y / W) * 3, 7, 2) - 0.25 * k) * 0.95, lo: [-S, -S * 0.66, -6 * k - th], hi: [S, S * 0.66, 2 * k], h: S / 70, moves: 0, still: true, layers: [{ kind: "wetTowel" }] },
      { id: "sheet", name: o.name ? n(...o.name) : n("the sheet of pericardium", "心包片"), solid: (x, y, z) => Math.max(Math.abs(z - k * wave(x, y)) - th / 2, edge(x, y)) * 0.92, lo: [-W * 0.6, -W * 0.5, -3 * k - th], hi: [W * 0.6, W * 0.5, 3 * k + th], h: th / 2.6, moves: 0, layers: [{ kind: o.tanned ? "tannedPericardium" : "ownPericardium" }] },
    ],
    margins: [{ id: "patch", in: "sheet", region: oval, lo: [-o.w * 0.6, -o.h * 0.6, -2 * k - th], hi: [o.w * 0.6, o.h * 0.6, 2 * k + th], name: n("the patch, cut to size", "按尺寸剪裁的补片") }],
    drape: { shape: "none", w: 1, h: 1, z: 0 }, lo: [-W * 0.6, -W * 0.5, -4 * k], hi: [W * 0.6, W * 0.5, 4 * k],
  };
}
addTissue("wetTowel", "scar", { a: [0.022, 0.125, 0.145], b: [0.040, 0.19, 0.215], c: [0.02, 0.1, 0.12], under: [0.03, 0.15, 0.17], thin: 0.05, pattern: 0, size: 1, relief: [0.05, 0.05, 0.10], rough: 0.95, wet: 0, vessels: 0, ooze: 0 });

/* ---------------- what the pump, the clamp and the drugs do ---------------- */

/** On the heart-lung machine with the heart still beating, emptied. */
export const onPump = (t: Theatre): void => t.body.add({ id: "cpb", svr: 0.86, hr: 0.9, etco2: -24, on: 14, last: Infinity, off: 16 });
/** The clamp is on and the heart stopped: flow without a pulse. */
export const arrest = (t: Theatre): void => t.body.bypass(true);
/** The coronaries fill again and it beats by itself. */
export const restart = (t: Theatre): void => t.body.bypass(false);
export const offPump = (t: Theatre): void => t.body.end("cpb");

/* ---------------- lines and clamps in the open chest ---------------- */

/** A place in the open chest in a chest `k` times adult size. */
export const sc = (p: V3, k = 1): V3 => [p[0] * k, p[1] * k, p[2] * k];
const LINES = {
  art: { at: [-7, 78, -36] as V3, along: [[0, -3, -12], [0, 0, 0], [2, 4, 24], [7, 12, 46], [26, 24, 57], [62, 34, 55], [140, 40, 40]] as V3[], r: 3.6 },
  svc: { at: [-40, 50, -50] as V3, along: [[1, 6, -9], [0, 0, 0], [-1, 1, 30], [-5, 1, 58], [-25, -4, 73], [-62, -14, 69], [-140, -30, 50]] as V3[], r: 4.7 },
  ivc: { at: [-38, -34, -44] as V3, along: [[2, -7, -9], [0, 0, 0], [-3, -2, 26], [-7, -5, 51], [-27, -9, 65], [-64, -12, 61], [-140, -8, 44]] as V3[], r: 5.2 },
  root: { at: [-2.5, 43, -34] as V3, along: [[0, 0, -4], [0, 0, 0], [-1, 3, 14], [-9, 10, 40], [-42, 20, 57], [-84, 26, 54], [-150, 30, 44]] as V3[], r: 1.7 },
};
/** What is brought to the open chest for bypass: cannulas in their purse-strings, tapes, clamp, drains and pacing wires (all hidden until placed). `x-off` is the same thing being taken away. */
export function bypassGear(o: { clampAt?: number; ao?: number; drains?: number } = {}): PropSpec[] {
  const up: V3 = [0, 1, 0], line = (id: string, name: Name, k: keyof typeof LINES, blood: string, tip?: string): PropSpec => ({ id, name, model: "line", at: LINES[k].at, up, size: LINES[k].r, args: { along: LINES[k].along, blood, ...(tip ? { tip } : {}), wound: k === "root" ? 0 : 0.42 } });
  const art = line("art", n("the arterial cannula", "主动脉插管"), "art", "bloodA", "red"), svc = line("svc", n("the upper caval cannula", "上腔静脉插管"), "svc", "bloodV", "blue"), ivc = line("ivc", n("the lower caval cannula", "下腔静脉插管"), "ivc", "bloodV", "blue"), root = line("root", n("the cardioplegia needle in the aortic root", "主动脉根部灌注针"), "root", "clear");
  const yc = o.clampAt ?? 60, clampP: PropSpec = { id: "clamp", name: n("the aortic cross-clamp", "主动脉阻断钳"), model: "cross-clamp", at: [-7, yc, -49], up: [0, 1, 0.12], dir: [0, -0.12, 1], size: 34, args: { gap: 5, way: 1 } };
  const purse = (id: string, p: V3, r: number, lean: V3): PropSpec => ({ id, name: n("the purse-string", "荷包缝线"), model: "purse", at: [p[0], p[1], p[2] - 0.4], up, size: r, args: { lean, snare: r * 5 } });
  const wires: V3[] = [[20, -30, -27], [23, -34, -24.5], [27, -39, -25], [36, -58, -20], [58, -84, 2], [70, -100, 8], [16, -34, -26.5], [19, -39, -24.5], [23, -44, -25.5], [33, -62, -20], [52, -88, 2], [64, -106, 8]];
  return [
    purse("purse-art", LINES.art.at, 6.4, [0.5, -0.7, 1]), purse("purse-svc", LINES.svc.at, 7.4, [0.15, -0.35, 1.1]), purse("purse-ivc", LINES.ivc.at, 8, [0.1, 0.35, 1.1]), art, svc, ivc, root, clampP,
    { id: "tape-svc", name: n("the snare round the upper cava", "上腔静脉阻断带"), model: "tape", at: [-39, 68, -62], up, size: 11.5, args: { lean: [0.5, 0.35, 1] } }, { id: "tape-ivc", name: n("the snare round the lower cava", "下腔静脉阻断带"), model: "tape", at: [-33, -49, -76], dir: [0, 0.4, 0.92], up: [0, 1, -0.4], size: 14.5, args: { lean: [-0.35, -0.5, 1] } },
    taken(art, [30, 34, 26]), taken(svc, [-34, 24, 26]), taken(ivc, [-34, -20, 26]), taken(root, [-30, 22, 24]), taken(clampP, [34, 20, 40]),
    { id: "wires", name: n("the temporary pacing wires", "临时起搏导线"), model: "threads", at: [20, -34, -25], up, size: 0.5, args: { along: wires.map((p): V3 => [p[0] - 20, p[1] + 34, p[2] + 25]), count: 6, mat: "steel" } },
    { id: "drain1", name: n("the mediastinal drain", "纵隔引流管"), model: "chest-drain", at: [4, -20, -21], up, size: 4.2, args: { along: [[-4, 78, -6], [6, 50, -3], [10, 20, -1], [6, -16, -1], [-4, -52, 3], [-10, -86, 26], [-16, -130, 30]] } },
    { id: "drain2", name: n("the pericardial drain", "心包引流管"), model: "chest-drain", at: [32, -62, -44], up, size: 4.2, args: { along: [[22, 46, -24], [26, 20, -16], [20, -6, -4], [4, -14, 8], [-12, -26, 44], [-20, -66, 52]] } },
  ];
}
/** Taking a thing away by hand: draw it out of the wound. */
export const remove = (id: string, from: V3, say: Name, then?: (t: Theatre) => void, k = 1): Goal => ({ do: "place", prop: `${id}-off`, tol: 7, say, from: sc(from, k), first: (t) => { const q = t.field.props.get(`${id}-off`)!; t.field.show(id, false); q.phase = q.goalPhase = 1; }, then: (t) => { t.field.show(`${id}-off`, false); then?.(t); } });
/** The same thing at the place it is taken to (`by` away from where it lies). */
export const taken = (p: PropSpec, by: V3): PropSpec => ({ ...p, id: `${p.id}-off`, shown: false, at: [p.at[0] + by[0], p.at[1] + by[1], p.at[2] + by[2]] });
/** What bleeds as a consequence of what was just cut: points at rest, mL/min each at a normal pressure (scaled with the size of the patient's field). */
export const oozing = (t: Theatre, at: V3[], ml: number, k = 1): void => at.forEach((p, i) => t.field.blood.open(`cut-${t.stepAt}-${t.goalAt}-${i}`, sc(p, k), "ooze", ml * k ** 2));
/** A cut that has gone through leaves no strands: the kerf is made a little wider all along it (thin walls, cut on the slant). */
export const cleanCut = (id: string) => (t: Theatre): void => {
  const f = t.field, s = f.slit(id);
  for (const v of s.spec.in) { const h = f.vols.get(v)!.vol.h; for (let i = 0; i < 30; i++) { const g = f.wedge(s, i / 30, (i + 1) / 30, s.spec.depth, h * 1.75); f.take(v, g.shape, g.lo, g.hi, { at: g.at, dry: 0.1 }); } }
};
/** One retractor holds two layers: the deeper wound opens with the one above it (from 0.32 of its width on), until let go. */
export const yoke = (t: Theatre, lead: string, follow: string): void => { const w = t.field.slit(lead), b = t.field.slit(follow); Object.defineProperty(b, "want", { configurable: true, enumerable: true, get: () => clamp((w.want / w.spec.max - 0.32) / 0.66, 0, 1) * b.spec.max, set: (v: number) => { w.want = w.spec.max * (0.32 + (0.68 * v) / b.spec.max); } }); };
export const unyoke = (t: Theatre, follow: string): void => void Object.defineProperty(t.field.slit(follow), "want", { configurable: true, enumerable: true, writable: true, value: t.field.slit(follow).spec.max });
/** Skin to slung pericardium. The skin field is `skin`, the open chest `main`, built with `closed: true`. */
export const openGoals = (o: { bone?: Name; k?: number; thymus?: Name } = {}): Goal[] => [
  { do: "cut", in: "skin", slit: "wound", say: n("Cut the skin and fat along the midline, notch to xiphoid", "沿正中线切开皮肤和皮下脂肪：胸骨上切迹至剑突") },
  { do: "open", slit: "wound", share: 0.32, say: n("Part the fat until the front of the breastbone shows", "牵开皮下组织，显露胸骨前面"), then: (t) => { t.field.slit("wound").want = t.field.slit("wound").spec.max * 0.32; } },
  { do: "cut", slit: "bone", tool: "sternotome", say: o.bone ?? n("Lungs down for a moment: run the saw up the middle of the breastbone", "暂停通气：沿胸骨正中锯开胸骨"), then: (t) => oozing(t, [[2.5, 62, -17], [-2.5, 34, -16], [2.5, 8, -16], [-2.5, -20, -16], [2.5, -48, -17]], 10, o.k) },
  { do: "seal", say: n("Stop the bleeding points on the edges of the bone and periosteum", "处理骨缘和骨膜的出血点") },
  { do: "open", slit: "wound", share: 0.98, say: n("Set the spreader and open the chest slowly", "放置胸骨牵开器，缓慢撑开"), first: (t) => yoke(t, "wound", "bone"), then: (t) => { unyoke(t, "bone"); t.field.show("spreader"); } },
  { do: "clear", in: "main", region: "thymus", tool: "dissector", share: 0.7, say: o.thymus ?? n("Sweep the thymic fat off the upper pericardium", "推开心包上部的胸腺脂肪") },
  { do: "cut", slit: "peri", tool: "bovie", say: n("Open the pericardium lengthwise, away from the heart beating under it", "纵行切开心包，避开其下跳动的心脏") },
  { do: "open", slit: "peri", say: n("Draw the edges of the pericardium apart", "向两侧牵开心包切缘"), then: (t) => { const s = t.field.slit("peri"); s.want = 0; s.gape.fill(0); s.cut.fill(0); t.field.show("sac", false); t.field.show("cradle"); } },
  { do: "hold", at: sc([-50, 0, -22], o.k), tool: "needle", s: 1.8, of: n("the edges of the pericardium: sew them up to the sides of the wound, which lifts the heart", "心包切缘：悬吊缝合于切口两侧，托起心脏"), then: (t) => t.field.show("stays") },
];
/** Heparin, ACT, purse-strings, cannulas, pump. */
export const cannulate = (o: { flow?: [number, number]; act?: number; k?: number } = {}): Goal[] => {
  const act = o.act ?? 480;
  return [
    { do: "dial", in: "main", label: n("heparin, given IV", "肝素静脉用量"), unit: "U/kg", min: 50, max: 600, step: 10, start: 100, ok: [300, 400] },
    { do: "hold", at: sc(LINES.art.at, o.k), tool: "needle", s: 1.6, of: n("two purse-strings in the ascending aorta", "升主动脉两道荷包缝线"), then: (t) => t.field.show("purse-art") },
    { do: "dial", label: n("ACT you wait for before a cannula goes in", "插管前须达到的ACT"), unit: "s", min: 100, max: 700, step: 10, start: 160, ok: [act, 700] },
    { do: "place", prop: "art", tol: 4, say: n("Open the aorta inside the purse-string and slide the arterial cannula in", "在荷包内切开主动脉，插入主动脉插管") },
    { do: "hold", at: sc(LINES.svc.at, o.k), tool: "needle", s: 1.6, of: n("the purse-strings for the upper and lower cava", "上、下腔静脉荷包缝线"), then: (t) => { t.field.show("purse-svc"); t.field.show("purse-ivc"); } },
    { do: "place", prop: "svc", tol: 4 },
    { do: "place", prop: "ivc", tol: 4 },
    { do: "dial", label: n("pump flow", "体外循环流量"), unit: "L/min/m²", min: 0, max: 3.6, step: 0.2, start: 0, ok: o.flow ?? [2.2, 2.6], then: onPump },
  ];
};
const pinch = (t: Theatre, on: boolean): void => { if (!t.field.vols.has("aorta-clamped")) return; t.field.show("aorta", !on); t.field.show("aorta-clamped", on); };
/** Needle in the root, clamp, cardioplegia, snares. */
export const clampGoals = (o: { ml?: number; snare?: boolean; k?: number } = {}): Goal[] => [
  { do: "place", prop: "root", tol: 4 },
  { do: "place", prop: "clamp", tol: 4, say: n("Set the clamp across the ascending aorta, between the cannula and the root", "在插管与主动脉根部之间横向阻断升主动脉"), then: (t) => pinch(t, true) },
  { do: "hold", at: sc(LINES.root.at, o.k), tool: "syringe", s: 3.2, of: n("cold cardioplegia into the root, until the heart is still", "根部灌注冷停搏液，直到心脏完全停跳"), reads: { label: n("Cardioplegia given", "停搏液用量"), from: 0, to: o.ml ?? 1000, unit: "mL" }, then: arrest },
  ...(o.snare === false ? [] : [{ do: "place" as const, prop: "tape-svc", tol: 4 }, { do: "place" as const, prop: "tape-ivc", tol: 4 }]),
];
/** De-airing, clamp off, the heart beats again. */
export const unclampGoals = (o: { k?: number } = {}): Goal[] => [
  { do: "hold", in: "main", at: sc(LINES.root.at, o.k), tool: "suction", s: 3, of: n("the root vent: head down, lungs inflated, until no bubbles are seen on echo", "根部排气：头低位、膨肺，直到食管超声未见气泡"), reads: { label: n("Air seen on echo", "超声所见气泡"), from: 100, to: 0, unit: "%" } },
  remove("clamp", [-7, 60, -49], n("Take the cross-clamp off, with the root still vented, and watch the heart", "保持根部排气，松开阻断钳，观察心脏复跳"), (t) => { pinch(t, false); restart(t); }, o.k),
];
/** Off the pump: snares off, venous lines out, protamine, arterial line out. */
export const weanGoals = (o: { root?: boolean; k?: number; tapes?: boolean } = {}): Goal[] => [
  ...(o.root === false ? [] : [remove("root", LINES.root.at, n("Draw the root needle out and tie its stitch", "拔除根部灌注针并结扎"), undefined, o.k)]),
  ...(o.tapes ? [{ do: "press" as const, label: n("Let go the snares round both cavae", "松开上下腔静脉阻断带"), cue: "click", then: (t: Theatre) => { t.field.show("tape-svc", false); t.field.show("tape-ivc", false); } }] : []),
  { do: "dial", in: "main", label: n("pump flow, brought down as the heart takes over", "随心脏恢复逐步下调的泵流量"), unit: "%", min: 0, max: 100, step: 5, start: 100, ok: [0, 0], then: (t) => { offPump(t); if (!o.tapes) { t.field.show("tape-svc", false); t.field.show("tape-ivc", false); } } },
  remove("svc", LINES.svc.at, n("Draw out the upper caval cannula and tie its purse-string", "拔除上腔静脉插管并收紧荷包"), (t) => t.field.show("purse-svc", false), o.k),
  remove("ivc", LINES.ivc.at, n("Draw out the lower caval cannula and tie its purse-string", "拔除下腔静脉插管并收紧荷包"), (t) => t.field.show("purse-ivc", false), o.k),
  { do: "dial", label: n("protamine, given slowly, for each 100 U of heparin", "每100 U肝素对应的鱼精蛋白（缓慢静注）"), unit: "mg", min: 0, max: 3, step: 0.1, start: 0, ok: [0.8, 1.2], then: (t) => t.body.add({ id: "protamine", svr: 0.9, on: 10, last: 15, off: 30 }) },
  remove("art", LINES.art.at, n("With the ACT back to baseline, take out the arterial cannula and tie down the purse-strings", "ACT恢复基线后，拔除主动脉插管并结扎荷包"), (t) => t.field.show("purse-art", false), o.k),
];
/** Bleeding points, wires, drains, sternal wires, skin. */
export const closeGoals = (o: { wires?: boolean; drains?: string[]; bone?: number; skin?: number; k?: number } = {}): Goal[] => [
  { do: "seal", say: n("Look round the suture lines and raw edges, and stop what still bleeds", "检查各缝合口和创缘，彻底止血"), first: (t) => oozing(t, [LINES.art.at, [-36, -20, -35], [26, 48, -33], [-34, 8, -36]], 6, o.k) },
  ...(o.wires === false ? [] : [{ do: "place" as const, prop: "wires", tol: 5 }]),
  ...(o.drains ?? ["drain2", "drain1"]).map((d): Goal => ({ do: "place", prop: d, tol: 6 })),
  { do: "stitch", in: "skin", slit: "bone", n: o.bone ?? 6, say: n("Wire the breastbone together", "钢丝固定胸骨"), first: (t) => { t.field.show("spreader", false); const w = t.field.slit("wound"), b = t.field.slit("bone"); w.want = w.spec.max * 0.4; b.want = b.spec.max * 0.35; } },
  { do: "stitch", slit: "wound", n: o.skin ?? 9, say: n("Close the fat and skin in layers", "逐层缝合皮下组织和皮肤") },
];

/** The two cuts into the heart that most of these operations start from, in the open chest: the right atrium beside its groove, the main pulmonary artery lengthwise. */
export const ATRIOTOMY: SlitSpec = { id: "atriotomy", name: n("the right atrium, beside the groove", "右心房切口（平行于房室沟）"), path: [[-35, 13, -34], [-36.5, 2, -34], [-36.5, -10, -34], [-35, -24, -36]], out: [-0.12, 0, 0.99], depth: 5, max: 13, in: ["heart"], thread: "prolene", spring: 0.75 };
export const ARTERIOTOMY: SlitSpec = { id: "arteriotomy", name: n("the main pulmonary artery, lengthwise", "主肺动脉纵切口"), path: [[19.5, 31, -34], [23, 40, -33], [27, 49, -36], [31, 57, -41]], out: [0, 0, 1], depth: 4.5, max: 11, in: ["pa"], thread: "prolene", spring: 0.75 };
/** Leaflets to be cut out along their ring (margin "leaflets"): `F` where the valve sits, `r` its radii less a rim. */
export const excise = (vol: string, F: ReturnType<typeof facing>, r: [number, number], name: Name, width = 1.5): NonNullable<FieldSpec["margins"]>[number] => { const c = F.at([0, 0, 0]), m = Math.max(...r) + 2; return { id: "leaflets", in: vol, region: F.put((x, y) => (Math.hypot(x / r[0], y / r[1]) - 1) * Math.min(...r)), lo: [c[0] - m, c[1] - m, c[2] - 14], hi: [c[0] + m, c[1] + m, c[2] + 13], width, name }; };
/** A ring of stitches round a valve seat: nothing is cut, each stitch crosses the ring. */
export const seat = (id: string, vol: string, F: ReturnType<typeof facing>, r: number, name: Name, o: { ry?: number; z?: number; from?: number; to?: number; thread?: SlitSpec["thread"] } = {}): SlitSpec => ({ id, name, path: circle(F, r, o.z ?? 1, o.from, o.to, 26, o.ry), out: F.z, depth: 1, max: 1, in: [vol], thread: o.thread ?? "prolene", spring: 0 });
/** An annuloplasty ring, open at the septal side where the conduction tissue runs. */
addProp("tricuspid-ring", (S, a) => { const rx = S * 0.5, ry = num(a, "ry", S * 0.82) * 0.5, g0 = num(a, "from", -0.45), g1 = num(a, "to", 3.4), at = (u: number): V3 => { const t = g0 + (g1 - g0) * u; return [Math.cos(t) * rx, Math.sin(t) * ry, 0.5 * Math.sin(3 * t)]; }, L = Array.from({ length: 40 }, (_, i) => at(i / 39)); return { parts: [P(bar(L, S * 0.045, { seg: 14, rings: 110 }), "felt"), P(join(...Array.from({ length: 11 }, (_, i) => { const t = g0 + ((g1 - g0) * (i + 0.5)) / 11, c = Math.cos(t), q = Math.sin(t); return bar([[c * rx * 0.88, q * ry * 0.88, -0.2], [c * rx, q * ry, S * 0.055], [c * rx * 1.13, q * ry * 1.13, -0.4]], S * 0.009, { seg: 5 }); })), "thread")], sink: 6 }; });
/** What a sizer shows: a plastic disc on a handle. */
addProp("sizer", (S) => ({ parts: [P(lathe([[0, 0], [S * 0.47, 0], [S * 0.5, S * 0.03], [S * 0.5, S * 0.16], [S * 0.46, S * 0.19], [0, S * 0.19]], 48, 0.8), "blue"), P(bar([[0, 0, S * 0.19], [0, 0, S * 0.7], [-S * 0.4, -S * 0.6, S * 1.6]], S * 0.05, { seg: 12 }), "steel")], sink: 4 }));

/**
 * The outflow of a narrow right heart laid open from the pulmonary artery (left) across the valve ring to the infundibulum (right):
 * thickened leaflets on the far wall, bundles of muscle crowding the outflow (region "bundles"), thick lumps on the ring (region "lumps").
 */
export function openOutflow(o: { size?: number; R?: number } = {}): FieldSpec {
  const R = o.R ?? 8.7, F = facing([1, 0, -17], [-0.80, 0, 0.60]);
  const pa = tube([[-52, 4, -30], [-34, 2, -22], [-16, 0, -18], [-4, 0, -17]], (u) => 13.5 - 1.5 * u), neck = tube([[-6, 0, -17], [1, 0, -17], [9, 0, -19]], R + 0.4), rv = tube([[6, 0, -18], [18, 0, -21], [34, 0, -26], [44, 0, -32]], (u) => R + 1.5 + 7 * u), branch = tube([[-26, -4, -26], [-34, -14, -36], [-40, -20, -46]], 6.5);
  const hollow = blend(3, pa, neck, rv, branch), rb = (pts: V3[], r: number): Sdf => tube(pts, (u) => r * (0.72 + 0.55 * Math.sin(Math.PI * u)));
  const bundles = blend(1.6, rb([[8, -11, -20], [15, -4, -24.5], [26, 2, -29], [35, 10, -29]], 4.3), rb([[9, 11, -20], [15, 5.5, -24], [23, 6.5, -27], [32, 13, -25]], 4.0), rb([[13, -11, -24], [21, -8, -28], [32, -9, -31]], 3.6), rb([[8, 0, -27], [18, -1.5, -30], [30, -4, -35]], 3.4));
  const f = room({
    mouth: [38, 13.5], hollow, stands: both(rough(bundles, 0.7, 5, 2), (x) => 6.5 - x), size: o.size ?? 70, at: [0, -1, -14], deep: 52, stays: 8, wall: 3, seed: 5, h: 0.95, name: ["the opened outflow tract", "切开的右心室流出道"],
    outside: [{ kind: "epifat", in: (x, y) => 3 * fbm3(x / 9, y / 9, 3, 2) + Math.abs(x - 5) - 2.6 }, { kind: "pulmonary", in: (x) => x - 4 }, { kind: "epicardium" }],
    inside: [{ kind: "trabecula", in: both(grow(bundles, 0.8), (x) => 6 - x) }, { kind: "leaflet", in: F.put((_x, _y, z) => Math.abs(z) - 2.2) }, { kind: "pulmonary", in: (x, _y, z) => x - 2 - (z + 17) * 0.6 }, { kind: "cavityMuscle" }],
  });
  const cusp = F.put(rough(leaflets([0, 0, 0.5], [R + 2, R + 2], [Math.PI * 0.5, Math.PI * 1.5], { thick: 2.6, sag: 3.5, seam: 3, seamW: 3, gap: 2.4, lumpy: 1.6 }), 0.8, 2.6, 4)), low: Sdf = (x, y, z) => cusp(x, y, z);
  const lumps = rough(union(...[[-0.4, 0.95], [0.9, 1], [2.4, 0.98], [3.6, 1.0], [4.7, 0.95]].map(([a, k]) => { const p = F.at([Math.cos(a) * R * k, Math.sin(a) * R * k, 1]); return ellipsoid(p, [2.4, 2.6, 2.4]); })), 1, 2.2, 6);
  f.volumes.push({ id: "cusps", name: n("the thickened pulmonary leaflets", "增厚的肺动脉瓣瓣叶"), solid: low, lo: [-14, -14, -32], hi: [15, 14, -5], h: 0.6, moves: 0.9, layers: [{ kind: "leaflet" }] }, { id: "debris", name: n("the thickened, chalky tissue on the ring", "瓣环增厚钙化组织"), solid: lumps, lo: [-12, -14, -30], hi: [15, 14, -6], h: 0.65, moves: 0.9, layers: [{ kind: "leafletCalcium", in: (x, y, z) => 0.1 - fbm3(x * 0.3, y * 0.3, z * 0.3, 2) }, { kind: "leaflet" }] });
  f.regions = {
    lumps: { in: "debris", region: () => -4, lo: [-11, -13, -29], hi: [14, 13, -7], name: n("the ring, clear of thickened tissue", "清除增厚组织后的瓣环") },
    bundles: { in: "room", region: both(both(grow(bundles, 2.5), (x) => 7 - x), (_x, _y, z) => z + 14), lo: [8, -16, -38], hi: [37, 17, -15], name: n("the outflow, freed of its muscle bundles", "切除肥厚肌束后的流出道") },
  };
  const half = (x: number): number => 13.5 * Math.max(0, 1 - Math.abs(x / 38) ** 2.2) ** (1 / 2.2) + 1.8, seam = 2, out = (from: number, to: number): V3[] => {
    const N = 26, M = 11, o: V3[] = []; for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const u = i / (N - 1), x = from + (to - from) * u, v = (j / (M - 1)) * 2 - 1, q = Math.min(half(x), 1.4 + 1.3 * Math.sqrt(Math.max(0, 39.6 - Math.abs(x)) * 8)), y = v * q; o.push([x, y, 1.6 + 3.2 * (1 - v * v) * Math.min(1, q / 9) - 0.0034 * x * x * 0.8]); } return o;
  };
  const patch = (id: string, name: Name, from: number, to: number): PropSpec => ({ id, name, model: "laid-patch", at: [(from + to) / 2, 0, 0], up: [0, 1, 0], size: 40, args: { along: out(from, to).map((q): V3 => [q[0] - (from + to) / 2, q[1], q[2]]), count: 11, sink: 6, ...(from > 0 ? { stitch: true } : {}) } });
  f.props!.push(patch("patch-pa", n("the patch on the pulmonary artery", "肺动脉补片"), -39.4, seam), patch("patch-rv", n("the patch on the infundibulum", "漏斗部补片"), seam, 39.4));
  const edge = (a: number, b: number): V3[] => { const up: V3[] = Array.from({ length: 13 }, (_, i) => { const x = a + ((b - a) * i) / 12; return [x, half(x) * (i === 12 ? 0 : 1) + 0.6, 0]; }); return [...up, ...up.slice(0, 12).reverse().map((q): V3 => [q[0], -q[1], 0])]; };
  f.slits = [{ id: "sew-pa", name: n("the edge of the pulmonary artery", "肺动脉切缘"), path: edge(seam, -40), out: [0, 0, 1], depth: 1, max: 1, in: ["room"], thread: "prolene", spring: 0 }, { id: "sew-rv", name: n("the edge of the infundibulum", "漏斗部切缘"), path: edge(seam, 40), out: [0, 0, 1], depth: 1, max: 1, in: ["room"], thread: "prolene", spring: 0 }];
  f.spots = { ring: [1, 0, -19], branches: [-34, -4, -30], outflow: [20, 0, -25], valve: [0, 0, -17] };
  return f;
}

/** A soft sheet through a grid of points (`count` to a row, given in `along` about its place): a patch as it lies when sewn in. `stitch`: a seam along its first row; `edge`: stitches all round. */
addProp("laid-patch", (S, a) => {
  const g = a.along as V3[], m = num(a, "count", 9), k = g.length / m, at = (u: number, v: number): V3 => { const x = clamp(u, 0, 1) * (k - 1), y = clamp(v, 0, 1) * (m - 1), i = Math.min(k - 2, Math.floor(x)), j = Math.min(m - 2, Math.floor(y)), p = x - i, q = y - j, A = g[i * m + j], B = g[(i + 1) * m + j], C = g[i * m + j + 1], D = g[(i + 1) * m + j + 1]; return [0, 1, 2].map((d) => (A[d] * (1 - p) + B[d] * p) * (1 - q) + (C[d] * (1 - p) + D[d] * p) * q) as V3; };
  const f = (u: number, v: number): V3 => { const p = at(u, v), w = Math.sin(Math.PI * u) * Math.sin(Math.PI * v); return [p[0], p[1], p[2] + S * 0.016 * noise3(p[0] / S * 9, p[1] / S * 9, 1) + S * 0.007 * noise3(p[0] / S * 34, p[1] / S * 12, 5) + S * 0.01 * noise3(p[0] / S * 5, p[1] / S * 20, 3) * w]; };
  const run = (e: (t: number) => [number, number], c: number, side: V3): Shape => join(...Array.from({ length: c }, (_, i) => { const [u, v] = e((i + 0.4) / c), [u2, v2] = e((i + 0.75) / c), p = f(u, v), q = f(u2, v2); return bar([[p[0] - side[0], p[1] - side[1], p[2] - S * 0.012], [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.max(p[2], q[2]) + S * 0.022], [q[0] + side[0], q[1] + side[1], q[2] - S * 0.012]], S * 0.0085, { seg: 5 }); }));
  const threads: Shape[] = [], b = S * 0.03;
  if (a.stitch) threads.push(run((t) => [0.012, 0.04 + 0.92 * t], 9, [b, 0, 0]));
  if (a.edge) threads.push(run((t) => [0.04 + 0.92 * t, 0.03], 10, [0, -b, 0]), run((t) => [0.04 + 0.92 * t, 0.97], 10, [0, b, 0]));
  return { parts: [P(sheet(f, 70, 30), (a.mat as string) ?? "pericard"), ...(threads.length ? [P(join(...threads), "thread")] : [])], sink: num(a, "sink", S * 0.2) };
});
/** A patch lying on shapes: along a line `mid` (x, y), as wide as `wide` at its middle, pointed at both ends. */
export function patchOn(s: Sdf, id: string, name: Name, mid: [number, number][], wide: number, o: { mat?: string; lift?: number } = {}): PropSpec {
  const c = new Curve(mid.map(([x, y]): V3 => [x, y, 0]), 10), N = 20, M = 9, g: V3[] = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const u = i / (N - 1), p = c.at(u), t = c.tangent(u), v = (j / (M - 1)) * 2 - 1, w = (wide / 2) * Math.max(0.06, Math.sin(Math.PI * clamp(u, 0.01, 0.99))) ** 0.62; g.push([p[0] - t[1] * v * w, p[1] + t[0] * v * w, 0]); }
  const L = laid(s, g, 0.7), q = L[Math.floor(N / 2) * M + 4], at: V3 = [q[0], q[1], q[2]];
  return { id, name, model: "laid-patch", at, up: [0, 1, 0], size: 40, args: { along: L.map((r, i): V3 => { const v = ((i % M) / (M - 1)) * 2 - 1; return [r[0] - at[0], r[1] - at[1], r[2] - at[2] + (o.lift ?? 1.4) * (1 - v * v)]; }), count: M, edge: true, ...(o.mat ? { mat: o.mat } : {}) } };
}

/* ---------------- the apex, the left appendage ---------------- */

/** The heart lifted out on wet packs so that its apex faces the surgeon: where a pump is sewn in. `core` the hole its knife makes (mm across). */
export const LV = facing([4, 2, -6], [0.10, -0.06, 1]);
export function apexUp(o: { core?: number; size?: number } = {}): FieldSpec {
  const r = (o.core ?? 21) / 2, body = blend(14, ellipsoid([4, 4, -46], [50, 44, 41]), ellipsoid([-30, 24, -52], [38, 34, 34])), ivs = laid(body, [[-46, 34, 0], [-32, 24, 0], [-20, 17, 0], [-10, 14, 0], [0, 15, 0], [10, 20, 0]]), sink = ivs.map((p): V3 => [p[0], p[1], p[2] - 2.6]);
  const fatS = rough(tube(sink, (u) => 5.6 - 2.6 * u), 1.5, 7, 4), whole = blend(3, body, fatty(tube(sink, (u) => 5 - 2.4 * u), 0.8, 5, 6)), on = (p: [number, number][]): V3[] => laid(whole, p.map(([x, y]): V3 => [x, y, 0]), -0.4);
  const art = union(tube(on([[-46, 33], [-32, 23], [-20, 16], [-10, 13], [0, 14], [8, 18]]), (u) => 1.6 - 0.8 * u), tube(on([[-26, 20], [-18, 6], [-16, -8], [-20, -22]]), (u) => 1.1 - 0.5 * u), tube(on([[26, 30], [30, 16], [28, 2], [24, -8]]), (u) => 1.1 - 0.5 * u)), vein = union(tube(on([[-44, 38], [-30, 28], [-18, 21], [-6, 18]]), 1.0), tube(on([[-10, -34], [2, -26], [12, -22], [20, -14]]), (u) => 1.2 - 0.6 * u));
  // the hollow of the ventricle, thin-walled, with its ribs of muscle and the cords beyond
  const cave = ellipsoid([4, 3, -48], [36, 31, 30.5]), ribs: Sdf[] = [];
  for (let i = 0; i < 9; i++) { const a = i * 0.698 + 0.3, c = Math.cos(a), s = Math.sin(a); ribs.push(capsule([4 + c * 9, 3 + s * 8, -19.5], [4 + c * 24, 3 + s * 21, -34], 1.9, 2.6)); }
  ribs.push(capsule([-6, 6, -21], [12, -2, -22], 1.9), capsule([8, 12, -22], [14, -6, -25], 1.6));
  const crowd = blend(1.4, ...ribs), solid = union(cut(blend(1.2, whole, art, vein), cave), both(crowd, grow(cave, 1)));
  const packs: Sdf = (x, y, z) => { const d = Math.hypot((x - 2) / 1.16, y - 4); return Math.max(Math.abs(z + 40 - 11 * Math.exp(-(((d - 60) / 14) ** 2)) - 4 * fbm3(x / 26, y / 26, 1, 2)) - 5, 40 - d) * 0.6; };
  const C = LV, c = C.at([0, 0, 0]);
  const cuff = seat("cuff-line", "heart", C, r + 5.4, n("the apex, round the coring site", "心尖打孔处周缘"), { z: 0 });
  return {
    ...over2(o.size ?? 92, [4, 2, -12], 0.2), down: [0, 0, -1],
    volumes: [
      { id: "heart", name: n("the left ventricle", "左心室"), solid: rough(solid, 0.35, 6, 3), lo: [-66, -44, -66], hi: [58, 58, 2], h: 1.2, moves: 0.8, beats: 2.2, layers: [{ kind: "coronary", in: grow(art, 0.15) }, { kind: "cardiacVein", in: grow(vein, 0.1) }, { kind: "epifat", in: grow(fatS, 0.5) }, { kind: "trabecula", in: both(grow(crowd, 0.8), grow(cave, 0.8)) }, { kind: "cavityWall", in: grow(cave, 1.4) }, { kind: "epicardium", to: 2.2 }, { kind: "cavityMuscle" }] },
      { id: "packs", name: n("wet packs behind the heart", "心后垫湿纱布"), solid: packs, lo: [-92, -66, -58], hi: [94, 70, -20], h: 2.2, moves: 0.1, still: true, layers: [{ kind: "wetPack" }] },
    ],
    margins: [{ id: "core", in: "heart", region: C.put((x, y, z) => Math.max(Math.hypot(x, y) - r, -13.5 - z, z - 8)), lo: [c[0] - r - 3, c[1] - r - 3, c[2] - 15], hi: [c[0] + r + 3, c[1] + r + 3, c[2] + 9], width: 1.6, name: n("the core of muscle at the apex", "心尖心肌芯") }],
    regions: { crowd: { in: "heart", region: C.put((x, y, z) => Math.max(Math.hypot(x, y) - r + 0.5, z + 9.5, -21 - z)), lo: [c[0] - r - 1, c[1] - r - 1, c[2] - 22], hi: [c[0] + r + 1, c[1] + r + 1, c[2] - 8], name: n("the way in, clear of muscle ribs", "清除肌小梁后的流入通道") } },
    slits: [cuff],
    props: [
      { id: "ring", name: n("the sewing ring", "心尖缝合环"), model: "lvad-ring", at: C.at([0, 0, 0.6]), dir: C.z, up: C.y, size: r * 2 },
      { id: "pump", name: n("the pump, its inflow in the ventricle", "血泵（流入管置于左心室内）"), model: "lvad-pump", at: C.at([0, 0, 5.4]), dir: C.z, up: C.y, size: 44, args: { bore: r * 2 - 1.5 } },
    ],
    spots: { apex: C.at([0, 0, 0]), lad: [-20, 17, -8], cavity: C.at([0, 0, -16]) },
    drape: { shape: "none", w: 1, h: 1, z: 0 }, lo: [-62, -44, -64], hi: [62, 58, 8],
  };
}
addTissue("wetPack", "scar", { a: [0.40, 0.385, 0.35], b: [0.56, 0.55, 0.51], c: [0.5, 0.45, 0.4], under: [0.6, 0.5, 0.45], thin: 0.3, pattern: 2, size: 0.8, vessels: 0, relief: [0.06, 0.10, 0.08], rough: 0.8, wet: 0.35, ooze: 0 });
addProp("lvad-ring", (S) => { const R = S * 0.5; return { parts: [P(join(put(ringOf(R + 5.6, 2.5, 60), [0, 0, 0], [0, 0, 0], [1, 1, 0.62]), put(ringOf(R + 2.9, 1.9, 60), [0, 0, 0.4])), "dacron"), P(lathe([[R + 0.4, -3], [R + 1.8, -3], [R + 1.8, 4.4], [R + 2.8, 4.8], [R + 2.8, 5.8], [R + 0.4, 5.8], [R + 0.4, -3]], 60, 0.5), "titanium"), P(join(...Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * 6.2832; return put(block(2.2, 4.4, 1.2, 0.3), [Math.cos(t) * (R + 8.4), Math.sin(t) * (R + 8.4), 0.6], [0, 0.35, t]); })), "felt"), P(join(...Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * 6.2832, c = Math.cos(t), s = Math.sin(t); return bar([[c * (R + 9), s * (R + 9), 1.2], [c * (R + 5.6), s * (R + 5.6), 2.6], [c * (R + 3.4), s * (R + 3.4), 1.6]], 0.32, { seg: 5 }); })), "thread")], sink: 7 }; });
/** A magnetically floated centrifugal pump: inflow tube below, flat round housing, outflow to one side with its bend guard, driveline to the other. */
addProp("lvad-pump", (S, a) => {
  const R = S * 0.5, b = num(a, "bore", 20) / 2, h = S * 0.44, body = lathe([[0, 0], [R * 0.93, 0], [R, S * 0.035], [R, h * 0.62], [R * 0.93, h * 0.74], [R * 0.72, h * 0.78], [R * 0.68, h], [R * 0.60, h * 1.04], [0, h * 1.04]], 72, 0.5);
  const out = bar([[R * 0.55, -R * 0.62, h * 0.36], [R * 1.05, -R * 0.68, h * 0.37], [R * 1.5, -R * 0.62, h * 0.38]], (u) => S * (0.155 + 0.02 * u), { seg: 26 }), guard = bar([[R * 1.45, -R * 0.62, h * 0.38], [R * 2.1, -R * 0.42, h * 0.30], [R * 2.9, R * 0.25, h * 0.05], [R * 3.5, R * 1.2, -h * 0.5]], S * 0.19, { seg: 26, rings: 60 });
  const coils = join(...Array.from({ length: 22 }, (_, i) => { const c = new Curve([[R * 1.45, -R * 0.62, h * 0.38], [R * 2.1, -R * 0.42, h * 0.30], [R * 2.9, R * 0.25, h * 0.05], [R * 3.5, R * 1.2, -h * 0.5]], 12), u = 0.05 + i * 0.042, p = c.at(u), t = c.tangent(u), yaw = Math.atan2(t[1], t[0]), el = Math.acos(clamp(t[2], -1, 1)); return put(ringOf(S * 0.192, S * 0.012, 24), p, [0, el, yaw]); }));
  return { parts: [P(body, "titanium"), P(rod(b, -S * 0.52, 0.2, 40), "titanium"), P(put(ringOf(b * 0.92, b * 0.10, 40), [0, 0, -S * 0.52]), "satin"), P(rod(b * 0.82, -S * 0.525, -S * 0.5, 30), "black"), P(join(put(ringOf(R * 0.985, S * 0.012, 70), [0, 0, h * 0.62]), put(ringOf(R * 0.62, S * 0.01, 60), [0, 0, h * 1.03])), "satin"), P(out, "titanium"), P(guard, "dacron"), P(coils, "white"), P(join(put(rod(S * 0.09, -S * 0.02, S * 0.10, 20), [-R * 0.86, R * 0.36, h * 0.40], [0, -1.571, 0])), "titanium"), P(bar([[-R * 0.95, R * 0.38, h * 0.40], [-R * 1.5, R * 0.5, h * 0.34], [-R * 2.3, R * 1.1, h * 0.1], [-R * 3.4, R * 1.4, -h * 0.3]], S * 0.05, { seg: 14 }), "white"), P(put(block(S * 0.34, S * 0.07, S * 0.01), [0, 0, h * 1.045]), "satin")], sink: S * 0.7 };
});
/** The left atrial appendage from outside, the heart turned to the right: to be cut off at its neck (margin "ear") and its base sewn (slit "base"). */
export function leftEar(o: { size?: number } = {}): FieldSpec {
  const ground: Sdf = (x, y, z) => z + 24 - 6 * Math.exp(-(((y + 40) / 34) ** 2) - ((x - 24) / 60) ** 2 * 0.5) - 5 * Math.exp(-(((y - 38) / 20) ** 2)) - 2 * fbm3(x / 26, y / 26, 2, 2);
  const ear0 = tube([[-34, 9, -28], [-20, 5, -17], [-6, 2, -11], [8, -2, -10], [21, -9, -13], [29, -17, -17]], (u) => 12 - 3.4 * clamp(u / 0.2, 0, 1) + 7.2 * Math.sin(Math.PI * clamp((u - 0.22) / 0.62, 0, 1)) - 3.5 * clamp((u - 0.62) / 0.38, 0, 1)), knobs = union(ellipsoid([8, 11, -12], [9, 7, 7]), ellipsoid([-3, -12, -13], [9, 7, 7]), ellipsoid([24, -3, -14], [7, 6, 6]));
  const ear: Sdf = (x, y, z) => blend(5, ear0, knobs)(x, y, z) + 1.3 * Math.sin(x * 0.62 + 0.3 * y) * Math.sin(y * 0.55 + 0.4) * clamp((x + 20) / 10, 0, 1) + 0.9 * noise3(x * 0.16, y * 0.16, z * 0.16);
  const groove = rough((x, y, z) => Math.max(Math.abs(y - 14 + 0.30 * x) - 9 - 2 * noise3(x * 0.1, 1, 2), z + 10), 1.6, 6, 3), pa: Sdf = (_x, y) => 34 - y, cutAt = -15, solid = blend(3.5, ground, both(grow(ear, -0.3), (x) => x + 19.5));
  // the free part of the ear is a volume of its own, met by its stump under the clamp, so that it comes off whole
  const f: FieldSpec = {
    ...over2(o.size ?? 70, [0, 0, -14], 0.16), down: [0, 0, -1],
    volumes: [{ id: "heart", name: n("the left side of the heart", "左心侧面"), solid: rough(solid, 0.4, 6, 3), lo: [-66, -48, -44], hi: [66, 48, 12], h: 1.1, moves: 0.8, beats: 1.6, layers: [{ kind: "clot", in: both(grow(ear, -3), (x) => -40 - x) }, { kind: "atrium", in: both(grow(ear, 1.2), (x) => x + 18) }, { kind: "epifat", in: groove }, { kind: "pulmonary", in: pa }, { kind: "epicardium", to: 2.5 }, { kind: "cavityMuscle" }] }, { id: "ear", name: n("the left atrial appendage", "左心耳"), solid: rough(both(ear, (x) => -22 - x), 0.4, 6, 3), lo: [-24, -26, -32], hi: [42, 27, 9], h: 0.9, moves: 0.8, beats: 1.6, layers: [{ kind: "atrium", to: 2.6 }, { kind: "cavityMuscle" }] }],
    margins: [{ id: "ear", in: "ear", region: (x, y) => cutAt + 0.15 * y - x, lo: [cutAt - 4, -24, -30], hi: [38, 25, 7], width: 1.7, name: n("the left atrial appendage", "左心耳") }],
    slits: [{ id: "base", name: n("the base of the appendage", "左心耳基底"), path: [[-17, 13, -18], [-16.6, 9.5, -12], [-16.2, 5, -9], [-16, 0.5, -11], [-15.8, -3, -17]], out: [[0.25, 0.7, 0.7], [0.2, 0, 1], [0.25, -0.7, 0.7]], depth: 2, max: 3, in: ["ear"], thread: "prolene", spring: 0 }],
    props: [{ id: "bulldog", name: n("the clamp at the neck of the appendage", "左心耳根部阻断钳"), model: "cross-clamp", at: [-20.5, 5, -17.5], dir: [-0.25, 0, 0.97], up: [-0.97, 0, -0.25], size: 25, args: { gap: 9.2, way: -1 } }],
    spots: { tip: [22, -8, -9], neck: [-17, 5, -7], groove: [4, 14, -14] }, drape: { shape: "none", w: 1, h: 1, z: 0 }, lo: [-60, -42, -42], hi: [60, 42, 8],
  };
  return f;
}

/** A crimped woven graft along a path, its near end cut on the slant. */
addProp("graft-tube", (S, a) => { const c = new Curve(a.along as V3[], 12), N = Math.round(c.length / (S * 0.36)); return { parts: [P(bar(c, (u) => S * (1 + 0.06 * Math.sin(u * N * Math.PI * 2)), { seg: 24, rings: N * 6 }), "dacron"), P(bar(Array.from({ length: 30 }, (_, i) => { const p = c.at(i / 29); return [p[0], p[1], p[2] + S * 1.03] as V3; }), S * 0.05, { seg: 5, rings: 80 }), "black"), P(join(put(ringOf(S * 1.08, S * 0.10, 30), c.at(1).map((q) => q) as V3, [0, 0, 0])), "dacron")] }; });
/** The wearable controller with its plug. */
addProp("controller", (S) => ({ parts: [P(join(put(block(S, S * 0.62, S * 0.22, S * 0.08), [0, 0, S * 0.11])), "white"), P(join(put(block(S * 0.52, S * 0.22, S * 0.02), [-S * 0.14, S * 0.08, S * 0.225]), put(rod(S * 0.07, 0, S * 0.02), [S * 0.32, S * 0.08, S * 0.22])), "dark"), P(join(...[-0.3, -0.1, 0.1, 0.3].map((x) => put(rod(S * 0.022, 0, S * 0.015), [x * S, -S * 0.16, S * 0.22]))), "green"), P(join(...[-0.3, 0.3].map((x) => bar([[x * S, -S * 0.3, S * 0.1], [x * S, -S * 0.6, S * 0.14], [x * S * 1.6, -S * 1.2, S * 0.05]], S * 0.05, { seg: 12 }))), "black"), P(put(rod(S * 0.075, 0, S * 0.22, 18), [0, S * 0.31, S * 0.11], [-1.5708, 0, 0]), "steel")], sink: S * 0.3 }));
addTool("tunneller", "trocar", "Tunnelling rod", "皮下隧道器", { model: "probe", r: 1.4 });
/** The skin of the upper belly, for a driveline: a small cut by the chest ("inner"), one where it comes out ("exit"), and the line that runs between them (prop "driveline"). */
export function flank(): FieldSpec {
  const b = bed({ id: "skin", w: 236, h: 170, fat: 15, deep: 40, dome: [20, 14], len: 26, dir: "y", at: [-46, 26], cut: 16, max: 15, vox: 1.6, name: ["the wall of the upper belly", "上腹壁"], thread: "nylon" }), z = (x: number, y: number, d = 0): V3 => [x, y, b.top(x, y) - d];
  const route: V3[] = [z(-52, 40, 6), z(-47, 27, 9), z(-34, 6, 11), z(-6, -14, 11), z(24, -14, 10), z(42, -2, 7), z(49, 5, -1), z(60, 14, -8), z(76, 12, -4), z(92, -4, -3), z(104, -30, -3)];
  return {
    ...over2(120, [6, 0, -8], 0.22), down: [0, 0, -1], volumes: [{ ...b.volume, critical: false }],
    slits: [{ ...b.slit, id: "inner", name: n("the cut below the chest wound, through the sheath of the muscle", "胸部切口下方小切口（至腹直肌鞘）"), spring: 0.55 }, { id: "exit", name: n("the exit site", "出口处"), path: [z(47, -4), z(48, 4), z(49, 12)], out: [0, 0, 1], depth: 9, max: 6, in: ["skin"], thread: "nylon", spring: 0.8 }],
    props: [{ id: "driveline", name: n("the driveline, its velour under the skin", "驱动缆（绒布段全部位于皮下）"), model: "catheter", at: [0, 0, 0], up: [0, 1, 0], size: 2.7, args: { along: route, mat: "white" } }, { id: "controller", name: n("the controller", "控制器"), model: "controller", at: z(84, -44, -3), up: [0.6, 0.8, 0], size: 40 }],
    spots: { inner: z(-46, 26, 6), exit: z(48, 4, 4), anchor: z(58, 12, -2) }, drape: { shape: "slot", w: 206, h: 146, z: -8 }, lo: [-110, -80, -60], hi: [110, 80, 8],
  };
}

/* ---------------- a small way in: between the ribs, and the groin ---------------- */

/** The right front of the chest over the third space (picture: feet to the right, breastbone up). Wounds: "wound" (skin, fat, pectoral muscle), "space" (between the ribs). */
export function thirdSpace(o: { len?: number } = {}): FieldSpec {
  const L = o.len ?? 50, b = bed({ id: "skin", w: 176, h: 138, fat: 10, deep: 21, dome: [15, 13], len: L, dir: "y", cut: 23, max: 40, vox: 1.4, name: ["the skin, fat and pectoral muscle", "皮肤、皮下脂肪与胸大肌"] });
  const nip = (x: number, y: number): number => Math.hypot(x - 46, y + 30), z0 = (x: number, y: number): number => -27.5 - 0.0016 * x * x - 0.0022 * y * y, rib = (x0: number): Sdf => { const c = tube([[x0 - 6, 74, -34], [x0 - 2, 36, -30], [x0, 0, -29], [x0 + 3, -40, -32], [x0 + 9, -76, -39]], 1); return (x, y, z) => { const d = c(x, y, z) + 1; return d - 6.6; }; };
  const ribs = union(rib(-34), rib(-13), rib(14), rib(38)), sheet2: Sdf = (x, y, z) => Math.max(z - z0(x, y) + 2, z0(x, y) - z - 5.5) * 0.95, bony = rough(blend(4, ribs, sheet2), 0.4, 7, 3);
  const lung = rough(ellipsoid([4, -18, -82], [70, 62, 30]), 3, 20, 5);
  return {
    ...over2(118, [0, 2, -8], 0.24), down: [0, 0, -1],
    volumes: [
      { ...b.volume, layers: [{ kind: "areola", in: (x, y, z) => Math.max(nip(x, y) - 10 - 1.5 * noise3(x * 0.2, y * 0.2, 1), b.top(x, y) - z - 2.6) }, ...b.volume.layers] },
      towels(80, 62, -4),
      { id: "ribs", name: n("the ribs and the muscle between them", "肋骨与肋间肌"), solid: bony, lo: [-74, -64, -52], hi: [74, 64, -20], h: 1.5, moves: 0.15, layers: [{ kind: "cartilage", in: (x, y, z) => Math.max(ribs(x, y, z) - 0.4, 34 - y) }, { kind: "periosteum", in: (x, y, z) => Math.max(ribs(x, y, z) - 0.3, -1.3 - ribs(x, y, z)) }, { kind: "bone", in: ribs }, { kind: "muscle", to: 3.6 }, { kind: "pleura" }] },
      { id: "lung", name: n("the right lung, let down", "萎陷的右肺"), solid: lung, lo: [-64, -70, -88], hi: [66, 40, -48], h: 2.4, moves: 0.6, still: true, critical: true, layers: [{ kind: "deflated" }] },
    ],
    slits: [{ ...b.slit, name: n("the cut in the third space, 5 cm", "第三肋间切口（约5.0 cm）"), spring: 0.1 }, { id: "space", name: n("the third space, along the upper edge of the fourth rib", "第三肋间（沿第四肋上缘）"), path: Array.from({ length: 6 }, (_, i): V3 => [4.5, L / 2 + 4 - ((L + 8) * i) / 5, -30]), out: [0, 0, 1], depth: 9, max: 30, in: ["ribs"], thread: "vicryl", spring: 0.05 }],
    props: [{ id: "guard", name: n("the soft wound retractor", "软组织切口保护牵开器"), model: "wound-guard", at: [2, 0, 1.5], up: [0, 1, 0], size: 40, args: { rx: 21, ry: 27, deep: 34 } }],
    drape: { shape: "slot", w: 190, h: 154, z: 0 }, breathes: [0, 0, 0.7], lo: [-80, -66, -88], hi: [80, 66, 6],
  };
}
addTissue("deflated", "lung", { a: [0.30, 0.095, 0.10], b: [0.42, 0.175, 0.165], thin: 0.4 });
/** Two rings with a film between them that keep a small wound open. */
addProp("wound-guard", (S, a) => { const rx = num(a, "rx", S * 0.5), ry = num(a, "ry", S * 0.6), d = num(a, "deep", S), at = (t: number, k: number, z: number): V3 => { const c = Math.cos(t), s = Math.sin(t), r = (Math.abs(c) ** 2.3 + Math.abs(s) ** 2.3) ** (-1 / 2.3); return [c * r * (rx + k), s * r * (ry + k), z]; }; const loop = (k: number, z: number, w: number): Shape => bar(Array.from({ length: 49 }, (_, i) => at((i / 48) * 6.28319, k, z)), w, { seg: 12, rings: 96, open: true }); return { parts: [P(loop(5.5, 1.6, 2.6), "green"), P(sheet((u, v) => at(u * 6.28319, 4.5 - 5.5 * Math.sin(Math.min(1, v * 3) * 1.5708) + 2 * v, 2.4 - v * d + 0.4 * Math.sin(u * 40) * v), 90, 16), "film")], sink: S * 0.5 }; });
M.film = { c: [0.50, 0.60, 0.58], metal: 0, rough: 0.2, coat: 1, alpha: 0.20 };
/** The ascending aorta seen through a 5 cm window in the right third space. The window sits at `W`, facing the surgeon on the right side. */
export const W = facing([-30, 50, 0], [-0.52, 0, 0.854]);
export function miniChest(): FieldSpec & { heart: HeartParts } {
  const heart = heartParts({ ao: 17, fat: 1 }), hole = slot(27, 23, 2.3), top = (x: number, y: number): number => 3.5 * Math.exp(-Math.max(0, hole(x, y)) / 8) - 0.0022 * x * x - 0.0022 * y * y;
  const wall = W.put(rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - 36, -hole(x, y) + 0.06 * (top(x, y) - z)) * 0.9, 0.5, 8, 6)), layer = (d: number): Sdf => W.put((x, y, z) => top(x, y) - z - d), ribAt = W.put((x, y, z) => { const a = Math.hypot((Math.abs(y) - 30.5) / 9, (z + 26 + 0.002 * x * x) / 6) - 1; return a * 6; });
  // the sac lies just clear of the highest thing under it
  const under = union(heart.solid, tube(heart.aorta, heart.aoR), tube(heart.pa, heart.paR)), peak = Math.max(...Array.from({ length: 169 }, (_, i) => { const x = ((i % 13) - 6) * 4.6, y = (Math.floor(i / 13) - 6) * 4; if (Math.hypot(x, y) > 28) return -60; let z = -8; for (let k = 0; k < 90 && z > -60; k++) { const d = under(...W.at([x, y, z])); if (d < 0.2) break; z -= Math.max(0.2, d * 0.8); } return z; }));
  const lie = (x: number, y: number): number => peak + 6.4 - 0.0022 * x * x - 0.0026 * (y - 1) ** 2 + 0.7 * noise3(x * 0.09, y * 0.09, 3), fringe = (x: number, y: number): number => Math.hypot(x + 28, (y + 6) * 0.55) - 13 + 3 * noise3(x * 0.12, y * 0.12, 6);
  const sac = W.put(fatty((x, y, z) => Math.max(z - lie(x, y) - 2.2 * clamp(-fringe(x, y) / 5, 0, 1), lie(x, y) - 3 - z, Math.hypot(x / 33, y / 29) * 29 - 29) * 0.92, 0.4, 5, 2)), funnel = W.put((x, y, z) => { const r = 25.5 + Math.max(0, -z - 34) * 0.62, q = slot(r, r * 0.93, 2.3)(x, y) + 1.1 * noise3(x * 0.1, y * 0.1, z * 0.05) + 0.5 * Math.sin((x + y) * 0.45); return Math.max(Math.abs(q) - 1.7, z + 31 + 0.8 * Math.sin(x * 0.4)) * 0.8; });
  const lung = W.put(rough(ellipsoid([-44, 6, -52], [26, 46, 20]), 2.4, 14, 5)), up = W.x, stays: V3[] = Array.from({ length: 6 }, (_, i) => { const t = i * 1.047 + 0.4, c = Math.cos(t), q = Math.sin(t); return [W.at([c * 24, q * 22, -33]), W.at([c * 25.5, q * 22.5, -12]), W.at([c * 30, q * 26, 4.6]), W.at([c * 60, q * 54, 1])]; }).flat(), cv = heart.volumes.find((v) => v.id === "cavae")!;
  const flat: V3 = [W.at([0, 0, -10])[0], 50, W.at([0, 0, -10])[2]], S = 88, cam: V3 = [flat[0] + (W.z[0] - 0.10) * S * 3.2, flat[1], flat[2] + W.z[2] * S * 3.2];
  const g = (p: [number, number, number][]): V3[] => p.map((q) => W.at(q));
  const line = (id: string, name: Name, at: V3, pts: V3[], r: number, blood: string): PropSpec => ({ id, name, model: "line", at, up: [0, 1, 0], size: r, args: { along: pts.map((q): V3 => [q[0] - at[0], q[1] - at[1], q[2] - at[2]]), blood, wound: 0 } });
  const needle: V3 = [-10, 41, -36], vent: V3 = [-42, 26, -66], root = line("root", n("the cardioplegia needle in the aortic root", "主动脉根部灌注针"), needle, [[-7, 41, -41], needle, ...g([[14, 0, -26], [15, 8, 2], [22, 24, 16], [30, 60, 14]])], 1.5, "clear"), ventP = line("vent", n("the vent through the right superior pulmonary vein", "经右上肺静脉的左心引流管"), vent, [[-36, 24, -74], vent, ...g([[-20, -19, -26], [-20, -21, 2], [-26, -40, 14], [-34, -80, 8]])], 2.4, "bloodA");
  const clamp0: PropSpec = { id: "clamp", name: n("the long aortic cross-clamp, through its own stab", "经胸长柄主动脉阻断钳（单独戳孔）"), model: "cross-clamp", at: [-7, 60, -49], up: [0, -1, 0.05], dir: [0, 0.05, 1], size: 34, args: { gap: 5, way: 1 } };
  return {
    heart, view: "open", size: S, camera: { at: cam, target: flat, up, fov: 20 }, down: [0, 0, -1], breathes: [0, 0, 0.4],
    volumes: [
      { id: "wall", name: n("the edge of the small wound", "小切口边缘"), solid: wall, lo: [-92, -36, -72], hi: [38, 136, 52], h: 2, moves: 0.1, still: true, layers: [{ kind: "skin", in: layer(2.1) }, { kind: "bone", in: ribAt }, { kind: "fat", in: layer(12) }, { kind: "muscle" }] },
      { id: "sac", name: n("the pericardium", "心包"), solid: sac, lo: [-70, 8, -74], hi: [18, 92, 0], h: 1.3, moves: 0.5, layers: [{ kind: "epifat", in: W.put((x, y, z) => Math.max(fringe(x, y), lie(x, y) + 0.3 - z)) }, { kind: "ownPericardium" }] },
      { id: "funnel", name: n("the pericardium, slung to the wound", "悬吊于切口的心包"), solid: funnel, lo: [-84, -4, -98], hi: [44, 104, 6], h: 1.8, moves: 0.3, still: true, hidden: true, layers: [{ kind: "ownPericardium" }] },
      { id: "lung", name: n("the right lung, let down", "萎陷的右肺"), solid: lung, lo: [-100, -2, -92], hi: [-30, 108, -20], h: 2.2, moves: 0.6, still: true, critical: true, layers: [{ kind: "deflated" }] },
      ...heart.volumes.filter((v) => v.id !== "cavae").map((v) => (v.id === "heart" ? { ...v, h: 1.5, lo: [-66, -20, -86] as V3, hi: [40, 56, -20] as V3 } : v)), { ...cv, lo: [-54, -10, -100], hi: [10, 114, -44] },
    ],
    tubes: [{ id: "phrenic", name: n("the phrenic nerve", "膈神经"), kind: "nerve", pts: [[-47, 96, -44], [-50, 74, -44], [-51.5, 52, -45], [-52, 34, -46], [-54, 14, -48], [-56, -4, -52]], r: 1.1, critical: true, moves: 0.5 }],
    slits: [
      { id: "peri", name: n("the pericardium over the aorta, well in front of the phrenic nerve", "主动脉前方心包（远离膈神经）"), path: [[-20, 82, -34], [-20, 68, -30], [-20, 54, -28], [-20, 40, -26], [-22, 26, -26]], out: W.z, depth: 5, max: 44, in: ["sac"], thread: "vicryl", spring: 0.06 },
      { id: "aortotomy", name: n("the front of the aorta, above the root", "主动脉根部上方前壁"), path: [[-19, 41, -44], [-14, 45, -38], [-6, 47.5, -35], [3, 47, -37]], out: [[-0.75, -0.1, 0.65], [-0.45, 0, 0.9], [0, 0, 1], [0.35, 0, 0.93]], depth: 4.2, max: 12, in: ["aorta-clamped"], thread: "prolene", spring: 0.75 },
    ],
    props: [
      { id: "guard", name: n("the soft wound retractor", "软组织切口保护牵开器"), model: "wound-guard", at: W.at([0, 0, 1.5]), dir: W.z, up: W.y, size: 40, args: { rx: 26.5, ry: 22.5, deep: 34 }, shown: true },
      { id: "stays", name: n("the pericardial stay sutures", "心包悬吊线"), model: "threads", at: [0, 0, 0], up: [0, 1, 0], size: 0.4, args: { along: stays, count: 4, mat: "black" } },
      root, taken(root, [-26, 10, 34]), ventP, taken(ventP, [-24, -10, 40]), clamp0, taken(clamp0, [-26, 4, 34]),
      { id: "wires", name: n("the temporary pacing wires", "临时起搏导线"), model: "threads", at: [0, 24, -34], up: [0, 1, 0], size: 0.42, args: { along: [[3, 21, -30], [0, 24, -27], [-5, 27, -27], [-24, 30, -6], [-52, 32, 12], [6, 25, -31], [3, 28, -28], [-3, 31, -28], [-22, 34, -5], [-52, 38, 14]].map(([x, y, z]): V3 => [x, y - 24, z + 34]), count: 5, mat: "steel" } },
      { id: "drain", name: n("the right chest drain", "右侧胸腔引流管"), model: "chest-drain", at: W.at([-19, 4, -24]), up: [0, 1, 0], size: 3.6, args: { along: g([[-16, 40, -40], [-19, 20, -30], [-19, 4, -24], [-20, -14, -26], [-24, -34, -34]]).map((q) => { const a = W.at([-19, 4, -24]); return [q[0] - a[0], q[1] - a[1], q[2] - a[2]] as V3; }) } },
      { id: "scope", name: n("the thoracoscope, through a port beside the wound", "经旁孔置入的胸腔镜"), model: "scope-port", at: W.at([-36, 40, 0]), dir: [-0.80, 0.34, 0.50], up: [0, 0, 1], size: 11, shown: true },
    ],
    spots: { aorta: [-10, 56, -33], root: [-8, 38, -36], cava: [-42, 58, -52], epicard: [2, 26, -30] }, drape: { shape: "none", w: 1, h: 1, z: 0 }, lo: [-66, 0, -84], hi: [26, 104, 14],
  };
}
addProp("scope-port", (S) => ({ parts: [P(lathe([[S * 0.62, 0], [S * 0.86, S * 0.1], [S * 0.86, S * 0.75], [S * 0.62, S * 0.95], [S * 0.5, S * 0.95], [S * 0.5, 0], [S * 0.62, 0]], 34, 0.6), "dark"), P(bar([[0, 0, -S * 0.3], [0, 0, S * 2.2], [S * 0.1, 0, S * 4]], S * 0.42, { seg: 22 }), "steel"), P(bar([[S * 0.1, 0, S * 4], [S * 0.4, S * 0.2, S * 7]], S * 0.8, { seg: 22 }), "dark"), P(bar([[-S * 0.3, -S * 0.4, S * 3.4], [-S * 1.6, -S * 1.6, S * 4.2], [-S * 3, -S * 3, S * 7]], S * 0.26, { seg: 12 }), "black")] }));
/** A bileaflet mechanical valve: cloth cuff, black carbon ring, two half-discs. `open` 0–1. */
addProp("bileaflet", (S, a) => {
  const R = S * 0.5, r = R * 0.80, o = num(a, "open", 0.75), tilt = 0.5 + 0.93 * o, leaf = (s: number): Shape => put(plate(Array.from({ length: 22 }, (_, i): [number, number] => { const t = (i / 21) * Math.PI; return [Math.cos(t) * r * 0.965, Math.sin(t) * r * 0.95]; }), S * 0.028, S * 0.006), [0, s * r * 0.10, S * 0.02], [s > 0 ? tilt : -tilt, 0, 0], [1, s, 1]);
  return { parts: [P(put(ringOf(R * 0.97, S * 0.072, 72), [0, 0, 0], [0, 0, 0], [1, 1, 0.9]), "dacron"), P(join(...Array.from({ length: 28 }, (_, i) => { const t = (i / 28) * 6.2832; return bar([[Math.cos(t) * R * 0.86, Math.sin(t) * R * 0.86, S * 0.05], [Math.cos(t + 0.04) * R * 0.97, Math.sin(t + 0.04) * R * 0.97, S * 0.072], [Math.cos(t + 0.08) * R * 1.09, Math.sin(t + 0.08) * R * 1.09, S * 0.015]], S * 0.006, { seg: 4 }); })), "thread"), P(lathe([[r, -S * 0.10], [r * 1.09, -S * 0.10], [r * 1.09, S * 0.12], [r, S * 0.12], [r, -S * 0.10]], 72, 0.5), "carbon"), P(join(leaf(1), leaf(-1)), "carbon")], sink: num(a, "sink", S * 0.5) };
});
M.carbon = { c: [0.045, 0.047, 0.052], metal: 0, rough: 0.12, coat: 1 };
/** The right groin: a short cut over the vessels, the common femoral artery (outer side) and vein (inner side) under fat (region "sheath"), tapes and cannulas for them. Picture: head to the left. */
export function groin(): FieldSpec {
  const b = bed({ id: "skin", w: 157, h: 114, fat: 13, deep: 44, dome: [13, 12], len: 44, dir: "x", cut: 13, max: 33, vox: 1.35, name: ["the groin", "腹股沟"], thread: "nylon" }), art: V3[] = [[-74, 9, -36], [-40, 8, -26], [-12, 7.5, -20.5], [12, 7, -21], [40, 6, -27], [74, 5, -40]], vein: V3[] = [[-74, -5, -39], [-40, -6.5, -28.5], [-12, -7.5, -23], [12, -8, -23], [40, -9, -29], [74, -11, -42]];
  const dug = union(tube(art, 5.4), tube(vein, 6.8)), solid = cut(b.volume.solid, dug), reg = both(ellipsoid([0, 0, -17], [27, 16.5, 10]), (_x, _y, z) => -26 - z);
  const cann = (id: string, name: Name, at: V3, r: number, blood: string, s: number): PropSpec => ({ id, name, model: "line", at, up: [0, 1, 0], size: r, args: { along: [[-26, 0.5, -5], [-9, 0, -2], [0, 0, 0], [12, -1 * s, 9], [28, -3 * s, 16], [56, 3 * s, 15], [96, 14 * s, 14], [150, 26 * s, 6]], blood, wound: 0.3 } });
  const fa = cann("fem-art", n("the femoral arterial cannula", "股动脉插管"), [-3, 7.4, -17.5], 2.9, "bloodA", 1), fv = cann("fem-vein", n("the femoral venous cannula", "股静脉插管"), [3, -7.8, -18.5], 3.9, "bloodV", -1);
  return {
    ...over2(88, [4, 0, -8], 0.2), down: [0, 0, -1], volumes: [{ ...b.volume, solid }, towels(71, 50, -5)],
    tubes: [{ id: "artery", name: n("the common femoral artery", "股总动脉"), kind: "aortic", pts: art, r: 4.5, flow: "artery", critical: true, moves: 0.4 }, { id: "vein", name: n("the common femoral vein", "股总静脉"), kind: "vein", pts: vein, r: 5.8, flow: "vein", critical: true, moves: 0.4 }],
    slits: [{ ...b.slit, name: n("the groin crease, over the pulse", "腹股沟切口（搏动处）") }], regions: { sheath: { in: "skin", region: reg, lo: [-27, -17, -27], hi: [27, 17, -6], name: n("the femoral artery and vein", "股动脉与股静脉") } },
    props: [{ id: "tape-a", name: n("tapes round the artery", "股动脉阻断带"), model: "tape", at: [17, 6.9, -21.8], dir: [0, 0.1, 1], up: [0.98, 0, 0], size: 5, args: { lean: [0.6, 0.5, 1], snare: 20 } }, { id: "tape-v", name: n("tapes round the vein", "股静脉阻断带"), model: "tape", at: [-18, -7.2, -24], dir: [0, -0.1, 1], up: [0.98, 0, 0], size: 6.4, args: { lean: [-0.4, -0.5, 1], snare: 20 } }, fa, fv, taken(fa, [34, 20, 20]), taken(fv, [36, -20, 20])],
    spots: { artery: [0, 7.4, -16.5], vein: [2, -7.8, -17.5], foot: [40, 6, -8] }, drape: { shape: "slot", w: 172, h: 130, z: 0 }, lo: [-74, -56, -44], hi: [74, 56, 6],
  };
}
