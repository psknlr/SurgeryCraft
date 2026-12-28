/**
 * The head opened, as the surgeon sees it: scalp with its flap turned back, skull with diploe, dura with its vessels, brain with
 * gyri and sulci under the arachnoid; and the ear: mastoid, facial nerve, middle ear, cochlea.
 * The vault is a dome: the outer table is z = 0 at the middle of the picture, +z the way out. `d` is the depth under the outer
 * table (mm): the scalp lies at d < 0, the bone from 0 to `BONE`, dura below it, brain below that.
 */
import type { FieldSpec, MarginSpec, Name, PropSpec, SlitSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3, seeded } from "../core/noise.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { clamp, cross, Curve, dist, mad, norm, smooth, type V3 } from "../core/vec.ts";
import { addProp } from "../view/props.ts";
import { ball, bar, block, join, lathe, plate, put, ringOf, rod, sheet } from "../view/shape.ts";
import type { Shape } from "../view/gl.ts";
import { n } from "../cases/book.ts";
import "./spine.ts"; // its tissues (cortex, scraps, theca, sponge, glue) and tools (micro scissors, Kerrison, fibrin glue) are used here too

export type P2 = [number, number];
export type Flat = (x: number, y: number) => number;

/* ---------------- tissues and instruments ---------------- */

addTissue("galea", "fascia", { pattern: 0, a: [0.50, 0.235, 0.18], b: [0.61, 0.36, 0.28], c: [0.40, 0.03, 0.03], under: [0.8, 0.25, 0.16], thin: 0.45, vessels: 0.85, sheet: 34, size: 2.4, relief: [0.06, 0.07, 0.03], rough: 0.36, wet: 1, ooze: 0.8 });
addTissue("skullbone", "bone", { a: [0.52, 0.405, 0.28], b: [0.65, 0.545, 0.41], c: [0.42, 0.08, 0.05], vessels: 0.22, sheet: 13, relief: [0.03, 0.05, 0.05], size: 5, wet: 0.75 });
addTissue("healed", "bone", { a: [0.42, 0.20, 0.15], b: [0.58, 0.36, 0.28], pattern: 2, size: 1.2, relief: [0.05, 0.09, 0.06], wet: 0.8 });
addTissue("diploe", "cancellous", { a: [0.40, 0.13, 0.075], b: [0.60, 0.36, 0.22], c: [0.26, 0.03, 0.02], size: 0.9, ooze: 3.2 });
addTissue("suture", "bone", { a: [0.25, 0.13, 0.075], b: [0.36, 0.21, 0.13], relief: [0.03, 0.10, 0.08], wet: 0.8 });
addTissue("dura-mater", "dura", { a: [0.50, 0.365, 0.33], b: [0.585, 0.455, 0.41], c: [0.42, 0.035, 0.035], under: [0.62, 0.42, 0.46], thin: 0.5, vessels: 0.7, sheet: 34, size: 1.3, relief: [0.025, 0.035, 0.018], rough: 0.32, wet: 1, hard: "tough", ooze: 0.3 });
addTissue("dura-inner", "dura", { a: [0.50, 0.40, 0.36], b: [0.62, 0.53, 0.49], c: [0.40, 0.05, 0.05], vessels: 0.25, sheet: 40, size: 1.6, relief: [0.02, 0.03, 0.01], rough: 0.24, wet: 1, ooze: 0.2 });
addTissue("gyrus", "brain", { a: [0.455, 0.265, 0.225], b: [0.575, 0.39, 0.335], c: [0.40, 0.024, 0.026], under: [0.85, 0.30, 0.20], thin: 0.5, size: 7, vessels: 1, sheet: 15, relief: [0.035, 0.028, 0.008], rough: 0.27, wet: 1, ooze: 1.4 });
addTissue("oedema", "brain", { a: [0.52, 0.32, 0.25], b: [0.63, 0.445, 0.36], c: [0.44, 0.030, 0.030], thin: 0.6, vessels: 0.8, sheet: 27, relief: [0.03, 0.025, 0.008], rough: 0.24, wet: 1, ooze: 1.4 });
addTissue("whitematter", "white", { a: [0.55, 0.42, 0.33], b: [0.66, 0.55, 0.45], c: [0.42, 0.03, 0.03], vessels: 0.35, sheet: 16, relief: [0.035, 0.05, 0.03], rough: 0.36, wet: 0.95, ooze: 1.1 });
addTissue("gliosis", "white", { a: [0.50, 0.315, 0.225], b: [0.655, 0.51, 0.39], c: [0.40, 0.022, 0.02], size: 3.4, vessels: 1, sheet: 10, relief: [0.07, 0.08, 0.05], rough: 0.32, wet: 1, ooze: 1.6 });
addTissue("pial-artery", "artery", { a: [0.27, 0.030, 0.024], b: [0.42, 0.095, 0.068], under: [0.55, 0.09, 0.06], relief: [0.01, 0.02, 0.01], rough: 0.26 });
addTissue("pial-vein", "vein", { a: [0.115, 0.030, 0.060], b: [0.205, 0.060, 0.095], under: [0.35, 0.06, 0.12], relief: [0.01, 0.02, 0.01], rough: 0.24 });
addTissue("cistern", "cyst", { a: [0.24, 0.155, 0.135], b: [0.37, 0.265, 0.235], c: [0.30, 0.02, 0.025], under: [0.4, 0.2, 0.2], thin: 0.5, vessels: 1, sheet: 11, relief: [0.05, 0.05, 0.02], rough: 0.26, wet: 1, ooze: 0.2 });
addTissue("red-vein", "artery", { a: [0.26, 0.026, 0.028], b: [0.40, 0.080, 0.070], under: [0.55, 0.08, 0.06], relief: [0.03, 0.03, 0.01], rough: 0.24 });
addTissue("dural-artery", "artery", { a: [0.38, 0.055, 0.040], b: [0.52, 0.16, 0.115], under: [0.7, 0.12, 0.08], rough: 0.32 });
addTissue("temporalis", "muscle", { a: [0.29, 0.042, 0.030], b: [0.46, 0.115, 0.075], size: 1.7, relief: [0.07, 0.15, 0.05], vessels: 0.3 });

addTool("raney", "clip", "Scalp clip applier", "头皮夹钳", { model: "clip" });
addTool("perforator", "drill", "Cranial perforator", "颅骨钻", { model: "drill" });
addTool("wax", "swab", "Bone wax on a dissector", "骨蜡", { r: 3, model: "peanut", sound: "scrape" });
addTool("pledget", "swab", "Gelatin sponge under a cottonoid", "明胶海绵与棉片", { r: 2.6, model: "peanut" });
addTool("dura-scissors", "scissors", "Dural scissors", "硬膜剪", { r: 1.2, takes: ["tough"] });
addTool("penfield", "dissector", "Penfield dissector", "神经剥离子", { r: 1.9, model: "micro-dissector" });
addTool("dura-peeler", "elevator", "Fine dural dissector", "硬膜剥离子", { r: 1.7, speed: 9, model: "micro-dissector" });
addTool("ring-scissors", "elevator", "Micro scissors over a fine dissector", "显微剪（剥离子保护下）", { r: 1.2, model: "microscissors", sound: "snip" });
addTool("diamond", "burr", "Diamond burr, with irrigation", "金刚砂磨钻（持续冲水）", { r: 1.9, speed: 11 });
addTool("cutter", "burr", "Cutting burr, with irrigation", "切割磨钻（持续冲水）", { r: 2.4 });
addTool("fine-bipolar", "bipolar", "Fine bipolar, low power", "精细双极（低功率）", { r: 1.2, model: "bipolar" });
addTool("bipolar-cut", "bovie", "Bipolar, then scissors", "双极电凝后剪除", { model: "bipolar", takes: ["tough"], dry: 0.05, r: 1.6 });
addTool("bone-cutter", "saw", "Craniotome", "铣刀", { takes: ["bone"], r: 2.6, speed: 13, sound: "burr", model: "burr" });

/* ---------------- things of the theatre ---------------- */

/** Scalp clips along a cut edge: a run of short plastic C clips. */
addProp("raney", (S, a) => {
  const c = new Curve(a.along as V3[], 12), outs = (a.outs as V3[]) ?? [[0, 0, 1]], k = Math.max(2, Math.round(c.length / (S * 1.02))), o: Shape[] = [];
  const one = join(bar([[-S * 0.50, 0, -S * 0.50], [-S * 0.56, 0, -S * 0.12], [-S * 0.42, 0, S * 0.24], [0, 0, S * 0.38], [S * 0.42, 0, S * 0.24], [S * 0.56, 0, -S * 0.12], [S * 0.50, 0, -S * 0.50]], S * 0.065, { seg: 12, rings: 26, flat: 6.2, up: [0, 1, 0] }), put(block(S * 0.16, S * 0.8, S * 0.16, S * 0.05), [0, 0, S * 0.42]));
  for (let i = 0; i < k; i++) {
    const u = (i + 0.5) / k, p = c.at(u), t = c.tangent(u), w = outs.length > 1 ? outs[Math.min(outs.length - 1, Math.round(u * (outs.length - 1)))] : outs[0], x = norm(cross(t, w)), z = norm(cross(x, t)), pos = new Float32Array(one.pos.length), nor = new Float32Array(one.nor.length);
    for (let j = 0; j < one.pos.length; j += 3) for (let q = 0; q < 3; q++) (pos[j + q] = p[q] + x[q] * one.pos[j] + t[q] * one.pos[j + 1] + z[q] * one.pos[j + 2]), (nor[j + q] = x[q] * one.nor[j] + t[q] * one.nor[j + 1] + z[q] * one.nor[j + 2]);
    o.push({ pos, nor, idx: one.idx });
  }
  return { parts: [{ s: join(...o), m: (a.mat as "blue") ?? "blue" }] };
});
/** A blunt hook with its elastic, holding a flap back. */
addProp("flap-hook", (S) => ({ parts: [{ s: join(bar([[S * 0.1, 0, -S * 0.5], [-S * 0.12, 0, -S * 0.42], [-S * 0.22, 0, -S * 0.1], [0, 0, S * 0.12], [S * 0.9, 0, S * 0.16]], S * 0.055, { seg: 8 }), put(ringOf(S * 0.12, S * 0.05, 18), [S * 1.0, 0, S * 0.16])), m: "steel" }, { s: bar([[S * 1.1, 0, S * 0.16], [S * 3.4, 0, S * 0.1], [S * 7, 0, -S * 0.4]], S * 0.085, { seg: 8 }), m: "yellow" }] }));
/** A round titanium cover for a burr hole, or a small straight plate, with its screws. */
addProp("skull-plate", (S, a) => {
  const t = S * 0.05, hole = (x: number, y: number): Shape => put(join(lathe([[0, S * 0.012], [S * 0.075, S * 0.012], [S * 0.10, 0]], 16)), [x, y, t]), dark = (x: number, y: number): Shape => put(join(block(S * 0.07, S * 0.014, S * 0.006, 0.001), block(S * 0.014, S * 0.07, S * 0.006, 0.001)), [x, y, t + S * 0.014]);
  if (a.kind === "round") { const pts = Array.from({ length: 6 }, (_, i): P2 => [Math.cos(i * 1.047) * S * 0.44, Math.sin(i * 1.047) * S * 0.44]); return { parts: [{ s: join(put(ringOf(S * 0.44, t * 0.9, 40), [0, 0, 0], [0, 0, 0], [1, 1, 0.5]), put(ringOf(S * 0.2, t * 0.8, 30), [0, 0, S * 0.03], [0, 0, 0], [1, 1, 0.5]), ...pts.map(([x, y]) => bar([[x * 0.45, y * 0.45, S * 0.03], [x, y, 0]], t, { seg: 8, flat: 0.5 })), ...pts.map(([x, y]) => put(rod(S * 0.13, -t * 0.4, t, 18), [x, y, 0]))), m: "titanium" }, { s: join(...pts.map(([x, y]) => hole(x, y))), m: "satin" }, { s: join(...pts.map(([x, y]) => dark(x, y))), m: "black" }], sink: S * 0.4 }; }
  const xs = [-0.375, -0.125, 0.125, 0.375].map((k) => k * S);
  return { parts: [{ s: join(bar([[-S * 0.42, 0, 0], [S * 0.42, 0, 0]], S * 0.07, { seg: 10, flat: 0.4, up: [0, 0, 1] }), ...xs.map((x) => put(rod(S * 0.115, -t * 0.6, t, 20), [x, 0, 0]))), m: "titanium" }, { s: join(...xs.map((x) => hole(x, 0))), m: "satin" }, { s: join(...xs.map((x) => dark(x, 0))), m: "black" }], sink: S * 0.4 };
});
/** Titanium mesh pressed to the curve of the skull: rings joined by short bridges, with screws round its edge. `rx`, `ry`: the curve. */
addProp("skull-mesh", (S, a) => {
  const h = (a.height as number) ?? S, Rx = (a.rx as number) ?? 80, Ry = (a.ry as number) ?? 80, g = (a.pitch as number) ?? 4.4, o: Shape[] = [], screws: P2[] = [], inside = (x: number, y: number): number => ((Math.abs(x / (S / 2)) ** 3 + Math.abs(y / (h / 2)) ** 3) ** (1 / 3) - 1) * Math.min(S, h) * 0.5, z = (x: number, y: number): number => -(x * x) / (2 * Rx) - (y * y) / (2 * Ry);
  const lay = (s: Shape, x: number, y: number): Shape => put(s, [x, y, z(x, y)], [Math.atan(y / Ry) * -1, Math.atan(x / Rx), 0]);
  const ring = ringOf(g * 0.34, g * 0.085, 14), bridge = put(block(g * 0.42, g * 0.16, g * 0.13, g * 0.03), [g * 0.5, 0, 0]);
  for (let j = -Math.ceil(h / g); j <= Math.ceil(h / g); j++) for (let i = -Math.ceil(S / g); i <= Math.ceil(S / g); i++) {
    const x = (i + (j & 1 ? 0.5 : 0)) * g, y = j * g * 0.866, d = inside(x, y);
    if (d > -g * 0.3) continue;
    o.push(lay(join(ring, bridge, put(bridge, [0, 0, 0], [0, 0, 1.047]), put(bridge, [0, 0, 0], [0, 0, 2.094])), x, y));
  }
  for (let i = 0; i < 10; i++) { const t = i * 0.628 + 0.2, c = Math.cos(t), s = Math.sin(t), r = (Math.abs(c / (S / 2)) ** 3 + Math.abs(s / (h / 2)) ** 3) ** (-1 / 3) - g * 0.9; screws.push([c * r, s * r]); }
  return { parts: [{ s: join(...o), m: "titanium" }, ...(a.screws === false ? [] : [{ s: join(...screws.map(([x, y]) => lay(lathe([[0, 0.75], [1.1, 0.75], [1.7, 0.1], [1.7, -0.2]], 18), x, y))), m: "satin" as const }, { s: join(...screws.map(([x, y]) => lay(join(put(block(1.3, 0.3, 0.1, 0.01), [0, 0, 0.78]), put(block(0.3, 1.3, 0.1, 0.01), [0, 0, 0.78])), x, y))), m: "black" as const }])], sink: 16 };
});
/** A cottonoid: a wet white strip with its marker thread running out of the field. */
addProp("patty", (S, a) => {
  const w = S, h = (a.h as number) ?? S * 0.42, seed = (a.seed as number) ?? 1, out = (a.out as V3) ?? [S * 2.4, S * 1.2, S * 0.9], bow = (a.bow as number) ?? 0.02;
  const f = (u: number, v: number): V3 => { const x = (u - 0.5) * w, y = (v - 0.5) * h; return [x, y, S * 0.045 + 0.05 * S * noise3(x * 5 / S + seed, y * 5 / S, seed) + 0.018 * S * noise3(x * 17 / S + seed, y * 17 / S, seed) - bow * x * x / S * 10 * 0.1]; };
  return { parts: [{ s: join(sheet(f, 22, 12), sheet((u, v) => { const p = f(1 - u, v); return [p[0], p[1], p[2] - S * 0.05]; }, 22, 12), ...([0, 1] as const).flatMap((k) => [sheet((u, v) => { const p = f(k ? u : 1 - u, k); return [p[0], p[1], p[2] - S * 0.05 * v]; }, 22, 1), sheet((u, v) => { const p = f(k, k ? 1 - u : u); return [p[0], p[1], p[2] - S * 0.05 * v]; }, 12, 1)])), m: "white" }, { s: bar([[-w * 0.4, 0, S * 0.05], [0, h * 0.05, S * 0.055], [w * 0.45, 0, S * 0.05]], S * 0.012, { seg: 6 }), m: "blue" }, { s: bar([[w * 0.4, 0, S * 0.05], [w * 0.7, h * 0.3, S * 0.2], [out[0] * 0.6, out[1] * 0.6, out[2] * 0.9], out], S * 0.012, { seg: 6 }), m: "black" }] };
});
/** A malleable brain spatula: blunt tip at the origin, its blade up +z and away along `to`. */
addProp("spatula", (S, a) => {
  const to = (a.to as V3) ?? [0, S * 4, S * 3], up = norm(to), c: V3[] = [[0, 0, -S * 0.2], [0, 0, S * 0.5], [to[0] * 0.12, to[1] * 0.12, S * 1.1], [to[0] * 0.45, to[1] * 0.45, to[2] * 0.62 + S * 0.3], to];
  const w: V3 = Math.abs(up[1]) > Math.abs(up[0]) ? [1, 0, 0] : [0, 1, 0];
  return { parts: [{ s: bar(c, (u) => S * 0.5 * Math.min(1, 0.45 + u * 9), { seg: 18, rings: 60, flat: 0.09, up: cross(w, [0, 0, 1]) }), m: "steel" }] };
});
/** Stitches that hold the dura up to the bone: short threads over the edge, each tied. `along`: pairs of places (dura, bone). */
addProp("hitch", (r, a) => { const p = a.along as V3[], o: Shape[] = []; for (let i = 0; i + 1 < p.length; i += 2) { const q = p[i], b = p[i + 1], m: V3 = [(q[0] + b[0]) / 2, (q[1] + b[1]) / 2, Math.max(q[2], b[2]) + r * 3]; o.push(bar([q, [q[0], q[1], q[2] + r * 2], m, b], r, { seg: 6, rings: 14 }), put(ball(r * 2.1, 8), q), bar([q, [q[0] + r * 4, q[1] + r * 5, q[2] + r * 7], [q[0] + r * 3, q[1] + r * 9, q[2] + r * 10]], r * 0.8, { seg: 5, rings: 8 })); } return { parts: [{ s: join(...o), m: (a.mat as "black") ?? "black" }] }; });
/** The clear skin over the brain: it only shows by its shine. `grid`: rows of points over it. */
addProp("arachnoid", (_S, a) => { const p = a.grid as V3[], k = a.k as number, at = (u: number, v: number): V3 => p[Math.round(u * (k - 1)) + k * Math.round(v * (k - 1))]; return { parts: [{ s: sheet(at, k - 1, k - 1), m: "cornea" }] }; });
/** Several threads, each a run of `n` points of `along`. */
addProp("threads", (r, a) => { const p = a.along as V3[], k = (a.n as number) ?? 3, o: Shape[] = []; for (let i = 0; i + k <= p.length; i += k) o.push(bar(p.slice(i, i + k), r, { seg: 6, rings: k * 5 })); return { parts: [{ s: join(...o), m: (a.mat as "black") ?? "black" }] }; });

