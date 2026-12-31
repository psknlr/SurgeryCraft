/** 138 · A thyroid cancer that has grown into the windpipe: the left neck cleared, the right lobe off its nerve, the first rings of the windpipe out with the tumour and the left nerve, the larynx let down two centimetres, and the two ends sewn together. */
import type { FieldSpec, MarginSpec, PropSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3 } from "../core/noise.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { addTool } from "../core/tools.ts";
import { smooth, type V3 } from "../core/vec.ts";
import { down, faceOf, flapUp, hyoidBone, isRing, layBack, look, neckTop, NK, openNeck, ownProp, P, RING, sewnSkin, sheath, trachAt, TR, windpipe, type Top } from "../fields/neck.ts";
import { bar, join, put, rod } from "../view/shape.ts";
import { n, op } from "./book.ts";

addTool("nk-cutter", "scissors", "Bone cutters", "骨剪", { r: 3, takes: ["bone", "tough"], model: "scissors" });
const AP = { low: -61, up: 60, half: 66, hinge: 64 }, C0 = -7.6, C1 = -53, DROP = -20, RISE = C0 + DROP - C1;
const skinT: Top = (x, y) => neckTop(x, y) + 6.5 * Math.exp(-(((x - 11) / 17) ** 2) - ((y + 18) / 17) ** 2);
const pipeS = windpipe(C1, C0, TR, C0), pipeD = windpipe(-90, C1 - 0.7, TR, C0), bore: Sdf = (x, y, z) => Math.hypot(x, z - trachAt(y)[2]) - 7.7;
const tumour = rough(blend(6, ellipsoid([13, -18, -23], [12.5, 15, 13]), ellipsoid([4, -21, -17.6], [11, 11, 8.6]), ellipsoid([19, -10, -27], [8, 13, 9])), 1.6, 7, 3), leftLobe = rough(blend(4, ellipsoid([17.4, -5, -25.5], [8, 21, 10.5]), tumour), 0.5, 6, 2);
const rightLobe = rough(blend(4, ellipsoid([-16.6, -8, -25], [8, 22, 10.6]), capsule([-10, -15, -17], [-3.4, -15, -15.6], 4)), 0.7, 6, 6), gullet = rough(tube([[4, -92, -48], [4, -40, -46.6], [3, 0, -44.6]], 8.4), 0.5, 7, 3);
const rlnR = sheath(-1).rln, horn = (k: 1 | -1): Sdf => (x, y) => Math.max(38 - y, 11 - k * x), PARA: V3 = [-17.4, -30, -33];

