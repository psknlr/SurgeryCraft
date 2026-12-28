/** What is put in and what holds the field open, built in millimetres about its own place (+z outwards). `phase` 0–1: how far in, open or out. */
import { bar, ball, block, join, lathe, plate, put, ringOf, rod, sheet } from "./shape.ts";
import type { Mat, Part } from "./instruments.ts";
import type { Shape } from "./gl.ts";
import { Curve, clamp, type V3 } from "../core/vec.ts";
import { noise3 } from "../core/noise.ts";

export type Args = Record<string, number | string | boolean | V3 | V3[]>;
const p = (s: Shape, m: Mat, o: Partial<Part> = {}): Part => ({ s, m, ...o });
const num = (a: Args, k: string, d: number): number => (typeof a[k] === "number" ? (a[k] as number) : d);
const threads = (r: number, z0: number, z1: number, pitch: number): Shape => {
  const n = Math.max(2, Math.round((z1 - z0) / pitch)), pts: V3[] = Array.from({ length: n * 10 + 1 }, (_, i) => [Math.cos(i * 0.628) * r, Math.sin(i * 0.628) * r, z0 + ((z1 - z0) * i) / (n * 10)]);
  return bar(pts, pitch * 0.24, { seg: 5, rings: n * 10 });
};
/** A closed outline with rounded ends: length along y. */
const strip = (w: number, l: number): [number, number][] => [...Array.from({ length: 9 }, (_, i) => [Math.cos((i / 8) * Math.PI) * w * 0.5, l / 2 - w / 2 + Math.sin((i / 8) * Math.PI) * w * 0.5] as [number, number]), ...Array.from({ length: 9 }, (_, i) => [-Math.cos((i / 8) * Math.PI) * w * 0.5, -l / 2 + w / 2 - Math.sin((i / 8) * Math.PI) * w * 0.5] as [number, number])];
const smoothTo = (a: number, b: number, x: number): number => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const disc = (rx: number, ry: number, n = 36): [number, number][] => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * 2 * Math.PI) * rx, Math.sin((i / n) * 2 * Math.PI) * ry]);