/* ---------------- the dome ---------------- */

export const BONE = 6.8, DURA = 1.35, PIA = BONE + 0.3 + DURA + 0.5, SCALP = 6.4;
export interface Dome {
  z: Flat;
  /** Depth under the outer table. */
  d(x: number, y: number, z: number): number;
  /** The place `d` mm under (x, y) of the outer table, and the way out there. */
  at(x: number, y: number, d?: number): V3;
  up(x: number, y: number): V3;
  rx: number;
  ry: number;
}
export function dome(rx = 78, ry = 84, cx = 0, cy = 0): Dome {
  const z: Flat = (x, y) => -((x - cx) ** 2) / (2 * rx) - (y - cy) ** 2 / (2 * ry), s: Flat = (x, y) => Math.sqrt(1 + ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2);
  const up = (x: number, y: number): V3 => norm([(x - cx) / rx, (y - cy) / ry, 1]);
  return { rx, ry, z, up, d: (x, y, zz) => (z(x, y) - zz) / s(x, y), at: (x, y, d = 0) => mad([x, y, z(x, y)], up(x, y), -d) };
}

/** Any other bony surface, given by its height. */
export function land(z: Flat): Dome {
  const e = 0.6, g: Flat[] = [(x, y) => (z(x + e, y) - z(x - e, y)) / (2 * e), (x, y) => (z(x, y + e) - z(x, y - e)) / (2 * e)], up = (x: number, y: number): V3 => norm([-g[0](x, y), -g[1](x, y), 1]);
  return { rx: 50, ry: 50, z, up, d: (x, y, zz) => (z(x, y) - zz) / Math.sqrt(1 + g[0](x, y) ** 2 + g[1](x, y) ** 2), at: (x, y, d = 0) => mad([x, y, z(x, y)], up(x, y), -d) };
}

/** Distance to the edge of a closed outline (negative inside). */
export function outline(pts: P2[], smoothIt = true): Flat {
  const c = smoothIt ? new Curve([...pts, pts[0]].map(([x, y]): V3 => [x, y, 0]), 6).spaced(Math.max(24, pts.length * 6)).map((p): P2 => [p[0], p[1]]) : pts, m = c.length;
  const exact: Flat = (x, y) => {
    let d = 1e9, inn = false;
    for (let i = 0, j = m - 1; i < m; j = i++) {
      const [ax, ay] = c[j], [bx, by] = c[i], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey || 1), 0, 1), qx = wx - ex * t, qy = wy - ey * t;
      d = Math.min(d, qx * qx + qy * qy);
      if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inn = !inn;
    }
    return inn ? -Math.sqrt(d) : Math.sqrt(d);
  };
  const xs = c.map((p) => p[0]), ys = c.map((p) => p[1]);
  return sheeted(exact, [Math.min(...xs) - 9, Math.min(...ys) - 9], [Math.max(...xs) + 9, Math.max(...ys) + 9], 0.6);
}
/** A flat map worked out once on a grid; past its edge, worked out afresh. */
export function sheeted(f: Flat, lo: P2, hi: P2, h: number): Flat {
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1;
  let g: Float32Array | null = null;
  return (x, y) => {
    const X = (x - lo[0]) / h, Y = (y - lo[1]) / h;
    if (X < 0 || Y < 0 || X >= nx - 1 || Y >= ny - 1) return f(x, y);
    if (!g) { g = new Float32Array(nx * ny); for (let j = 0, i = 0; j < ny; j++) for (let a = 0; a < nx; a++) g[i++] = f(lo[0] + a * h, lo[1] + j * h); }
    const i = X | 0, j = Y | 0, u = X - i, v = Y - j, p = i + nx * j;
    return (g[p] * (1 - u) + g[p + 1] * u) * (1 - v) + (g[p + nx] * (1 - u) + g[p + nx + 1] * u) * v;
  };
}
/** A rounded square-ish opening, `w` × `h`. */
export const pane = (w: number, h: number, c: P2 = [0, 0], p = 3): Flat => (x, y) => ((Math.abs((x - c[0]) / (w / 2)) ** p + Math.abs((y - c[1]) / (h / 2)) ** p) ** (1 / p) - 1) * Math.min(w, h) * 0.5;
/** Points round such an opening, `k` of them, `by` mm further out. */
export const round = (w: number, h: number, k: number, by = 0, c: P2 = [0, 0], p = 3, from = 0): P2[] => Array.from({ length: k }, (_, i) => { const t = from + (i / k) * 2 * Math.PI, a = Math.cos(t), b = Math.sin(t), r = (Math.abs(a / (w / 2)) ** p + Math.abs(b / (h / 2)) ** p) ** (-1 / p) + by; return [c[0] + a * r, c[1] + b * r]; });

/* ---------------- the folds of the brain ---------------- */

/** Winding folds as growth makes them: a field of one wavelength (mm) in which the furrows are the valleys. −1 in a furrow, 1 on a crest. */
export class Folds {
  static readonly G = 168;
  readonly u: Float32Array;
  constructor(readonly wave = 15, seed = 1, readonly s = 0.75, readonly pull: P2 = [0, 0]) {
    const G = Folds.G, N = G * G, sig = wave / s / 5.7, rnd = seeded(seed * 71 + 5);
    let u = new Float32Array(N);
    for (let i = 0; i < N; i++) u[i] = rnd() - 0.5;
    const blur = (a: Float32Array, k: number): Float32Array => {
      const kx = k * (1 + Math.max(0, pull[0])), ky = k * (1 + Math.max(0, pull[1])), go = (src: Float32Array, q: number, dx: number, dy: number): Float32Array => { const R = Math.ceil(q * 2.4), w = Array.from({ length: R + 1 }, (_, i) => Math.exp(-(i * i) / (2 * q * q))), sum = w[0] + 2 * w.slice(1).reduce((x, y) => x + y, 0), o = new Float32Array(N); for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { let t = src[x + G * y] * w[0]; for (let i = 1; i <= R; i++) t += w[i] * (src[((x + dx * i) % G) + G * ((y + dy * i) % G)] + src[((x - dx * i + 9 * G) % G) + G * ((y - dy * i + 9 * G) % G)]); o[x + G * y] = t / sum; } return o; };
      return go(go(a, kx, 1, 0), ky, 0, 1);
    };
    for (let it = 0; it < 14; it++) {
      const a = blur(u, sig), b = blur(u, sig * 1.6), o = new Float32Array(N);
      let m = 0;
      for (let i = 0; i < N; i++) m += (o[i] = a[i] - b[i]) ** 2;
      m = Math.sqrt(m / N);
      // (a push to one side makes the furrows meet and end, as they do)
      for (let i = 0; i < N; i++) o[i] = it < 13 ? Math.tanh((o[i] / m) * 1.3 + 0.10) : o[i] / m;
      u = o;
    }
    // the furrows are thin lines: the middles of the valleys, found by wearing them down on a finer grid
    const K = 2, H = G * K, m = new Uint8Array(H * H), w = (x: number, y: number): number => ((x + H) % H) + H * ((y + H) % H);
    for (let y = 0; y < H; y++) for (let x = 0; x < H; x++) { const a = Math.floor(x / K), b = Math.floor(y / K), p = (x % K) / K, q = (y % K) / K, a1 = (a + 1) % G, b1 = (b + 1) % G; m[x + H * y] = (u[a + G * b] * (1 - p) + u[a1 + G * b] * p) * (1 - q) + (u[a + G * b1] * (1 - p) + u[a1 + G * b1] * p) * q < -0.12 ? 1 : 0; }
    for (let go = true, it = 0; go && it < 30; it++) { go = false; for (const odd of [0, 1]) { const off: number[] = []; for (let y = 0; y < H; y++) for (let x = 0; x < H; x++) { if (!m[x + H * y]) continue; const r = [m[w(x, y - 1)], m[w(x + 1, y - 1)], m[w(x + 1, y)], m[w(x + 1, y + 1)], m[w(x, y + 1)], m[w(x - 1, y + 1)], m[w(x - 1, y)], m[w(x - 1, y - 1)]]; let b = 0, t = 0; for (let i = 0; i < 8; i++) (b += r[i]), (t += !r[i] && r[(i + 1) % 8] ? 1 : 0); if (b < 2 || b > 6 || t !== 1) continue; if (odd ? r[0] * r[2] * r[6] || r[0] * r[4] * r[6] : r[0] * r[2] * r[4] || r[2] * r[4] * r[6]) continue; off.push(x + H * y); } for (const i of off) m[i] = 0; if (off.length) go = true; } }
    // (specks are not furrows)
    for (let i = 0; i < H * H; i++) if (m[i] === 1) { const run = [i]; m[i] = 2; for (let q = 0; q < run.length; q++) { const x = run[q] % H, y = Math.floor(run[q] / H); for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const j = w(x + a, y + b); if (m[j] === 1) (m[j] = 2), run.push(j); } } if (run.length < 16) for (const j of run) m[j] = 0; }
    // how far each place is from one (mm)
    const D = new Float32Array(H * H).fill(99);
    for (let i = 0; i < H * H; i++) if (m[i]) D[i] = 0;
    for (let pass = 0; pass < 2; pass++) for (const back of [false, true]) for (let k = 0; k < H * H; k++) { const i = back ? H * H - 1 - k : k, x = i % H, y = Math.floor(i / H), e = back ? 1 : -1; D[i] = Math.min(D[i], D[w(x + e, y)] + 1, D[w(x, y + e)] + 1, D[w(x + e, y + e)] + 1.414, D[w(x - e, y + e)] + 1.414); }
    const o = new Float32Array(N), half = wave * 0.22;
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { let t = 0; for (const [a, b, k] of [[0, 0, 4], [1, 0, 2], [-1, 0, 2], [0, 1, 2], [0, -1, 2], [1, 1, 1], [-1, 1, 1], [1, -1, 1], [-1, -1, 1]]) t += (D[w(x * K + a, y * K + b)] * k) / 16; o[x + G * y] = clamp((t * s) / K / half - 1, -1, 1); }
    this.u = o;
  }
  at(x: number, y: number): number {
    const G = Folds.G, a = x / this.s + G * 4.5, b = y / this.s + G * 4.5, i = Math.floor(a), j = Math.floor(b), p = a - i, q = b - j, u = this.u, i0 = i % G, i1 = (i + 1) % G, j0 = (j % G) * G, j1 = ((j + 1) % G) * G, sp = p * p * (3 - 2 * p), sq = q * q * (3 - 2 * q);
    return (u[i0 + j0] * (1 - sp) + u[i1 + j0] * sp) * (1 - sq) + (u[i0 + j1] * (1 - sp) + u[i1 + j1] * sp) * sq;
  }
  /** A way from one place to another along the furrows (`love` > 0) or over the crests (< 0). */
  way(a: P2, b: P2, love = 5, not?: Flat): P2[] {
    const st = 1.5, x0 = Math.min(a[0], b[0]) - 14, y0 = Math.min(a[1], b[1]) - 14, nx = Math.ceil((Math.abs(a[0] - b[0]) + 28) / st) + 1, ny = Math.ceil((Math.abs(a[1] - b[1]) + 28) / st) + 1, N = nx * ny, D = new Float32Array(N).fill(1e9), from = new Int32Array(N).fill(-1), at = (p: P2): number => Math.round((p[0] - x0) / st) + nx * Math.round((p[1] - y0) / st);
    const cost = (k: number): number => { const X = x0 + (k % nx) * st, Y = y0 + Math.floor(k / nx) * st, u = this.at(X, Y), off = not ? 30 * smooth(1.5, -1.5, not(X, Y)) : 0; return 0.12 + off + (love > 0 ? love * Math.max(0, u + 0.75) ** 1.5 : -love * Math.max(0, 0.6 - u)); };
    const s = at(a), e = at(b), heap: number[] = [s];
    D[s] = 0;
    while (heap.length) {
      let m = 0;
      for (let i = 1; i < heap.length; i++) if (D[heap[i]] < D[heap[m]]) m = i;
      const k = heap[m];
      heap[m] = heap[heap.length - 1];
      heap.pop();
      if (k === e) break;
      const x = k % nx, y = Math.floor(k / nx);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const X = x + dx, Y = y + dy;
        if ((!dx && !dy) || X < 0 || Y < 0 || X >= nx || Y >= ny) continue;
        const q = X + nx * Y, d = D[k] + (cost(k) + cost(q)) * 0.5 * Math.hypot(dx, dy);
        if (d < D[q] - 1e-6) { if (D[q] > 1e8) heap.push(q); D[q] = d; from[q] = k; }
      }
    }
    const raw: P2[] = [];
    for (let k = e; k >= 0; k = from[k]) raw.push([x0 + (k % nx) * st, y0 + Math.floor(k / nx) * st]);
    raw.reverse();
    let p = raw;
    for (let q = 0; q < 3; q++) p = p.map((c, i): P2 => (i && i < p.length - 1 ? [(p[i - 1][0] + 2 * c[0] + p[i + 1][0]) / 4, (p[i - 1][1] + 2 * c[1] + p[i + 1][1]) / 4] : c));
    const k = Math.max(3, Math.round(p.length / 3)), c = Array.from({ length: k + 1 }, (_, i) => p[Math.round((i / k) * (p.length - 1))]);
    c[0] = a;
    c[k] = b;
    return c;
  }
}

