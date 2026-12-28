/** The instruments as they look at work. Tip at the origin, body along +z towards the hand, in hundredths of the field's width. */
import type { Shape } from "./gl.ts";
import { bar, ball, block, build, join, lathe, plate, put, ringOf, rod } from "./shape.ts";
import type { V3 } from "../core/vec.ts";

export type Mat = "steel" | "satin" | "dark" | "blue" | "yellow" | "white" | "gold" | "clear" | "hot" | "black" | "green" | "red" | "titanium" | "poly" | "cobalt" | "thread" | "glass" | "glove" | "bone" | "cornea";
export const MATS: Record<Mat, { c: V3; metal: number; rough: number; coat: number; brush?: number; alpha?: number }> = {
  steel: { c: [0.60, 0.61, 0.63], metal: 1, rough: 0.2, coat: 0.2, brush: 0.4 },
  satin: { c: [0.50, 0.51, 0.53], metal: 1, rough: 0.4, coat: 0, brush: 1 },
  titanium: { c: [0.17, 0.172, 0.18], metal: 1, rough: 0.46, coat: 0.05, brush: 0.5 },
  cobalt: { c: [0.66, 0.67, 0.70], metal: 1, rough: 0.1, coat: 0.3 },
  gold: { c: [0.78, 0.55, 0.22], metal: 1, rough: 0.28, coat: 0.2 },
  dark: { c: [0.018, 0.02, 0.024], metal: 0, rough: 0.4, coat: 0.6 },
  black: { c: [0.01, 0.01, 0.012], metal: 0, rough: 0.6, coat: 0.2 },
  blue: { c: [0.03, 0.12, 0.42], metal: 0, rough: 0.38, coat: 0.6 },
  green: { c: [0.03, 0.26, 0.16], metal: 0, rough: 0.42, coat: 0.5 },
  red: { c: [0.42, 0.02, 0.02], metal: 0, rough: 0.4, coat: 0.5 },
  yellow: { c: [0.75, 0.50, 0.05], metal: 0, rough: 0.4, coat: 0.6 },
  white: { c: [0.72, 0.72, 0.69], metal: 0, rough: 0.36, coat: 0.6 },
  poly: { c: [0.80, 0.80, 0.77], metal: 0, rough: 0.3, coat: 0.7 },
  clear: { c: [0.55, 0.62, 0.66], metal: 0, rough: 0.12, coat: 1, alpha: 0.32 },
  glass: { c: [0.62, 0.68, 0.72], metal: 0, rough: 0.08, coat: 1, alpha: 0.22 },
  cornea: { c: [0.10, 0.12, 0.14], metal: 0, rough: 0.05, coat: 1, alpha: 0.07 },
  hot: { c: [0.34, 0.32, 0.30], metal: 1, rough: 0.4, coat: 0 },
  thread: { c: [0.05, 0.09, 0.42], metal: 0, rough: 0.5, coat: 0.6 },
  glove: { c: [0.66, 0.60, 0.48], metal: 0, rough: 0.4, coat: 0.5 },
  bone: { c: [0.72, 0.60, 0.46], metal: 0, rough: 0.5, coat: 0.4 },
};
export interface Part {
  s: Shape;
  m: Mat;
  /** Swings about x at z = hinge: +1 / −1. */
  jaw?: 1 | -1;
  hinge?: number;
  /** Turns about z while it works (rad/s), or shakes from side to side (U). */
  spin?: number;
  shake?: number;
}
export interface Model {
  parts: Part[];
  swing?: number;
}
const p = (s: Shape, m: Mat, o: Partial<Part> = {}): Part => ({ s, m, ...o });

