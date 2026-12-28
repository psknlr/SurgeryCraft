/** 008 · A giant plexiform neurofibroma hanging from the right side of the face, taken off behind a fence of ligatures with the facial nerve kept, and the cheek, lip, wing of the nose and lower lid put right in the same sitting. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, ellipsoid, tube, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { clamp, Curve, mad, norm, smooth, type V3 } from "../core/vec.ts";
import { above, baked, closedLine, cloth, crease, cutOn, faceLayers, faceSdf, gauze, ground, hairs, inked, lidField, noseField, onto, openLine, outline, plate2, show, slope, solidProp, towel, vanish, wipe, type FaceSpec, type Flat, type P2 } from "../fields/soft.ts";
import { n, op } from "./book.ts";

addTissue("a8-nf", "skin", { a: [0.34, 0.170, 0.115], b: [0.47, 0.265, 0.185], c: [0.36, 0.09, 0.075], under: [0.75, 0.18, 0.10], size: 3.4, vessels: 0.28, sheet: 60, relief: [0.09, 0.10, 0.06], rough: 0.5 });
addTissue("a8-healed", "skin", { a: [0.46, 0.225, 0.165], b: [0.57, 0.32, 0.245], under: [0.9, 0.2, 0.13], size: 2, relief: [0.05, 0.03, 0.02], rough: 0.32, wet: 0.35 });
addTissue("a8-cafe", "skin", { a: [0.34, 0.175, 0.105], b: [0.42, 0.235, 0.15], size: 1.5 });
addTissue("a8-worms", "tumour", { a: [0.42, 0.265, 0.145], b: [0.60, 0.455, 0.29], c: [0.42, 0.025, 0.03], under: [0.85, 0.5, 0.25], pattern: 1, size: 7, vessels: 0.95, sheet: 21, relief: [0.26, 0.09, 0.03], rough: 0.28, wet: 1, ooze: 4 });
addTissue("a8-parotid", "parotid", { a: [0.46, 0.235, 0.125], b: [0.60, 0.37, 0.225], size: 3.2, vessels: 0.5 });
addTissue("a8-nerve", "nerve", { a: [0.55, 0.45, 0.29], b: [0.67, 0.58, 0.41], c: [0.5, 0.05, 0.04], vessels: 0.7, sheet: 7, size: 0.7 });
addTool("a8-monitor", "stimulator", "Nerve monitor probe", "面神经监测刺激探头", { model: "probe" });

/** The weight has drawn the right side of the face down for years. */
const PULL = (k: number): FaceSpec["pull"] => (x, y) => { const w = smooth(-3, -42, x) * smooth(66, 34, y) * smooth(-74, -40, y); return [-3.5 * k * w, -8.5 * k * w]; };
const NODES: [number, number, number, number][] = [[24, 70, 2.6, 2.2], [38, 92, 3.4, 2.6], [-14, 92, 2.4, 2], [47, -6, 3, 2.4], [12, -52, 2.6, 2], [30, -44, 2, 1.8], [-22, 76, 3, 2.4], [55, 40, 2.6, 2.2], [6, 104, 2, 1.6], [58, 74, 3.2, 2.4]];
const nodules: Flat = (x, y) => { let z = 0; for (const [a, b, r, h] of NODES) { const d = Math.hypot(x - a, y - b); if (d < r * 2) z += h * Math.sqrt(clamp(1 - (d / r) ** 2, 0, 1)); } return z; };
const cafe: Sdf = (x, y, z) => Math.min(Math.hypot((x - 40) / 1.5, y - 62) - 9, Math.hypot(x - 30, (y - 4) / 1.4) - 8, Math.hypot((x + 8) / 1.3, y - 82) - 8) + 2.6 * noise3(x / 5, y / 5, 3) + 0 * z;
const AGE = 0.95;

/** Inside a rectangle with round corners. */
const rounded = (x0: number, y0: number, x1: number, y1: number, r: number): Flat => (x, y) => { const a = Math.abs(x - (x0 + x1) / 2) - (x1 - x0) / 2 + r, b = Math.abs(y - (y0 + y1) / 2) - (y1 - y0) / 2 + r; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r; };