export interface Cortex {
  /** How deep the brain's surface lies under (x, y) of the outer table, furrows and all; and with the furrows bridged. */
  deep: Flat;
  over: Flat;
  solid: Sdf;
  folds: Folds;
  D: Dome;
  /** A path laid on the brain, `lift` mm out of its bridged surface. */
  lay(p: P2[], lift?: number): V3[];
}
/** `swell` raises (+) or sinks (−) the surface by so many mm at a place. */
export function cortex(D: Dome, o: { wave?: number; seed?: number; deep?: number; furrow?: number; pull?: P2; swell?: Flat; flat?: number } = {}): Cortex {
  const F = new Folds(o.wave ?? 15, o.seed ?? 1, 0.75, o.pull), base = o.deep ?? PIA, fur = o.furrow ?? 5.2, sw = o.swell ?? (() => 0), press = o.flat ?? 1;
  const over: Flat = (x, y) => { const u = F.at(x, y); return base - sw(x, y) + 1.1 * press * smooth(0.7, -1, u); }, deep: Flat = (x, y) => over(x, y) + fur * smooth(-0.46, -0.90, F.at(x, y)) ** 1.1;
  return {
    folds: F, D, over, deep,
    solid: (x, y, z) => { const d = D.d(x, y, z), c = over(x, y); return d < c ? c - d : d > c + fur + 3 ? c + fur * 0.4 - d : (deep(x, y) - d) * 0.52; },
    lay: (p, lift = 0) => p.map(([x, y]) => D.at(x, y, over(x, y) + 0.35 * (deep(x, y) - over(x, y)) - lift)),
  };
}
/** Surface vessels: veins (dark, in the furrows, joining towards `veins[i][1]`) and arteries (red, thinner). */
export function pial(C: Cortex, o: { veins?: { from: P2; to: P2; r: number; love?: number; id?: string; name?: Name; critical?: boolean; flow?: boolean }[]; arteries?: { from: P2; to: P2; r: number; love?: number; id?: string; name?: Name; critical?: boolean; flow?: boolean }[]; moves?: number; vein?: string; /** Where none may run (negative inside). */ not?: Flat }): TubeSpec[] {
  const one = (v: NonNullable<typeof o.veins>[number], i: number, vein: boolean): TubeSpec => { const w = C.folds.way(v.from, v.to, v.love ?? (vein ? 5 : 3), o.not); return { id: v.id ?? `${vein ? "pv" : "pa"}${i}`, name: v.name ?? (vein ? n("a vein on the brain surface", "脑表面静脉") : n("a small artery on the brain surface", "脑表面小动脉")), kind: vein ? (o.vein ?? "pial-vein") : "pial-artery", pts: C.lay(w, v.r * 0.35), r: (u) => v.r * (0.62 + 0.38 * u), ...(v.flow === false ? {} : { flow: vein ? "vein" as const : "artery" as const }), critical: v.critical, moves: o.moves ?? 0.5 }; };
  return [...(o.veins ?? []).map((v, i) => one(v, i, true)), ...(o.arteries ?? []).map((v, i) => one(v, i, false))];
}
/** Fine arteries over the folds, too small to be handled: each climbs out of a furrow and branches on a crest. */
addProp("pial-net", (_S, a) => { const p = a.along as V3[], k = a.n as number, r = (a.r as V3[]).map((q) => q[0]), o: Shape[] = []; for (let i = 0; i * k < p.length; i++) o.push(bar(p.slice(i * k, i * k + k), (u) => r[i] * (1 - 0.6 * u), { seg: 6, rings: 26, open: true })); return { parts: [{ s: join(...o), m: "red" }] }; });
export function net(C: Cortex, inside: Flat, box: { w: number; h: number; c?: P2 }, count = 60, seed = 3, r = 0.19, id = "net"): PropSpec {
  const rnd = seeded(seed * 31 + 7), along: V3[] = [], rs: V3[] = [], starts: P2[] = [], [cx, cy] = box.c ?? [0, 0], K = 9;
  const run = (x: number, y: number, a: number, L: number, w: number, lift: number): P2[] => { const o: P2[] = []; let b = a, bend = (rnd() - 0.5) * 0.2; for (let i = 0; i < K; i++) { o.push([x, y]); bend = bend * 0.6 + (rnd() - 0.5) * 0.5; b += bend; x += (Math.cos(b) * L) / K; y += (Math.sin(b) * L) / K; } if (o.some(([p, q]) => inside(p, q) > 0)) return []; along.push(...o.map(([p, q]): V3 => C.D.at(p, q, C.over(p, q) + 0.75 * (C.deep(p, q) - C.over(p, q)) - w * 0.3 - lift))); rs.push([w, 0, 0]); return o; };
  for (let i = 0, tries = 0; i < count && tries < count * 40; tries++) {
    const x = cx + (rnd() - 0.5) * box.w, y = cy + (rnd() - 0.5) * box.h;
    if (C.folds.at(x, y) > -0.72 || inside(x, y) > 0 || starts.some((q) => Math.hypot(q[0] - x, q[1] - y) < 4.6)) continue;
    const a = rnd() * 6.283, m = run(x, y, a, 11 + 13 * rnd(), r * (0.8 + 0.6 * rnd()), 0);
    if (!m.length) continue;
    i++;
    starts.push([x, y]);
    for (const q of [3, 5, 6]) if (rnd() < 0.6) { const d = Math.atan2(m[q + 1][1] - m[q][1], m[q + 1][0] - m[q][0]); run(m[q][0], m[q][1], d + (rnd() < 0.5 ? 1 : -1) * (0.5 + 0.5 * rnd()), 4 + 6 * rnd(), r * 0.62, 0); }
  }
  return { id, model: "pial-net", at: [0, 0, 0], up: [0, 1, 0], size: 1, args: { along, n: K, r: rs }, shown: true };
}
/** Arteries of the dura, standing a little out of it. */
export const meningeal = (D: Dome, ways: { p: P2[]; r: number }[], d = BONE + 0.7): TubeSpec[] => ways.map((w, i) => ({ id: `mma${i}`, name: n("a branch of the middle meningeal artery", "脑膜中动脉分支"), kind: "dural-artery", flow: "artery", moves: 0.15, r: (u: number) => w.r * (1 - 0.45 * u), pts: w.p.map(([x, y]) => D.at(x, y, d)) }));
/** Points on the skin of a shape, for a border to be followed: `keep` says which. */
export function skinOf(s: Sdf, lo: V3, hi: V3, step: number, keep: (x: number, y: number, z: number) => boolean = () => true): V3[] {
  const o: V3[] = [], e = 0.3;
  for (let z = lo[2]; z <= hi[2]; z += step) for (let y = lo[1]; y <= hi[1]; y += step) for (let x = lo[0]; x <= hi[0]; x += step) { const d = s(x, y, z); if (Math.abs(d) > step * 0.5 || !keep(x, y, z)) continue; const g = norm([s(x + e, y, z) - s(x - e, y, z), s(x, y + e, z) - s(x, y - e, z), s(x, y, z + e) - s(x, y, z - e)]); o.push(mad([x, y, z], g, -d)); }
  return o;
}
/** A shape read once on a grid and looked up from then on: for what is asked for again and again. */
export function baked(s: Sdf, lo: V3, hi: V3, h: number): Sdf {
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1;
  let g: Float32Array | null = null;
  return (x, y, z) => {
    if (!g) { g = new Float32Array(nx * ny * nz); for (let k = 0, i = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let a = 0; a < nx; a++) g[i++] = s(lo[0] + a * h, lo[1] + j * h, lo[2] + k * h); }
    const X = clamp((x - lo[0]) / h, 0, nx - 1.001), Y = clamp((y - lo[1]) / h, 0, ny - 1.001), Z = clamp((z - lo[2]) / h, 0, nz - 1.001), i = X | 0, j = Y | 0, k = Z | 0, u = X - i, v = Y - j, w = Z - k, p = i + nx * (j + ny * k), q = p + nx * ny;
    const out = Math.max(lo[0] - x, 0, x - hi[0]) + Math.max(lo[1] - y, 0, y - hi[1]) + Math.max(lo[2] - z, 0, z - hi[2]);
    return out + ((g[p] * (1 - u) + g[p + 1] * u) * (1 - v) + (g[p + nx] * (1 - u) + g[p + nx + 1] * u) * v) * (1 - w) + ((g[q] * (1 - u) + g[q + 1] * u) * (1 - v) + (g[q + nx] * (1 - u) + g[q + nx + 1] * u) * v) * w;
  };
}
/** The clear membrane over it, as a sheen. */
export function film(C: Cortex, w: number, h: number, c: P2 = [0, 0], k = 46, inside?: Flat): PropSpec {
  const grid: V3[] = [];
  for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) { let x = c[0] + (i / (k - 1) - 0.5) * w, y = c[1] + (j / (k - 1) - 0.5) * h; if (inside) for (let q = 0; q < 30 && inside(x, y) > 0; q++) (x += (c[0] - x) * 0.05), (y += (c[1] - y) * 0.05); grid.push(C.D.at(x, y, C.over(x, y) - 0.25 + 0.5 * smooth(-0.3, -0.9, C.folds.at(x, y)))); }
  return { id: "arachnoid", name: n("the arachnoid", "蛛网膜"), model: "arachnoid", at: [0, 0, 0], up: [0, 1, 0], size: 1, args: { grid, k }, shown: true };
}

/* ---------------- opening and closing the head ---------------- */

/** A flap lying turned over beyond its base: `way` the way it used to run from the base, `len` how far it lies out, `from` and `over` the depths (by `dd`) it leaves and lies at. */
export function turned(base: [P2, P2], way: P2, len: number, dd: Sdf, o: { thick: number; from: number; over: number; rolls?: number; seed?: number; ramp?: [number, number]; /** Narrows to a point at its end. */ leaf?: boolean }): Sdf {
  const mid: P2 = [(base[0][0] + base[1][0]) / 2, (base[0][1] + base[1][1]) / 2], half = Math.hypot(base[1][0] - base[0][0], base[1][1] - base[0][1]) / 2, bl: P2 = [(base[1][0] - base[0][0]) / (2 * half), (base[1][1] - base[0][1]) / (2 * half)], amp = o.rolls ?? 1, sd = o.seed ?? 6, [r0, r1] = o.ramp ?? [-7, 4];
  return (x, y, z) => {
    const px = x - mid[0], py = y - mid[1], v = -(px * way[0] + py * way[1]), u = px * bl[0] + py * bl[1], d = dd(x, y, z), low = o.from + (o.over - o.from) * smooth(r0, r1, v), top = low - o.thick - amp * (1.0 * noise3(u / 17, v / 13, sd) + 0.3 * noise3(u / 6, v / 6, 2)) - amp * 0.8 * Math.exp(-(((v - r1) / 5) ** 2));
    const w = o.leaf ? half * clamp(1.02 - 0.92 * Math.max(0, v - r0) / (len - r0), 0, 1) + 0.8 : half + 2 - 0.0035 * v * v;
    return Math.max(top - d, d - low, Math.abs(u) - w - 2 * noise3(v / 8, u > 0 ? 1 : 5, 0), r0 - 0.5 - v, v - len - 3.6 * noise3(u / 9, 2, 1)) * 0.75;
  };
}

