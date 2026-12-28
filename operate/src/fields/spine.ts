/**
 * The spine, prone, as the surgeon sees it from behind: +y towards the head, +x the patient's right, +z the way out through the back.
 * A vertebra's own place is the middle of its canal at the height of its pedicles. One bone at a time (`bone`), a stretch of
 * them (`column`), and what goes with them: discs, dura with its root sleeves, yellow ligament, muscle on the laminae, the
 * wall of the wound, and the same bones on the X-ray screen (`screen`).
 */
import type { FieldSpec, Name, PropSpec, SlitSpec, VolSpec } from "../core/field.ts";
import { blend, both, capsule, cut, ellipsoid, grow, move, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import type { V3 } from "../core/vec.ts";
import { addProp } from "../view/props.ts";
import { ball, bar, block, join, lathe, plate, put, ringOf, rod, sheet } from "../view/shape.ts";
import { n } from "../cases/book.ts";

/* ---------------- what the neighbours' files lack ---------------- */

addTissue("cortex", "bone", { a: [0.50, 0.385, 0.265], b: [0.63, 0.52, 0.385], c: [0.40, 0.07, 0.045], vessels: 0.3, sheet: 11, relief: [0.05, 0.08, 0.06], size: 3.4, wet: 0.7 });
addTissue("scraps", "periosteum", { a: [0.44, 0.24, 0.165], b: [0.60, 0.46, 0.34], relief: [0.10, 0.12, 0.06], size: 2.2, sheet: 9 });
addTissue("annulus", "disc", { a: [0.50, 0.40, 0.31], b: [0.62, 0.53, 0.43], vessels: 0.2, sheet: 16 });
addTissue("theca", "dura", { a: [0.47, 0.37, 0.325], b: [0.62, 0.53, 0.48], c: [0.34, 0.035, 0.04], under: [0.66, 0.52, 0.52], thin: 0.45, vessels: 0.75, sheet: 26, size: 0.9, relief: [0.03, 0.035, 0.015], rough: 0.3, wet: 1, hard: "soft" });
addTissue("yellow", "flavum", { a: [0.52, 0.36, 0.115], b: [0.64, 0.49, 0.20], relief: [0.06, 0.11, 0.05], size: 0.9 });
addTissue("caseous", "pus", { a: [0.44, 0.36, 0.16], b: [0.60, 0.51, 0.27], relief: [0.10, 0.09, 0.03], size: 2.4, rough: 0.36 });
addTissue("rotten", "pus", { a: [0.44, 0.36, 0.16], b: [0.60, 0.51, 0.27], relief: [0.10, 0.09, 0.03], size: 2.4, rough: 0.36, hard: "tough" });
addTissue("eaten", "cancellous", { a: [0.26, 0.10, 0.055], b: [0.50, 0.36, 0.17], c: [0.20, 0.03, 0.02], size: 1.6, relief: [0.16, 0.20, 0.12], ooze: 2.4, kPa: 6e4 });
addTissue("stripped", "muscle", { a: [0.27, 0.040, 0.030], b: [0.47, 0.13, 0.085], relief: [0.14, 0.16, 0.06], size: 1.3, vessels: 0.4 });
addTissue("sponge", "gel", { a: [0.44, 0.33, 0.22], b: [0.57, 0.46, 0.34], c: [0.30, 0.16, 0.10] });

addTissue("web", "cyst", { a: [0.40, 0.36, 0.355], b: [0.56, 0.53, 0.53], c: [0.42, 0.04, 0.045], under: [0.55, 0.60, 0.72], thin: 0.9, vessels: 0.8, sheet: 15, rough: 0.2, wet: 1, relief: [0.03, 0.02, 0.01] });
addTissue("sleeve", "nerve", { a: [0.54, 0.38, 0.27], b: [0.68, 0.53, 0.41], c: [0.45, 0.04, 0.04], vessels: 0.8, sheet: 8, size: 0.7, hard: "soft" });
addTissue("glue", "gel", { a: [0.40, 0.31, 0.20], b: [0.55, 0.46, 0.32], under: [0.8, 0.6, 0.42], thin: 0.95, pattern: 0, size: 4, relief: [0.03, 0.02, 0.005], rough: 0.1, wet: 1 });
addTissue("lobes", "fat", { a: [0.372, 0.197, 0.056], b: [0.655, 0.489, 0.153], size: 1.7, sheet: 14, vessels: 0.8, relief: [0.24, 0.12, 0.03] });

addTool("microscissors", "scissors", "Micro scissors", "显微剪", { r: 1.1 });
addTool("pituitary", "rongeur", "Pituitary rongeur", "髓核钳", { takes: ["soft", "tough"] });
addTool("rf-seal", "bipolar", "Radiofrequency probe, coagulation", "射频电极（止血）", { model: "rf-wand" });
addTool("pen", "probe", "Skin marker", "皮肤标记笔");
addTool("doppler", "ultrasound", "Ultrasound probe, Doppler on", "超声探头（多普勒）");
addTool("pocus", "ultrasound", "Ultrasound probe in a sterile cover", "无菌套超声探头");
addTool("nerve-hook", "micro-dissector", "Nerve hook", "神经钩");
addTool("fibrin", "syringe", "Fibrin glue", "纤维蛋白胶");
addTool("finger", "dissector", "Fingertip, blunt", "手指钝性分离", { model: "peanut", r: 2.6, dry: 0.25 });
addTool("kerrison", "rongeur", "Kerrison punch", "椎板咬骨钳", { r: 1.9, takes: ["bone", "tough"] });
addTool("ring-curette", "curette", "Ring curette", "环形刮匙", { takes: ["bone", "tough"] });
addTool("bone-nibbler", "rongeur", "Rongeur", "咬骨钳", { takes: ["bone", "tough"] });
addTool("bone-scalpel", "piezo", "Ultrasonic bone scalpel", "超声骨刀", { r: 1.9, takes: ["bone"] });
addTool("pedicle-awl", "awl", "Pedicle finder", "椎弓根开路器");
addTool("torque", "driver", "Torque wrench", "扭力扳手");

/** A mesh cylinder along y, packed with bone or empty (`full: false`). */
addProp("mesh-cage", (S, a) => {
  const h = (a.height as number) ?? 28, r = S / 2, rows = Math.max(4, Math.round(h / 4.4)), cols = 12, o = [];
  for (let k = 0; k < cols; k++) for (const way of [1, -1]) o.push(bar(Array.from({ length: 19 }, (_, i): V3 => { const u = i / 18, t = (k / cols) * 2 * Math.PI + way * u * (rows * Math.PI) / cols; return [Math.cos(t) * r, (u - 0.5) * h, Math.sin(t) * r]; }), 0.62, { seg: 6, rings: 18 }));
  const ring = (y: number) => bar(Array.from({ length: 49 }, (_, i): V3 => [Math.cos((i / 48) * 2 * Math.PI) * r, y, Math.sin((i / 48) * 2 * Math.PI) * r]), 0.8, { seg: 7, rings: 48, open: true });
  const chips = Array.from({ length: 46 }, (_, i) => { const t = i * 2.399, q = Math.sqrt((i + 0.5) / 46) * (r - 2.6); return put(block(3.6, 2.6, 7, 0.7), [Math.cos(t) * q, ((i * 0.618) % 1 - 0.5) * (h - 3), Math.sin(t) * q], [i * 1.3, i * 0.7, i]); });
  return { parts: [{ s: join(...o, ring(h / 2), ring(-h / 2), ring(0)), m: "satin" }, ...(a.full === false ? [] : [{ s: join(...chips), m: "bone" as const }])], sink: a.sink === undefined ? S * 0.8 : (a.sink as number) };
});
/** A pedicle screw with an open tulip head: set screw in when `locked`. */
addProp("poly-screw", (r, a) => {
  const L = (a.length as number) ?? 40, turns = Math.round((L - 5) / 2.6), w = r * 1.62;
  const thread = bar(Array.from({ length: turns * 12 + 1 }, (_, i): V3 => { const u = i / (turns * 12), t = i * 0.5236, q = r * (u > 0.9 ? 0.93 - (u - 0.9) * 4 : 0.93); return [Math.cos(t) * q, Math.sin(t) * q, -4 - u * (L - 6)]; }), 0.42, { seg: 5, rings: turns * 12 });
  const wall = (k: number) => put(block(1.9, w * 1.9, w * 2.5, 0.5), [k * (w - 0.6), 0, w * 1.35]);
  return { parts: [{ s: join(rod(r * 0.7, -L, 0, 14, r * 0.8), thread), m: "satin" }, { s: join(lathe([[0, -0.4], [w * 0.95, -0.2], [w * 1.16, 1.4], [w * 1.16, 3], [0, 3]], 28), wall(1), wall(-1)), m: (a.mat as "gold") ?? "gold" }], sink: L };
});
/** The set screw that locks a rod in the tulip. */
addProp("set-screw", (r) => ({ parts: [{ s: rod(r * 1.05, -1.5, 1.8, 24), m: "satin" }, { s: put(rod(r * 0.5, 0, 0.2, 6), [0, 0, 1.7]), m: "black" }], sink: 14 }));
/** A rod for the back of the spine. */
addProp("spine-rod", (r, a) => ({ parts: [{ s: bar(a.along as V3[], r, { seg: 18, rings: 60 }), m: "satin" }], sink: 26 }));
/** A block of gelatin sponge, soft at its corners. */
addProp("sponge", (S, a) => {
  const w = S, h = (a.h as number) ?? S * 0.6, t = (a.t as number) ?? S * 0.24, seed = (a.seed as number) ?? 0;
  const f = (top: number) => (u: number, v: number): V3 => { const x = (u - 0.5) * w, y = (v - 0.5) * h, e = Math.min(1, Math.min(u, 1 - u, v, 1 - v) * 9), q = Math.sqrt(1 - (1 - e) ** 2), z = top * t * 0.5 * (0.35 + 0.65 * q) + 0.10 * t * noise3(x * 0.5 + seed, y * 0.5, top) + ((a.bow as number) ?? 0) * (x / w) ** 2 * w; return [x * (1 + 0.02 * noise3(y, seed, 1)), y, z]; };
  return { parts: [{ s: join(sheet(f(1), 26, 18), sheet((u, v) => f(-1)(1 - u, v), 26, 18), sheet((u, v) => { const t4 = u * 4, k = Math.floor(Math.min(3.999, t4)), q = t4 - k, c: [number, number] = k === 0 ? [q, 0] : k === 1 ? [1, q] : k === 2 ? [1 - q, 1] : [0, 1 - q], a1 = f(1)(c[0], c[1]), b1 = f(-1)(c[0], c[1]); return [a1[0], a1[1], b1[2] + (a1[2] - b1[2]) * v]; }, 60, 2)), m: (a.mat as "white") ?? "glove" }], sink: S * 0.5 };
});
/** Self-retaining retractor of a midline wound: toothed blades on both walls, `gap` apart, joined by a ratchet beyond the wound's end. */
addProp("spine-retractor", (S, a) => {
  const g = (a.gap as number) / 2, L = (a.blade as number) ?? S * 0.42, deep = (a.deep as number) ?? 24, end = (a.end as number) ?? S * 0.62, o = [];
  for (const k of [1, -1]) {
    o.push(put(block(1.6, L, deep, 0.7), [k * (g - 0.6), 0, -deep / 2 + 3]), ...[-0.4, -0.2, 0, 0.2, 0.4].map((q) => bar([[k * (g - 0.6), q * L, -deep + 3], [k * (g + 1.4), q * L, -deep - 0.6], [k * (g + 4), q * L, -deep - 0.2]], 0.8, { seg: 8 })));
    o.push(bar([[k * (g - 0.4), 0, 3], [k * (g + 3), 0, 7], [k * (g + 10), end * 0.3, 8], [k * (g + 9), end * 0.75, 8], [k * g * 0.72, end, 9]], 2.1, { seg: 14, flat: 0.8 }));
  }
  o.push(put(rod(2.3, -g * 1.05, g * 1.05, 16), [0, end, 9], [0, Math.PI / 2, 0]), put(block(9, 8, 7, 1.2), [-g * 0.3, end, 9]));
  return { parts: [{ s: join(...o), m: "satin" }] };
});
/** A steel dish of theatre green cloth side: where graft is cut up. */
addProp("dish", (S) => ({ parts: [{ s: lathe([[0, 0], [S * 0.42, 0], [S * 0.49, S * 0.07], [S * 0.5, S * 0.12], [S * 0.485, S * 0.12], [S * 0.47, S * 0.075], [S * 0.41, S * 0.012], [0, S * 0.012]], 64, 1), m: "satin" }] }));

/** A bone needle or cannula with its grip: tip at the origin, shaft along +z. `sink`: how far it still has to go. */
addProp("bone-needle", (r, a) => {
  const L = (a.length as number) ?? 110, open = a.open === true;
  // (in lengths end to end: seen along its axis on the X-ray screen, a needle is a dark dot)
  const parts = Math.round(L / 5), seg = Array.from({ length: parts }, (_, i) => { const a0 = (i / parts) * L, b0 = ((i + 1) / parts) * L; return open ? lathe([[r * 0.7, a0], [r, a0], [r, b0], [r * 0.7, b0], [r * 0.7, a0]], 20) : lathe(i ? [[0, a0], [r, a0], [r, b0], [0, b0]] : [[0, 0], [r * 0.5, r * 1.1], [r, r * 2.6], [r, b0], [0, b0]], 18); });
  return { parts: [{ s: join(...seg), m: "steel" }, { s: join(rod(r * 2.6, L - 4, L + 7, 20), put(rod(r * 1.9, -15, 15, 16), [0, 0, L + 9], [0, Math.PI / 2, 0])), m: "blue" }], sink: (a.sink as number) ?? 20 };
});
/** Cement spreading through spongy bone: it grows from the tip in lobes as it is pressed in. */
addProp("cement-cloud", (S, a, phase) => {
  const k = Math.cbrt(Math.max(0.02, Math.min(1.1, phase))), seed = (a.seed as number) ?? 0, [fx, fy, fz] = (a.shape as V3) ?? [1, 0.8, 1], o = [];
  for (let i = 0; i < 26; i++) { const t = i * 2.4 + seed, z = 1 - (2 * (i + 0.5)) / 26, w = Math.sqrt(1 - z * z), q = S * k * (0.56 + 0.34 * noise3(i * 0.9, seed, 5)); o.push(put(ball(S * k * (0.20 + 0.13 * noise3(i * 1.3, seed, 2)), 10), [Math.cos(t) * w * q * fx, z * q * fy, Math.sin(t) * w * q * fz])); }
  return { parts: [{ s: join(put(ball(S * k * 0.62, 16), [0, 0, 0], [0, 0, 0], [fx, fy, fz]), ...o), m: "green" }], live: 0.03 };
});

/** Gas escaping under water: a string of bubbles that drifts up as `phase` runs. */
addProp("bubbles", (S, _a, phase) => ({ parts: [{ s: join(...Array.from({ length: 16 }, (_, i) => { const q = (i / 16 + phase * 0.6) % 1, r = S * (0.10 + 0.16 * Math.abs(noise3(i * 2.3, 1, 4))) * (0.7 + 0.6 * q); return put(ball(r, 12), [S * (0.8 * noise3(i * 1.7, q * 2, 1) + 0.3 * q), S * (0.9 * noise3(i * 1.1, 3, q * 2) + 0.5 * q), S * 3.6 * q]); })), m: "glass" }], live: 0.02 }));
/** The arthroscope's sheath with its water tap, or a plain working cannula. */
addProp("sheath", (r, a) => { const L = (a.length as number) ?? 70; return { parts: [{ s: lathe([[r * 0.78, 0], [r, 0], [r, L], [r * 0.78, L], [r * 0.78, 0]], 30), m: "satin" }, { s: join(lathe([[r, L - 4], [r * 2.1, L - 2], [r * 2.1, L + 9], [r * 1.3, L + 12], [0, L + 12]], 30, 0.8), ...(a.tap === false ? [] : [put(rod(1.5, 0, 16, 14), [0, 0, L + 4], [Math.PI / 2, 0, 0])])), m: "steel" }, ...(a.tap === false ? [] : [{ s: join(rod(r * 1.7, L + 12, L + 46, 26), bar([[0, 16, L + 4], [4, 26, L + 8], [16, 44, L + 6], [40, 70, L - 10]], 2.2, { seg: 12 })), m: "black" as const }])], sink: L * 0.7 }; });
/** A working tube through the muscle, seen from its mouth or from outside: `r` inside, `length` deep, its foot at the origin. */
addProp("work-tube", (r, a) => { const L = (a.length as number) ?? 40, t = 0.7; return { parts: [{ s: lathe([[r, 0], [r, L], [r + t + 1.6, L + 1.4], [r + t + 1.8, L + 0.6], [r + t, L - 1.4], [r + t, 0], [r, 0]], 64, 0.9), m: (a.mat as "satin") ?? "satin" }, ...(a.arm === false ? [] : [{ s: join(put(block(5, 16, 2.4, 0.6), [0, r + t + 8, L - 0.6]), bar([[0, r + t + 14, L - 0.6], [0, r + t + 34, L + 10], [6, r + t + 66, L + 16]], 2.4, { seg: 14 })), m: "satin" as const }])], sink: L * 0.8 }; });
/** Dilators one inside the other. */
addProp("dilator", (r, a) => { const L = (a.length as number) ?? 70; return { parts: [{ s: lathe([[0, 0], [r * 0.35, 1], [r, r * 1.5], [r, L], [0, L]], 30, 1), m: "blue" }, { s: join(rod(r * 0.72, L, L + 8), rod(r * 0.42, L + 8, L + 18)), m: "steel" }], sink: L * 0.7 }; });
/** A line drawn on the skin. */
addProp("ink", (r, a) => ({ parts: [{ s: bar(a.along as V3[], r, { seg: 6, rings: 30, flat: 0.35, up: [0, 0, 1] }), m: "thread" }] }));
/** Cerebrospinal fluid welling up: a clear bead with a runnel from it. */
addProp("bead", (S, _a, phase) => { const k = 0.3 + 0.7 * phase; return { parts: [{ s: join(put(ball(S * k, 18), [0, 0, 0], [0, 0, 0], [1, 0.9, 0.62]), put(ball(S * 0.55 * k, 14), [S * 1.1, -S * 0.3, -S * 0.25]), put(ball(S * 0.4 * k, 12), [S * 1.7, -S * 0.7, -S * 0.5]), put(ball(S * 0.3 * k, 12), [-S * 0.95, S * 0.5, -S * 0.2])), m: "glass" }], live: 0.05 }; });

/* ---------------- one bone ---------------- */

const smax = (a: number, b: number, k: number): number => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k * 0.25; };
const smin = (a: number, b: number, k: number): number => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
/** Distance to an ellipse, near enough. */
const oval = (x: number, z: number, a: number, b: number): number => { const p = x / a, q = z / b, k0 = Math.sqrt(p * p + q * q), k1 = Math.sqrt((p / a) ** 2 + (q / b) ** 2); return k1 < 1e-9 ? -Math.min(a, b) : (k0 * (k0 - 1)) / k1; };