/* ---------------- the whole of it, held out to the side ---------------- */
const CORE: V3[] = [[-46, 6, -22], [-74, 2, -18], [-112, -8, -8], [-170, -22, -4], [-238, -24, -8], [-306, -10, -16]], coreT = new Curve(CORE, 12), RAD = (u: number): number => 34 + 26 * Math.sin(Math.PI * clamp(u * 0.9 + 0.12, 0, 1)) ** 1.4;
const hang: Sdf = (x, y, z) => { const { u } = coreT.nearest([x, y, z]), p = coreT.at(u), r = RAD(u), t = coreT.tangent(u), a = (x - p[0]) * t[0] + (y - p[1]) * t[1], q = Math.hypot((x - p[0] - a * t[0]) / 1.22, (y - p[1] - a * t[1]) / 1.22, (z - p[2]) / 0.66, u > 0.995 || u < 0.005 ? a / 0.9 : 0); return (q - r) * 0.62; };
const lumps: Sdf = (x, y, z) => { const d = hang(x, y, z); if (d > 24 || d < -26) return d; const s = clamp((-60 - x) / 60, 0, 1); return d - s * (11 * Math.max(0, 0.25 + fbm3(x / 46, y / 34, z / 40 + 2, 2)) + 3.2 * fbm3(x / 14, y / 11, z / 14, 2)) + s * 3.6 * Math.exp(-((noise3(x / 60 + 3, y / 24, z / 50 + 1) / 0.13) ** 2)); };
const STALK: P2[] = [[-56, 66], [-61, 50], [-64, 30], [-65, 8], [-63, -14], [-57, -36], [-48, -52]];
const LO: V3 = [-74, -84, -60], HI: V3 = [70, 116, 34], MLO: V3 = [-352, -112, -66], MHI: V3 = [-50, 88, 60];
const face = (o: Partial<FaceSpec> = {}): FaceSpec => ({ age: AGE, add: nodules, pull: PULL(1), ...o });
const F0 = faceSdf(face(), [-86, -88, -70], [74, 120, 40]);
const main = (): FieldSpec => {
  const both: Sdf = (x, y, z) => { const a = Math.max(F0.solid(x, y, z), -76 - x), b = lumps(x, y, z), k = 16, h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; }, S = both, lines = STALK.map(([x, y]) => onto(S, [[x, y]], 0, [0, 0, 1], 70)[0]);
  const at = (dx: number, k = 17): V3[] => openLine(STALK, k).map(([x, y]) => onto(S, [[x + dx, y]], 0, [0, 0, 1], 70)[0]), outs = (dx: number, k = 17): V3[] => openLine(STALK, k).map(([x, y]) => slope(S, onto(S, [[x + dx, y]], 0, [0, 0, 1], 70)[0], 4));
  const half = (p: V3[], a: number, b: number): V3[] => p.slice(a, b), mark = (id: string, p: V3[], name: [string, string]): PropSpec => ({ id, name: n(...name), model: "soft-line", at: [0, 0, 0], up: [0, 1, 0], size: 0.85, args: { along: p.map((q) => mad(q, [0, 0, 1], 0.9)) } }), P2on = (p: P2[]): V3[] => onto(S, openLine(p, 24), 0, [0, 0, 1], 70);
  void lines;
  return {
    ...above(452, [-138, 6, -10], 12), lo: [-352, -120, -70], hi: [74, 122, 70], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.3],
    volumes: [
      { id: "face", name: n("the face", "面部"), solid: (x, y, z) => Math.max(both(x, y, z), LO[2] + 2 - z, -61 - x), lo: LO, hi: HI, h: 1.72, moves: 0.3, layers: faceLayers([{ kind: "a8-cafe", in: cafe, to: 1.2 }, { kind: "a8-nf", in: (x, y, z) => x + 51 + 7 * noise3(y / 13, z / 13, 2), to: 1.4 }], 1.72, undefined, PULL(1)) },
      { id: "mass", name: n("the hanging tumour", "下垂的巨大肿瘤"), solid: (x, y, z) => Math.max(both(x, y, z), x + 60.4), lo: MLO, hi: [-56, MHI[1], MHI[2]], h: 2.7, moves: 0.5, layers: [{ kind: "a8-healed", in: (x, y, z) => Math.hypot((x + 206) / 1.35, y + 34) - 40 - 9 * noise3(x / 15, y / 15, z / 20), to: 2 }, { kind: "a8-nf", to: 2.2 }, { kind: "a8-worms" }] },
      cloth(-58, 330, [-120, 0]), towel((x, y) => Math.max(F0.Z.z(clamp(x, -80, 72), clamp(y, -86, 118)), -56), rounded(-420, -66, 54, 84, 26), [-90, -150, -66], [150, 170, 30], 2.4),
    ],
    slits: [
      { id: "fence1", name: n("the row of ligatures 1 cm on the face side of the cheek cut", "面颊切口近侧1 cm结扎线"), path: half(at(11), 8, 17), out: half(outs(11), 8, 17), depth: 3, max: 0.6, spring: 0, in: ["face"], thread: "silk" },
      { id: "fence2", name: n("the row in front of the ear", "耳前切口近侧1 cm结扎线"), path: half(at(11), 0, 9), out: half(outs(11), 0, 9), depth: 3, max: 0.6, spring: 0, in: ["face"], thread: "silk" },
      { id: "cheekcut", name: n("the cheek cut", "面颊切口"), path: half(at(1.6), 8, 17), out: half(outs(1.6), 8, 17), depth: 13, max: 16, in: ["face"], thread: "nylon" },
      { id: "earcut", name: n("the cut in front of the ear", "耳前切口"), path: half(at(1.6), 0, 9), out: half(outs(1.6), 0, 9), depth: 13, max: 16, in: ["face"], thread: "nylon" },
    ],
    margins: [{ id: "bulk", in: "mass", region: () => -1, lo: MLO, hi: MHI, along: [[-150, -16, 20]], name: n("the hanging tumour", "下垂的巨大肿瘤") }],
    props: [
      ...hairs(F0, { seed: 9, dy: (x) => (x < 0 ? -5.6 * smooth(-3, -42, x) : 0) }),
      mark("m1", half(at(1.6, 25), 11, 25), ["the cheek cut and the edge of the tumour there", "面颊部肿瘤边界与切口线"]), mark("m2", half(at(1.6, 25), 0, 12), ["the cut in front of the ear", "耳前部肿瘤边界与切口线"]),
      mark("m3", P2on([[-9, -33], [-16, -26], [-24, -29], [-29, -37]]), ["the lip", "唇部肿瘤边界"]), mark("m4", P2on([[-12, 3], [-19, 3], [-22, -5], [-17, -11]]), ["the wing of the nose", "鼻翼部肿瘤边界"]), mark("m5", P2on([[-24, 23], [-34, 18], [-45, 20]]), ["the lower lid", "下睑肿瘤边界"]),
    ],
    spots: { mass: [-190, -20, 38], stalk: onto(S, [[-66, 8]], 0, [0, 0, 1], 70)[0], root: onto(S, [[-50, 4]], 0, [0, 0, 1], 70)[0] },
  };
};