export interface Vault {
  D: Dome;
  /** The bone window. */
  win: Flat;
  box: { w: number; h: number; c?: P2 };
  /** The skin cut, and the line on which its flap turns. */
  cut: P2[];
  base: [P2, P2];
  /** Which way the flap lies when it is turned. */
  size?: number;
  at?: P2;
  lean?: P2;
  view?: { w: number; h: number };
  holes?: P2[];
  thick?: Flat;
  /** Layers of the bone that come first, and its outer surface raised by so many mm. */
  bone?: VolSpec["layers"];
  bump?: Flat;
  /** How far the scalp is lifted by what lies on the bone; a muscle's thickness is added. */
  rise?: Flat;
  sutures?: P2[][];
  muscle?: { thick: Flat; fibre?: V3; name?: Name };
  extra?: VolSpec[];
  tubes?: TubeSpec[];
  props?: PropSpec[];
  margins?: MarginSpec[];
  regions?: FieldSpec["regions"];
  spots?: FieldSpec["spots"];
  slits?: SlitSpec[];
  flapName?: Name;
  dura?: VolSpec["layers"];
  /** The scalp flap is turned already. */
  open?: boolean;
  hinge?: number;
}
const N = {
  scalp: n("the scalp", "头皮"), skull: n("the skull", "颅骨"), dura: n("the dura", "硬脑膜"), cut: n("the scalp incision", "头皮切口"), flap: n("the scalp flap", "头皮瓣"), bone: n("the bone flap", "骨瓣"),
};
/** Skin to dura: the scalp to be cut and turned back, the skull to be drilled and sawn, the dura beneath. */
export function vault(o: Vault): FieldSpec {
  const { D, win } = o, vw = o.view?.w ?? 176, vh = o.view?.h ?? 132, [ax, ay] = o.at ?? [0, 0], size = o.size ?? 150, bump = o.bump ?? (() => 0), thick = o.thick ?? (() => BONE);
  const cutline = new Curve(o.cut.map(([x, y]): V3 => [x, y, 0]), 10).spaced(40).map((p): P2 => [p[0], p[1]]), flapEdge = outline([...cutline, o.base[1], o.base[0]].filter((p, i, l) => !i || Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) > 0.4), false);
  // the scalp follows what bulges under it, softened
  const rise = o.rise ?? ((x: number, y: number): number => 0.8 * bump(x, y)), fat: Flat = (x, y) => Math.max(0, o.muscle?.thick(x, y) ?? 0), lift: Flat = (x, y) => rise(x, y) + fat(x, y), dS: Sdf = (x, y, z) => D.d(x, y, z) + lift(x, y) + 0.35 * noise3(x / 21, y / 21, 4), edge = pane(vw - 1, vh - 1, [ax, ay], 6);
  const scalp: Sdf = (x, y, z) => { const d = dS(x, y, z); return Math.max(-SCALP - d, d + 0.35, edge(x, y), o.open ? 1.2 - flapEdge(x, y) : -9); };
  const sut = (o.sutures ?? []).map((s) => new Curve(s.map(([x, y]): V3 => [x, y, 0]), 8)), seam: Sdf = (x, y) => { let m = 1e9; for (const c of sut) { const q = c.nearest([x + 1.1 * noise3(x / 2.2, y / 2.2, 3) + 0.8 * noise3(x / 5, y / 5, 9), y + 1.1 * noise3(x / 2.2, y / 2.2, 7), 0]); m = Math.min(m, q.d); } return m - 0.55; };
  const skull: Sdf = (x, y, z) => { const d = D.d(x, y, z); return Math.max(-d - bump(x, y) - 0.25 * noise3(x / 9, y / 9, 1), d - thick(x, y), edge(x, y) + 2) * 0.98; };
  const bw = o.box, bc = bw.c ?? [0, 0], reach = 13, bot = Math.min(D.z(bc[0] - bw.w / 2, bc[1]), D.z(bc[0] + bw.w / 2, bc[1]), D.z(bc[0], bc[1] - bw.h / 2), D.z(bc[0], bc[1] + bw.h / 2));
  const xs = cutline.map((p) => p[0]), ys = cutline.map((p) => p[1]), x0 = Math.max(ax - vw / 2, Math.min(...xs) - 6), x1 = Math.min(ax + vw / 2, Math.max(...xs) + 6), y0 = Math.max(ay - vh / 2, Math.min(...ys, o.base[0][1], o.base[1][1]) - 6), y1 = Math.min(ay + vh / 2, Math.max(...ys, o.base[0][1], o.base[1][1]) + 6), low = (a: number, b: number, c: number, d: number): number => Math.min(D.z(a, c), D.z(a, d), D.z(b, c), D.z(b, d));
  const zs = low(ax - vw / 2, ax + vw / 2, ay - vh / 2, ay + vh / 2), zb = low(x0, x1, y0, y1), top = 3 + Math.max(...Array.from({ length: 400 }, (_, i) => lift(((i % 20) / 19 - 0.5) * 120, (Math.floor(i / 20) / 19 - 0.5) * 100)));
  const duraD: Sdf = (x, y, z) => { const d = D.d(x, y, z); return Math.max(thick(x, y) + 0.35 - d, d - thick(x, y) - 4.5, win(x, y) - 5); };
  const mid: P2 = [(o.base[0][0] + o.base[1][0]) / 2, (o.base[0][1] + o.base[1][1]) / 2], far = cutline.reduce((a, p) => (Math.hypot(p[0] - mid[0], p[1] - mid[1]) > Math.hypot(a[0] - mid[0], a[1] - mid[1]) ? p : a), cutline[0]), bl = norm([o.base[1][0] - o.base[0][0], o.base[1][1] - o.base[0][1], 0]), q0 = [far[0] - mid[0], far[1] - mid[1]], side = Math.sign(q0[0] * -bl[1] + q0[1] * bl[0]) || 1, way: P2 = [-bl[1] * side, bl[0] * side];
  const halfB = dist([...o.base[0], 0], [...o.base[1], 0]) / 2, len0 = Math.min(o.hinge ?? 34, 60);
  // the flap once it is turned: its pale, wet underside up, lying over the skin beyond its base
  const folded = turned(o.base, way, len0, dS, { thick: SCALP + 1.0, from: 1.0, over: -SCALP - 0.2, rolls: 2.6 });
  const fz = Math.min(...[-1, 1].map((k) => D.z(mid[0] + bl[0] * halfB * k - way[0] * len0, mid[1] + bl[1] * halfB * k - way[1] * len0))), fb = [-1, 1].flatMap((k) => [-9, len0 + 5].map((v): P2 => [mid[0] + bl[0] * (halfB + 6) * k - way[0] * v, mid[1] + bl[1] * (halfB + 6) * k - way[1] * v])), flo: V3 = [Math.max(ax - vw / 2, Math.min(...fb.map((p) => p[0]))), Math.max(ay - vh / 2, Math.min(...fb.map((p) => p[1]))), fz - 6], fhi: V3 = [Math.min(ax + vw / 2, Math.max(...fb.map((p) => p[0]))), Math.min(ay + vh / 2, Math.max(...fb.map((p) => p[1]))), D.z(...mid) + 20 + top];
  const path = cutline.filter((_, i) => i % 3 === 0 || i === cutline.length - 1), at = (p: P2, d: number): V3 => D.at(p[0], p[1], d - lift(p[0], p[1])), outs = path.map((p) => D.up(p[0], p[1]));
  const clips = cutline.map((p, i): V3 => { const a = cutline[Math.max(0, i - 1)], b = cutline[Math.min(cutline.length - 1, i + 1)], t = norm([b[0] - a[0], b[1] - a[1], 0]), s = flapEdge(p[0] - t[1] * 2, p[1] + t[0] * 2) > 0 ? 1 : -1; return at([p[0] - t[1] * s * 2.6, p[1] + t[0] * s * 2.6], -SCALP + 1.5); });
  const [lx, ly] = o.lean ?? [0, 0.12];
  return {
    view: "open", size, camera: { at: [ax - size * 3.1 * lx, ay - size * 3.1 * ly, size * 3.1], target: [ax, ay, -6], up: [0, 1, 0], fov: 14.4 },
    volumes: [
      { id: "scalp", name: N.scalp, solid: scalp, lo: [ax - vw / 2, ay - vh / 2, zs - 3], hi: [ax + vw / 2, ay + vh / 2, SCALP + top + 1], h: Math.max(1.3, size / 115), moves: 0.35, layers: [{ kind: "skin", in: (x, y, z) => dS(x, y, z) + SCALP - 2.0 }, { kind: "fat", in: (x, y, z) => dS(x, y, z) + SCALP - 4.4 }, { kind: "galea" }] },
      { id: "folded", name: N.flap, solid: folded, lo: flo, hi: fhi, h: 1.05, moves: 0.3, hidden: !o.open, still: true, fibre: [way[0], way[1], 0], layers: [{ kind: "fat", in: (x, y, z) => { const px = x - mid[0], py = y - mid[1], u = px * bl[0] + py * bl[1], v = -(px * way[0] + py * way[1]); return Math.min(halfB + 0.4 - Math.abs(u), len0 - 1.5 - v) + 0.8 * noise3(u / 3, v / 3, 1); } }, { kind: "galea" }] },
      { id: "skull", name: N.skull, solid: skull, lo: [x0, y0, zb - BONE - 5], hi: [x1, y1, top], h: Math.max(1.05, size / 145), moves: 0, layers: [...(o.bone ?? []), ...(sut.length ? [{ kind: "suture", in: ((x, y, z) => Math.max(seam(x, y, z), D.d(x, y, z) - 1.6)) as Sdf }] : []), { kind: "scraps", in: (x, y, z) => 1.1 * (0.40 - fbm3(x / 13 + 2, y / 9, 3, 3)) - 0.4 * fbm3(x / 1.8, y / 1.8, z / 1.8, 2), to: 0.6 }, { kind: "skullbone", in: (x, y, z) => D.d(x, y, z) + bump(x, y) - 1.9 }, { kind: "skullbone", in: (x, y, z) => thick(x, y) - 1.5 - D.d(x, y, z) }, { kind: "diploe" }] },
      { id: "dura", name: N.dura, solid: duraD, lo: [bc[0] - bw.w / 2 - 4, bc[1] - bw.h / 2 - 4, bot - BONE - 9], hi: [bc[0] + bw.w / 2 + 4, bc[1] + bw.h / 2 + 4, -BONE + 3], h: 0.8, moves: 0.1, beats: 0.4, critical: true, layers: o.dura ?? [{ kind: "dura-mater" }] },
      ...(o.muscle ? [{ id: "muscle", name: o.muscle.name ?? n("the temporal muscle", "颞肌"), solid: ((x, y, z) => { const d = D.d(x, y, z) + rise(x, y); return Math.max(d + 0.1, -d - fat(x, y) - 0.4 * noise3(x / 5, y / 14, 2), 0.7 - fat(x, y), edge(x, y) + 2) * 0.9; }) as Sdf, lo: [x0, y0, zb - 4] as V3, hi: [x1, y1, top] as V3, h: 1.15, moves: 0.15, loose: true, fibre: o.muscle.fibre ?? [0.15, 1, 0.1] as V3, layers: [{ kind: "temporalis" }] }] : []),
      ...(o.extra ?? []),
    ],
    tubes: o.tubes,
    slits: [{ id: "scalp-cut", name: N.cut, path: path.map((p) => at(p, -SCALP)), out: outs, depth: SCALP + 0.8, max: 3.2, in: ["scalp"], spring: 0.75, thread: "staples" }, ...(o.slits ?? [])],
    margins: [
      { id: "scalp-flap", in: "scalp", region: (x, y) => flapEdge(x, y), lo: [ax - vw / 2, ay - vh / 2, zs - 3], hi: [ax + vw / 2, ay + vh / 2, SCALP + top], along: [at([(mid[0] * 0.55 + far[0] * 0.45), (mid[1] * 0.55 + far[1] * 0.45)], -SCALP)], name: o.flapName ?? N.flap },
      { id: "bone-flap", in: "skull", region: (x, y) => win(x, y), lo: [bc[0] - bw.w / 2 - 3, bc[1] - bw.h / 2 - 3, bot - BONE - 3], hi: [bc[0] + bw.w / 2 + 3, bc[1] + bw.h / 2 + 3, top], width: 2.2, name: N.bone },
      ...(o.margins ?? []),
    ],
    regions: o.regions,
    props: [
      { id: "clips", name: n("scalp clips", "头皮夹"), model: "raney", at: [0, 0, 0], up: [0, 1, 0], size: 6.4, args: { along: clips, outs: cutline.map((p) => D.up(p[0], p[1])) }, shown: !!o.open },
      ...[-0.55, 0.05, 0.6].map((k, i): PropSpec => { const p: P2 = [mid[0] + bl[0] * halfB * k - way[0] * (len0 - 4), mid[1] + bl[1] * halfB * k - way[1] * (len0 - 4)]; return { id: `hook${i}`, model: "flap-hook", at: at(p, -SCALP - 7), dir: D.up(p[0], p[1]), up: norm(cross(D.up(p[0], p[1]), [-way[0], -way[1], 0])), size: 9, shown: !!o.open }; }),
      ...(o.props ?? []),
    ],
    spots: { ...(o.spots ?? {}), ...Object.fromEntries((o.holes ?? []).flatMap(([x, y], i) => [[`hole${i}`, D.at(x, y, -bump(x, y) - 0.2)], [`hole${i}b`, D.at(x, y, 4.2)], [`under${i}`, D.at(x, y, BONE - 1)]])), bleed: D.at(...(o.holes?.[0] ?? [0, 0]), 0) },
    lo: [ax - vw / 2 - 4, ay - vh / 2 - 4, zs - 14], hi: [ax + vw / 2 + 4, ay + vh / 2 + 4, 24 + top], drape: { shape: "slot", w: vw - 8, h: vh - 8, z: 0 }, breathes: [0, 0, 0.15],
  };
}
const S3 = [0, 1, 2].map((i) => `hook${i}`);
/** Show or hide several things at once. */
export const show = (t: Theatre, on: boolean, ...ids: string[]): void => { for (const id of ids) if (t.field.vols.has(id) || t.field.tubes.has(id) || t.field.props.has(id)) { t.field.show(id, on); const p = t.field.props.get(id); if (p && on) p.phase = p.goalPhase = 1; } };
/** A freed piece as good as gone: out of sight. */
export const vanish = (t: Theatre, margin: string): void => { const q = t.pieceOf(margin); q.out = true; q.fade = 0; q.vol.touchAll(); };
/** A piece taken out earlier comes back to the table, held away from its place. */
export const bring = (t: Theatre, margin: string, from: V3): void => { const q = t.pieceOf(margin); q.out = false; q.fade = 1; q.move = [...from]; q.goal = [...from]; q.turn = q.turnGoal = 0.35; q.axis = [0.3, 1, 0]; q.vol.touchAll(); t.field.epoch++; };
/** Fold a piece about a line: `at` on it, `way` where it now lies, `up` the way it turns, over `L` mm. */
export const hinge = (t: Theatre, margin: string, at: V3, way: V3, up: V3, L: number): void => { const w = norm(mad(way, up, -(way[0] * up[0] + way[1] * up[1] + way[2] * up[2]))); t.pieceOf(margin).hinge = { at, along: cross(w, up), up, length: L }; };

/** Skin cut, clips on its edge, flap turned back over its base. */
export function turnScalp(o: Vault, say: { cut?: Name; turn?: Name } = {}): Goal[] {
  const { D } = o, mid: P2 = [(o.base[0][0] + o.base[1][0]) / 2, (o.base[0][1] + o.base[1][1]) / 2], far = new Curve(o.cut.map(([x, y]): V3 => [x, y, 0]), 8).at(0.5), lift = (o.rise?.(...mid) ?? 0.8 * (o.bump?.(...mid) ?? 0)) + Math.max(0, o.muscle?.thick(...mid) ?? 0);
  return [
    { do: "cut", slit: "scalp-cut", say: say.cut ?? n("Cut the scalp along the line, down to the bone", "沿标线切开头皮全层，直达颅骨"), then: (t) => { const s = t.field.slit("scalp-cut"); s.want = s.spec.max; } },
    { do: "hold", at: "scalp-cut", tool: "raney", s: 1.6, of: n("clips along the cut edges, to stop the scalp bleeding", "切缘上头皮夹止血"), then: (t) => { show(t, true, "clips"); for (const s of t.field.blood.sources) s.open *= 0.15; } },
    { do: "flap", margin: "scalp-flap", turn: 2.75, first: (t) => hinge(t, "scalp-flap", D.at(mid[0], mid[1], -SCALP - lift), [far[0] - mid[0], far[1] - mid[1], 0], D.up(...mid), 15), say: say.turn ?? n("Take the edge of the flap and turn it back off the bone", "提起头皮瓣游离缘，自颅骨表面翻开"), then: (t) => { vanish(t, "scalp-flap"); show(t, true, "folded", ...S3); } },
  ];
}
/** The skin alone, as the flap lies back in its bed at the end: `rise` what still stands up under it. */
export function lidded(o: Vault, rise: Flat = () => 0, fat: Flat = (x, y) => Math.max(0, o.muscle?.thick(x, y) ?? 0)): FieldSpec {
  const f = vault({ ...o, rise: (x, y) => rise(x, y) + fat(x, y), muscle: undefined, bump: undefined, extra: [], margins: [], regions: {}, tubes: [], props: [], slits: [] }), v = f.volumes[0], s = f.slits![0];
  return { ...f, volumes: [v], margins: [], props: [], slits: [{ ...s, open: true, max: 5, depth: SCALP - 0.9 }] };
}
/** The flap back in its place and the skin closed. */
export const closeScalp = (k = 12, say?: Name, o: { galea?: boolean } = {}): Goal[] => [
  ...(o.galea === false ? [] : [{ do: "hold", in: "skin", at: "scalp-cut", tool: "needle", s: 2, of: n("the galea, the flap laid back: buried absorbable stitches", "头皮瓣复位后，可吸收线缝合帽状腱膜") } as Goal]),
  { do: "stitch", in: "skin", slit: "scalp-cut", n: k, tool: "skin-stapler", say: say ?? n("Then the skin, with staples", "再以皮肤缝合器钉合皮肤") },
];
/** The bone flap back in its bed: dragged home, then a plate and screws at each of `at`. */
export const boneBack = (o: Vault, plates: string[], from: V3 = [32, -20, 15], where = "main"): Goal[] => [
  { do: "reduce", in: where, piece: "bone-flap", tool: "clamp-forceps", first: (t) => bring(t, "bone-flap", from), say: n("Lay the bone flap back in its bed", "将骨瓣还纳复位"), then: (t) => { t.pieceOf("bone-flap").turnGoal = 0; } },
  ...plates.map((prop, i): Goal => ({ do: "place", prop, tool: "holder", tol: 3.4, say: n(`Fix plate ${i + 1} of ${plates.length} across the cut`, `固定连接片（第${i + 1}枚，共${plates.length}枚），横跨骨缝`) })),
];
/** Plates across the saw line at these places; `round` ones cover burr holes. */
export const platesAt = (D: Dome, at: { p: P2; a: number; round?: boolean }[], size = 15, id = "plate"): PropSpec[] => at.map((q, i) => ({ id: `${id}${i}`, name: q.round ? n("a burr hole cover", "骨孔盖板") : n("a titanium plate", "钛连接片"), model: "skull-plate", at: D.at(q.p[0], q.p[1], -0.35), dir: D.up(q.p[0], q.p[1]), up: norm(cross(D.up(q.p[0], q.p[1]), [Math.cos(q.a), Math.sin(q.a), 0])), size: q.round ? size * 1.15 : size, args: (q.round ? { kind: "round" } : {}) as NonNullable<PropSpec["args"]> }));
/** Bleeding that the record or the operation itself brings, over what the hands spill. */
export const spill = (ml: number) => (t: Theatre): void => t.body.lose(ml);
/** Holes, then the saw between them, then the bone comes up. */
export const boreHoles = (o: Vault, r = 5.6, which?: number[]): Goal[] => (which ?? (o.holes ?? []).map((_, i) => i)).map((i): Goal => ({ do: "drill", at: `hole${i}`, to: `hole${i}b`, r, vol: "skull", tool: "perforator", beyond: "dura", ok: 1.12, of: n(`burr hole ${i + 1} of ${which?.length ?? o.holes!.length}. The bit must stop at the dura`, `第${i + 1}孔（共${which?.length ?? o.holes!.length}孔），钻至硬膜外即停`) }));

