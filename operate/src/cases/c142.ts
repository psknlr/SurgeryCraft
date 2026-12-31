/** 142 · A crushed right leg: cleaned out, its bones held, and one flap from the thigh laid over it whose T-shaped artery also bridges the torn vessel to the foot. */
import type { FieldSpec, PropSpec, SlitSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { capsule, ellipsoid, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { clamp, smooth, type V3 } from "../core/vec.ts";
import { apart } from "../fields/joints.ts";
import { boneIn, screen } from "../fields/limb.ts";
import { above, bump, closedLine, cloth, cutOn, gauze, ground, hide, inked, micro, openLine, outline, pit, raisedFlap, rounded, shank, show, solidProp, stump, towel, undone, vanish, wipe, type Flat, type P2 } from "../fields/soft.ts";
import { n, op } from "./book.ts";

addTissue("a142-grit", "necrosis", { a: [0.030, 0.024, 0.019], b: [0.085, 0.066, 0.048], c: [0.05, 0.03, 0.02], pattern: 0, size: 2, vessels: 0, relief: [0.34, 0.26, 0.12], rough: 0.7, wet: 0.4, ooze: 0 });
addTissue("a142-dead", "necrosis", { a: [0.115, 0.030, 0.024], b: [0.215, 0.085, 0.060], c: [0.05, 0.01, 0.01], pattern: 0, size: 3.2, vessels: 0.3, sheet: 9, relief: [0.20, 0.16, 0.06], rough: 0.45, wet: 0.7, ooze: 0.4 });
addTissue("a142-bruise", "skin", { a: [0.30, 0.125, 0.115], b: [0.43, 0.215, 0.175], c: [0.24, 0.05, 0.07], size: 2.4 });
addTool("a142-scissors", "elevator", "Heavy scissors", "组织剪", { model: "scissors", r: 2.6, sound: "snip", takes: ["soft", "tough"] });
addTool("a142-curette", "elevator", "Curette", "刮匙", { r: 2.8, takes: ["soft", "tough"] });

/* ---------------- the leg: ankle at the left, front of the shin at the top ---------------- */
const D = ground(shank(1), [-86, -110], [310, 206], 1.5), EDGE: P2[] = [[62, 6], [66, 25], [84, 33], [112, 31], [138, 37], [168, 34], [196, 38], [214, 24], [223, 2], [212, -26], [190, -45], [158, -41], [130, -47], [98, -38], [76, -28]].map(([x, y]) => [x, y * 0.76 - 2]) as P2[], wound0 = outline(EDGE), wound: Flat = (x, y) => wound0(x, y) + 2.2 * noise3(x / 9, y / 8, 3) + 1.1 * noise3(x / 3.4, y / 3.4, 5);
const shin: Flat = (x, y) => Math.max(8 + 1.6 * noise3(x / 20, 2, 1) - y, y - 34 - 0.02 * (x - 140)), deepOf: Flat = (x, y) => 5.4 + smooth(-1, 6, shin(x, y)) * (8.5 + 3.2 * fbm3(x / 15, y / 12, 2, 3));
const legLayers = (dirty: boolean): VolSpec["layers"] => [
  ...(dirty ? [{ kind: "a142-bruise", in: ((x, y, z) => Math.max(wound0(x, y) - 9 - 8 * fbm3(x / 13, y / 12, 4, 3), D.d(x, y, z) - 1.2)) as Sdf }] : []),
  { kind: "soft-periosteum", in: (x, y, z) => Math.max(shin(x, y) + 2 * fbm3(x / 8, y / 7, 1, 3), 5 - D.d(x, y, z), D.d(x, y, z) - 6.4) }, { kind: "limb-bone", in: (x, y, z) => Math.max(shin(x, y), 5 - D.d(x, y, z)) },
];
const FQ = (a: number): P2 => [142 + 93 * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.8, -6 + 34.5 * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.8], FLAP: P2[] = Array.from({ length: 24 }, (_, i) => FQ((i / 24) * 2 * Math.PI)), cover = outline(FLAP);
const leg = (stage: "torn" | "covered") => (): FieldSpec => {
  const torn = stage === "torn", E = torn ? D : ground((x, y) => shank(1)(x, y) + 5.5 * smooth(2, -16, cover(x, y)), [-86, -110], [310, 206], 1.5), dirt: Sdf = (x, y, z) => { const d = D.d(x, y, z), f = deepOf(x, y) - 2.6 * Math.abs(fbm3(x / 9, y / 9, 7, 3)) - 3.4; return Math.max(f - 0.8 - d, d - deepOf(x, y) - 0.6, wound(x, y) + 2, 0.07 - fbm3(x / 13, y / 11, 9, 3)) * 0.7; };
  const dead: Sdf = (x, y, z) => { const d = D.d(x, y, z), hi = deepOf(x, y) - 4.6 - 2.4 * fbm3(x / 8, y / 7, 3, 3); return Math.max(hi - d, d - deepOf(x, y) - 1.2, wound(x, y) + 1.5, 3 - shin(x, y), Math.min(Math.hypot((x - 112) / 1.5, y + 18) - 13, Math.hypot((x - 176) / 1.4, y + 13) - 18, Math.hypot((x - 146) / 1.2, y + 28) - 8) - 3 * noise3(x / 7, y / 7, 6)) * 0.72; };
  return {
    ...above(316, [118, 2, 8], 12), lo: [-82, -106, -56], hi: [286, 128, 78], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.06],
    volumes: [
      hide({ D: E, lo: [-80, -100, -58], hi: [286, 126, 66], h: 2.35, fat: 6, deep: 56, skin: "soft-skin-calm", more: torn ? legLayers(true) : [{ kind: "soft-pale", in: (x, y, z) => Math.max(cover(x, y), E.d(x, y, z) - 1.4) }], gone: torn ? (x, y, z) => Math.max(wound(x, y), D.d(x, y, z) - deepOf(x, y)) : undefined, o: { name: n("the right leg", "右小腿"), fibre: [1, 0.12, 0] } }),
      ...(torn ? [
        { id: "dead", name: n("dead and doubtful muscle", "失活及严重污染的肌肉"), solid: dead, lo: [82, -44, -12] as V3, hi: [212, 12, 52] as V3, h: 1.5, moves: 0.2, fibre: [1, 0.2, 0] as V3, layers: [{ kind: "a142-dead" }] } as VolSpec,
        { id: "dirt", name: n("the black debris", "黑色异物碎屑"), solid: dirt, lo: [60, -46, -14] as V3, hi: [222, 40, 58] as V3, h: 1.4, moves: 0.1, loose: true, layers: [{ kind: "a142-grit" }] } as VolSpec,
      ] : []),
      cloth(-60, 300, [110, 0]),
    ],
    slits: torn ? [] : [
      cutOn("front", E, Array.from({ length: 11 }, (_, i) => FQ(2.98 - (i / 10) * 2.82)), ["the front edge of the flap", "皮瓣前缘"], { depth: 8, max: 7, open: true }), cutOn("back", E, Array.from({ length: 11 }, (_, i) => FQ(3.3 + (i / 10) * 2.82)), ["the back edge of the flap", "皮瓣后缘"], { depth: 8, max: 7, open: true }),
    ],
    regions: torn ? {
      dirt: { in: "dirt", region: (x, y, z) => dirt(x, y, z) - 1.2, lo: [60, -46, -14], hi: [222, 40, 58], name: n("the black debris in the wound", "创面黑色异物") }, dead: { in: "dead", region: (x, y, z) => dead(x, y, z) - 1, lo: [84, -42, -10], hi: [210, 10, 50], name: n("dead and badly soiled muscle", "失活及严重污染的肌肉") },
      edge: { in: "skin", region: (x, y, z) => Math.max(Math.abs(wound(x, y) - 1.8) - 2.6, D.d(x, y, z) - 5, -1 - D.d(x, y, z)), lo: [56, -54, -16], hi: [230, 44, 60], name: n("the bruised edge of the wound", "挫伤的创缘") },
    } : {},
    props: torn ? [] : [gauze("d1", E, [260, -10], 34, 100, ["a loose dressing above the flap", "皮瓣近侧松软敷料"], 2.6), gauze("d2", E, [24, -3], 38, 70, ["a loose dressing at the ankle", "踝部松软敷料"], 2.6)],
    spots: { wash: D.at(150, -8, 6), foot: E.at(-30, 62), flap: E.at(150, -4), raw: D.at(140, -14, 12) },
  };
};

/* ---------------- behind the shin bone: torn vessels ---------------- */
const GAP = 20, vesselY = [2, 6.6, -2.4] as const, TORN = outline([[-52, 2], [-42, 22], [-12, 30], [20, 29], [46, 19], [54, -4], [42, -24], [10, -31], [-22, -29], [-46, -18]]);
const depths = (): FieldSpec => {
  const end = (id: string, i: number, s: 1 | -1, r: number, vein: boolean, name: [string, string]): TubeSpec => ({ id, name: n(...name), kind: vein ? "soft-vein" : "soft-artery", flow: vein ? "vein" : "artery", moves: 0.35, r, pts: ([[62, 0.6, -17], [48, 0.2, -18.6], [34, -0.8, -18.8], [GAP + 5, 0.3, -18.2], [GAP + (vein ? 1.4 * i : 0), 0.9, -17.2]] as V3[]).map(([x, y, z]) => [x * s, vesselY[i] + y * s, z]) });
  const clot: Sdf = (x, y, z) => Math.max(Math.min(Math.hypot(x / 1.5, y - 2.5, (z + 18) * 1.5) - 11.5, Math.hypot((Math.abs(x) - 20) / 1.2, y - 2, (z + 17.5) * 1.3) - 7.4) - 2.4 * fbm3(x / 6, y / 6, z / 6, 3), -25 - z) * 0.7;
  const tend = (y0: number, r: number, x1: number, x2: number, z0: number): Sdf => { const c: Sdf = (x, y, z) => Math.hypot(y - y0 - 1.2 * Math.sin(x / 17), (z - z0) * 1.15) - r; return (x, y, z) => Math.min(stump(c, x1, -1, 2.6)(x, y, z), stump(c, x2, 1, 2.6)(x, y, z)); };
  const cords: Sdf = (x, y, z) => Math.min(tend(16, 3.0, -17, 22, -18)(x, y, z), tend(-11.5, 2.8, -20, 17, -17.6)(x, y, z), tend(-22, 5.4, -15, 24, -13.5)(x, y, z));
  return pit({
    size: 124, hole: TORN, floor: 23, fat: 5, deep: 12, seed: 12, wall: 0.22, up: 16, skin: "soft-skin-calm", name: ["the wound edge", "创缘"],
    more: {
      volumes: [
        { id: "cords", name: n("torn tendons", "断裂肌腱"), solid: (x, y, z) => Math.max(cords(x, y, z), TORN(x, y) - 3), lo: [-58, -31, -24], hi: [58, 24, -7], h: 0.75, moves: 0.3, fibre: [1, 0, 0], layers: [{ kind: "tendon" }] },
        { id: "clot", name: n("clot over the torn ends", "断端表面血凝块"), solid: clot, lo: [-34, -13, -25], hi: [34, 17, -7], h: 0.8, moves: 0.3, loose: true, layers: [{ kind: "clot" }] },
      ],
      tubes: [
        end("pP", 0, 1, 1.75, false, ["the upper end of the posterior tibial artery", "胫后动脉近侧断端"]), end("pD", 0, -1, 1.55, false, ["the lower end of the posterior tibial artery", "胫后动脉远侧断端"]), end("vP", 1, 1, 1.7, true, ["the upper ends of its veins", "胫后静脉近侧断端"]), end("vD", 1, -1, 1.6, true, ["the lower ends of its veins", "胫后静脉远侧断端"]),
        { id: "nerve", name: n("the tibial nerve, whole", "胫神经（连续性存在）"), kind: "soft-nerve", critical: true, moves: 0.3, r: 2.1, pts: [[-62, -5, -18.4], [-30, -5.6, -20.4], [0, -5, -20.8], [30, -6, -20.4], [62, -5, -18.4]] },
      ],
      regions: { clot: { in: "clot", region: (x, y, z) => clot(x, y, z) - 0.8, lo: [-32, -11, -23], hi: [32, 15, -9], name: n("the torn ends under the clot", "血凝块下的血管断端") } },
      props: [{ id: "rule", name: n("a steel rule", "钢尺"), model: "rule", at: [0, 12.5, -13], up: [0, 1, 0], size: 40, shown: false }],
      spots: { mid: [0, 3, -17], cords: [18, -20, -10] },
    },
  });
};

/* ---------------- the two bones ---------------- */
/** How far the skin of the picture has fallen away at its ends. */
const sag = (x: number, S: number): number => (0.10 * x * x) / S;
const TIB: Sdf = (x, y, z) => { z += 5.5 + sag(x, 214); const c = 0.8 * Math.sin(x / 40), r = 12.2 + 1.6 * smooth(-60, -100, x) + 0.4 * noise3(x / 12, y / 9, z / 9); return Math.max(Math.hypot(y - c, z + 15 - 0.012 * x) - r, Math.abs((y - c) * 0.86 + (z + 15) * 0.5) - r * 0.86) * 0.92; };
const FIB: Sdf = (x, y, z) => { z += 4.5 + sag(x, 196); const r = 6.4 + 3.6 * smooth(-62, -92, x); return Math.max(Math.hypot((y + 0.8 * Math.sin(x / 30)) / (1 + 0.2 * smooth(-62, -92, x)), z + 13.5) - r - 0.3 * noise3(x / 9, y / 7, z / 7), -104 - x) * 0.9; };
const bones = (which: "tib" | "fib") => (): FieldSpec => {
  const tib = which === "tib", whole = tib ? TIB : FIB, S = tib ? 214 : 196, hole = tib ? outline([[-84, 2], [-66, 27], [-20, 35], [32, 33], [74, 24], [88, -4], [66, -27], [16, -35], [-36, -33], [-74, -20]]) : outline([[-76, 0], [-58, 17], [-16, 22], [30, 21], [68, 14], [80, -2], [62, -17], [14, -22], [-34, -21], [-66, -14]]), slant = tib ? 0.75 : 0.3;
  const near = stump(whole, tib ? 0 : 12, 1, 1.6, slant), far = stump(whole, tib ? 0 : -9, -1, 1.6, slant), boxB = { lo: [-112, -17, -41] as V3, hi: [112, 17, 2] as V3 }, layers = boneIn(whole, tib ? 3.6 : 2.2, { marrow: (x, y, z) => whole(x, y, z) + (tib ? 6 : 3.6) });
  const f = pit({ size: S, hole, floor: tib ? 31 : 25, fat: 6, deep: 12, seed: tib ? 15 : 17, wall: 0.2, h: 1.75, up: 14, skin: "soft-skin-calm", name: ["the wound edge", "创缘"] }), over = f.volumes[0].solid;
  // the bone runs on under the skin
  f.volumes[0].solid = (x, y, z) => Math.max(over(x, y, z), 1.2 - whole(x, y, z));
  f.volumes.push({ id: "near", name: n(tib ? "the upper part of the tibia" : "the upper part of the fibula", tib ? "胫骨近侧骨段" : "腓骨近侧骨段"), solid: near, ...boxB, h: tib ? 1.15 : 0.95, moves: 0, layers }, { id: "far", name: n(tib ? "the lower part of the tibia" : "the lower part of the fibula with the outer ankle", tib ? "胫骨远侧骨段" : "腓骨远侧骨段及外踝"), solid: far, ...boxB, h: tib ? 1.15 : 0.95, moves: 0, layers });
  const nail: V3[] = ([[-108, -1.2, -11], [-96, -0.6, -16.4], [-70, 0.6, -17.9], [-30, 0.7, -18], [0, 0, -18], [40, -0.7, -18], [86, -0.2, -18]] as V3[]).map(([x, y, z]) => [x, y, z - sag(x, 196)]), sc: V3 = [14, 3.5, -8.9], pins = [-88, -72, 72, 90];
  return {
    ...f, margins: [{ id: "farM", in: "far", region: () => -1, along: [[-34, 0, -12]], ...boxB, name: n(tib ? "the lower part of the tibia" : "the lower part of the fibula", tib ? "胫骨远侧骨段" : "腓骨远侧骨段") }],
    props: tib ? [
      { id: "screw", name: n("one 3.5 mm cortical screw", "3.5 mm皮质骨螺钉（1枚）"), model: "screw", at: sc, dir: [0.42, 0.2, 0.88], size: 1.9, args: { length: 26 } },
      { id: "frame", name: n("the external fixator", "胫骨外固定架"), model: "exfix", at: [1, 0, 2], up: [1, 0, 0], dir: [0, 0, 1], size: 4.2, args: { length: 204, stand: 42, pins: pins.map((x) => [0, x - 1, 0] as V3) } },
    ] : [{ id: "nail", name: n("a 3.0 mm elastic nail", "3.0 mm弹性髓内钉"), model: "soft-nail", at: [0, 0, 0], up: [0, 1, 0], size: 1.5, args: { along: nail, tail: 70 } }],
    spots: { s0: sc, s1: [sc[0] - 11, sc[1] - 5, sc[2] - 23], p0: [-72, 0, f.D.z(-72, 0)], p1: [72, 0, f.D.z(72, 0)], q0: [-72, 0, -34], q1: [72, 0, -34], gapF: [1, 0, -15], line: [0, 2, -8] },
  };
};

/* ---------------- the left kneecap ---------------- */
const knee = (): FieldSpec => {
  const half = (x: number): number => 54 + 7 * smooth(10, -80, x) - 5 * smooth(20, 90, x) + 3 * bump(x, 0, 14, 0, 30, 9), K = ground((x, y) => { const v = Math.abs(y) / half(x); return Math.max(-70, (v < 0.995 ? 56 * (1 - v ** 2.5) ** 0.47 - 56 : -90) - 0.0006 * x * x + 11.5 * bump(x, y, -4, 0, 25, 23, 3.4) - 3.5 * bump(x, y, 26, 0, 9, 24) + 5 * bump(x, y, 42, 0, 22, 9) + 6 * bump(x, y, 68, 1, 14, 15) - 5.5 * bump(x, y, 12, 32, 20, 9) - 5.5 * bump(x, y, 12, -32, 20, 9) - 4 * bump(x, y, -34, 0, 7, 26) + 4 * bump(x, y, -68, 0, 32, 20) - 2.5 * bump(x, y, -30, 34, 24, 7) + 0.4 * noise3(x / 14, y / 12, 2)); }, [-130, -90], [130, 90], 1.2);
  const cut = (id: string, y: number): SlitSpec => cutOn(id, K, [[33, y - 5.5], [33.6, y], [33, y + 5.5]], [`the small cut below the kneecap (${id === "k1" ? "inner" : "outer"} side)`, `髌骨下极小切口（${id === "k1" ? "内" : "外"}侧）`], { depth: 6, max: 4 });
  return {
    ...above(186, [-2, 0, -4], 16), lo: [-124, -80, -56], hi: [124, 80, 30], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.03],
    volumes: [hide({ D: K, lo: [-122, -72, -46], hi: [122, 72, 16], h: 1.9, fat: 6, deep: 40, skin: "soft-skin-calm", o: { name: n("the left knee", "左膝") } }), cloth(-48, 200)],
    slits: [cut("k1", 9), cut("k2", -9)], spots: { cap: K.at(-2, 0) },
  };
};
const cap = (x: number, y: number, z: number): number => Math.max(Math.hypot((x + 2 - 3 * smooth(6, 26, x)) / (25 - 3 * smooth(4, 24, x)), y / 23, (z - 12) / 11) * 11 - 11 + 0.4 * noise3(x / 5, y / 5, 1), -99);
const kneeRay = (): FieldSpec => {
  const crack = (x: number, y: number, z: number): number => 0.55 - Math.abs(x + 2 + 1.6 * noise3(y / 6, z / 6, 2) + 0.12 * y), femur: Sdf = (x, y, z) => Math.min(Math.hypot(y, z + 26) - 15 + 0 * x + Math.max(0, x + 20) * 0.4, ellipsoid([10, 17, -24], [26, 19, 24])(x, y, z), ellipsoid([10, -17, -24], [26, 19, 24])(x, y, z)), tibia: Sdf = (x, y, z) => Math.max(Math.hypot(y / (1 + 0.8 * smooth(80, 46, x)), z + 26) - 17, 41 + 1.4 * Math.cos(y / 6) - x);
  const screwAt = (id: string, y: number, en: string, zh: string): PropSpec => ({ id, name: n(en, zh), model: "limb-lag", at: [24, y, 12], dir: [1, 0, 0.02], up: [0, 1, 0], size: 2, args: { length: 40 } });
  return {
    ...screen({
      size: 132, flesh: (x, y, z) => Math.hypot(y / 60, (z + 14) / 48) * 48 - 48 + 0 * x, box: { lo: [-84, -62, -66], hi: [84, 62, 40] }, soft: 0.006,
      bones: [{ id: "femur", solid: femur, lo: [-84, -40, -52], hi: [40, 40, 4], h: 1.5, mu: 0.024 }, { id: "tibia", solid: tibia, lo: [38, -38, -48], hi: [84, 38, 0], h: 1.5, mu: 0.026 }, { id: "cap", name: ["the left kneecap", "左髌骨"], solid: (x, y, z) => Math.max(cap(x, y, z), crack(x, y, z)), lo: [-32, -28, -2], hi: [30, 28, 26], h: 0.8, mu: 0.06 }],
      props: [...([["w1", 9], ["w2", -9]] as const).map(([id, y]): PropSpec => ({ id, name: n(id === "w1" ? "the first guide wire" : "the second guide wire", id === "w1" ? "第一枚导针" : "第二枚导针"), model: "soft-nail", at: [0, 0, 0], up: [0, 1, 0], size: 0.65, args: { along: [[34, y, 11], [20, y, 12], [0, y, 12.4], [-20, y, 12]] as V3[], tail: 44 } })), screwAt("c1", 9, "the first 4.0 mm hollow screw", "第一枚4.0 mm空心螺钉"), screwAt("c2", -9, "the second 4.0 mm hollow screw", "第二枚4.0 mm空心螺钉")],
      spots: { cap: [0, 0, 24] },
    }),
  };
};

