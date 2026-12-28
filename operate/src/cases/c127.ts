/** 127 · A cancer of the right side of the epiglottis: a tube through the windpipe first, both sides of the neck cleared, then the larynx taken off level above the cords and what is left sewn up to the root of the tongue. */
import type { FieldSpec, MarginSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, box, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { smooth, type V3 } from "../core/vec.ts";
import { across, faceOf, flapUp, hyoidBone, isRing, layBack, look, neckTop, NK, openNeck, ownProp, P, sewnSkin, sheath, thyroidCart, trachAt, trachTube, windpipe, type Top } from "../fields/neck.ts";
import { bar, join } from "../view/shape.ts";
import { n, op } from "./book.ts";

const AP = { low: -26, up: 64, half: 66, hinge: 64 }, INC = -45, HOLE = -39.5, LEVEL = 20;
const pipe = windpipe(-88, -7.5, 10.2, -7.5), pre = faceOf(pipe, 0, -60);
const lobes = rough(blend(5, ellipsoid([16.5, -8, -25], [7.6, 21, 10]), ellipsoid([-16.5, -8, -25], [7.6, 21, 10]), capsule([-9, -15, -16.4], [9, -15, -16.4], 4.4)), 0.8, 6, 3);
const peri = (d: number): Sdf => (x, y, z) => Math.max(thyroidCart(x, y, z) - d, 0.04 - thyroidCart(x, y, z), 11 - y, Math.abs(x) - 17.5, -31 - z, -13.6 - 1.05 * Math.max(0, Math.abs(x) - 3) - 3 - z);

function neck(): FieldSpec {
  const F = openNeck({ apron: AP, nodes: [
    { id: "NR2", k: -1, y: [31, 63], name: ["right level II", "右侧Ⅱ区淋巴脂肪组织"], big: [[-37, 45, -25]] }, { id: "NR3", k: -1, y: [-6, 31], name: ["right level III", "右侧Ⅲ区淋巴脂肪组织"], big: [[-36, 13, -26]] },
    { id: "NL2", k: 1, y: [31, 63], name: ["left level II", "左侧Ⅱ区淋巴脂肪组织"] }, { id: "NL3", k: 1, y: [-6, 31], name: ["left level III", "左侧Ⅲ区淋巴脂肪组织"] },
  ] }), sew = sewnSkin(AP), lar = F.volumes.find((v) => v.id === "larynx")!, at = (x: number, y: number, up = 0): V3 => [x, y, neckTop(x, y) + up], front = faceOf(lar.solid, 0, -60);
  const keepLow: Sdf = (x, y, z) => (z < -34 ? y - 60 : y - LEVEL + 0.4 * Math.sin(x * 0.3)), larLow = cut(both(lar.solid, keepLow), both(ellipsoid([0, 24, -29], [11, 12, 9]), (_x, y) => LEVEL - 7 - y));
  const baseT = rough(both(blend(5, ellipsoid([0, 44, -27], [19, 9, 13]), ellipsoid([0, 37, -31], [16, 7, 10])), (_x, y) => 31.6 + 1.2 - y), 0.6, 5, 2);
  const shut = rough(both(blend(5, ellipsoid([0, 42, -27], [19, 12, 12]), ellipsoid([0, 26, -25.5], [16.5, 11, 11.4])), (x, y) => Math.max(11 - y, Math.abs(x) - 18)), 0.5, 5, 6), shutF = faceOf(shut, 0, -60);
  const roofPath = [-15, -10, -5, 0, 5, 10, 15].map((x): V3 => [x, 30.5 - 0.012 * x * x, shutF(x, 30.5 - 0.012 * x * x)]);
  const strapTop: MarginSpec = { id: "strapTop", in: "straps", region: (x, y) => 2 - y + 0 * x, lo: [-46, 1, -34], hi: [46, 50, -5], width: 1.6, name: n("the strap muscles, off the hyoid", "自舌骨离断的带状肌"), along: [-16, -13, -10, -7, -4, 4, 7, 10, 13, 16].flatMap((x): V3[] => [[x, NK.hyoid - 2, faceOf(F.volumes.find((v) => v.id === "straps")!.solid, 0, -40)(x, NK.hyoid - 2.6) - 1], [x, NK.hyoid - 2, faceOf(F.volumes.find((v) => v.id === "straps")!.solid, 0, -40)(x, NK.hyoid - 2.6) - 3]]).filter((p) => p[2] > -34) };
  const pts: V3[] = []; for (const x of [-15, -12, -9, -6, -3, 0, 3, 6, 9, 12, 15]) for (const y of [15, 19, 23, 27, 31]) { const z = faceOf(thyroidCart, 0, -50)(x, y); if (z > -30) pts.push([x, y, z + 0.35]); }
  return {
    ...F,
    volumes: [
      ...F.volumes, sew.v,
      { id: "trach", name: n("the windpipe", "气管"), solid: cut(pipe, (x, y, z) => { const c = trachAt(y); return Math.hypot(x, z - c[2]) - 7.6; }), lo: [-13, -86, -48], hi: [13, -6, -12], h: 0.95, moves: 0.2, critical: true, layers: [{ kind: "nk-gristle", in: (x, y, z) => isRing(x, y, z, -7.5) }, { kind: "nk-between" }] },
      { id: "pre", name: n("the fascia in front of the windpipe", "气管前筋膜"), solid: cut(rough((x, y, z) => Math.max(pipe(x, y, z) - 1.8, Math.abs(y - HOLE) - 12, Math.abs(x) - 9.4, trachAt(y)[2] + 2 - z), 0.4, 3, 2), grow(pipe, 0.05)), lo: [-11, -48, -30], hi: [11, -21, -10], h: 0.75, loose: true, moves: 0.2, layers: [{ kind: "nk-film" }] },
      { id: "gland", name: n("the thyroid", "甲状腺"), solid: cut(lobes, union(grow(pipe, 0.2), grow(lar.solid, 0.2))), lo: [-26, -31, -37], hi: [26, 15, -10], h: 1.1, moves: 0.2, still: true, layers: [{ kind: "nk-thyroid" }] },
      { id: "peri", name: n("the perichondrium of the thyroid cartilage", "甲状软骨外膜"), solid: rough(peri(1.6), 0.12, 3, 2), lo: [-19, 10, -33], hi: [19, 40, -9], h: 0.62, moves: 0.2, fibre: [1, 0.2, 0], layers: [{ kind: "nk-fascia" }] },
      { id: "larLow", name: n("what is left of the larynx", "保留的喉部"), hidden: true, solid: larLow, lo: [-24, -8, -46], hi: [24, 56, -9], h: 0.98, moves: 0.2, layers: lar.layers },
      { id: "root", name: n("the root of the tongue", "舌根"), hidden: true, solid: cut(baseT, grow(hyoidBone, 0.1)), lo: [-22, 30, -44], hi: [22, 56, -12], h: 1, moves: 0.2, layers: [{ kind: "nk-pharynx", in: (_x, y) => y - 34.6 }, { kind: "nk-strap" }] },
      { id: "shut", name: n("the perichondrium, drawn up to the tongue", "上提缝合至舌根的软骨膜"), hidden: true, solid: cut(shut, union(grow(hyoidBone, 0.1), both(lar.solid, (_x, y) => y - 13))), lo: [-22, 9, -44], hi: [22, 56, -10], h: 0.98, moves: 0.2, fibre: [1, 0.2, 0], layers: [{ kind: "nk-strap", in: (_x, y) => 33 - y }, { kind: "nk-fascia" }] },
    ],
    slits: [
      ...F.slits, sew.s,
      { id: "low", name: n("a short cut low in the neck", "颈前低位横切口"), path: [-19, -10, 0, 10, 19].map((x) => at(x, INC + 0.004 * x * x)), out: [0, 0, 1], depth: 10, max: 25, in: ["skin", "sewn"], thread: "silk" },
      { id: "mid", name: n("between the strap muscles", "颈白线"), path: [-66, -55, -44, -33, -22].map((y): V3 => [0, y, -8.6]), out: [0, 0, 1], depth: 7, max: 20, in: ["straps"], thread: "vicryl" },
      { id: "window", name: n("the front of the windpipe", "气管前壁"), path: [-6, -3, 0, 3, 6].map((x): V3 => [x, HOLE, pre(x, HOLE)]), out: [0, 0, 1], depth: 4, max: 8.5, in: ["trach"] },
      { id: "periCut", name: n("the perichondrium, along the upper edge of the cartilage", "甲状软骨上缘软骨膜切口"), path: [-15, -10, -5, 0, 5, 10, 15].map((x): V3 => { const y = Math.abs(x) < 3 ? NK.notch - 1.4 : NK.notch + 3.4 + 0.12 * Math.abs(x); return [x, y, front(x, y - 1)]; }), out: [0, 0, 1], depth: 3, max: 2, in: ["peri"], thread: "vicryl" },
      { id: "entry", name: n("the wall of the throat on the left, above the cartilage", "左侧会厌谷入咽切口"), path: [[3, 38.6], [8, 39.4], [13, 40.4], [17, 41]].map(([x, y]): V3 => [x, y, front(x, y)]), out: [0.35, 0.2, 0.9], depth: 7, max: 9, in: ["larynx"], spring: 0.6, thread: "vicryl" },
      { id: "roof", name: n("the cartilage to the root of the tongue", "甲状软骨与舌根缝合缘"), path: roofPath, out: [0, 0, 1], depth: 6, max: 10, in: ["shut"], open: true, thread: "vicryl" },
    ],
    regions: { pre: { in: "pre", region: (x, y) => Math.max(Math.abs(y - HOLE + 2) - 7, Math.abs(x) - 8.4), lo: [-11, -48, -30], hi: [11, -21, -10], name: n("the front of the windpipe", "气管前壁") } },
    margins: [
      ...F.margins, strapTop,
      { id: "periF", in: "peri", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], width: 0.8, name: n("the perichondrium flap", "软骨膜瓣"), along: pts },
      { id: "level", in: "larynx", region: (x, y, z) => Math.max(Math.abs(y - LEVEL) - 0.6, thyroidCart(x, y, z) - 0.5), lo: [-22, LEVEL - 2, -36], hi: [22, LEVEL + 2, -9], width: 1.2, name: n("the thyroid cartilage, level above the cords", "声带上方水平截断甲状软骨"), plane: { at: [0, LEVEL, -22], n: [0, 1, 0] }, along: across(thyroidCart, [0, LEVEL, -22], [1, 0, 0], [0, 0, 1], [-19, 19], [-10, 10], 1.3) },
    ],
    props: [
      { ...ownProp("oral", ["the tube through the mouth", "经口气管导管"], () => [P(bar([[0, -20, -27], [0, -34, -28], [0, -80, -31]], 4.6, { seg: 20 }), "clear")]), shown: true }, trachTube("tube", at(0, INC, 0), [0, HOLE, pre(0, HOLE)]),
      ...([-1, 1] as const).map((k): PropSpec => ({ id: `drain${k}`, name: n(`the drain on the ${k < 0 ? "right" : "left"}`, `${k < 0 ? "右" : "左"}侧颈部引流管`), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 2, args: { along: [[k * 74, -70, -26], [k * 62, -52, -20], [k * 46, -30, -24], [k * 34, -4, -28], [k * 28, 22, -28], [k * 26, 46, -26]] as V3[], mat: "clear" } })),
    ],
    spots: { ...F.spots, trach: [0, HOLE, pre(0, HOLE)], tubeAt: at(0, INC, 14), cuffLine: at(-27, INC - 28, 6), tie1: at(-20, INC + 1, 3), tie2: at(20, INC + 1, 3), lowBed: [0, -40, -14] },
  };
}