/* ---------------- the brain laid bare ---------------- */

export interface Bay {
  D: Dome;
  C: Cortex;
  win: Flat;
  box: { w: number; h: number; c?: P2 };
  size: number;
  at?: P2;
  lean?: P2;
  micro?: boolean;
  /** Height of the target under the outer table. */
  aim?: number;
  /** How far down the brain is modelled, and its voxel. */
  down?: number;
  h?: number;
  /** The dural cut and the base its flap turns on; `len` how far it lies out. */
  flap?: { cut: P2[]; base: [P2, P2]; len?: number };
  /** The dura cut like a star from `c` to these places on the window's edge: a leaf between each two. */
  star?: { c: P2; corners: P2[]; len?: number };
  /** How far the dura is pushed in (mm). */
  sag?: Flat;
  /** The dura is open already. */
  open?: boolean;
  dura?: VolSpec["layers"];
  bone?: VolSpec["layers"];
  /** What is not brain. */
  hollow?: Sdf;
  brain?: VolSpec["layers"];
  extra?: VolSpec[];
  tubes?: TubeSpec[];
  props?: PropSpec[];
  margins?: MarginSpec[];
  regions?: FieldSpec["regions"];
  slits?: SlitSpec[];
  spots?: FieldSpec["spots"];
  film?: boolean;
  /** Fine vessels over the brain: how many, and where there are none. */
  net?: { count: number; not?: Flat; seed?: number };
  drape?: number;
  /** The brain can be cut (else it is only pressed). */
  basin?: FieldSpec["basin"];
}
/** A growth in the brain: lumpy, broad above; the bed it leaves (its walls straight up from where it is widest); and what comes away when it is freed. */
export interface Growth { solid: Sdf; bed: Sdf; inner: Sdf; lo: V3; hi: V3; plan: Flat; skin(step?: number): V3[] }
export function growth(D: Dome, c: V3, r: V3, o: { top?: number; amp?: number; size?: number; seed?: number; from?: number } = {}): Growth {
  const amp = o.amp ?? 2.2, sz = o.size ?? 13, sd = o.seed ?? 4, top = o.top ?? PIA - 0.8, mean = Math.cbrt(r[0] * r[1] * r[2]) * 0.95;
  const solid: Sdf = (x, y, z) => { const up = z > c[2], p = up ? 3.2 : 2.1, q = (Math.hypot((x - c[0]) / r[0], (y - c[1]) / r[1]) ** p + (Math.abs(z - c[2]) / r[2]) ** p) ** (1 / p); return Math.max((q - 1) * mean + amp * fbm3(x / sz + sd, y / sz, Math.min(z, c[2] + 6) / sz, 2), top - D.d(x, y, z)); };
  const bed: Sdf = (x, y, z) => solid(x, y, Math.min(z, c[2])), from = o.from ?? top + 0.4, inner: Sdf = (x, y, z) => solid(x, y, z) + clamp(D.d(x, y, z) - from + 0.8, 0, 1), m = amp + 1.5, lo: V3 = [c[0] - r[0] - m, c[1] - r[1] - m, c[2] - r[2] - m], hi: V3 = [c[0] + r[0] + m, c[1] + r[1] + m, Math.min(c[2] + r[2] + m, D.z(clamp(0, c[0] - r[0], c[0] + r[0]), clamp(0, c[1] - r[1], c[1] + r[1])) - top + 2.5)];
  return { solid, bed, inner, lo, hi, plan: (x, y) => bed(x, y, c[2]), skin: (step = 2.1) => skinOf(inner, lo, hi, step, (x, y, z) => D.d(x, y, z) > from) };
}
/** Bone edge, dura, brain with its vessels, through one window. */
export function bay(o: Bay): FieldSpec {
  const { D, C, win } = o, [cx, cy] = o.box.c ?? [0, 0], bw = o.box.w, bh = o.box.h, [ax, ay] = o.at ?? [cx, cy], out = 17, low = (w: number, h: number): number => Math.min(...[-1, 1].flatMap((i) => [-1, 1].map((j) => D.z(cx + (i * w) / 2, cy + (j * h) / 2)))), down = o.down ?? 24, [lx, ly] = o.lean ?? [0, 0.1], size = o.size;
  const wob: Flat = (x, y) => win(x, y) + 0.5 * noise3(x / 5, y / 5, 3), rim: Sdf = (x, y, z) => { const d = D.d(x, y, z); return Math.max(-d - 0.25 * noise3(x / 9, y / 9, 1), d - BONE, -wob(x, y), win(x, y) - out) * 0.96; };
  const edge: Flat = o.star ? outline(o.star.corners, false) : o.flap ? outline([...new Curve(o.flap.cut.map(([x, y]): V3 => [x, y, 0]), 8).spaced(34).map((p): P2 => [p[0], p[1]]), o.flap.base[1], o.flap.base[0]].filter((p, i, l) => !i || Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) > 0.4), false) : win;
  const sag = o.sag ?? (() => 0), sheet1: Sdf = (x, y, z) => { const d = D.d(x, y, z) - sag(x, y); return Math.max(BONE + 0.3 - d, d - BONE - 0.3 - DURA, win(x, y) - 6); }, dura: Sdf = o.open ? (x, y, z) => Math.max(sheet1(x, y, z), 0.6 - edge(x, y) + 0.4 * noise3(x / 4, y / 4, 8)) : sheet1;
  const brain0 = o.hollow ? ((x: number, y: number, z: number): number => Math.max(C.solid(x, y, z), -o.hollow!(x, y, z))) : C.solid, brain: Sdf = (x, y, z) => Math.max(brain0(x, y, z), D.d(x, y, z) - PIA - down, win(x, y) - 7);
  const vols: VolSpec[] = [
    { id: "rim", name: n("the edge of the skull", "骨窗缘"), solid: rim, lo: [cx - bw / 2 - out - 1, cy - bh / 2 - out - 1, low(bw + 2 * out, bh + 2 * out) - BONE - 2], hi: [cx + bw / 2 + out + 1, cy + bh / 2 + out + 1, 2], h: Math.max(0.9, size / 100), moves: 0, still: true, layers: [...(o.bone ?? []), { kind: "scraps", in: (x, y, z) => 1.1 * (0.40 - fbm3(x / 13 + 2, y / 9, 3, 3)) - 0.4 * fbm3(x / 1.8, y / 1.8, z / 1.8, 2), to: 0.6 }, { kind: "skullbone", in: (x, y, z) => D.d(x, y, z) - 1.8 }, { kind: "skullbone", in: (x, y, z) => BONE - 1.4 - D.d(x, y, z) }, { kind: "diploe" }] },
    { id: "dura", name: N.dura, solid: dura, lo: [cx - bw / 2 - 7, cy - bh / 2 - 7, low(bw + 12, bh + 12) - BONE - 4], hi: [cx + bw / 2 + 7, cy + bh / 2 + 7, -BONE + 2], h: Math.max(0.6, size / 160), moves: 0.15, beats: 0.3, layers: o.dura ?? [{ kind: "dura-mater" }] },
    { id: "brain", name: n("the brain", "脑组织"), solid: brain, lo: [cx - bw / 2 - 7, cy - bh / 2 - 7, Math.min(low(bw, bh), 0) - PIA - down * 0.94], hi: [cx + bw / 2 + 7, cy + bh / 2 + 7, -PIA + 6], h: o.h ?? 0.68, moves: 0.5, beats: 0.5, critical: true, layers: o.brain ?? [{ kind: "gyrus", in: (x, y, z) => D.d(x, y, z) - C.deep(x, y) - 3 }, { kind: "whitematter" }] },
    ...(o.extra ?? []),
    ...((o.slits ?? []).some((q) => q.in.includes("thread")) ? [{ id: "thread", solid: (() => 5) as Sdf, lo: [cx, cy, 60] as V3, hi: [cx + 3, cy + 3, 63] as V3, h: 1, moves: 0.15, hidden: true, still: true, layers: [{ kind: "dura-mater" }] }] : []), // the seams are held by this: they cut nothing
  ];
  const props: PropSpec[] = [], margins: MarginSpec[] = [];
  if (o.flap) {
    const { base } = o.flap, mid: P2 = [(base[0][0] + base[1][0]) / 2, (base[0][1] + base[1][1]) / 2], c = new Curve(o.flap.cut.map(([x, y]): V3 => [x, y, 0]), 8), far = c.at(0.5), bl = norm([base[1][0] - base[0][0], base[1][1] - base[0][1], 0]), side = Math.sign((far[0] - mid[0]) * -bl[1] + (far[1] - mid[1]) * bl[0]) || 1, way: P2 = [-bl[1] * side, bl[0] * side], len = o.flap.len ?? 24, half = dist([...base[0], 0], [...base[1], 0]) / 2 + 4;
    const cs = [-1, 1].flatMap((k) => [-9, len + 4].map((v): P2 => [mid[0] + bl[0] * half * k - way[0] * v, mid[1] + bl[1] * half * k - way[1] * v])), inn = -win(...mid);
    vols.push({ id: "dura-fold", name: n("the dural flap, turned back", "翻开的硬膜瓣"), solid: turned(base, way, len, D.d, { thick: 1.5, from: BONE + 0.9, over: -0.7, rolls: 1.3, seed: 11, ramp: [Math.min(-2.5, inn - 5), inn + 1.5] }), lo: [Math.min(...cs.map((p) => p[0])), Math.min(...cs.map((p) => p[1])), Math.min(...cs.map((p) => D.z(...p))) - BONE - 3], hi: [Math.max(...cs.map((p) => p[0])), Math.max(...cs.map((p) => p[1])), Math.max(...cs.map((p) => D.z(...p))) + 8], h: 0.62, moves: 0.1, hidden: !o.open, still: true, layers: [{ kind: "dura-inner" }] });
    margins.push({ id: "dura-flap", in: "dura", region: edge, lo: [cx - bw / 2 - 6, cy - bh / 2 - 6, low(bw, bh) - BONE - 4], hi: [cx + bw / 2 + 6, cy + bh / 2 + 6, -BONE + 2], width: 1.3, along: c.spaced(Math.round(c.length / 2.1)).flatMap((p) => [0.5, 1.2].map((d) => D.at(p[0], p[1], BONE + 0.3 + d))), name: n("the dural flap", "硬膜瓣") });
  }
  if (o.star) {
    const { c, corners } = o.star, k = corners.length, len = o.star.len ?? 15;
    corners.forEach((a, i) => {
      const b = corners[(i + 1) % k], mid: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, side = Math.sign((c[0] - mid[0]) * nx + (c[1] - mid[1]) * ny) || 1, way: P2 = [nx * side, ny * side], tri = outline([a, b, c], false), inn = -win(...mid), cs = [-1, 1].flatMap((q) => [-8, len + 4].map((v): P2 => [mid[0] + ((b[0] - a[0]) / L) * (L / 2 + 4) * q - way[0] * v, mid[1] + ((b[1] - a[1]) / L) * (L / 2 + 4) * q - way[1] * v]));
      const steps = (p: P2): number => Math.round(Math.hypot(p[0] - c[0], p[1] - c[1]) / 2.6), ray = (p: P2): V3[] => Array.from({ length: steps(p) + 1 }, (_, j) => j / steps(p)).flatMap((u) => [0.5, 1.2].map((d) => D.at(c[0] + (p[0] - c[0]) * u, c[1] + (p[1] - c[1]) * u, BONE + 0.3 + d + sag(c[0] + (p[0] - c[0]) * u, c[1] + (p[1] - c[1]) * u))));
      margins.push({ id: `leaf${i}`, in: "dura", region: tri, lo: [Math.min(a[0], b[0], c[0]) - 2, Math.min(a[1], b[1], c[1]) - 2, low(bw, bh) - BONE - 4], hi: [Math.max(a[0], b[0], c[0]) + 2, Math.max(a[1], b[1], c[1]) + 2, -BONE + 2], width: 1.3, along: i ? ray(a) : corners.flatMap(ray), name: n("the dura, like a star", "放射状切开的硬膜") });
      vols.push({ id: `turned${i}`, name: n("a leaf of dura, held back", "翻开并牵引的硬膜瓣"), solid: turned([a, b], way, len, D.d, { thick: 1.4, from: BONE + 0.9, over: -0.6, rolls: 1.0, seed: 11 + i, ramp: [Math.min(-2.5, inn - 5), inn + 1.5], leaf: true }), lo: [Math.min(...cs.map((p) => p[0])), Math.min(...cs.map((p) => p[1])), Math.min(...cs.map((p) => D.z(...p))) - BONE - 3], hi: [Math.max(...cs.map((p) => p[0])), Math.max(...cs.map((p) => p[1])), Math.max(...cs.map((p) => D.z(...p))) + 7], h: 0.62, moves: 0.1, hidden: !o.open, still: true, layers: [{ kind: "dura-inner" }] });
    });
  }
  if (o.net) props.push(net(C, (x, y) => Math.max(win(x, y) - 2, o.net!.not ? -o.net!.not(x, y) : -9), { w: bw + 2, h: bh + 2, c: [cx, cy] }, o.net.count, o.net.seed));
  if (o.film !== false) props.push({ ...film(C, bw + 4, bh + 4, [cx, cy], 60, (x, y) => win(x, y) - 3), shown: !!o.open });
  return {
    view: o.micro ? "micro" : "open", size, camera: { at: [ax - size * 3.1 * lx, ay - size * 3.1 * ly, size * 3.1 + D.z(ax, ay) - (o.aim ?? 8)], target: [ax, ay, D.z(ax, ay) - (o.aim ?? 8)], up: [0, 1, 0], fov: 14.4 },
    volumes: vols, tubes: o.tubes, slits: o.slits, margins: [...margins, ...(o.margins ?? [])], regions: o.regions, props: [...props, ...(o.props ?? [])], spots: { bleed: D.at(cx, cy, PIA), ...(o.spots ?? {}) },
    lo: [cx - bw / 2 - 20, cy - bh / 2 - 20, low(bw, bh) - PIA - down - 3], hi: [cx + bw / 2 + 20, cy + bh / 2 + 20, 14], drape: { shape: "slot", w: bw + 2 * (o.drape ?? 12), h: bh + 2 * (o.drape ?? 12), z: 0 }, breathes: [0, 0, 0.35], basin: o.basin,
  };
}
/** Dura cut round, turned back, its edge held. */
export function openDura(o: Bay, say: { cut?: Name; turn?: Name; tool?: string } = {}): Goal[] {
  const { D } = o, { base, cut } = o.flap!, mid: P2 = [(base[0][0] + base[1][0]) / 2, (base[0][1] + base[1][1]) / 2], far = new Curve(cut.map(([x, y]): V3 => [x, y, 0]), 8).at(0.5);
  return [
    { do: "sep", margin: "dura-flap", tool: say.tool ?? "dura-scissors", share: 0.82, say: say.cut ?? n("Nick the dura, then open it round along the line with fine scissors. Stay off the brain", "先在硬膜上切一小口，再用细剪沿线剪开，勿伤脑表面") },
    { do: "flap", margin: "dura-flap", turn: 2.7, first: (t) => { hinge(t, "dura-flap", D.at(mid[0], mid[1], BONE + 0.3), [far[0] - mid[0], far[1] - mid[1], 0], D.up(...mid), 7); show(t, true, "arachnoid"); }, say: say.turn ?? n("Lift the edge of the dura and turn the flap back over its base", "提起硬膜缘，向基底侧翻开硬膜瓣"), then: (t) => { vanish(t, "dura-flap"); show(t, true, "dura-fold"); for (const id of t.field.tubes.keys()) if (id.startsWith("mma")) t.field.show(id, false); } },
  ];
}
/** Dura opened from a nick to a star, each leaf turned out and held. */
export function openStar(o: Bay, first: Name): Goal[] {
  const { D } = o, { c, corners } = o.star!, k = corners.length;
  return [
    { do: "sep", margin: "leaf0", tool: "dura-scissors", share: 0.8, first: (t) => show(t, true, "arachnoid"), say: first },
    ...corners.map((a, i): Goal => { const b = corners[(i + 1) % k], mid: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return { do: "flap", margin: `leaf${i}`, turn: 2.6, first: (t) => { hinge(t, `leaf${i}`, D.at(mid[0], mid[1], BONE + 0.3), [c[0] - mid[0], c[1] - mid[1], 0], D.up(...mid), 6); for (const id of t.field.tubes.keys()) if (id.startsWith("mma")) t.field.show(id, false); }, say: n(`Turn leaf ${i + 1} of ${k} out over the bone edge and hold it with a stitch`, `将第${i + 1}瓣（共${k}瓣）硬膜翻向骨缘，缝线牵引固定`), then: (t) => { vanish(t, `leaf${i}`); show(t, true, `turned${i}`); } }; }),
  ];
}
/** A small vessel burnt with the bipolar and cut: a feeder. */
export const cutFeeder = (tube: string, u: number, of: Name, gap = 0.12): Goal[] => [
  { do: "clip", tube, at: [u - gap, u + gap], tool: "fine-coag", kind: "tie", of, say: n(`Coagulate ${of.en} at both marks`, `在两处标记电凝${of.zh}`), then: (t) => { for (const c of t.field.tubes.get(tube)!.closures) if (c.kind === "tie") c.kind = "burnt"; t.field.epoch++; } },
  { do: "divide", tube, at: u, tool: "microscissors", say: n(`Cut ${of.en} between the burnt points`, `在电凝处之间剪断${of.zh}`) },
];
addTool("micro-knife", "scalpel", "Micro knife and scissors", "显微刀与显微剪", { r: 0.7, speed: 7 });
addTool("fine-coag", "tie", "Fine bipolar, low power", "精细双极（低功率）", { model: "bipolar", sound: "cautery" });
/** A sheet of dural substitute cut to an outline, lying on the dura. */
export const graftSheet = (id: string, D: Dome, edge: P2[], name: Name, d = BONE + 0.1): PropSpec => { const c: P2 = [edge.reduce((a, p) => a + p[0], 0) / edge.length, edge.reduce((a, p) => a + p[1], 0) / edge.length], at = D.at(c[0], c[1], d); return { id, name, model: "dura-graft", at, up: [0, 1, 0], size: 1, args: { edge: edge.map((p) => { const q = D.at(p[0], p[1], d); return [q[0] - at[0], q[1] - at[1], q[2] - at[2]] as V3; }) } }; };
addProp("dura-graft", (_S, a) => {
  const e = a.edge as V3[], c = new Curve([...e, e[0]], 6), f = (k: number) => (u: number, v: number): V3 => { const p = c.at(v), r = Math.sqrt(u), w = 0.55 * noise3(p[0] * r / 9, p[1] * r / 9, 3) + 0.16 * noise3(p[0] * r / 2.6, p[1] * r / 2.6, 1) + 0.07 * noise3(p[0] * r / 0.9, p[1] * r / 0.9, 5); return [p[0] * r, p[1] * r, p[2] * r * r + w * (1 - 0.6 * u) + k]; };
  return { parts: [{ s: join(sheet(f(0.35), 60, 200), sheet((u, v) => f(-0.35)(u, 1 - v), 22, 90), sheet((u, v) => f(0.35 - 0.7 * u)(1, v), 2, 90)), m: "glove" }], sink: 10 };
});
/** The seam round it, to be sewn. */
export const seam = (id: string, D: Dome, pts: P2[], name: Name, thread: SlitSpec["thread"] = "prolene"): SlitSpec => ({ id, name, path: pts.map((p) => D.at(p[0], p[1], BONE + 0.2)), out: pts.map((p) => D.up(p[0], p[1])), depth: 1, max: 1.5, in: ["thread"], spring: 0, thread });