/* ---------------- the left thigh: hip at the left, its front at the top ---------------- */
const TH = ground((x, y) => { const R = 92 - 0.075 * x; return R * Math.sqrt(Math.max(0.03, 1 - (Math.abs(y + 4) / R) ** 2.2)) - 88 + 2.4 * bump(x, y, x, -8 + 0.02 * x, 60, 7) * -1 + 1.0 * noise3(x / 50, y / 40, 6) + 0.2 * noise3(x / 10, y / 10, 4); }, [-220, -110], [220, 110], 1.6);
const EL = (a: number): P2 => [95 * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.88, -6 + 55 * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.88], OVAL: P2[] = Array.from({ length: 24 }, (_, i) => EL((i / 24) * 2 * Math.PI));
const thigh = (stage: "plan" | "shut") => (): FieldSpec => {
  const plan = stage === "plan", T2 = plan ? TH : ground((x, y) => TH.z(x, y) - 4 * Math.exp(-(((y + 6) / 14) ** 2)) * smooth(130, 80, Math.abs(x)), [-220, -110], [220, 110], 1.6), arc = (a: number, b: number): P2[] => Array.from({ length: 11 }, (_, i) => EL(a + ((b - a) * i) / 10));
  return {
    ...above(322, [0, -2, -8], 14), lo: [-176, -100, -84], hi: [176, 100, 60], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.05],
    volumes: [hide({ D: T2, lo: [-176, -96, -78], hi: [176, 92, 24], h: 2.3, fat: 14, deep: 52, skin: "soft-skin-calm", o: { name: n("the left thigh", "左大腿"), fibre: [1, 0.06, 0] } }), towel((x, y) => Math.max(-80, TH.z(clamp(x, -216, 216), clamp(y, -106, 106))), rounded(-140, -74, 140, 72, 34), [-218, -128, -86], [218, 126, 32], 2.8), cloth(-82, 280)],
    slits: plan ? [cutOn("e1", TH, arc(3.0, 0.14), ["the inner edge of the flap", "皮瓣内侧缘"], { depth: 17, max: 15 }), cutOn("e2", TH, arc(3.28, 6.14), ["the outer edge of the flap", "皮瓣外侧缘"], { depth: 17, max: 13 })] : [cutOn("donor", T2, [[-112, -4], [-60, -7], [0, -6], [60, -4], [112, -7]], ["the wound on the thigh", "大腿供区切口"], { depth: 14, max: 15, open: true })],
    props: plan ? [inked("plan", TH, closedLine(OVAL, 90), 0.8, ["the flap, 19 × 11 cm", "19×11 cm皮瓣设计线"]), inked("spot", TH, [[-7, -20], [3, -10], [-2, -15], [-7, -10], [3, -20]], 0.8, ["where the vessel was heard", "穿支标记"], { shown: true })] : [gauze("dress", T2, [0, -6], 264, 52, ["the dressing", "供区敷料"], 4)],
    spots: { perf: TH.at(-2, -15) },
  };
};
const SEAM: Flat = (x) => 1 + 0.05 * x, alt = (): FieldSpec => raisedFlap({
  size: 134, fat: 13, seed: 31, round: 6, hinge: 17, up: 20, skin: "soft-skin-calm", r: 1.4, bed: (x, y) => 1.6 - 0.0014 * x * x + 3.4 * Math.sqrt(Math.min(1, Math.abs(y - SEAM(x, 0)) / 14)) - 3 + 0.7 * noise3(x / 20, y / 12, 1), bedName: ["the thigh muscles", "股直肌与股外侧肌"], fibre: [1, 0.10, 0], name: ["the perforator from the descending branch", "旋股外侧动脉降支穿支"],
  way: [[-46, -1.6, -15], [-32, -0.8, -12.4], [-17, 0, -8], [-6, 2.4, -1], [1, 9.5, 8], [5, 26, 15.5]], part: { from: 0.03, to: 0.62, w: 4.6 }, twigs: [{ u: 0.22, to: [-6, -11, 0] }, { u: 0.4, to: [13, -9, -2] }],
  bedLayers: [{ kind: "soft-film", in: (x, y) => Math.abs(y - SEAM(x, 0)) - 2.6 - 1.4 * noise3(x / 6, 2, 1) }, { kind: "soft-epimysium", in: (x, y, z) => Math.max(-(z + 6), 1.7 * (fbm3(x / 16, y / 9, 3, 4) + (y > SEAM(x, 0) ? -0.10 : 0.10))) }, { kind: "soft-muscle" }],
});
/** Rectus and vastus held apart: the trunk between them, the branch to the flap going up. */
const tee = (): FieldSpec => pit({
  size: 88, hole: outline([[-39, 0], [-30, 14], [-8, 20], [16, 19], [34, 11], [40, -3], [28, -16], [2, -20.5], [-24, -17]]), floor: 21, fat: 1.2, deep: 9, seed: 19, wall: 0.28, skin: "soft-epimysium", name: ["the two muscles, held apart", "牵开的股直肌与股外侧肌"], fibre: [1, 0.08, 0], layers: [{ kind: "soft-muscle", in: (x, y, z) => z + 1.2 + (0.10 * (x * x + 1.6 * y * y)) / 88 }],
  more: {
    tubes: [
      { id: "trunk", name: n("the descending branch: the bar of the T", "旋股外侧动脉降支主干（T形横臂）"), kind: "soft-artery", flow: "artery", moves: 0.35, r: 1.8, pts: [[-46, -1, -15], [-30, -2, -17.6], [-12, -1, -18], [6, -2, -18], [24, -1, -17.6], [46, -2, -15]] },
      { id: "vein", name: n("the vein beside it", "伴行静脉"), kind: "soft-vein", flow: "vein", moves: 0.35, r: 2.0, pts: [[-46, -7, -15], [-30, -7.4, -17.8], [-12, -6.4, -18.4], [6, -7.6, -18.4], [24, -6.8, -17.8], [46, -7, -15]] },
      { id: "stem", name: n("the branch to the flap: the stem of the T", "至皮瓣的穿支（T形纵臂）"), kind: "soft-artery", critical: true, moves: 0.35, r: 1.4, pts: [[2, -1.4, -17.6], [4, 3, -16.4], [5, 9, -13], [6, 16, -7], [7, 24, 0], [8, 32, 5]] },
      { id: "stemv", name: n("its vein", "穿支静脉"), kind: "soft-vein", critical: true, moves: 0.35, r: 1.5, pts: [[7, -6.6, -17.4], [8.4, 2, -15], [9.4, 9, -12], [10.4, 16, -6.4], [11.4, 24, 0.4], [12.6, 32, 5.4]] },
    ],
    spots: { join: [3, 0, -15.6] },
  },
});