/* ---------------- under the tumour: the branches of the facial nerve ---------------- */
const BZ: Flat = (x, y) => -0.0022 * x * x - 0.0016 * y * y + 1.1 * noise3(x / 19, y / 15, 4) + 2.4 * smooth(-10, -46, x), BD = ground(BZ, [-90, -70], [90, 70], 1.2);
const run = (p: P2[], up = 1.0): V3[] => p.map(([x, y]) => BD.at(x, y, -up));
const SEP: Flat = (x) => 4 + 3 * Math.sin(x / 26) - 0.05 * x, deep = (): FieldSpec => {
  const tum: Sdf = (x, y, z) => { const v = y - SEP(x, y), low = BZ(x, y) + 1.6 + 7 * smooth(6, -5, v), top = BZ(x, y) + 5 + 25 * smooth(-3, 22, v) + 6 * Math.abs(fbm3(x / 17, y / 14, 1, 2)) + 3 * Math.abs(noise3(x / 7, y / 7, 3)); return Math.max(z - top, low - z, -v - 3 + 6 * noise3(x / 15, 3, z / 14)) * 0.62; };
  const web: Sdf = (x, y, z) => { const v = y - SEP(x, y), t = 2.9 + 1.4 * fbm3(x / 8, y / 8, 2, 3) + 3.2 * smooth(-12, 1, v); return Math.max(z - BZ(x, y) - t, BZ(x, y) - 0.3 - z, v - 3, -v - 27 + 6 * noise3(x / 11, 4, 1), Math.abs(x) - 58 + 7 * noise3(y / 9, 5, z / 9)) * 0.8; };
  return {
    ...above(118, [0, -2, 2], 18), lo: [-74, -50, -18], hi: [74, 50, 52], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.08],
    volumes: [
      { id: "bed", name: n("the parotid gland and the cheek muscle under the tumour", "肿瘤深面的腮腺与咬肌"), solid: (x, y, z) => Math.max(-BD.d(x, y, z), -16 - z), lo: [-74, -50, -17], hi: [74, 50, 8], h: 0.95, moves: 0.3, still: true, fibre: [0.35, 1, 0], layers: [{ kind: "a8-parotid", in: (x, y) => x + 6 + 9 * noise3(y / 15, 3, 1) }, { kind: "soft-epimysium", in: (x, y, z) => Math.max(BD.d(x, y, z) - 1, 1.6 * (fbm3(x / 12, y / 12, 5, 3) + 0.05)) }, { kind: "soft-muscle" }] },
      { id: "tumour", name: n("the deep side of the tumour", "肿瘤深面"), solid: tum, lo: [-74, -8, -10], hi: [74, 50, 46], h: 1.0, moves: 0.4, layers: [{ kind: "a8-worms" }] },
      { id: "web", name: n("the loose layer between tumour and nerve", "肿瘤与神经间疏松层"), solid: web, lo: [-74, -40, -14], hi: [74, 14, 16], h: 0.85, moves: 0.35, loose: true, layers: [{ kind: "soft-web" }] },
    ],
    tubes: [
      { id: "zyg", name: n("the zygomatic branch of the facial nerve", "面神经颧支"), kind: "a8-nerve", critical: true, moves: 0.3, r: 1.15, pts: run([[-62, -8], [-40, -6], [-16, 0], [8, 8], [34, 13], [64, 16]]) },
      { id: "buc", name: n("the buccal branch", "面神经颊支"), kind: "a8-nerve", critical: true, moves: 0.3, r: 1.25, pts: run([[-62, -12], [-38, -13], [-12, -12], [14, -11], [40, -15], [66, -17]]) },
      { id: "marg", name: n("the lower jaw branch", "面神经下颌缘支"), kind: "a8-nerve", critical: true, moves: 0.3, r: 1.05, pts: run([[-60, -17], [-40, -22], [-14, -27], [12, -31], [42, -33], [66, -32]]) },
      { id: "strand", name: n("a fibrous strand of the tumour", "肿瘤纤维条索"), kind: "tendon", moves: 0.35, r: 1.25, pts: [[-14, 13, 10], [-9, 4, 6.4], [-3, -6, 3.4], [2, -17, 1.4], [5, -26, 0.4]] },
      { id: "feedV", name: n("a swollen draining vein", "扩张的引流静脉"), kind: "soft-vein", flow: "vein", moves: 0.35, r: 2.2, pts: [[30, 14, 13], [29, 5, 6.6], [26, -6, 3.2], [20, -21, 2], [18, -38, 1.4], [16, -52, 1]] },
      { id: "feedA", name: n("an artery left open by the embolisation", "栓塞后残留的供血动脉"), kind: "soft-artery", flow: "artery", moves: 0.35, r: 1.7, pts: [[-32, 15, 13], [-33, 5, 7], [-35, -5, 3.4], [-32, -19, 2], [-34, -36, 1.2], [-36, -52, 1]] },
    ],
    regions: { web: { in: "web", region: (x, y, z) => web(x, y, z) - 0.6, lo: [-64, -38, -14], hi: [64, 8, 14], name: n("the layer under the tumour", "肿瘤深面层次") } },
    margins: [{ id: "lift", in: "tumour", region: () => -1, lo: [-74, -8, -10], hi: [74, 50, 46], width: 2.4, along: Array.from({ length: 23 }, (_, i) => -55 + i * 5).flatMap((x): V3[] => [0.5, 4, 8].map((k) => [x, SEP(x, 0) + k, BZ(x, SEP(x, 0) + k) + 2.2 + 6 * smooth(4, -4, k)])), name: n("the tumour, off the nerve", "自神经表面游离的肿瘤") }],
    spots: { zyg: run([[-22, -1]], 2)[0], buc: run([[-8, -12]], 2.2)[0], marg: run([[-10, -28]], 2)[0], strand: [-3, -6, 4.6], bed: run([[0, -18]])[0] },
  };
};