/* ---------------- the ear (a left ear, seen from the side of the head: the face to the left, −x; the crown up) ---------------- */

addTissue("mastoid", "bone", { a: [0.54, 0.425, 0.295], b: [0.66, 0.555, 0.42], c: [0.42, 0.06, 0.045], vessels: 0.35, sheet: 9, relief: [0.04, 0.07, 0.05], size: 2.2, rough: 0.42, wet: 0.9, ooze: 0.7 });
addTissue("air-cells", "bone", { a: [0.47, 0.30, 0.215], b: [0.62, 0.455, 0.345], c: [0.42, 0.045, 0.040], vessels: 0.8, sheet: 6, relief: [0.05, 0.08, 0.06], size: 1.6, rough: 0.34, wet: 1, ooze: 1.8 });
addTissue("cell-lining", "bone", { a: [0.42, 0.205, 0.150], b: [0.57, 0.345, 0.265], c: [0.36, 0.020, 0.022], vessels: 1, sheet: 4.5, relief: [0.04, 0.05, 0.02], size: 1.3, rough: 0.26, wet: 1, ooze: 2.4 });
addTissue("otic-bone", "bone", { a: [0.66, 0.59, 0.46], b: [0.75, 0.69, 0.565], c: [0.55, 0.20, 0.15], vessels: 0.06, sheet: 12, relief: [0.015, 0.025, 0.012], size: 3, rough: 0.2, wet: 1, ooze: 0.1 });
addTissue("facial-plate", "bone", { a: [0.60, 0.42, 0.34], b: [0.72, 0.56, 0.46], c: [0.48, 0.045, 0.045], vessels: 1, sheet: 3.6, relief: [0.02, 0.03, 0.01], rough: 0.24, wet: 1, ooze: 0.4 });
addTissue("blue-plate", "bone", { a: [0.31, 0.265, 0.285], b: [0.45, 0.385, 0.385], c: [0.24, 0.05, 0.10], vessels: 0.6, sheet: 7, relief: [0.03, 0.03, 0.01], rough: 0.26, wet: 1, ooze: 0.8 });
addTissue("dura-plate", "bone", { a: [0.52, 0.33, 0.295], b: [0.63, 0.46, 0.41], c: [0.44, 0.03, 0.035], vessels: 0.9, sheet: 9, relief: [0.03, 0.03, 0.01], rough: 0.28, wet: 1, ooze: 0.8 });
addTissue("ossicle", "bone", { a: [0.68, 0.60, 0.45], b: [0.78, 0.71, 0.57], c: [0.5, 0.05, 0.05], vessels: 0.3, sheet: 2.6, relief: [0.02, 0.03, 0.01], rough: 0.24, wet: 1, ooze: 0.1 });
addTissue("facial", "nerve", { a: [0.58, 0.46, 0.35], b: [0.71, 0.60, 0.48], c: [0.44, 0.035, 0.04], under: [0.85, 0.55, 0.4], thin: 0.3, vessels: 1, sheet: 4.5, size: 0.5, relief: [0.04, 0.06, 0.02], rough: 0.26, wet: 1 });
addTissue("facial-tumour", "tumour", { a: [0.52, 0.375, 0.235], b: [0.66, 0.525, 0.36], c: [0.40, 0.030, 0.034], under: [0.85, 0.5, 0.25], thin: 0.4, size: 2.4, vessels: 1, sheet: 5, relief: [0.05, 0.05, 0.02], rough: 0.24, wet: 1, ooze: 2 });
addTissue("window-skin", "cyst", { a: [0.27, 0.175, 0.155], b: [0.40, 0.29, 0.255], c: [0.3, 0.03, 0.05], under: [0.4, 0.3, 0.4], thin: 0.9, vessels: 0.4, sheet: 3, relief: [0.02, 0.02, 0.01], rough: 0.12, wet: 1, ooze: 0 });
addTissue("drum", "cyst", { a: [0.50, 0.44, 0.40], b: [0.62, 0.56, 0.51], c: [0.44, 0.06, 0.05], under: [0.6, 0.5, 0.45], thin: 0.7, vessels: 0.6, sheet: 4, relief: [0.02, 0.02, 0.01], rough: 0.2, wet: 1, ooze: 0 });
addTissue("periosteum", "fascia", { a: [0.50, 0.185, 0.145], b: [0.63, 0.33, 0.265], c: [0.40, 0.03, 0.03], vessels: 0.9, sheet: 15, relief: [0.05, 0.06, 0.03], size: 2.4, rough: 0.32, wet: 1, ooze: 1.4 });

addTool("small-diamond", "burr", "1 mm diamond burr, slow, with irrigation", "1 mm金刚砂磨钻（低速、持续冲水）", { r: 3.4, speed: 10 });