/* ---------------- strips of fascia, and the tendons they join ---------------- */
const sheetZ: Flat = (x, y) => -13 - 0.0012 * x * x - 0.003 * y * y + 0.5 * noise3(x / 18, y / 9, 2), STRIP = rounded(-46, -10, 46, 12, 2);
const lata = (): FieldSpec => {
  const f = pit({ size: 152, hole: outline([[-64, 1], [-50, 21], [-14, 28], [26, 27], [56, 17], [66, -3], [50, -22], [10, -28], [-30, -26], [-58, -15]]), floor: 16.4, fat: 9, deep: 14, seed: 23, wall: 0.25, skin: "soft-skin-calm", name: ["the thigh wound", "大腿供区切口"], fibre: [1, 0.06, 0] });
  f.volumes.push({ id: "sheet", name: n("the fascia lata", "阔筋膜"), solid: (x, y, z) => Math.max(z - sheetZ(x, y), sheetZ(x, y) - 2.2 - z, Math.hypot(x / 68, y / 29) * 29 - 29), lo: [-70, -31, -24], hi: [70, 31, -10], h: 0.8, moves: 0.35, fibre: [1, 0.05, 0], layers: [{ kind: "soft-sheath" }] });
  return { ...f, margins: [{ id: "strip", in: "sheet", region: (x, y) => STRIP(x, y), width: 2, along: closedLine([[-45, 0], [-45, 11], [0, 12], [45, 11], [45, 0], [45, -9], [0, -10], [-45, -9]], 46).slice(1).flatMap(([x, y]) => [0.3, 1.5].map((d): V3 => [x, y, sheetZ(x, y) - d])), lo: [-50, -14, -24], hi: [50, 16, -10], name: n("a strip of fascia lata", "阔筋膜条") }], spots: { bed: [0, 0, -16] } };
};
const CORD: { id: string; y: number; r: number; z: number; g: number; en: string; zh: string }[] = [{ id: "ach", y: -17, r: 6.2, z: -13, g: 19, en: "the Achilles tendon", zh: "跟腱" }, { id: "tp", y: 14, r: 3.2, z: -15.4, g: 16, en: "the tibialis posterior tendon", zh: "胫后肌腱" }, { id: "fhl", y: 1, r: 3.0, z: -16, g: 17, en: "the long flexor of the great toe", zh: "拇长屈肌腱" }];
const graftOf = (c: (typeof CORD)[number]): Sdf => (x, y, z) => Math.max(Math.hypot(y - c.y - 1.0 * Math.sin(x / 17), (z - c.z - 0.35 * c.r) * 1.6) - c.r * 0.98 - 0.25 * Math.sin(y * 3.1), Math.abs(x) - c.g - 6 - 0.8 * noise3(y, z, 1)) * 0.8;
const tendons = (sewn: boolean) => (): FieldSpec => {
  const hole = outline([[-60, 0], [-46, 21], [-12, 28], [24, 27], [52, 18], [62, -3], [46, -24], [8, -31], [-28, -29], [-54, -16]]), rod = (c: (typeof CORD)[number]): Sdf => (x, y, z) => Math.hypot(y - c.y - 1.0 * Math.sin(x / 17), (z - c.z) * 1.12) - c.r - 0.2 * noise3(x / 4, y, z);
  const f = pit({ size: 140, hole, floor: 22, fat: 6, deep: 11, seed: 27, wall: 0.22, skin: "soft-skin-calm", name: ["the wound edge", "创缘"] });
  for (const c of CORD) { const a = stump(rod(c), -c.g, -1, 2.2), b = stump(rod(c), c.g, 1, 2.2), g = graftOf(c); f.volumes.push({ id: `t-${c.id}`, name: n(c.en, c.zh), solid: (x, y, z) => Math.max(sewn ? Math.min(a(x, y, z), b(x, y, z), g(x, y, z)) : Math.min(a(x, y, z), b(x, y, z)), hole(x, y) - 3), lo: [-66, c.y - c.r - 3, c.z - c.r - 2], hi: [66, c.y + c.r + 3, c.z + c.r + 3], h: 0.75, moves: 0.3, fibre: [1, 0, 0], layers: sewn ? [{ kind: "soft-sheath", in: (x, y, z) => g(x, y, z) }, { kind: "tendon" }] : [{ kind: "tendon" }] }); }
  const seam = (c: (typeof CORD)[number], s: 1 | -1): SlitSpec => { const x0 = s * (c.g + 4), top = (y: number): number => c.z + 0.35 * c.r + Math.sqrt(Math.max(0.2, 1 - ((y - c.y - 1.0 * Math.sin(x0 / 17)) / (c.r * 0.98)) ** 2)) * c.r * 0.6; return { id: `${c.id}${s < 0 ? "D" : "P"}`, name: n(`${c.en}, ${s < 0 ? "lower" : "upper"} end of the strip`, `${c.zh}（筋膜条${s < 0 ? "远" : "近"}端）`), path: Array.from({ length: 9 }, (_, i): V3 => { const y = c.y + 1.0 * Math.sin(x0 / 17) + ((i / 8) * 2 - 1) * c.r * 0.86; return [x0, y, top(y)]; }), out: [0, 0, 1], depth: c.r * 0.8, max: 2.6, open: true, in: [`t-${c.id}`], thread: "vicryl" }; };
  return { ...f, slits: sewn ? CORD.flatMap((c) => [seam(c, 1), seam(c, -1)]) : [], props: sewn ? [] : CORD.map((c): PropSpec => ({ id: `g-${c.id}`, name: n(`a strip of fascia for ${c.en}`, `修复${c.zh}的阔筋膜条`), model: "soft-solid", at: [0, 0, 0], up: [0, 1, 0], args: { of: solidProp(`fl-${c.id}`, graftOf(c), [-28, c.y - c.r - 2.5, c.z - c.r], [28, c.y + c.r + 2.5, c.z + c.r + 2.5], 0.7, "softCartilage") } })), spots: { mid: [0, 0, -14] } };
};
const join1 = (): FieldSpec => micro({ size: 28, seed: 9, joins: [{ id: "art", kind: "artery", y: 3.4, r: [1.65, 1.75], name: ["the upper end of the T to the posterior tibial artery", "T形动脉近端—胫后动脉近侧断端"] }, { id: "ven", kind: "vein", y: -3.5, r: [1.7, 1.7], name: ["the vein of the flap to a vein beside the artery", "皮瓣静脉—胫后动脉伴行静脉"] }] });
const join2 = (): FieldSpec => micro({ size: 28, seed: 12, joins: [{ id: "low", kind: "artery", y: -1, r: [1.55, 1.7], teeAt: 3.6, tee: [0.3, 1], name: ["the lower end of the T to the posterior tibial artery", "T形动脉远端—胫后动脉远侧断端"] }] });