export interface Vert {
  /** Body: width, depth, height; and the disc below it. */
  w: number;
  d: number;
  h: number;
  disc: number;
  /** Canal: width and depth. */
  cw: number;
  cd: number;
  /** Pedicle: width and height. */
  pw: number;
  ph: number;
  /** Tip of the transverse process, and of the spinous process. */
  tp: V3;
  tr: number;
  sp: V3;
  /** Half thickness and half height of the spinous process. */
  st: number;
  sh: number;
  /** Lamina: thickness, top and bottom at the midline. */
  lt: number;
  top: number;
  low: number;
  kind: "t" | "l";
  rib?: boolean;
  /** Two spinous processes side by side, this far apart. */
  split?: number;
}
/** Sizes of an adult's vertebrae (mm). Thoracic ones after the CT measurements in the notes of case 2. */
export const LEVELS: Record<string, Vert> = {
  T9: { w: 33, d: 28, h: 22, disc: 5, cw: 19, cd: 16.5, pw: 6.6, ph: 13, tp: [31, 5, 16], tr: 5.4, sp: [0, -26, 31], st: 2.5, sh: 5, lt: 6.4, top: 7, low: -16, kind: "t", rib: true },
  T10: { w: 35, d: 29, h: 22.5, disc: 5.2, cw: 19, cd: 16.5, pw: 7, ph: 14, tp: [29, 5, 16], tr: 5.4, sp: [0, -23, 32], st: 2.7, sh: 5.4, lt: 6.6, top: 7, low: -16.5, kind: "t", rib: true },
  T11: { w: 37, d: 30, h: 23, disc: 5.6, cw: 20, cd: 16.5, pw: 8, ph: 15, tp: [26, 4, 15], tr: 5, sp: [0, -17, 33], st: 2.9, sh: 6.4, lt: 6.8, top: 6, low: -17, kind: "t", rib: true },
  T12: { w: 39, d: 31, h: 24, disc: 6, cw: 21.5, cd: 17, pw: 8.4, ph: 15.5, tp: [23, 4, 13], tr: 4.8, sp: [0, -12, 33], st: 3.1, sh: 8, lt: 7, top: 5, low: -18, kind: "t", rib: true },
  L1: { w: 41, d: 31, h: 25.5, disc: 7.5, cw: 22, cd: 17, pw: 8.4, ph: 15.5, tp: [36, 1, 5], tr: 3.6, sp: [0, -10, 35], st: 3.3, sh: 9.5, lt: 7, top: 3, low: -19, kind: "l" },
  L2: { w: 42.5, d: 32, h: 26.5, disc: 8.5, cw: 22.5, cd: 16.5, pw: 8.8, ph: 15, tp: [40, 0, 3], tr: 3.6, sp: [0, -10, 36], st: 3.4, sh: 10, lt: 7.2, top: 2, low: -19, kind: "l" },
  L3: { w: 44, d: 33, h: 27, disc: 9.5, cw: 23, cd: 16.5, pw: 10.2, ph: 14.6, tp: [45, 0, 1], tr: 3.6, sp: [0, -10, 36], st: 3.5, sh: 10, lt: 7.2, top: 1, low: -18.5, kind: "l" },
  L4: { w: 46, d: 34, h: 27, disc: 10, cw: 24, cd: 16.5, pw: 12.5, ph: 14.6, tp: [44, 1, 0], tr: 3.4, sp: [0, -8, 35], st: 3.5, sh: 9, lt: 7, top: 0, low: -17, kind: "l" },
  S1: { w: 50, d: 31, h: 28, disc: 4, cw: 30, cd: 16, pw: 17, ph: 17, tp: [40, 1, -4], tr: 8.5, sp: [0, -7, 21], st: 2.8, sh: 6, lt: 5.6, top: 6, low: -17, kind: "l" },
  L5: { w: 48, d: 34, h: 26, disc: 10, cw: 27, cd: 17.5, pw: 15, ph: 14, tp: [43, 3, -1], tr: 5, sp: [0, -6, 30], st: 3.3, sh: 7, lt: 6.6, top: -1, low: -15, kind: "l" },
};
export const pitch = (v: Vert): number => v.h + v.disc;