/** A slender jaw from its hinge at z = h to its tip at 0. */
const jaw = (h: number, w: number, t: number, o: { curve?: number; blunt?: number; teeth?: number } = {}): Shape => {
  const N = 22, S = 10, pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, z = h * (1 - u), end = u > 0.94 ? Math.sqrt(Math.max(0.03, 1 - ((u - 0.94) / 0.062) ** 2)) : 1, ww = w * (1 - (1 - (o.blunt ?? 0.45)) * u) * end, tt = t * (1 - 0.5 * u) * end, bx = (o.curve ?? 0) * u * u, bite = o.teeth && u > 0.35 && u < 0.95 ? (i % 2 ? o.teeth : 0) : 0;
    for (let j = 0; j <= S; j++) {
      const a = (j / S) * Math.PI;
      pos.push(Math.cos(a) * ww * 0.5 + bx, j === 0 || j === S ? bite : Math.sin(a) * tt, z);
    }
  }
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < S; j++) {
      const a = i * (S + 1) + j, b = a + S + 1;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
    const a = i * (S + 1), b = a + S + 1;
    idx.push(a, b, a + S, b, b + S, a + S);
  }
  return build(pos, idx, 0.7);
};
const both = (h: number, make: () => Shape, m: Mat = "steel"): Part[] => [p(make(), m, { jaw: 1, hinge: h }), p(put(make(), [0, 0, 0], [0, 0, Math.PI]), m, { jaw: -1, hinge: h })];
/** Two arms sprung together at the far end: tissue forceps. */
const tweezers = (tip: number, bayonet = 0): Part[] => {
  const arm = (s: number): Shape => bar([[0, 0, 0], [0, s * 0.5, 10], [bayonet * 0.4, s * 2.2, 26], [bayonet, s * 3.2, 48], [bayonet, s * 1.6, 78], [bayonet, s * 0.2, 96]], (u) => tip + (1.5 - tip) * Math.min(1, u * 2.4), { seg: 10, flat: 1.6, up: [1, 0, 0] });
  const ridges = (s: number): Shape => join(...Array.from({ length: 9 }, (_, i) => put(block(4.4, 0.35, 0.7), [bayonet, s * (3.5 + 0.55 * Math.sin(i * 0.3)), 42 + i * 2])));
  return [p(join(arm(1), ridges(1)), "satin", { jaw: 1, hinge: 96 }), p(join(arm(-1), ridges(-1)), "satin", { jaw: -1, hinge: 96 })];
};
/** Ringed handles behind a box joint: scissors, clamps, needle holders. */
const ringed = (h: number, jaws: () => Shape, m: Mat = "satin"): Part[] => {
  const arm = (): Shape => join(jaws(), bar([[0, 0.6, h], [0, 0.4, h + 8], [0, -2, h + 30], [0, -5, h + 62], [0, -6, h + 78]], 1.15, { seg: 10, flat: 0.8, up: [1, 0, 0] }), put(ringOf(5, 0.95, 28), [0, -9, h + 84], [0, Math.PI / 2, 0]));
  return [...both(h, arm, m), p(put(rod(1.5, -1.2, 1.2), [0, 0, h], [0, Math.PI / 2, 0]), "steel")];
};
/** A long shaft through a port. */
const shaft = (r: number, from: number, m: Mat = "dark"): Part => p(rod(r, from, 420, 28), m);
const clevis = (h: number, r: number): Part[] => [p(rod(r * 0.94, h + 2, h + 9), "steel"), p(join(put(block(r * 0.44, r * 1.5, 7), [r * 0.6, 0, h]), put(block(r * 0.44, r * 1.5, 7), [-r * 0.6, 0, h])), "steel"), p(put(rod(0.5, -r, r), [0, 0, h], [0, Math.PI / 2, 0]), "steel")];
const grip = (r: number, z0: number, len: number, m: Mat): Part[] => [p(lathe([[r * 0.6, z0], [r, z0 + 3], [r * 1.05, z0 + len * 0.3], [r * 0.9, z0 + len * 0.6], [r * 1.1, z0 + len]], 30, 1), m), p(join(...Array.from({ length: 8 }, (_, i) => put(ringOf(r * 1.03, 0.3, 28), [0, 0, z0 + 6 + i * 2.2]))), m)];