const calm = (k = 0.2) => (t: Theatre): void => { for (const s of t.field.blood.sources) s.open *= k; }, lose = (ml: number) => (t: Theatre): void => { t.body.lose(ml); calm()(t); };
void [capsule, openLine, vanish, undone];
const tie = (tube: string, at: number[], cutAt: number, say?: { en: string; zh: string }): Goal[] => [{ do: "clip", tube, at, kind: "tie", tool: "tie", ...(say ? { say } : {}) }, { do: "divide", tube, at: cutAt }];
op({
  num: 142, field: leg("torn"), also: { depths, fib: bones("fib"), tib: bones("tib"), knee, ray: kneeRay, thigh: thigh("plan"), alt, tee, lata, tendons: tendons(false), sewn: tendons(true), join1, join2, covered: leg("covered"), donor: thigh("shut") },
  steps: {
    debridement: [
      { do: "wash", at: "wash", ml: 3000, say: n("Wash the wound out", "大量冲洗创面") }, { do: "clear", region: "dirt", tool: "a142-curette", share: 0.5, then: calm(), say: n("Clear away the black debris", "清除黑色异物碎屑") },
      { do: "eat", region: "edge", tool: "a142-scissors", share: 0.5, then: lose(30), say: n("Trim the bruised skin edge all the way round", "修剪挫伤创缘") },
      { do: "eat", region: "dead", tool: "a142-scissors", share: 0.65, then: lose(60), say: n("Cut out every bit of muscle that is dark, does not bleed and does not twitch", "切除所有颜色晦暗、不出血、无收缩的失活肌肉") }, { do: "wash", at: "wash", ml: 3000, say: n("Wash again. What is left is red", "再次冲洗，保留组织色红") },
    ],
    "explore-vessels": [
      { do: "clear", in: "depths", region: "clot", tool: "dissector", share: 0.6, then: lose(20), say: n("Behind the shin bone wipe the clot away until the torn ends show. Keep off the nerve", "于胫骨后内侧清除血凝块，显露血管断端，保护胫神经") },
      { do: "clip", tube: "pP", at: [0.9], tool: "clip", say: n("Clip each torn end where you can see it, to close it and to mark it", "直视下夹闭并标记各断端") }, { do: "clip", tube: "pD", at: [0.9], tool: "clip" }, { do: "clip", tube: "vP", at: [0.88], tool: "clip" }, { do: "clip", tube: "vD", at: [0.88], tool: "clip" },
      { do: "hold", at: "mid", tool: "probe", s: 1.8, of: n("the gap between the two ends of the artery", "动脉两断端间缺损"), reads: { label: n("Gap", "缺损长度"), from: 0, to: 4, unit: "cm", digits: 1 } }, { do: "press", label: n("Lay a temporary shunt between the two ends of the artery: the foot has blood before the bones are fixed", "于动脉两断端间置入临时分流管：先恢复足部血流，再固定骨折"), cue: "click" }, { do: "hold", at: "cords", tool: "forceps", s: 1.4, of: n("the torn tendons: tibialis posterior, the flexor of the great toe, Achilles", "胫后肌腱、拇长屈肌腱、跟腱均断裂缺损") },
    ],
    fibula: [
      { do: "reduce", in: "fib", piece: "farM", tool: "clamp-forceps", first: (t) => apart(t, "farM", [-9, -10, 0], 0.09, [0, 0, 1]), say: n("Through the outer wound bring the lower part of the fibula and the outer ankle back into line. A piece of the shaft is missing", "经外侧伤口直视下复位腓骨下段及外踝，中下段部分骨缺损") },
      { do: "thread", prop: "nail", tool: "driver", route: "canal", to: 1, say: n("Push the 3.0 mm elastic nail up the canal from the tip of the ankle", "自外踝尖逆行髓内置入3.0 mm弹性钉") }, { do: "hold", at: "gapF", tool: "probe", s: 1.4, of: n("the nail across the gap: the line is good", "弹性钉通过缺损处，对线良好") },
    ],
    "tibia-exfix": [
      { do: "reduce", in: "tib", piece: "farM", tool: "clamp-forceps", first: (t) => apart(t, "farM", [-8, 12, 0], -0.07, [0, 0, 1]), say: n("Bring the two ends of the shin bone together and hold them", "直视下复位胫骨并钳夹维持") },
      { do: "drill", at: "s0", to: "s1", r: 1.4, vol: "near", of: n("the upper fragment, across the break", "近侧骨块，垂直骨折线钻孔") }, { do: "place", prop: "screw", tool: "driver", tol: 5, say: n("One 3.5 mm cortical screw holds it", "以1枚3.5 mm皮质骨螺钉固定") },
      { do: "drill", at: "p0", to: "q0", r: 2.2, vol: "skin", of: n("a pin below the break", "骨折远侧固定针") }, { do: "drill", at: "p1", to: "q1", r: 2.2, vol: "skin", of: n("a pin above the break", "骨折近侧固定针") }, { do: "place", prop: "frame", tool: "hand", tol: 9, say: n("The other two pins, the clamps and the bar: the leg is held from outside", "置入其余固定针，安装胫骨外固定架") },
    ],
    patella: [
      { do: "cut", in: "knee", slit: "k1", say: n("The other knee, while he sleeps: two small cuts below the kneecap", "同期处理左膝：髌骨下极两处小切口") }, { do: "cut", slit: "k2" },
      { do: "thread", in: "ray", prop: "w1", tool: "driver", route: "bone", to: 1, say: n("On the screen run a guide wire up through the kneecap, across the break", "透视下置入导针，穿过髌骨骨折线") }, { do: "thread", prop: "w2", tool: "driver", route: "bone", to: 1 },
      { do: "place", prop: "c1", tool: "driver", tol: 5, say: n("Slide a 4.0 mm hollow screw over each wire", "沿导针拧入4.0 mm空心螺钉") }, { do: "place", prop: "c2", tool: "driver", tol: 5, then: (t) => show(t, false, "w1", "w2"), say: n("And the second. The break has closed", "拧入第二枚螺钉，骨折复位固定满意") },
    ],
    "flap-harvest": [
      { do: "hold", in: "thigh", at: "perf", tool: "soft-doppler", s: 1.6, of: n("the vessel that comes up beside vastus lateralis", "股外侧肌内缘穿支") }, { do: "thread", prop: "plan", tool: "soft-marker", route: "skin", to: 1, say: n("Draw a flap of 19 × 11 cm on the left thigh, to the size of the wound", "按创面于左大腿设计19×11 cm皮瓣") },
      { do: "cut", slit: "e1", first: wipe("plan"), then: lose(30), say: n("Cut the inner edge first, through the fascia lata", "先切开内侧缘，切开阔筋膜") },
      { do: "clear", in: "alt", region: "web", tool: "soft-scissors", share: 0.6, then: calm(), say: n("Lift the flap until one artery with its vein enters it, at the inner edge of vastus lateralis", "掀起皮瓣，于股外侧肌内缘见一皮动静脉穿支进入皮瓣") }, { do: "hold", at: "exit", tool: "soft-doppler", s: 1.6, of: n("the perforator. The whole flap lives on it", "穿支：皮瓣血供来源") },
      { do: "eat", region: "part", tool: "a142-scissors", share: 0.6, then: lose(20), say: n("Follow it down between rectus femoris and vastus lateralis to the descending branch", "于股直肌与股外侧肌间隙向深部分离至旋股外侧动脉降支") },
      ...tie("twig0", [0.42, 0.86], 0.66, n("Tie the branches that go to the muscle", "结扎不需要的肌支")), ...tie("twig1", [0.42, 0.86], 0.66),
      { do: "hold", in: "tee", at: "join", tool: "soft-doppler", s: 1.4, of: n("the T: the trunk is its bar, the branch to the flap its stem. 8 cm in all", "T形血管蒂：主干为横臂，穿支为纵臂，蒂长约8 cm") }, { do: "cut", in: "thigh", slit: "e2", first: (t) => { t.field.slit("e1").want = 5; }, then: lose(30), say: n("Now cut the outer edge", "切开皮瓣外侧缘") },
    ],
    "tendon-graft": [
      { do: "sep", in: "lata", margin: "strip", tool: "scalpel", share: 0.65, then: calm(), say: n("Cut a strip of fascia lata, long enough for the three gaps", "按肌腱缺损长度切取阔筋膜条") }, { do: "take", margin: "strip", tool: "soft-holder" },
      ...CORD.flatMap((c, i): Goal[] => [{ do: "place", in: "tendons", prop: `g-${c.id}`, tool: "soft-holder", tol: 5, ...(i === 0 ? { say: n("Lay a strip across the gap in the Achilles tendon", "以筋膜条桥接跟腱缺损") } : {}) }]),
      ...CORD.flatMap((c, i): Goal[] => [{ do: "stitch", in: "sewn", slit: `${c.id}P`, n: i ? 2 : 3, ...(i === 0 ? { say: n("Sew each end with strong absorbable thread, 1/0", "1/0可吸收线缝合各端") } : {}) }, { do: "stitch", slit: `${c.id}D`, n: i ? 2 : 3 }]),
    ],
    anastomosis: [
      { do: "clip", in: "tee", tube: "trunk", at: [0.07, 0.24, 0.76, 0.93], tool: "clip", say: n("Everything is ready below. Clip the trunk above and below the branch", "受区已备妥，于分支上下方夹闭降支主干") }, { do: "clip", tube: "vein", at: [0.07, 0.24, 0.76, 0.93], tool: "clip" },
      { do: "divide", tube: "trunk", at: 0.15 }, { do: "divide", tube: "trunk", at: 0.85 }, { do: "divide", tube: "vein", at: 0.15 }, { do: "divide", tube: "vein", at: 0.85, say: n("The flap is free. Carry it to the leg", "断蒂，皮瓣移至小腿创面") },
      { do: "stitch", in: "join1", slit: "art", n: 6, say: n("Take the temporary shunt out. Under the microscope, 8/0: the upper end of the T to the upper end of the torn artery", "拆除临时分流管。显微镜下8/0线：T形动脉近端与胫后动脉近侧断端吻合") }, { do: "stitch", slit: "ven", n: 6, say: n("The vein to one of the veins beside it", "静脉与一条伴行静脉吻合") },
      { do: "stitch", in: "join2", slit: "low", n: 6, say: n("The lower end of the T to the lower end of the artery: the gap is bridged", "T形动脉远端与远侧断端吻合，桥接缺损") }, { do: "hold", at: "low-out", tool: "soft-doppler", s: 1.8, first: undone("low"), of: n("the artery below the bridge: clamps off, a pulse again", "桥接远侧动脉：松夹后恢复搏动") },
      { do: "hold", in: "covered", at: "foot", tool: "soft-finger", s: 1.8, of: n("the right foot: pink, and getting warmer", "右足：红润、皮温回升"), reads: { label: n("Skin of the foot", "足部皮温"), from: 26, to: 31, unit: "°C" } },
    ],
    closure: [
      { do: "press", label: n("Check each muscle compartment of the leg, then write down whether it needs opening and who decided", "逐一检查小腿各筋膜室，记录是否需切开减压及决定者"), cue: "click" },
      { do: "stitch", slit: "front", n: 10, say: n("Sew the flap in over the bone, front edge", "缝合皮瓣前缘，覆盖外露胫骨") }, { do: "stitch", slit: "back", n: 10, say: n("And the back edge, without pull", "无张力缝合皮瓣后缘") },
      { do: "stitch", in: "donor", slit: "donor", n: 11, say: n("Close the thigh", "缝合大腿供区") }, { do: "place", prop: "dress", tool: "hand", tol: 10, say: n("Dress the thigh", "包扎供区") },
      { do: "place", in: "covered", prop: "d1", tool: "hand", tol: 8, say: n("Dress the leg loosely", "小腿松软包扎") }, { do: "place", prop: "d2", tool: "hand", tol: 8, say: n("And leave a window: the flap is looked at every hour", "留置观察窗，每小时观察皮瓣血运") },
    ],
  },
  hazards: { "keep-doubtful-muscle": { notes: ["forced"] }, "blind-clamp": { hurts: ["nerve"] } },
  synthetic: [
    "the exact outline of the wound and which muscle is dead", "where the torn ends and the nerve lie", "the line of the breaks, and four pins in the fixator", "two hollow screws in the kneecap, put in from below: the number is not recorded", "side branches of the flap's vessel", "eighteen stitches in the three joins", "that one vein was joined", "the thigh closed directly: the record does not say", "skin temperatures of the foot", "about 190 mL of blood lost at the operation", "the bones and the fixator are shown in their own views; the leg at the end is shown without the frame",
    "six litres of saline for washing the wound", "a temporary shunt in the artery before the bones are fixed, and taken out before the joins: the record has none", "the check of the muscle compartments at the end",
  ],
});