const mir = (s: Sdf): Sdf => (x, y, z) => s(Math.abs(x), y, z);
/** The two joint tongues that rise from a vertebra, in its own place. */
const upper = (v: Vert): Sdf => v.kind === "t"
  ? mir(ellipsoid([v.cw / 2 + 2, v.h * 0.5, v.cd * 0.22], [5.2, 7.6, 3.0]))
  : mir(blend(4, capsule([v.cw / 2 + 5.5, v.h * 0.1, v.cd * 0.42], [v.cw / 2 + 7, v.h * 0.46, v.cd * 0.62], 4.2, 3.7), ellipsoid([v.cw / 2 + 8.5, v.h * 0.26, v.cd * 0.72], [4, 6.4, 4.4])));
/** A vertebra without its ribs. `next`: the one below it, against whose joints it leaves a gap. */
export function bone(v: Vert, next?: Vert): Sdf {
  const { w, d, h, cw, cd, pw, ph } = v, t = v.kind === "t", by = -h * 0.17, bz = -cd / 2 - d / 2 + 1, px = cw / 2 + pw / 2 - 0.4, rs = t ? 0.36 : 0.44, ry = t ? 0.2 : 0.16, ln = 1 / Math.sqrt(1 + rs * rs + ry * ry);
  const up = upper(v), tp0 = capsule([cw / 2 + pw * 0.7, (t ? 1.5 : 0.5) * 0.8, cd * (t ? 0.34 : 0.1) * 1.3], [v.tp[0], v.tp[1] * 0.8, v.tp[2] * 1.3], v.tr * (t ? 0.98 : 1.25), v.tr * (t ? 0.9 : 0.86)), tp: Sdf = (x, y, z) => tp0(x, y * 0.8, z * 1.3) * 0.86, knob = t ? ellipsoid([v.tp[0] - 0.6, v.tp[1] + 0.6, v.tp[2] - 0.6], [v.tr * 1.12, v.tr * 1.42, v.tr * 0.92]) : ellipsoid([v.tp[0] - 5, v.tp[1] - 0.4, v.tp[2]], [7.5, v.tr * 1.42, v.tr * 0.72]);
  const fz = t ? cd * 0.5 + 2.6 : cd * 0.6 + 1.4, down = t ? ellipsoid([cw / 2 + 0.6, -h * 0.68, fz], [5.8, 8.6, 3.3]) : capsule([cw / 2 - 0.5, -h * 0.36, fz], [cw / 2 + 0.6, -h * 0.86, fz + 0.4], 5, 4.4);
  const pillar = capsule([cw / 2 + 2.6, h * 0.22, cd * 0.3], [cw / 2 + 1.4, -h * 0.42, cd * (t ? 0.46 : 0.52)], t ? 5 : 5.2), below1 = next ? move(upper(next), [0, -pitch(v) , 0]) : null;
  const tip = v.sp, sl = Math.sqrt(tip[1] * tip[1] + (tip[2] - cd / 2 - 3) ** 2), ca = (tip[2] - cd / 2 - 3) / sl, sa = tip[1] / sl;
  const R = Math.max(v.tp[0] + 8, 48) + 4;
  const spine = (x: number, y: number, z: number): number => {
    // along its own slope: u out to the tip, q across it
    const y1 = y + (t ? 5 : 8.5), z1 = z - cd / 2 - 3, u = y1 * sa + z1 * ca, q = y1 * ca - z1 * sa, e = Math.max(0, (u - sl * 0.72) / (sl * 0.28));
    const half = v.st * (1 + 0.42 * e * e) * (1 + 0.5 * Math.max(0, 1 - u / 6)), tall = v.sh * (t ? 1.15 - 0.3 * Math.min(1, u / sl) : 1);
    // rounded back edge, thickest low down, a rough cap at its end
    const lean = q > 0 ? 0.55 * (q / tall) ** 2 : 0, r = Math.min(half * 0.96, 3), dx = Math.abs(x) - half * (1 - 0.32 * lean) + r, dq = Math.abs(q + (t ? 0.4 : 1.6) * e) - tall + r + 0.9 * e * (1 - Math.min(1, Math.abs(x) / half)), end = sl - 0.16 * q * (t ? 0.6 : 1) - (q / tall) ** 2 * 1.8, du = Math.max(-u - 6, u - end + r);
    return Math.sqrt(Math.max(dx, 0) ** 2 + Math.max(dq, 0) ** 2 + Math.max(du, 0) ** 2) + Math.min(Math.max(dx, dq, du), 0) - r;
  };
  const shape: Sdf = (x0, y, z) => {
    const x = Math.abs(x0), away = Math.sqrt(x * x + (y + 4) * (y + 4) + (z + 6) * (z + 6)) - R;
    if (away > 8) return away;
    // the body: waisted, its ends hollowed, its back flat
    const yy = y - by, wy = 1 - 0.10 * Math.max(0, 1 - (2 * yy / h) ** 2), side = oval(x, z - bz, (w / 2) * wy, (d / 2) * wy), rho = Math.min(1, (x / (w / 2)) ** 2 + ((z - bz) / (d / 2)) ** 2);
    let s = smax(side, Math.abs(yy) - h / 2 + 1.7 * (1 - rho), 3);
    s = smax(s, z + cd / 2 - 0.6 + 1.0 * Math.max(0, 1 - (x / (cw * 0.42)) ** 2), 2.5);
    // pedicle
    const ped = smax(oval(x - px, y, pw / 2, ph / 2), Math.abs(z + cd * 0.12) - cd * 0.62, 2.5);
    s = smin(s, ped, 5);
    // arch: pillars, laminae, processes
    let a = smin(pillar(x, y, z), up(x, y, z), 3.5);
    a = smin(a, smin(tp(x, y, z), knob(x, y, z), 5), 5);
    let inf = down(x, y, z);
    if (below1) inf = Math.max(inf, 0.75 - below1(x, y, z));
    a = smin(a, inf, 4);
    const yt = v.top + (t ? 0.10 : 0.34) * x, yb = v.low + (t ? -0.05 : 0.10) * x + (t ? 0 : 2.5 * Math.max(0, 1 - x / 5)), roof = cd / 2 + v.lt - rs * x - ry * y;
    const lam = smax(smax((z - roof) * ln, Math.max(y - yt, yb - y), 2.4), Math.max(x - cw / 2 - pw * 0.55, -z), 2);
    a = smin(a, lam, 3);
    if (v.split) a = smin(a, spine(x - v.split / 2, y, z), 5); else a = smin(a, spine(x0, y, z), 5);
    if (below1) a = Math.max(a, Math.min(0.75 - below1(x, y, z), 9));
    // the canal stays free
    const can = oval(x, z, cw / 2, cd / 2);
    a = smax(a, -can, 1.4);
    s = Math.max(s, z > -cd * 0.3 ? -can : -1e9);
    return smin(s, a, 3.5);
  };
  return rough(rough(shape, 0.42, 4.6, v.w, 3), 0.2, 1.9, v.d, 1);
}
/** The wings and the lower part of the sacrum, to go with S1. */
export const sacrum = (v: Vert): Sdf => rough(mir(blend(7, capsule([20, -3, -14], [43, -7, -18], 11, 7.5), capsule([20, -16, -18], [36, -30, -20], 10, 6.5), ellipsoid([0, -34, -25], [21, 12, 9]), capsule([16, -10, 2], [13, -44, 3], 6, 5), ellipsoid([0, -34, 11], [14, 16, 3.6]))), 0.5, 6, v.w + 1, 3);
/** Its ribs, from their heads beside the disc above, past the transverse process, and out. */
export function rib(v: Vert, out = 46): Sdf {
  const T = v.tp, s = tube([[v.w / 2 - 1, v.h * 0.33, -v.cd / 2 - 7], [v.w / 2 + 4, v.h * 0.30, -v.cd / 2 + 1], [T[0] - 1, T[1] + 1, T[2] - 10.5], [T[0] + 11, T[1] - 4, T[2] - 9], [T[0] + 22, T[1] - 12, T[2] - 15], [T[0] + out, T[1] - 26, T[2] - 38]], (u) => 5 - 0.8 * Math.sin(Math.PI * Math.min(1, u * 2.2)));
  return rough(mir(s), 0.3, 6, v.w + 3);
}