function neck(): FieldSpec {
  const F = openNeck({ apron: AP, skinT, keepOut: union(leftLobe, rightLobe, pipeS), nodes: [
    { id: "NL2", k: 1, y: [31, 63], name: ["left level II", "左侧Ⅱ区淋巴脂肪组织"], big: [[37, 44, -26]] }, { id: "NL3", k: 1, y: [-6, 31], name: ["left level III", "左侧Ⅲ区淋巴脂肪组织"], big: [[38, 16, -27], [33, 4, -27]] }, { id: "NL4", k: 1, y: [-46, -6], name: ["left level IV", "左侧Ⅳ区淋巴脂肪组织"], big: [[34, -22, -27]] },
  ] }), sew = sewnSkin(AP, neckTop), vol = (id: string): VolSpec => F.volumes.find((v) => v.id === id)!, lar = vol("larynx").solid, art = tube(sheath(-1).art, 4.6), strapS = faceOf(vol("straps").solid, 0, -40), aboveF = faceOf(vol("above").solid, 6, -40);
  const ringL: VolSpec["layers"] = [{ kind: "nk-gristle", in: (x, y, z) => isRing(x, y, z, C0) }, { kind: "nk-between" }];
  const sleeve = cut(union(cut(pipeS, bore), cut(leftLobe, both(pipeS, () => -1))), union(both(bore, (x, y, z) => Math.hypot(x - 6.6, (y + 18) / 1.5, z + 26) > 6.4 ? -1 : 1), grow(lar, 0.15)));
  const groove = cut(rough((x, y, z) => { let m = 99; for (let i = 0; i < rlnR.length - 1; i++) m = Math.min(m, capsule(rlnR[i], rlnR[i + 1], 3.4)(x, y, z)); return Math.max(m, y - 6, -27 - y); }, 0.7, 4, 4), union(tube(rlnR, 1), grow(rightLobe, 0.1), pipeS, gullet, grow(lar, 0.1)));
  const six = cut(rough((x, y, z) => Math.max(-27 - x, x + 8.6 - 7 * smooth(-40, -52, y), -64 - y + 0.1 * x, y + 26.5 + 0.1 * x, z + 24 + 0.35 * Math.abs(x + 17) - 2.5 * fbm3(x / 8, y / 8, 2, 2), -45 - z), 0.9, 5, 8), union(grow(art, 0.5), grow(pipeS, 0.3), grow(pipeD, 0.3), grow(gullet, 0.2), tube(rlnR, 1.3), grow(rightLobe, 0.2), ellipsoid(PARA, [3.6, 4.8, 3])));
  const preD = cut(rough((x, y, z) => Math.max(pipeD(x, y, z) - 2, y + 53.6, -76 - y, trachAt(y)[2] - 2 - z), 0.5, 4, 5), grow(pipeD, 0.05));
  const ring = (y: number, a0: number, a1: number, m = 9, r = TR + 0.3): V3[] => Array.from({ length: m }, (_, i): V3 => { const t = ((a0 + ((a1 - a0) * i) / (m - 1)) * Math.PI) / 180, c = trachAt(y); return [Math.sin(t) * r, y, c[2] + Math.cos(t) * r]; });
  const lift = (id: string, name: [string, string], solid: Sdf, lo: V3, hi: V3, more: Partial<VolSpec> = {}): VolSpec => ({ id, name: n(...name), solid, lo, hi, h: 0.95, moves: 0.2, layers: [{ kind: "nk-film" }], ...more });
  const round = (s: Sdf, c: V3, rx: number, ry: number, m: number, z0 = -44): V3[] => { const f = faceOf(s, 0, -60); return Array.from({ length: m }, (_, i): V3 | null => { const t = (i / m) * 2 * Math.PI; for (let k = 1; k > 0.3; k -= 0.03) { const x = c[0] + rx * k * Math.cos(t), y = c[1] + ry * k * Math.sin(t), z = f(x, y); if (z > z0) return [x, y, z - 0.7]; } return null; }).filter((q): q is V3 => !!q); };
  const inside = (id: string, name: [string, string], along: V3[], width: number, region: Sdf = () => -9, lo: V3 = [0, 0, 0], hi: V3 = [1, 1, 1]): MarginSpec => ({ id, in: id, region, lo, hi, width, name: n(...name), along });
  const tb = (id: string, name: [string, string], kind: string, pts: V3[], r: number, flow?: TubeSpec["flow"], critical = false): TubeSpec => ({ id, name: n(...name), kind, pts, r, critical, moves: 0.2, ...(flow ? { flow } : {}) });
  const oral = (y0: number): V3[] => [[0, 30, -27], [0, C0, -27], [0, y0, trachAt(y0)[2]]];
  return {
    ...F,
    volumes: [
      ...F.volumes.map((v) => (v.id === "larynx" ? { ...v, critical: false } : v.id === "above" ? { ...v, still: false } : v)), sew.v,
      lift("sleeve", ["the tumour with the first rings of the windpipe", "肿瘤及受累气管段"], sleeve, [-14, C1 - 1, -42], [32, 19, -7], { h: 0.92, layers: [{ kind: "nk-cancer", in: (x, y, z) => tumour(x, y, z) - 0.4 }, { kind: "nk-thyroid", in: (x, y, z) => leftLobe(x, y, z) - 0.2 }, ...ringL] }),
      lift("distal", ["the windpipe below the tumour", "远端气管"], cut(pipeD, bore), [-12, -90, -50], [12, C1, -14], { layers: ringL }),
      lift("lobeR", ["the right lobe of the thyroid", "甲状腺右叶"], cut(rightLobe, union(grow(pipeS, 0.2), grow(lar, 0.2), sleeve, tube(rlnR, 1.2))), [-27, -32, -38], [-2, 16, -9], { layers: [{ kind: "nk-thyroid" }] }),
      lift("groove", ["the loose tissue over the right nerve", "右侧喉返神经表面疏松组织"], groove, [-21, -28, -42], [-9, 8, -26], { h: 0.6, loose: true, moves: 0.1 }),
      lift("six", ["the fat and nodes beside the windpipe, level VI", "Ⅵ区淋巴脂肪组织"], six, [-29, -67, -47], [0, -23, -20], { loose: true, layers: [{ kind: "nk-nodule", in: union(ellipsoid([-14, -40, -28], [3.6, 5, 3.4]), ellipsoid([-20, -52, -29], [3.4, 4.6, 3.2])) }, { kind: "nk-nodes" }] }),
      lift("para", ["a parathyroid gland", "甲状旁腺"], rough(ellipsoid(PARA, [3, 4.2, 2.3]), 0.2, 2, 3), [-22, -36, -37], [-13, -24, -29], { h: 0.4, layers: [{ kind: "nk-para" }] }),
      lift("gullet", ["the gullet", "食管"], gullet, [-8, -90, -60], [16, 3, -34], { h: 1.2, critical: true, fibre: [0, 1, 0], layers: [{ kind: "nk-fascia", in: (x, y, z) => 3 * fbm3(x / 4, y / 20, z / 4, 2) + 0.2 }, { kind: "nk-strap" }] }),
      lift("preD", ["the loose layer round the lower windpipe", "远端气管周围疏松组织"], preD, [-15, -78, -38], [15, -52, -12], { h: 0.8, loose: true }),
    ],
    tubes: [
      ...F.tubes, tb("staR", ["the right superior thyroid vessels", "右甲状腺上动、静脉"], "nk-artery", [[-29, 34, -32], [-25, 28, -27], [-20, 18, -20], [-17, 10, -17]], 1.3, "artery"), tb("staL", ["the left superior thyroid vessels", "左甲状腺上动、静脉"], "nk-artery", [[29, 34, -32], [25, 28, -27], [20, 20, -20], [17, 12, -17]], 1.3, "artery"),
      tb("itaR", ["the right inferior thyroid artery", "右甲状腺下动脉"], "nk-artery", [[-30, -22, -38], [-26, -18, -32], [-22, -14, -27], [-19, -12, -23]], 1.2, "artery"),
    ],
    slits: [
      ...F.slits, sew.s,
      { id: "mid", name: n("between the strap muscles", "颈白线"), path: [-72, -50, -28, -6, 16, 36].map((y): V3 => [0, y, strapS(3, y)]), out: [0, 0, 1], depth: 8, max: 42, in: ["straps"], thread: "vicryl" },
      { id: "enter", name: n("the windpipe at the lower edge of the cricoid", "环状软骨下缘气管切口"), path: ring(C0 - 0.6, -52, 24), out: [-0.2, 0, 1], depth: 4, max: 6, in: ["sleeve"], spring: 0.5 },
      { id: "lower", name: n("the windpipe below the tumour", "肿瘤下方气管切断线"), path: ring(C1 + 0.8, -70, 70), out: [0, 0, 1], depth: 4, max: 5, in: ["sleeve"], spring: 0.6 },
      { id: "supra", name: n("the muscles above the hyoid", "舌骨上肌群"), path: [-9, -5, 0, 5, 9].map((x): V3 => [x, NK.hyoid + 6.4, aboveF(x, NK.hyoid + 6.4)]), out: [0, 0, 1], depth: 13, max: 8, in: ["above"], spring: 0.7 },
      { id: "infra", name: n("the muscles below the hyoid", "舌骨下肌群"), path: [-15, -10, -3, 3, 10, 15].map((x): V3 => [x, NK.hyoid - 6, strapS(x < 0 ? Math.min(x, -4) : Math.max(x, 4), NK.hyoid - 6)]), out: [0, 0, 1], depth: 8, max: 9, in: ["straps"], spring: 0.7 },
      { id: "nest", name: n("a pocket in the right sternomastoid", "右侧胸锁乳突肌内囊袋"), path: [[-43, -4], [-40.6, -9], [-38, -14]].map(([x, y]): V3 => [x, y, faceOf(vol("scm-1").solid, 0, -50)(x, y)]), out: [0.2, 0, 1], depth: 5, max: 5, in: ["scm-1"], spring: 0.7, thread: "silk" },
    ],
    regions: {
      groove: { in: "groove", region: () => -9, lo: [-21, -28, -42], hi: [-9, 8, -26], name: n("the right recurrent nerve, along its course", "右侧喉返神经全程") },
      preD: { in: "preD", region: () => -9, lo: [-15, -76, -38], hi: [15, -52, -12], name: n("the lower windpipe, 2 cm down", "远端气管（向下约2 cm）") },
      shave: { in: "larynx", region: (x, y, z) => Math.max(Math.hypot(x - 8, (y + 3.4) * 1.1, z + 19) - 6.4, y - 1.5), lo: [1, -9, -27], hi: [15, 2, -12], name: n("the cricoid where the tumour touched it", "环状软骨受累处") },
    },
    margins: [
      ...F.margins, inside("lobeR", ["the right lobe", "甲状腺右叶"], round(cut(rightLobe, union(grow(pipeS, 0.2), grow(lar, 0.2))), [-16, -9, 0], 9.4, 23, 34), 1.4),
      inside("sleeve", ["the tumour, the windpipe and the left nerve, in one piece", "肿瘤、受累气管段及左侧喉返神经（整块）"], round(sleeve, [9, -20, 0], 23, 38, 52, -42).filter((p) => p[1] < 14), 1.6), inside("six", ["level VI", "Ⅵ区清扫组织"], round(six, [-17, -45, 0], 11, 21, 26, -46), 1.8), inside("para", ["the parathyroid", "甲状旁腺"], round(ellipsoid(PARA, [3, 4.2, 2.3]), PARA, 3, 4.2, 10), 0.6),
      { id: "hyoid", in: "hyoid", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], width: 1.2, name: n("the hyoid bone", "舌骨"), along: [-18, -14, -10, -6, -2, 2, 6, 10, 14, 18].flatMap((x): V3[] => [NK.hyoid - 2.6, NK.hyoid + 3.2].map((y): V3 => [x, y, faceOf(hyoidBone, 0, -50)(x, y) - 0.6])).filter((p) => p[2] > -38) },
      { id: "stubB", in: "straps", region: (_x, y) => NK.hyoid - 6 - y, lo: [-46, 38, -36], hi: [46, 50, -4], width: 1, name: n("the strap stumps", "舌骨下肌残端"), along: [[0, 42, -13], [8, 42, -13]] }, { id: "stubA", in: "above", region: (x, y) => Math.max(y - NK.hyoid - 6.4, Math.abs(x) - 19), lo: [-20, 40, -33], hi: [20, 54, 2], width: 1, name: n("the muscle stumps", "舌骨上肌残端"), along: [[0, 50, -13], [5, 50, -13]] },
      ...([-1, 1] as const).map((k): MarginSpec => ({ id: `horn${k}`, in: "larynx", region: horn(k), lo: [k > 0 ? 11 : -24, 37, -46], hi: [k > 0 ? 24 : -11, 56, -30], width: 1, name: n(`the upper horn on the ${k < 0 ? "right" : "left"}`, `${k < 0 ? "右" : "左"}侧甲状软骨上角`), along: [-1.4, -0.5, 0.5, 1.4].flatMap((a): V3[] => [[k * (18.4 + a), 38, -36], [k * (18.4 + a), 38, -37.4]]) })),
    ],
    props: [
      { ...ownProp("oral", ["the tube through the mouth", "经口气管导管"], () => [P(bar(oral(-84), 4.7, { seg: 20 }), "clear"), P(bar(oral(-84).map((p): V3 => [p[0], p[1], p[2] + 4.6]), 0.35, { seg: 6 }), "blue")]), shown: true },
      ownProp("low65", ["the 6.5 mm tube in the lower windpipe", "远端气管内6.5 mm导管"], () => [P(bar([[0, -84, -31], [0, -62, -30], [1, C1 + 3, -25], [6, -42, -8], [20, -52, 12], [38, -86, 18]], 4.4, { seg: 20, rings: 90 }), "clear"), P(bar([[0, -72, -26], [1, C1 + 1, -21], [6.6, -40, -4], [20, -50, 16], [38, -84, 22]], 0.4, { seg: 6 }), "blue")]),
      ownProp("seam", ["the line of stitches", "吻合口缝线"], () => [P(join(...ring(C0 + DROP, -76, 76, 8, TR + 0.8).map((p) => join(bar([[p[0], p[1] - 3, p[2] - 0.2], [p[0], p[1], p[2] + 0.8], [p[0], p[1] + 3, p[2] - 0.2]], 0.32, { seg: 6 }), bar([[p[0] - 1.6, p[1] + 1.6, p[2] + 1.3], [p[0], p[1], p[2] + 1], [p[0] + 1.8, p[1] + 0.6, p[2] + 1.5]], 0.26, { seg: 5 })))), "blue")]),
      ownProp("bit", ["the parathyroid, in small pieces", "甲状旁腺组织碎块"], () => [P(join(...[[0, 0], [1.4, 0.8], [-1.2, 1], [0.4, -1.4], [-1.4, -0.8]].map(([a, b]) => put(rod(0.9, 0, 0.9, 7), [a, b, 0]))), "nkBit")], { at: [-40.4, -9.4, -24] }),
      ...([-1, 1] as const).map((k): PropSpec => ({ id: `drain${k}`, name: n("a drain", "颈部引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 1.9, args: { along: [[k * 74, -78, -24], [k * 58, -66, -20], [k * 40, -46, -24], [k * 32, -14, -27], [k * 28, 20, -28]] as V3[], mat: "clear" } })),
    ],
    spots: { ...F.spots, tum: [12, -18, -9], entry: [-3, C0, -16], rln1: [15, -40, -36], cric: [7, -3, -17], low: [0, C1, -17], gull: [6, -26, -37], para: [PARA[0], PARA[1], PARA[2] + 2], nest: [-40.6, -9, -22], hornR: [-17.4, 38, -31], hornL: [17.4, 38, -31], rA: [-14.8, -8, -34], rB: [-15.4, -24, -36] },
  };
}

/* ================ the two ends, close up: the larynx above, the windpipe below, their front towards us ================ */
function joint(): FieldSpec {
  const ro = 11.6, ri = 8.1, rg = (x: number, z: number): number => Math.hypot(x, z * (z < 0 ? 1.1 : 1)), lump = (y: number): number => (y < -1.4 ? 0.7 * Math.cos(((y + 1.4) / RING) * 2 * Math.PI) - 0.5 : 1.5 * smooth(0.2, 2.4, y) - 2.4 * smooth(7.4, 9.4, y));
  const wall: Sdf = (x, y, z) => { const r = rg(x, z), o = ro + (z > -5 ? lump(y) : 0); return Math.max(r - o, ri - r, Math.abs(y) - 34); }, back = rough(both(wall, (_x, _y, z) => z + 1.4), 0.15, 3, 2), front = rough(both(wall, (_x, _y, z) => -1.6 - z), 0.15, 3, 3), arc = (r: number, a0: number, a1: number, z = 1): V3[] => Array.from({ length: 13 }, (_, i): V3 => { const t = ((a0 + ((a1 - a0) * i) / 12) * Math.PI) / 180; return [Math.sin(t) * r, 0, z * Math.cos(t) * r]; });
  const L: VolSpec["layers"] = [{ kind: "nk-pharynx", in: (x, _y, z) => rg(x, z) - ri - 0.8 }, { kind: "nk-gristle", in: (x, y, z) => Math.max(y < -1.4 ? 0.1 - Math.cos(((y + 1.4) / RING) * 2 * Math.PI) : 0.2 - y, y < 0 ? -6 - z : z > -5 ? y - 8 : -99, rg(x, z) - ro - 2) }, { kind: "nk-strap", in: (x, y, z) => Math.max(8 - y, 3.4 + 0.10 * (y - 8) - Math.abs(x), -z) }, { kind: "nk-between" }];
  const frontPath = arc(ro + 0.4, -78, 78), backPath = arc(ri / 1.1, -58, 58, -1), under: Top = (x, y) => -15 - 0.006 * x * x * 0 + 3.5 * fbm3(x / 12, y / 14, 3, 2) + 5 * smooth(14, 30, Math.abs(x));
  return {
    ...look(56, 54, [0, 0, 0], 0.08),
    volumes: [
      { id: "bed", solid: rough((x, y, z) => Math.max(z - under(x, y), -32 - z), 0.5, 5, 3), lo: [-36, -32, -32], hi: [36, 32, -4], h: 0.9, still: true, moves: 0.1, fibre: [0.05, 1, 0], layers: [{ kind: "nk-fat", in: (x, y) => 7 * fbm3(x / 6, y / 8, 5, 3) + 2.4 }, { kind: "nk-between", in: (x, y) => 4 * fbm3(x / 4, y / 26, 2, 3) - 1.1 }, { kind: "nk-strap" }] },
      { id: "backW", name: n("the back wall", "后壁（膜部—环状软骨板）"), solid: back, lo: [-13, -31, -13], hi: [13, 31, 0], h: 0.42, moves: 0.3, layers: L }, { id: "frontW", name: n("the front wall", "前壁（环状软骨弓—气管环）"), solid: front, lo: [-14, -31, -3], hi: [14, 31, 14], h: 0.42, moves: 0.3, layers: L },
    ],
    slits: [
      { id: "back", name: n("the soft back of the windpipe to the plate of the cricoid", "气管膜部与环状软骨板"), path: backPath, out: backPath.map((p): V3 => [-p[0] / 8, 0, -p[2] / 8]), depth: 5, max: 9, in: ["backW"], open: true, thread: "prolene" },
      { id: "front", name: n("the arch of the cricoid to the first ring", "环状软骨弓与气管环"), path: frontPath, out: frontPath.map((p): V3 => [p[0] / 12, 0, p[2] / 12]), depth: 6, max: 20, in: ["frontW"], open: true, thread: "prolene" },
    ],
    props: [
      { ...ownProp("low65", ["the 6.5 mm tube in the lower windpipe", "远端气管内6.5 mm导管"], () => [P(bar([[0, -40, -1.4], [0, -18, -1], [2, -7, 4], [8, -3, 15], [24, -14, 26], [46, -30, 28]], 4.3, { seg: 22, rings: 80 }), "clear"), P(bar([[0.4, -20, 3], [2.6, -5.6, 8.6], [8, -1, 19.4], [24, -12, 30.4]], 0.35, { seg: 6 }), "blue")]), shown: true },
      ownProp("wire", ["the guidewire", "导丝"], () => [P(bar([[0, 40, 0], [0.6, 12, -0.6], [0, -12, 0.4], [0, -40, 0]], 0.5, { seg: 8 }), "steel")]), ownProp("oral75", ["the 7.5 mm tube through the mouth", "经口7.5 mm不带加强丝导管"], () => [P(bar([[0, 44, -0.4], [0, 0, -0.4], [0, -44, -0.4]], 5.2, { seg: 24 }), "clear"), P(bar([[1, 44, 4.9], [1, -44, 4.9]], 0.4, { seg: 6 }), "blue")]),
    ],
    spots: { back: [0, 0, -7], front: [0, 0, 12], top: [0, 10, 13] }, lo: [-30, -30, -30], hi: [30, 30, 16], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.1],
  };
}

/* ================ chin to chest ================ */
function chin(): FieldSpec {
  const top: Top = (x, y) => 26 * Math.exp(-(((y - 34) / 27) ** 2) - (x / 74) ** 2) - 16 * Math.exp(-(((y + 2 - 0.003 * x * x) / 9) ** 2)) - 0.0022 * x * x + 5 * smooth(-8, -34, y) + 0.5 * Math.sin(x * 0.07);
  const loop = (x: number): V3[] => [[x, 24, top(x, 24) - 2], [x, 21, top(x, 21) + 2.4], [x, 8, 15], [x + 0.6, -4, 9], [x, -17, top(x, -17) + 2.4], [x, -20, top(x, -20) - 2]];
  return {
    ...look(140, 128, [0, 4, 2], 0.30),
    volumes: [{ id: "skin", name: n("the skin of the chin and the chest", "颏部与胸前皮肤"), solid: rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - 14) * 0.7, 0.25, 10, 2), lo: [-84, -66, -50], hi: [84, 84, 30], h: 1.5, layers: [{ kind: "nk-skin", in: down(top, 2.4) }, { kind: "nk-fat" }] }],
    props: [...[-13, 13].map((x, i): PropSpec => ownProp(`tie${i}`, ["the stitch from chin to chest", "颏—胸皮肤固定缝线"], () => [P(join(bar(loop(x), 0.62, { seg: 8, rings: 60 }), bar([[x - 3, -14, 9], [x, -17, top(x, -17) + 3], [x + 4, -15, 8]], 0.5, { seg: 6 })), "black"), P(join(put(rod(1.9, -4, 4, 14), [x, 22, top(x, 22) + 1.6], [0, Math.PI / 2, 0]), put(rod(1.9, -4, 4, 14), [x, -18, top(x, -18) + 1.6], [0, Math.PI / 2, 0])), "nkLint")]))],
    spots: { c0: [-13, 22, top(-13, 22)], c1: [-13, -18, top(-13, -18)], c2: [13, 22, top(13, 22)], c3: [13, -18, top(13, -18)] }, lo: [-74, -58, -40], hi: [74, 72, 30], drape: { shape: "slot", w: 134, h: 118, z: -30 }, breathes: [0, 0, 0.4],
  };
}