/* ================ inside the throat, looked at from in front and above: the root of the tongue at the top, his right at the left of the picture ================ */
const ZIN = -11, inlet = (x: number, y: number): number => Math.hypot(x / (6.2 - 0.09 * (y + 6)), (y + 6) / 13.5) - 1;
const deepZ: Top = (x, y) => { const pir = (k: number): number => 13 * Math.exp(-(((x - k * (15.5 - 0.10 * (y + 6))) / 4.6) ** 2) - ((y + 7) / 13) ** 4), hole = 34 * smooth(0.10, -0.5, inlet(x, y)), tong = 10 * smooth(12, 30, y - 0.012 * x * x), rim = 5.4 * Math.exp(-((inlet(x, y) / 0.34) ** 2)) * smooth(16, 4, y), ary = 3 * (Math.exp(-(((x - 4.6) / 2.8) ** 2) - ((y + 19) / 3) ** 2) + Math.exp(-(((x + 4.6) / 2.8) ** 2) - ((y + 19) / 3) ** 2)), sulc = 3.4 * Math.exp(-(((Math.abs(x) - 7) / 5) ** 2) - ((y - 12.5) / 3.4) ** 2), back = 3.4 * smooth(-23, -32, y); return ZIN + tong + rim + ary - pir(1) - pir(-1) - hole - sulc + back + 0.9 * fbm3(x / 7, y / 7, 1, 2) + smooth(12, 20, y) * 0.9 * Math.abs(noise3(x / 1.9, y / 1.9, 4)); };
/** The epiglottis, drawn forward: its stalk below, its free edge against the root of the tongue, the side that faces the voice box towards us. */
const EPI = (x: number, y: number, z: number): number => { const t = (y - 2.5) / 23.5, w = 1.6 + 9.6 * Math.sin(Math.min(1, Math.max(0, t) * 0.98) ** 0.85 * 2.35) + 0.4 * Math.sin(y * 0.9), zc = -4.6 + 12.4 * smooth(-0.1, 0.9, t) + 3.4 * smooth(0.6, 1.05, t) + 0.036 * x * x - 1.6 * Math.exp(-((x / 2.6) ** 2)) * smooth(0.5, 0, t); return Math.max(Math.abs(z - zc) - 1.35, Math.abs(x) - w, y - 26 + 0.045 * x * x, 1.5 - y) * 0.8; };
const TUM = blend(3, ellipsoid([-5, 17, 9], [6.6, 6, 5.4]), ellipsoid([-3.6, 9.4, 5.6], [6.6, 6.4, 5.6]), ellipsoid([-10, 11, 4], [5.4, 7, 5.4]), ellipsoid([-6.4, 1.6, 0.6], [6.4, 7, 6.4]), ellipsoid([-11.6, 0.6, -3.4], [5.8, 8, 6]), ellipsoid([-9.6, -9, -6], [6, 7, 5.8]), ellipsoid([-12, -14.6, -8.4], [4.6, 6.8, 5.4])), pit = (x: number, y: number, z: number): number => 3.4 * Math.exp(-(((x + 7.4) / 3.6) ** 2) - ((y - 6.4 - 0.4 * x) / 6.4) ** 2 - ((z - 7) / 4.4) ** 2), tumR = rough((x, y, z) => TUM(x, y, z) + 0.7 - 2.5 * Math.abs(fbm3(x / 2.7, y / 2.7, z / 2.7, 3)) + pit(x, y, z), 0.6, 1.5, 5);
addTissue("nk-epi", "mucosa", { a: [0.56, 0.310, 0.230], b: [0.67, 0.440, 0.340], c: [0.50, 0.05, 0.05], under: [0.9, 0.62, 0.42], thin: 0.7, size: 3, vessels: 1, sheet: 6, relief: [0.02, 0.03, 0.02], rough: 0.2, wet: 1, ooze: 2 });
addTissue("nk-fungate", "carcinoma", { a: [0.40, 0.115, 0.085], b: [0.57, 0.310, 0.230], c: [0.30, 0.012, 0.016], size: 1.5, vessels: 0.9, sheet: 6, relief: [0.20, 0.20, 0.10], rough: 0.3, wet: 1, ooze: 3 });
function inside(): FieldSpec {
  const top = deepZ, wall = rough((x, y, z) => Math.max(z - top(x, y), -52 - z) * 0.62, 0.2, 3, 2);
  const taken: Sdf = (x, y, z) => { const m = Math.min(inlet(x, y) * 7 - 3.4, Math.hypot((x + 9.8) / 8.4, (y + 6) / 18) * 8.4 - 8.4, Math.hypot(x / 11.6, (y - 13.5) / 13.4) * 11.6 - 11.6); return Math.max(m, -19.5 - z); };
  const supra0 = union(both(wall, taken), rough(EPI, 0.2, 3, 3), tumR), supra = cut(supra0, (x, y, z) => Math.max(Math.hypot(x / 2.6, (y + 6) / 10) - 1, z + 40 > 0 ? -1 : 1) * 2.6);
  const edge: V3[] = []; const F = faceOf(supra, 14, -40); for (let i = 0; i < 44; i++) { const a = (i / 44) * 2 * Math.PI, dx = Math.cos(a), dy = Math.sin(a); let r0 = 30; for (; r0 > 2; r0 -= 0.25) { const x = -2.6 + dx * r0, y = -2 + dy * r0; if (taken(x, y, -8) < 0) break; } const x = -2.6 + dx * (r0 - 0.4), y = -2 + dy * (r0 - 0.4); edge.push([x, y, F(x, y) - 0.6]); }
  const cord = (k: 1 | -1, r: number, zz: number, off: number): Sdf => tube([[k * (0.5 + off), 5, zz], [k * (2.2 + off), -4, zz], [k * (3.4 + off), -16, zz + 0.4]], r), cords = union(cord(1, 1.7, -23, 1.6), cord(-1, 1.7, -23, 1.6));
  const cavity = rough(cut(wall, taken), 0.3, 2.6, 4), o = 38;
  return {
    ...look(62, 60, [-1, 0.5, -8], 0.05),
    volumes: [
      { id: "wall", name: n("the throat", "咽喉腔壁"), solid: cut(cavity, grow(cords, 0.1)), lo: [-o - 4, -38, -40], hi: [o + 4, 38, 10], h: 0.55, moves: 0.3, layers: [{ kind: "nk-strap", in: (x, y, z) => Math.max(taken(x, y, z) - 0.9, z - top(x, y) + 0.8) }, { kind: "nk-pharynx" }] },
      { id: "cords", name: n("the vocal cords", "声带"), solid: cords, lo: [-8, -20, -26], hi: [8, 8, -19], h: 0.4, moves: 0.2, critical: true, fibre: [0, 1, 0], layers: [{ kind: "nk-cordband" }] },
      { id: "supra", name: n("the epiglottis and the tumour", "会厌及肿瘤"), solid: supra, lo: [-19, -28, -21], hi: [14, 28, 18], h: 0.46, moves: 0.3, layers: [{ kind: "nk-fungate", in: (x, y, z) => tumR(x, y, z) - 0.35 }, { kind: "nk-epi", in: (x, y, z) => EPI(x, y, z) - 0.5 }, { kind: "nk-pharynx", to: 1.1 }, { kind: "nk-strap" }] },
    ],
    margins: [{ id: "supra", in: "supra", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], width: 0.8, name: n("everything above the cords, with the tumour", "声门上区组织连同肿瘤（整块）"), along: edge }],
    props: [
      { id: "ng", name: n("the feeding tube", "鼻饲管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 1.6, args: { along: [[18, 38, 6], [16.5, 22, 2], [15, 8, -6], [12.6, -6, -17], [8.6, -20, -12], [3, -30, -7], [0, -38, -10]] as V3[], mat: "clear" } },
      ownProp("ruler", ["the size of it", "测量标尺"], () => [P(join(bar([[-20.5, 22, 7], [-20.5, -23, -3]], 0.28), ...Array.from({ length: 10 }, (_, i) => bar([[-20.5, 22 - i * 5, 7 - i * 1.11], [-18.9 + (i % 9 ? 0 : 1), 22 - i * 5, 7 - i * 1.11]], 0.2))), "nkInk")]),
    ],
    spots: { top: [-5, 22, 12], end: [-10.6, -22.4, -8], wide1: [-15, 1, -4], wide2: [2, 13, 5], preEp: [6, 21, 9], cordL: [3.4, -5, -21], cordR: [-3.4, -5, -21], bed: [-6, -4, -20], bleed: [-10, 4, -12] },
    lo: [-32, -32, -40], hi: [32, 30, 14], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.1],
  };
}
void box; void join;