/* ---------------- the cheek afterwards: the skin that is left is moved in to fill it ---------------- */
const WOUND: P2[] = [[-57, 52], [-49, 46], [-43, 28], [-41, 6], [-42, -16], [-45, -36], [-52, -46], [-60, -36], [-64, -12], [-65, 14], [-63, 38]], raw = outline(WOUND), TONGUE: P2[] = [[-45.5, -37], [-41, -20], [-33, -10], [-22, -14], [-20, -28], [-25, -44], [-35, -56]], tongue = outline([...TONGUE, [-46, -58], [-52, -50]]);
const lifted = PULL(0.45), F1 = faceSdf(face({ pull: lifted, add: (x, y) => nodules(x, y) - 2 * smooth(3, -5, raw(x, y)) }), [-86, -88, -70], [74, 120, 40]), over: V3 = [-0.34, 0, 1];
const look = (size: number, at: P2): Pick<FieldSpec, "view" | "size" | "camera"> => above(size, [at[0], at[1], -10], 8, -24);
const cheek = (done: boolean) => (): FieldSpec => {
  const lo: V3 = [-76, -84, -58], hi: V3 = [44, 80, 30], S = F1.solid, D0 = F1.Z;
  const fl = (x: number, y: number): number => raw(x, y) + (x > -44 && y < -30 ? 0 : 0), moved = outline([[-43, -44], [-44, -24], [-43, 0], [-46, 20], [-52, 34], [-59, 36], [-62, 22], [-62, 0], [-60, -22], [-55, -42]]);
  const solid: Sdf = (x, y, z) => { const f = S(x, y, z); return done ? f : Math.max(f, -Math.max(fl(x, y), -(f + 5.6 + 0.9 * noise3(x / 6, y / 6, 2)))); };
  const seam = (id: string, p: P2[], name: [string, string], max = 4): NonNullable<FieldSpec["slits"]>[number] => { const q = openLine(p, 15); return { id, name: n(...name), path: onto(S, q), out: q.map(([x, y]) => slope(S, onto(S, [[x, y]])[0], 1.6)), depth: done ? 4 : 5, max, in: ["face"], open: done, thread: "nylon" }; };
  return {
    ...look(172, [-22, 0]), lo: [-88, -92, -60], hi: [72, 90, 46], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.1],
    volumes: [
      { id: "face", name: n("the right side of the face", "右面部"), solid: (x, y, z) => Math.max(solid(x, y, z), lo[2] + 2 - z), lo, hi, h: 1.28, moves: 0.35, layers: faceLayers([{ kind: "a8-cafe", in: (x, y) => cafe(x, y, 0), to: 0.8 }, ...(done ? [{ kind: "soft-pale", in: ((x, y, z) => Math.max(moved(x, y), -S(x, y, z) - 0.8)) as Sdf }] : [{ kind: "a8-parotid", in: ((x, y, z) => Math.max(5.2 + S(x, y, z), 9 - y + 12 * noise3(x / 12, y / 12, 3))) as Sdf }])], 1.28, S, lifted) },
      { id: "far", solid: (x, y, z) => Math.max(S(x, y, z), 43.6 - x, lo[2] - z), lo: [42, -86, -62], hi: [74, 80, 26], h: 2.2, moves: 0, still: true, layers: faceLayers([], 2.2, undefined, lifted) },
      { id: "up", solid: (x, y, z) => Math.max(S(x, y, z), 79.6 - y, lo[2] - z), lo: [-78, 78, -62], hi: [74, 118, 20], h: 2.2, moves: 0, still: true, layers: faceLayers([], 2.2, undefined, lifted) },
      cloth(-56, 170, [-20, 0]), towel((x, y) => Math.max(F1.Z.z(clamp(x, -80, 72), clamp(y, -86, 118)), -54), rounded(-71, -64, 50, 74, 34), [-112, -110, -62], [100, 112, 24], 1.5),
    ],
    tubes: done ? [] : ([["n1", [[-60, 10], [-54, 15], [-46, 23], [-40, 29]]], ["n2", [[-61, 2], [-54, 2], [-47, 0], [-40, -1]]], ["n3", [[-60, -8], [-54, -15], [-49, -25], [-44, -32]]]] as [string, P2[]][]).map(([id, p]) => ({ id, name: n("a branch of the facial nerve", "面神经分支"), kind: "a8-nerve", critical: true, moves: 0.3, r: 1.0, pts: p.map(([x, y]) => onto(S, [[x, y]], -5.0 - (x > -43 ? 2 : 0))[0]) })),
    slits: done ? [seam("a", [[-43.6, -29], [-43, -20], [-42, 2], [-46, 24], [-54, 40]], ["the inner edge of the moved skin", "皮瓣内侧缘"]), seam("b", [[-60, -30], [-62, -16], [-63.5, 4], [-62.5, 26], [-57, 40]], ["the outer edge, in front of the ear", "皮瓣外侧缘（耳前）"]), seam("c", [[-42, -52], [-34, -42], [-27, -28], [-24, -14]], ["the place the skin came from", "皮瓣供区"], 4.5)]
      : [seam("tongue", [...TONGUE.slice(0).reverse()], ["the outline of the flap below the cheek", "下颌颊部带蒂皮瓣切口"], 3)],
    margins: done ? [] : [{ id: "swing", in: "face", region: (x, y, z) => Math.max(tongue(x, y), -(S(x, y, z) + 5)), along: onto(S, [[-31, -30]], -1), lo: [-56, -62, -50], hi: [-16, -6, 14], name: n("the skin flap left on its root", "带蒂皮瓣") }],
    props: [...hairs({ solid: S }, { seed: 9, dy: (x) => (x < 0 ? -2.6 * smooth(-3, -42, x) : 0) }), ...(done ? [] : [inked("plan", D0, openLine(TONGUE, 40), 0.42, ["the flap: skin left below the cheek, on its root", "利用残余皮肤设计带蒂皮瓣"])])],
    spots: { bed: onto(S, [[-52, 4]], -5)[0], tip: onto(S, [[-54, 26]])[0], root: onto(S, [[-46, -46]])[0], bleed: onto(S, [[-52, -14]], -5)[0] },
  };
};