const show = (t: Theatre, ...i: string[]): void => { for (const x of i) t.field.show(x); }, hide = (t: Theatre, ...i: string[]): void => { for (const x of i) t.field.show(x, false); };
const move = (t: Theatre, dy: number, ...i: string[]): void => { for (const x of i) t.field.vols.get(x)!.poseGoal = [0, dy, 0]; };
const level = (i: 2 | 3 | 4, en: string, zh: string): Goal[] => [{ do: "sep", margin: `NL${i}`, tool: "scissors", share: i === 4 ? 0.2 : 0.6, say: n(en, zh) }, { do: "take", margin: `NL${i}`, ...(i === 4 ? { then: (t: Theatre) => t.body.lose(35) } : {}) }];
op({
  num: 138, field: neck, also: { joint, chin },
  steps: {
    "left-neck": [
      { do: "cut", slit: "apron", say: n("A wide apron cut low in the neck", "颈前低位作U形切口") }, { do: "dry" }, { do: "sep", margin: "flap", tool: "bovie", share: 0.62, say: n("Raise the flap under platysma", "于颈阔肌深面游离皮瓣") }, flapUp(AP.hinge, skinT, n("Turn it up", "皮瓣向上翻起固定")),
      { do: "look", spots: ["accL"], s: 0.8, say: n("The left side first. Find the accessory nerve", "先行左颈清扫：显露左侧副神经") }, ...level(2, "Level II, off the big vein", "清扫左侧Ⅱ区"), ...level(3, "Level III", "清扫左侧Ⅲ区"), ...level(4, "Level IV, down to the collar bone", "清扫左侧Ⅳ区，下至锁骨上"),
      { do: "look", spots: ["veinL", "carotidL", "vagL"], s: 0.7, say: n("The vein, the carotid and the vagus are whole", "颈内静脉、颈总动脉、迷走神经完整") }, { do: "dry" },
    ],
    "right-lobe": [
      { do: "cut", slit: "mid", tool: "bovie", say: n("Part the strap muscles in the middle", "沿颈白线切开") }, { do: "open", slit: "mid" }, { do: "clip", tube: "staR", at: [0.42, 0.8], kind: "tie", say: n("Tie the vessels at the top of the right lobe, close to the gland", "紧贴腺体结扎右甲状腺上极血管") }, { do: "divide", tube: "staR", at: 0.62 }, 
      { do: "clear", region: "groove", tool: "dissector", share: 0.5, say: n("Find the right recurrent nerve and follow it up. It must be the one that works", "显露右侧喉返神经并全程追踪：左侧将被切除，此为唯一有功能的一侧") }, { do: "clip", tube: "itaR", at: [0.42, 0.86], kind: "tie", say: n("Tie the lower artery beside the gland, away from the nerve", "于腺体旁结扎甲状腺下动脉，避开神经") }, { do: "divide", tube: "itaR", at: 0.64 },
      { do: "sep", margin: "lobeR", tool: "scissors", share: 0.6, say: n("Lift the lobe off the windpipe, the nerve in view all the time", "直视神经下自气管表面游离右叶") }, { do: "take", margin: "lobeR", then: (t) => { t.field.trim("staR", 0.62, 1); t.field.trim("itaR", 0.64, 1); } }, { do: "look", spots: ["rA", "rB"], s: 0.7, say: n("The right nerve is whole", "右侧喉返神经完整") },
    ],
    "tracheal-entry": [
      { do: "look", spots: ["tum"], s: 0.8, say: n("The left lobe is hard, grey, and part of the windpipe. The left nerve runs into it", "左叶及峡部肿瘤质硬灰白，侵犯气管，左侧喉返神经被包裹") }, { do: "clip", tube: "staL", at: [0.42, 0.8], kind: "tie" }, { do: "divide", tube: "staL", at: 0.6, then: (t) => t.field.trim("staL", 0.6, 1) },
      { do: "dial", label: n("Oxygen, said aloud by the anaesthetist", "吸入氧浓度（麻醉医师口头报告）"), unit: "%", min: 21, max: 100, step: 1, start: 80, ok: [21, 30], say: n("Oxygen down, diathermy off the table", "降低氧浓度，收起电刀") },
      { do: "cut", slit: "enter", tool: "scalpel", say: n("Go in with a cold knife at the lower edge of the cricoid", "冷刀自环状软骨下缘切入气管") }, { do: "press", label: n("The oral tube is drawn back to the glottis", "经口导管退至声门"), cue: "click", then: (t) => hide(t, "oral") },
      { do: "cut", slit: "lower", tool: "scalpel", say: n("Free the rings and cut across below the tumour", "游离受累气管环，于肿瘤下方切断气管") }, { do: "place", prop: "low65", tool: "hand", tol: 6, say: n("A 6.5 mm tube into the lower windpipe, on a sterile circuit", "远端气管内置入6.5 mm导管，连接无菌回路通气") },
    ],
    resection: [
      { do: "divide", tube: "rln1", at: 0.36, say: n("The left nerve cannot be saved: divide it below the tumour", "左侧喉返神经被肿瘤包裹，于肿瘤下方切断") }, { do: "sep", margin: "sleeve", tool: "scissors", share: 0.62, say: n("Go round it: off the cricoid, and off the coat of the gullet a little at a time", "整块游离：自环状软骨及食管外膜表面仔细分离") },
      { do: "take", margin: "sleeve", tool: "hand", say: n("Tumour, 4.5 cm of windpipe and the left nerve come out in one piece", "整块切除肿瘤、约4.5 cm受累气管及左侧喉返神经"), then: (t) => { t.field.trim("rln1", 0.36, 1); hide(t, "sln1", "sla1"); t.body.lose(40); } },
      { do: "eat", region: "shave", tool: "scalpel", share: 0.4, say: n("Shave the cricoid where the tumour touched it", "局部削除受累环状软骨") }, { do: "look", spots: ["cric", "low", "gull"], tool: "forceps", s: 0.8, of: n("a sliver from each edge for frozen section", "各切缘取材送冰冻"), say: n("Send the edges", "切缘送冰冻病理") }, { do: "press", label: n("Frozen section: every edge clear", "冰冻结果：各切缘均阴性"), cue: "click" }, { do: "dry" },
    ],
    release: [
      { do: "cut", slit: "supra", tool: "bovie", say: n("Cuff up in the lower tube, oxygen still low: diathermy again. Cut the muscles above the hyoid", "远端导管套囊已充气，氧浓度仍低，可再用电刀：切断舌骨上肌群") }, { do: "cut", slit: "infra", tool: "bovie", say: n("and those below it", "切断舌骨下肌群"), then: (t) => { for (const i of ["stubA", "stubB"]) { t.pieceOf(i); t.toss(i); } for (const i of ["supra", "infra"]) t.field.slit(i).stitches.length = 0; } }, { do: "sep", margin: "hyoid", tool: "nk-cutter", share: 0.5 }, { do: "take", margin: "hyoid", say: n("Take the hyoid out", "切除舌骨") },
      { do: "hold", at: "hornR", tool: "nk-cutter", s: 1, of: n("the root of the right upper horn", "右侧甲状软骨上角根部"), say: n("Cut off the upper horns of the thyroid cartilage", "剪除甲状软骨上角"), then: (t) => { t.pieceOf("horn-1"); t.toss("horn-1"); } }, { do: "hold", at: "hornL", tool: "nk-cutter", s: 1, of: n("the root of the left upper horn", "左侧甲状软骨上角根部"), then: (t) => { t.pieceOf("horn1"); t.toss("horn1"); } },
      { do: "press", label: n("Let the larynx down", "下降喉体"), cue: "click", then: (t) => { hide(t, "sln-1", "sla-1"); move(t, DROP, "larynx"); }, say: n("The larynx drops 2 cm", "喉体下降约2 cm") },
      { do: "clear", region: "preD", tool: "nk-finger", share: 0.45, say: n("Free 2 cm of the lower windpipe with a finger, along its front", "手指沿气管前方钝性游离远端气管约2 cm"), then: (t) => move(t, 14, "distal") },
    ],
    "posterior-wall": [
      { do: "look", in: "joint", spots: ["back", "front"], s: 0.8, say: n("Head flexed. The ends come together without a pull", "头颈前屈，两断端无张力靠拢") }, { do: "stitch", slit: "back", n: 3, say: n("Three 3-0 Prolene stitches: the soft back wall to the plate of the cricoid", "3-0 Prolene缝合3针，将气管膜部与环状软骨板对合") },
      { do: "place", prop: "wire", tool: "hand", tol: 5, say: n("She is ventilated well through the lower tube. A guidewire through the mouth and past the join, while that tube is still in", "先经远端导管充分通气。远端导管仍在位时，经口置入导丝越过吻合口") },
      { do: "press", label: n("The wire is in place: the lower tube comes out", "导丝已到位，拔除远端导管"), cue: "click", then: (t) => hide(t, "low65") }, { do: "place", prop: "oral75", tool: "hand", tol: 5, say: n("At once, a 7.5 mm tube without a wire coil over the guidewire, its tip below the join", "随即沿导丝经口置入7.5 mm不带加强丝导管，尖端越过吻合口"), then: (t) => hide(t, "wire") },
      { do: "press", label: n("Cuff up, wire out, CO₂ curve on the screen", "套囊充气，拔除导丝，二氧化碳波形确认"), cue: "click" },
    ],
    "anterior-wall": [{ do: "stitch", slit: "front", n: 7, say: n("Now the front: the arch of the cricoid to the ring, 5 mm apart", "间断缝合环状软骨弓与气管环，针距5 mm") }, { do: "look", spots: ["front"], s: 0.8, say: n("No leak, no gap", "吻合口严密、无漏气") }],
    "level-vi": [
      { do: "look", in: "main", spots: ["rA", "rB"], s: 0.8, first: (t) => { hide(t, "low65", "preD"); show(t, "seam"); move(t, RISE, "distal"); }, say: n("Look at the right nerve before anything else is cut", "清扫前先确认右侧喉返神经走行") },
      { do: "sep", margin: "six", tool: "scissors", share: 0.6, say: n("Clear the fat and nodes beside it, no heat, no pulling", "清扫Ⅵ区淋巴脂肪组织，不用热、不牵拉神经") }, { do: "take", margin: "six" }, { do: "look", spots: ["para"], s: 0.7, say: n("A small tan gland: a parathyroid", "见一枚黄褐色甲状旁腺") }, { do: "sep", margin: "para", tool: "scissors", share: 0.6 }, { do: "take", margin: "para", say: n("It has lost its supply: take it and cut it small", "血供已丧失，取下切成小块") },
      { do: "cut", slit: "nest", tool: "scalpel", say: n("A pocket in the sternomastoid on that side", "于同侧胸锁乳突肌内作囊袋") }, { do: "place", prop: "bit", tool: "forceps", tol: 4, say: n("Tuck the pieces in", "植入甲状旁腺组织") }, { do: "stitch", slit: "nest", n: 2, then: (t) => hide(t, "bit"), say: n("Close it with a silk stitch as a mark", "丝线缝闭囊袋并作标记") },
    ],
    closure: [
      { do: "wash", at: "bed", ml: 1000 }, { do: "dry" }, ...([-1, 1] as const).map((k): Goal => ({ do: "thread", prop: `drain${k}`, route: `drain${k}`, to: 1, tool: "catheter", ...(k < 0 ? { say: n("A drain on each side", "双侧颈部放置引流管") } : {}) })), { do: "stitch", slit: "apron2", n: 15, first: layBack, say: n("Lay the flap back and close", "皮瓣复位，逐层缝合") },
      { do: "look", in: "chin", spots: ["c0", "c1"], tool: "needle", s: 0.9, of: n("a heavy stitch: chin, then chest", "粗丝线：先颏部、后胸前皮肤"), then: (t) => { const q = t.field.props.get("tie0")!; q.phase = q.goalPhase = 1; show(t, "tie0"); }, say: n("Head bent forward: stitch the skin of the chin to the chest, so that the neck cannot straighten", "头前屈位，将颏部皮肤与胸前皮肤缝合固定，防止颈部后伸") }, { do: "look", spots: ["c2", "c3"], tool: "needle", s: 0.9, of: n("the second stitch", "第二针"), then: (t) => { const q = t.field.props.get("tie1")!; q.phase = q.goalPhase = 1; show(t, "tie1"); } },
    ],
  },
  hazards: { "right-rln-blind": { hurts: ["rln-1"] } },
  synthetic: [
    "The guidewire laid before the lower tube comes out, and the CO₂ curve after the change: the record says only that a 7.5 mm tube went in by mouth over a wire.",
    "The apron cut and the flap: the record gives no incision or technique.",
    "The size and look of the tumour, the nodes drawn on the left, and how the left nerve runs into it. The record gives what it invades: rings 1 to 5, the coat and muscle of the gullet, the cricoid and the left nerve.",
    "Which vessels are tied, and their order.",
    "Oxygen turned down to 21 to 30%, and a cold knife for the windpipe.",
    "Where the lower cut lies, 4.5 cm below the first one, and the way the 6.5 mm tube is laid.",
    "How deep the cricoid is shaved, and three places for the frozen sections.",
    "The order of the release. The record gives the muscles, the hyoid, the upper horns, a drop of 2 cm and about 2 cm of lower windpipe freed.",
    "Seven stitches in front: the record gives 5 mm between them, not a number.",
    "The place of the parathyroid, the pieces it is cut into, and the silk mark. The record says it went into the sternomastoid on that side; the right side is drawn.",
    "The two drains, two heavy stitches from chin to chest, the water for washing and the blood loss.",
  ],
});
