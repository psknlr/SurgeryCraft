/** 033 · Two robotic operations under one anaesthetic: a phaeochromocytoma shelled out of the right adrenal with the gland kept, then, dye glowing in the nodes, the lower stomach taken and the rest sewn to the jejunum. */
import type { FieldSpec, PropSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, mad, mul, norm, smooth, type V3 } from "../core/vec.ts";
import { blend, both, cut, ellipsoid, grow, rind, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { apron, bagOut, closeUp, dome, fan, front, laid, land, liver, morePorts, nodeFat, openEntry, pancreas, patches, runOn, scope, slope, wave, type PortAt } from "../fields/lap.ts";
import { froth, lay, malePelvis, tract, veil } from "../fields/lap2.ts";
import { bowel, colon, fatty } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, -8], mm: 12, name: ["umbilical camera", "脐部观察孔"] },
  { at: [-56, 4], mm: 8, name: ["right midclavicular", "右锁骨中线操作孔"] },
  { at: [56, 4], mm: 12, name: ["left midclavicular", "左锁骨中线操作孔"] },
  { at: [-94, 40], mm: 8, name: ["right flank", "右侧腹操作孔"] },
  { at: [94, 40], mm: 8, name: ["left flank", "左侧腹操作孔"] },
];
/* ---------------- under the liver: the right adrenal ---------------- */
const EYE1: V3 = [4, -16, 106], TO1: V3 = [-2, 4, -46], T1: V3 = [-14, 22, -52], R1: V3 = [19, 16.5, 16], PHEO = rough(rough(ellipsoid(T1, R1), 2.2, 13, 6), 0.7, 5, 2);
const GLAND = rough(blend(4, fan([[20, 8, -67], [4, 6, -62], [-14, 4, -59], [-30, -1, -61], [-41, -10, -66]], [[17, -3, -66], [4, -8, -60], [-12, -11, -58], [-28, -16, -60], [-39, -20, -65]], 5.6, 5, { lumps: 0.6, seed: 7 }), tube([[21, 4, -66], [4, -1, -59.5], [-13, -4, -56.5], [-30, -9, -59], [-42, -16, -65]], (u) => 3.4 + 1.6 * Math.sin(Math.PI * u)), tube([[2, 4, -62], [-2, 14, -66], [-14, 18, -68]], 4.4)), 0.65, 7, 3);
const VEIN: V3[] = wave([[-2, 20, -50], [8, 23, -54], [18, 24, -62], [28, 22, -70]], 0.5, 2), UPPER1: V3[] = wave([[-34, 58, -80], [-30, 50, -70], [-24, 42, -60], [-18, 34, -48]], 0.6, 5), LOWER1: V3[] = wave([[24, -30, -80], [16, -22, -66], [6, -10, -54], [-2, 4, -48], [-6, 12, -42]], 0.7, 8);
const DOWN: V3 = [-3, -30, 12];
function adrenal(): FieldSpec {
  const back = dome({ c: [0, 0, 18], r: [128, 96, 122], lo: [-126, -98, -108], hi: [126, 100, 74], h: 3.2, thick: 9, still: true }), lv = liver({ at: [4, 73, -26], k: 1.05, big: 1.15 });
  const cava = rough(tube([[36, 88, -84], [36, 40, -82], [35, 0, -80], [33, -40, -78], [32, -96, -74]], (u) => 12.5 + 1.5 * (1 - u)), 0.6, 18, 2), KID = rough(ellipsoid([-34, -34, -80], [34, 42, 24]), 1, 20, 3), kid = cut(fatty(blend(10, grow(KID, 2), ellipsoid([-34, 8, -84], [38, 26, 15])), 2.4, 11, 4), union(grow(GLAND, 0.4), union(grow(PHEO, 0.6), grow(cava, 0.4))));
  const col = colon([[-104, -80, 0], [-88, -44, -18], [-60, -20, -30], [-26, -12, -30], [8, -26, -16], [40, -46, 0], [100, -54, 10]], 15.5, 5), duo = rough(tube([[124, 14, -52], [96, 6, -46], [66, 0, -43], [43, -7, -44], [31, -26, -44], [30, -50, -40], [40, -80, -34]], (u) => 13 - 1.5 * u), 0.8, 14, 4);
  const edgeA: V3[] = [[-92, -30, -18], [-62, -6, -28], [-34, 3, -28], [-6, -4, -24], [16, -14, -16]], edgeB: V3[] = [[-92, 14, -62], [-60, 38, -58], [-24, 44, -42], [8, 34, -46], [30, 12, -56]];
  const reflect = cut(fan(edgeA, edgeB, 2.6, 5, { lumps: 0.7, seed: 6, sag: [0, 2, 9] }), union(union(grow(col.solid, -1), grow(PHEO, 1.2)), union(grow(GLAND, 1), grow(lv, 0))));
  const veils = cut(union(froth((x, y, z) => Math.max(Math.abs(PHEO(x, y, z)) - 3.2, -58 - z), 0.13, [5, 8, 5], 4), veil([[-34, 36, -50], [-12, 42, -44], [8, 34, -48], [16, 14, -52]], [[-44, 14, -58], [-20, 2, -48], [2, -2, -52], [16, -4, -60]], 1.4, 0.05, 9, [0, 0, 16])), union(union(PHEO, GLAND), union(grow(cava, 0.4), grow(union(tube(VEIN, 2.4), union(tube(UPPER1, 1.5), tube(LOWER1, 1.6))), 0.6))));
  const near = (q: V3[]): V3[] => q;
  return {
    ...scope(EYE1, TO1, 110, [0, -0.86, 0.5]),
    volumes: [
      { ...back.spec, name: n("the back wall", "后腹膜"), layers: [{ kind: "fatVeil", in: patches(24, 0.1, 3) }, { kind: "thinPeritoneum" }] },
      { id: "liver", name: n("the liver, held up", "被抬起的肝脏"), solid: lv, lo: [-124, 14, -120], hi: [112, 104, 8], h: 2.7, moves: 0.5, critical: true, still: true, layers: [{ kind: "hepar" }] },
      { id: "cava", name: n("the inferior vena cava", "下腔静脉"), solid: cava, lo: [14, -94, -102], hi: [54, 90, -60], h: 2, critical: true, still: true, layers: [{ kind: "bigVein" }] },
      { id: "fat", name: n("the kidney in its fat", "肾脏及肾周脂肪"), solid: kid, lo: [-82, -84, -112], hi: [18, 40, -46], h: 2.1, still: true, layers: [{ kind: "perirenal" }] },
      { id: "duodenum", name: n("the duodenum", "十二指肠"), solid: duo, lo: [14, -94, -64], hi: [122, 30, -20], h: 2.1, critical: true, still: true, layers: [{ kind: "belly", to: 3 }, { kind: "mucosa" }] },
      { id: "colon", name: n("the hepatic flexure of the colon", "结肠肝曲"), solid: col.solid, lo: [-124, -98, -52], hi: [118, 10, 32], h: 2.2, critical: true, layers: [{ kind: "taenia", in: both(col.taenia, rind(col.solid, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
      { id: "reflect", name: n("the peritoneum from the flexure to the liver", "结肠肝曲上方腹膜"), solid: reflect, lo: [-98, -34, -68], hi: [36, 50, -4], h: 1.5, layers: [{ kind: "fatVeil", in: patches(13, 0.2, 5) }, { kind: "thinPeritoneum" }] },
      { id: "gland", name: n("the adrenal and its tumour", "肾上腺及肿瘤"), solid: blend(1.5, GLAND, PHEO), lo: [-50, -28, -80], hi: [28, 44, -30], h: 1.15, moves: 0.6, critical: true, still: true, layers: [{ kind: "pheo", in: PHEO }, { kind: "adrenal" }] },
      { id: "veils", name: n("the loose tissue over the tumour's capsule", "肿瘤包膜外疏松组织"), solid: veils, lo: [-48, -8, -62], hi: [22, 46, -22], h: 1.1, loose: true, layers: [{ kind: "cobweb" }] },
    ],
    tubes: [
      { id: "vein", name: n("the adrenal vein, short, into the vena cava", "汇入下腔静脉的肾上腺中央静脉"), kind: "bigVein", pts: near(VEIN), r: 2.1, flow: "vein" },
      { id: "upper", name: n("an artery to the tumour from above", "肿瘤上方供血动脉"), kind: "bigArtery", pts: UPPER1, r: 1.4, flow: "artery" }, { id: "low", name: n("an artery to the tumour from below", "肿瘤下方供血动脉"), kind: "bigArtery", pts: LOWER1, r: 1.5, flow: "artery" },
    ],
    regions: {
      reflect: { in: "reflect", region: () => -9, lo: [-98, -34, -68], hi: [36, 50, -4], name: n("the peritoneum holding the flexure up", "固定结肠肝曲的腹膜") },
      veils: { in: "veils", region: () => -9, lo: [-48, -8, -62], hi: [22, 46, -22], name: n("the loose tissue, along the capsule", "沿包膜外疏松组织") },
    },
    margins: [{ id: "pheo", in: "gland", region: (x, y, z) => Math.min(PHEO(x, y, z) - 0.8, 4), lo: add(T1, [-24, -22, -22]), hi: add(T1, [24, 22, 22]), width: 1.7, name: n("the tumour in its capsule", "包膜完整的肿瘤") }],
    props: [
      { id: "wristA", name: n("the forceps holding the liver up", "抬起肝脏的抓钳"), model: "wrist", at: [-46, 47, -26], dir: norm([-0.3, -0.45, 1]), up: [0, 1, 0], size: 8, args: { way: [-0.5, -0.3, 0.85], jaws: "grasper", open: 0.1 }, shown: true },
      { id: "bagT", name: n("the retrieval bag", "标本袋"), model: "sack", at: add(T1, [30, -20, 40]), dir: [0.3, 0.2, 1], up: [0, 1, 0], size: 40 },
    ],
    spots: { flexure: [-26, -4, -14], tumour: mad(T1, norm([0.15, -0.3, 1]), 17), rest: [-14, -6, -52], cavaAt: [32, 12, -67], bed: [-14, 16, -64] },
    lo: [-116, -90, -100], hi: [112, 94, 48], breathes: [0.1, -0.9, 0.5],
  };
}
/* ---------------- the stomach and its nodes, by white light and by the light of the dye ---------------- */
const EYE: V3 = [2, 6, 118], TO: V3 = [4, -2, -30];
const PATH: V3[] = [[18, 54, -90], [39, 45, -68], [59, 24, -48], [58, -5, -30], [36, -25, -16], [6, -30, -11], [-21, -22, -17], [-38, -14, -31], [-54, -21, -42], [-62, -40, -49], [-56, -58, -51]];
const R = (u: number): number => 9 + 17.5 * smooth(0.04, 0.26, u) - 6.5 * smooth(0.42, 0.62, u) - 10 * smooth(0.62, 0.74, u) + 2.6 * smooth(0.77, 0.85, u) + 0.5 * Math.sin(u * 37);
const ST = tract(PATH, R, [8, 16, -46], EYE), STUMP = 0.81, HIGH = 0.38, E = ST.edge;
const TUM: V3 = E(0.625, 1, -2, 1.5);
const POINTS: V3[] = [E(0.44, -1, 0.3, 1.1), E(0.54, -1, 0.3, 1.1), E(0.7, -1, 0.3, 1.2), E(0.42, 1, 0.3, 1.1), E(0.52, 1, 0.3, 1.2), E(0.72, 1, 0.3, 1.3)];
const LGE: V3[] = wave([[100, 26, -78], [94, 14, -62], [86, 4, -48], E(0.33, 1, 3, 0.6), E(0.4, 1, 3, 0.7)], 0.8, 3), LGEV: V3[] = LGE.map((q, i) => add(q, [1.6 - 0.2 * i, -3.6, 0.8]));
const b = (c: V3, r: number | V3): { lo: V3; hi: V3 } => { const k: V3 = typeof r === "number" ? [r, r, r] : r; return { lo: add(c, mul(k, -1)), hi: add(c, k) }; };
function setting(k: (white: string, nir: string) => string, lit: boolean): { back: VolSpec; liver: VolSpec; colon: VolSpec; spleen: VolSpec; col: Sdf; lv: Sdf } {
  const back = dome({ c: [0, 0, 20], r: [126, 96, 118], lo: [-126, -100, -106], hi: [126, 102, 78], h: 3.2, thick: 9, still: true }), lv = liver({ at: [-32, 60, -32], k: 0.98 }), col = colon([[-118, -44, -6], [-90, -58, 8], [-46, -66, 14], [4, -68, 18], [58, -62, 14], [94, -40, -2], [112, -8, -30], [118, 22, -58]], 14, 3), sp = rough(ellipsoid([116, 38, -84], [20, 34, 26]), 1, 18, 3);
  return {
    lv, col: col.solid,
    back: { ...back.spec, name: n("the back wall", "后腹膜"), layers: [{ kind: k("fatVeil", "nirFat"), in: patches(24, 0.05, 3) }, { kind: k("thinPeritoneum", "nirSoft") }] },
    liver: { id: "liver", name: n("the liver", "肝脏"), solid: lv, lo: [-124, 14, -122], hi: [70, 106, 2], h: 2.7, moves: 0.6, critical: true, still: true, layers: [{ kind: k("hepar", "nirDark") }] },
    colon: { id: "colon", name: n("the transverse colon and splenic flexure", "横结肠与结肠脾曲"), solid: col.solid, lo: [-124, -92, -76], hi: [124, 34, 40], h: 2.7, moves: 0.7, critical: true, still: true, layers: lit ? [{ kind: "nirSoft" }] : [{ kind: "taenia", in: both(col.taenia, rind(col.solid, 0.8)) }, { kind: "serosa", to: 2.8 }, { kind: "mucosa" }] },
    spleen: { id: "spleen", name: n("the spleen", "脾脏"), solid: sp, lo: [92, 0, -114], hi: [124, 76, -54], h: 2.4, critical: true, still: true, layers: [{ kind: k("milt", "nirDark") }] },
  };
}
function gastric(lit: boolean): FieldSpec {
  const k = (white: string, nir: string): string => (lit ? nir : white), a = setting(k, lit), sto = rough(blend(18, tube(PATH, R), ellipsoid([64, 43, -68], [27, 27, 25])), 1.3, 26, 3);
  const pan = pancreas([[98, 18, -86], [64, 14, -75], [30, 8, -67], [2, 4, -61], [-20, -4, -59], [-39, -24, -61], [-47, -46, -61]], (u) => 11 + 3 * smooth(0.7, 1, u));
  const us = [0.22, 0.3, 0.38, 0.46, 0.54, 0.62, 0.7], hem = us.map((u) => E(u, 1, -1)), drape = cut(apron(hem, hem.map((q, i): V3 => [q[0] * 1.13 + (i - 3) * -1.6, Math.min(q[1] - 14, -55 + 13 * smooth(50, 92, q[0])), 20 - 0.0013 * q[0] ** 2]), 2.8, 9), union(grow(sto, -1.5), grow(a.col, -1.5)));
  const film = cut(fan([0.12, 0.22, 0.34, 0.46, 0.58, 0.68].map((u) => E(u, -1, -1, 0)), [[8, 52, -86], [4, 44, -78], [-6, 38, -70], [-16, 33, -63], [-29, 28, -59], [-42, 22, -57]], 1.5, 5, { lumps: 0.8, seed: 8, sag: [0, 0, 4] }), union(grow(sto, -1.5), grow(a.lv, -1.5)));
  const RGE = wave([[-26, -48, -49], [-24, -43, -36], [-21, -39, -24], E(0.66, 1, 2.5, 0.5), E(0.56, 1, 3, 0.6), E(0.48, 1, 2.5, 0.6)], 0.8, 2), RGV = wave([[-34, -52, -47], [-32, -46, -34], [-28, -41, -21], add(E(0.65, 1, 3, 0.5), [-3, -3.2, 1]), add(E(0.56, 1, 3.2, 0.5), [0, -3.6, 0]), add(E(0.48, 1, 2.6, 0.5), [1, -3.4, 0])], 0.8, 7);
  const RG = wave([[-35, 17, -59], [-35, 11, -50], [-33, 4, -42], E(0.75, -1, -1, 0.5)], 0.7, 3), LGA = wave([[4, 14, -59], [9, 21, -56], [17, 25, -54], [26, 24, -50], E(0.3, -1, 0, 0.4)], 0.8, 4), LGV = wave([[-6, 10, -57], [0, 15, -54], [8, 17, -51], [19, 18, -48], E(0.36, -1, 0, 0.4)], 0.8, 9);
  const CHA = wave([[6, 12, -61], [-8, 10, -57], [-22, 11, -57], [-35, 17, -61], [-41, 32, -65]], 1, 5), SPL = wave([[6, 12, -61], [22, 18, -63], [46, 20, -67], [72, 26, -75], [98, 32, -86]], 2.4, 3), LG = union(tube(LGE, 2.3), tube(LGEV, 2.4));
  const FB: V3 = mad(LGE[6], [0.2, -1, 0.5], 3), four = cut(cut(rough(blend(4, nodeFat(add(FB, [0, 0, 2]), [13, 11, 9], 6), nodeFat(add(FB, [-8, -11, 7]), [11, 9, 8], 2)), 0.8, 5, 4), LG), union(grow(sto, 0.4), grow(a.col, 0.5)));
  const six = cut(nodeFat([-27, -40, -27], [13, 10, 11], 2), union(grow(sto, 0.3), union(tube(RGE, 2.6), union(tube(RGV, 2.8), grow(a.col, 0.5))))), five = cut(nodeFat([-31, 6, -43], [10, 8, 8], 5), union(grow(sto, 0.3), tube(RG, 2.2))), seven = cut(nodeFat([6, 14, -53], [19, 9, 9], 8), union(grow(sto, 0.3), union(tube(LGA, 2.8), union(tube(LGV, 2.8), tube(CHA, 5)))));
  const bump = both(rough(ellipsoid(TUM, [22, 14.5, 13]), 3, 7, 3), rough((x, y, z) => Math.abs(sto(x, y, z)) - 2.6, 1.3, 5, 6)), kn = k("nodes", "glow");
  const reg = (id: string, s: Sdf, c: V3, r: number, name: [string, string]): NonNullable<FieldSpec["regions"]> => ({ [`${lit ? "g" : ""}${id}`]: { in: id, region: (x, y, z) => s(x, y, z) - 1, ...b(c, r), name: n(...name) } });
  const v = (id: string, name: [string, string], kind: "bigArtery" | "bigVein", pts: V3[], r: number, critical = false): TubeSpec => ({ id, name: n(...name), kind: k(kind, kind === "bigVein" ? "nirDark" : "nirSoft"), pts, r, flow: kind === "bigVein" ? "vein" : "artery", critical });
  return {
    ...scope(EYE, TO, 108, [0, -0.86, 0.5]),
    volumes: [
      a.back, a.liver, a.colon, a.spleen,
      { id: "pancreas", name: n("the pancreas", "胰腺"), solid: pan, lo: [-66, -64, -94], hi: [110, 34, -45], h: 2, moves: 0.3, critical: true, still: true, layers: [{ kind: k("lobules", "nirGland") }] },
      { id: "body", name: n("the stomach", "胃"), solid: sto, lo: [-78, -74, -102], hi: [98, 78, 12], h: 2, moves: 0.6, critical: true, still: true, layers: lit ? [{ kind: "nirSoft" }] : [{ kind: "belly", to: 3.4 }, { kind: "mucosa" }] },
      { id: "drape", name: n("the gastrocolic ligament", "胃结肠韧带"), solid: drape, lo: [-46, -70, -46], hi: [106, 24, 34], h: 1.65, layers: [{ kind: k("omentum", "nirFat") }] },
      ...(lit ? [] : [{ id: "film", name: n("the lesser omentum", "小网膜"), solid: film, lo: [-52, -14, -94], hi: [52, 62, -16], h: 1.4, loose: true, layers: [{ kind: "omentum", in: patches(15, 0.15, 2) }, { kind: "thinPeritoneum" }] } as VolSpec]),
      { id: "four", name: n("the nodes along the left gastroepiploic vessels (4sb)", "胃网膜左血管旁淋巴结（4sb）"), solid: four, ...b(FB, [24, 26, 22]), h: 1.2, layers: [{ kind: lit ? "glow" : "nodes" }] },
      { id: "six", name: n("the infrapyloric nodes (station 6)", "幽门下淋巴结（第6组）"), solid: six, ...b([-27, -40, -27], 17), h: 1.15, layers: [{ kind: kn }] },
      { id: "five", name: n("the suprapyloric nodes", "幽门上淋巴结"), solid: five, ...b([-31, 6, -43], 14), h: 1.1, layers: [{ kind: kn }] },
      { id: "seven", name: n("the nodes along the left gastric artery (station 7)", "胃左动脉旁淋巴结（第7组）"), solid: seven, ...b([6, 14, -53], 24), h: 1.35, layers: [{ kind: kn }] },
      { id: "tumour", name: n("the tumour at the antrum", "胃窦交界处肿瘤"), solid: bump, ...b(TUM, 26), h: 1.2, critical: true, still: true, layers: [{ kind: k("invaded", "nirGland") }] },
    ],
    tubes: [
      { id: "stomach", name: n("the stomach", "胃"), kind: "belly", pts: PATH, r: R, flow: "bowel", hidden: true },
      v("lgeA", ["the left gastroepiploic artery", "胃网膜左动脉"], "bigArtery", LGE, 1.7), v("lgeV", ["the left gastroepiploic vein", "胃网膜左静脉"], "bigVein", LGEV, 1.8),
      v("rgeA", ["the right gastroepiploic artery", "胃网膜右动脉"], "bigArtery", RGE, 1.6), v("rgeV", ["the right gastroepiploic vein", "胃网膜右静脉"], "bigVein", RGV, 1.9),
      v("rightGastric", ["the right gastric artery", "胃右动脉"], "bigArtery", RG, 1.4), v("leftA", ["the left gastric artery", "胃左动脉"], "bigArtery", LGA, 2), v("leftV", ["the left gastric vein", "胃左静脉"], "bigVein", LGV, 2),
      v("hepatic", ["the common hepatic artery", "肝总动脉"], "bigArtery", CHA, 2.6, true), v("splenic", ["the splenic artery", "脾动脉"], "bigArtery", SPL, 2.7, true),
    ],
    regions: {
      ...(lit ? {} : { drape: { in: "drape", region: (x: number, y: number, z: number) => Math.max(drape(x, y, z) - 1.5, x - 84), lo: [-45, -69, -45] as V3, hi: [86, 23, 33] as V3, name: n("the gastrocolic ligament, out to the splenic flexure", "胃结肠韧带，直至结肠脾曲") }, film: { in: "film", region: (x: number, y: number, z: number) => film(x, y, z) - 1, lo: [-51, -13, -93] as V3, hi: [51, 61, -17] as V3, name: n("the lesser omentum above the pylorus", "幽门上方小网膜") } }),
      ...reg("four", four, FB, 25, ["station 4sb: everything that glows along the vessel", "第4sb组：沿血管显影的淋巴脂肪组织"]), ...reg("six", six, [-27, -40, -27], 17, ["station 6 with its fat", "第6组淋巴结及脂肪"]), ...reg("five", five, [-31, 6, -43], 14, ["the suprapyloric nodes", "幽门上淋巴结"]), ...reg("seven", seven, [6, 14, -53], 24, ["station 7, down to the root of the artery", "第7组淋巴结，直至胃左动脉根部"]),
    },
    margins: lit ? [] : [{ id: "distal", in: "body", region: (x, y, z) => { const q: V3 = [x, y, z]; return Math.max(-ST.past(HIGH)(q), ST.past(STUMP)(q)); }, lo: [0, 0, 0], hi: [1, 1, 1], along: [ST.at(0.62)], name: n("the lower stomach with its nodes", "远端胃及淋巴结") }],
    props: lit ? [] : [
      ...ST.rows("pylorus", STUMP), ...ST.rows("high", HIGH),
      laid("hitch", ["the suture that hitches the liver up", "肝脏悬吊线"], "line", 1.5, [[-84, 92, 26], [-62, 62, 4], [-40, 44, 2], [-16, 40, 0], [10, 54, -2], [26, 92, 18]], { mat: "blue" }),
      { id: "wristB", name: n("the forceps drawing the stomach up", "牵拉胃的抓钳"), model: "wrist", at: E(0.3, 1, 1, 1.4), dir: norm([0.5, 0.1, 1]), up: [0, 1, 0], size: 8, args: { way: [0.55, 0.05, 0.85], jaws: "grasper", open: 0.12 } },
    ],
    spots: { liver: land(a.lv, [-52, 34, 80], [0, 0.05, -1]), edge: land(a.lv, [-30, 42, 80], [0, 0.04, -1]), tumour: add(TUM, [0, 0, 6]), colon: [22, -62, 34], fundus: [66, 41, -42], flexure: [104, -14, -14], lge: LGE[5], fourAt: add(FB, [-4, -6, 14]), sixAt: [-28, -44, -14], sevenAt: [8, 16, -42], ...Object.fromEntries(POINTS.map((q, i) => [`p${i}`, q])) },
    lo: [-114, -88, -96], hi: [118, 96, 58], breathes: [0.15, -0.6, 0.6],
  };
}
/* ---------------- the join, sewn by hand, and the two stumps ---------------- */
const LIMB: V3[] = [[94, -70, -14], [66, -58, 0], [52, -34, 6], [42, -13, 8], [25, -6, 8], [6, -9, 8], [-10, -25, 6], [-28, -50, 4], [-62, -70, -10], [-104, -78, -26]];
function joins(): FieldSpec {
  const a = setting((w) => w, false), gut = bowel(LIMB, 12.5, 4), rest = rough(tube([[30, 68, -80], [57, 58, -60], [58, 42, -38], [44, 28, -20], [26, 21, -9], [10, 20, -5]], (u) => 13 + 13 * smooth(0, 0.35, u) - 6 * smooth(0.6, 0.95, u)), 1.2, 24, 3), pair = blend(6, gut, rest);
  let last = 9;
  const JOIN = [6, 13, 20, 27, 34].map((x): V3 => { let best: V3 = [x, last, 0], m = 1e9; for (let y = last - 5; y < last + 5; y += 0.5) { const q = land(pair, [x, y, 80], [0, 0, -1]), d = Math.abs(rest(...q) - gut(...q)); if (d < m) (m = d), (best = q); } last = best[1]; return best; }), outJ = slope(pair, JOIN[2], 5);
  const DUO = [[-40, -8, -36], [-55, -18, -43], [-63, -38, -49], [-55, -60, -51]] as V3[], stump = rough(tube(DUO, 12), 0.8, 12, 2), om = apron([[-92, -54, 12], [-40, -60, 22], [20, -62, 24], [88, -48, 14]], [[-82, -78, 40], [-30, -86, 48], [24, -88, 50], [94, -72, 40]], 3.2, 8);
  const tipD = norm([0.86, 0.42, 0.42]), DS = [-1, -0.5, 0, 0.5, 1].map((k): V3 => land(stump, add([-40, -8, -36], add(mul(tipD, 30), add(mul([-0.44, 0.9, 0], k * 7), [0, 0, 4 * (1 - k * k)]))), mul(tipD, -1))), outD = slope(stump, DS[2], 4);
  const tipG = norm([-0.9, 0.05, 0.5]), GS = [-1, -0.5, 0, 0.5, 1].map((k): V3 => land(pair, add([10, 21, -5], add(mul(tipG, 34), [0, k * 8, 0])), mul(tipG, -1))), outG = slope(pair, GS[2], 4), gutLayers: VolSpec["layers"] = [{ kind: "jejunal", to: 2.2 }, { kind: "mucosa" }];
  return {
    ...scope([2, 0, 112], [8, -8, -10], 94, [0, -0.86, 0.5]),
    volumes: [
      a.back, a.liver,
      { id: "omentum", name: n("the omentum", "大网膜"), solid: om, lo: [-102, -98, 0], hi: [102, -38, 60], h: 2.4, still: true, layers: [{ kind: "omentum" }] },
      { id: "stump", name: n("the duodenal stump", "十二指肠残端"), solid: stump, lo: [-80, -78, -68], hi: [-22, 10, -20], h: 1.7, critical: true, still: true, layers: [{ kind: "belly", to: 3 }, { kind: "mucosa" }] },
      { id: "remnant", name: n("the rest of the stomach", "残胃"), solid: rest, lo: [-8, -4, -98], hi: [90, 94, 14], h: 2.1, critical: true, still: true, layers: [{ kind: "belly", to: 3 }, { kind: "mucosa" }] },
      { id: "loop", name: n("the loop of jejunum", "空肠袢"), solid: gut, lo: [-108, -92, -42], hi: [106, 12, 32], h: 1.9, moves: 0.6, critical: true, layers: gutLayers },
      { id: "meso", name: n("the mesentery of the loop", "空肠系膜"), solid: cut(fan([[50, -36, 4], [40, -20, 6], [24, -14, 7], [6, -16, 6], [-10, -30, 4], [-26, -50, 0]], [[34, -68, -24], [28, -62, -28], [20, -60, -30], [12, -60, -30], [2, -64, -28], [-6, -72, -24]], 2, 4, { lumps: 0.8, seed: 3 }), grow(gut, -1.5)), lo: [-34, -80, -36], hi: [62, -4, 14], h: 1.5, still: true, layers: [{ kind: "omentum" }] },
      { id: "pair", name: n("stomach and jejunum, side by side", "并拢的残胃与空肠"), solid: pair, lo: [-108, -92, -98], hi: [106, 94, 32], h: 1.85, moves: 0.5, hidden: true, layers: [{ kind: "belly", in: (x, y, z) => rest(x, y, z) - gut(x, y, z) + 40 * smooth(2.6, 3.4, -pair(x, y, z)) }, { kind: "mucosa", in: (x, y, z) => pair(x, y, z) + 2.8 }, { kind: "jejunal" }] },
    ],
    slits: [
      { id: "backrow", name: n("the back walls of stomach and jejunum", "残胃与空肠后壁"), path: JOIN, out: outJ, depth: 2, max: 2.4, in: ["pair"], open: true, thread: "vicryl" },
      { id: "mouth", name: n("the openings into stomach and jejunum", "胃与空肠切口"), path: JOIN, out: outJ, depth: 7, max: 9, in: ["pair"], spring: 0.7, thread: "vicryl" },
      { id: "gst", name: n("the staple line on the stomach", "胃残端钉线"), path: GS, out: outG, depth: 1.8, max: 1.6, in: ["pair"], open: true, thread: "vicryl" },
      { id: "dst", name: n("the staple line on the duodenum", "十二指肠残端钉线"), path: DS, out: outD, depth: 1.8, max: 1.6, in: ["stump"], open: true, thread: "vicryl" },
    ],
    props: [
      laid("runJ", ["the barbed suture, front wall", "前壁倒刺缝线"], "running", 3.8, JOIN, { out: outJ, n: 11, gauge: 0.36 }), laid("runG", ["the reinforcing suture on the stomach", "胃残端加固缝线"], "running", 3.2, GS, { out: outG, n: 6, gauge: 0.34 }), laid("runD", ["the reinforcing suture on the duodenum", "十二指肠残端加固缝线"], "running", 3.2, DS, { out: outD, n: 6, gauge: 0.34 }),
      laid("hitch", ["the suture that hitches the liver up", "肝脏悬吊线"], "line", 1.5, [[-84, 92, 26], [-62, 62, 4], [-40, 44, 2], [-16, 40, 0], [10, 54, -2], [26, 92, 18]], { mat: "blue" }, true),
    ],
    spots: { loop: [24, 2, 26], cross: add(JOIN[2], [0, 0, 2]), stumpD: DS[2], stumpG: GS[2] },
    lo: [-112, -90, -90], hi: [112, 94, 50], breathes: [0.15, -0.6, 0.6],
  };
}
const arm = (id: string, i: number, en: string, zh: string, dir: V3, cam = false): PropSpec => ({ id, name: n(en, zh), model: "robot-arm", at: [PORTS[i].at[0], PORTS[i].at[1], 24], dir: norm(dir), up: [0, 0, 1], size: 44, args: { length: 150, scope: cam } });
const skin = (): FieldSpec => front({
  ports: PORTS, target: [0, 28], size: 226, mini: { at: [0, 52], len: 60, dir: "y", name: ["the midline cut, 6 cm", "正中切口（6 cm）"] },
  extra: { props: [arm("a0", 0, "the camera arm", "镜头臂", [0.1, -0.9, 0.62], true), arm("a1", 1, "arm 1, on the shared right port", "1号臂（右侧共用孔）", [-0.4, -0.85, 0.6]), arm("a2", 3, "arm 2", "2号臂", [-0.85, 0.4, 0.6]), arm("g0", 0, "the camera arm, docked again", "重新对接的镜头臂", [0.1, -0.9, 0.62], true), arm("g1", 1, "arm 1, on the shared right port", "1号臂（右侧共用孔）", [-0.7, -0.65, 0.6]), arm("g2", 2, "arm 2, on the left", "2号臂（左侧）", [0.7, -0.65, 0.6]), { ...bagOut([0, 52], 34), id: "sackA", name: n("the bag with the adrenal tumour", "装有肾上腺肿瘤的标本袋") }, { ...bagOut([0, 52], 56), id: "sackB", name: n("the bag with the lower stomach", "装有远端胃的标本袋") }] },
});
const vessel = (id: string, a: number, c: number, d: number, first?: Goal["first"], then?: Goal["then"]): Goal[] => [{ do: "clip", tube: id, at: [a, c, d], ...(first ? { first } : {}) }, { do: "divide", tube: id, at: (c + d) / 2, tool: "robot-scissors", ...(then ? { then } : {}) }];
/** The gas is let out before the midline cut opens the belly, the ports are closed at the end. */
const SHUT = closeUp(PORTS, "joins");
const off = (...ids: string[]) => (t: Theatre): void => { for (const id of ids) t.field.show(id, false); };
const calm = (t: Theatre): void => t.body.end("surge");
const surge = (svr: number, hr: number) => (t: Theatre): void => t.body.add({ id: "surge", svr, hr, on: 6, last: 22, off: 16 });
const shines = (t: Theatre, k: number): void => { const f = t.field, U = f.unit; f.wheals.length = 0; for (const q of POINTS) f.wheals.push({ at: q, n: norm([0, 0, 1]), r: 8.5, h: 0.5 * U * k, tint: 2 }); };
op({
  num: 33, field: () => gastric(false),
  also: { nir: () => gastric(true), adrenal, joins, skin, survey: () => malePelvis({}) },
  steps: {
    ports: [
      ...openEntry([12, 14]), ...morePorts(1, 4),
      { do: "look", in: "main", spots: ["liver", "colon", "fundus", "tumour"], say: n("Look round: no fluid, liver and bowel clean. A mass at the antral junction, 4.5 × 3 cm, comes through to the surface, and there are big nodes along the vessels", "探查：无腹水，肝脏、肠管未见转移；胃窦交界处肿物约4.5×3.0 cm，侵及浆膜，沿血管多组淋巴结肿大") },
      { do: "look", in: "survey", spots: ["pouch", "left"], say: n("The pelvis is clean too", "盆腔亦未见转移") },
      { do: "place", in: "skin", prop: "a0", tool: "hand", tol: 6, say: n("Dock the robot over the right flank: camera arm first", "机械臂自右侧对接：先对接镜头臂") }, { do: "place", prop: "a1", tool: "hand", tol: 6 }, { do: "place", prop: "a2", tool: "hand", tol: 6 },
    ],
    "hepatic-flexure": [
      { do: "press", in: "adrenal", label: n("Tell the anaesthetist: near the tumour from now on", "告知麻醉医师：即将接近肿瘤") },
      { do: "eat", region: "reflect", tool: "robot-scissors", share: 0.6 },
      { do: "hold", at: "flexure", tool: "robot-grasper", s: 1.3, of: n("the hepatic flexure: let it fall away downwards", "结肠肝曲：向下推开"), then: (t) => { t.field.vols.get("colon")!.poseGoal = [...DOWN]; } },
      { do: "clear", region: "veils", tool: "robot-bipolar", share: 0.55, first: surge(1.28, 1.12), then: calm, say: n("Stroke the loose tissue off the capsule. Never squeeze the tumour. Watch the pressure", "沿包膜外轻柔分离疏松组织，切勿挤压肿瘤，注意血压") },
    ],
    "adrenal-vessels": [
      { do: "look", spots: ["cavaAt", "rest"], say: n("The vena cava, the short vein into it, and the golden gland below the tumour", "下腔静脉、汇入其中的短静脉，以及肿瘤下方金黄色的正常肾上腺") },
      ...vessel("upper", 0.24, 0.4, 0.66), ...vessel("low", 0.3, 0.44, 0.66),
      // two clips stay on the side of the vena cava, one goes with the tumour
      { do: "clip", tube: "vein", at: [0.28, 0.6, 0.76] }, { do: "divide", tube: "vein", at: 0.44, tool: "robot-scissors", then: (t) => { calm(t); t.body.add({ id: "slack", svr: 0.86, on: 15, last: 40, off: 60 }); } },
      { do: "press", label: n("Vein closed. Read the pressure with the anaesthetist: let fluid run", "静脉已离断：与麻醉医师核对血压，加快补液") },
    ],
    "adrenal-enucleation": [
      { do: "sep", margin: "pheo", tool: "robot-scissors", share: 0.42, first: (t) => { const v = t.field.vols.get("gland")!.spec; v.still = v.critical = false; }, say: n("Follow the capsule between tumour and golden gland, and leave the gland behind", "沿瘤体包膜与金黄色腺体之间分离，保留其余肾上腺") },
      { do: "take", margin: "pheo", tool: "robot-grasper", first: (t) => { t.field.trim("upper", 0.53, 1); t.field.trim("low", 0.55, 1); t.field.trim("vein", 0, 0.44); }, then: (t) => { t.body.give(300); const v = t.field.vols.get("gland")!.spec; v.critical = true; } },
      { do: "place", prop: "bagT", tool: "grasper", tol: 6, say: n("Straight into the bag", "立即装入标本袋"), then: off("bagT") },
      { do: "seal", tool: "robot-seal" },
      { do: "look", spots: ["rest", "bed"], say: n("The rest of the gland is pink and gold, with its own small vessels. Dry", "残余腺体血运良好，创面无渗血") },
    ],
    reposition: [
      { do: "hold", in: "skin", at: "fascia1", tool: "hand", s: 1.4, of: n("the arms: instruments out, every arm undocked, cart back", "机械臂：撤出器械，解除全部对接，移开机械臂车"), then: off("a0", "a1", "a2") },
      { do: "press", label: n("Turned on to his back. Tube, eyes, elbows, heels and the straps that hold him checked again", "改为仰卧位，重新核查气管导管、眼部、肘部、足跟及固定带") },
      { do: "dial", label: n("tilt of the table, head up and feet down", "手术床倾斜角度（头高足低）"), unit: "°", min: 0, max: 40, step: 5, start: 0, ok: [15, 30] },
      { do: "place", prop: "g0", tool: "hand", tol: 6, say: n("Dock again for the stomach: camera first", "为胃手术重新对接：先镜头臂") }, { do: "place", prop: "g1", tool: "hand", tol: 6 }, { do: "place", prop: "g2", tool: "hand", tol: 6 },
    ],
    icg: [
      { do: "place", in: "main", prop: "hitch", tool: "robot-needle", tol: 5, say: n("Sling a suture under the liver and hitch it up", "缝线绕过肝脏下方并向上悬吊"), then: (t) => { t.field.vols.get("liver")!.poseGoal = [0, 5, 0]; } },
      { do: "inject", spots: ["p0", "p1", "p2", "p3", "p4", "p5"], ml: 1.5, tint: 2, swell: 0.7, say: n("Just under the outer coat: 1.5 mL of the dye at each of six points, three on each curve", "于胃大、小弯浆膜下共6点注射吲哚菁绿，每点1.5 mL") },
      { do: "look", in: "nir", spots: ["tumour", "sixAt", "sevenAt", "fourAt"], first: (t) => shines(t, 1), say: n("Switch the light over. The dye has run into the nodes: under the pylorus, along the left gastric artery, by the left gastroepiploic vessels", "切换至荧光模式：吲哚菁绿已引流至幽门下、胃左动脉旁及胃网膜左血管旁淋巴结") },
    ],
    "greater-curve": [
      { do: "eat", in: "main", region: "drape", tool: "harmonic", share: 0.6, first: (t) => { lay(t, "wristB"); } },
      { do: "look", spots: ["flexure"], say: n("Far enough: the splenic flexure is in view", "已达结肠脾曲") },
      ...vessel("lgeA", 0.24, 0.36, 0.54, (t) => { t.go("nir"); off("drape")(t); shines(t, 1); }).map((g, i): Goal => (i ? g : { ...g, in: "nir" })), ...vessel("lgeV", 0.24, 0.36, 0.54),
      { do: "eat", region: "gfour", tool: "harmonic", share: 0.6, say: n("Take station 4sb: follow the glow, and leave none behind", "清扫第4sb组：循荧光切除，勿残留") },
    ],
    pyloric: [
      { do: "clear", in: "main", region: "film", tool: "robot-bipolar", share: 0.55, first: (t) => { off("four")(t); t.field.trim("lgeA", 0.45, 1); t.field.trim("lgeV", 0.45, 1); }, say: n("Bare the pylorus: open the lesser omentum above it", "裸化幽门：打开上方小网膜") },
      ...vessel("rgeV", 0.12, 0.22, 0.38), ...vessel("rgeA", 0.08, 0.16, 0.3),
      { do: "eat", region: "six", tool: "harmonic", share: 0.6 },
      ...vessel("rightGastric", 0.12, 0.3, 0.62), { do: "eat", region: "five", tool: "harmonic", share: 0.6 },
      { do: "staple", tube: "stomach", at: STUMP, say: n("Set the stapler across the duodenum just beyond the pylorus, hold, then fire", "于幽门远侧横跨十二指肠置入闭合器，压榨后击发"), then: ST.part("body", "pylorus", STUMP) },
    ],
    transection: [
      ...vessel("leftV", 0.12, 0.26, 0.48), ...vessel("leftA", 0.12, 0.24, 0.46),
      { do: "eat", region: "seven", tool: "harmonic", share: 0.52 }, { do: "seal", tool: "robot-seal" },
      { do: "staple", tube: "stomach", at: HIGH, say: n("Set the stapler across the body of the stomach, well above the tumour, hold, then fire", "于肿瘤上方足够距离横跨胃体置入闭合器，压榨后击发"), then: ST.part("body", "high", HIGH) },
      { do: "take", margin: "distal", tool: "robot-grasper", first: (t) => { off("tumour", "rgeA", "rgeV", "drape", "high1", "pylorus-1", "wristB")(t); t.field.wheals.length = 0; t.field.trim("rightGastric", 0.5, 1); t.field.trim("leftA", 0.5, 1); t.field.trim("leftV", 0.5, 1); }, say: n("Lift the lower stomach away with its nodes, and bag it", "整块移开远端胃及淋巴结并装入标本袋") },
    ],
    anastomosis: [
      { do: "hold", in: "joins", at: "loop", tool: "robot-grasper", s: 1.5, first: (t) => { const v = t.field.vols.get("loop")!; v.pose = [4, -26, 6]; v.poseGoal = [4, -26, 6]; }, of: n("a loop of upper jejunum: bring it up in front of the colon to the stomach. It reaches without pull", "近端空肠袢：经结肠前上提至残胃，无张力"), then: (t) => { t.field.vols.get("loop")!.poseGoal = [0, 0, 0]; } },
      { do: "stitch", slit: "backrow", n: 6, tool: "robot-needle", first: (t) => { t.field.show("pair"); off("remnant", "loop")(t); }, say: n("Sew the back walls together first, with the barbed suture", "先以倒刺线连续缝合后壁") },
      { do: "cut", slit: "mouth", tool: "robot-scissors", first: (t) => { const s = t.field.slit("backrow"); s.stitches.length = 0; s.sealed = true; }, say: n("Open stomach and jejunum along that line", "沿缝线切开残胃与空肠") }, { do: "open", slit: "mouth", tool: "robot-spread", say: n("Part the edges and look in: pink lining, no bleeding", "撑开切缘检查：黏膜红润，无出血") },
      { do: "stitch", slit: "mouth", n: 9, tool: "robot-needle", say: n("Turn the corner and run the barbed suture along the front wall", "转角后以倒刺线连续缝合前壁"), then: runOn("mouth", "runJ") },
      { do: "stitch", slit: "gst", n: 5, tool: "robot-needle", say: n("Bury the staple line on the stomach", "加固包埋胃残端钉线"), then: runOn("gst", "runG") }, { do: "stitch", slit: "dst", n: 5, tool: "robot-needle", say: n("And the one on the duodenum", "加固包埋十二指肠残端"), then: runOn("dst", "runD") },
    ],
    retrieval: [
      { do: "look", spots: ["cross", "stumpD", "stumpG"], say: n("Join and both stumps: dry, pink, no pull", "检查吻合口及两处残端：无出血，血运好，无张力") }, ...SHUT.slice(0, 1),
      { do: "hold", in: "skin", at: "fascia2", tool: "hand", s: 1.3, of: n("the arms: undock them", "机械臂：解除对接"), then: off("g0", "g1", "g2") },
      { do: "cut", slit: "mini" }, { do: "open", slit: "mini" },
      { do: "place", prop: "sackA", tool: "hand", tol: 6, from: [70, 40, 80], say: n("Out comes the adrenal tumour in its bag", "取出装有肾上腺肿瘤的标本袋"), then: off("sackA") }, { do: "place", prop: "sackB", tool: "hand", tol: 6, from: [70, 40, 80], say: n("Then the stomach in its own bag", "再取出装有远端胃的标本袋"), then: (t) => { off("sackB")(t); t.field.slit("mini").want = 0; } },
    ],
    closure: [{ do: "hold", in: "skin", at: "mini", tool: "needle", s: 2, of: n("the linea alba: close it with a running stitch of absorbable thread", "腹白线：可吸收线连续缝合关闭") }, { do: "stitch", slit: "mini", n: 6 }, { do: "inject", spots: ["mini", "fascia2", "fascia4"], ml: 15, say: n("Local anaesthetic into the wounds", "切口局部浸润麻醉") }, ...SHUT.slice(1)],
  },
  hazards: { "squeeze-tumour": { hurts: ["gland"] }, "turn-docked": { notes: ["setting"] } },
  synthetic: ["the table tilted head up, 15 to 30 degrees, for the stomach: the report prints head down and feet up 30 degrees, the reverse of the usual position and possibly a slip", "port sizes and places apart from the two shared ports, gas pressure 12 to 14 mmHg", "the side the robot is docked from", "size of the adrenal tumour as drawn, and its three vessels: a short vein to the vena cava, one artery from above and one from below", "arteries clipped before the vein; two clips left on the side of the vena cava; fluid given once the vein is closed", "how far the blood pressure rises while the capsule is freed and falls after the vein is closed", "where the six points of dye lie on the two curves", "nodes on the vessels drawn so that the dye reaches 4sb, 6, 7 and the suprapyloric group", "right gastroepiploic, right gastric and left gastric vessels each closed with three clips", "suprapyloric nodes taken with the right gastric artery", "stapler for the duodenum and the stomach", "loop brought up in front of the colon, back wall sewn before the openings are made", "both specimens through the one 6 cm cut, linea alba closed with a running absorbable stitch", "gas let out before the midline cut"],
});