/* ---------------- lip, wing of the nose, lower lid ---------------- */
const lipBump: Sdf = (x, y, z) => ellipsoid([-17.5, -31, 1.5], [11, 9, 9])(x, y, z), lipSwell: Flat = (x, y) => { const r = Math.hypot((x + 18.5) / 12, (y + 31) / 9.5); return Math.max(0, 1 - r * r) ** 1.0 * (0.5 + 0.5 * smooth(1, 0.55, r)) * (12.5 + 6.5 * noise3(x / 6.5, y / 5.5, 2) + 1.6 * noise3(x / 2.8, y / 2.8, 5)); }, WEDGE: P2[] = [[-13.5, -21], [-22.5, -22.5], [-21, -33], [-18, -46], [-14.6, -34]], wedge = outline(WEDGE);
const LIPZ: Flat = (x, y) => LIPF.Z.z(x, y), LIPF = faceSdf({ age: AGE, pull: PULL(0.75), add: lipSwell }, [-52, -62, -26], [34, 6, 30]);
const LO2: V3 = [-52, -62, -26], HI2: V3 = [34, 6, 30];
const lip = (well: boolean) => (): FieldSpec => {
  const f = noseField({ face: { age: AGE, pull: PULL(well ? 0.18 : 0.75), add: well ? undefined : lipSwell }, lo: LO2, hi: HI2, h: 0.8, size: 82, at: [-10, -29], up: 6, side: -10, more: well ? [] : [{ kind: "a8-worms", in: (x, y, z) => Math.max(lipBump(x, y, z) + 1.4, z - LIPZ(x, y) + 2.4) }] }), S = f.volumes[0].solid, line: P2[] = [[-17, -19], [-17.4, -27], [-17.6, -34], [-17.8, -45]], q = openLine(line, 13), p = onto(S, q);
  return {
    ...f,
    margins: well ? [] : [{ id: "wedge", in: "nose", region: (x, y, z) => Math.max(wedge(x, y), -14 - z), width: 1.2, lo: [-25, -48, -14], hi: [-11, -18, 24], along: closedLine(WEDGE, 40).slice(1).flatMap(([x, y]) => { const t = onto(S, [[x, y]])[0]; return [0.3, 3, 6, 9].map((d): V3 => [x, y, t[2] - d]); }), name: n("a wedge of the lip with the tumour in it", "唇部受累组织（楔形）") }],
    slits: well ? [{ id: "lipseam", name: n("the lip, muscle, red edge and skin", "唇部切口（肌层、唇红缘、皮肤）"), path: p, out: p.map((v) => slope(S, v, 1.5)), depth: 6, max: 7, in: ["nose"], open: true, thread: "nylon" }] : [],
    spots: { mid: onto(S, [[-17.6, -30]])[0], red: onto(S, [[-17.4, -36]])[0] },
  };
};
const wing0 = ellipsoid([-17.2, -3.4, 7.2], [7.2, 9.4, 10]), wingBump: Sdf = (x, y, z) => (wing0(x, y, z) - 2.2 * noise3(x / 6, y / 5.5, z / 6 + 3) - 0.7 * noise3(x / 2.8, y / 2.8, z / 2.8)) * 0.8, SLIVER = ellipsoid([-20.6, -5.2, 10], [5.6, 6.6, 8.6]), LEAN: V3 = [-0.5, -0.2, 1];
const ala = (well: boolean) => (): FieldSpec => {
  const f = noseField({ face: { age: AGE, pull: PULL(well ? 0.2 : 0.7) }, size: 66, at: [-11, -1], side: -30, up: 18, h: 0.68, soft: 3, plus: well ? undefined : wingBump, more: well ? [] : [{ kind: "a8-worms", in: (x, y, z) => wingBump(x, y, z) + 1.9 }] }), S = f.volumes[0].solid, q = openLine([[-15.4, 4.6], [-19.2, 2.4], [-20.8, -2.4], [-20.2, -7.4]], 13), p = onto(S, q, 0, LEAN);
  const rim = closedLine([[0, 1], [0.7, 0.7], [1, 0], [0.7, -0.7], [0, -1], [-0.7, -0.7], [-1, 0], [-0.7, 0.7]], 33).slice(1).map(([a, b]): V3 => { const c: V3 = [-20.6, -5.2, 10], u = norm([1, 0, 0.5]), v: V3 = [0, 1, 0]; return [c[0] + u[0] * a * 6.2 + v[0] * b, c[1] + b * 6.6, c[2] + u[2] * a * 6.2]; });
  return {
    ...f,
    margins: well ? [] : [{ id: "sliver", in: "nose", region: SLIVER, width: 1, lo: [-27, -13, 0], hi: [-14, 3, 20], along: rim.flatMap((r) => { const t = onto(S, [[r[0], r[1]]], 0, LEAN)[0]; return [0.3, 2.6, 5].map((d) => mad(t, norm(LEAN), -d)); }), name: n("the tumour in the wing of the nose", "鼻翼受累组织") }],
    slits: well ? [{ id: "alaseam", name: n("the cut round the wing of the nose", "鼻翼切口"), path: p, out: p.map((v) => slope(S, v)), depth: 2.2, max: 2.6, in: ["nose"], open: true, thread: "nylon" }] : [],
    spots: { mid: onto(S, [[-19, -3]], 0, LEAN)[0] },
  };
};
const UPPER: P2[] = [[17, 35.6], [22, 39], [30, 41.4], [38, 40.4], [46.5, 36]], SICK: P2[] = [[17, 35.6], [23, 28.6], [31, 24.2], [39, 25], [46.5, 36]], WELL: P2[] = [[17, 35.6], [23, 32.4], [31, 30.8], [39, 31.8], [46.5, 36]];
const LZ = faceSdf({ age: AGE }, [-60, 6, -40], [0, 62, 12]).Z, kn = (x: number, y: number, a: number, b: number, c: number): Sdf => ellipsoid([x, y, LZ.z(x, y) - 0.4], [a, b, c]), knob0 = blend(2, kn(-37.5, 21.4, 6, 4.4, 4.4), kn(-32, 19.4, 3.6, 3, 3.2), kn(-42.4, 23.6, 3.2, 3.2, 3.4)), knob: Sdf = (x, y, z) => knob0(x, y, z) - 0.5 * noise3(x / 2.4, y / 2.4, z / 2.4), LESION: P2[] = [[-29.2, 26.6], [-44.4, 30], [-45, 22], [-38, 14.6], [-31.4, 14.4]], lesion = outline(LESION);
const lid = (well: boolean) => (): FieldSpec => {
  const f0 = lidField({ upper: UPPER, lower: well ? WELL : SICK, out: well ? 0 : 2.5, face: { age: AGE } }), S0 = f0.solid, sk = f0.volumes[0], k = (x: number, y: number, z: number): number => { const a = S0(x, y, z), b = knob(x, y, z), h = Math.max(1.6 - Math.abs(a - b), 0) / 1.6; return Math.min(a, b) - h * h * 0.4; }, S: Sdf = well ? S0 : k, gz = (sk.lo[2]);
  const V: P2[] = [[-37.5, 29.6], [-37.8, 27], [-38, 23], [-38, 18]], H: P2[] = [[-46.6, 35.4], [-50, 33.4], [-54, 32.4]], q = openLine(V, 11), p = onto(S, q), q2 = openLine(H, 9), p2 = onto(S, q2);
  const patch: Sdf = (x, y, z) => { const g = f0.volumes[1].solid(x, y, z); return Math.max(g - 1.9, 0.5 - g, plate2(15, 9.5, [-37.4, 25.4], 4)(x, y), -40 - z); };
  void gz;
  return {
    ...f0, volumes: [{ ...sk, solid: S, layers: well ? sk.layers : [{ kind: "a8-worms", in: (x, y, z) => knob(x, y, z) + 1.3 }, ...sk.layers] }, ...f0.volumes.slice(1)],
    margins: well ? [] : [{ id: "lesion", in: "lids", region: (x, y, z) => Math.max(lesion(x, y), -(f0.volumes[1].solid(x, y, z) - 0.2) - 3), width: 0.9, lo: [-47, 13, -26], hi: [-27, 31, 2], along: closedLine(LESION, 38).slice(1).flatMap(([x, y]) => { const t = onto(S, [[x, y]])[0]; return [0.2, 2, 4].map((d): V3 => [x, y, t[2] - d]); }), name: n("the growth on the lower lid, full thickness", "下睑肿物（全层切除）") }],
    slits: well ? [
      { id: "vert", name: n("the lower lid, edge first", "下睑全层切口（先对齐睑缘）"), path: p, out: p.map((v) => slope(S, v)), depth: 2, max: 2.6, in: ["lids"], open: true, thread: "nylon" },
      { id: "sling", name: n("the outer corner, tightened to the bone", "外眦韧带悬吊固定"), path: p2, out: p2.map((v) => slope(S, v)), depth: 2, max: 2.2, in: ["lids"], open: true, thread: "prolene" },
    ] : [],
    props: [f0.props![0], { id: "lining", name: n("a thin graft for the back of the lid", "睑板结膜替代组织片（重建后层）"), model: "soft-solid", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], args: { of: solidProp("lid8", patch, [-46, 19, -30], [-28, 32, -4], 0.36, "softSkinM") } }, ...(well ? hairs({ solid: S }, { brow: false, sides: [], seed: 3 }) : [])],
    spots: { ...f0.spots, mid: onto(S, [[-37.5, 24]])[0], edge: onto(S, [[-36, 31]])[0] },
  };
};

