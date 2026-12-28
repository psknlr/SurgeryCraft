/**
 * Limbs: broken bones drawn back together and held with plates, screws and wires; the ankle, leg, wrist, hand, elbow and thigh with their
 * nerves and tendons; joints seen from inside through the arthroscope; and the same shapes on the X-ray screen.
 * Every part is modelled once in a frame of its own (`Frame`: which way its axes run in the picture). A new view is a new frame.
 */
import type { Goal } from "../core/goals.ts";
import type { FieldSpec, PropSpec, SlitSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { both, box, blend, capsule, cut, ellipsoid, grow, rind, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { add, clamp, cross, Curve, dot, len, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { n } from "../cases/book.ts";
import { addProp } from "../view/props.ts";
import { MATS, type Mat, type Part } from "../view/instruments.ts";
import { noise3 } from "../core/noise.ts";
import { ball, bar, block, join, lathe, put, ringOf, rod, sheet } from "../view/shape.ts";
import type { Shape } from "../view/gl.ts";
import { apart, bled, only, parted, track, vanish } from "./joints.ts";

export { apart, bled, only, parted, track, vanish };

/* ---------------- frames ---------------- */

export interface Frame { o: V3; e: readonly [V3, V3, V3] }
/** A place, a direction and a shape given in a frame's own axes, as they lie in the picture. */
export const at = (f: Frame, q: V3): V3 => add(f.o, way(f, q));
export const way = (f: Frame, q: V3): V3 => add(mul(f.e[0], q[0]), add(mul(f.e[1], q[1]), mul(f.e[2], q[2])));
export const own = (f: Frame, p: V3): V3 => { const r = sub(p, f.o); return [dot(r, f.e[0]), dot(r, f.e[1]), dot(r, f.e[2])]; };
export const lay = (f: Frame, a: Sdf): Sdf => {
  const [i, j, k] = f.e, [ox, oy, oz] = f.o;
  return (x, y, z) => { const p = x - ox, q = y - oy, r = z - oz; return a(p * i[0] + q * i[1] + r * i[2], p * j[0] + q * j[1] + r * j[2], p * k[0] + q * k[1] + r * k[2]); };
};
/** The box in the picture round a box in the frame, cut to `clip`. */
export const boxed = (f: Frame, lo: V3, hi: V3, clip?: { lo: V3; hi: V3 }): { lo: V3; hi: V3 } => {
  const a: V3 = [1e9, 1e9, 1e9], b: V3 = [-1e9, -1e9, -1e9];
  for (let i = 0; i < 8; i++) { const q = at(f, [i & 1 ? hi[0] : lo[0], i & 2 ? hi[1] : lo[1], i & 4 ? hi[2] : lo[2]]); for (let k = 0; k < 3; k++) (a[k] = Math.min(a[k], q[k])), (b[k] = Math.max(b[k], q[k])); }
  if (clip) for (let k = 0; k < 3; k++) (a[k] = Math.max(a[k], clip.lo[k])), (b[k] = Math.min(b[k], clip.hi[k]));
  return { lo: a, hi: b };
};
/** The surface of a shape met on the way from `p` along `d` (or `p` itself where nothing is met within `far`). */
export const onto = (s: Sdf, p: V3, d0: V3, far = 90): V3 => {
  const d = norm(d0);
  for (let t = 0; t < far; ) { const q = mad(p, d, t), v = s(q[0], q[1], q[2]); if (v < 0.04) return q; t += Math.max(0.08, v * 0.7); }
  return p;
};

/** A tube with no shortcut far away from it, so that wide blends stay smooth. */
export const limbTube = (pts: V3[], r: number | ((u: number) => number), k = 14): Sdf => {
  const c = new Curve(pts, 8), f = typeof r === "number" ? () => r : r, q = Array.from({ length: k }, (_, i) => { const u = i / (k - 1); return { a: c.at(u), r: f(u) }; });
  const e = q.slice(1).map((b, i) => { const a = q[i], d = sub(b.a, a.a); return { a: a.a, d, l: 1 / Math.max(1e-6, dot(d, d)), r: a.r, s: b.r - a.r }; });
  return (x, y, z) => {
    let m = 1e9;
    for (const g of e) { const X = x - g.a[0], Y = y - g.a[1], Z = z - g.a[2]; let t = (X * g.d[0] + Y * g.d[1] + Z * g.d[2]) * g.l; t = t < 0 ? 0 : t > 1 ? 1 : t; const i = X - g.d[0] * t, j = Y - g.d[1] * t, l = Z - g.d[2] * t, v = Math.sqrt(i * i + j * j + l * l) - g.r - g.s * t; if (v < m) m = v; }
    return m;
  };
};

/* ---------------- colours and instruments of these fields ---------------- */

addTissue("limb-ligament", "tendon", { a: [0.50, 0.36, 0.28], b: [0.66, 0.52, 0.42], size: 1, vessels: 0.25, sheet: 22, c: [0.42, 0.04, 0.04], relief: [0.04, 0.09, 0.05], kPa: 500 });
addTissue("limb-padding", "gel", { a: [0.50, 0.485, 0.44], b: [0.64, 0.625, 0.58], c: [0.42, 0.41, 0.38], vessels: 0, under: [0.7, 0.68, 0.62], thin: 0.4, pattern: 2, size: 5, relief: [0.10, 0.08, 0.10], rough: 1, wet: 0, ooze: 0, mu: 0.001 });
addTissue("limb-plaster", "cement", { a: [0.52, 0.515, 0.49], b: [0.66, 0.65, 0.615], c: [0.44, 0.435, 0.41], vessels: 0, under: [0.6, 0.58, 0.5], thin: 0.12, pattern: 2, size: 4.5, relief: [0.06, 0.07, 0.03], rough: 0.92, wet: 0.05, mu: 0.02 });
addTissue("limb-bone", "bone", { a: [0.54, 0.41, 0.28], b: [0.68, 0.56, 0.41], c: [0.48, 0.13, 0.08], vessels: 0.3, sheet: 20, relief: [0.04, 0.06, 0.06] });
addTissue("limb-retinaculum", "fascia", { a: [0.62, 0.50, 0.44], b: [0.86, 0.77, 0.70], c: [0.44, 0.06, 0.06], size: 1.6, vessels: 0.3, sheet: 26, relief: [0.03, 0.08, 0.04], rough: 0.30, wet: 1, thin: 0.3, kPa: 600 });
addTissue("limb-film", "areolar", { a: [0.46, 0.17, 0.115], b: [0.66, 0.36, 0.25], vessels: 0.8, sheet: 18, thin: 0.8, ooze: 0.35 });
addTool("limb-wire", "drill", "Wire driver", "克氏针导针器", { takes: ["bone", "soft", "tough"] });
addTool("limb-gigli", "saw", "Gigli wire saw", "线锯", { r: 3.6, speed: 11 });
addTool("limb-lay", "forceps", "Fine forceps", "精细镊", { work: "pack", model: "forceps" });
addTool("limb-warm", "swab", "Warm compress, 45 °C", "45℃温敷纱布", { work: "inflate", model: "swab" });
addTool("limb-hands", "hand", "Gloved hands", "手", { work: "inflate", model: "hand" });
addTool("limb-roll", "swab", "Roll of bandage", "绷带卷", { work: "pack", model: "hand" });

/** A costly shape read once on a grid and then looked up: for regions that are filled again and again. */
export const baked = (a: Sdf, lo: V3, hi: V3, h: number): Sdf => {
  let g: Float32Array | null = null;
  const m = [0, 1, 2].map((k) => Math.ceil((hi[k] - lo[k]) / h) + 1);
  return (x, y, z) => {
    if (!g) { g = new Float32Array(m[0] * m[1] * m[2]); for (let k = 0, i = 0; k < m[2]; k++) for (let j = 0; j < m[1]; j++) for (let q = 0; q < m[0]; q++, i++) g[i] = a(lo[0] + q * h, lo[1] + j * h, lo[2] + k * h); }
    const X = clamp((x - lo[0]) / h, 0, m[0] - 1.001), Y = clamp((y - lo[1]) / h, 0, m[1] - 1.001), Z = clamp((z - lo[2]) / h, 0, m[2] - 1.001), i = X | 0, j = Y | 0, k = Z | 0, u = X - i, v = Y - j, w = Z - k, A = i + m[0] * (j + m[1] * k), B = A + m[0] * m[1], r = m[0];
    const c = (o: number): number => (g![o] * (1 - u) + g![o + 1] * u) * (1 - v) + (g![o + r] * (1 - u) + g![o + r + 1] * u) * v;
    return c(A) * (1 - w) + c(B) * w;
  };
};

/* ---------------- metal ---------------- */

export { mats as limbMats };

const mats = MATS as Record<string, (typeof MATS)["steel"]>;
const p = (s: Shape, m: string): Part => ({ s, m: m as Mat });
const num = (v: unknown, d: number): number => (typeof v === "number" ? v : d);
/** A plate bent to a bone: `along` its middle line and `out` the way off the bone at each point, both about its own place. `w` width along it (0 to 1), `holes`, and `filled` how many hold a screw. */
const plateOf = (S: number, a: NonNullable<PropSpec["args"]>): { parts: Part[]; sink: number } => {
  const c = new Curve(a.along as V3[], 12), o = a.out as V3[], t = num(a.t, 3), w1 = num(a.flare, 1), nh = num(a.holes, 8), L = c.length, filled = num(a.filled, 0), m = (a.mat as string) ?? "limbTitan", from = num(a.first, 0);
  const outAt = (u: number): V3 => { const x = clamp(u, 0, 1) * (o.length - 1), i = Math.min(o.length - 2, Math.floor(x)); return norm(add(mul(o[i], 1 - x + i), mul(o[i + 1], x - i))); };
  const half = (u: number): number => { const e = Math.min(u, 1 - u) * L, r = S * 0.5, g = 1 + (w1 - 1) * smooth(0.68, 0.86, u) - 0.10 * (0.5 + 0.5 * Math.cos(u * nh * 2 * Math.PI)); return S * 0.5 * g * (e < r ? Math.sqrt(Math.max(0.02, 1 - ((r - e) / r) ** 2)) : 1); };
  const pt = (u: number, x: number, z: number): V3 => { const q = c.at(u), k = outAt(u), l = norm(cross(c.tangent(u), k)); return add(q, add(mul(l, x * half(u)), mul(k, z - S * 0.10 * x * x))); };
  const nu = Math.max(40, Math.round(L / 1.2)), top = sheet((v, u) => { const x = v * 2 - 1; return pt(u, x, t * (1 - 0.28 * Math.abs(x) ** 8)); }, 14, nu, 0.9), low = sheet((v, u) => pt(u, 1 - v * 2, 0), 6, nu), side = (s: number): Shape => sheet((v, u) => pt(u, s, t * 0.72 * (s > 0 ? 1 - v : v)), 2, nu);
  const holes = Array.from({ length: nh }, (_, i) => (i + 0.5) / nh).flatMap((u, i): [number, number][] => (w1 > 1.25 && i >= nh - 2 ? [[u, -0.48], [u, 0.48]] : [[u, 0]]));
  const face = (s: Shape, [u, x]: [number, number], z: number): Shape => { const k = outAt(u), rx = Math.acos(clamp(k[2], -1, 1)), rz = Math.atan2(k[0], -k[1]); return put(put(s, [0, 0, 0], [rx, 0, 0]), pt(u, x, z), [0, 0, rz]); };
  const R = num(a.bore, S * 0.24);
  return { parts: [
    p(join(top, low, side(1), side(-1)), m),
    p(join(...holes.map((h) => face(ringOf(R, R * 0.14, 24), h, t * 0.98))), "steel"),
    p(join(...holes.map((h) => face(rod(R * 0.93, 0, 0.12, 22), h, t * 0.97))), "black"),
    ...(filled > 0 ? [p(join(...holes.slice(from, from + filled).map((h) => face(lathe([[0, 0], [R * 0.86, 0], [R * 0.80, R * 0.35], [R * 0.5, R * 0.42], [0, R * 0.42]], 24), h, t * 0.94))), "satin"), p(join(...holes.slice(from, from + filled).map((h) => face(rod(R * 0.36, 0, 0.14, 6), h, t * 0.94 + R * 0.42))), "black")] : []),
  ], sink: 0 };
};
addProp("limb-plate", plateOf);
/** A clavicle hook plate: the plate, and a hook that leaves its last end, drops behind the joint and runs on under the acromion. `hook` its line. */
addProp("limb-hook-plate", (S, a) => { const q = plateOf(S, a), h = a.hook as V3[]; return { parts: [...q.parts, p(bar(h, (u) => S * (0.30 - 0.06 * u), { seg: 20, rings: 60, flat: 0.72, up: [0, 1, 0] }), (a.mat as string) ?? "limbTitan")], sink: 0 }; });
/** Smooth wire: the end stands `out` mm clear, bent over when `bent`. */
addProp("limb-kwire", (S, a) => {
  const L = num(a.length, 40), out = num(a.out, 14);
  return { parts: [p(join(lathe([[0, -L], [S * 0.9, -L + S * 2.4], [S, -L + S * 3], [S, 0]], 12), a.bent ? bar([[0, 0, 0], [0, 0, out * 0.5], [S * 1.4, 0, out * 0.74], [S * 4.5, 0, out * 0.8]], S, { seg: 10 }) : rod(S, 0, out, 12)), "steel")], sink: L };
});
/** A screw with its thread at the tip only (lag, cannulated). */
addProp("limb-lag", (S, a) => {
  const L = num(a.length, 40), k = num(a.thread, 0.4), turns = Math.round((L * k) / (S * 0.9)), th = bar(Array.from({ length: turns * 10 + 1 }, (_, i): V3 => [Math.cos(i * 0.628) * S * 0.95, Math.sin(i * 0.628) * S * 0.95, -L + S * 0.7 + (L * k * i) / (turns * 10)]), S * 0.2, { seg: 5, rings: turns * 10 });
  return { parts: [p(join(rod(S * 0.68, -L, 0, 16), th, lathe([[0, S * 0.75], [S * 1.35, S * 0.7], [S * 1.8, S * 0.1], [S * 0.7, -S * 0.9]], 26)), (a.mat as string) ?? "satin"), p(put(rod(S * 0.6, 0, S * 0.12, 6), [0, 0, S * 0.72]), "black")], sink: L };
});
/** A self-holding retractor's blade pair: `w` across the wound, `deep`. */
addProp("limb-gelpi", (S, a) => {
  const w = num(a.w, 50), d = num(a.deep, 16), arm = (s: number): Shape => join(bar([[S * 0.1, s * (w / 2 - 2), -d], [S * 0.06, s * (w / 2 - 1), -d * 0.3], [0, s * (w / 2 + 1), 5], [-S * 0.4, s * (w / 2 + 3), 9], [-S * 1.6, s * w * 0.16, 12], [-S * 2.6, -s * w * 0.22, 13], [-S * 3.4, -s * w * 0.55, 13]], (u) => 2.3 + 0.5 * Math.sin(u * 3), { seg: 14 }), bar([[S * 0.1, s * (w / 2 - 2), -d], [S * 0.12, s * (w / 2 + 3.5), -d - 1]], 1.6, { seg: 10 }));
  return { parts: [p(join(arm(1), arm(-1), put(rod(4.4, 9, 17, 22), [-S * 2.05, 0, 0])), "satin"), p(join(put(ringOf(8, 1.9, 26), [-S * 3.4 - 7, w * 0.55 + 3, 13]), put(ringOf(8, 1.9, 26), [-S * 3.4 - 7, -w * 0.55 - 3, 13])), "satin")] };
});

/** A closed wound: a thin red line along the skin and a row of knotted stitches across it. */
addProp("limb-stitches", (S, a) => {
  const c = new Curve(a.along as V3[], 10), o = (a.out as V3) ?? [0, 0, 1], k = num(a.count, 9), w = num(a.w, 6);
  const one = (i: number): Shape => { const u = (i + 0.5) / k, q = c.at(u), l = norm(cross(c.tangent(u), o)), g = (x: number, z: number, y = 0): V3 => add(q, add(mul(l, x), add(mul(o, z), mul(c.tangent(u), y)))), e = i % 2 ? 0.3 : -0.2; return join(bar([g(-w / 2, -S), g(-w * 0.3, S * 1.6), g(0, S * 1.9), g(w * 0.3, S * 1.6), g(w / 2, -S)], S, { seg: 7 }), put(ball(S * 2.1, 10), g(-w * 0.36, S * 1.8)), bar([g(-w * 0.36, S * 2), g(-w * 0.6, S * 5, w * 0.2), g(-w * (0.9 + e), S * 6, w * 0.5)], S * 0.8, { seg: 6 }), bar([g(-w * 0.36, S * 2), g(-w * 0.7, S * 4, -w * 0.2), g(-w * (1 + e), S * 5, -w * 0.3)], S * 0.8, { seg: 6 })); };
  return { parts: [p(join(...Array.from({ length: k }, (_, i) => one(i))), "thread"), p(bar(new Curve(Array.from({ length: 24 }, (_, i) => add(c.at(i / 23), mul(o, S * 0.3))), 4), S * 1.1, { seg: 7, rings: 60 }), "red")] };
});

/** A one-sided frame: pins through the skin (`pins` their feet, `dir` the way they stand, `stand` how long), clamps and a bar. All about its own place. `part`: "frame" or "pins". */
addProp("limb-frame", (S, a) => {
  const pins = a.pins as V3[], h = num(a.stand, 60), top = pins.map((q): V3 => [q[0], q[1], h]), A = top[0], B = top[top.length - 1], d = norm(sub(B, A));
  const cube = (q: V3): Shape => join(put(block(S * 2.4, S * 2.7, S * 2.2, S * 0.35), q), put(rod(S * 0.7, 0, S * 1.5, 6), add(q, [S * 0.5, 0, S * 1.0])));
  return { parts: a.part === "pins" ? [p(join(...pins.map((q) => rodAt(q, [q[0], q[1], h + S * 1.6], S * 0.36))), "steel")] : [p(bar([mad(A, d, -S * 5), mad(A, d, S), mad(B, d, S * 5)], S * 0.86, { seg: 22 }), "limbCarbon"), p(join(...top.map(cube)), "satin")], sink: num(a.sink, 60) };
});
mats.limbCarbon = { c: [0.022, 0.023, 0.026], metal: 0, rough: 0.3, coat: 0.7 };
/** A printed titanium part: a lattice of struts over a solid core. `prof` is [radius, z] along its length; `oval` flattens it. */
const lattice = (prof: (u: number) => number, z0: number, z1: number, k: number, turns: number, t: number): Shape => join(...[1, -1].flatMap((w) => Array.from({ length: k }, (_, i) => bar(Array.from({ length: 40 }, (_, j): V3 => { const u = j / 39, g = (i / k) * 2 * Math.PI + w * u * turns * 2 * Math.PI, r = prof(u); return [Math.cos(g) * r, Math.sin(g) * r, z0 + (z1 - z0) * u]; }), t, { seg: 5, rings: 60 }))), ...Array.from({ length: Math.max(2, Math.round((z1 - z0) / 9)) }, (_, i) => { const u = i / (Math.max(2, Math.round((z1 - z0) / 9)) - 1); return put(ringOf(prof(u), t * 0.9, 40), [0, 0, z0 + (z1 - z0) * u]); }));
/** The three parts of a printed tibia: `cap` on the lower stump, `stem` for the upper canal, `mid` between them. +z runs up the leg. `S` is its width. */
addProp("limb-printed", (S, a) => {
  const L = num(a.length, 60), R = S / 2, w = a.part as string;
  const tap = (z: number, up: number): Shape => lathe([[0, z], [R * 0.52, z], [R * 0.44, z + up], [R * 0.38, z + up * 1.06], [0, z + up * 1.06]], 34);
  if (w === "cap") return { parts: [p(join(lathe([[R * 1.04, -16], [R * 1.08, -16], [R * 1.05, -2], [R * 1.0, 6], [0, 6]], 44, 0.8), lathe([[R * 0.98, -16], [R * 0.98, 0]], 44), tap(6, 15)), "limbTitan"), p(lattice((u) => R * (1.11 - 0.06 * u), -15, 6, 16, 0.2, 0.55), "porous"), p(join(ringOf(R * 1.12, 0.8, 44), put(ringOf(R * 1.12, 0.8, 44), [0, 0, -16])), "satin")], sink: 30 };
  if (w === "stem") return { parts: [p(join(lathe([[0, L], [R * 0.30, L - 1.6], [R * 0.38, L - 9], [R * 0.44, 12], [R * 0.5, 1.5], [R * 1.02, 1.2], [R * 1.05, -1], [R * 1.0, -7], [0, -7]], 40, 0.8), put(tap(6, 15), [0, 0, 0], [Math.PI, 0, 0]), ...[0, 1, 2, 3].map((i) => put(block(1.3, R * 0.9, L * 0.6, 0.4), [0, 0, L * 0.44], [0, 0, (i * Math.PI) / 4]))), "limbTitan"), p(lattice((u) => R * (0.52 - 0.1 * u), 2, L * 0.45, 12, 0.3, 0.5), "porous"), p(put(ringOf(R * 1.05, 0.9, 44), [0, 0, 0]), "satin")], sink: 40 };
  return { parts: [p(lathe([[0, 0], [R * 0.92, 0], [R * 0.86, L * 0.2], [R * 0.80, L * 0.5], [R * 0.86, L * 0.8], [R * 0.92, L], [0, L]], 40, 1), "porous"), p(lattice((u) => R * (1.0 - 0.10 * Math.sin(Math.PI * u)), 1, L - 1, 14, 0.75, 0.75), "limbTitan"), p(join(...[0, L - 13].map((z) => join(lathe([[R * 0.9, z], [R * 1.06, z + 0.4], [R * 1.08, z + 12.4], [R * 0.9, z + 13]], 44, 0.8)))), "satin"),
    p(join(...[6.5, L - 6.5].flatMap((z) => [-0.42, 0.42].map((g) => put(rod(R * 0.2, 0, 0.2, 20), [Math.sin(g) * R * 1.075, Math.cos(g) * R * 1.075, z], [-Math.PI / 2, 0, 0])))), "black")], sink: 0 };
});
const rodAt = (a: V3, b: V3, r: number): Shape => bar([a, mul(add(a, b), 0.5), b], r, { seg: 14 });

/* ---------------- skin, wound and sheet ---------------- */

export interface Limb {
  /** The whole limb, and the box it is drawn in. */
  solid: Sdf; lo: V3; hi: V3; h: number;
  /** Fat under the skin (mm). */
  fat: number;
  /** The wound held open: its middle, length and width, the way it runs, and how deep its floor lies (z in the picture). */
  c: [number, number]; long: number; wide: number; turn?: number; floor: (x: number, y: number) => number;
  fibre?: V3;
  /** Kept clear of tissue below the floor too. */
  room?: Sdf;
  skin?: number;
  name?: [string, string]; slit?: [string, string]; thread?: SlitSpec["thread"];
  /** Extra tissues seen in the floor, before muscle. */
  bed?: VolSpec["layers"];
  /** Sheets that lie under the fascia everywhere, each a shell of its own thickness (mm): a retinaculum, the tendons under it, the periosteum where the bone is subcutaneous. */
  deep?: { kind: string; t: number; near?: number; only?: Sdf }[];
  /** What fills below them. Muscle, unless the site has no muscle belly. */
  under?: string;
  /** No deep fascia over this site: the anteromedial shin has none, the bone lies under the skin and its fat. */
  bare?: boolean;
  /** How much of the length the cut line has. */
  cutLong?: number; max?: number; depth?: number;
  /** The line of the cut where it is not through the middle of the wound; what lies in the skin before the usual layers (a flap, a scar). */
  line?: (x: number) => number; outs?: V3[]; front?: VolSpec["layers"];
}
/** How far outside the mouth of the wound a place lies (mm, negative inside). */
export const mouth = (l: Limb): ((x: number, y: number) => number) => {
  const c = Math.cos(l.turn ?? 0), s = Math.sin(l.turn ?? 0), a = l.long / 2, b = l.wide / 2;
  return (x0, y0) => { const x = (x0 - l.c[0]) * c + (y0 - l.c[1]) * s, y = -(x0 - l.c[0]) * s + (y0 - l.c[1]) * c, e = Math.pow(Math.abs(x / a) ** 2.1 + Math.abs(y / b) ** 2.1, 1 / 2.1); return (e - 1) * b + 0.022 * b * Math.sin(x * 0.17 + 1) + 0.018 * b * Math.sin(x * 0.41 + y * 0.1); };
};
export function skinOf(l: Limb): { shut: VolSpec; held: VolSpec; slit: SlitSpec; top: (x: number, y: number) => number } {
  const t = l.skin ?? 1.9, g = mouth(l), outer = rough(l.solid, 0.22, 9, 3);
  const top = (x: number, y: number): number => onto(l.solid, [x, y, l.hi[2] + 4], [0, 0, -1], l.hi[2] - l.lo[2] + 6)[2];
  const layers = (more: VolSpec["layers"] = []): VolSpec["layers"] => {
    const out: VolSpec["layers"] = [...(l.front ?? []), { kind: "skin", in: rind(outer, t) }, { kind: "fat", in: rind(rough(outer, 0.5, 6, 8), t + l.fat) }];
    if (!l.bare) out.push({ kind: "fascia", in: rind(outer, t + l.fat + 1.5) });
    let d = t + l.fat + (l.bare ? 0 : 1.5);
    for (const sh of l.deep ?? []) {
      d += sh.t;
      const shell = rind(outer, d), near = sh.near, only = sh.only;      /* a sheet that only lies round the wound, or in one place, where the approach meets it */
      const bound: Sdf | undefined = only ?? (near === undefined ? undefined : (x, y) => g(x, y) - near);
      out.push({ kind: sh.kind, in: bound === undefined ? shell : (x, y, z) => Math.max(shell(x, y, z), bound(x, y, z)) });
    }
    return [...out, ...more, { kind: l.under ?? "muscle" }];
  };
  const held: Sdf = rough((x, y, z) => { const s = l.solid(x, y, z), dep = Math.max(0, -s), hole = Math.max(g(x, y) + (0.20 + 0.10 * Math.sin(x * 0.13)) * Math.min(dep, 30) - 0.6 * Math.exp(-dep), Math.min(l.floor(x, y) - z, l.room ? l.room(x, y, z) : 1e3)); return Math.max(s - 1.6 * Math.exp(-Math.max(0, g(x, y)) / (l.wide * 0.16)) * smooth(-2, 2, g(x, y)), -hole); }, 0.45, 5, 4);
  const c = Math.cos(l.turn ?? 0), s = Math.sin(l.turn ?? 0), L = (l.cutLong ?? 0.94) * l.long, path = [-0.5, -0.33, -0.16, 0, 0.16, 0.33, 0.5].map((k): V3 => { const x = l.c[0] + k * L * c, y = l.line ? l.line(x) : l.c[1] + k * L * s; return [x, y, top(x, y)]; });
  const box0 = { lo: l.lo, hi: l.hi, h: l.h, fibre: l.fibre ?? [1, 0, 0] as V3 }, name = n(...(l.name ?? ["the skin and soft tissue", "皮肤与软组织"] as [string, string]));
  return {
    top,
    shut: { id: "skin", name, solid: outer, ...box0, layers: layers() },
    held: { id: "wall", name: n("the wound edge", "切口边缘"), solid: held, ...box0, hidden: true, still: true, moves: 0.3, layers: layers(l.bed) },
    slit: { id: "wound", name: n(...(l.slit ?? ["the incision", "切口"] as [string, string])), path, out: l.outs ?? [0, 0, 1], depth: l.depth ?? l.fat + t + 3, max: l.max ?? Math.min(26, l.wide * 0.55), in: ["skin"], spring: 0.12, thread: l.thread ?? "nylon" },
  };
}
/** The sterile sheet the limb lies on, in folds. */
// drawn with what can be seen through, though it cannot: so it stays clean of the smears metal gets
mats.limbSheet = { c: [0.020, 0.112, 0.130], metal: 0, rough: 0.96, coat: 0, alpha: 1 };
mats.limbTitan = { c: [0.34, 0.345, 0.36], metal: 1, rough: 0.40, coat: 0, brush: 0.6 };
addProp("limb-sheet", (S, a) => {
  const w = num(a.w, S), h = num(a.h, S * 0.8), k = S / 100;
  const f = (x: number, y: number): number => 2.1 * k * noise3(x / (15 * k), y / (24 * k), 3) + 1.1 * k * noise3(x / (6 * k) + 4, y / (17 * k), 5) + 1.8 * k * (1 - Math.min(1, Math.abs(noise3(x / (26 * k) + y / (60 * k), y / (34 * k), 8)) * 3.4)) + 0.35 * k * noise3(x / (2.6 * k), y / (4 * k), 9);
  return { parts: [p(sheet((u, v) => { const x = (u - 0.5) * w, y = (v - 0.5) * h; return [x, y, f(x, y)]; }, 190, 150), "limbSheet")] };
});
/** The drape round a limb: a cloth sleeve from its hem at the origin along +z. `S` its radius there, `r1` further on; `flat` how oval; closed over the end when `sock`. */
addProp("limb-sleeve", (S, a) => {
  const L = num(a.length, S * 2), r1 = num(a.r1, S), fl = num(a.flat, 1), sock = !!a.sock, soft = num(a.soft, 0.055);
  // drawn from its underside up (its +y), since nothing sorts it: what is nearer comes later
  const half = (side: number): Shape => sheet((v, w) => {
    const g = -Math.PI / 2 + side * w * Math.PI, end = sock ? Math.sqrt(Math.max(0, 1 - Math.max(0, (v - 0.72) / 0.28) ** 2)) : 1 + 0.5 * Math.max(0, v - 0.5), r = (S + (r1 - S) * v) * end, hem = v < 0.035 ? 0.03 * S * Math.sin((v / 0.035) * Math.PI) : 0;
    const f = S * soft * (noise3(Math.cos(g) * 2.2 + v * 0.8, Math.sin(g) * 2.2, v * 1.6 + 2) + 0.55 * noise3(Math.cos(g) * 5 + v * 2, Math.sin(g) * 5, v * 2.6 + 7)) * smooth(0, 0.25, v), q = r + f + hem;
    return [Math.cos(g) * q, Math.sin(g) * q * fl, v * L + S * 0.02 * noise3(Math.cos(g) * 3, Math.sin(g) * 3, 4)];
  }, 70, 48);
  return { parts: [p(a.swap ? join(half(-1), half(1)) : join(half(1), half(-1)), "limbSheet")] };
});
addTissue("limb-flap", "skin", { a: [0.52, 0.33, 0.23], b: [0.62, 0.43, 0.315], size: 1.4, relief: [0.05, 0.06, 0.05] });
addTissue("limb-membrane", "granulation", { a: [0.50, 0.11, 0.075], b: [0.68, 0.29, 0.20], pattern: 0, size: 4, vessels: 0.9, sheet: 24, relief: [0.10, 0.10, 0.04], ooze: 3.2 });
export const sleeveAt = (id: string, a: V3, dir: V3, size: number, args: PropSpec["args"], up: V3 = [0, 0, 1]): PropSpec => ({ id, model: "limb-sleeve", at: a, dir: norm(dir), up, size, args: { swap: cross(up, norm(dir))[1] < -0.2, ...args }, shown: true });
export const sheetAt = (z: number, size: number, c: [number, number] = [0, 0]): PropSpec => ({ id: "sheet", model: "limb-sheet", at: [c[0], c[1], z], dir: [0, 0, 1], up: [0, 1, 0], size, args: { w: size * 2.6, h: size * 2 }, shown: true });
/** The wound held open by its retractors, and let go again before it is sewn. `more` comes and goes with it. */
export const held = (t: Theatre, more: string[] = []): void => { t.field.show("skin", false); for (const k of ["wall", ...more]) t.field.show(k); };
export const shut = (t: Theatre, more: string[] = []): void => { t.field.show("skin"); for (const k of ["wall", ...more]) t.field.show(k, false); };
/** The last stitch is in: the edges lie together along the whole of the wound, a fine groove between them. `l` is the limb it was cut in. */
export const sewn = (l: Limb, slit = "wound", vol = "skin"): ((t: Theatre) => void) => (t) => {
  const s = t.field.slit(slit), v = t.field.vols.get(vol)!.vol, h = v.h, q = Array.from({ length: 30 }, (_, i) => s.curve.at(i / 29)), kind = Math.max(0, v.layers.findIndex((k) => k.kind === "skin")), deep = s.spec.depth + 3, under = Math.max(0.5, h * 0.42);
  s.sealed = true;
  const lo = [0, 1, 2].map((k) => Math.min(...q.map((p) => p[k])) - 3 * h - (k === 2 ? deep : 0)) as V3, hi = [0, 1, 2].map((k) => Math.max(...q.map((p) => p[k])) + 3 * h) as V3;
  v.add((x, y, z) => { const n0 = s.nearest([x, y, z]), f = s.frame(n0.u), r = sub([x, y, z], f.c); return Math.max(l.solid(x, y, z) + under, Math.abs(dot(r, f.l)) - 2.6 * h, Math.abs(dot(r, f.t)) - 3 * h, -dot(r, f.o) - deep); }, lo, hi, kind);
  t.field.shapes++;
};
/** Bone that shows its layers wherever it is cut: `whole` is the bone before it was broken, `thick` its hard shell (mm). */
export const boneIn = (whole: Sdf, thick: number | Sdf = 2.4, o: { joint?: Sdf; worn?: Sdf; marrow?: Sdf; film?: number } = {}): VolSpec["layers"] => [
  ...(o.worn ? [{ kind: "wornCartilage", in: both(rind(whole, 1.7), o.worn) }] : []), ...(o.joint ? [{ kind: "cartilage", in: both(rind(whole, 1.8), o.joint) }] : []),
  { kind: "periosteum", in: rind(whole, o.film ?? 0.5) }, { kind: "limb-bone", in: typeof thick === "number" ? rind(whole, thick) : (x, y, z) => -whole(x, y, z) - thick(x, y, z) }, ...(o.marrow ? [{ kind: "marrow", in: o.marrow }] : []), { kind: "cancellous" },
];
export const camera = (size: number, o: { target?: V3; tilt?: number; side?: number; far?: number; fov?: number } = {}): Pick<FieldSpec, "view" | "size" | "camera" | "down" | "limb"> => {
  const q = o.target ?? [0, 0, -10], f = size * (o.far ?? 3), t = o.tilt ?? 0.2;
  return { view: "open", size, limb: true, camera: { at: [q[0] + f * (o.side ?? 0), q[1] - f * t, q[2] + f], target: q, up: [0, 1, 0], fov: o.fov ?? 21 }, down: [0, 0, -1] };
};

/* ---------------- the X-ray screen ---------------- */

/** Closed off just inside its box: an open end would be read as endless by the screen. */
const capped = (s: Sdf, lo: V3, hi: V3, by: number): Sdf => (x, y, z) => Math.max(s(x, y, z), lo[0] + by - x, x - hi[0] + by, lo[1] + by - y, y - hi[1] + by, lo[2] + by - z, z - hi[2] + by);
export interface Shade { id?: string; solid: Sdf; lo: V3; hi: V3; h?: number; core?: Sdf; mu?: number; fill?: number; name?: [string, string] }
/** What the C-arm sees looking down −z: bones as a hard shell round a softer core, in their soft tissue. */
export function screen(o: { size: number; at?: V3; bones: Shade[]; flesh: Sdf; box: { lo: V3; hi: V3 }; more?: VolSpec[]; props?: PropSpec[]; spots?: Record<string, V3>; margins?: FieldSpec["margins"]; soft?: number; bone?: number; hf?: number }): FieldSpec {
  const t = o.at ?? [0, 0, 0], mu = o.bone ?? 0.05;
  return {
    view: "xray", size: o.size, camera: { at: [t[0], t[1], t[2] + 620], target: t, up: [0, 1, 0], fov: 2 * Math.atan(o.size / 1.46 / 2 / 620) * (180 / Math.PI) },
    volumes: [
      { id: "flesh", solid: capped(o.flesh, o.box.lo, o.box.hi, (o.hf ?? Math.max(1.5, o.size / 48)) * 1.6), ...o.box, h: o.hf ?? Math.max(1.5, o.size / 48), moves: 0, xray: true, layers: [{ kind: "muscle" }], mu: o.soft ?? 0.008 },
      ...o.bones.flatMap((b, i): VolSpec[] => { const id = b.id ?? `bone${i}`, h = b.h ?? Math.max(0.6, o.size / 125), whole = capped(b.solid, b.lo, b.hi, h * 1.6), core = capped(b.core ?? grow(b.solid, -Math.max(1.6, h * 1.2)), b.lo, b.hi, h * 2.6); return [
        { id, name: b.name && n(...b.name), solid: cut(whole, core), lo: b.lo, hi: b.hi, h, moves: 0, xray: true, layers: [{ kind: "bone" }], mu: b.mu ?? mu },
        { id: `${id}-in`, solid: core, lo: b.lo, hi: b.hi, h: h * 1.2, moves: 0, xray: true, layers: [{ kind: "cancellous" }], mu: (b.mu ?? mu) * (b.fill ?? 0.3) },
      ]; }),
      ...(o.more ?? []),
    ],
    props: o.props, spots: o.spots, margins: o.margins, lo: o.box.lo, hi: o.box.hi,
  };
}

/* ---------------- metalwork laid on a bone ---------------- */

export interface Set1 { id: string; name: [string, string]; model: string; size: number; from: V3; to: V3; args?: PropSpec["args"]; up?: V3 }
/** A screw or wire from one place to another in a frame, as a prop and as the drill's track. */
export const pin = (f: Frame, q: Set1): PropSpec => { const a = at(f, q.from), b = at(f, q.to), L = len(sub(b, a)); return { id: q.id, name: n(...q.name), model: q.model, at: a, dir: norm(sub(a, b)), ...(q.up ? { up: way(f, q.up) } : {}), size: q.size, args: { length: L, ...q.args } }; };
/** A plate laid on a bone: `line` runs beside it, `out` is the way off it. It is pressed on to the surface. */
export const strapped = (f: Frame, bone: Sdf, q: { id: string; name: [string, string]; line: V3[]; out: V3 | V3[]; size: number; args?: PropSpec["args"]; off?: number }): PropSpec => {
  const outs = Array.isArray(q.out[0]) ? (q.out as V3[]) : q.line.map(() => q.out as V3), c = new Curve(q.line, 8), N = 9;
  const o = (u: number): V3 => { const x = u * (outs.length - 1), i = Math.min(outs.length - 2, Math.floor(x)); return norm(add(mul(outs[i], 1 - x + i), mul(outs[i + 1], x - i))); };
  const raw = Array.from({ length: N }, (_, i): V3 => { const u = i / (N - 1), d = o(u); return onto(bone, mad(c.at(u), d, 30), mul(d, -1), 60); });
  // a plate is stiffer than the bone is uneven
  for (let k = 0; k < 6; k++) { const was = raw.map((v): V3 => [...v]); for (let i = 1; i < N - 1; i++) { const d = o(i / (N - 1)), m = add(mul(was[i], 0.5), mul(add(was[i - 1], was[i + 1]), 0.25)); raw[i] = mad(m, d, Math.max(0, dot(sub(was[i], m), d)) * 0.75); } }
  const on = raw.map((v, i): V3 => { const a = raw[Math.max(0, i - 1)], b = raw[Math.min(N - 1, i + 1)], d = o(i / (N - 1)), m = add(mul(v, 0.4), mul(add(a, b), 0.3)); return mad(m, d, (q.off ?? 0.2) + Math.max(0, dot(sub(v, m), d))); }), mid = on[N >> 1], M = at(f, mid);
  return { id: q.id, name: n(...q.name), model: "limb-plate", at: M, dir: [0, 0, 1], up: [0, 1, 0], size: q.size, args: { along: on.map((v) => way(f, sub(v, mid))), out: on.map((_, i) => way(f, o(i / (N - 1)))), ...q.args } };
};
/** Where hole `u` (0 to 1) of a plate lies, and the way out there. */
export const hole = (q: PropSpec, u: number): { at: V3; out: V3 } => { const c = new Curve(q.args!.along as V3[], 12), o = q.args!.out as V3[], x = u * (o.length - 1), i = Math.min(o.length - 2, Math.floor(x)), d = norm(add(mul(o[i], 1 - x + i), mul(o[i + 1], x - i))); return { at: add(q.at, mad(c.at(u), d, 1.4)), out: d }; };

/** The tibia and fibula higher up, joined to the lower ends below; and a mended break of the fibula. */
/* ================ the ankle ================ */

/** The ankle in its own frame: outwards, up the leg, forwards; its origin the middle of the tibial roof. A right and a left one differ only in the frame. */
const DOME: V3 = [0, -21.5, 0];
export const roof: Sdf = (x, y, z) => Math.max(Math.hypot(y - DOME[1], z - DOME[2]) - 21.2, -x - 15.2, x - 17.5);
export const canalT = tube([[-4, 200, 1], [-4, 90, 0], [-3, 44, -1]], (u) => 6.4 + 2.6 * smooth(0.6, 1, u));
export const tibiaLow: Sdf = rough(cut(cut(blend(9,
  tube([[-4, 230, 2], [-4, 90, 0], [-3, 42, -1], [-2, 26, -1]], (u) => 12.4 + 4.2 * smooth(0.62, 1, u)), tube([[-8, 230, 11], [-8, 90, 8], [-8, 50, 6]], 4.4),
  ellipsoid([-3, 15, -1], [20, 19, 18.5]), box([-1.5, 8, -0.5], [18, 10, 16.5], 8), blend(5, ellipsoid([-20.5, -1, 1], [6, 16, 11.5]), ellipsoid([-20, -11, 3], [4.4, 7, 7])),
  ellipsoid([5, 2, -15.5], [12, 7, 4.6]), ellipsoid([14, 7, 12], [6, 8, 6]), ellipsoid([14.5, 8, -11], [6, 9, 6])),
  roof, 1.6), tube([[25, -20, -3], [24.4, 12, -3], [22.4, 44, -4], [21, 60, -5]], (u) => 10.2 - 2.4 * u), 1.5), 0.3, 6, 3);
export const canalF = tube([[17, 230, -9], [19, 90, -6], [22.4, 40, -4], [24, 18, -3.4]], 2.6);
export const fibulaLow: Sdf = rough(blend(4, tube([[17, 230, -9], [19, 90, -6], [22.4, 40, -4], [24.4, 10, -3], [25, -10, -3]], (u) => 5.8 + 2.6 * smooth(0.66, 0.93, u)), ellipsoid([25.4, -10, -2.6], [6.2, 16, 9.2]), ellipsoid([24.6, -20, -5.5], [4.6, 6.5, 6.5])), 0.3, 5, 7);
export const talus: Sdf = rough(blend(5, both((x, y, z) => Math.hypot(y - DOME[1], z) - 19.2 - 0.25 * Math.sin((x * Math.PI) / 14) ** 2, box([0.8, -14, 0], [14.6, 14.5, 19], 5)), ellipsoid([0, -26, -2], [13, 11, 21]), capsule([-1, -22, 14], [-4, -26, 30], 10.5, 11), ellipsoid([-5, -27, 36], [12, 11.5, 9])), 0.25, 6, 5);
export const calcaneus: Sdf = rough(blend(8, ellipsoid([2, -50, -10], [14, 13, 30]), ellipsoid([2, -51, -40], [13, 17, 15]), ellipsoid([-9, -42, 4], [9, 6, 10]), ellipsoid([5, -48, 20], [12, 11, 12])), 0.4, 7, 6);
export const midfoot: Sdf = rough(union(ellipsoid([-8, -31, 51], [15, 12, 7]), ellipsoid([12, -46, 44], [12, 10, 12]), ellipsoid([-14, -36, 66], [9, 11, 11]), ellipsoid([-1, -36, 66], [8, 9, 10]), ...[-16, -7, 2, 10, 18].map((x, i): Sdf => capsule([x * 0.9, -38 - i * 2.6, 80 - i * 3], [x * 1.25, -52 - i * 1.4, 140 - i * 6], i ? 5 : 7.5, i ? 4 : 7))), 0.3, 6, 9);
/** The leg, heel and foot; `up` how far the shin goes. */
export const footSkin = (fat = 0): Sdf => blend(24,
  limbTube([[0, 260, -27], [0, 150, -24], [0, 80, -15], [0, 30, -7], [0, -6, -6]], (u) => fat + 54 - 14 * smooth(0, 0.42, u) - 6 * smooth(0.4, 0.75, u)),
  ellipsoid([24, -11, -3], [9 + fat, 17, 13]), ellipsoid([-22, -5, 1], [9 + fat, 17, 14]), capsule([0, 60, -36], [2, -30, -42], 9 + fat, 12 + fat), ellipsoid([2, -48, -36], [23 + fat, 25 + fat, 25 + fat]),
  limbTube([[1, -38, 4], [0, -42, 40], [0, -46, 86], [2, -52, 128], [4, -55, 140]], (u) => fat + 31 - 11 * smooth(0.1, 0.8, u)), capsule([-20, -52, 128], [18, -58, 118], 15 + fat, 12 + fat), ...[-25, -11, 1, 11, 20].map((x, i): Sdf => capsule([x, -57, 150 - i * 4], [x + 0.5 * (i - 1), -61, 186 - i * 8 - (i ? 0 : 3)], (i ? 7.5 : 11) + fat, (i ? 6.5 : 10) + fat)));
/** Seen from the outer side: `turn` radians round towards the back. `side` 1 right, −1 left. The foot to the right of the picture. */
export function ankleFrame(o: V3, turn: number, side: 1 | -1): Frame { const c = Math.cos(turn), s = Math.sin(turn), back: V3 = [0, side < 0 ? c : -c, s], out: V3 = [0, side < 0 ? -s : s, c]; return { o, e: [out, [-1, 0, 0], mul(back, -1)] }; }
export type { Goal };
export { ball, block, sphere, ringOf };

/* ================ the wrist and hand ================ */

/** A shape flattened from front to back by `k`. */
export const oval = (a: Sdf, k: number): Sdf => (x, y, z) => a(x, y, z * k) / (1 + (k - 1) * 0.55);
/** In the wrist's own frame: to the thumb side, up the arm, to the back of the hand; its origin the middle of the joint under the radius. */
export const radiusLow: Sdf = rough(cut(cut(blend(6,
  limbTube([[3, 120, 0], [3, 60, 0], [3, 32, 0], [2.5, 16, 0]], (u) => 7.4 + 1.6 * smooth(0.6, 1, u)), box([1.5, 9, -0.4], [15, 9.5, 9.4], 5), ellipsoid([13.5, 0, -1], [4.8, 9.5, 7]), ellipsoid([2.4, 13, 9], [2.6, 8, 3])),
  ellipsoid([4, -10.4, 0], [14.6, 11.6, 11.5]), 1), capsule([2.4 - 4.4, 20, 11.4], [2.4 - 4.4, -4, 11.2], 1.8), 0.8), 0.18, 4, 3);
export const ulnaLow: Sdf = rough(blend(4, limbTube([[-18, 120, -1], [-18.5, 60, 0], [-19, 22, 2], [-19, 9, 3]], 5.6), ellipsoid([-19, 5.5, 3.5], [7, 6, 7]), capsule([-23.5, 4, 5.5], [-24.5, -2.5, 6], 2)), 0.18, 4, 5);
export const SCA: V3 = [7, -6.4, 0.8], SCB: V3 = [14.6, -21, -6.5];
/** The boat-shaped bone, its waist and its hump. */
export const scaphoid: Sdf = rough(blend(4, ellipsoid(SCA, [7.2, 6.6, 7.4]), limbTube([[8.2, -8.6, 0.5], [11.8, -13.4, -1.2], [14, -19, -5]], 5.3), ellipsoid(SCB, [6, 6.2, 6]), ellipsoid([11.5, -15.4, 1.6], [4, 5.4, 2.6])), 0.14, 3, 7);
/** The other seven small bones; `lunate` and the rest are shaped by the joints they share. */
export const carpals: Sdf = rough(union(
  cut(blend(2, ellipsoid([-6.4, -5.6, 0.4], [7.2, 6.6, 8.2]), ellipsoid([-7, -8, -4], [6, 5, 5])), ellipsoid([-1, -16.4, 1], [7.4, 7.4, 8]), 1), blend(2.5, ellipsoid([-16.6, -9.6, -1], [4.8, 5.6, 6]), ellipsoid([-18.4, -13, 0.4], [3.6, 3.8, 4.6])),
  blend(4, ellipsoid([-1, -15.8, 1], [6.2, 6.2, 6.8]), ellipsoid([-0.4, -23, 1.4], [5.6, 6, 6]), ellipsoid([1, -30, 1.6], [6.4, 5.4, 6.6])), blend(4, ellipsoid([-9.6, -20, 0], [4.4, 6, 5.6]), ellipsoid([-12.6, -29.6, 0], [6.8, 4.8, 6.2]), capsule([-13.4, -26, -5], [-14, -27.4, -11.4], 2.3)),
  blend(3, ellipsoid([10.4, -31.4, 3], [4.8, 5, 5]), ellipsoid([9.8, -29.4, -1], [3.4, 3.8, 5])), blend(4, ellipsoid([19, -29.6, -5.6], [5.6, 4.6, 6]), ellipsoid([21.4, -33.4, -5.4], [6.2, 3.4, 6]), ellipsoid([17.4, -31, -11], [2.6, 4.4, 2.6])), ellipsoid([-20.4, -13, -10], [4, 4.8, 3.4])), 0.35, 3, 9);
const ray = (a: V3, b: V3, r: number): Sdf => blend(3, limbTube([a, mul(add(a, b), 0.5), b], (u) => r * (1.12 - 0.42 * Math.sin(Math.PI * u)), 8), ellipsoid(b, [r * 1.25, r * 1.2, r * 1.25]), ellipsoid(a, [r * 1.3, r, r * 1.25]));
export const metacarpals: Sdf = rough(union(ray([24, -39, -9], [40, -76, -18], 6), ray([12, -41, 2], [20, -100, 1], 5.2), ray([1.5, -41.5, 3], [3.5, -101, 3], 5.2), ray([-8.5, -40, 2], [-12, -93, 2], 4.4), ray([-16.5, -38, 0], [-26, -86, -1], 4.6)), 0.15, 4, 2);
export const phalanges: Sdf = union(ray([41, -82, -19], [50, -109, -23], 5), ray([51, -115, -24], [55, -134, -26], 4.4), ...([[20.5, 1, 1], [3.5, 3, 1.08], [-12.5, 1, 1], [-27, -2, 0.8]] as V3[]).flatMap(([x, d, k], i) => { const y = [-106, -107, -99, -91][i], t = [0.10, 0.01, -0.05, -0.16][i]; return [ray([x, y, d], [x + t * 36 * k, y - 38 * k, d - 3], 4.3), ray([x + t * 42 * k, y - 45 * k, d - 4], [x + t * 64 * k, y - 66 * k, d - 7], 3.7), ray([x + t * 69 * k, y - 72 * k, d - 8], [x + t * 84 * k, y - 87 * k, d - 11], 3.1)]; }));
/** The skin of the forearm, wrist and hand, a little bent at the fingers. */
export const handSkin: Sdf = cut(blend(10,
  oval(limbTube([[-3, 190, -2], [-3, 90, -1], [-2, 40, 0], [-1.5, 12, 0], [-1, -14, 0]], (u) => 40 - 11.5 * smooth(0, 0.75, u)), 1.36), box([0, -64, -2], [37, 38, 13.5], 12.5),
  ellipsoid([27, -46, -13], [15, 31, 13]), ellipsoid([-24, -52, -11], [13, 34, 12]), limbTube([[25, -40, -11], [41, -76, -18], [50, -108, -23], [56, -137, -27]], (u) => 14.5 - 5.5 * u),
  ...([[20.5, 1, 1], [3.5, 3, 1.08], [-12.5, 1, 1], [-27, -2, 0.8]] as V3[]).map(([x, d, k], i): Sdf => { const y = [-100, -101, -95, -88][i], t = [0.10, 0.01, -0.05, -0.16][i]; return limbTube([[x, y + 14, d], [x + t * 36 * k, y - 38 * k, d - 2.5], [x + t * 64 * k, y - 66 * k, d - 6.5], [x + t * 88 * k, y - 92 * k, d - 11.5]], (u) => (10.2 - 2.6 * u) * (0.86 + 0.14 * k)); })),
  ellipsoid([-1, -66, -23], [19, 30, 9]), 8);
/** `turn` radians round from the back of the hand (0) towards the thumb side; π shows the palm. Right hand, fingers to the right of the picture. */
export const wristFrame = (o: V3, turn: number): Frame => { const c = Math.cos(turn), s = Math.sin(turn); return { o, e: [[0, c, s], [-1, 0, 0], [0, -s, c]] }; };

/** A steel or glass bowl with what stands in it. `fill` its colour. */
mats.limbIce = { c: [0.42, 0.56, 0.62], metal: 0, rough: 0.06, coat: 1, alpha: 0.5 };
addProp("limb-bowl", (S, a) => ({ parts: [
  p(lathe([[0, 0], [S * 0.55, 0], [S * 0.8, S * 0.16], [S * 0.96, S * 0.5], [S * 1.08, S * 0.52], [S * 1.08, S * 0.56], [S * 0.93, S * 0.54], [S * 0.76, S * 0.2], [S * 0.52, S * 0.05], [0, S * 0.05]], 56), "steel"),
  p(rod(S * 0.86, S * 0.3, S * 0.36, 48), "limbIce"), ...(a.ice === false ? [] : [p(join(...[[0.5, 0.2], [-0.35, 0.5], [-0.55, -0.2], [0.1, -0.56], [0.52, -0.36], [-0.1, 0.66]].map(([x, y], i) => put(block(S * 0.26, S * 0.24, S * 0.2, S * 0.05), [x * S, y * S, S * 0.36], [0.4 * i, 0.7 * i, 0.9 * i]))), "glass")]),
] }));
/** A memory-metal staple: phase 0 its legs bent apart, 1 drawn together. `w` between the legs, `leg` their length. */
addProp("limb-niti", (S, a, k) => { const w = num(a.w, 14) / 2, l = num(a.leg, 10), g = (1 - clamp(k, 0, 1)) * 0.02 + clamp(k, 0, 1) * num(a.shut, 0.22) - (num(a.apart, 0)) * (1 - k), b = 1.2; const leg = (s: number): V3[] => [[s * (w - 1), 0, S * 0.9 + b * 0.6], [s * w, 0, 0], [s * (w - Math.sin(g) * l * 0.5), 0, -l * 0.5], [s * (w - Math.sin(g) * l), 0, -l * Math.cos(g)]]; return { parts: [p(join(bar([[-w + 1, 0, S * 0.9 + b * 0.6], [-w * 0.5, w * 0.16, S * 0.9 + b], [0, w * 0.2, S * 0.9 + b], [w * 0.5, w * 0.16, S * 0.9 + b], [w - 1, 0, S * 0.9 + b * 0.6]], S, { seg: 14 }), bar([[-w + 1, 0, S * 0.9 + b * 0.6], [-w * 0.5, -w * 0.16, S * 0.9 + b], [0, -w * 0.2, S * 0.9 + b], [w * 0.5, -w * 0.16, S * 0.9 + b], [w - 1, 0, S * 0.9 + b * 0.6]], S, { seg: 14 }), ...[1, -1].map((s) => bar(leg(s), (u) => S * (u > 0.93 ? 0.5 : 0.95), { seg: 14 }))), "satin")], live: 0.02, sink: num(a.rise, l) }; });
/** A drill guide with two sleeves, `w` apart. */
addProp("limb-guide2", (S, a) => { const w = num(a.w, 14) / 2, tubeAt = (x: number): Shape => put(lathe([[S * 0.32, 0.3], [S * 0.6, 0.3], [S * 0.6, S * 5], [S * 0.8, S * 5.2], [S * 0.8, S * 6], [S * 0.32, S * 6], [S * 0.32, 0.3]], 26), [x, 0, 0]); return { parts: [p(join(tubeAt(w), tubeAt(-w), put(block(w * 2, S * 1.1, S * 1, S * 0.2), [0, 0, S * 3.4]), bar([[0, 0, S * 3.6], [0, -S * 5, S * 6], [0, -S * 16, S * 9]], S * 0.7, { seg: 16 })), "satin")], sink: 4 }; });

/* ================ nerves under the microscope ================ */

addTissue("limb-epineurium", "nerve", { a: [0.52, 0.40, 0.28], b: [0.66, 0.55, 0.40], c: [0.52, 0.05, 0.045], vessels: 0.75, sheet: 7, size: 0.35, relief: [0.03, 0.05, 0.03], thin: 0.7, hard: "soft", kPa: 60, ooze: 0.02 });
addTissue("limb-scarred", "scar", { a: [0.52, 0.36, 0.28], b: [0.66, 0.50, 0.40], c: [0.5, 0.06, 0.05], vessels: 0.4, sheet: 9, size: 0.6, relief: [0.05, 0.08, 0.05], hard: "soft", kPa: 90, ooze: 0.05 });
addTissue("limb-fascicle", "nerve", { a: [0.60, 0.51, 0.36], b: [0.72, 0.645, 0.48], c: [0.55, 0.07, 0.05], vessels: 0.35, sheet: 5, size: 0.16, relief: [0.01, 0.06, 0.05], thin: 0.5, ooze: 0 });
addTissue("limb-schwann", "schwannoma", { a: [0.56, 0.30, 0.22], b: [0.70, 0.46, 0.34], c: [0.48, 0.035, 0.035], under: [0.9, 0.4, 0.25], vessels: 0.95, sheet: 26, size: 9, relief: [0.10, 0.05, 0.015], rough: 0.32 });
addTissue("limb-mat", "gel", { a: [0.10, 0.30, 0.42], b: [0.13, 0.35, 0.47], under: [0.1, 0.3, 0.4], thin: 0.2, pattern: 6, size: 6, relief: [0.01, 0.01, 0.003], rough: 0.5, wet: 0.35, ooze: 0 });
addTool("limb-microscissors", "scissors", "Microscissors", "显微剪", { r: 1.1, speed: 10 });
addTool("limb-microneedle", "needle", "Micro needle holder, 9-0", "显微持针器（9-0线）", { r: 1.1 });
addTool("limb-microforceps", "forceps", "Jeweller's forceps", "显微镊", { r: 1.1 });
addTool("limb-microspread", "retractor", "Jeweller's forceps", "显微镊", { model: "forceps", r: 1.4 });
addTool("limb-microhold", "probe", "Jeweller's forceps", "显微镊", { model: "forceps", r: 1.1 });
addTool("limb-hook", "probe", "Nerve hook", "神经钩", { r: 1.2 });
addTool("limb-tie", "tie", "Fine ligature", "细丝线结扎", { r: 1.4 });
addTool("limb-finebipolar", "bipolar", "Fine bipolar forceps", "显微双极电凝", { r: 1.3 });
addTool("limb-loop", "forceps", "Soft vessel loop", "橡皮条", { work: "advance", model: "forceps" });
addTool("limb-spread", "dissector", "Blunt-tipped scissors, spread", "钝头剪（撑开分离）", { model: "scissors", r: 1.8 });
addTool("limb-part", "scissors", "Blunt-tipped scissors, spread", "钝头剪（撑开分离）", { r: 1.8 });
addTool("limb-snip", "dissector", "Fine scissors", "精细剪", { model: "scissors", r: 1.5, speed: 12, dry: 0.5, sound: "snip" });
addTool("limb-knife15", "scalpel", "Small blade", "15号小圆刀", { r: 0.9 });
mats.limbNerve = { c: [0.62, 0.50, 0.33], metal: 0, rough: 0.36, coat: 0.6 };
/** A bundle of fascicles that follows `c`: `k` of them within radius `r(u)`, squashed by `flat` across `o`. */
export const fascicles = (pts: V3[], r: (u: number) => number, k: number, o: V3, flat = 1, seed = 1): Sdf => {
  const c = new Curve(pts, 10), N = 18, lanes = Array.from({ length: k }, (_, i) => { const ring = k < 4 ? 0.5 : i < Math.ceil(k * 0.3) ? 0.28 : 0.66, a = i * 2.399 + seed; return tube(Array.from({ length: N }, (_, j): V3 => { const u = j / (N - 1), q = c.at(u), t = c.tangent(u), l = norm(cross(t, o)), R = r(u), g = a + 0.5 * Math.sin(u * 5 + i); return add(q, add(mul(l, Math.cos(g) * R * ring * flat), mul(o, Math.sin(g) * R * ring / flat))); }), (u) => r(u) * (k < 4 ? 0.46 : 0.30) * (0.9 + 0.2 * Math.sin(i * 2 + u * 3))); });
  return union(...lanes);
};
/** A nerve drawn from one course to another by hand: `along` where it lies, `to` where it is to go, `lift` how far it is raised on the way. */
addProp("limb-moving", (S, a, k) => {
  const A = new Curve(a.along as V3[], 10), B = new Curve(a.to as V3[], 10), up = (a.lift as V3) ?? [0, 0, 0], g = smooth(0, 1, k), arc = Math.sin(Math.PI * clamp(k, 0, 1)), N = 26, thick = num(a.thick, 1);
  const pts = Array.from({ length: N }, (_, i): V3 => { const u = i / (N - 1), q = A.at(u), w = B.at(u); return add(add(mul(q, 1 - g), mul(w, g)), mul(up, arc * Math.sin(Math.PI * u) ** 0.7)); });
  return { parts: [p(bar(pts, (u) => S * (1 + (thick - 1) * Math.exp(-(((u - num(a.at, 0.5)) / 0.12) ** 2))), { seg: 22, rings: 90 }), "limbNerve")], live: 0.02 };
});
/** Under the microscope: one stretch of a nerve on its bed, its wrapping scarred and tight, a coloured sheet laid beneath. `flat` for one that has been pressed flat. */
export function nerveScope(o: { r: (x: number) => number; flat?: number; long?: number; name: [string, string]; size?: number; k?: number; tint?: "epi" | "scar"; critical?: string }): FieldSpec {
  const L = (o.long ?? 34) / 2, fl = o.flat ?? 1, wave = (x: number): number => 0.5 * Math.sin(x * 0.14 + 1), mid = (x: number): V3 => [x, wave(x), 0];
  const body = (by: number): Sdf => (x, y, z) => { const r = o.r(x) + by, a = (y - wave(x)) / (r * fl), b = (z) / (r / fl), e = Math.sqrt(a * a + b * b); return (e - 1) * Math.min(r * fl, r / fl) * 0.97; };
  const th = 0.62, wrap = rough(both(cut(body(0), body(-th)), (x) => Math.abs(x) - L), 0.10, 0.9, 3), bundle = both(fascicles([-L, -L / 2, 0, L / 2, L].map(mid), (u) => o.r((u * 2 - 1) * L) - th - 0.06, o.k ?? 9, [0, 0, 1], fl, 2), (x) => Math.abs(x) - L);
  const R = Math.max(...[-1, -0.5, 0, 0.5, 1].map((q) => o.r(q * L))), h = R / fl, W = R * fl, lo: V3 = [-L - 1, -W - 1.4, -h - 1], hi: V3 = [L + 1, W + 1.4, h + 1], vox = Math.max(0.15, Math.cbrt(((hi[0] - lo[0]) * (hi[1] - lo[1]) * (hi[2] - lo[2])) / 700000)), size = o.size ?? 30;
  const top = (x: number): number => o.r(x) / fl, bed = rough((x, y, z) => { void x; return Math.max(z + h + 0.5 + 0.10 * Math.max(0, Math.abs(y) - 7) * -1.6 - 0.4 * Math.sin(x * 0.4) * Math.cos(y * 0.35), -12 - z) * 0.8; }, 0.5, 3.2, 6);
  return {
    view: "micro", size, limb: true, camera: { at: [0, -size * 0.9, size * 4.2], target: [0, 0, 0], up: [0, 1, 0], fov: 15 }, down: [0, 0, -1],
    volumes: [
      { id: "bed", solid: bed, lo: [-L - 6, -19, -9], hi: [L + 6, 19, 6], h: 0.62, moves: 0.4, still: true, fibre: [1, 0.1, 0], layers: [{ kind: "limb-mat", in: (x, y) => Math.max(Math.abs(x) - L * 0.62, Math.abs(y) - W - 3.4) }, { kind: "fat", in: rough((_x, y) => 9 - Math.abs(y), 3, 5, 4) }, { kind: "muscle" }] },
      { id: "wrap", name: n("the tight epineurium", "增厚变窄的神经外膜"), solid: wrap, lo, hi, h: vox, moves: 0.5, fibre: [1, 0, 0], layers: [{ kind: "limb-scarred", in: rough((x) => Math.abs(x) - L * 0.42, 1.4, 2.5, 3) }, { kind: "limb-epineurium" }] },
      { id: "bundle", name: n(...o.name), solid: bundle, lo, hi, h: vox, moves: 0.5, critical: true, fibre: [1, 0, 0], layers: [{ kind: "limb-fascicle" }] },
    ],
    slits: [{ id: "epi", name: n("the epineurium, along the top of the nerve", "神经外膜（沿神经纵轴）"), path: [-0.6, -0.3, 0, 0.3, 0.6].map((k): V3 => [k * L, wave(k * L), top(k * L)]), out: [0, 0, 1], depth: th + 0.25, max: Math.min(W * 1.15, 4.6), in: ["wrap"], spring: 0.22 }],
    regions: { band: { in: "wrap", region: (x, y, z) => Math.max(Math.abs(x) - L * 0.40, -z - h * 0.15, 0.5 - Math.abs(y - wave(x)) * 9), lo: [-L * 0.42, -W - 1.4, -h * 0.2], hi: [L * 0.42, W + 1.4, h + 1], name: n("the scarred strip of epineurium", "瘢痕化的神经外膜") } },
    spots: { mid: [0, wave(0), top(0)], left: [-L * 0.55, wave(-L * 0.55), top(-L * 0.55)], right: [L * 0.55, wave(L * 0.55), top(L * 0.55)] },
    lo: [-L - 6, -19, -10], hi: [L + 6, 19, 8], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}

/* ================ joints from inside ================ */

addTissue("limb-gristle", "cartilage", { a: [0.60, 0.575, 0.515], b: [0.72, 0.705, 0.65], under: [0.85, 0.72, 0.56], thin: 0.5, size: 9, relief: [0.03, 0.02, 0.008], rough: 0.2 });
addTissue("limb-worn", "wornCartilage", { a: [0.44, 0.30, 0.19], b: [0.60, 0.49, 0.35], size: 1.3, relief: [0.10, 0.18, 0.14] });
addTissue("limb-lining", "synovium", { a: [0.50, 0.17, 0.12], b: [0.64, 0.34, 0.25], vessels: 1, sheet: 13, size: 2.4, relief: [0.10, 0.12, 0.05], ooze: 0.5 });
addTissue("limb-fronds", "synovium", { a: [0.46, 0.085, 0.065], b: [0.66, 0.30, 0.225], under: [0.9, 0.2, 0.12], thin: 0.75, vessels: 1, sheet: 8, size: 1.1, relief: [0.10, 0.22, 0.12], ooze: 0.9 });
addTissue("limb-pearl", "cartilage", { a: [0.60, 0.575, 0.53], b: [0.72, 0.70, 0.655], under: [0.9, 0.86, 0.78], thin: 0.45, pattern: 0, size: 3, relief: [0.06, 0.05, 0.02], rough: 0.24, wet: 1, ooze: 0, mu: 0.06 });
addTissue("limb-chalk", "calcium", { a: [0.70, 0.69, 0.66], b: [0.86, 0.855, 0.83], under: [0.8, 0.8, 0.76], pattern: 1, size: 0.7, relief: [0.14, 0.16, 0.10], rough: 0.8, wet: 0.35, hard: "soft", kPa: 5, ooze: 0 });
addTissue("limb-marble", "sclerotic", { a: [0.56, 0.45, 0.32], b: [0.68, 0.58, 0.44] });
addTool("limb-pituitary", "forceps", "Pituitary rongeur", "髓核钳", { model: "rongeur", r: 1.6 });
addTool("limb-smallburr", "burr", "Small arthroscopic burr", "关节镜小磨头", { r: 1.7, takes: ["bone", "tough"] });
addTool("limb-smallcurette", "curette", "Small angled curette", "小弯刮匙", { r: 1.6 });
addTool("limb-pick", "awl", "Microfracture pick", "微骨折锥", { model: "awl" });
addTool("limb-hookprobe", "probe", "Hook probe", "探钩", { r: 1.2 });
addTool("limb-marker", "probe", "Skin marker", "皮肤标记笔", { model: "probe" });
addTool("limb-spreader", "probe", "Mosquito forceps, spread", "蚊式钳（钝性撑开）", { model: "forceps" });
mats.limbInk = { c: [0.10, 0.045, 0.30], metal: 0, rough: 0.8, coat: 0 };
/** A line of skin ink; `along` lies on the skin. */
addProp("limb-ink", (S, a) => ({ parts: [p(bar(new Curve(a.along as V3[], 10), S, { seg: 8, rings: 80, flat: 0.35, up: (a.out as V3) ?? [0, 0, 1] }), "limbInk")] }));
/** The arthroscope in its sheath, or an empty working cannula. The tip is at the origin, the hand end up +z. */
addProp("limb-scope", (S, a) => {
  const L = num(a.length, S * 20), bare = !!a.cannula;
  return { parts: [p(join(lathe([[S * 0.42, 0], [S * 0.5, 0], [S * 0.5, L * 0.72], [S * 0.9, L * 0.73], [S * 0.95, L * 0.78], [S * 0.5, L * 0.79]], 30)), "steel"), ...(bare ? [p(lathe([[S * 0.5, L * 0.72], [S * 1.5, L * 0.76], [S * 1.7, L * 0.86], [S * 1.2, L * 0.9], [S * 0.5, L * 0.9]], 34), "blue")] : [
    p(join(lathe([[S * 0.95, L * 0.76], [S * 1.35, L * 0.77], [S * 1.35, L * 0.93], [S * 0.8, L * 0.95], [S * 0.8, L * 1.05]], 34), put(rod(S * 0.42, 0, S * 4.2, 18), [0, 0, L * 0.82], [Math.PI / 2, 0, 0]), put(rod(S * 0.36, 0, S * 3.6, 18), [0, 0, L * 0.9], [-Math.PI / 2, 0, 0.5])), "satin"), p(join(lathe([[S * 0.8, L * 1.05], [S * 1.8, L * 1.08], [S * 2.1, L * 1.36], [S * 1.4, L * 1.42], [0, L * 1.42]], 34)), "black"), p(put(rod(S * 0.7, 0, S * 5, 18), [0, -S * 4.2, L * 0.82], [Math.PI / 2, 0, 0]), "clear")])], sink: num(a.sink, L * 0.5) };
});
/** What the arthroscope sees: a wide round picture, the lamp at the eye. */
export const inScope = (size: number, eye: V3, aim: V3, o: { up?: V3; fov?: number } = {}): Pick<FieldSpec, "view" | "size" | "camera" | "down" | "limb" | "drape"> => ({ view: "scope", size, limb: true, camera: { at: eye, target: aim, up: o.up ?? [0, 1, 0], fov: o.fov ?? 62 }, down: [0, -1, 0], drape: { shape: "none", w: 1, h: 1, z: 0 } });
/** The lining of a joint blown up with water, seen from inside: `room` is the space, open round the bones. */
export const lined = (room: Sdf, lo: V3, hi: V3, h: number, o: { thick?: number; kind?: string; seed?: number; id?: string; name?: [string, string]; bare?: Sdf } = {}): VolSpec => ({ id: o.id ?? "lining", name: n(...(o.name ?? ["the joint lining", "关节滑膜"] as [string, string])), solid: rough((x, y, z) => { const r = room(x, y, z); return Math.max(-r, r - (o.thick ?? h * 3.4)); }, 1.3, 6, o.seed ?? 5, 3), lo, hi, h, moves: 0.4, still: true, layers: [...(o.bare ? [{ kind: "limb-ligament", in: o.bare }] : []), { kind: o.kind ?? "limb-lining" }] });

/** Overgrown lining along a line: a low swollen bed with villi of every length on it. `r` how thick, `k` how many, `up` the way they hang. */
export const fronds = (pts: V3[], r: number, k: number, up: V3, seed = 0): Sdf => {
  const c = new Curve(pts, 8), R = (i: number): number => { const s = Math.sin(i * 127.1 + seed * 31.7) * 43758.5453; return s - Math.floor(s); }, U = norm(up), groups: Sdf[] = [], box: V3[] = [];
  for (let g = 0; g * 12 < k; g++) {
    const v: Sdf[] = [], mid = c.at(Math.min(1, (g * 12 + 6) / k));
    for (let i = g * 12; i < Math.min(k, g * 12 + 12); i++) { const u = (i + R(i)) / k, l = norm(cross(c.tangent(u), U)), side = (R(i + 0.3) - 0.5) * 2, len = r * (0.5 + 1.9 * R(i + 0.6) ** 1.7), w = r * (0.17 + 0.17 * R(i + 0.8)), q = add(c.at(u), add(mul(l, side * r * 1.1), mul(U, r * 0.3))), m = add(q, add(mul(U, len * 0.55), mul(l, side * len * 0.25))), e = add(m, add(mul(U, len * 0.5), add(mul(l, (R(i + 0.9) - 0.5) * len * 0.7), mul(c.tangent(u), (R(i + 0.45) - 0.5) * len * 0.8)))); v.push(capsule(q, m, w * 1.5, w), capsule(m, e, w, w * 1.15)); }
    const all = blend(r * 0.22, ...v), near = r * 4.4 + c.length * 7 / k; groups.push((x, y, z) => { const d = Math.hypot(x - mid[0], y - mid[1], z - mid[2]) - near; return d > r ? d : all(x, y, z); }); box.push(mid);
  }
  return rough(blend(r * 0.4, limbTube(pts, r * 0.85), union(...groups)), r * 0.2, r * 0.8, seed + 2);
};

/** The right ankle through the scope, from in front: the inner side to the right of the picture, talus below, tibia above. The water holds the talus `gap` mm down. */
export const AJ: Frame = { o: [0, 0, 0], e: [[-1, 0, 0], [0, 1, 0], [0, 0, 1]] };
export const ankleRoom: Sdf = blend(7, ellipsoid([0, -4, 17], [23, 15, 15]), ellipsoid([-19, -10, 10], [8, 15, 14]), ellipsoid([20, -12, 10], [8, 15, 14]), ellipsoid([0, -20, 25], [18, 10, 11]), capsule([0, 0, 22], [-3, 8, 62], 16, 31));
export const ankleInside = (o: { tibia: Sdf; talus: Sdf; gap?: number; worn?: Sdf; tibLayers?: VolSpec["layers"]; talLayers?: VolSpec["layers"] }): VolSpec[] => {
  const g = o.gap ?? 2.4, clip = { lo: [-31, -40, -14] as V3, hi: [32, 20, 34] as V3 }, tal: Sdf = (x, y, z) => o.talus(x, y + g, z), f = lay(AJ, o.tibia), t = lay(AJ, tal), fb = lay(AJ, fibulaLow);
  const glide: Sdf = (x, y, z) => Math.max(Math.hypot(y + 21.5 + g, z) - 21.6, Math.abs(x) - 14.8, -26 - y);
  return [
    lined(lay(AJ, ankleRoom), [-36, -40, -8], [36, 27, 45], 1.05),
    { id: "tibia", name: n("the front edge of the tibia", "胫骨前缘"), solid: f, ...boxed(AJ, [-28, -20, -14], [20, 18, 24], clip), h: 0.58, moves: 0, layers: o.tibLayers ?? [{ kind: "limb-gristle", in: lay(AJ, both((x, y, z) => -o.tibia(x, y, z) - 1.6, grow(roof, 1.7))) }, { kind: "periosteum", to: 0.6 }, { kind: "limb-bone", to: 1.6 }, { kind: "cancellous" }] },
    { id: "fibula", name: n("the outer ankle", "外踝"), solid: fb, ...boxed(AJ, [15, -32, -14], [34, 14, 14], clip), h: 0.75, moves: 0, still: true, layers: [{ kind: "limb-gristle", in: lay(AJ, (x) => x - 21) }, { kind: "periosteum" }] },
    { id: "talus", name: n("the talus", "距骨"), solid: t, ...boxed(AJ, [-17, -40, -12], [17, -2, 42], { lo: clip.lo, hi: [32, 20, 42] }), h: 0.5, moves: 0, layers: o.talLayers ?? [...(o.worn ? [{ kind: "limb-worn", in: lay(AJ, both((x, y, z) => -tal(x, y, z) - 1.5, (x, y, z) => o.worn!(x, y + g, z))) }] : []), { kind: "limb-gristle", in: lay(AJ, both((x, y, z) => -tal(x, y, z) - 1.7, glide)) }, { kind: "periosteum", to: 0.6 }, { kind: "limb-bone", to: 1.5 }, { kind: "cancellous" }] },
  ];
};
/** The front of the right ankle from outside, for the portals: the leg up the picture, the foot towards the eye. `cuts` in the ankle's frame (outwards, up). */
export const PF: Frame = (() => { const c = Math.cos(0.62), s = Math.sin(0.62); return { o: [0, 6, -34], e: [[-1, 0, 0], [0, c, s], [0, -s, c]] } as Frame; })();
export function anklePortals(cuts: { id: string; name: [string, string]; at: [number, number] }[], o: { scopeIn: number } = { scopeIn: 0 }): { spec: FieldSpec; sewn: (id: string) => (t: Theatre) => void } {
  const s0 = lay(PF, footSkin(0)), cords = lay(PF, blend(3, limbTube([[-7, 90, 24], [-9, 20, 27], [-13, -14, 32], [-19, -34, 52]], 4.4), limbTube([[5, 90, 22], [6, 18, 25], [7, -14, 31], [12, -34, 60]], 5))), solid = blend(5, s0, cords), out = norm(way(PF, [0, 0.1, 1]));
  const limb: Limb = { solid: baked(solid, [-62, -100, -100], [62, 96, 60], 2), lo: [-60, -92, -96], hi: [60, 92, 50], h: 1.7, fat: 4, deep: [{ kind: "limb-retinaculum", t: 1.1 }, { kind: "tendon", t: 1.6 }], c: [0, 0], long: 10, wide: 8, floor: () => -40 };
  const S = skinOf(limb), skin: Sdf = limb.solid, on = (l: number, u: number): V3 => onto(solid, at(PF, [l, u, 90]), way(PF, [0, 0, -1]), 90);
  const lean = (p: V3, k: number): V3 => norm(add(out, [k * 0.42, 0.12, 0]));
  return {
    spec: {
      ...camera(140, { target: [0, -2, -8], tilt: 0.02 }), volumes: [S.shut],
      slits: cuts.map((q): SlitSpec => { const p = on(...q.at), u = way(PF, [0, 1, 0]); return { id: q.id, name: n(...q.name), path: [-3.4, 0, 3.4].map((k) => onto(solid, add(mad(p, u, k), mul(out, 6)), mul(out, -1), 20)), out, depth: 5, max: 4.4, in: ["skin"], spring: 0.4, thread: "nylon" }; }),
      props: [sheetAt(-100, 160), sleeveAt("sleeve", at(PF, [0, 96, -14]), way(PF, [0, 1, 0]), 46, { length: 120, r1: 62 }),
        { id: "ink", name: n("the line of the nerve", "腓浅神经走行标记"), model: "limb-ink", at: [0, 0, 0], size: 0.6, args: { along: [[17, 62], [14, 34], [11, 8], [8, -10]].map(([l, u]) => mad(on(l, u), out, 0.2)), out } },
        ...cuts.map((q, i): PropSpec => { const p = on(...q.at), d = lean(p, i === o.scopeIn ? (q.at[0] > 0 ? -1 : 1) : (q.at[0] > 0 ? -1 : 1)); return { id: `tube-${q.id}`, name: i === o.scopeIn ? n("the arthroscope in its sheath", "关节镜与镜鞘") : n("the working cannula", "工作套管"), model: "limb-scope", at: mad(p, d, -16), dir: d, up: way(PF, [0, 1, 0]), size: i === o.scopeIn ? 5 : 5.4, args: { length: 74, cannula: i !== o.scopeIn } }; })],
      spots: { ...Object.fromEntries(cuts.map((q) => [`at-${q.id}`, on(...q.at)])), nerve: on(12, 16), calf: on(0, 60), foot: on(2, -24), mid: on(0, 0), press: onto(skin, [0, -20, 60], [0, 0, -1]) },
      lo: [-60, -92, -100], hi: [60, 92, 54], drape: { shape: "none", w: 1, h: 1, z: 0 },
    },
    sewn: (id) => sewn({ ...limb }, id),
  };
}

/* ================ bone from the iliac crest ================ */

addTissue("limb-honey", "gel", { a: [0.62, 0.47, 0.16], b: [0.76, 0.62, 0.28], under: [0.95, 0.75, 0.3], thin: 0.9, rough: 0.12, wet: 1, ooze: 0, hard: "soft", kPa: 1, mu: 0.02 });
addTissue("limb-crumb", "cancellous", { a: [0.58, 0.34, 0.22], b: [0.74, 0.60, 0.42], c: [0.36, 0.05, 0.035], pattern: 3, size: 1.5, relief: [0.22, 0.26, 0.10], ooze: 0.2 });
addTool("limb-bonecutter", "osteotome", "Bone cutter", "咬骨剪", { model: "rongeur" });
addTool("limb-sharp", "curette", "Cobb elevator", "骨膜剥离器", { work: "blunt", model: "elevator", r: 3 });
/** The right crest from its outer side: x forwards (the front spine at 62), y inwards, z out of the body. */
const CREST: V3[] = [[64, -7, -21], [57, -5, -11], [42, 0, -5], [22, 4, -1.5], [0, 5, 0], [-24, 2, -1], [-50, -5, -6], [-84, -16, -19], [-124, -30, -40]];
const along = (k: 1 | 2) => { const c = new Curve(CREST, 10), q = Array.from({ length: 160 }, (_, i) => c.at(i / 159)); return (x: number): number => { let i = 0; while (i < 158 && q[i + 1][0] > x) i++; const a = q[i], b = q[i + 1], t = clamp((x - a[0]) / (b[0] - a[0] || 1), 0, 1); return a[k] + (b[k] - a[k]) * t; }; };
const crestY = along(1), crestZ = along(2);
export const ilium: Sdf = rough(blend(6, limbTube(CREST, (u) => 6.6 + 2.4 * Math.exp(-(((u - 0.34) / 0.13) ** 2)) + 1.6 * Math.exp(-((u / 0.07) ** 2)), 30),
  (x, y, z) => { const d = crestZ(x) - z; return Math.max(Math.abs(y - crestY(x) + 0.16 * d - 0.0022 * d * d) - (6.4 - 0.03 * Math.min(90, Math.max(0, d))), -d - 1, x - 60 - 0.35 * d, -100 - z); }), 0.4, 7, 5);
/** The block of bone taken: `BLOCK` its middle (well behind the front spine), 22 mm along the crest and 15 deep. */
const BLOCK: V3 = [-4, crestY(-4), -5], blockAt: Sdf = (x, y, z) => box([BLOCK[0], BLOCK[1], -4], [11, 14, 12.5], 0.6)(x, y, z);
const flank: Sdf = (x, y, z) => { const b = 14.6 + 3.2 * Math.exp(-(((y - 2 + 0.0016 * x * x) / 13) ** 2)) + 2.6 * Math.exp(-(((x - 62) / 13) ** 2) - (((y + 6) / 12) ** 2)) + (x > 0 ? -0.0011 * x * x : -0.0016 * x * x) - (y < 0 ? 0.0052 * y * y : 0.0016 * y * y - 0.05 * y), g = Math.hypot(1, y < 0 ? 0.0104 * y : 0.05 - 0.0032 * y); return (z - b) / g; };
export interface Crest { field: () => FieldSpec; bench: () => FieldSpec; take: (o: { in?: string }) => Goal[]; close: (o: { in?: string }) => Goal[] }
/** Bone from the right iliac crest: opened, stripped under the periosteum, a block cut with the osteotome, more spongy bone if `chips`, and the block broken up at the side table. */
export function crestGraft(o: { chips?: boolean; name?: string; bench?: string } = {}): Crest {
  const me = o.name ?? "crest", table = o.bench ?? "bench";
  const limb: Limb = { solid: flank, lo: [-78, -62, -66], hi: [78, 62, 20], h: 1.5, fat: 10, c: [-2, 4], long: 53, wide: 31, turn: 0.10, cutLong: 0.94, max: 15, depth: 12, floor: (x, y) => crestZ(x) - 15 - 0.05 * Math.abs(y), room: grow(ilium, 1.6), name: ["the skin over the iliac crest", "髂嵴表面皮肤"], slit: ["the incision along the iliac crest, 5 cm", "髂嵴切口（约5 cm）"] };
  const S = skinOf(limb), m = mouth(limb), cuff = both(cut(grow(ilium, 2.3), grow(ilium, 0.15)), (x, y, z) => Math.max(m(x, y) - 2, crestZ(x) - 19 - z)), box1 = { lo: [-34, -16, -26] as V3, hi: [30, 26, 14] as V3 };
  const hole = both(rough(ellipsoid([BLOCK[0], BLOCK[1] + 2, -17], [15, 4.4, 11]), 1, 4, 3), grow(ilium, -1.6));
  const on = (x: number): V3 => onto(ilium, [x, crestY(x), 30], [0, 0, -1]);
  return {
    field: () => ({
      ...camera(112, { target: [0, 1, 0], tilt: 0.20 }),
      volumes: [S.shut, S.held,
        { id: "ilium", name: n("the iliac crest", "髂嵴"), solid: ilium, lo: [-44, -26, -52], hi: [44, 26, 12], h: 0.82, moves: 0, layers: boneIn(ilium, 1.7, { film: 0 }) },
        { id: "cuff", name: n("the fascia and periosteum over the crest", "髂嵴表面筋膜与骨膜"), solid: rough(cuff, 0.2, 3, 5), ...box1, h: 0.7, moves: 0.3, fibre: [1, 0.1, 0], hidden: true, layers: [{ kind: "muscle", in: (x, y, z) => crestZ(x) - 11 - z + Math.sin(x * 0.6) + 0.02 * y }, { kind: "limb-ligament" }] }],
      tubes: [{ id: "lfcn", name: n("the nerve to the skin of the thigh, inside the front spine", "股外侧皮神经（髂前上棘内下方）"), kind: "nerve", pts: [[30, 40, -26], [48, 20, -16], [58, 8, -8], [66, -8, -6], [82, -28, -10]], r: 1.6, critical: true, hidden: true, moves: 0.3 }],
      slits: [S.slit, { id: "peri", name: n("the periosteum along the middle of the crest", "髂嵴中线骨膜"), path: [-23, -12, 0, 11, 21].map((x) => mad(on(x - 1), [0, 0, 1], 3)), out: [0, 0, 1], depth: 4.4, max: 7, in: ["cuff"], spring: 0.2, thread: "vicryl" }],
      regions: { cuff: { in: "cuff", region: (x, y, z) => crestZ(x) - 13 - z + 0 * y, ...box1, name: n("the bare crest, both sides, under the periosteum", "骨膜下显露髂嵴内外板") }, chips: { in: "ilium", region: hole, lo: [-24, -8, -30], hi: [16, 18, -4], name: n("spongy bone between the two tables", "内外板间松质骨") } },
      margins: [{ id: "block", in: "ilium", region: blockAt, lo: [-18, -14, -20], hi: [10, 24, 11], width: 0.8, name: n("the column of bone, 4 cm and more behind the front spine", "骨柱（髂前上棘后方约4 cm以上）") }],
      props: [{ id: "g1", model: "limb-gelpi", at: [-15, 3, 13], dir: [0, 0, 1], up: [0, 1, 0], size: 10, args: { w: 27, deep: 15 } }, ...[[[53, -6], [58, -6], [63, -6]], [[58, -12], [58, -6], [58, 0]], [[50, 0], [41, 3], [31, 5]]].map((q, i): PropSpec => ({ id: `ink${i}`, model: "limb-ink", at: [0, 0, 0], size: 0.7, args: { along: q.map(([x, y]) => mad(onto(flank, [x, y, 40], [0, 0, -1]), [0, 0, 1], 0.2)), out: [0, 0, 1] }, shown: true }))],
      spots: { asis: onto(flank, [62, -6, 40], [0, 0, -1]), start: onto(flank, [22, 5, 40], [0, 0, -1]), bed: [BLOCK[0], BLOCK[1], -14], bleed: [BLOCK[0] + 4, BLOCK[1], -13], wound: onto(flank, [0, 4, 40], [0, 0, -1]) },
      lo: [-78, -62, -66], hi: [78, 62, 22], drape: { shape: "round", w: 138, h: 92, z: 14 },
    }),
    bench: () => {
      const B: Frame = { o: [4, -5, 8.5], e: [[1, 0, 0], [0, 0, 1], [0, -1, 0]] }, whole = lay(B, both(ilium, blockAt)), R = (i: number): number => { const s = Math.sin(i * 91.7 + 3) * 43758.5; return s - Math.floor(s); };
      const bits = union(...Array.from({ length: 46 }, (_, i): Sdf => { const a = i * 2.4, r = 2.8 * Math.sqrt(i), c: V3 = [Math.cos(a) * r * 1.15, Math.sin(a) * r * 0.85, 2.4 + R(i) * 1.6 + Math.max(0, 9 - r) * 0.42], d = norm([R(i + 0.1) - 0.5, R(i + 0.2) - 0.5, R(i + 0.3) - 0.4]), w = 1.5 + R(i + 0.4) * 1.3; return both(ellipsoid(c, [w * 1.25, w, w * 1.05]), (x, y, z) => dot(sub([x, y, z], c), d) - w * 0.45); }));
      return {
        ...camera(74, { target: [0, 0, 3], tilt: 0.32 }),
        volumes: [{ id: "piece", name: n("the bone on the side table", "取下的骨柱"), solid: rough(whole, 0.15, 2, 3), ...boxed(B, [-18, -14, -20], [10, 24, 11]), h: 0.55, moves: 0, layers: boneIn(lay(B, ilium), 1.7, { film: 0 }) }, { id: "bits", name: n("the crushed bone", "碎骨颗粒"), solid: rough(bits, 0.35, 1.3, 4), lo: [-26, -20, 0], hi: [26, 20, 12], h: 0.5, moves: 0, still: true, hidden: true, layers: [{ kind: "limb-bone", in: rough(() => 0.2, 2, 2.6, 7) }, { kind: "cancellous" }] }],
        margins: [-0.4].map((x, i) => ({ id: `cut${i}`, in: "piece", region: ((a: number, y: number, z: number): number => (x - a + 0.4 * Math.sin(y * 0.5 + z * 0.4)) * (i ? -1 : 1)) as Sdf, ...boxed(B, [-18, -14, -20], [10, 24, 11]), width: 0.8, name: n("the block, across its middle", "骨柱中部") })),
        props: [sheetAt(-12, 90), { id: "bowl", model: "limb-dish", at: [0, 0, 0], dir: [0, 0, 1], size: 62, shown: true }], spots: { mid: [0, 0, 6], heap: [0, 0, 5] }, lo: [-40, -34, -4], hi: [40, 34, 24], drape: { shape: "none", w: 1, h: 1, z: 0 },
      };
    },
    take: (g) => [
      { do: "look", ...g, spots: ["asis", "start"], s: 0.7, say: n("Feel for the front spine, then mark back from it. The cut stays more than 2 to 3 cm behind it", "触及髂前上棘后向后定位，切口与取骨均位于其后方2～3 cm以上") },
      { do: "cut", slit: "wound", say: n("Cut 5 cm along the crest, through skin and fat", "沿髂嵴作约5 cm切口，切开皮肤、皮下组织"), then: (t) => parted(t, "wound") },
      { do: "open", slit: "wound", then: (t) => held(t, ["cuff", "g1"]) },
      { do: "cut", slit: "peri", tool: "bovie", then: (t) => parted(t, "peri"), say: n("Split the periosteum along the middle of the crest, down to bone", "沿髂嵴中线切开骨膜，直达骨面") },
      { do: "clear", region: "cuff", tool: "limb-sharp", share: 0.6 },
    ],
    close: (g) => [
      { do: "hold", ...g, at: "bed", tool: "swab", s: 1.4, of: n("the bony bed: press until it stops oozing", "取骨区骨面：压迫止血"), then: (t) => t.field.show("g1", false) },
      { do: "stitch", slit: "wound", n: 5, first: (t) => { shut(t, ["cuff", "g1"]); }, then: sewn(limb) },
      { do: "hold", at: "wound", tool: "swab", s: 1.4, of: n("the donor wound: pressure dressing", "供骨区切口：加压包扎") },
    ],
  };
}
/** The strokes that cut the block, lift it, and break it up at the side table. */
export const crestCut = (o: { in?: string; bench: string; chips?: boolean }): Goal[] => [
  { do: "sep", ...(o.in ? { in: o.in } : {}), margin: "block", tool: "osteotome", share: 0.72, say: n("Cut the column out with the osteotome: two cuts across the crest, then along its base", "骨凿截取骨柱：先横断髂嵴两端，再截断基底") },
  { do: "take", margin: "block", tool: "clamp-forceps", then: (t) => bled(t, 6, "bleed") },
  ...(o.chips ? [{ do: "eat", region: "chips", tool: "curette", share: 0.6 } as Goal] : []),
  { do: "sep", in: o.bench, margin: "cut0", tool: "limb-bonecutter", share: 0.7, say: n("At the side table, cut the column in two", "在器械台上将骨柱剪断"), then: (t) => { const q = t.pieceOf("cut0"); q.goal = [-5, 1, 0]; } },
  { do: "hold", at: "mid", tool: "rongeur", s: 2, of: n("the pieces: crush them to fragments of 3 to 5 mm", "骨段：咬碎成3～5 mm颗粒"), then: (t) => { vanish(t, "cut0"); t.field.show("piece", false); t.field.show("bits"); } },
  { do: "hold", at: "heap", tool: "swab", s: 1, of: n("the fragments: a wet gauze over them until they are needed", "碎骨颗粒：湿纱布覆盖备用") },
];
addProp("limb-dish", (S) => ({ parts: [p(lathe([[0, 0], [S * 0.44, 0], [S * 0.5, S * 0.04], [S * 0.56, S * 0.13], [S * 0.585, S * 0.135], [S * 0.585, S * 0.12], [S * 0.52, S * 0.02], [S * 0.45, -S * 0.02], [0, -S * 0.02]], 60, 0.8), "limbTray")] }));
mats.limbTray = { c: [0.17, 0.175, 0.185], metal: 1, rough: 0.5, coat: 0, brush: 0.2 };
mats.limbTube = { c: [0.36, 0.42, 0.46], metal: 0, rough: 0.18, coat: 0.6, alpha: 0.62 };
/** A short clear cannula with a cut end, seen from inside a joint. */
addProp("limb-spout", (S, a) => { const L = num(a.length, S * 5), r = S / 2; return { parts: [p(lathe([[r * 0.8, 0], [r, 0], [r, L], [r * 0.8, L]], 40, 0.6), "limbTube"), p(put(ringOf(r, r * 0.06, 40), [0, 0, S * 0.8]), "black"), p(put(ringOf(r, r * 0.06, 40), [0, 0, S * 1.6]), "black")], sink: S }; });
addTissue("limb-allo", "cancellous", { a: [0.62, 0.55, 0.42], b: [0.76, 0.70, 0.58], pattern: 1, size: 1.4, relief: [0.22, 0.26, 0.10], ooze: 0 });
addTissue("limb-eggshell", "bone", { a: [0.46, 0.29, 0.235], b: [0.64, 0.50, 0.40], under: [0.5, 0.12, 0.10], thin: 0.4, vessels: 0.8, sheet: 14, relief: [0.05, 0.08, 0.05] });
addTissue("limb-rawbone", "cancellous", { a: [0.50, 0.17, 0.11], b: [0.70, 0.54, 0.38], pattern: 1, size: 0.9, relief: [0.14, 0.18, 0.08], ooze: 1.4 });
addTissue("limb-abc", "clot", { a: [0.20, 0.018, 0.018], b: [0.42, 0.06, 0.045], pattern: 1, size: 3.4, relief: [0.30, 0.20, 0.10], ooze: 1.4 });
addTissue("limb-sutured", "skin", { a: [0.60, 0.40, 0.33], b: [0.69, 0.49, 0.41], size: 2, relief: [0.08, 0.05, 0.02], rough: 0.42 });
addTool("limb-impactor", "packer", "Bone impactor", "植骨打压器", { model: "driver" });
addTissue("limb-knit", "gel", { a: [0.44, 0.45, 0.44], b: [0.58, 0.59, 0.575], c: [0.40, 0.40, 0.39], under: [0.6, 0.58, 0.54], thin: 0.2, vessels: 0, pattern: 2, size: 7, relief: [0.05, 0.05, 0.10], rough: 1, wet: 0, ooze: 0, mu: 0.001 });
addTissue("limb-towel", "gel", { c: [0.04, 0.17, 0.19], vessels: 0, a: [0.05, 0.20, 0.22], b: [0.09, 0.30, 0.32], under: [0.1, 0.3, 0.3], thin: 0, pattern: 2, size: 4, relief: [0.14, 0.10, 0.05], rough: 1, wet: 0, ooze: 0, mu: 0.001 });
addTool("limb-fineburr", "burr", "Fine burr", "细磨钻", { work: "saw", model: "burr", r: 2.2, takes: ["bone", "tough"] });
addTool("limb-bigcurette", "curette", "Large curette", "大号刮匙", { r: 3.4 });
mats.limbGauze = { c: [0.62, 0.61, 0.58], metal: 0, rough: 0.95, coat: 0, alpha: 1 };
/** A flat dressing taped down. `S` long, `w` how much longer than wide. */
addProp("limb-dress", (S, a) => { const w = S / num(a.w, 1.6), f = (x: number, y: number): number => 1.5 + S * 0.012 * noise3(x / (S * 0.1), y / (S * 0.1), 2) - 0.004 * (y * y) / Math.max(1, S * 0.02); return { parts: [p(sheet((u, v) => { const x = (u - 0.5) * S, y = (v - 0.5) * w; return [x, y, f(x, y)]; }, 40, 30), "limbGauze")] }; });

/* ================ the shoulder ================ */

/** The shoulder in its own frame: outwards, up, forwards; its origin the middle of the head of the humerus. A right one is a mirrored frame. */
const squash = (a: Sdf, k: number, c: number): Sdf => (x, y, z) => a(x, c + (y - c) * k, z) / (1 + (k - 1) * 0.55);
export const SOCKET: V3 = [-28, 0, -3];
export const clavicle: Sdf = rough(blend(7, limbTube([[-160, 24, 22], [-112, 36, 24], [-72, 42, 8], [-36, 42, -7], [-16, 41, -11]], 6.3), squash(limbTube([[-40, 41, -6], [-20, 41, -10], [-1, 41, -12]], (u) => 7 + 3.6 * u), 1.7, 41)), 0.35, 6, 4);
export const acromion: Sdf = rough(cut(blend(6, squash(limbTube([[0, 38, -44], [19, 39, -37], [28, 39, -18], [24, 39, 1]], (u) => 12 + 1.5 * Math.sin(u * 6)), 2.7, 39), squash(ellipsoid([15, 39.5, -14], [9, 14, 13]), 1.2, 39), limbTube([[-110, 4, -56], [-70, 18, -54], [-34, 30, -50], [4, 37, -43]], (u) => 6.4 + 0.8 * u)), grow(clavicle, 2), 1), 0.35, 6, 6);
export const coracoid: Sdf = rough(blend(6, limbTube([[-39, 12, -5], [-41, 22, 0], [-42, 31, 11], [-36, 32.5, 24], [-28, 28, 34]], (u) => 8.6 - 2.2 * u), ellipsoid([-28, 27.5, 34.5], [6.4, 5.6, 5.6])), 0.3, 5, 7);
export const glenoid: Sdf = rough(cut(blend(6, ellipsoid([-31, 0, -3], [10, 19.5, 13.5]), limbTube([[-34, 1, -4], [-46, -2, -10], [-66, -10, -20]], (u) => 14 - 4 * u), squash(ellipsoid([-34, 14, -4], [9, 11, 11]), 1, 14)), sphere([2.4, 0, 0], 28.4), 0.8), 0.25, 5, 8);
export const scapulaBlade: Sdf = rough(blend(5, limbTube([[-44, -12, -8], [-60, -50, -16], [-84, -96, -20]], 5.5), limbTube([[-52, 24, -10], [-86, 34, -30], [-112, 30, -44]], 3.6), limbTube([[-112, 32, -46], [-112, -30, -44], [-86, -100, -24]], 3.6), (x, y, z) => Math.max(Math.abs(z + 12 - 0.34 * (x + 44)) * 0.94 - 1.7, x + 46, -114 - x, y - 32, -104 - y - 0.0 * x, (-(x + 86) * 0.9 - (y + 100) * 0.0) * 0 - 1, (x + 66) * 0.8 + (y + 40) * -0.5 - 32)), 0.3, 7, 5);
export const humerusHead: Sdf = rough(blend(7, sphere([0, 0, 0], 23.6), limbTube([[8, -12, -2], [14, -30, -3], [17, -70, -5], [18, -190, -5]], (u) => 18.5 - 6 * smooth(0, 0.22, u)), ellipsoid([21, 4, -4], [9.5, 15, 15.5]), ellipsoid([9, -5, 18.5], [6.6, 11, 7])), 0.3, 6, 9);
export const headCap: Sdf = (x, y, z) => Math.max(Math.hypot(x, y, z) - 25.5, x * 0.72 - y * 0.55 - z * 0.1 - 7);
addTissue("limb-pale", "tendon", { a: [0.52, 0.43, 0.355], b: [0.67, 0.585, 0.495], c: [0.50, 0.10, 0.08], vessels: 0.45, sheet: 11, size: 1.1, relief: [0.03, 0.07, 0.04], kPa: 500 });
addTissue("limb-bursa", "synovium", { a: [0.54, 0.30, 0.22], b: [0.66, 0.46, 0.36], vessels: 0.8, sheet: 15, size: 3, relief: [0.10, 0.10, 0.05], ooze: 0.3 });
addTissue("limb-shrunk", "synovium", { a: [0.46, 0.30, 0.20], b: [0.64, 0.49, 0.36], vessels: 0, pattern: 0, size: 0.8, relief: [0.10, 0.14, 0.10] });
addTool("limb-fineshaver", "shaver", "Shaver, 3.5 mm", "3.5 mm刨削刀", { r: 1.9 });
addTool("limb-rfpoint", "probe", "Plasma wand", "等离子射频刀头", { model: "rf-wand" });
