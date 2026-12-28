/** 051 · A dural arteriovenous fistula at the foramen magnum: dura opened from the healthy right side, the left PICA found first, the feeders cut, then the fistula and the first part of its vein taken out, and dye to prove it. */
import type { FieldSpec, SlitSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, cut, ellipsoid, grow, move, rough, union, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { Curve, smooth, type V3 } from "../core/vec.ts";
import { bay, BONE, cutFeeder, DURA, hinge, land, outline, seam, show, spill, vanish, type Bay, type Cortex, type Flat, type Folds, type P2 } from "../fields/skull.ts";
import { atlas, back, bony, cling, neckBone, NECK, upright } from "../fields/spine.ts";
import { n, op } from "./book.ts";

addTissue("folia", "brain", { a: [0.385, 0.215, 0.185], b: [0.52, 0.335, 0.29], c: [0.36, 0.022, 0.024], under: [0.85, 0.30, 0.18], thin: 0.5, size: 5, vessels: 1, sheet: 11, relief: [0.04, 0.04, 0.012], rough: 0.27, wet: 1, ooze: 1.4 });
addTissue("folia-deep", "brain", { a: [0.255, 0.105, 0.090], b: [0.36, 0.175, 0.15], c: [0.26, 0.012, 0.018], vessels: 1, sheet: 5, relief: [0.04, 0.05, 0.02], rough: 0.3, wet: 1, ooze: 1.4 });
addTissue("medulla", "nerve", { a: [0.52, 0.41, 0.31], b: [0.65, 0.54, 0.43], c: [0.36, 0.022, 0.028], under: [0.8, 0.5, 0.35], thin: 0.3, vessels: 1, sheet: 9, size: 1.2, relief: [0.03, 0.04, 0.015], rough: 0.26, wet: 1, hard: "soft" });
addTissue("veil", "cyst", { a: [0.44, 0.31, 0.27], b: [0.57, 0.44, 0.39], c: [0.40, 0.03, 0.03], under: [0.7, 0.4, 0.35], thin: 0.9, vessels: 1, sheet: 5, relief: [0.03, 0.05, 0.02], rough: 0.16, wet: 1, ooze: 0.3 });
addTissue("tangle", "vascularTumour", { a: [0.30, 0.018, 0.018], b: [0.48, 0.055, 0.042], c: [0.16, 0.006, 0.016], thin: 0.4, pattern: 1, size: 1.6, vessels: 0.6, sheet: 5, relief: [0.2, 0.09, 0.02], rough: 0.24, wet: 1, ooze: 6 });
addTissue("spent-vein", "vein", { a: [0.17, 0.045, 0.075], b: [0.28, 0.085, 0.115], under: [0.35, 0.06, 0.12], relief: [0.08, 0.05, 0.02], rough: 0.3 });
addTissue("dim", "brain", { a: [0.020, 0.030, 0.024], b: [0.045, 0.062, 0.050], c: [0.10, 0.21, 0.14], vessels: 0.7, sheet: 11, relief: [0.02, 0.02, 0.01], rough: 0.7, wet: 0 });
addTissue("dim-dura", "dura", { a: [0.012, 0.016, 0.014], b: [0.028, 0.036, 0.030], c: [0.04, 0.08, 0.055], vessels: 0.3, relief: [0.02, 0.02, 0.01], rough: 0.7, wet: 0 });
addTissue("aglow", "artery", { a: [0.50, 0.95, 0.62], b: [0.80, 1.0, 0.86], under: [0.6, 1, 0.7], thin: 1, relief: [0.01, 0.01, 0], rough: 0.9, wet: 0 });
addTissue("no-glow", "vein", { a: [0.05, 0.075, 0.062], b: [0.085, 0.115, 0.095], relief: [0.02, 0.02, 0.01], rough: 0.8, wet: 0 });

/* The patient lies face down: the crown up in the picture, their left on the left. z = 0 is about the outer table at the foramen magnum. */
const soft = (v: number, w: number): number => w * Math.log1p(Math.exp(v / w));
const D = land((x, y) => 0.46 * soft(y - 2, 6) - 0.0032 * Math.max(0, y) ** 2 - (x * x) / (2 * (13 + 32 * smooth(-10, 24, y))));
const EDGE = -1.5, rimAt: Flat = (x, y) => y - EDGE - 0.012 * x * x * (Math.abs(x) < 16 ? 1 : 1.3) - 0.5 * noise3(x / 6, 3, 1);
/** Skull above the foramen magnum. */
const skull: Sdf = (x, y, z) => { const d = D.d(x, y, z); return Math.max(-d - 0.5 * noise3(x / 9, y / 9, 1) - 1.6 * Math.exp(-((x / 3) ** 2)) * smooth(6, 24, y), d - BONE + 2.4 * smooth(8, 0, rimAt(x, y)), -rimAt(x, y)) * 0.9; };
const LOW = -17.5, C1 = move(atlas(), [0, -21, LOW]), C2 = move(neckBone(NECK.C2), [0, -40, LOW]);
const WIN: P2[] = [[-20, 27], [0, 30], [20, 27], [21.5, 10], [18, -5], [11, -14], [0, -15.5], [-11, -14], [-18, -5], [-21.5, 10]], win = outline(WIN);
const bw = { w: 47, h: 50, c: [0, 7] as P2 };

/* ---------------- the wound ---------------- */
function neck(): FieldSpec {
  const wall = back({ top: 37, fat: 7, len: 82, w: 128, h: 112, floor: 3, slot: 4, max: 52, h0: 1.7, dome: 9, at: [0, 0] }), bones = union(skull, C1, C2);
  const strip = cling(bones, { by: 3, wide: 58, bed: (x, y) => 3 + 0.40 * soft(y - 2, 6) - 0.002 * x * x, floor: () => -14 }), box: Pick<VolSpec, "lo" | "hi"> = { lo: [-58, -60, -34], hi: [58, 56, 24] };
  const flapOf: Flat = (x, y) => win(x, y) + 0.6;
  return {
    ...upright(118, 8, 0.07, [0, 0]),
    volumes: [
      wall.volume,
      { id: "skull", name: n("the occipital bone", "枕骨"), solid: skull, lo: [-56, -8, -40], hi: [56, 56, 24], h: 0.95, moves: 0, layers: bony([], 1.6, 0.3) },
      { id: "atlas", name: n("the posterior arch of C1", "C1后弓"), solid: C1, lo: [-41, -32, -30], hi: [41, -10, 9], h: 0.8, moves: 0, layers: bony([], 1.3, 0.3) },
      { id: "axis", name: n("the spinous process of C2", "C2棘突"), solid: C2, lo: [-32, -60, -36], hi: [32, -29, 14], h: 1.0, moves: 0, still: true, layers: bony([], 1.5, 0.3) },
      { id: "dura", name: n("the dura", "硬脑膜与硬脊膜"), solid: (x, y, z) => { const d = D.d(x, y, z); return Math.max(BONE + 0.3 - d, d - BONE - 0.3 - DURA, Math.abs(x) - 26, Math.abs(y) - 38); }, lo: [-27, -39, -34], hi: [27, 39, 4], h: 0.8, moves: 0.2, beats: 0.4, critical: true, layers: [{ kind: "dura-mater" }] },
      { id: "strip", name: n("the suboccipital muscles", "枕下肌群"), solid: cut(strip, grow(union(C1, skull), 0.15)), ...box, h: 1.25, moves: 0.15, loose: true, fibre: [0.35, 1, 0.1], layers: [{ kind: "tendon", in: (x, _y, z) => Math.max(Math.abs(x) - 1.6, 6 - z) }, { kind: "stripped" }] },
      { id: "deep", solid: (x, y, z) => Math.max(z + 9 + 0.18 * Math.abs(x) - 2.4 * fbm3(x / 8, y / 8, 1, 2) + (Math.abs(x) < 24 ? 14 * smooth(24, 15, Math.abs(x)) : 0), -40 - z), lo: [-62, -56, -42], hi: [62, 50, -4], h: 1.6, moves: 0.2, still: true, fibre: [0.4, 1, 0], layers: [{ kind: "stripped" }] },
    ],
    slits: [{ ...wall.slit, thread: "nylon" }],
    margins: [{ id: "bone-flap", in: "skull", region: flapOf, lo: [-24, -8, -18], hi: [24, 34, 18], width: 2.2, name: n("the bone plate behind the foramen magnum", "枕骨大孔后缘骨瓣") }],
    regions: {
      occiput: { in: "strip", region: (x, y, z) => Math.max(Math.hypot(x / 1.02, (y - 13) / 1.05) - 29 + 1.4 * noise3(x / 5, y / 5, 2), -6.5 - y + 0.010 * x * x + 1.2 * noise3(x / 4, 1, 5), -8 - z), lo: [-29, -8, -9], hi: [29, 41, 22], name: n("the occipital bone down to the foramen magnum", "枕骨鳞部至枕骨大孔后缘") },
      arch: { in: "strip", region: (x, y, z) => Math.max(Math.hypot(x / 1.35, (y + 15.5) / 1.05) - 12.2 + 1.2 * noise3(x / 4, y / 4, 6), -12 - z), lo: [-18, -30, -13], hi: [18, -5, 14], name: n("the posterior arch of C1 and the membrane above it. Stay within 1.5 cm of the midline: the vertebral arteries lie beyond", "C1后弓及其上方的寰枕后膜；不超过中线旁1.5 cm，外侧为椎动脉") },
    },
    tubes: ([-1, 1] as const).map((k): TubeSpec => ({ id: k < 0 ? "vaL" : "vaR", name: k < 0 ? n("the left vertebral artery", "左椎动脉") : n("the right vertebral artery", "右椎动脉"), kind: "artery", flow: "artery", critical: true, moves: 0.1, r: 2.3, pts: [[k * 28, -34, -26], [k * 27.5, -21, -24], [k * 26, -14.5, -15], [k * 19, -13.4, -11.4], [k * 13.4, -10, -14]] })),
    props: [{ id: "spread", name: n("the self-retaining retractor", "自动撑开器"), model: "spine-retractor", at: [0, 0, 35.5], up: [0, 1, 0], size: 60, args: { gap: 62, blade: 34, deep: 26, end: 52 }, shown: false }],
    spots: { hole0: D.at(-17, 25, -0.4), hole0b: D.at(-17, 25, BONE + 0.4), hole1: D.at(17, 25, -0.4), hole1b: D.at(17, 25, BONE + 0.4), rim: D.at(0, 0, 1), arch: [0, -21, 8], bleed: D.at(4, 34, 0) },
    lo: [-66, -60, -42], hi: [66, 60, 42], drape: { shape: "slot", w: 124, h: 104, z: 33 }, breathes: [0, 0, 0.3],
  };
}

/* ---------------- cerebellum, tonsils and medulla under the dura ---------------- */
const INN = BONE + 0.3 + DURA, stripe = (v: number): number => 1 - Math.abs(2 * (v - Math.floor(v)) - 1);
const leaf: Flat = (x, y) => { const a = Math.abs(x); return 0.55 * (1 - 2.2 * smooth(0.42, 0.05, stripe((y - 0.011 * a * a + 1.5 * noise3(x / 11, y / 11, 4)) / 2.0))) + 0.45 * (1 - 2.4 * smooth(0.13, 0.0, stripe((y - 0.011 * a * a + 1.5 * noise3(x / 11, y / 11, 4)) / 10 + 0.2))); };
const hemi: Sdf = (x, y, z) => { const d = D.d(x, y, z), a = Math.abs(x); return (INN + 0.9 + 5.5 * Math.exp(-((x / 1.7) ** 2)) * smooth(4, 10, y) + 0.004 * (a - 13) ** 2 * smooth(6, 12, a) + 13 * smooth(6.5 + 0.10 * a, -3.5 + 0.10 * a, y) ** 1.4 - d) * 0.62; };
const tonsil = (k: number): Sdf => { const c = D.at(k * 5.3, 2.4, INN + 5.6); return ellipsoid(c, [4.7, 9.4, 5.2]); };
const tonL = tonsil(-1), tonR = tonsil(1), cereb: Sdf = (x, y, z) => { const t = Math.min(tonL(x, y, z), tonR(x, y, z)), h = hemi(x, y, z), d = Math.min(t, h) + 0.9 * Math.exp(-(((t - h) / 0.7) ** 2)); return d > 2.5 ? d : d + 0.50 * (0.25 - leaf(x, y) * 0.75) * smooth(3, 0, Math.abs(d)); };
const cordZ = (y: number): number => D.z(0, y) - 7.1 - 9.8 - 0.10 * Math.max(0, y + 10), cord: Sdf = (x, y, z) => { const r = 6.6 + 1.2 * smooth(-12, 2, y) - 4 * smooth(2, 9, y), q = Math.hypot(x / 1.18, z - cordZ(y)); return (q - r + 0.9 * Math.exp(-((x / 0.55) ** 2)) * (z > cordZ(y) ? 1 : 0) + 0.4 * Math.exp(-(((Math.abs(x) - 3) / 0.5) ** 2))) * 0.85; };
const both2 = (x: number, y: number, z: number): number => Math.min(cereb(x, y, z), cord(x, y, z));
const topOf = (x: number, y: number, s: Sdf = both2): number => { let z = D.z(x, y) - INN + 1.5; for (let i = 0; i < 90; i++) { const d = s(x, y, z); if (d < 0.04) break; z -= Math.max(0.05, d * 0.8); if (z < -34) break; } return z; };
const lay = (p: P2[], lift: number, dip = 0): V3[] => p.map(([x, y]) => [x, y, Math.min(topOf(x, y) + lift, D.z(x, y) - INN - lift * 0.7) - dip]);
const sway = (p: P2[], amp: number, k: number, seed = 0): P2[] => { const c = new Curve(p.map(([x, y]): V3 => [x, y, 0]), 8), m = Math.round(c.length / 1.5); return Array.from({ length: m + 1 }, (_, i) => { const u = i / m, q = c.at(u), t = c.tangent(u), a = amp * Math.min(1, 5 * Math.min(u, 1 - u)) * (0.75 * Math.sin((u * c.length) / k + seed) + 0.45 * Math.sin((u * c.length) / (k * 0.57) + seed * 2.3)); return [q[0] - t[1] * a, q[1] + t[0] * a]; }); };
const fold = { at: (x: number, y: number): number => (leaf(x, y) < -0.1 ? -0.8 : 0.3) } as unknown as Folds, over: Flat = (x, y) => D.d(x, y, topOf(x, y));
const CC: Cortex = { folds: fold, D, over, deep: (x, y) => over(x, y) + 0.5, solid: cereb, lay: (p, lift = 0) => lay(p, lift) } as Cortex;
const KNOT = D.at(-11.6, -2.6, INN + 1.9);
const VEINS: { id: string; name: ReturnType<typeof n>; r: number; p: P2[]; amp: number; k: number; s: number }[] = [
  { id: "drain", name: n("the draining vein", "引流静脉"), r: 1.35, p: [[-8, -3.6], [-3.4, -4.4], [0.6, -1], [1.6, 6], [-1.6, 12], [1.6, 19], [0, 31]], amp: 1.5, k: 1.7, s: 0.4 },
  { id: "down", name: n("the vein running down behind the medulla", "延髓背侧下行迂曲静脉"), r: 1.05, p: [[-3, -4.6], [-1.6, -8], [1.2, -11], [-0.8, -14.5], [0.6, -22]], amp: 1.3, k: 1.3, s: 1 },
  { id: "leftv", name: n("a dilated vein over the left cerebellum", "左侧小脑表面扩张静脉"), r: 1.0, p: [[-0.6, 9.6], [-6, 13.4], [-12, 13], [-17, 17.5], [-22, 26]], amp: 1.6, k: 1.6, s: 2 },
  { id: "rightv", name: n("a dilated vein over the right cerebellum", "右侧小脑表面扩张静脉"), r: 0.85, p: [[1.6, 14], [7, 15], [11, 20], [17, 21], [23, 28]], amp: 1.3, k: 1.5, s: 3 },
  { id: "tonv", name: n("a small tortuous vein on the tonsil", "扁桃体表面迂曲小静脉"), r: 0.6, p: [[2, 3], [6, 4.6], [8.4, 0], [12, 3], [18, 2]], amp: 0.9, k: 1.1, s: 5 },
];
const veinPts = (v: (typeof VEINS)[number]): V3[] => { const p = lay(sway(v.p, v.amp, v.k, v.s), v.r * 0.55); return v.id === "drain" ? [KNOT, [KNOT[0] + 1.6, KNOT[1] - 0.6, KNOT[2] - 0.4], ...p] : p; };
const PZ = topOf(-4, -9) - 0.4, PICA: V3[] = ([[-17, -8, -13], [-15.6, -9.6, -7], [-12.6, -11.4, -1.6], [-8.6, -11.6, 0.5], [-6.4, -9.4, 0.8], [-7.6, -7.4, 0.6], [-10.6, -7.9, 0.1], [-12.8, -6.6, -1.6], [-12.4, -3.6, -5]] as V3[]).map(([x, y, z]) => [x + 1.6, y + 2.2, PZ + z - 1.7]);
const FEEDS: P2[][] = [[[-21, -7.4], [-17.6, -6.6], [-14.6, -4.2], [-12.4, -3]], [[-22, 1.4], [-18.4, 0.2], [-15.2, -1.6], [-12.4, -2.4]], [[-20, 8.4], [-16.6, 5.4], [-13.8, 1.8], [-12, -1.4]]];
const feedName = [n("the first fine feeder", "第一支细小供血支"), n("the second fine feeder", "第二支细小供血支"), n("the third fine feeder", "第三支细小供血支")];
const knot = rough(blend(0.5, ellipsoid(KNOT, [2.0, 1.5, 1.1]), ellipsoid([KNOT[0] - 0.9, KNOT[1] + 1.1, KNOT[2] + 0.1], [1.3, 1.2, 1]), ellipsoid([KNOT[0] + 1.3, KNOT[1] - 0.7, KNOT[2] + 0.1], [1.3, 1.1, 0.95])), 0.28, 1.1, 6);
const CORNERS: P2[] = [[16.5, 27], [18.4, -5.5], [1.5, -16.5], [-19.5, -7.5], [-20, 26]];
const tubes = (glow = false): TubeSpec[] => [
  ...VEINS.map((v): TubeSpec => ({ id: v.id, name: v.name, kind: glow ? "no-glow" : "red-vein", flow: glow ? undefined : "vein", critical: !glow && v.id !== "drain" ? true : undefined, moves: 0.4, r: (u) => v.r * (glow ? 0.8 : 1) * (0.86 + 0.2 * Math.sin(u * 23 + v.s) + 0.1 * Math.sin(u * 51)) * (v.id === "drain" ? 0.7 + 0.3 * smooth(0, 0.08, u) : 1), pts: veinPts(v) })),
  { id: "pica", name: n("the left PICA", "左小脑后下动脉"), kind: glow ? "aglow" : "pial-artery", flow: "artery", critical: true, moves: 0.4, r: 0.95, pts: PICA, hidden: !glow },
  ...([[[13, 26], [11, 16], [13, 8]], [[-9, 27], [-7, 20], [-10, 10], [-8, 5]], [[9, -8], [6.4, -4], [8, 2]]] as P2[][]).map((p, i): TubeSpec => ({ id: `sm${i}`, kind: glow ? "aglow" : "pial-artery", flow: "artery", moves: 0.4, r: (u) => 0.42 * (1 - 0.5 * u), pts: lay(sway(p, 0.7, 1.3, i), 0.5) })),
  ...([-1, 1] as const).map((k): TubeSpec => ({ id: k < 0 ? "xiL" : "xiR", name: k < 0 ? n("the left accessory nerve", "左副神经") : n("the right accessory nerve", "右副神经"), kind: glow ? "no-glow" : "nerve", critical: true, moves: 0.3, r: 0.55, pts: [[k * 7.6, -24, PZ - 5], [k * 8.6, -15, PZ - 4.4], [k * 10, -8, PZ - 4.6], [k * 13.4, -1, PZ - 6], [k * 18, 5, PZ - 9]] })),
  ...(glow ? [] : [...VEINS.map((v): TubeSpec => ({ id: `${v.id}2`, name: n("a vein, dark and slack again", "恢复暗蓝、塌陷的静脉"), kind: "spent-vein", flow: "vein", moves: 0.4, hidden: true, r: (u) => v.r * 0.72 * (0.9 + 0.12 * Math.sin(u * 23 + v.s)), pts: veinPts(v).slice(v.id === "drain" ? 5 : 0) })), ...FEEDS.map((p, i): TubeSpec => ({ id: `feed${i}`, name: feedName[i], kind: "pial-artery", flow: "artery", moves: 0.15, r: (u) => 0.44 - 0.1 * u, hidden: true, pts: p.map(([x, y], j): V3 => (j === 3 ? [KNOT[0] - 0.8, KNOT[1] + 0.3 * i, KNOT[2] + 0.2] : D.at(x, y, j ? INN + 0.35 + 0.35 * j : BONE - 0.4))) }))]),
];
const B: Bay = {
  D, C: CC, win, box: bw, micro: true, size: 46, at: [-0.5, 5], lean: [0, 0.10], aim: 9, down: 16, h: 0.46, star: { c: [1, 5], corners: CORNERS, len: 8 }, drape: 40,
  brain: [{ kind: "folia-deep", in: (x, y, z) => Math.max(3 * (leaf(x, y) - 0.36), Math.abs(cereb(x, y, z)) - 1.5) }, { kind: "folia" }], tubes: tubes(), film: true, slits: [seam("sewR", D, [[16, 25], [8, 14.5], [1, 5], [1.3, -6], [1.5, -15]], n("the right limb and the stem of the dural cut", "硬膜切口右支及中线段")), seam("sewL", D, [[-19, 25], [-9, 15], [1, 5], [9, -0.5], [17, -5]], n("the left limb of the dural cut", "硬膜切口左支")), seam("sewC", D, [[-18.5, -7], [-9, -1.2], [0, 4.4]], n("the last corner", "最后一角"))],
  spots: { pierce: D.at(-10, 0, INN), pica: PICA[3], knot: KNOT, veins: veinPts(VEINS[2])[8], start: veinPts(VEINS[0])[7], down: veinPts(VEINS[1])[6], bleed: D.at(9, 9, INN + 2), bed: D.at(-10, -3, INN + 3) },
};
/** The window of bone and, below it, the soft edge over C1. */
function under(glow = false): FieldSpec {
  const f = bay(glow ? { ...B, open: true, star: undefined, flap: undefined, tubes: tubes(true), film: false, slits: [] } : B), dark = (kind: string): VolSpec["layers"] => [{ kind }];
  const wall: Sdf = (x, y, z) => Math.max(-win(x, y) - 1.2 - 1.2 * noise3(x / 3, y / 3, 2), y + 1.2 - 0.5 * noise3(x / 3, 1, 1), z - 0.5 + 2.6 * smooth(3.5, 0, win(x, y)) - 2 * fbm3(x / 6, y / 6, 2, 2), D.z(Math.max(-14, Math.min(14, x)), y) - BONE - 3 - z, win(x, y) - 17) * 0.8;
  for (const v of f.volumes) {
    if (v.id === "rim") { const s = v.solid; v.solid = (x, y, z) => Math.max(s(x, y, z), 2.6 * smooth(8, 0, rimAt(x, y)) + D.d(x, y, z) - BONE, -rimAt(x, y) - 0.2); if (glow) v.layers = dark("dim-dura"); }
    if (v.id === "dura") { v.hi = [v.hi[0], v.hi[1], 5]; if (glow) { const a = outline(CORNERS); v.solid = both(v.solid, (x, y) => 1.4 - a(x, y)); v.layers = dark("dim-dura"); } }
    if (v.id === "brain") { v.lo = [v.lo[0], v.lo[1] + 7, Math.max(-31, v.lo[2])]; v.hi = [v.hi[0], v.hi[1], 4]; v.name = n("the cerebellum", "小脑"); if (glow) v.layers = dark("dim"); }
    if (v.id.startsWith("turned")) v.hi = [v.hi[0], v.hi[1], v.hi[2] + 5];
  }
  f.volumes.push(
    { id: "medulla", name: n("the medulla and upper cord", "延髓与上颈髓"), solid: (x, y, z) => Math.max(cord(x, y, z), win(x, y) - 7), lo: [-11, -23, -28], hi: [11, 12, -2], h: 0.42, moves: 0.3, beats: 0.4, critical: true, fibre: [0, 1, 0], layers: dark(glow ? "dim" : "medulla") },
    { id: "cistern", solid: (x, y, z) => { const t = D.z(0, y) - 19 + 1.2 * fbm3(x / 7, y / 7, 2, 2) + 0.012 * x * x; return Math.max(z - t, t - 5 - z, win(x, y) - 7); }, lo: [-28, -23, -34], hi: [28, 34, -6], h: 0.9, moves: 0.1, still: true, layers: dark(glow ? "dim-dura" : "cistern") },
    { id: "edge", name: n("the muscle and membrane over C1", "C1水平的肌肉与寰枕膜残缘"), solid: wall, lo: [-38, -34, -26], hi: [38, 2, 5], h: 0.7, moves: 0.1, still: true, fibre: [0.4, 1, 0], layers: dark(glow ? "dim-dura" : "stripped") },
  );
  if (!glow) {
    f.volumes.push({ id: "knot", name: n("the fistula", "瘘口"), solid: knot, lo: [KNOT[0] - 4, KNOT[1] - 3.6, KNOT[2] - 2.4], hi: [KNOT[0] + 4, KNOT[1] + 4, KNOT[2] + 2.4], h: 0.24, moves: 0.3, beats: 0.6, layers: [{ kind: "tangle" }] });
    const c = B.star!.c, ray = (p: P2): V3[] => Array.from({ length: 14 }, (_, j) => j / 13).flatMap((u) => [0.5, 1.1].map((d) => D.at(c[0] + (p[0] - c[0]) * u, c[1] + (p[1] - c[1]) * u, BONE + 0.3 + d)));
    for (const m of f.margins!) { if (m.id === "leaf0") m.along = [0, 2].flatMap((i) => ray(CORNERS[i])); if (m.id === "leaf3") m.along = ray(CORNERS[4]); }
    f.margins!.push({ id: "fistula", in: "knot", region: () => -5, lo: [KNOT[0] - 4, KNOT[1] - 3.6, KNOT[2] - 2.4], hi: [KNOT[0] + 4, KNOT[1] + 4, KNOT[2] + 2.4], along: [KNOT], name: n("the fistula with the start of the vein", "瘘口及引流静脉起始段") });
    const s0 = veinPts(VEINS[0])[9], ws: Sdf = (x, y, z) => Math.max(Math.abs(z - Math.max(topOf(x, y) + 0.3, KNOT[2] - 5)) - 0.62 + 0.14 * noise3(x / 1.6, y / 1.6, 2), Math.hypot((x - s0[0]) / 1.5, y - s0[1]) - 3.2 - noise3(x / 2, y / 2, 1)) * 0.6;
    f.volumes.push({ id: "web", name: n("the arachnoid round the start of the vein", "引流静脉起始部周围蛛网膜"), solid: ws, lo: [s0[0] - 6.5, s0[1] - 4.6, s0[2] - 6], hi: [s0[0] + 6.5, s0[1] + 4.6, s0[2] + 4], h: 0.34, moves: 0.3, loose: true, hidden: true, layers: [{ kind: "veil" }] });
    f.regions = { web: { in: "web", region: () => -5, lo: [s0[0] - 6.5, s0[1] - 4.6, s0[2] - 6], hi: [s0[0] + 6.5, s0[1] + 4.6, s0[2] + 4], name: n("the arachnoid round the start of the vein", "引流静脉起始部周围蛛网膜") } };
  }
  return f;
}
/** Leaf `i` of the dura turned out over the edge. */
const turn = (i: number, say: ReturnType<typeof n>, more?: (t: Parameters<NonNullable<Goal["then"]>>[0]) => void): Goal => { const a = CORNERS[i], b = CORNERS[(i + 1) % 5], c = B.star!.c, mid: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return { do: "flap", margin: `leaf${i}`, turn: 2.6, first: (t) => hinge(t, `leaf${i}`, D.at(mid[0], mid[1], BONE + 0.3), [c[0] - mid[0], c[1] - mid[1], 0], D.up(...mid), 6), say, then: (t) => { vanish(t, `leaf${i}`); show(t, true, `turned${i}`); more?.(t); } }; };
const holeAt = (i: number): Goal => ({ do: "drill", at: `hole${i}`, to: `hole${i}b`, r: 5, vol: "skull", tool: "perforator", beyond: "dura", ok: 1.12, of: n(`burr hole ${i + 1} of 2 in the occipital bone. The bit must stop at the dura`, `枕骨第${i + 1}孔（共2孔），钻至硬膜即止`) });
op({
  num: 51, field: neck, also: { scope: () => under(), icg: () => under(true) },
  steps: {
    incision: [
      { do: "cut", slit: "wound", to: 9, say: n("Cut the skin in the midline, from the back of the head to the upper neck", "自枕部至上颈部后正中切开皮肤") }, { do: "seal" },
      { do: "cut", slit: "wound", tool: "bovie", say: n("Stay in the pale midline ligament, down to bone. There are few vessels there", "沿无血管的项韧带正中切开，直达骨面") }, { do: "open", slit: "wound", then: (t) => t.field.show("spread") },
    ],
    exposure: [
      { do: "clear", region: "occiput", tool: "elevator", share: 0.6 }, { do: "clear", region: "arch", tool: "elevator", share: 0.55, then: spill(80) }, { do: "seal" },
      { do: "look", spots: ["rim", "arch"], say: n("The edge of the foramen magnum and the posterior arch of C1 are bare", "枕骨大孔后缘与C1后弓显露清楚") },
      holeAt(0), holeAt(1), { do: "saw", margin: "bone-flap", tool: "bone-cutter", share: 0.62, say: n("Cut the bone plate down to the foramen magnum", "铣开枕骨骨瓣，下至枕骨大孔") }, { do: "take", margin: "bone-flap", then: spill(40) }, { do: "seal", tool: "wax", say: n("Wax the bone edge", "骨蜡封闭骨缘") },
    ],
    "right-dura": [
      { do: "sep", in: "scope", margin: "leaf0", tool: "dura-scissors", share: 0.78, first: (t) => show(t, true, "arachnoid"), say: n("Under the microscope: open the dura on the right, away from the feeders, and carry the cut upwards", "显微镜下自右侧（避开左侧供血侧）剪开硬膜，并向上延长") },
      turn(0, n("Turn the right leaf of the dura outwards and hold it", "将右侧硬膜瓣向外翻开并牵引")), turn(1, n("Turn back the lower right corner", "翻开右下角硬膜")),
      { do: "look", spots: ["pierce", "start"], say: n("From this side you can see where the vein comes through the dura on the left", "自右侧可见瘘在左侧穿过硬膜处") },
    ],
    "left-dura": [
      { do: "sep", margin: "leaf3", tool: "dura-scissors", share: 0.75, say: n("Now open the left dura. The red veins lie just beneath", "再剪开左侧硬膜，其下即为动脉化的迂曲静脉") },
      turn(4, n("Turn the upper leaf back", "翻开上方硬膜瓣"), (t) => show(t, true, "pica")), turn(3, n("Turn the left leaf outwards, gently: the fistula hangs on it", "轻柔向外翻开左侧硬膜瓣，瘘口与其相连")), turn(2, n("Turn back the lower left corner", "翻开左下角硬膜"), (t) => show(t, true, "feed0", "feed1", "feed2")),
      { do: "look", spots: ["veins", "down", "pica"], s: 0.8, say: n("Many tortuous, dilated red veins cover the cerebellum. The loop low on the left is the PICA: know it before you burn anything", "小脑表面大量迂曲扩张血管；左下方血管襻为左侧小脑后下动脉，电凝任何血管前须先辨认并保护") },
    ],
    feeders: [...FEEDS.flatMap((_, i) => cutFeeder(`feed${i}`, 0.5, feedName[i], 0.15))],
    disconnect: [
      ...cutFeeder("drain", 0.10, n("the start of the draining vein", "引流静脉起始部"), 0.03),
      { do: "hold", at: "knot", tool: "fine-bipolar", s: 1.8, of: n("the fistula: shrink it with the bipolar", "瘘口：双极电凝皱缩") },
      { do: "take", margin: "fistula", tool: "forceps", say: n("Take out the fistula with the first part of the vein", "切除瘘口及引流静脉起始段"), then: (t) => { for (const i of [0, 1, 2]) t.field.trim(`feed${i}`, 0, 0.36); for (const v of VEINS) { show(t, false, v.id); show(t, true, `${v.id}2`); } show(t, false, "knot"); spill(20)(t); } },
    ],
    explore: [
      { do: "clear", region: "web", tool: "micro-dissector", share: 0.5, first: (t) => show(t, true, "web"), say: n("Free the start of the vein all round and look for another artery entering it", "分离引流静脉起始部四周，探查有无其他供血动脉汇入"), then: (t) => show(t, false, "web") },
      { do: "look", spots: ["start", "down"], say: n("No other feeder. The veins have gone dark and slack", "未见其他供血动脉，引流静脉变暗、塌陷") },
    ],
    icg: [
      { do: "press", label: n("Ask for the indocyanine green and switch the microscope to fluorescence", "请麻醉医生静脉推注吲哚菁绿，显微镜切换至荧光模式") },
      { do: "look", in: "icg", spots: ["pica"], s: 1, say: n("The left PICA lights up: it is open", "左侧小脑后下动脉显影良好，血流通畅") }, { do: "look", spots: ["start", "veins"], s: 1, say: n("In the arterial phase the big veins stay dark: the fistula no longer fills", "动脉期原迂曲静脉不显影：瘘口不再充盈") },
    ],
    closure: [
      { do: "wash", in: "scope", at: "bed", ml: 200, then: (t) => { t.field.blood.pool = 0; } },
      { do: "stitch", slit: "sewR", n: 7, first: (t) => { show(t, false, "arachnoid", ...CORNERS.map((_, i) => `turned${i}`)); CORNERS.forEach((_, i) => { const q = t.pieceOf(`leaf${i}`); q.out = false; q.fade = 1; q.hinge = null; q.turn = q.turnGoal = 0; q.vol.touchAll(); }); show(t, false, "feed0", "feed1", "feed2", "pica"); t.field.epoch++; }, say: n("Lay the dura back and sew it, stitch close to stitch", "硬膜复位，密针缝合") },
      { do: "stitch", slit: "sewL", n: 7, say: n("Sew the left limb and across to the right corner", "缝合左支至右下角") }, { do: "stitch", slit: "sewC", n: 4, say: n("Sew the last corner. No fluid may leak", "缝合最后一角，确保水密") },
      { do: "stitch", in: "main", slit: "wound", n: 12, first: (t) => { show(t, false, "spread"); t.field.slit("wound").want = 34; }, say: n("Close muscle, fascia and skin in layers", "逐层缝合肌肉、筋膜和皮肤") },
    ],
  },
  hazards: { "steroid-pulse": { notes: ["setting"] }, "coag-veins": { hurts: ["down", "leftv", "rightv", "tonv"] }, "sacrifice-pica": { hurts: ["pica"] } },
  synthetic: [
    "the length of the cut, and the bone plate: two burr holes and a craniotome cut down to the foramen magnum",
    "the Y shape of the dural cut and how the leaves are held",
    "three feeders, where they enter, and the course and size of the veins and of the PICA",
    "how the start of the vein is freed to look for another feeder",
    "the veins darkening once the fistula is out",
    "the fluorescence picture is drawn, not measured",
    "the bone plate left out, watertight dura and layered closure: the record does not describe the closure",
    "about 140 mL of blood lost: not recorded",
  ],
});