/** What bone is made of, for a volume: shreds of muscle and periosteum left on it, cortex, then spongy bone. `more` goes first. */
export const bony = (more: VolSpec["layers"] = [], crust = 1.8, clean = 0.36): VolSpec["layers"] => [...more, { kind: "scraps", in: (x, y, z) => 1.1 * (clean - fbm3(x / 7 + 2, y / 5, z / 6, 3)) - 0.5 * fbm3(x / 1.4, y / 1.9, z / 1.4, 2), to: 0.7 }, { kind: "cortex", to: crust }, { kind: "cancellous" }];

/* ---------------- the neck ---------------- */

export interface Neck {
  w: number;
  d: number;
  h: number;
  disc: number;
  cw: number;
  cd: number;
  /** Middle of the lateral mass from the midline; how long its spinous process is, how far down it slopes, how far its two tips part. */
  mx: number;
  sp: number;
  drop: number;
  fork: number;
  lt: number;
  axis?: boolean;
}
export const NECK: Record<string, Neck> = {
  C2: { w: 18, d: 14, h: 15, disc: 4.6, cw: 25, cd: 18, mx: 18.5, sp: 17, drop: 5, fork: 5.5, lt: 5.6, axis: true },
  C3: { w: 18, d: 14.5, h: 11.6, disc: 5, cw: 24, cd: 14.6, mx: 19, sp: 11, drop: 5, fork: 3.6, lt: 3.4 },
  C4: { w: 18.5, d: 15, h: 11.6, disc: 5, cw: 24.5, cd: 14.4, mx: 19.4, sp: 11.5, drop: 6, fork: 3.6, lt: 3.4 },
  C5: { w: 19.5, d: 15, h: 11.6, disc: 5.2, cw: 25, cd: 14.6, mx: 20, sp: 13, drop: 7, fork: 3.4, lt: 3.5 },
  C6: { w: 21, d: 15.5, h: 11.8, disc: 5.4, cw: 25.4, cd: 14.8, mx: 20.6, sp: 18, drop: 9, fork: 2.2, lt: 3.8 },
  C7: { w: 23, d: 15.8, h: 13, disc: 5.2, cw: 24.6, cd: 15, mx: 21, sp: 26, drop: 10, fork: 0.6, lt: 4.4 },
};
export const neckPitch = (v: Neck): number => (v.axis ? 17.6 : v.h + v.disc);
/** Where the vertebral artery runs through a transverse process (right side; mirror for the left). */
export const foramen = (v: Neck): V3 => [v.mx - 2.2, 0, -v.cd / 2 - 2.6];
/** A cervical vertebra, its own place the middle of its canal at the height of the lateral masses: joints tilted 45° like roof tiles, thin laminae, forked process, a hole for the artery. */
export function neckBone(v: Neck): Sdf {
  const { w, d, h, cw, cd, mx } = v, ax = !!v.axis, bz = -cd / 2 - d / 2 + 1, by = ax ? 0 : -0.5, q = Math.SQRT1_2, f = foramen(v), z0 = cd / 2 + v.lt * 0.5;
  const tpBack = capsule([mx + 2, 0, -4.6], [mx + 7.2, -1.5, -7], 3.1, 2.5), tpFront = capsule([w / 2 - 1.5, -1, f[2] - 3.6], [mx + 2.6, -2.6, f[2] - 5.2], 2.5, 2.3), bridge = capsule([mx + 2.6, -2.6, f[2] - 5], [mx + 6.4, -2.2, -8], 2);
  const ped = capsule([w / 2 - 2, 1, -cd / 2 - 3.4], [mx - 2.5, 0.5, -2.6], ax ? 4.6 : 3.3), hole = capsule([f[0], -14, f[2]], [f[0], 14, f[2]], 3.3);
  const tip: V3 = [v.fork, -v.drop - (ax ? 1 : 0), z0 + v.sp], stem = capsule([0, -2, z0], [0, -v.drop * 0.8, z0 + v.sp * 0.72], ax ? 4.4 : 2.9, ax ? 3.6 : 2.4), stem2 = capsule([0, ax ? 3.5 : 1, z0], [0, -v.drop * 0.3, z0 + v.sp * 0.6], ax ? 4 : 2.4, ax ? 3 : 2), prong = capsule([0, -v.drop * 0.7, z0 + v.sp * 0.66], tip, ax ? 3.6 : 2.4, ax ? 3 : 2);
  const dens = ax ? blend(4, capsule([0, 6, bz + 1.5], [0, 26, bz - 0.5], 6, 4.6), ellipsoid([0, 3, bz], [w / 2 - 0.5, 8, d / 2])) : null, shoulder = ax ? ellipsoid([mx - 3, 9.5, -3.5], [7.6, 4.6, 8.4]) : null;
  const shape: Sdf = (x0, y, z) => {
    const x = Math.abs(x0), away = Math.sqrt(x * x + y * y + (z - 2) * (z - 2)) - 44;
    if (away > 6) return away;
    const yy = y - by, rho = Math.min(1, (x / (w / 2)) ** 2 + ((z - bz) / (d / 2)) ** 2);
    let s = smax(oval(x, z - bz, w / 2, d / 2), Math.abs(yy) - h / 2 + 0.8 * (1 - rho) - (ax ? 0 : 2.2 * Math.max(0, x / (w / 2) - 0.62) * (yy > 0 ? 1.6 : 0)), 2.4);
    if (dens) s = smin(s, dens(x, y, z), 3);
    s = smin(s, ped(x, y, z), 3);
    // lateral mass: a tile between two slanting joint faces
    const u = (y + z) * q + (ax ? 2.2 : 0), hu = ax ? 3.8 : neckPitch(v) * q * 0.5 - 0.9, e = u / hu, dx = Math.abs(x - mx) - 5.5 - 0.5 * (1 - e * e) + 2, du = Math.abs(u) - hu + 1, dt = Math.abs(z - 0.2) - 6.5 + 0.10 * (x - mx) ** 2 * (z > 0 ? 0.55 : 0.2) - 1.1 * (1 - e * e) + 2.2;
    let a = Math.sqrt(Math.max(dx, 0) ** 2 + Math.max(du, 0) ** 2 + Math.max(dt, 0) ** 2) + Math.min(Math.max(dx, du, dt), 0) - 1.3;
    if (shoulder) a = smin(a, shoulder(x, y, z), 5);
    a = smin(a, smin(tpBack(x, y, z), smin(tpFront(x, y, z), bridge(x, y, z), 2), 2), 3);
    // laminae
    const rs = ax ? 0.52 : 0.55, ry = ax ? 0.22 : 0.3, roof = cd / 2 + v.lt * 1.25 - rs * x - ry * y, yt = (ax ? 7 : 4.4) - 0.05 * x, yb = -(ax ? 9 : 6.8) + 0.16 * x;
    const lam = smax(smax((z - roof) / Math.sqrt(1 + rs * rs + ry * ry), Math.max(y - yt, yb - y), 2), Math.max(x - mx, -1 - z), 2);
    a = smin(a, lam, 2.6);
    a = smin(a, smin(smin(stem(x, y, z), stem2(x, y, z), 3), prong(x, y, z), 1.6), 3);
    const tri = Math.max(oval(x, z, cw / 2, cd / 2), z - (cd / 2 + v.lt * 1.25 - rs * x - ry * y - v.lt * 1.15));
    a = smax(a, -tri, 1.2);
    s = smin(s, a, 2.4);
    s = Math.max(s, z > -cd * 0.36 ? -oval(x, z, cw / 2, cd / 2) : -1e9);
    return smax(s, -hole(x, y, z), 0.8);
  };
  return rough(rough(shape, 0.3, 4, v.w, 3), 0.15, 1.7, v.d, 1);
}
/** The first vertebra: a ring without a body. */
export function atlas(): Sdf {
  const ring = tube([[0, 0, 19], [9, 0.5, 18], [17, 1, 12], [22, 0, 3]], (u) => 3.4 + 1.2 * u), front = tube([[0, 0, -23], [9, 0, -21.5], [17, 0, -14]], 3.6), mass = ellipsoid([19, 0, -5], [7, 7, 10]), wing = capsule([22, -1, -5], [36, -1, -7], 4.2, 3.4), knob = ellipsoid([0, 0, 21], [3.4, 3, 3]), hole = capsule([27.5, -9, -6.5], [27.5, 9, -6.5], 3.2);
  return rough(mir(cut(blend(4, ring, front, mass, wing, knob), hole, 0.8)), 0.3, 4, 31, 3);
}
/** Neck vertebrae from `ids[0]` down, as `column` does for the back. `curve`: how far the ends lie behind the middle (mm, lordosis). */
export interface Nape { ids: string[]; at: Record<string, V3>; v: Record<string, Neck>; bones: Record<string, Sdf>; disc(id: string): Sdf; artery(side: -1 | 1): V3[]; root(id: string, side: -1 | 1): V3[] }
export function nape(ids: string[], mid: string, o: { curve?: number } = {}): Nape {
  const v: Record<string, Neck> = {}, at: Record<string, V3> = {}, bones: Record<string, Sdf> = {};
  let y = 0;
  for (const id of ids) { if (id === "C1") { at.C1 = [0, 19, 0]; continue; } v[id] = NECK[id]; at[id] = [0, y, 0]; y -= neckPitch(NECK[id]); }
  const y0 = at[mid][1], span = Math.max(...ids.map((i) => Math.abs(at[i][1] - y0))) || 1;
  for (const id of ids) { const p = at[id][1] - y0; at[id] = [0, p, (o.curve ?? 0) * (p / span) ** 2]; bones[id] = move(id === "C1" ? atlas() : neckBone(v[id]), at[id]); }
  return {
    ids, at, v, bones,
    disc: (id) => { const q = v[id], p = at[id], y1 = p[1] - (q.axis ? q.h / 2 : 0.5 + q.h / 2) - q.disc / 2, bz = p[2] - q.cd / 2 - q.d / 2 + 1; return (x, yy, z) => smax(oval(x, z - bz, q.w / 2 + 0.4, q.d / 2 + 0.4), Math.abs(yy - y1) - q.disc / 2 - 0.7, 1.2); },
    artery: (k) => { const p = ids.filter((i) => i !== "C1").map((i): V3 => { const f = foramen(v[i]); return [k * f[0], at[i][1], at[i][2] + f[2]]; }).reverse(), a = p[0], b = p[p.length - 1]; return [[a[0] - k * 1, a[1] - 16, a[2] - 2], ...p.flatMap((q, i) => (i ? [[(q[0] + p[i - 1][0]) / 2 + k * 0.5, (q[1] + p[i - 1][1]) / 2, (q[2] + p[i - 1][2]) / 2 + 0.4] as V3, q] : [q])), ...(ids.includes("C1") ? [[k * 26, b[1] + 12, b[2] + 3] as V3, [k * 27.5, at.C1[1], at.C1[2] - 6.5] as V3, [k * 25, at.C1[1] + 8, at.C1[2] + 4] as V3, [k * 14, at.C1[1] + 8, at.C1[2] + 9] as V3] : [[b[0], b[1] + 16, b[2]] as V3])]; },
    // a neck root leaves above its own vertebra, behind the artery, through the gutter of the transverse process
    root: (id, k) => { const p = at[id], q = v[id], y1 = p[1] + neckPitch(q) * 0.44; return [[k * 5, y1 + 4.5, p[2] + 1], [k * 9.4, y1 + 2.2, p[2] - 0.6], [k * (q.mx - 5.5), y1 - 0.4, p[2] - 3.4], [k * (q.mx + 0.5), y1 - 3, p[2] - 5.6], [k * (q.mx + 9), y1 - 9, p[2] - 10.5], [k * (q.mx + 17), y1 - 17, p[2] - 16]]; },
  };
}
/** The neck's dural sac: flat and wide, each root in its sleeve as far as the foramen. */
export function neckTheca(c: Nape, o: { rx?: number; rz?: number; z?: number; bare?: string[]; squeeze?: { at: V3; r: number } } = {}): Sdf {
  const rx = o.rx ?? 9, rz = o.rz ?? 6, z0 = o.z ?? -0.4, ids = c.ids.filter((i) => i !== "C1" && i !== "C2"), roots = ids.flatMap((i) => ([-1, 1] as const).filter((k) => !(o.bare ?? []).includes(`${i}${k < 0 ? "L" : "R"}`)).map((k) => tube(c.root(i, k).slice(0, 4), (u) => 2.3 - 0.3 * u))), first = c.at[c.ids[0]][1], last = c.at[c.ids[c.ids.length - 1]][1], zAt = (y: number): number => c.at[c.ids[0]][2] * Math.max(0, y / (first || 1)) ** 2 + c.at[c.ids[c.ids.length - 1]][2] * Math.max(0, y / (last || 1)) ** 2;
  return rough((x, y, z) => { let d = oval(x, z - zAt(y) - z0, rx, rz) * 0.95; for (const q of roots) { const e = q(x, y, z); if (e < d + 4) d = smin(d, e, 2.6); } if (o.squeeze) { const s = o.squeeze, e = Math.sqrt((x - s.at[0]) ** 2 + (y - s.at[1]) ** 2 + (z - s.at[2]) ** 2) - s.r; d = smax(d, 0.5 - e, 2.5); } return d; }, 0.1, 5, 3);
}
export function neckYellow(c: Nape, thick = 2.6): Sdf {
  const ids = c.ids.filter((i) => i !== "C1").slice(0, -1);
  return rough(union(...ids.map((id): Sdf => { const v = c.v[id], p = c.at[id], q = c.at[c.ids[c.ids.indexOf(id) + 1]], y1 = p[1] - 4, y0 = q[1] + 2.4, z = (p[2] + q[2]) / 2, roof = (x: number, y: number): number => v.cd / 2 + v.lt * 0.1 - 0.52 * Math.abs(x) + 0.12 * (y1 - y); return (x, y, zz) => smax(Math.max((zz - z - roof(x, y) - thick * 0.5) * 0.85, (z + roof(x, y) - thick * 0.5 - zz) * 0.85), Math.max(y - y1, y0 - y, Math.abs(x) - v.cw / 2 - 0.5, 0.3 - Math.abs(x)), 2) + 0.35 * noise3(x * 1.3, y * 0.35, zz * 0.4); })), 0.3, 2.6, 5);
}