/** The auricle standing out from the head, its canal at the origin (−x the face, +y the crown). `back` gives only the part behind the canal, to be folded forward. */
export function auricle(o: { back?: boolean } = {}): Sdf {
  const edge = outline([[-5, 21], [2, 29], [12, 31], [21, 27], [26, 17], [25.5, 5], [20, -8], [13, -18], [8, -26], [1, -30], [-5, -27], [-6, -18], [-7, -10], [-8, -2], [-7, 8]]);
  const helix = tube([[-7, 4, 0], [-8, 12, 0], [-5, 20.5, 0], [2, 28, 0], [12, 30, 0], [20.6, 26, 0], [25, 16.6, 0], [24.4, 5, 0], [19.4, -7, 0], [13, -16.6, 0], [9, -21, 0]], 1), anti = tube([[6, -17.5, 0], [11.4, -12, 0], [15.6, -3, 0], [15.4, 7, 0], [11.6, 14, 0], [7, 20.6, 0]], 1), anti2 = tube([[13.6, 11, 0], [8, 14.6, 0], [2, 16, 0]], 1);
  const rise: Flat = (x, y) => 5 + 0.40 * Math.max(-6, x) + 0.0012 * y * y + 3.4 * Math.exp(-((Math.max(0, helix(x, y, 0)) / 2.5) ** 2)) + 3.6 * Math.exp(-((Math.max(0, anti(x, y, 0)) / 3.0) ** 2)) + 2.2 * Math.exp(-((Math.max(0, anti2(x, y, 0)) / 2.4) ** 2)) - 8.5 * smooth(1.12, 0.62, Math.hypot((x - 4.6) / 10.5, (y + 1.5) / 14.5)) + 1.8 * Math.exp(-(((x - 2) / 7) ** 2) - ((y + 23) / 6) ** 2);
  const lobe = 2.1, plate0: Sdf = (x, y, z) => { const e = edge(x, y), r = rise(x, y), t = lobe * Math.sqrt(clamp(-e / 2.2, 0.02, 1)); return Math.max(Math.abs(z - r) - t, e) * 0.55; };
  if (o.back) return (x, y, z) => Math.max(plate0(x, y, z), 5 - x);
  const tragus = blend(2, capsule([-7.6, -5, 4], [-4.8, -1.6, 7.0], 2.9, 2.0), capsule([-4, -13.6, 3], [2.6, -13.4, 6.2], 3, 2.2)), canal = capsule([-0.6, -0.6, 6], [-3, 0, -16], 2.9, 2.8), crus = capsule([-4.4, 5.4, 2], [6, 1.6, -0.6], 2.6, 1.4);
  return cut(blend(2.4, plate0, tragus, crus), canal, 1);
}
/** What is given of the wound behind the ear. */
export interface Behind {
  size?: number;
  at?: P2;
  /** The cut: behind the crease unless given. */
  path?: P2[];
  max?: number;
  /** The ear lies as it should, seen from its front. */
  rest?: boolean;
  open?: boolean;
  props?: PropSpec[];
  spots?: FieldSpec["spots"];
  regions?: FieldSpec["regions"];
  slits?: SlitSpec[];
  /** Taken from the bone already. */
  gone?: Sdf;
  w?: number;
  h?: number;
}
/** The outer table behind the ear: `EAR.at(x, y, d)` is `d` mm under it. The ear canal opens at (−18, 0). */
export const EAR = land((x, y) => -(x * x) / 190 - (y * y) / 210 + 2.6 * Math.exp(-(((x - 1) / 13) ** 2) - ((y + 8) / 17) ** 2) - 9 * smooth(-20, -38, y) - 5 * Math.exp(-(((x + 19) / 5.6) ** 2) - ((y + 1) / 6.4) ** 2));
export const SKIN = 7.4;
export function behindEar(o: Behind = {}): FieldSpec {
  const W = o.w ?? 112, H = o.h ?? 108, [ax, ay] = o.at ?? [2, 2], size = o.size ?? 88, path = o.path ?? [[6, 36], [10.5, 22], [11.5, 6], [8.5, -10], [1, -25]] as P2[];
  const smoothTop = land((x, y) => -(x * x) / 170 - (y * y) / 200 + 1.4 * Math.exp(-(((x - 1) / 13) ** 2) - ((y + 8) / 17) ** 2) - 7 * smooth(-22, -44, y) - 2.4 * Math.exp(-(((x + 5) / 5) ** 2) - (y / 30) ** 2)), skinZ: Flat = (x, y) => smoothTop.z(x, y) + SKIN, plan: Flat = (x, y) => (Math.abs((x - ax) / (W / 2)) ** 5 + Math.abs((y - ay) / (H / 2)) ** 5) ** 0.2 - 1;
  const mouth = capsule([-18.6, -0.6, 14], [-21, 0, -14], 3, 2.8), skin = rough((x, y, z) => Math.max((z - skinZ(x, y)) * 0.96, (EAR.d(x, y, z) + 0.12), plan(x, y) * 50, o.rest ? -mouth(x, y, z) : -99), 0.12, 6, 3);
  const flat = auricle(), atRest: Sdf = (x, y, z) => flat(x + 18, y, z - 6.4), rim = outline([[-9, 15], [-12, 25], [-20, 31.5], [-31, 31], [-39, 23], [-41.5, 10], [-39, -3], [-33, -13], [-27, -21], [-22, -28.5], [-15, -30], [-11, -24], [-9, -14], [-7.6, 0]]);
  const dome0: Flat = (x, y) => { const e = -rim(x, y), sx = clamp((-8 - x) / 9, 0, 1); return skinZ(x, y) + 0.4 + 9.4 * smooth(0, 1, sx) + 2.6 * Math.exp(-(((x + 18) / 7.4) ** 2) - ((y - 3) / 12) ** 2) - 0.16 * Math.max(0, -20 - x) - 1.9 * Math.exp(-(((e - 5.4) / 1.9) ** 2)) * smooth(-14, -22, x) * smooth(-18, -8, y) - 1.3 * Math.exp(-(((x + 27.5 - 0.10 * y) / 2.2) ** 2)) * smooth(-16, -6, y) * smooth(24, 16, y) + 0.3 * noise3(x / 5, y / 7, 3) - 3.2 * (1 - Math.sqrt(clamp(e / 3.4, 0, 1))); };
  const pinna: Sdf = o.rest ? atRest : (x, y, z) => { const t = dome0(x, y); return Math.max((z - t) * 0.72, rim(x, y) * 0.9, x > -13 ? -99 : (t - 5.6 - z) * 0.7); };
  const eac = capsule([-18, 0, 6], [-18, 0, -14], 4.3), spine = capsule([-12.4, 5.2, -1.2], [-14.8, 4.2, -1.4], 1.5, 0.8), line = capsule([-22, 11, -1.4], [18, 17, -2.4], 2.2, 1.6), b0 = blend(2.6, (x: number, y: number, z: number): number => EAR.d(x, y, z) < 0 ? -EAR.d(x, y, z) : -EAR.d(x, y, z), spine, line);
  const skull: Sdf = (x, y, z) => Math.max(b0(x, y, z) - 0.35 * noise3(x / 5, y / 5, 2), EAR.d(x, y, z) - 9, plan(x, y) * 50 + 2, -eac(x, y, z), o.gone ? -o.gone(x, y, z) : -99) * 0.95, slitZ = (p: P2): V3 => [p[0], p[1], skinZ(...p)];
  return {
    view: "open", size, camera: { at: [ax, ay - size * 0.25, size * 3.1], target: [ax, ay, 2], up: [0, 1, 0], fov: 14.4 },
    volumes: [
      { id: "skin", name: n("the skin and the layer over the bone", "皮肤与肌骨膜层"), solid: skin, lo: [ax - W / 2 - 1, ay - H / 2 - 1, -26], hi: [ax + W / 2 + 1, ay + H / 2 + 1, 11], h: 0.95, moves: 0.6, layers: [{ kind: "skin", in: (x, y, z) => skinZ(x, y) - z - 1.9 }, { kind: "fat", in: (x, y, z) => skinZ(x, y) - z - 4.4 }, { kind: "periosteum" }] },
      { id: "pinna", name: n("the ear", "耳廓"), solid: pinna, lo: o.rest ? [-30, -34, -2] : [-44, -33, 0], hi: o.rest ? [12, 36, 28] : [-5, 34, 24], h: 0.62, moves: 0.8, layers: [{ kind: "skin" }] },
      { id: "bone", name: n("the mastoid bone", "乳突骨皮质"), solid: skull, lo: [ax - W / 2, ay - H / 2, -34], hi: [ax + W / 2, ay + H / 2, 5], h: 0.95, moves: 0, layers: [{ kind: "scraps", in: (x, y, z) => 1.1 * (0.36 - fbm3(x / 9 + 2, y / 9, 3, 3)) - 0.4 * fbm3(x / 1.8, y / 1.8, z / 1.8, 2), to: 0.6 }, { kind: "mastoid", to: 2 }, { kind: "air-cells" }] },
    ],
    slits: [{ id: "wound", name: n("the cut behind the ear", "耳后切口"), path: path.map(slitZ), out: [0, 0, 1], depth: SKIN + 2.5, max: o.max ?? 34, in: ["skin"], open: o.open, thread: "nylon" }, ...(o.slits ?? [])],
    props: o.props, regions: o.regions, spots: { bleed: EAR.at(9, 4, 0), canal: [-18, 0, -2], ...o.spots },
    lo: [ax - W / 2 - 4, ay - H / 2 - 4, -34], hi: [ax + W / 2 + 4, ay + H / 2 + 4, 34], drape: { shape: "slot", w: W - 7, h: H - 7, z: 3 }, breathes: [0, 0, 0.15],
  };
}
/** The course of the facial nerve: behind the oval window, round its second bend below the lateral canal, and down to its foramen. */
export const FACIAL: V3[] = [[-16, 7.4, -20], [-11, 5.4, -19], [-7, 2.4, -17.8], [-5.4, -2, -17], [-4.7, -8, -16], [-4.3, -14, -14.8], [-4.8, -20, -13.2], [-7, -27, -11.5]];
const CHORDA: V3[] = [[-4.6, -9.4, -15.6], [-8.9, -5.4, -14.8], [-12.2, 0, -14], [-13.4, 4.6, -13.6], [-16, 8, -13.6]], SIG: V3[] = [[19, 30, -9], [16.6, 18, -8.8], [14.7, 6, -9.4], [14.5, -6, -10.6], [15.6, -18, -13], [19, -30, -17]];
/** Under the microscope: the mastoid as it is hollowed out, and what lies in it. */
export interface EarSpec {
  size?: number;
  at?: V3;
  lean?: P2;
  /** Drilled already as far as this. */
  drilled?: "none" | "cells" | "recess" | "canal";
  /** The chorda tympani is drawn unless this is false. */
  chorda?: boolean;
  /** A swelling in the nerve's course. */
  swelling?: Sdf;
  nerve?: (u: number) => number;
  cells?: number;
  extra?: VolSpec[];
  tubes?: TubeSpec[];
  props?: PropSpec[];
  margins?: MarginSpec[];
  regions?: FieldSpec["regions"];
  slits?: SlitSpec[];
  spots?: FieldSpec["spots"];
  h?: number;
  /** Only this block of the bone, for a closer look. */
  block?: { lo: V3; hi: V3 };
}
const facialAt = (k: number): Sdf => tube(FACIAL.map(([x, y, z]): V3 => [x, y, z]), k);
/** Little hollows, close packed, thin walls between them. Negative inside one. */
const cells = (gap: number): Sdf => {
  const h3 = (i: number, j: number, k: number, q: number): number => { let a = (i * 374761393 + j * 668265263 + k * 2147483647 + q * 1274126177) | 0; a = Math.imul(a ^ (a >>> 13), 1274126177); a ^= a >>> 16; return (a >>> 0) / 4294967296; };
  return (x0, y0, z0) => { const x = x0 + 1.1 * noise3(x0 / 2.3, y0 / 2.3, z0 / 2.3), y = y0 + 1.1 * noise3(y0 / 2.3 + 7, z0 / 2.3, x0 / 2.3), z = z0, X = x / gap, Y = y / gap, Z = z / gap, i = Math.floor(X), j = Math.floor(Y), k = Math.floor(Z); let d = 9; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) { const I = i + a, J = j + b, K = k + c, dx = X - I - 0.2 - 0.6 * h3(I, J, K, 1), dy = Y - J - 0.2 - 0.6 * h3(I, J, K, 2), dz = Z - K - 0.2 - 0.6 * h3(I, J, K, 3), e = Math.sqrt(dx * dx + dy * dy + dz * dz) - 0.22 - 0.36 * h3(I, J, K, 4) ** 1.4; if (e < d) d = e; } return d * gap; };
};
export function ear(o: EarSpec = {}): FieldSpec {
  const size = o.size ?? 46, at = o.at ?? [0, -0.5, -9], [lx, ly] = o.lean ?? [0.02, 0.05];
  const nerve = facialAt(1), sig = tube(SIG, 5.2), eac = capsule([-19.4, 0, 6], [-19, -0.4, -13.6], 5, 4.6), lsc = tube([[-8.4, 6, -18], [-6.4, 4.4, -16], [-3, 3.9, -15], [0.4, 5, -16], [2, 7.6, -18.6]], 1.6), teg = (x: number, y: number, z: number): number => (17.5 + 0.10 * z + 0.02 * x + 0.7 * noise3(x / 8, z / 8, 2) - y) * 0.98, swell = o.swelling;
  const attic = blend(2, capsule([-1, 8.6, -14.6], [-8, 8.4, -14.2], 3.4, 3), capsule([-8, 8.4, -14.2], [-16, 8.6, -15], 3, 3.6)), tymp = ellipsoid([-12, -0.6, -19], [5.6, 8.4, 3.9]), hollow = blend(1.6, attic, tymp), prom = ellipsoid([-12.6, -1.4, -24.6], [4.6, 5, 4.4]), niche = blend(0.4, capsule([-7.6, -3.0, -19.6], [-9.0, -2.8, -22.6], 1.4, 1.15), capsule([-9.0, -2.8, -23], [-10.6, -2.3, -26.4], 0.75, 0.75));
  const incus = blend(0.7, ellipsoid([-12.6, 8.2, -13.4], [2.6, 2.2, 1.9]), capsule([-11.4, 8, -13.6], [-7.4, 7.2, -14.2], 1.45, 0.62), capsule([-12, 7.2, -14], [-10.7, 2.8, -18.6], 0.95, 0.5)), stapes = blend(0.3, tube([[-10.7, 2.6, -18.9], [-11.3, 2.3, -20], [-12.4, 2.2, -21.6]], 0.3), tube([[-10.7, 2.6, -18.9], [-10.4, 1.9, -20], [-10.8, 1.2, -21.6]], 0.3), ellipsoid([-10.7, 2.7, -18.8], [0.6, 0.55, 0.45]));
  // the cavity: wide at the top, its floor the lateral canal, the nerve's canal and the plates over sinus and dura
  const oval: Flat = (x, y) => (Math.hypot((x - 1.4 - 0.06 * y) / 13.2, (y + 0.5) / 19.5) - 1) * 14, floor: Flat = (x, y) => -15.6 + 4.6 * smooth(-8, -20, y) + 2.2 * smooth(3, 10, x) - 2.6 * Math.exp(-(((x + 3.4) / 5) ** 2) - ((y - 8.4) / 3.6) ** 2) + 1.5 * Math.exp(-(((y - 4.4 - 0.10 * (x + 3) ** 2) / 2) ** 2) - ((x + 3) / 5) ** 2) + 1.1 * Math.exp(-(((x + 4.9) / 2.2) ** 2)) * smooth(3, -1, y), nearNerve = (x: number, y: number, z: number): number => nerve(x, y, z) - 0.75;
  const keep: Sdf = (x, y, z) => Math.min(sig(x, y, z) - 0.85, teg(x, y, z) - 0.9, eac(x, y, z) - 1.35, lsc(x, y, z), nearNerve(x, y, z), swell ? swell(x, y, z) - 1.25 : 9, incus(x, y, z) - 0.6);
  const bowl = rough((x, y, z) => Math.max(oval(x, y) + 0.30 * Math.max(0, -z) - 0.3 * Math.max(0, z + 3), floor(x, y) - z, -keep(x, y, z)), 0.22, 2.2, 7, 2);
  const antrum: Sdf = (x, y, z) => Math.max(Math.hypot((x + 4.5) / 1.45, y - 8.4) - 4.3, -17 - z, x < -9.6 ? -9.6 - x : -9, -keep(x, y, z) + 0.0, incus(x, y, z) < 0.5 && z < -13.5 ? 1 : -9);
  const recess: Sdf = (x, y, z) => Math.max(-19 - z, z + 9, -(nearNerve(x, y, z) - 0.1), -(chordaAt(x, y, z) - 0.55), -(eac(x, y, z) - 1.2), -(lsc(x, y, z) - 0.5), -(incus(x, y, z) - 0.7), side(x, y) + 0.3 * noise3(x / 1.2, y / 1.2, 4));
  const g = o.cells ?? 2.7, hole = cells(g), zone: Sdf = (x, y, z) => Math.max(oval(x, y) - 5, EAR.z(x, y) - 1.7 - (-z) * 0 - 99, z - EAR.z(x, y) + 1.9, floor(x, y) - 2.6 - z), solid0: Sdf = (x, y, z) => Math.max(-EAR.d(x, y, z) - 0.3 * noise3(x / 5, y / 5, 2), EAR.d(x, y, z) - 27, Math.hypot(x, y * 0.9) - 30);
  const dense: Sdf = (x, y, z) => Math.min(eac(x, y, z) - 3.4, z < -6 ? (Math.hypot((x + 11) / 7.4, y / 11) - 1) * 8 : 9);
  const pits: Sdf = (x, y, z) => { const q = Math.max(zone(x, y, z), -dense(x, y, z)); return q > 0.6 ? q : Math.max(hole(x, y, z), q, -(keep(x, y, z) - 0.25)); };
  const body: Sdf = (x, y, z) => { let d = solid0(x, y, z); if (d > 2.5) return d; d = Math.max(d, -(eac(x, y, z)), -(sig(x, y, z) - 0.15), -(teg(x, y, z) - 0.05)); const t = -hollow(x, y, z); if (t > d) d = Math.max(t, Math.min(d, 9)); d = Math.min(d, Math.max(prom(x, y, z), -99)); d = Math.max(d, -niche(x, y, z), -(nerve(x, y, z) - 0.12), swell ? -(swell(x, y, z) - 0.15) : -9); if (z < 0.5 && z > -21) d = Math.max(d, -pits(x, y, z)); return d; };
  const stage = o.drilled ?? "none", solid: Sdf = stage === "none" ? body : (x, y, z) => Math.max(body(x, y, z), -bowl(x, y, z), -antrum(x, y, z), stage === "recess" ? -recess(x, y, z) : -9, stage === "canal" ? -(Math.max(nerve(x, y, z) - 1.5, FACIAL[0][2] - 9 - z)) : -9);
  const bk = o.block, inside: Flat = (x, y) => (bk ? (Math.hypot((x - (bk.lo[0] + bk.hi[0]) / 2) / (bk.hi[0] - bk.lo[0]), (y - (bk.lo[1] + bk.hi[1]) / 2) / (bk.hi[1] - bk.lo[1])) - 0.495) * Math.min(bk.hi[0] - bk.lo[0], bk.hi[1] - bk.lo[1]) : -9);
  const wall: Sdf = (x, y, z) => { const r = Math.hypot((x - 1) / 0.96, (y - 0.5) * 0.80) - 18.6 - 1.2 * noise3(x / 6, y / 6, 4) - 0.55 * Math.max(0, z), top = 6.6 + 1.2 * noise3(x / 9, y / 9, 1) - 3.4 * smooth(3.4, 0, r) - 0.02 * r * r; return Math.max(-r, z - top, EAR.d(x, y, z) + 0.1, Math.hypot(x, y) - 34) * 0.8; };
  return {
    view: "micro", size, camera: { at: [at[0] - size * 3.1 * lx, at[1] - size * 3.1 * ly, at[2] + size * 3.1], target: at, up: [0, 1, 0], fov: 14.4 },
    volumes: [
      { id: "mastoid", name: n("the mastoid", "乳突"), solid: o.block ? (x, y, z) => { const b = Math.max(inside(x, y), z - bk!.hi[2] + 0.8); return b > 1.5 ? b : Math.max(solid(x, y, z), b); } : solid, lo: o.block?.lo ?? [-25, -25, -27], hi: o.block?.hi ?? [22, 21, 3.4], h: o.h ?? 0.40, moves: 0, layers: [{ kind: "skin", in: (x, y, z) => eac(x, y, z) - 0.6 }, { kind: "facial-plate", in: (x, y, z) => Math.min(Math.max(nerve(x, y, z) - 1.05, -20.5 - z), swell ? swell(x, y, z) - 1.6 : 9) }, { kind: "otic-bone", in: (x, y, z) => Math.min(lsc(x, y, z) - 0.25, prom(x, y, z) - 1, Math.max(z + 20.4, -9)) }, { kind: "blue-plate", in: (x, y, z) => sig(x, y, z) - 1.35 }, { kind: "dura-plate", in: (x, y, z) => teg(x, y, z) - 1.35 }, { kind: "mastoid", in: (x, y, z) => Math.min(eac(x, y, z) - 2, EAR.d(x, y, z) - 1.8) }, { kind: "cell-lining", in: (x, y, z) => { const q = Math.max(zone(x, y, z), -dense(x, y, z)); return q > 0 ? q : hole(x, y, z) - 0.10; } }, { kind: "air-cells" }] },
      { id: "incus", name: n("the incus", "砧骨"), solid: union(incus, stapes), lo: [-16, 0, -22.4], hi: [-6, 11, -11], h: 0.2, moves: 0.05, critical: true, layers: [{ kind: "ossicle" }] },
      { id: "drum", name: n("the eardrum", "鼓膜"), solid: (x, y, z) => { const q = z + 16.4 - 0.35 * (x + 19) - 0.8 * Math.exp(-((x + 19) ** 2 + y ** 2) / 5); return Math.max(Math.abs(q) - 0.3, Math.hypot(x + 19, y + 0.4) - 4.72) * 0.9; }, lo: [-25, -6, -19.4], hi: [-13.4, 5.4, -13.4], h: 0.3, moves: 0.1, still: true, layers: [{ kind: "drum" }] },
      { id: "windows", name: n("the round window membrane", "圆窗膜"), solid: ellipsoid([-9.0, -2.8, -22.9], [1.25, 1.25, 0.22]), lo: [-10.8, -4.5, -23.6], hi: [-7.2, -1.1, -22.2], h: 0.16, moves: 0.05, layers: [{ kind: "window-skin" }] },
      ...(o.block ? [{ id: "beyond", solid: (x: number, y: number, z: number) => { const b = -Math.max(inside(x, y), z - bk!.hi[2] + 0.75); return b > 1.5 ? b : Math.max(solid(x, y, z), b); }, lo: [-32, -25, -27] as V3, hi: [15, 24, 3.4] as V3, h: 0.62, moves: 0, still: true, layers: [{ kind: "skin", in: (x: number, y: number, z: number) => eac(x, y, z) - 0.6 }, { kind: "facial-plate", in: (x: number, y: number, z: number) => nerve(x, y, z) - 1.05 }, { kind: "otic-bone", in: (x: number, y: number, z: number) => lsc(x, y, z) - 0.7 }, { kind: "blue-plate", in: (x: number, y: number, z: number) => sig(x, y, z) - 1.35 }, { kind: "mastoid", in: (x: number, y: number, z: number) => Math.min(eac(x, y, z) - 2, EAR.d(x, y, z) - 1.8) }, { kind: "air-cells" }] }] : [{ id: "edge", name: n("the edge of the wound, held back", "牵开的切口边缘"), solid: wall, lo: [-34, -34, -9], hi: [34, 34, 9], h: 0.85, moves: 0.2, still: true, layers: [{ kind: "skin", in: (x: number, y: number, z: number) => 5.4 + 1.2 * noise3(x / 9, y / 9, 1) - z - 2.6 * smooth(3.4, 0, Math.hypot((x - 1) / 0.96, (y - 0.5) * 0.80) - 18.6) }, { kind: "fat", in: (_x: number, _y: number, z: number) => 2.6 - z }, { kind: "periosteum" }] } as VolSpec]),
      { id: "middle", name: n("the dura of the middle fossa", "颅中窝硬脑膜"), solid: (x, y, z) => Math.max(teg(x, y, z), y - 25, Math.abs(x) - 24, z + 3, -24 - z), lo: [-24, 13, -24], hi: [22, 25, -3], h: 0.8, moves: 0.2, beats: 0.4, still: true, layers: [{ kind: "dura-mater" }] },
      ...(o.extra ?? []),
    ],
    tubes: [
      { id: "facial", name: n("the facial nerve", "面神经"), kind: "facial", critical: true, moves: 0.05, r: o.nerve ?? 0.92, pts: FACIAL }, ...(o.chorda === false ? [] : [{ id: "chorda", name: n("the chorda tympani", "鼓索神经"), kind: "facial", critical: true, moves: 0.05, r: 0.27, pts: CHORDA }]),
      { id: "sigmoid", name: n("the sigmoid sinus", "乙状窦"), kind: "pial-vein", flow: "vein", critical: true, moves: 0.05, r: 5.1, pts: SIG }, { id: "stapedius", kind: "tendon", moves: 0.05, r: 0.17, pts: [[-8, 1.4, -19.6], [-10.5, 2.4, -19.1]] }, ...(o.tubes ?? []),
    ],
    slits: o.slits, margins: o.margins, props: o.props,
    regions: {
      cortex: { in: "mastoid", region: (x, y, z) => Math.max(bowl(x, y, z), -5.2 - z), lo: [-15, -23, -5.4], hi: [19, 21, 4], name: n("the outer bone of the mastoid", "乳突骨皮质") }, cells: { in: "mastoid", region: (x, y, z) => Math.max(bowl(x, y, z), z + 5.2), lo: [-14, -21, -19], hi: [16, 19, -5], name: n("the air cells, between the ear canal, the dura plate and the sinus", "气房：前为外耳道后壁，上为鼓室盖，后为乙状窦骨板") },
      antrum: { in: "mastoid", region: antrum, lo: [-12, 3, -17.2], hi: [3, 13.5, -8], name: n("the last bone over the antrum", "鼓窦外侧骨质") }, recess: { in: "mastoid", region: recess, lo: [-13, -7, -19.2], hi: [-4, 4.6, -9], name: n("the facial recess, between the facial nerve and the chorda tympani", "面隐窝（面神经与鼓索之间）") }, ...o.regions,
    },
    spots: { lsc: [-3, 4.6, -13.4], incus: [-7.9, 7.4, -13.2], fn: [-5, -7, -15], fn2: [-4.4, -13, -13.8], chorda: CHORDA[1], sinus: [9.4, -2, -7.4], dura: [2, 16.2, -9], window: [-9.0, -2.8, -21.9], wash: [0, 0, -14], bleed: [4, -4, -13], ...o.spots },
    lo: [-34, -34, -28], hi: [34, 34, 12], drape: { shape: "none", w: 0, h: 0, z: 0 },
  };
}
const chordaAt = tube(CHORDA, 0.27), side: Flat = (x, y) => { return Math.max(Math.hypot((x + 9.6 + 0.24 * y) / 1.15, (y + 0.7) / 1.8) - 2.7, x + 6.4) * 0.8; };