const go = (t: Theatre, off: string[], on: string[]): void => { for (const i of off) t.field.show(i, false); for (const i of on) t.field.show(i); };
const side = (k: 1 | -1): Goal[] => { const r = k < 0, S = r ? "R" : "L", N = (l: number): string => `N${S}${l}`; return [
  { do: "look", spots: [`acc${S}`], s: 0.8, ...(r ? { in: "main" } : {}), say: r ? n("Find the accessory nerve first, high up, where it goes under the sternomastoid", "先于胸锁乳突肌上段深面找到右侧副神经") : n("The same on the left: the accessory nerve first", "左侧同法：先显露左侧副神经") },
  { do: "sep", margin: N(2), tool: "scissors", share: 0.6, say: r ? n("Level II, with large nodes: lift fat and nodes off the internal jugular vein, in one piece", "清扫右侧Ⅱ区：自颈内静脉表面整块分离淋巴脂肪组织，可见肿大淋巴结") : n("Level II on the left", "清扫左侧Ⅱ区") }, { do: "take", margin: N(2), say: n(`Label it ${r ? "right" : "left"} II`, `标记为“${r ? "右" : "左"}Ⅱ区”`) },
  { do: "sep", margin: N(3), tool: "scissors", share: 0.6, say: r ? n("Level III, large nodes here too, down to the level of the cricoid", "清扫右侧Ⅲ区，同样可见肿大淋巴结，下至环状软骨下缘水平") : n("Level III, down to the level of the cricoid", "清扫左侧Ⅲ区，下至环状软骨下缘水平") }, { do: "take", margin: N(3), say: n(`Label it ${r ? "right" : "left"} III`, `标记为“${r ? "右" : "左"}Ⅲ区”`) },
  { do: "look", spots: [`vein${S}`, `carotid${S}`, `vag${S}`], s: 0.7, say: n("The vein, the carotid and the vagus are bare and whole", "颈内静脉、颈总动脉及迷走神经显露完整") }, { do: "dry", then: (t) => t.body.lose(25) },
]; };
void sheath;
op({
  num: 127, field: neck, also: { inside },
  steps: {
    tracheostomy: [
      { do: "cut", slit: "low", say: n("A short cut across, low in the front of the neck", "颈前低位作横切口") }, { do: "dry" }, { do: "open", slit: "low" }, { do: "cut", slit: "mid", tool: "scissors", say: n("Part the strap muscles in the middle", "沿颈白线分开带状肌") }, { do: "open", slit: "mid" },
      { do: "clear", region: "pre", tool: "dissector", share: 0.45, say: n("Bare the front of the windpipe", "显露气管前壁") },
      { do: "dial", label: n("Oxygen, said aloud by the anaesthetist", "吸入氧浓度（麻醉医师口头报告）"), unit: "%", min: 21, max: 100, step: 1, start: 80, ok: [21, 30], say: n("Oxygen down to the lowest safe level, diathermy off the table", "将氧浓度降至最低安全水平，收起电刀") },
      { do: "cut", slit: "window", tool: "scalpel", say: n("Open the windpipe with a cold knife", "用冷刀切开气管前壁") }, { do: "open", slit: "window" }, { do: "press", label: n("The oral tube is drawn back above the opening", "经口导管退至切口上方"), cue: "click", then: (t) => t.field.show("oral", false) },
      { do: "place", prop: "tube", tool: "hand", tol: 6, say: n("Pass the cuffed tube", "置入带气囊气管切开套管") }, { do: "hold", at: "cuffLine", tool: "hand", s: 1, of: n("the cuff: blow it up at once", "气囊立即充气") },
      { do: "press", label: n("CO₂ curve on the screen; filter on the circuit", "二氧化碳波形确认，接入带过滤器回路"), cue: "click", then: (t) => { for (const s of ["mid", "window"]) t.field.slit(s).want = 0; t.field.slit("low").want = 0.3; } },
    ],
    flaps: [
      { do: "cut", slit: "apron", say: n("The apron cut: down along both sternomastoids and across", "沿双侧胸锁乳突肌缘作U形围裙式切口") }, { do: "dry" }, { do: "sep", margin: "flap", tool: "scissors", share: 0.62, say: n("Raise the flap deep to platysma, up past the hyoid", "于颈阔肌深面翻起皮瓣至舌骨上方") }, flapUp(AP.hinge, neckTop, n("Turn it up over the chin", "将皮瓣向上翻转固定")),
    ],
    "right-neck": side(-1), "left-neck": side(1),
    "larynx-exposure": [
      { do: "sep", margin: "strapTop", tool: "scissors", share: 0.6, say: n("Take the strap muscles off the hyoid", "自舌骨下缘离断舌骨下肌群") }, { do: "flap", margin: "strapTop", turn: 2.3, first: (t) => { t.pieceOf("strapTop").hinge = { at: [0, 4, -11], along: [1, 0, 0], up: [0, 0, 1], length: 7 }; }, say: n("and fold them down", "将肌瓣向下翻开") },
      { do: "look", spots: ["slnR", "slnL"], s: 0.8, say: n("The nerve and vessels into the larynx, on each side", "辨认双侧喉上神经血管束") },
      { do: "cut", slit: "periCut", say: n("Cut the outer perichondrium along the upper edge of the thyroid cartilage", "沿甲状软骨上缘切开外软骨膜") }, { do: "sep", margin: "periF", tool: "elevator", share: 0.6, say: n("Peel it down as a flap. It closes the throat later", "向下剥离软骨膜瓣，备关闭咽腔用") }, { do: "flap", margin: "periF", turn: 2.4, first: (t) => { t.pieceOf("periF").hinge = { at: [0, 13, -14.4], along: [1, 0, 0], up: [0, 0, 1], length: 3 }; } },
    ],
    pharyngotomy: [
      { do: "cut", slit: "entry", tool: "scalpel", say: n("Go into the throat on the left, away from the tumour", "自肿瘤对侧（左侧）切开进入咽腔") }, { do: "open", slit: "entry" },
      { do: "look", in: "inside", spots: ["top", "end"], tool: "nk-calliper", s: 0.9, say: n("Draw the epiglottis forward and look: the tumour runs 4.5 cm down its right side", "牵出会厌直视：肿瘤位于会厌右侧，长径4.5 cm"), then: (t) => t.field.show("ruler") }, { do: "look", spots: ["wide1", "wide2"], tool: "nk-calliper", s: 0.9, say: n("2.0 cm across, 1.6 cm thick, on to the fold and the inner wall of the pouch beside it", "宽2.0 cm、厚1.6 cm，累及右侧杓会厌襞及梨状窝内侧壁") },
      { do: "look", spots: ["preEp"], s: 0.8, say: n("The space in front of the epiglottis is free", "会厌前间隙未受侵"), then: (t) => t.field.show("ruler", false) },
    ],
    resection: [
      { do: "saw", in: "main", margin: "level", tool: "nk-fine-saw", share: 0.7, then: (t) => t.toss("level"), say: n("Cut the thyroid cartilage level, above the cords", "于声带上方水平锯开甲状软骨") },
      { do: "sep", in: "inside", margin: "supra", tool: "scissors", share: 0.72, say: n("Cut round it under your eyes, clear of the tumour, just above the cords", "直视下于安全切缘处环形剪开，下界位于声带上方") }, { do: "take", margin: "supra", say: n("Out in one piece", "整块切除声门上组织及肿瘤") },
      { do: "look", spots: ["cordR", "cordL"], s: 0.9, say: n("Both cords are there, white and whole", "双侧声带完整保留") }, { do: "dry" },
    ],
    reconstruction: [
      { do: "thread", prop: "ng", route: "ng", to: 1, tool: "catheter", say: n("Pass the feeding tube while you can see the way", "直视下置入鼻饲管") },
      { do: "stitch", in: "main", slit: "roof", n: 7, first: (t) => { go(t, ["larynx"], ["larLow", "shut"]); t.toss("periF"); t.field.slit("entry").stitches.length = 0; }, say: n("Sew the perichondrium and the edge of the cartilage up to the root of the tongue: the throat is shut", "将甲状软骨膜及软骨上缘与舌根缝合，关闭咽腔"), then: (t) => { t.pieceOf("strapTop").turnGoal = 0.12; } },
    ],
    closure: [
      { do: "wash", at: "bed", ml: 1000 }, { do: "dry" }, ...([-1, 1] as const).map((k): Goal => ({ do: "thread", prop: `drain${k}`, route: `drain${k}`, to: 1, tool: "catheter", say: k < 0 ? n("A suction drain on the right", "右侧颈部置负压引流管") : n("and on the left", "左侧颈部置负压引流管") })),
      { do: "stitch", slit: "apron2", n: 15, first: layBack, say: n("Lay the flap back and close in layers", "皮瓣复位，分层缝合") }, { do: "look", spots: ["tie1", "tie2"], tool: "needle", s: 1, of: n("the tube: a stitch on each side", "气管套管：两侧各缝一针固定"), say: n("Stitch the tube to the skin", "缝线固定气管套管") },
    ],
  },
  hazards: { "diathermy-trachea": { hurts: ["trach"] } },
  synthetic: [
    "The tracheostomy first, its place and its short cut across: the record says only that one was made.",
    "The oxygen setting, 21 to 30%, and the order of cuff, CO2 curve and filter.",
    "The apron cut and the flap under platysma; the record gives no incision.",
    "How the fat and nodes lie, and the size and place of the two enlarged right nodes drawn. The record gives nodes at right II and III and says nothing of the left side.",
    "The strap muscles folded down, the nerve bundles into the larynx, and the perichondrium kept as a flap.",
    "Entry into the throat on the left. The record does not give the route.",
    "The shape of the tumour. Its size, 4.5 by 2.0 by 1.6 cm, its side and what it reaches are recorded.",
    "The level cut through the thyroid cartilage and the line round the tumour: the usual extent of this operation, not a recorded line. How the margins were handled is not recorded.",
    "The feeding tube at this point, and the seven stitches from cartilage to tongue. The record says only that the larynx was rebuilt.",
    "The two drains, the stitches on the tube, the water for washing and the blood loss.",
  ],
});