/** `lap`: seen through a scope, at the end of a shaft. */
export function model(id: string, lap: boolean): Model {
  const R = 3.1;
  if (lap)
    switch (id) {
      case "eye": case "scope": return { parts: [] }; // the picture itself is the instrument
      case "scissors": return { parts: [...both(16, () => jaw(16, 3, 1.7, { curve: 2.6, blunt: 0.2 })), ...clevis(16, R), shaft(R, 25)], swing: 0.5 };
      case "dissector": case "micro-dissector": case "peanut": case "elevator": return { parts: [...both(19, () => jaw(19, 3.4, 1.9, { curve: 4.6, blunt: 0.32, teeth: 0.25 })), ...clevis(19, R), shaft(R, 28)], swing: 0.46 };
      case "clip": case "vessel-clamp": return { parts: [...both(14, () => jaw(14, 3.2, 1.4, { curve: 2.6, blunt: 0.9 })), ...clevis(14, R * 1.25), shaft(R * 1.3, 23)], swing: 0.3 };
      case "hook": case "esd-knife": return { parts: [p(bar([[0, 4.4, 0.9], [0, 3.2, 0.2], [0, 1.1, 0], [0, 0, 1.4], [0, 0, 7], [0, 0, 17]], 0.62, { seg: 10 }), "hot"), p(lathe([[0.9, 12], [1.5, 13], [2.8, 18]], 24), "white"), shaft(R, 17)] };
      case "harmonic": return { parts: [p(bar([[2, 0, 0], [1, 0, 8], [0, 0, 20], [0, 0, 26]], (u) => 0.9 + u * 0.5, { seg: 12 }), "steel"), p(jaw(18, 2.6, 1.7, { curve: 2, blunt: 0.6 }), "white", { jaw: 1, hinge: 18 }), p(rod(R * 0.92, 20, 28), "steel"), shaft(R, 28)], swing: 0.55 };
      case "suction": case "irrigator": return { parts: [p(lathe([[1.7, 34], [2.8, 34], [2.8, 0.8], [2.4, 0], [1.9, 0], [1.7, 1], [1.7, 34]], 30), "steel"), p(join(...Array.from({ length: 8 }, (_, i) => put(ball(0.55, 8), [Math.cos(i * 1.57) * 2.65, Math.sin(i * 1.57) * 2.65, i > 3 ? 7 : 3.6]))), "black"), shaft(R, 34)] };
      case "stapler": return { parts: [p(put(block(5.6, 3, 44, 0.8), [0, -2, 21]), "white", { jaw: -1, hinge: 46 }), p(put(block(5.4, 2.6, 44, 1), [0, 2.1, 21]), "satin", { jaw: 1, hinge: 46 }), p(rod(3.8, 44, 56), "satin"), shaft(4.1, 56)], swing: 0.22 };
      case "needle": return { parts: [...both(12, () => jaw(12, 3, 1.9, { blunt: 0.8, teeth: 0.15 })), ...clevis(12, R), shaft(R, 21), p(bar(Array.from({ length: 12 }, (_, i) => [Math.cos(0.3 + i * 0.27) * 6, 0, 6.6 + Math.sin(0.3 + i * 0.27) * -5.4] as V3), 0.34, { seg: 8 }), "steel")], swing: 0.2 };
      case "syringe": case "cannula": return { parts: [p(bar([[0, 0, 0], [0, 0, 24]], 0.5), "steel"), shaft(1.8, 24, "yellow")] };
      case "bipolar": case "rf-wand": case "apc": case "laser": return { parts: [...both(13, () => jaw(13, 2.4, 1.3, { blunt: 0.7 }), "gold"), ...clevis(13, R * 0.9), shaft(R * 0.95, 22, "blue")], swing: 0.3 };
      case "shaver": case "burr": case "curette": case "rongeur": case "debrider": case "cusa": case "phaco": return { parts: [p(lathe([[0, 0], [1.7, 0.5], [2.1, 2.2], [1.7, 4], [1, 5]], 18), "steel", { spin: 30 }), p(rod(2.3, 5, 70), "steel"), shaft(R, 70)] };
      case "snare": case "resectoscope": return { parts: [p(ringOf(5, 0.32, 30), "hot"), p(bar([[0, 5, 0], [0, 6, 6], [0, 2, 20]], 0.4), "hot"), p(rod(1.4, 18, 420), "white")] };
      default: return { parts: [...both(22, () => join(put(jaw(22, 4.4, 1.7, { blunt: 0.75, teeth: 0.3 }), [0, 0, 0]))), ...clevis(22, R), shaft(R, 31)], swing: 0.4 };
    }
  switch (id) {
    case "scalpel": return { parts: [p(put(plate([[0, 0], [2.5, 3.5], [3.1, 8], [2.7, 14], [1.6, 17], [-1.4, 17], [-1.5, 10], [-0.9, 4]], 0.32, 0.12), [0.1, 0.16, 0], [Math.PI / 2, 0, 0]), "steel"), p(put(block(3.2, 1.25, 70, 0.35), [0, 0, 50]), "satin"), p(join(...Array.from({ length: 12 }, (_, i) => put(block(3.3, 1.4, 0.45, 0.1), [0, 0, 24 + i * 1.5]))), "satin")] };
    case "bovie": return { parts: [p(put(plate([[-1.1, 1], [0, 0], [1.1, 1], [1.2, 13], [-1.2, 13]], 0.4, 0.12), [0, 0.2, 0], [Math.PI / 2, 0, 0]), "hot"), p(rod(1.2, 11, 16), "yellow"), p(lathe([[1.4, 15], [2.7, 20], [3.3, 30], [3.1, 60], [3.4, 95], [2.2, 100]], 30, 1), "blue"), p(put(block(2.4, 1, 6, 0.4), [0, 3.3, 34]), "yellow"), p(bar([[0, 0, 99], [0, 3, 120], [10, 6, 160]], 1.1), "blue")] };
    case "hook": case "harmonic": case "esd-knife": case "laser": case "resectoscope": case "snare": case "rf-wand": case "shaver": case "cusa": case "phaco": case "apc": { const m = model(id, true); return { ...m, parts: [...m.parts.filter((x) => x.s !== m.parts[m.parts.length - 1].s), p(rod(2.2, 24, 60), "satin"), ...grip(5, 60, 70, "white")] }; }
    case "bipolar": return { parts: tweezers(0.5, 6).map((x) => ({ ...x, m: "gold" as Mat })), swing: 0.05 };
    case "forceps": return { parts: tweezers(0.45), swing: 0.055 };
    case "grasper": return { parts: tweezers(0.9), swing: 0.055 };
    case "micro-dissector": case "probe": case "stimulator": return { parts: [p(bar([[1.6, 0, 0], [0.4, 0, 1.6], [0, 0, 6], [0, 0, 34]], (u) => 0.45 + u * 0.7), "steel"), p(rod(2, 32, 90, 8), "satin")] };
    case "elevator": return { parts: [p(put(plate([[-2.6, 0.8], [0, 0], [2.6, 0.8], [2.4, 16], [1.2, 24], [-1.2, 24], [-2.4, 16]], 0.7, 0.25, (_, y) => 0.012 * (y - 12) ** 2 * 0.6), [0, 0, 0], [Math.PI / 2, 0, 0]), "steel"), p(rod(1.3, 20, 46), "steel"), ...grip(3.4, 44, 60, "black")] };
    case "dissector": case "peanut": return { parts: [...ringed(24, () => jaw(24, 2.6, 1.6, { curve: 5, blunt: 0.4, teeth: 0.2 })), ...(id === "peanut" ? [p(put(ball(2.2), [5, 0, 0]), "white" as Mat)] : [])], swing: 0.2 };
    case "scissors": return { parts: ringed(22, () => jaw(22, 2.8, 1.2, { curve: 4, blunt: 0.25 })), swing: 0.26 };
    case "needle": return { parts: [...ringed(15, () => jaw(15, 2.6, 1.7, { blunt: 0.8, teeth: 0.15 })), p(bar(Array.from({ length: 14 }, (_, i) => [Math.cos(0.2 + i * 0.22) * 6.6 - 1, 0, 7.2 - Math.sin(0.2 + i * 0.22) * 6] as V3), 0.36, { seg: 8 }), "steel")], swing: 0.12 };
    case "clamp-forceps": case "extraction-forceps": case "vessel-clamp": case "clip": case "tie": return { parts: ringed(20, () => jaw(20, 3.2, 1.9, { curve: 2, blunt: 0.8, teeth: 0.3 })), swing: 0.22 };
    case "stapler": return { parts: [p(put(block(5.6, 3, 46, 0.8), [0, -2, 22]), "white", { jaw: -1, hinge: 48 }), p(put(block(5.4, 2.6, 46, 1), [0, 2.1, 22]), "satin", { jaw: 1, hinge: 48 }), p(rod(3.8, 46, 80), "satin"), ...grip(7, 80, 50, "white")], swing: 0.22 };
    case "skin-stapler": return { parts: [p(put(block(6, 9, 26, 1), [0, 2, 13]), "white"), ...grip(6, 26, 50, "white")] };
    case "retractor": return { parts: [p(join(...[-3, 0, 3].map((x) => bar([[x, -3.4, 5.5], [x, -2.6, 1], [x, 0, 0], [x * 0.9, 0.6, 9], [x * 0.5, 0, 20]], 0.6, { seg: 8 }))), "steel"), p(bar([[0, 0, 18], [0, 0, 84]], 1.5, { flat: 1.4 }), "satin"), p(put(ringOf(5.5, 1.1), [0, 0, 90], [Math.PI / 2, 0, 0]), "satin")] };
    case "suction": return { parts: [p(bar([[0, 0, 0], [0, 0.6, 14], [0, 5, 44], [0, 10, 70]], 1.7, { seg: 16, open: true }), "steel"), p(put(rod(2.6, 0, 26), [0, 10, 70], [-0.18, 0, 0]), "clear"), p(put(ringOf(1.7, 0.35), [0, 0, 0.3]), "steel")] };
    case "irrigator": return { parts: [p(bar([[0, 0, 0], [0, 0, 26]], 1.4, { seg: 14, open: true }), "clear"), p(lathe([[1.5, 24], [6.5, 34], [6.5, 80], [4, 84]], 30, 1), "clear")] };
    case "swab": return { parts: [p(put(lathe([[0, 0], [5, 0.6], [6.6, 3], [5.4, 6.4], [2, 9], [0, 10]], 16, 2), [0, 0, -1]), "white"), ...ringed(30, () => jaw(24, 3, 1.8, { blunt: 1 }))], swing: 0.06 };
    case "syringe": return { parts: [p(rod(0.3, 0, 24, 10), "steel"), p(lathe([[0.9, 23], [1.6, 27], [2, 29]], 18), "blue"), p(lathe([[1.4, 29], [4.6, 31], [4.6, 72], [4.7, 72.4]], 30), "clear"), p(rod(4.2, 48, 52), "black"), p(rod(1.1, 52, 96), "white"), p(rod(5, 96, 97.5), "white"), p(rod(6.4, 72, 73.4), "clear")] };
    case "saw": case "piezo": return { parts: [p(put(plate([[-7, 0], [-5.6, 1.6], [-4.2, 0], [-2.8, 1.6], [-1.4, 0], [0, 1.6], [1.4, 0], [2.8, 1.6], [4.2, 0], [5.6, 1.6], [7, 0], [6.4, 34], [-6.4, 34]], 0.5, 0.05), [0, 0.25, 0], [Math.PI / 2, 0, 0]), "steel", { shake: 0.7 }), p(put(rod(5.4, 30, 46), [0, 0, 0]), "satin"), p(put(rod(6.6, 44, 100), [0, 0, 0]), "satin"), p(put(block(9, 26, 12, 3), [0, -16, 84]), "black")] };
    case "trephine": return { parts: [p(lathe([[4.4, 26], [5, 26], [5, 0], [4.4, 0.4], [4.4, 26]], 36), "steel", { spin: 26 }), p(rod(2, 24, 50), "steel"), p(rod(6, 48, 110), "satin")] };
    case "burr": return { parts: [p(put(ball(2.1), [0, 0, 1.6]), "steel", { spin: 60 }), p(join(...Array.from({ length: 8 }, (_, i) => bar([[0, 0, 0], [Math.cos(i * 0.785) * 2.15, Math.sin(i * 0.785) * 2.15, 1.6], [Math.cos(i * 0.785 + 0.5) * 0.9, Math.sin(i * 0.785 + 0.5) * 0.9, 3.6]], 0.18, { seg: 5 }))), "steel", { spin: 60 }), p(rod(0.9, 3.4, 26), "steel"), p(lathe([[1.6, 24], [2.6, 34], [4.4, 60], [4.6, 110]], 28, 1), "satin")] };
    case "reamer": return { parts: [p(lathe([[0, -1], [5, 0], [9, 3], [11, 8], [11.4, 13], [10.6, 13.4]], 34, 1), "steel", { spin: 12 }), p(join(...Array.from({ length: 26 }, (_, i) => put(ball(0.7, 8), [Math.cos(i * 2.4) * (3 + (i % 4) * 2.4), Math.sin(i * 2.4) * (3 + (i % 4) * 2.4), 0.4 + (i % 4) ** 2 * 0.95]))), "black", { spin: 12 }), p(rod(1.8, 12, 70), "steel"), p(rod(7, 68, 120), "satin")] };
    case "rongeur": return { parts: ringed(20, () => join(jaw(20, 4.6, 3, { blunt: 0.9 }))), swing: 0.24 };
    case "curette": return { parts: [p(put(lathe([[1.9, 0], [2.3, 0.5], [2, 2], [1.1, 3], [0, 3.2]], 22, 1), [0, 0, 1.2], [1.15, 0, 0]), "steel"), p(bar([[0, 2.6, 2.4], [0, 1.6, 7], [0, 0, 16], [0, 0, 46]], (u) => 0.75 + 0.5 * u), "steel"), ...grip(3.3, 44, 56, "black")] };
    case "osteotome": return { parts: [p(put(plate([[-4, 0], [4, 0], [4, 22], [1.6, 34], [-1.6, 34], [-4, 22]], 1, 0.45), [0, 0.5, 0], [Math.PI / 2, 0, 0]), "steel"), p(rod(1.8, 32, 48), "steel"), ...grip(3.4, 46, 40, "satin"), p(rod(4.4, 86, 90), "steel")] };
    case "mallet": return { parts: [p(rod(6.4, 0, 5), "white"), p(lathe([[4, 5], [2.4, 12], [2.4, 60], [4.4, 62], [4.4, 66]], 28), "steel"), p(put(rod(7, -13, 13), [0, 0, 78], [Math.PI / 2, 0, 0]), "steel"), p(put(rod(2, 0, 80), [0, 0, 78], [0, Math.PI / 2, 0]), "satin")] };
    case "drill": return { parts: [p(join(rod(0.95, 0, 34, 10, 0.95), ...Array.from({ length: 11 }, (_, i) => put(ringOf(0.98, 0.16, 14), [0, 0, 1 + i * 2], [0.5, 0, 0]))), "steel", { spin: 40 }), p(lathe([[2, 32], [3.6, 38], [3.8, 48]], 26), "satin"), p(rod(6.4, 46, 100), "satin"), p(put(block(9, 28, 12, 3), [0, -17, 84]), "black")] };
    case "driver": return { parts: [p(rod(1.1, 0, 42, 6), "steel"), ...grip(4.6, 40, 60, "blue")] };
    case "cannula": return { parts: [p(rod(0.75, 0, 58, 14), "steel"), p(rod(2.6, 56, 66), "blue"), p(rod(3.4, 66, 68), "white")] };
    case "trocar": return { parts: [p(lathe([[0, 0], [2, 7], [3.4, 9], [3.4, 60], [8, 64], [9, 84], [7, 90]], 30), "clear"), p(lathe([[0, -1], [1.8, 6], [1.8, 60]], 20), "blue")] };
    case "ultrasound": return { parts: [p(put(block(17, 6, 14, 2.4), [0, 0, 7]), "white"), p(lathe([[6, 13], [4.4, 26], [4, 60], [2, 66]], 28, 1), "white"), p(bar([[0, 0, 64], [0, 6, 100]], 1.4), "black")] };
    case "catheter": case "wire": case "inflator": return { parts: [p(rod(0.6, 0, 80), "blue")] };
    case "packer": return { parts: [p(rod(2.4, 0, 6), "steel"), p(rod(1.1, 5, 46), "steel"), ...grip(3.3, 44, 56, "black")] };
    default: return { parts: [] };
  }
}