/** The implant that lies under the scalp: a titanium case and, beyond it, the coil in clear silicone with its magnet. Long axis +y. `flat`: only the pattern, for marking the bone. */
addProp("ci-receiver", (S, a) => {
  const k = S / 56, w = 13.6 * k, z = 4.4 * k, ringR = 14 * k, cy = 11 * k, body = (hw: number, hl: number, top: number, bot: number, y0: number, pw = 4): Shape => { const N = 56, r: V3[] = Array.from({ length: N }, (_, i): V3 => { const t = (i / N) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), q = (Math.abs(c) ** pw + Math.abs(s) ** pw) ** (-1 / pw); return [c * q * hw, s * q * hl + y0, 0]; }); const at = (u: number, v: number): V3 => { const p = r[Math.floor(v * N) % N], e = u < 0.25 ? 1 - 0 * u : 1, prof: [number, number][] = [[0, bot], [0.93, bot], [1, bot + (top - bot) * 0.35], [1, top - (top - bot) * 0.35], [0.93, top], [0, top]], j = Math.min(4, Math.floor(u * 5)), f = u * 5 - j, m = prof[j][0] + (prof[j + 1][0] - prof[j][0]) * f, h = prof[j][1] + (prof[j + 1][1] - prof[j][1]) * f; void e; return [p[0] * m, y0 + (p[1] - y0) * m, h]; }; return sheet(at, 40, N); };
  if (a.flat) return { parts: [{ s: join(body(w, 12.4 * k, 0.7, 0, -13 * k, 4), body(ringR, ringR, 0.7, 0, cy, 2)), m: "blue" }], sink: 0 };
  return { parts: [
    { s: body(w * 0.94, 11.4 * k, z, -1.6 * k, -13 * k, 4), m: "titanium" }, { s: join(put(body(w * 0.62, 7 * k, 0.25 * k, 0, 0, 3), [0, -13 * k, z])), m: "satin" },
    { s: body(ringR, ringR, 2.6 * k, -0.4 * k, cy, 2), m: "white" }, { s: join(put(ringOf(11 * k, 0.42 * k, 60), [0, cy, 2.7 * k]), put(ringOf(9.9 * k, 0.42 * k, 60), [0, cy, 2.7 * k])), m: "gold" }, { s: put(lathe([[0, 0.9 * k], [5.2 * k, 0.9 * k], [5.6 * k, 0], [5.6 * k, -1]], 40), [0, cy, 2.4 * k]), m: "titanium" },
    { s: bar([[0, -24 * k, 1.4 * k], [0, -27.5 * k, 1.2 * k]], 2.1 * k, { seg: 14, flat: 0.8 }), m: "white" },
  ], sink: (a.sink as number) ?? S * 0.25 };
});
/** The lead, and at its end the slim array with its row of contacts: it runs along `along`, its tip at the share `phase` of the way. */
addProp("ci-array", (S, a, phase) => {
  const c = new Curve(a.along as V3[], 12), L = c.length, k = clamp(phase, 0.02, 1), len = (a.length as number) ?? 19, u = (mm: number): number => Math.max(0.001, k - mm / L), run = (from: number, to: number, m = 60): V3[] => Array.from({ length: m }, (_, i) => c.at(from + ((to - from) * i) / (m - 1)));
  const contacts = (a.contacts as number) ?? 16, o: Shape[] = [];
  for (let i = 0; i < contacts; i++) { const q = 0.7 + (i * (len - 3)) / contacts; if (k - q / L < 0.004) break; o.push(bar([c.at(u(q + 0.62)), c.at(u(q + 0.3)), c.at(u(q))], S * (0.72 + 0.35 * (i / contacts)), { seg: 12, rings: 4 })); }
  const parts = [{ s: bar(run(0.001, k), (v: number) => { const mm = (1 - v) * k * L; return mm < len ? S * (0.62 + 0.36 * (mm / len)) : S * 1.12; }, { seg: 12, rings: 150 }), m: "white" as const }, { s: join(...o), m: "titanium" as const }];
  if (k * L > len + 1) parts.push({ s: join(...[0, 0.6, 1.2].map((q) => bar([c.at(u(len + q + 0.32)), c.at(u(len + q))], S * 1.5, { seg: 14, rings: 3 }))), m: "white" });
  return { parts, live: 0.008 };
});
/** The headpiece in its sterile sleeve, for talking to the implant through the skin. */
addProp("ci-coil", (S) => ({ parts: [{ s: lathe([[0, 0], [S * 0.5, 0], [S * 0.52, S * 0.05], [S * 0.5, S * 0.15], [S * 0.36, S * 0.2], [0, S * 0.21]], 48, 1), m: "black" }, { s: put(ringOf(S * 0.3, S * 0.012, 48), [0, 0, S * 0.206]), m: "white" }, { s: bar([[S * 0.45, 0, S * 0.12], [S * 0.8, S * 0.12, S * 0.3], [S * 1.4, S * 0.1, S * 0.5], [S * 2.6, S * 0.6, S * 0.4]], S * 0.05, { seg: 10 }), m: "black" }], sink: S * 0.3 }));
/** A thick pad of gauze over the ear, held by turns of bandage. */
addProp("ear-dressing", (S0, _a, phase) => {
  const k = clamp(phase, 0.02, 1), S = S0 * (0.42 + 0.58 * smooth(0, 0.6, k)), pad = (u: number, v: number): V3 => { const t = v * 2 * Math.PI, r = Math.sqrt(u), q = (Math.abs(Math.cos(t)) ** 3 + Math.abs(Math.sin(t)) ** 3) ** (-1 / 3), x = Math.cos(t) * q * r * S * 0.42, y = Math.sin(t) * q * r * S * 0.52; return [x, y, S * 0.17 * (1 - u ** 3) + 0.9 * noise3(x / 5, y / 5, 2) + 0.5 * noise3(x / 1.8, y / 1.8, 5)]; };
  const turnOf = (y0: number, y1: number, lift: number): Shape => sheet((u, v) => { const x = (u - 0.5) * S * 1.9 * k, y = y0 + (y1 - y0) * u + (v - 0.5) * S * 0.24, e = Math.hypot(x / (S * 0.50), y / (S * 0.62)); return [x, y, S * 0.19 * Math.max(0, 1 - e ** 3) + lift - 0.0022 * x * x * 0.6 + 0.5 * noise3(x / 6, v * 9, y0) + 0.09 * Math.sin(v * 95) + 0.35 * noise3(x / 1.6, v * 30, y0)]; }, 70, 40);
  return { parts: [{ s: sheet(pad, 24, 80), m: "glove" }, ...(k > 0.3 ? [{ s: join(turnOf(-S * 0.34, S * 0.02, 4.2), turnOf(S * 0.28, -S * 0.12, 5.2), turnOf(-S * 0.10, S * 0.24, 6.2)), m: "white" as const }] : [])], live: 0.1, sink: 8 };
});
/** A piece of nerve laid along `along`, its ends cut square. */
addProp("nerve-graft", (S, a) => { const c = new Curve(a.along as V3[], 12), one = bar(c, (u) => S * (0.93 + 0.05 * Math.sin(u * 17) + 0.03 * Math.sin(u * 41)), { seg: 22, rings: 90 }), lines = join(...[0.7, 1.9].map((t) => bar(Array.from({ length: 30 }, (_, i): V3 => { const u = 0.02 + (0.96 * i) / 29, p = c.at(u), g = c.tangent(u), x = norm(cross(g, [0, 0, 1])), z = norm(cross(x, g)), w = t + 0.16 * Math.sin(u * 19 + t); return mad(mad(p, x, Math.cos(w) * S * 0.93), z, Math.sin(w) * S * 0.93); }), S * 0.022, { seg: 5, rings: 60 }))); return { parts: [{ s: one, m: "bone" }, { s: lines, m: "red" }], sink: 5 }; });
/** A strip of paper ruler, marked in millimetres. */
addProp("rule-strip", (S) => ({ parts: [{ s: put(block(S * 0.2, S * 1.08, 0.35, 0.1), [0, 0, 0.2]), m: "white" }, { s: join(...Array.from({ length: Math.round(S) + 1 }, (_, i) => { const l = i % 10 === 0 ? 0.13 : i % 5 === 0 ? 0.095 : 0.06; return put(block(S * l, 0.16, 0.05, 0.001), [-S * 0.1 + (S * l) / 2, -S / 2 + i, 0.41]); })), m: "black" }], sink: 6 }));
/** A ribbon of gauze folded into the ear canal, layer on layer. */
addProp("ribbon-pack", (S, a, phase) => { const k = clamp(phase, 0.05, 1), m = Math.round(9 * k) + 1, o: Shape[] = []; for (let i = 0; i < m; i++) { const z = -S * 1.6 + i * S * 0.24, t = i * 2.1; o.push(sheet((u, v) => { const q = (u - 0.5) * S * 0.98, y = (v - 0.5) * S * 0.62, w = 0.10 * S * Math.sin(u * 15 + i) + 0.05 * S * noise3(u * 9, v * 9, i); return [q * Math.cos(t) - y * Math.sin(t), q * Math.sin(t) + y * Math.cos(t), z + w]; }, 26, 12)); } if (k > 0.9) o.push(bar([[S * 0.2, 0, S * 0.4], [S * 0.5, -S * 0.3, S * 0.9], [S * 0.3, -S * 0.9, S * 0.7], [S * 0.6, -S * 1.5, S * 0.2]], S * 0.2, { seg: 8, flat: 0.12, rings: 40 })); return { parts: [{ s: join(...o), m: (a.mat as "gold") ?? "yellow" }], live: 0.1, sink: 0 }; });

export { grow };