/* ---------------- a stretch of them ---------------- */

export interface Column {
  ids: string[];
  /** Place of each vertebra (middle of its canal). */
  at: Record<string, V3>;
  v: Record<string, Vert>;
  /** Each bone in its place, ribs with it. */
  bones: Record<string, Sdf>;
  ribs: Record<string, Sdf>;
  /** Where a screw enters the pedicle and where its tip lies: side −1 left, 1 right. */
  screw(id: string, side: -1 | 1, length?: number): { at: V3; to: V3; dir: V3 };
  /** Box round some of them. */
  box(ids: string[], wide: number, out?: number, front?: number): { lo: V3; hi: V3 };
  disc(id: string): Sdf;
}
/** Vertebrae from `ids[0]` down; `mid` is the one whose canal lies at the origin. `bend`: how far the ends lie in front of the middle (mm, + kyphosis). */
export function column(ids: string[], mid: string, o: { bend?: number; own?: Record<string, Partial<Vert>>; scale?: number } = {}): Column {
  const k = o.scale ?? 1, v: Record<string, Vert> = {}, at: Record<string, V3> = {}, bones: Record<string, Sdf> = {}, ribs: Record<string, Sdf> = {};
  for (const id of ids) { const q = { ...LEVELS[id], ...(o.own?.[id] ?? {}) }; v[id] = k === 1 ? q : { ...q, ...Object.fromEntries((["w", "d", "h", "disc", "cw", "cd", "pw", "ph", "tr", "st", "sh", "lt", "top", "low"] as const).map((p) => [p, q[p] * k])), tp: q.tp.map((x) => x * k) as V3, sp: q.sp.map((x) => x * k) as V3 }; }
  let y = 0;
  ids.forEach((id, i) => { at[id] = [0, y, 0]; y -= pitch(v[id]) + (i < ids.length - 1 ? (v[ids[i + 1]].h - v[id].h) * 0.33 : 0); });
  const y0 = at[mid][1], span = Math.max(...ids.map((id) => Math.abs(at[id][1] - y0))) || 1;
  for (const id of ids) at[id] = [0, at[id][1] - y0, -(o.bend ?? 0) * ((at[id][1] - y0) / span) ** 2];
  ids.forEach((id, i) => { bones[id] = move(bone(v[id], v[ids[i + 1]]), at[id]); if (v[id].rib) ribs[id] = move(rib(v[id]), at[id]); });
  return {
    ids, at, v, bones, ribs,
    screw: (id, side, length = 40) => {
      const q = v[id], c = at[id], out = q.cd * 0.42 + (q.kind === "t" ? 4.2 : 4.6), px = q.cw / 2 + q.pw / 2, lean = q.kind === "t" ? 0.13 : 0.16, p: V3 = [side * (px + lean * (out + 2) * 0.8), c[1] + (q.kind === "t" ? 0.5 : 0), c[2] + out], l = Math.hypot(lean, 1);
      const dir: V3 = [side * lean / l, 0, 1 / l];
      return { at: p, dir, to: [p[0] - dir[0] * length, p[1], p[2] - dir[2] * length] };
    },
    box: (some, wide, out = 40, front = 48) => { const ys = some.map((id) => at[id][1]), a = v[some[0]], b = v[some[some.length - 1]], zs = some.map((id) => at[id][2]); return { lo: [-wide, Math.min(...ys) - b.h * 0.72 - 12, Math.min(...zs) - front], hi: [wide, Math.max(...ys) + a.h * 0.5 + 8, Math.max(...zs) + out] }; },
    disc: (id) => { const q = v[id], c = at[id], y1 = c[1] - q.h * 0.67 - q.disc / 2, bz = c[2] - q.cd / 2 - q.d / 2 + 1; return rough((x, yy, z) => smax(smax(oval(x, z - bz, q.w / 2 + 0.6, q.d / 2 + 0.6), Math.abs(yy - y1) - q.disc / 2 - 1.7 * Math.max(0, 1 - (x / (q.w / 2)) ** 2 - ((z - bz) / (q.d / 2)) ** 2) - 0.2, 1.5), z - c[2] + q.cd / 2 - 0.2, 1.5), 0.2, 3, q.w); },
  };
}
/** The dural sac with the sleeves of its roots, leaving under each pedicle. */
export function theca(c: Column, o: { rx?: number; rz?: number; z?: number; root?: number; out?: number; slope?: number } = {}): Sdf {
  const rx = o.rx ?? 7.6, rz = o.rz ?? 6.2, zc = o.z ?? -0.6, r = o.root ?? 2.3, ys = c.ids.map((i) => c.at[i]), zAt = (y: number): number => { let a = ys[0], b = ys[0]; for (const q of ys) { if (q[1] >= y) a = q; if (q[1] <= y) { b = q; break; } b = q; } return a === b ? a[2] : a[2] + ((b[2] - a[2]) * (y - a[1])) / (b[1] - a[1]); };
  const roots = c.ids.flatMap((id) => { const v = c.v[id], p = c.at[id], y = p[1] - v.ph / 2 - 3.4, s = o.slope ?? 9; return [mir(tube([[rx - 4, y + s, p[2] + zc], [rx + 0.5, y + s * 0.45, p[2] + zc - 0.3], [v.cw / 2 + 1, y, p[2] + zc - 2], [v.cw / 2 + v.pw + (o.out ?? 6), y - 3.4, p[2] + zc - 5]], (u) => r * (0.9 + 0.35 * Math.exp(-(((u - 0.72) / 0.14) ** 2)))))]; });
  return rough((x, y, z) => { let d = oval(x, z - zAt(y) - zc, rx, rz) * 0.96; for (const q of roots) { const e = q(x, y, z); if (e < d + 4) d = smin(d, e, 3); } return d; }, 0.12, 5, 3);
}
/** Yellow ligament from under one lamina to the top of the next, on both sides of the midline. */
export function yellow(c: Column, ids = c.ids.slice(0, -1), thick = 3.4): Sdf {
  const parts = ids.map((id): Sdf => {
    const i = c.ids.indexOf(id), v = c.v[id], p = c.at[id], q = c.v[c.ids[i + 1]], b = c.at[c.ids[i + 1]], y1 = p[1] + v.low + 7, y0 = b[1] + q.top - 3, cw = (v.cw + q.cw) / 4, cd = (v.cd + q.cd) / 4, z = (p[2] + b[2]) / 2;
    return (x, y, zz) => { const o = oval(x, zz - z, cw + 0.4, cd + 0.4 + 0.10 * (y1 - y)); return Math.max(o - thick, -o, y - y1, y0 - y, -(zz - z) + 1, 0.35 - Math.abs(x)) * 0.95; };
  });
  return rough(union(...parts), 0.2, 3, 5);
}
/** Muscle and ligament still clinging to the backs of the bones: `by` mm thick over the laminae, filling the gutters. The ligaments between the spinous processes (|x| < 3) are `kind: tendon`. */
export function cling(all: Sdf, o: { by?: number; wide?: number; floor?: (x: number, y: number) => number; /** Height the gutters beside the spinous processes are filled to. */ bed?: (x: number, y: number) => number } = {}): Sdf {
  const by = o.by ?? 4.5, wide = o.wide ?? 40, bed = o.bed, floor = o.floor ?? ((x: number): number => (Math.abs(x) > 14 ? 4 - (Math.abs(x) - 14) * 0.12 : 8));
  return (x, y, z) => { const d = all(x, y, z), lump = by + 2.2 * fbm3(x / 9 + 3, y / 14, z / 9, 2); return Math.max(bed ? smin(d - lump, z - bed(x, y) - 2.6 * fbm3(x / 8, y / 20, 5, 2), 5) : d - lump, 0.25 - d, floor(x, y) - z, Math.abs(x) - wide); };
}