/* ---------------- the end ---------------- */
const quiet = (k = 0.3) => (t: Theatre): void => { for (const s of t.field.blood.sources) s.open *= k; }, spill = (ml: number) => (t: Theatre): void => { t.body.lose(ml); quiet()(t); };
const eyeSafe = (t: Theatre): void => show(t, true, "shield");
void [baked, crease, cutOn, gauze, tube, over, null as unknown as VolSpec];
const stim = (at: string, en: string, zh: string): Goal => ({ do: "hold", at, tool: "a8-monitor", s: 1.6, of: n(en, zh), reads: { label: n("Muscle answer", "肌电反应"), from: 0, to: at === "strand" ? 0 : 640, unit: "µV", digits: 0 } });
op({
  num: 8, field: main, also: { deep, wound: cheek(false), filled: cheek(true), lip: lip(false), lip2: lip(true), ala: ala(false), ala2: ala(true), lid: lid(false), lid2: lid(true) },
  steps: {
    design: [
      { do: "thread", prop: "m1", tool: "soft-marker", route: "skin", to: 1, say: n("Mark the tumour in methylene blue as it was measured before. First the cheek", "按术前测量以亚甲蓝标记肿瘤范围。先标记面颊部切口") }, { do: "thread", prop: "m2", tool: "soft-marker", route: "skin", to: 1, say: n("In front of the ear", "标记耳前切口") },
      { do: "thread", prop: "m3", tool: "soft-marker", route: "skin", to: 1, say: n("The lip", "标记唇部切口") }, { do: "thread", prop: "m4", tool: "soft-marker", route: "skin", to: 1, say: n("The wing of the nose", "标记鼻部切口") }, { do: "thread", prop: "m5", tool: "soft-marker", route: "skin", to: 1, say: n("The lower lid. Five cuts in all", "标记下睑切口，共五处") },
    ],
    fence: [
      { do: "stitch", slit: "fence1", n: 7, tool: "needle", say: n("One centimetre on the face side of the cheek cut, set deep ligatures stitch by stitch, so that no vessel gets past", "面颊切口近侧1 cm处逐针深部缝扎，形成“篱笆”，阻断进入肿瘤的血管") }, { do: "stitch", slit: "fence2", n: 6, tool: "needle", say: n("Carry the fence up in front of the ear", "沿耳前切口近侧继续缝扎") },
    ],
    excision: [
      { do: "cut", slit: "cheekcut", first: wipe("m1", "m2", "m3", "m4", "m5"), then: spill(60), say: n("Inside the fence, open the cheek cut layer by layer", "在缝扎线肿瘤侧逐层切开面颊切口") }, { do: "cut", slit: "earcut", then: spill(60), say: n("Open the cut in front of the ear", "切开耳前切口") }, { do: "seal" },
      { do: "clear", in: "deep", region: "web", tool: "soft-scissors", share: 0.6, then: spill(40), say: n("The tumour is lifted. Spread the loose layer beneath it until cords come into view", "提起肿瘤，分离其深面疏松层，显露条索状结构") },
      stim("zyg", "the upper cord: stimulate it before anything is cut. The eye twitches, so it is nerve", "上方条索：切断前先刺激。眼周肌收缩，为面神经，予以保留"), stim("buc", "the middle cord: the lip twitches. Keep it", "中间条索：上唇收缩，予以保留"), stim("marg", "the lower cord: the corner of the mouth twitches. Keep it", "下方条索：口角收缩，予以保留"), stim("strand", "the slanting cord: no answer, so it is tumour", "斜行条索：无反应，为肿瘤纤维条索"),
      { do: "divide", tube: "strand", at: 0.42, say: n("Cut the strand that gave no answer", "剪断无反应的纤维条索") },
      { do: "clip", tube: "feedA", at: [0.36, 0.5], kind: "tie", tool: "tie" }, { do: "divide", tube: "feedA", at: 0.43 }, { do: "clip", tube: "feedV", at: [0.36, 0.5], kind: "tie", tool: "tie" }, { do: "divide", tube: "feedV", at: 0.43 },
      { do: "sep", margin: "lift", tool: "bovie", share: 0.7, then: spill(120), say: n("Follow the plane on top of the nerve and free the tumour from it", "循神经浅面层次将肿瘤自深面游离") },
      { do: "take", in: "main", margin: "bulk", tool: "soft-holder", first: (t) => { for (const s of ["cheekcut", "earcut"]) t.field.slit(s).want = 10; }, then: spill(80), say: n("Take the hanging mass off, whole, for the pathologist", "整块移除下垂的巨大肿瘤，送病理") },
    ],
    flap: [
      { do: "seal", in: "wound", tool: "bipolar" }, { do: "thread", prop: "plan", tool: "soft-marker", route: "skin", to: 1, say: n("Draw a flap in the good skin that is left below the cheek, still joined at its root", "利用颊下部残余正常皮肤设计带蒂皮瓣") },
      { do: "cut", slit: "tongue", tool: "scalpel", first: wipe("plan"), then: quiet(), say: n("Cut the flap and keep its root", "切开皮瓣，保留蒂部") }, { do: "flap", margin: "swing", turn: 0.62, axis: [0, 0, 1], first: (t) => { const q = t.pieceOf("swing"), c = onto(F1.solid, [[-47, -48]])[0]; for (let i = 0; i < 3; i++) q.centre[i] = c[i]; q.goal = [0, 0, 5]; }, say: n("Raise it and swing it up into the bare cheek", "掀起皮瓣，向上旋转覆盖面颊缺损") },
      { do: "stitch", in: "filled", slit: "a", n: 8, say: n("Set its inner edge", "缝合皮瓣内侧缘") }, { do: "hold", at: "tip", tool: "soft-finger", s: 1.5, of: n("the tip of the flap: it pinks up again when pressed", "皮瓣尖端：按压后回血良好") },
    ],
    lip: [
      { do: "sep", in: "lip", margin: "wedge", tool: "scalpel", share: 0.7, then: spill(20), say: n("Cut the swollen part of the lip out as a wedge", "楔形切除唇部受累组织") }, { do: "take", margin: "wedge" }, { do: "seal", tool: "bipolar" },
      { do: "stitch", in: "lip2", slit: "lipseam", n: 7, say: n("Close the lip: muscle, then the red edge exactly in line, then skin", "分层缝合：先肌层，再精确对齐唇红缘，最后皮肤") },
    ],
    ala: [
      { do: "sep", in: "ala", margin: "sliver", tool: "microblade", share: 0.65, then: spill(10), say: n("Shave the tumour out of the wing of the nose and leave its rim", "切除鼻翼受累组织，保留鼻翼缘") }, { do: "take", margin: "sliver" }, { do: "seal", tool: "bipolar" },
      { do: "stitch", in: "ala2", slit: "alaseam", n: 6, say: n("Shape the wing to match the other side and stitch it", "塑形使双侧鼻翼对称并缝合") },
    ],
    eyelid: [
      { do: "place", in: "lid", prop: "shield", tool: "soft-holder", tol: 4, say: n("Put a shield on the cornea first", "先放置角膜保护罩") },
      { do: "sep", margin: "lesion", tool: "microblade", share: 0.65, then: quiet(), say: n("Cut the growth out of the lower lid, through its whole thickness", "全层切除下睑肿物") }, { do: "take", margin: "lesion" }, { do: "seal", tool: "bipolar" },
      { do: "place", prop: "lining", tool: "soft-holder", tol: 3.4, say: n("Rebuild the back of the lid with a thin stiff graft against the eye", "以薄片移植物重建眼睑后层") },
      { do: "stitch", in: "lid2", slit: "vert", n: 5, first: eyeSafe, say: n("Bring skin and muscle over it and close the lid, its edge first", "推进皮肤肌层覆盖前层，先对齐睑缘再逐层缝合") }, { do: "stitch", slit: "sling", n: 3, say: n("Tighten the outer corner to the bone, so that the lid lies on the eye again", "外眦部收紧并固定于骨膜，矫正下睑外翻") },
      { do: "hold", at: "edge", tool: "soft-finger", s: 1.4, of: n("the edge of the lid: it lies on the eye all along", "睑缘：全程贴附眼球，外翻已矫正"), then: (t) => show(t, false, "shield") },
    ],
    closure: [
      { do: "stitch", in: "filled", slit: "c", n: 6, say: n("Close the place the flap came from", "缝合皮瓣供区") }, { do: "stitch", slit: "b", n: 8, say: n("Close in front of the ear, in layers", "分层缝合耳前切口") },
      { do: "press", label: n("The count is right. All five cuts are closed and dressed", "清点无误，五处切口均已缝合并包扎"), cue: "click" },
    ],
  },
  hazards: { "cut-base-first": { hurts: ["feedA", "feedV"], notes: ["forced"] }, "divide-unstimulated": { hurts: ["zyg", "buc", "marg"] } },
  synthetic: [
    "the outline of the tumour within the recorded 8 × 16 × 30 cm, and the healed ulcer on it", "the two rows of ligatures shown, for cheek and ear; the record gives them for all five cuts", "where the branches of the facial nerve lie under the tumour, and the readings of the monitor", "one feeding artery and one draining vein left after the embolisation", "the flap for the cheek: skin from below the cheek, swung up", "the wedge for the lip and the crescent for the wing of the nose", "how the lid is rebuilt: a thin graft behind, skin and muscle in front, the outer corner tightened", "about 450 mL of blood lost: not recorded", "threads and number of stitches",
  ],
});
void vanish;