export interface PropModel {
  parts: Part[];
  /** Rebuild when the phase changes by this much (shapes that open, inflate, unroll). */
  live?: number;
  /** Moves along −z by this much from phase 0 to 1 (sinks home). */
  sink?: number;
}
/** Things one group of operations needs that are not in the list below: added by its anatomy file with `addProp`. */
const more = new Map<string, (size: number, a: Args, phase: number) => PropModel>();
export const addProp = (model: string, make: (size: number, a: Args, phase: number) => PropModel): void => void more.set(model, make);
export const resetProps = (): void => more.clear();
/** What the open case's files added, for a host that keeps the tables of each case (../core/registry.ts). */
export type Make = (size: number, a: Args, phase: number) => PropModel;
export const propsMade = (): Map<string, Make> => new Map(more);
export const propsPut = (m: Map<string, Make>): void => void (more.clear(), m.forEach((v, k) => more.set(k, v)));
export function prop(model: string, size: number, a: Args = {}, phase = 1): PropModel {
  const S = size, own = more.get(model);
  if (own) return own(size, a, phase);
  switch (model) {
    /* bone fixation */
    case "screw": { const L = num(a, "length", S * 8), r = S; return { parts: [p(join(rod(r * 0.7, -L, 0, 14), threads(r * 0.78, -L, -r, r * 0.8), lathe([[0, r * 1.1], [r * 1.5, r * 1.1], [r * 1.85, 0.2 * r], [r * 0.8, -r]], 24)), (a.mat as Mat) ?? "titanium"), p(put(rod(r * 0.7, 0, r * 0.3, 6), [0, 0, r * 0.95]), "black")], sink: L }; }
    case "wire": { const L = num(a, "length", S * 40); return { parts: [p(join(rod(S, -L, num(a, "out", L * 0.4), 12)), "steel")], sink: L }; }
    case "pedicle": { const L = num(a, "length", 45), r = S; return { parts: [p(join(rod(r * 0.72, -L, 0, 14, r), threads(r * 0.86, -L, -2, r * 0.95)), "titanium"), p(join(put(block(r * 1.3, r * 5, r * 5, r * 0.4), [-r * 1.7, 0, r * 2.4]), put(block(r * 1.3, r * 5, r * 5, r * 0.4), [r * 1.7, 0, r * 2.4]), put(block(r * 4.6, r * 5, r * 1.3, r * 0.4), [0, 0, r * 0.3])), (a.mat as Mat) ?? "gold")], sink: L }; }
    case "rod": { const pts = (a.along as V3[]) ?? [[0, -S * 10, 0], [0, S * 10, 0]]; return { parts: [p(bar(pts, S, { seg: 18 }), "cobalt")] }; }
    case "plate": {
      const L = num(a, "length", 60), w = S, n = num(a, "holes", 6), t = w * 0.24, bow = num(a, "bow", 0);
      const z = (_x: number, y: number): number => bow * (1 - (2 * y / L) ** 2);
      const holes = Array.from({ length: n }, (_, i) => -L / 2 + (L * (i + 0.5)) / n);
      return { parts: [p(plate(strip(w, L), t, t * 0.3, z), "titanium"), p(join(...holes.map((y) => put(rod(w * 0.27, 0, 0.12, 20), [0, y, t + z(0, y)]))), "black"), ...(a.screws === false ? [] : [p(join(...holes.map((y) => put(lathe([[0, w * 0.12], [w * 0.17, w * 0.12], [w * 0.25, 0]], 20), [0, y, t + z(0, y)]))), "satin" as Mat)])], sink: S };
    }
    case "staple-memory": return { parts: [p(bar([[-S, 0, -S * 1.5], [-S, 0, -0.2], [-S * 0.8, 0, S * 0.16], [S * 0.8, 0, S * 0.16], [S, 0, -0.2], [S, 0, -S * 1.5]], S * 0.13, { seg: 10 }), "titanium")], sink: S * 1.4 };
    case "cage": { const h = num(a, "height", S * 1.4); return { parts: [p(join(...Array.from({ length: 9 }, (_, i) => bar(Array.from({ length: 41 }, (_, k) => { const t = (k / 40) * 2 * Math.PI + i * 0.7; return [Math.cos(t) * S * 0.5, h * (i / 8 - 0.5) + Math.sin(k * 1.57) * h * 0.045, Math.sin(t) * S * 0.5] as V3; }), S * 0.04, { seg: 6, rings: 40, open: true })), put(ringOf(S * 0.5, S * 0.06), [0, h / 2, 0], [Math.PI / 2, 0, 0]), put(ringOf(S * 0.5, S * 0.06), [0, -h / 2, 0], [Math.PI / 2, 0, 0])), "titanium"), p(put(rod(S * 0.44, -h * 0.47, h * 0.47, 20), [0, 0, 0], [Math.PI / 2, 0, 0]), "bone")], sink: S }; }
    case "exfix": { const L = num(a, "length", 160), h = num(a, "stand", 40), pins = (a.pins as V3[]) ?? [[0, -L * 0.4, 0], [0, -L * 0.25, 0], [0, L * 0.25, 0], [0, L * 0.4, 0]]; return { parts: [p(join(...pins.map((q) => put(rod(S * 0.36, -S * 5, h + S * 1.4, 12), q))), "steel"), p(put(rod(S, -L / 2, L / 2, 22), [0, 0, h], [Math.PI / 2, 0, 0]), "black"), p(join(...pins.map((q) => put(block(S * 3, S * 2.4, S * 2.6, S * 0.3), [q[0], q[1], h]))), "satin")] }; }
    /* joints */
    case "femoral-knee": {
      // a condylar shell in section: front flange, distal and posterior condyles, a slot between them
      const w = S, r = w * 0.37, t = w * 0.115, ap = num(a, "ap", 1.2), seg = 40, a0 = -0.75, a1 = 3.75, parts: Shape[] = [];
      const pt = (th: number, x: number, rr: number): V3 => [x, Math.cos(th) * rr * ap - (th < 0 ? 0 : 0), Math.sin(th) * rr * (th < 0 ? 1.7 : 1)];
      const out = (q: number, th: number): number => r * (1 - 0.13 * (2 * q - 1) ** 2 * (q < 0.5 ? 1 - 0.75 * trochlear(th) : 1) - 0.03 * smoothTo(0.9, -0.3, th) * 2);
      const trochlear = (th: number): number => clamp((1.18 - th) / 0.16, 0, 1); // the two runners join in front
      const inner = (th: number): number => w * 0.13 * (1 - trochlear(th)), wide = (th: number): number => w * (0.5 - 0.06 * clamp((0.2 - th) / 0.9, 0, 1) - 0.03 * clamp((th - 2.2) / 1.4, 0, 1));
      for (const k of [-1, 1]) {
        parts.push(sheet((u, v) => { const th = a0 + u * (a1 - a0), x = inner(th) + v * (wide(th) - inner(th)), dip = trochlear(th) * 0.07 * (1 - v) ** 2; return pt(th, k * x, out(v, th) * (1 - dip)); }, seg, 14));
        parts.push(sheet((u, v) => { const th = a0 + u * (a1 - a0), x = inner(th) + v * (wide(th) - inner(th)); return pt(th, k * x, r - t); }, seg, 4));
        parts.push(sheet((u, v) => { const th = a0 + u * (a1 - a0), o = out(1, th); return pt(th, k * wide(th), o + (r - t - o) * v); }, seg, 2));
        parts.push(sheet((u, v) => { const th = a0 + u * (a1 - a0), o = out(0, th) * (1 - trochlear(th) * 0.07); return pt(th, k * inner(th), o + (r - t - o) * v); }, seg, 2));
        for (const th of [a0, a1]) parts.push(sheet((u, v) => { const x = inner(th) + u * (wide(th) - inner(th)), o = out(u, th); return pt(th, k * x, o + (r - t - o) * v); }, 10, 2));
      }
      if (a.box) parts.push(put(block(w * 0.24, w * 0.34, w * 0.3, w * 0.01), [0, -w * 0.12, w * 0.1]));
      return { parts: [p(join(...parts), (a.mat as Mat) ?? "cobalt")], sink: S * 0.5 };
    }
    case "tibial-tray": { const o = disc(S * 0.5, S * 0.34).map(([x, y]) => [x * (1 - 0.0 * y), y - (Math.abs(x) < S * 0.16 && y < 0 ? S * 0.09 : 0)] as [number, number]); return { parts: [p(plate(o, S * 0.06, S * 0.012), "titanium"), p(join(put(rod(S * 0.09, -S * 0.5, 0, 18), [0, 0, 0]), put(block(S * 0.5, S * 0.04, S * 0.3, 0.3), [0, 0, -S * 0.15])), "titanium"), p(join(put(ringOf(S * 0.44, S * 0.016, 40), [0, 0, S * 0.07], [0, 0, 0], [1, 0.66, 1])), "cobalt")], sink: S * 0.4 }; }
    case "tibial-insert": { const o = disc(S * 0.48, S * 0.33).map(([x, y]) => [x, y - (Math.abs(x) < S * 0.16 && y < 0 ? S * 0.09 : 0)] as [number, number]); return { parts: [p(plate(o, S * 0.13, S * 0.02), "poly"), p(join(...[-1, 1].map((s) => put(lathe([[0, 0], [S * 0.12, S * 0.008], [S * 0.19, S * 0.03]], 30, 2), [s * S * 0.24, 0, S * 0.105], [0, 0, 0], [1, 1.3, 1]))), "poly"), ...(a.post === false ? [] : [p(put(block(S * 0.16, S * 0.14, S * 0.2, S * 0.03), [0, S * 0.02, S * 0.2]), "poly" as Mat)])], sink: S * 0.3 }; }
    case "patella-button": return { parts: [p(lathe([[0, S * 0.24], [S * 0.22, S * 0.2], [S * 0.44, S * 0.06], [S * 0.5, 0], [0, 0]], 36, 1), "poly")], sink: S * 0.2 };
    case "trochlea": return { parts: [p(sheet((u, v) => { const x = (v - 0.5) * S * (0.8 + 0.2 * u), th = u * 1.9; return [x, Math.cos(th) * S * 0.62 - S * 0.1, Math.sin(th) * S * 0.5 + 0.55 * Math.abs(x) * 0.4] as V3; }, 24, 18), "cobalt")], sink: S * 0.3 };
    case "cup": return { parts: [p(lathe(Array.from({ length: 15 }, (_, i) => [Math.sin((i / 14) * Math.PI * 0.5) * S * 0.5, -Math.cos((i / 14) * Math.PI * 0.5) * S * 0.5] as const), 44, 1), "titanium"), p(lathe([[S * 0.5, 0], [S * 0.44, 0.02 * S], [S * 0.44, 0], ...Array.from({ length: 12 }, (_, i) => [Math.cos((i / 11) * Math.PI * 0.5) * S * 0.44, -Math.sin((i / 11) * Math.PI * 0.5) * S * 0.44] as const)], 44, 1), "titanium"), p(join(...[0, 1, 2].map((i) => put(rod(S * 0.045, -0.1, 0.15, 14), [Math.cos(i * 2.1) * S * 0.22, Math.sin(i * 2.1) * S * 0.22, -S * 0.37]))), "black")], sink: S * 0.4 };
    case "liner": return { parts: [p(lathe([[S * 0.44, 0.03 * S], [S * 0.36, 0.06 * S], [S * 0.33, 0.02 * S], ...Array.from({ length: 12 }, (_, i) => [Math.cos((i / 11) * Math.PI * 0.5) * S * 0.33, -Math.sin((i / 11) * Math.PI * 0.5) * S * 0.33] as const)], 44, 1), "poly")], sink: S * 0.3 };
    case "stem": { const L = num(a, "length", S * 3.4); return { parts: [p(join(bar([[0, 0, -L], [0, 0, -L * 0.45], [0, S * 0.02, -L * 0.12], [0, S * 0.2, 0]], (u) => S * (0.13 + 0.17 * u ** 1.6), { seg: 20, flat: 0.7, up: [1, 0, 0] })), "titanium"), p(bar([[0, S * 0.1, -S * 0.1], [0, S * 0.62, S * 0.42]], (u) => S * (0.2 - 0.05 * u)), "cobalt")], sink: L }; }
    case "femoral-head": return { parts: [p(ball(S * 0.5, 40), (a.mat as Mat) ?? "poly"), p(rod(S * 0.17, -S * 0.52, -S * 0.3), "black")], sink: S * 0.5 };
    case "head-resurface": return { parts: [p(lathe([[0, S * 0.3], [S * 0.26, S * 0.25], [S * 0.44, S * 0.1], [S * 0.5, -S * 0.08], [S * 0.44, -S * 0.12], [0, -S * 0.12]], 44, 1), "cobalt")], sink: S * 0.4 };
    /* sheets and grafts */
    case "mesh": case "patch": case "graft-sheet": case "membrane": {
      const w = S, h = num(a, "height", S), n = 30, bow = num(a, "bow", 0.1), k = clamp(phase, 0.02, 1), round = a.round !== false, tone: Mat = model === "mesh" ? "white" : model === "membrane" ? "poly" : ((a.mat as Mat) ?? "bone");
      // it unrolls from the middle
      const f = (u: number, v: number): V3 => { let x = u * 2 - 1, y = v * 2 - 1; if (round) { const q = x, z = y; x = q * Math.sqrt(1 - (z * z) / 2); y = z * Math.sqrt(1 - (q * q) / 2); } const roll = x * w * 0.5, flat = k * w * 0.5, r = w * 0.045; const ax = Math.abs(roll); let X = roll, Z = 0; if (ax > flat) { const t = (ax - flat) / r; X = Math.sign(roll) * (flat + Math.sin(t) * r * (1 - 0.02 * t)); Z = (1 - Math.cos(t)) * r; } return [X, y * h * 0.5, Z + bow * w * (0.16 - 0.32 * (x * x + y * y) * 0.5) + w * 0.006 * noise3(x * 3, y * 3, S)]; };
      const parts = [p(sheet(f, n, n), tone)];
      if (model === "mesh") { const lines: Shape[] = []; for (let i = 1; i < 14; i++) for (const d of [0, 1]) lines.push(bar(Array.from({ length: 14 }, (_, j) => { const q = f(d ? j / 13 : i / 14, d ? i / 14 : j / 13); return [q[0], q[1], q[2] + w * 0.004] as V3; }), w * 0.0032, { seg: 4, rings: 26 })); parts.push(p(join(...lines), "blue")); }
      return { parts, live: k < 0.999 ? 0.06 : undefined };
    }
    /* tubes, leads, wires: they grow along their path */
    case "catheter": case "lead": case "drain": case "suture-run": case "guidewire": {
      const c = new Curve(a.along as V3[], 12), k = clamp(phase, 0.02, 1), pts = Array.from({ length: 40 }, (_, i) => c.at((k * i) / 39)), m: Mat = (a.mat as Mat) ?? (model === "lead" ? "blue" : model === "guidewire" ? "steel" : model === "suture-run" ? "thread" : "clear");
      const parts = [p(bar(pts, S, { seg: 12, rings: 80 }), m === "clear" ? "white" : m)];
      if (model === "lead") { const n = num(a, "poles", 4), L = c.length; parts.push(p(join(...Array.from({ length: n }, (_, i) => { const u = Math.max(0.01, k - (i * S * 4.4) / L - 0.004), v = Math.max(0.005, u - (S * 2.4) / L); return bar([c.at(v), c.at((u + v) / 2), c.at(u)], S * 1.12, { seg: 14 }); })), "steel")); }
      if (model === "drain") parts.push(p(join(...Array.from({ length: 9 }, (_, i) => put(ball(S * 0.34, 8), c.at(k * (0.5 + i * 0.05)).map((x, j) => x + (j === 2 ? S * 0.86 : 0)) as V3))), "black"));
      return { parts, live: 0.012 };
    }
    case "balloon": { const L = num(a, "length", S * 5), k = clamp(phase, 0, 1.15), r = S * (0.16 + 0.84 * k); return { parts: [p(rod(S * 0.14, -L * 0.9, L * 0.9, 12), "blue"), p(lathe(Array.from({ length: 21 }, (_, i) => { const z = (i / 20) * 2 - 1; return [r * Math.min(1, (1 - Math.abs(z)) * 4.5) ** 0.6 + S * 0.12, z * L * 0.5] as const; }), 28, 1), "clear"), p(join(put(rod(S * 0.2, -0.4 * S, 0.4 * S), [0, 0, -L * 0.36]), put(rod(S * 0.2, -0.4 * S, 0.4 * S), [0, 0, L * 0.36])), "steel")], live: 0.03 }; }
    case "stent": {
      const L = num(a, "length", S * 5), k = clamp(phase, 0, 1), r = S * (0.22 + 0.78 * k), rings = num(a, "rings", Math.max(4, Math.round(L / S / 0.8))), n = 8, o: Shape[] = [];
      for (let i = 0; i < rings; i++) { const z0 = -L / 2 + (L * (i + 0.5)) / rings, h = (L / rings) * 0.52; o.push(bar(Array.from({ length: n * 2 + 1 }, (_, j) => { const t = (j / (n * 2)) * 2 * Math.PI; return [Math.cos(t) * r, Math.sin(t) * r, z0 + (j % 2 ? h : -h)] as V3; }), S * 0.05, { seg: 5, rings: n * 6, open: true })); }
      return { parts: [p(join(...o), (a.mat as Mat) ?? "titanium"), ...(k < 0.98 ? [p(rod(r * 0.8, -L * 0.62, L * 0.62, 14), "blue" as Mat)] : [])], live: 0.04 };
    }
    case "tavr": { const base = prop("stent", S, { length: num(a, "length", S * 1.7), rings: 3 }, phase), k = clamp(phase, 0, 1), r = S * (0.22 + 0.74 * k), leaf = [0, 1, 2].map((i) => put(sheet((u, v) => { const t = (u - 0.5) * 2.05, q = v; const rr = r * (1 - 0.92 * q * Math.cos(t * 0.75)); return [Math.cos(t) * rr, Math.sin(t) * rr, -S * 0.2 + q * S * 0.42 * (1 - 0.5 * Math.cos(t * 1.4))] as V3; }, 14, 10), [0, 0, 0], [0, 0, i * 2.094])); return { parts: [...base.parts, p(join(...leaf), "bone")], live: 0.04 }; }
    case "valve-ring": return { parts: [p(put(ringOf(S * 0.5, S * 0.07, 48), [0, 0, 0]), "white"), p(join(...Array.from({ length: 26 }, (_, i) => put(ringOf(S * 0.074, S * 0.008, 10), [Math.cos(i * 0.2417) * S * 0.5, Math.sin(i * 0.2417) * S * 0.5, 0], [Math.PI / 2, 0, i * 0.2417]))), "thread")], sink: S * 0.4 };
    case "valve-mech": return { parts: [...prop("valve-ring", S).parts, p(put(ringOf(S * 0.42, S * 0.045, 48), [0, 0, S * 0.03]), "black"), p(join(...[-1, 1].map((s) => put(plate(disc(S * 0.39, S * 0.39, 40).map(([x, y]) => [x, s * Math.max(0.02 * S, s * y)] as [number, number]).filter((_, i, l) => i === 0 || l[i][0] !== l[i - 1][0] || l[i][1] !== l[i - 1][1]), S * 0.02), [0, 0, S * 0.03], [s * 0.5, 0, 0]))), "black")], sink: S * 0.4 };
    case "valve-bio": return { parts: [...prop("valve-ring", S).parts, p(join(...[0, 1, 2].map((i) => put(sheet((u, v) => { const t = (u - 0.5) * 2.05, rr = S * 0.42 * (1 - 0.93 * v * Math.cos(t * 0.75)); return [Math.cos(t) * rr, Math.sin(t) * rr, S * 0.02 + v * S * 0.26 * (1 - 0.4 * Math.cos(t * 1.4))] as V3; }, 14, 10), [0, 0, 0], [0, 0, i * 2.094]))), "bone"), p(join(...[0, 1, 2].map((i) => put(rod(S * 0.03, 0, S * 0.3), [Math.cos(i * 2.094 + 1.047) * S * 0.42, Math.sin(i * 2.094 + 1.047) * S * 0.42, 0]))), "white")], sink: S * 0.4 };
    case "occluder": { const k = clamp(phase, 0, 1), d = (r: number, z: number): Shape => lathe([[0, z - S * 0.05], [r, z - S * 0.02], [r * 1.02, z], [r, z + S * 0.02], [0, z + S * 0.05]], 40, 1); return { parts: [p(join(d(S * (0.12 + 0.42 * clamp(k * 2, 0, 1)), -S * 0.2), rod(S * 0.18, -S * 0.2, S * 0.2), d(S * (0.12 + 0.36 * clamp(k * 2 - 1, 0, 1)), S * 0.2)), "titanium"), ...(k < 0.99 ? [p(rod(S * 0.05, S * 0.2, S * 3), "steel" as Mat)] : [])], live: 0.05 }; }
    case "filter": { const k = clamp(phase, 0, 1), r = S * (0.15 + 0.85 * k); return { parts: [p(join(ringOf(r, S * 0.05), ...Array.from({ length: 10 }, (_, i) => bar([[Math.cos(i * 0.628) * r, Math.sin(i * 0.628) * r, 0], [Math.cos(i * 0.628) * r * 0.7, Math.sin(i * 0.628) * r * 0.7, -S * 1.3], [0, 0, -S * 2.4]], S * 0.03, { seg: 4 }))), "gold"), p(rod(S * 0.07, -S * 4, S * 6), "steel")], live: 0.05 }; }
    case "coil": { const k = clamp(phase, 0.05, 1), n = Math.round(90 * k); return { parts: [p(bar(Array.from({ length: n + 2 }, (_, i) => { const t = i * 0.6, q = i / 90; return [Math.cos(t) * S * (0.5 + 0.4 * Math.sin(i * 0.37)), Math.sin(t) * S * (0.5 + 0.4 * Math.cos(i * 0.29)), (q - 0.5) * S * 1.3 + S * 0.3 * Math.sin(i * 0.9)] as V3; }), S * 0.06, { seg: 6, rings: n * 4 }), "titanium")], live: 0.04 }; }
    /* devices under the skin */
    case "pacemaker": return { parts: [p(plate(disc(S * 0.5, S * 0.46, 40).map(([x, y]) => [x, Math.min(y, S * 0.3)] as [number, number]), S * 0.15, S * 0.05), "titanium"), p(put(block(S * 0.74, S * 0.2, S * 0.14, S * 0.04), [0, S * 0.36, S * 0.075]), "clear"), p(join(put(rod(S * 0.05, 0, S * 0.24), [-S * 0.12, S * 0.36, S * 0.075], [0, Math.PI / 2, 0]), put(rod(S * 0.05, 0, S * 0.24), [-S * 0.12, S * 0.41, S * 0.075], [0, Math.PI / 2, 0])), "steel")], sink: S * 0.3 };
    case "leadless": return { parts: [p(lathe([[0, -S * 2], [S * 0.36, -S * 1.95], [S * 0.5, -S * 1.7], [S * 0.5, S * 1.6], [S * 0.36, S * 2], [0, S * 2.05]], 26, 1), "titanium"), p(join(...[0, 1, 2, 3].map((i) => bar([[Math.cos(i * 1.57) * S * 0.45, Math.sin(i * 1.57) * S * 0.45, -S * 1.8], [Math.cos(i * 1.57) * S * (0.6 + 0.7 * phase), Math.sin(i * 1.57) * S * (0.6 + 0.7 * phase), -S * 2.5], [Math.cos(i * 1.57) * S * (0.5 + 0.9 * phase), Math.sin(i * 1.57) * S * (0.5 + 0.9 * phase), -S * 1.7]], S * 0.07))), "gold")], live: 0.08 };
    case "pump": return { parts: [p(lathe([[0, 0], [S * 0.46, 0], [S * 0.5, S * 0.05], [S * 0.5, S * 0.22], [S * 0.44, S * 0.28], [0, S * 0.29]], 48, 0.8), "titanium"), p(put(rod(S * 0.08, 0, S * 0.02), [0, 0, S * 0.285]), "white"), p(put(rod(S * 0.035, 0, S * 0.2), [S * 0.45, 0, S * 0.12], [0, Math.PI / 2, 0]), "steel")], sink: S * 0.3 };
    case "port": return { parts: [p(lathe([[0, 0], [S * 0.5, 0], [S * 0.46, S * 0.2], [S * 0.3, S * 0.36], [S * 0.22, S * 0.36]], 40), "white"), p(rod(S * 0.22, S * 0.3, S * 0.38), "poly"), p(put(rod(S * 0.05, 0, S * 0.7), [0, 0, S * 0.12], [0, Math.PI / 2, 0]), "steel")], sink: S * 0.3 };
    case "lvad": return { parts: [p(lathe([[0, 0], [S * 0.5, 0], [S * 0.54, S * 0.06], [S * 0.54, S * 0.3], [S * 0.46, S * 0.38], [0, S * 0.4]], 48, 0.8), "titanium"), p(rod(S * 0.2, -S * 0.55, 0), "cobalt"), p(put(rod(S * 0.16, 0, S * 0.7), [S * 0.36, 0, S * 0.18], [0, Math.PI / 2, 0]), "titanium"), p(bar([[S * 1.05, 0, S * 0.18], [S * 1.4, S * 0.3, S * 0.3], [S * 1.5, S * 1, S * 0.4], [S * 1.1, S * 1.9, S * 0.3]], S * 0.18, { seg: 18 }), "white"), p(bar([[-S * 0.5, 0, S * 0.2], [-S * 1, -S * 0.3, S * 0.3], [-S * 1.6, -S * 1.2, S * 0.3]], S * 0.06), "white")], sink: S * 0.6 };
    case "implant-breast": return { parts: [p(lathe([[0, 0], [S * 0.5, S * 0.02], [S * 0.52, S * 0.1], [S * 0.4, S * 0.3], [S * 0.2, S * 0.4], [0, S * 0.42]], 48, 1), "clear")] };
    case "iol": { const k = clamp(phase, 0, 1); return { parts: [p(put(lathe([[0, -0.04 * S], [S * 0.3, -0.03 * S], [S * 0.5, 0], [S * 0.3, 0.03 * S], [0, 0.04 * S]], 40, 1), [0, 0, 0], [0, 0, 0], [0.35 + 0.65 * k, 1, 1]), "cornea"), p(join(...[0, 1].map((i) => put(bar([[S * 0.45, 0, 0], [S * 0.72, S * 0.22, 0], [S * 0.6, S * 0.62, 0], [S * 0.3, S * 0.72, 0]], S * 0.018), [0, 0, 0], [0, 0, i * Math.PI]))), "blue")], live: 0.05 }; }
    case "cochlear": return { parts: [p(lathe([[0, 0], [S * 0.5, 0], [S * 0.48, S * 0.14], [0, S * 0.16]], 40), "titanium"), p(bar([[S * 0.4, 0, S * 0.08], [S * 0.9, S * 0.2, S * 0.1]], S * 0.05), "white")], sink: S * 0.2 };
    case "distractor": return { parts: [p(join(put(block(S * 0.9, S * 0.1, S * 0.06), [0, S * 0.25, 0]), put(block(S * 0.9, S * 0.1, S * 0.06), [0, -S * 0.25, 0]), put(rod(S * 0.05, -S * 0.5, S * 0.7), [0, 0, S * 0.08], [Math.PI / 2, 0, 0]), ...[-0.35, -0.15, 0.15, 0.35].flatMap((x) => [0.25, -0.25].map((y) => put(rod(S * 0.035, 0, S * 0.06), [x * S, y * S, S * 0.03])))), "titanium")], sink: S * 0.2 };
    case "anchor": return { parts: [p(join(rod(S * 0.4, -S * 4, 0, 12), threads(S * 0.46, -S * 4, -S * 0.3, S * 0.6)), "poly"), p(join(bar([[0, 0, 0], [S, S, S * 6], [S * 6, S * 3, S * 9]], S * 0.12), bar([[0, 0, 0], [-S, S, S * 6], [-S * 5, S * 5, S * 9]], S * 0.12)), "thread")], sink: S * 4 };
    /* the theatre's own */
    case "snare-loop": { const k = clamp(1.15 - 0.55 * phase, 0.2, 1.15), pts = Array.from({ length: 25 }, (_, i): V3 => { const t = (i / 24) * 2 * Math.PI; return [Math.sin(t) * S * 0.62 * k * (1 - 0.22 * Math.cos(t)), Math.cos(t) * S * 0.8 * k, 0]; }); return { parts: [p(bar(pts, S * 0.035, { seg: 8, rings: 60 }), "gold"), p(bar([[0, S * 0.8 * k, 0], [0, S * 1.3, S * 0.5], [0, S * 1.6, S * 3]], S * 0.12, { seg: 10 }), "blue")], live: 0.08 }; }
    case "trocar": { const L = num(a, "length", S * 7); return { parts: [p(join(lathe([[S * 0.5, -L], [S * 0.5, L * 0.5], [S * 0.44, L * 0.5], [S * 0.44, -L], [S * 0.5, -L]], 30, 1), ...Array.from({ length: 9 }, (_, i) => put(ringOf(S * 0.5, S * 0.03, 26), [0, 0, -L * 0.6 + i * S * 0.32]))), (a.mat as Mat) ?? "poly"), p(rod(S * 0.43, -L * 0.98, -L * 0.96), "black")], sink: L * 0.8 }; }
    case "hohmann": return { parts: [p(join(bar([[0, 0, -S * 0.5], [0, 0, -S * 0.12], [0, S * 0.05, S * 0.16], [0, S * 0.3, S * 0.5], [0, S * 0.9, S * 0.9], [0, S * 2, S * 1.5]], (u) => S * (u < 0.12 ? 0.05 + u * 0.7 : 0.13), { seg: 18, flat: 0.16, up: [0, 0, 1] })), "satin")] };
    case "guide": return { parts: [p(put(block(S, S * 0.42, S * 0.3, S * 0.05), [0, 0, S * 0.18]), (a.mat as Mat) ?? "steel"), p(put(block(S * 0.86, S * 0.05, S * 0.32), [0, 0, S * 0.18]), "black"), p(join(...[-0.36, 0.36].map((x) => put(rod(S * 0.03, -S * 0.3, S * 0.6), [x * S, S * 0.12, 0]))), "steel")] };
    case "tray-guide": return { parts: [p(plate(disc(S * 0.5, S * 0.3), S * 0.12), "blue"), p(rod(S * 0.12, S * 0.05, S * 0.22), "steel")] };
    case "bag": { const k = clamp(phase, 0.05, 1); return { parts: [p(put(ringOf(S * 0.5 * k, S * 0.02, 40), [0, 0, 0]), "steel"), p(lathe([[S * 0.5 * k, 0], [S * 0.52 * k, -S * 0.3], [S * 0.4 * k, -S * 0.7], [0, -S * 0.9]], 36, 1), "glass")], live: 0.1 }; }
    case "gauze": { const k = clamp(phase, 0.05, 1); return { parts: [p(join(...Array.from({ length: Math.round(12 * k) }, (_, i) => put(lathe([[0, 0], [S * 0.22, S * 0.03], [S * 0.26, S * 0.12], [S * 0.16, S * 0.2], [0, S * 0.22]], 12, 2), [noise3(i * 1.7, 0, 0) * S * 0.5, noise3(0, i * 1.7, 0) * S * 0.5, i * S * 0.035], [noise3(i, 1, 1), noise3(1, i, 1), i]))), "white")], live: 0.08 }; }
    case "foam": return { parts: [p(plate(disc(S * 0.5, num(a, "height", S * 0.7) * 0.5), S * 0.12), "black"), p(put(rod(S * 0.09, 0, S * 0.03), [0, 0, S * 0.12]), "clear"), p(bar([[0, 0, S * 0.13], [S * 0.1, 0, S * 0.24], [S * 0.6, -S * 0.2, S * 0.3]], S * 0.035), "clear")] };
    case "cannula-cpb": return { parts: [p(bar((a.along as V3[]) ?? [[0, 0, -S * 2], [0, 0, S * 2], [S * 3, 0, S * 5]], S, { seg: 18 }), "clear"), p(put(ringOf(S * 1.1, S * 0.16), [0, 0, 0]), (a.mat as Mat) ?? "red")] };
    case "clamp-cross": return { parts: [p(join(bar([[-S, 0, 0], [S, 0, 0], [S * 1.6, S * 0.3, S * 0.6], [S * 3, S, S * 4]], S * 0.12), bar([[-S, S * 0.24, 0], [S, S * 0.24, 0], [S * 1.6, S * 0.3, S * 0.6], [S * 3.3, S * 0.6, S * 4]], S * 0.12)), "satin")] };
    case "retractor-ring": { const w = num(a, "w", S), h = num(a, "h", S); return { parts: [p(put(ringOf(1, 0.035, 60), [0, 0, 0], [0, 0, 0], [w, h, S]), "satin"), p(join(...[0.3, 1.2, 2.0, 2.9, 3.8, 4.6, 5.5].map((t) => bar([[Math.cos(t) * w * 1.03, Math.sin(t) * h * 1.03, S * 0.05], [Math.cos(t) * w * 0.9, Math.sin(t) * h * 0.9, S * 0.06], [Math.cos(t) * w * 0.84, Math.sin(t) * h * 0.84, -S * 0.12]], S * 0.05, { flat: 2.4, up: [-Math.sin(t), Math.cos(t), 0] }))), "steel")] }; }
    case "ligature": return { parts: [p(join(ringOf(S, S * 0.16), bar([[S, 0, 0], [S * 1.6, S * 0.4, S * 0.5], [S * 2.4, S * 0.3, S * 0.9]], S * 0.12), bar([[S, 0, 0], [S * 1.5, -S * 0.5, S * 0.6], [S * 2.2, -S * 0.9, S * 0.7]], S * 0.12)), "thread")] };
    case "tooth-splint": return { parts: [p(bar(a.along as V3[], S), "steel")] };
    case "sensor": return { parts: [p(join(...[[0, 0], [S, 0], [0.4 * S, S * 0.9], [-0.7 * S, S * 0.6]].map(([x, y]) => put(ball(S * 0.17, 16), [x, y, S * 1.6]))), "poly"), p(join(bar([[0, 0, S * 1.6], [S, 0, S * 1.6]], S * 0.05), bar([[0, 0, S * 1.6], [0.4 * S, S * 0.9, S * 1.6]], S * 0.05), bar([[0, 0, S * 1.6], [-0.7 * S, S * 0.6, S * 1.6]], S * 0.05), rod(S * 0.07, -S * 0.6, S * 1.6)), "black")] };
    default: throw new Error(`no such prop: ${model}`);
  }
}