/* ---------------- the wound ---------------- */

/** Skin, fat, fascia and the back muscles over the spine, parted by a midline cut. The muscle is freed as far as `slot` from the midline, so that the opening shows its cut wall. `top`: height of the skin at the midline. */
export function back(o: { top: number; fat?: number; len: number; w: number; h: number; floor?: number; slot?: number; max?: number; cut?: number; h0?: number; at?: [number, number]; dome?: number; roof?: number; id?: string; neck?: boolean; name?: Name; thread?: SlitSpec["thread"] }): { volume: VolSpec; slit: SlitSpec; skin: (x: number, y: number) => number } {
  const fat = o.fat ?? 9, floor = o.floor ?? 6, slot = o.slot ?? 4, roof = o.roof ?? o.top - fat - 4.5, [cx, cy] = o.at ?? [0, 0], id = o.id ?? "wall";
  const skin = (x: number, y: number): number => o.top - (o.dome ?? 9) * (2 * x / o.w) ** 2 - 2.5 * Math.exp(-((x / 7) ** 2)) + 1.1 * Math.exp(-(((Math.abs(x) - 24) / 14) ** 2)) + 0.5 * Math.sin(y * 0.07 + x * 0.03);
  const solid0: Sdf = rough((x, y, z) => { const t = skin(x, y), a = Math.abs(x - cx), s = slot * (1 + 0.35 * noise3(y / 13, z / 9, x > 0 ? 3 : 8)) + 1.6 * noise3(y / 5, z / 5, 1); return Math.max(z - t, floor - z, Math.min(s - a, roof - z)) * 0.93; }, 0.22, 10, 4);
  const edge: Sdf = (x, y) => (((Math.abs(x) / (o.w / 2)) ** 5 + (Math.abs(y) / (o.h / 2)) ** 5) ** 0.2 - 1) * Math.min(o.w, o.h) * 0.5;
  const pt = (k: number): V3 => [cx, cy + k * o.len, skin(cx, cy + k * o.len)];
  return {
    skin,
    volume: { id, name: o.name ?? n("the back muscles", "椎旁肌"), solid: (x, y, z) => Math.max(solid0(x, y, z), edge(x, y, z)), lo: [-o.w / 2, -o.h / 2, floor - 3], hi: [o.w / 2, o.h / 2, o.top + 5], h: o.h0 ?? 1.9, fibre: [0.12, 1, 0.1], layers: o.neck
      /* the back of the neck: the nuchal fascia, the ligament in the midline, and the two muscle planes with their own plane between them */
      ? [{ kind: "skin", in: (x, y, z) => skin(x, y) - z - 2.1 }, { kind: "fat", in: (x, y, z) => skin(x, y) - z - 2.1 - fat }, { kind: "fascia", in: (x, y, z) => skin(x, y) - z - 4.1 - fat },
         { kind: "tendon", in: (x, y) => Math.abs(x - cx) - 3.2 - 0.5 * Math.sin(y * 0.09) },
         { kind: "muscle", in: (x, y, z) => skin(x, y) - z - 17 - fat }, { kind: "fascia", in: (x, y, z) => skin(x, y) - z - 18.4 - fat }, { kind: "muscle" }]
      : [{ kind: "skin", in: (x, y, z) => skin(x, y) - z - 2.1 }, { kind: "fat", in: (x, y, z) => skin(x, y) - z - 2.1 - fat }, { kind: "fascia", in: (x, y, z) => skin(x, y) - z - 4.1 - fat }, { kind: "muscle" }] },
    slit: { id: "wound", name: n("the midline incision", "后正中切口"), path: [pt(-0.5), pt(-0.25), pt(0), pt(0.25), pt(0.5)], out: [0, 0, 1], depth: o.cut ?? o.top - floor + 1, max: o.max ?? 62, in: [id], thread: o.thread ?? "nylon" },
  };
}
/** Seen from the side of the table: the head to the left of the picture. */
export const across = (size: number, z = 14, lean = 0.16, y = 0, x = 0, micro = false): Pick<FieldSpec, "view" | "size" | "camera"> => ({ view: micro ? "micro" : "open", size, camera: { at: [x - size * 3.1 * lean, y, z + size * 3.1], target: [x, y, z], up: [1, 0, 0], fov: 14.4 } });
/** Seen with the head at the top. */
export const upright = (size: number, z = 14, lean = 0.2, at: [number, number] = [0, 0], micro = false): Pick<FieldSpec, "view" | "size" | "camera"> => ({ view: micro ? "micro" : "open", size, camera: { at: [at[0], at[1] - size * 3.1 * lean, z + size * 3.1], target: [at[0], at[1], z], up: [0, 1, 0], fov: 14.4 } });

/* ---------------- the X-ray screen ---------------- */

/** The C-arm's picture of a column: from behind (`ap`) or from the side (`lat`, front of the body to the right). */
export function screen(c0: Column | Nape, view: "ap" | "lat", o: { size?: number; h?: number; at?: V3; more?: VolSpec[]; mu?: number } = {}): FieldSpec {
  const c = ("ribs" in c0 ? c0 : { ...c0, ribs: {}, box: (ids: string[]) => ({ lo: [-44, Math.min(...ids.map((i) => c0.at[i][1])) - 16, -42] as V3, hi: [44, Math.max(...ids.map((i) => c0.at[i][1])) + 34, 42] as V3 }) }) as unknown as Column, size = o.size ?? 150, t: V3 = o.at ?? (view === "ap" ? [0, 0, 0] : [0, 0, -12]), all = c.ids.map((i) => (c.ribs[i] ? union(c.bones[i], c.ribs[i]) : c.bones[i])), b = c.box(c.ids, 66, 44, 52), h = o.h ?? 1.7;
  const first = c.at[c.ids[0]][1], last = c.at[c.ids[c.ids.length - 1]][1], ys = c.ids.map((i) => c.at[i][1]);
  const solid: Sdf = (x, y, z) => { let d = 1e9; for (let i = 0; i < all.length; i++) if (Math.abs(ys[i] - y) < 62) d = Math.min(d, all[i](x, y, z)); return Math.max(d, Math.abs(x) - 61, b.lo[1] + 3 - y); };
  const flesh = both(ellipsoid([0, 0, -26], [132, 400, 92]), (_x, y) => Math.max(y - first - 26, last - 34 - y)), core1: Sdf = (x, y, z) => solid(x, y, z) + 2.0;
  return {
    view: "xray", size, camera: { at: view === "ap" ? [t[0], t[1], 620] : [620, t[1], t[2]], target: t, up: [0, 1, 0], fov: 2 * Math.atan(size / 1.46 / 2 / 620) * (180 / Math.PI) },
    volumes: [
      { id: "flesh", solid: flesh, lo: [-134, last - 38, -122], hi: [134, first + 30, 70], h: 5.4, moves: 0, xray: true, layers: [{ kind: "muscle" }], mu: view === "ap" ? 0.0075 : 0.0050 },
      { id: "bones", solid: (x, y, z) => Math.max(solid(x, y, z), -core1(x, y, z)), lo: b.lo, hi: b.hi, h, moves: 0, xray: true, layers: [{ kind: "bone" }], mu: o.mu ?? 0.058 },
      { id: "inside", solid: core1, lo: b.lo, hi: b.hi, h: h * 1.25, moves: 0, xray: true, layers: [{ kind: "cancellous" }], mu: (o.mu ?? 0.058) * 0.24 },
      ...(o.more ?? []),
    ],
    lo: [-70, last - 40, -60], hi: [70, first + 30, 60],
  };
}
/** Something that has to be seen lying where it is on more than one screen. */
export const same = (p: PropSpec, id = p.id): PropSpec => ({ ...p, id });
export { ball, bar, block, join, lathe, plate, put, ringOf, rod, sheet, sphere, grow, cut, fbm3 };
