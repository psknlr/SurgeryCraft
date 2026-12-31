/** 113 · A grape-like tumour inside a small child's bile duct, taken out by robot: a limb of jejunum made outside the navel, the duct opened and the tumour stripped out whole, the wide duct cut away, and the hepatic duct joined to the limb. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { noise3 } from "../core/noise.ts";
import { blend, both, cut, ellipsoid, grow, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import { add, clamp, Curve, dot, lerp3, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import { closeUp, dome, falciform, fan, front, gallbladder, laid, land, liver, morePorts, openEntry, patches, scope, wave, type PortAt } from "../fields/lap.ts";
import { froth, lay, mop } from "../fields/lap2.ts";
import { abdomen, bileJoin, bileJoinGoals } from "../fields/organs.ts";
import { colon } from "../fields/parts.ts";
import { n, op } from "./book.ts";

addTissue("botryoid", "cyst", { a: [0.46, 0.235, 0.205], b: [0.66, 0.44, 0.375], c: [0.46, 0.03, 0.045], under: [0.8, 0.42, 0.34], thin: 0.75, size: 3.4, vessels: 1, sheet: 7, relief: [0.03, 0.03, 0.01], rough: 0.13, wet: 1, kPa: 5, ooze: 4 });
addTissue("child-duct", "gallbladder", { a: [0.30, 0.255, 0.125], b: [0.45, 0.375, 0.205], c: [0.44, 0.05, 0.05], under: [0.6, 0.45, 0.16], thin: 0.45, size: 6, vessels: 1, sheet: 15, relief: [0.05, 0.03, 0.01], rough: 0.28, wet: 1, kPa: 22, ooze: 2 });

const PORTS: PortAt[] = [
  { at: [0, 0], mm: 8, name: ["camera at the navel", "脐部镜头孔"] },
  { at: [42, 26], mm: 8, name: ["left upper (arm 1)", "左上腹（1号臂）"] },
  { at: [-44, 28], mm: 8, name: ["right upper (arm 2)", "右上腹（2号臂）"] },
  { at: [-56, -4], mm: 5, name: ["assistant, right middle", "右中腹助手孔"] },
];
const arm = (id: string, i: number, en: string, zh: string, dir: V3, cam = false): PropSpec => ({ id, name: n(en, zh), model: "robot-arm", at: [PORTS[i].at[0], PORTS[i].at[1], 24], dir: norm(dir), up: [0, 0, 1], size: 40, args: { length: 130, scope: cam } });
/* ---------------- under the liver: her right side is on the left of the picture ---------------- */
const EYE: V3 = [10, -8, 78], TO: V3 = [-6, -7, -34];
const DUCT: V3[] = [[2, 15, -41], [0, 6, -36], [-3, -7, -29], [-5, -21, -27], [-8, -34, -31], [-11, -43, -37]], dr = (u: number): number => 4.8 + 8.3 * smooth(0, 0.28, u) - 8.6 * smooth(0.66, 0.98, u);
const OUT = rough(tube(DUCT, dr), 0.5, 8, 3), INNER = grow(OUT, -1.9), LINE = new Curve(DUCT, 8);
/** Grapes: many round lobules on a common stalk, packed into the duct. */
const GRAPES: Sdf = (() => { const s: Sdf[] = [tube(DUCT.slice(1, 5), (u) => 3.4 + 2.6 * Math.sin(u * 3.1))]; for (let i = 0; i < 150; i++) { const u = 0.13 + 0.68 * ((i * 0.618034) % 1), q = LINE.at(u), a = i * 2.6026, r = Math.min(1.9 + 2.4 * Math.abs(noise3(i * 1.9, 4, 2)), dr(u) * 0.36), k = Math.max(1, dr(u) - 1.7 - r - 1.5 * Math.abs(noise3(i, 2, 1))); s.push(ellipsoid(add(q, [Math.cos(a) * k, 1.5 * noise3(i, 9, 9), Math.sin(a) * k]), [r, r * (1 + 0.25 * noise3(i, 1, 7)), r])); } return union(...s); })();
const TUM: Sdf = (x, y, z) => Math.max(GRAPES(x, y, z), INNER(x, y, z) - 0.7);
const FRONT = [0.1, 0.2, 0.32, 0.44, 0.56, 0.68, 0.79].map((u): V3 => { const q = LINE.at(u); return land(OUT, [q[0] + 1.5, q[1], 30], [0, 0, -1]); });
const UP: V3[] = [[0.5, 9, -38], [2.5, 16, -41.5], [4, 23, -45], [5, 30, -50]], LOW: V3[] = [[-8.5, -36, -32], [-10.5, -42, -36], [-12.5, -48, -41], [-14, -58, -48]];
const CART: V3[] = wave([[9, 12, -39], [2, 17, -34], [-9, 18, -31], [-20, 17, -28]], 0.5, 3), CYST: V3[] = wave([[-26, 9, -29], [-20, 4, -29], [-14, 1, -30], [-8, 0, -31]], 0.6, 5);
const LIFT: V3 = [-5, 9, 3];
function field(): FieldSpec {
  const back = dome({ c: [0, 0, 8], r: [98, 78, 82], lo: [-98, -84, -82], hi: [98, 84, 62], h: 2.5, thick: 7, still: true }), L = cut(liver({ at: [-6, 57, -14], k: 0.86, big: 1.15 }), union(tube([...UP, [6, 38, -56]], 4.6), back.solid)), gb = gallbladder([-46, 18, 6], [-25, 9, -28], 8.5);
  const duo = rough(tube([[66, -30, -14], [44, -42, -14], [18, -52, -18], [-10, -56, -26], [-28, -60, -34], [-34, -78, -40]], (u) => 11.5 - 1.5 * u + 0.6 * Math.sin(u * 30)), 0.7, 11, 4), col = colon([[-92, -52, 4], [-62, -66, 10], [-24, -72, 14], [22, -70, 14], [62, -58, 8], [94, -44, -6]], 11, 6);
  const art: V3[] = wave([[26, -36, -36], [15, -24, -30], [12, -8, -31], [11, 8, -37], [13, 22, -46]], 0.7, 4), pv: V3[] = [[2, -58, -52], [3, -30, -50], [4, 0, -52], [5, 24, -58]], keep = union(tube(art, 2.6), tube(CYST, 2.2));
  const film = cut(cut(rough((x, y, z) => Math.max(OUT(x, y, z) - 2.8 - 0.8 * noise3(x / 6, y / 6, 2), -40 - z, y - 13), 0.4, 4, 5), grow(OUT, 0.35)), union(keep, grow(L, 0.3))), F: Sdf = (x, y, z) => film(x, y, z) - 1;
  const lig = cut(blend(4, tube([[14, 12, -42], [11, -10, -33], [14, -34, -32], [20, -50, -30]], (u) => 6.5 + 2 * u), tube(pv, 7)), union(grow(OUT, 0.8), union(tube(art, 1.1), grow(duo, 0)))), bed: Sdf = (x, y, z) => { const g = gb(x, y, z), q = clamp((x + 46) / 21, 0, 1), side = 0.1 * (x + 46 - 21 * q) + 0.8 * (y - 18 + 9 * q) - 0.5 * (z - 6 + 34 * q); return Math.max(g - 2 - 0.9 * noise3(x / 4, y / 4, z / 4), 0.35 - g, 1.5 - side, 0.4 - L(x, y, z)); };
  const stuck = cut(froth((x, y, z) => Math.max(INNER(x, y, z), 0.25 - TUM(x, y, z)), -0.02, [3, 3, 3], 5), (x, y, z) => -z - 47);
  const mesoS = cut(fan([[-70, -36, -20], [-30, -42, -24], [10, -40, -14], [50, -34, -8]], [[-70, -60, 0], [-26, -66, 6], [20, -64, 6], [60, -54, 0]], 2, 4, { lumps: 0.7, seed: 8, sag: [0, 0, 3] }), union(grow(duo, 0.5), grow(col.solid, -1.5)));
  const LIMB: V3[] = [[36, -66, 2], [34, -46, 6], [28, -26, -2], [16, -6, -10], [4, 6, -20], [-6, 10, -26]], limb = rough(tube(LIMB, 7.6), 0.5, 9, 2), low0: V3 = [16, 33, -40], ringFat = falciform([low0, [15, 42, -29], [14, 50, -18], [13, 62, -13]], [[24, 64, 22], [21, 72, 18], [18, 79, 12], [15, 86, 0]], 4);
  const BIT = land(L, [-24, -40, 0], [0, 1, 0]), bitR: V3 = [5.5, 4.5, 6];
  const all = (id: string, vol: VolSpec, region: Sdf, name: [string, string]): NonNullable<FieldSpec["regions"]> => ({ [id]: { in: id, region, lo: vol.lo, hi: vol.hi, name: n(...name) } });
  const V = {
    film: { id: "film", name: n("the membrane in front of the duct", "胆管前方膜状组织"), solid: film, lo: [-24, -48, -42], hi: [18, 16, -8], h: 1, layers: [{ kind: "omentum", in: patches(9, 0.14, 3) }, { kind: "thinPeritoneum" }] } as VolSpec,
    bed: { id: "bed", name: n("the loose layer between gallbladder and liver", "胆囊床疏松层"), solid: bed, lo: [-60, 0, -42], hi: [-14, 34, 18], h: 1.2, loose: true, still: true, layers: [{ kind: "omentum", in: patches(9, 0.05, 3) }, { kind: "adhesion" }] } as VolSpec,
    stuck: { id: "stuck", name: n("where the tumour sticks to the wall", "肿瘤与胆管壁粘连处"), solid: stuck, lo: [-24, -44, -46], hi: [14, 14, -12], h: 0.9, loose: true, still: true, layers: [{ kind: "cobweb" }] } as VolSpec,
  };
  return {
    ...scope(EYE, TO, 88, [0.1, -0.95, 0.2]),
    volumes: [
      { ...back.spec, name: n("the back wall", "后腹壁"), layers: [{ kind: "fatVeil", in: patches(20, 0.02, 3) }, { kind: "thinPeritoneum" }] },
      { id: "liver", name: n("the liver, lifted", "向上悬吊的肝脏"), solid: L, lo: [-92, 2, -86], hi: [82, 82, 12], h: 1.9, moves: 0.5, critical: true, still: true, layers: [{ kind: "hepar", to: 1.5 }, { kind: "liverRaw" }] },
      { id: "gall", name: n("the gallbladder", "胆囊"), solid: cut(gb, grow(L, -1)), lo: [-60, 0, -42], hi: [-14, 34, 18], h: 1.15, critical: true, still: true, layers: [{ kind: "gall" }] },
      { id: "ligament", name: n("the hepatoduodenal ligament", "肝十二指肠韧带"), solid: lig, lo: [-10, -62, -64], hi: [32, 26, -20], h: 1.4, critical: true, still: true, layers: [{ kind: "omentum", in: patches(10, 0.18, 7) }, { kind: "thinPeritoneum" }] },
      { id: "duct", name: n("the bile duct, widened by the tumour", "扩张的胆总管"), solid: cut(OUT, INNER), lo: [-24, -50, -50], hi: [18, 22, -10], h: 0.85, critical: true, layers: [{ kind: "mucosa", in: grow(INNER, 0.7) }, { kind: "child-duct" }] },
      { id: "tumour", name: n("the grape-like tumour", "葡萄串样肿瘤"), solid: TUM, lo: [-24, -44, -46], hi: [14, 14, -10], h: 0.8, critical: true, still: true, layers: [{ kind: "botryoid" }] },
      V.film, V.bed, V.stuck,
      { id: "duo", name: n("the duodenum", "十二指肠"), solid: duo, lo: [-50, -82, -54], hi: [80, -16, 2], h: 1.8, critical: true, layers: [{ kind: "belly", to: 2.4 }, { kind: "mucosa" }] },
      { id: "mesocolon", name: n("the transverse mesocolon", "横结肠系膜"), solid: mesoS, lo: [-74, -70, -34], hi: [66, -30, 12], h: 1.4, layers: [{ kind: "omentum", in: patches(13, 0.12, 4) }, { kind: "thinPeritoneum" }] },
      { id: "colon", name: n("the transverse colon", "横结肠"), solid: col.solid, lo: [-94, -84, -18], hi: [94, -32, 30], h: 2.3, critical: true, layers: [{ kind: "serosa", to: 2 }, { kind: "mucosa" }] },
      { id: "round", name: n("the round ligament", "肝圆韧带"), solid: cut(cut(ringFat, grow(L, -1)), back.solid), lo: [6, 24, -48], hi: [32, 90, 28], h: 1.5, layers: [{ kind: "omentum", in: patches(12, 0.1, 2) }, { kind: "thinPeritoneum" }] },
      { id: "limb", name: n("the jejunal limb", "空肠胆支"), solid: limb, lo: [-18, -76, -38], hi: [48, 22, 18], h: 1.3, hidden: true, critical: true, layers: [{ kind: "serosa", to: 2.2 }, { kind: "mucosa" }] },
    ],
    tubes: [
      { id: "upper", name: n("the common hepatic duct", "肝总管"), kind: "child-duct", pts: UP, r: 4.2, flow: "bile" }, { id: "lower", name: n("the bile duct where it narrows", "胆总管远端狭窄段"), kind: "child-duct", pts: LOW, r: (u) => 3.7 - 0.7 * u, flow: "bile" },
      { id: "rhd", name: n("the right hepatic duct", "右肝管"), kind: "child-duct", pts: [[4.5, 26, -47], [-2, 32, -52], [-12, 36, -56], [-24, 40, -62]], r: 2.6, flow: "bile", critical: true }, { id: "lhd", name: n("the left hepatic duct", "左肝管"), kind: "child-duct", pts: [[4.5, 26, -47], [12, 32, -50], [22, 35, -53], [36, 38, -58]], r: 2.6, flow: "bile", critical: true },
      { id: "cysticA", name: n("the cystic artery", "胆囊动脉"), kind: "bigArtery", pts: CART, r: 1, flow: "artery" }, { id: "cystic", name: n("the cystic duct", "胆囊管"), kind: "gall", pts: CYST, r: 1.7, flow: "bile", critical: true },
      { id: "artery", name: n("the hepatic artery", "肝动脉"), kind: "bigArtery", pts: art, r: 1.7, flow: "artery", critical: true },
    ],
    slits: [
      { id: "choledoch", name: n("the front wall of the duct", "胆总管前壁"), path: FRONT, out: [0.12, 0, 1], depth: 2.6, max: 17, in: ["duct"], spring: 0.3 },
      { id: "window", name: n("the window in the mesocolon round the limb", "横结肠系膜裂孔"), path: [[24.5, -44], [26, -49], [27, -54]].map(([x, y]): V3 => land(mesoS, [x, y, 40], [0, 0, -1])), out: [0, 0.4, 1], depth: 1.2, max: 2.4, in: ["mesocolon"], open: true, thread: "vicryl" },
    ],
    regions: {
      ...all("film", V.film, F, ["the membrane, downwards and to both sides", "胆管前方膜状组织，向下及两侧分离"]), ...all("bed", V.bed, () => -9, ["the layer between gallbladder and liver", "胆囊与胆囊床之间层面"]),
      ...all("stuck", V.stuck, () => -9, ["between the tumour and the wall, all the way round", "肿瘤与胆管壁之间，环周剥离"]),
    },
    margins: [
      { id: "grapes", in: "tumour", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [[-4, -12, -18]], name: n("the tumour, whole", "完整肿瘤") }, { id: "tubeout", in: "duct", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [LINE.at(0.5)], name: n("the widened duct", "扩张的胆总管") },
      { id: "sac", in: "gall", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [[-40, 14, 4]], name: n("the gallbladder", "胆囊") }, { id: "bit", in: "liver", region: ellipsoid(BIT, bitR), lo: sub(BIT, add(bitR, [2, 2, 2])), hi: add(BIT, add(bitR, [2, 2, 2])), width: 1.6, name: n("a small piece of the liver's edge", "肝缘小块组织") },
    ],
    props: [
      laid("hitchA", ["the stitch that lifts the gallbladder", "悬吊胆囊的缝线"], "line", 0.42, [[-49, 26, 9], [-50, 34, 16], [-53, 52, 26], [-56, 70, 32]], { mat: "blue" }), laid("hitchB", ["the stitch that lifts the round ligament", "悬吊肝圆韧带的缝线"], "line", 0.42, [lerp3(low0, [24, 64, 22], 0.2), add(lerp3(low0, [24, 64, 22], 0.22), [5, -1, 6]), [26, 38, -8], [32, 60, 10]], { mat: "blue" }),
      { id: "bag", name: n("the specimen bag", "标本袋"), model: "bag", at: [-40, -34, 8], dir: [0.2, 0.35, 0.9], size: 44 },
      { id: "bagD", name: n("the bag for the duct", "胆管标本袋"), model: "bag", at: [-40, -34, 8], dir: [0.2, 0.35, 0.9], size: 52 },
      laid("drain", ["the drain by the join", "吻合口旁引流管"], "line", 1.9, [[-70, -22, 16], [-54, -14, -4], [-36, -4, -26], [-18, 4, -40], [0, 6, -46]], { mat: "white", stripe: "blue", holes: 10 }),
    ],
    spots: { ductAt: land(OUT, [-3, -12, 30], [0, 0, -1]), fundus: [-49, 19, 14], roundAt: add(lerp3(low0, [24, 64, 22], 0.2), [0, -2, 4]), inside: [-4, -12, -14], fork: [4.5, 25, -43], hilum: [2, 10, -38], limbAt: [2, 8, -14], bitAt: BIT },
    lo: [-86, -78, -78], hi: [86, 76, 50], breathes: [0.15, -0.8, 0.7],
  };
}
/* ---------------- the loop of jejunum, outside the navel ---------------- */
const J: V3[] = [[-7, -2, -14], [-8, -1, 8], [-24, 6, 17], [-44, 24, 15], [-30, 48, 14], [2, 54, 14], [32, 46, 14], [44, 24, 15], [26, 6, 17], [9, 0, 8], [7, -1, -14]], jr = (u: number): number => 7 * (1 + 0.05 * Math.sin(u * 43));
const ROUX: V3[] = [[24, 52, 14], [2, 54, 14], [-30, 48, 14], [-44, 24, 15], [-24, 6, 17], [-8, -1, 8], [-7, -2, -14]], SHORT: V3[] = [[7, -1, -14], [9, 0, 8], [24, 7, 17], [26, 22, 16], [6, 29, 15], [-18, 27, 15], [-40, 26, 15]];
function outside(): FieldSpec & { top: (x: number, y: number) => number } {
  const jej = tube(J, jr), roux = tube(ROUX, jr), end = tube(SHORT, 6.6), joined = rough(blend(2.6, roux, end), 0.45, 9, 3), root: V3[] = [[-5, 5, 4], [-3, 7, 9], [0, 9, 10], [3, 7, 9], [5, 5, 4]];
  const meso = cut(fan(J.slice(2, 9).map((q): V3 => [q[0] * 0.9, q[1] * 0.92 + 1, q[2] - 2]), root, 2, 8, { lumps: 0.8, seed: 7, sag: [0, 0, -1] }), grow(jej, -1.2)), mesoB = cut(fan(ROUX.slice(0, 5).map((q): V3 => [q[0] * 0.92, q[1] * 0.93, q[2] - 3]), root, 1.9, 7, { lumps: 0.8, seed: 7, sag: [0, 0, -1] }), grow(joined, -1.2));
  const cleft: V3[] = [[6, 36, 13], [9, 42, 13], [12, 47, 13]], DEF: V3[] = cleft.map((q) => land(mesoB, [q[0], q[1] - 1, 50], [0, 0, -1]));
  const s = abdomen({ path: [[-13, 0], [-7, 0], [0, 0], [7, 0], [13, 0]].map(([x]) => [x, 1 + 0.02 * x * x] as [number, number]), name: ["the cut in the navel", "脐部切口"], fat: 8, size: 112, w: 190, h: 156, target: [0, 22], see: 124, max: 20, bulge: 6, thread: "vicryl", extra: {
    volumes: [
      { id: "meso", name: n("its mesentery", "空肠系膜"), solid: meso, lo: [-46, -2, 2], hi: [46, 56, 22], h: 1.3, layers: [{ kind: "omentum", in: patches(9, 0.1, 4) }, { kind: "thinPeritoneum" }] },
      { id: "mesoB", name: n("the mesentery of the limb", "胆支系膜"), solid: mesoB, lo: [-46, -2, 2], hi: [40, 56, 22], h: 1.3, hidden: true, layers: [{ kind: "omentum", in: patches(9, 0.1, 4) }, { kind: "thinPeritoneum" }] },
      { id: "joined", name: n("the limb with the bowel joined to its side", "胆支及空肠端侧吻合口"), solid: joined, lo: [-56, -12, -24], hi: [36, 66, 27], h: 1.15, hidden: true, critical: true, layers: [{ kind: "serosa", to: 1.9 }, { kind: "mucosa" }] },
    ],
    tubes: [{ id: "jejunum", name: n("the jejunum", "空肠"), kind: "serosa", pts: J, r: jr, flow: "bowel" }, ...[[[-1, 9, 11], [-14, 22, 13], [-26, 36, 14]], [[0, 10, 11], [0, 28, 13], [0, 46, 14]], [[1, 9, 11], [15, 22, 13], [27, 36, 14]]].map((pts, i) => ({ id: `arc${i}`, name: n(`jejunal vessel ${i + 1}`, `空肠血管${i + 1}`), kind: "bigArtery", pts: pts as V3[], r: 0.9, flow: "artery" as const }))],
    slits: [
      { id: "blind", name: n("the end of the limb, to be closed", "胆支断端"), path: [[29.5, 58, 14], [30.6, 55, 19], [31, 52, 20.5], [30.6, 49, 19]].map((q) => land(joined, [q[0] + 12, q[1], q[2]], [-1, 0, 0])), out: [1, 0, 0.6], depth: 1.4, max: 2, in: ["joined"], open: true, thread: "vicryl" },
      { id: "foot", name: n("the join, end to side", "空肠端侧吻合口"), path: [[-34.5, 19.5], [-32.5, 23], [-32, 27], [-32.5, 30.5], [-34.5, 34]].map(([x, y]): V3 => land(joined, [x, y, 60], [0, 0, -1])), out: [0.15, 0, 1], depth: 2.4, max: 3.4, in: ["joined"], open: true, thread: "vicryl" },
      { id: "defect", name: n("the gap in the mesentery", "系膜裂孔"), path: DEF, out: [0, 0, 1], depth: 1.4, max: 3.2, in: ["mesoB"], open: true, thread: "vicryl" },
    ],
    regions: { nick: { in: "meso", region: (x, y) => Math.max(Math.abs(x - 9 - 0.12 * (y - 40)) - 2.6, 26 - y), lo: [0, 24, 2], hi: [20, 56, 22], name: n("the mesentery at the mark", "标记处系膜") } },
    spots: { mark: [6, 54, 21], jj: [-34, 27, 22], end: [30, 53, 16], loop: [-2, 0, 8] },
  } });
  return s;
}
/* ---------------- the join at the hilum ---------------- */
function join(): FieldSpec {
  const f = bileJoin({ r: 5.6, wide: 7.6, thread: "prolene" });
  f.margins = [{ id: "trim", in: "stump", region: (_x, y, z) => y - 12.2 + 0.35 * (z + 9), lo: [-22, 2, -22], hi: [22, 20, 2], width: 1.5, name: n("the ragged rim of the hepatic duct", "肝总管断缘") }];
  f.props = [];
  f.slits = f.slits!.map((q) => (q.id === "back" ? { ...q, depth: 0.9, max: 1.1 } : q));
  const LV: VolSpec = { ...f.volumes.find((v) => v.id === "liver")! };
  f.volumes = f.volumes.map((v) => (v.id === "liver" ? { ...LV, layers: [{ kind: "hepar" }] } : v.id === "back" ? { ...v, layers: [{ kind: "fatVeil", in: patches(20, 0, 3) }, { kind: "thinPeritoneum" }] } : { ...v, layers: v.layers.map((l) => (l.kind === "gut" ? { ...l, kind: "serosa" } : l.kind === "caul" ? { ...l, kind: "omentum" } : l.kind === "bileduct" ? { ...l, kind: "child-duct" } : l)) }));
  return { ...f, ...scope([6, -8, 66], [0, 6, -14], 74, [0.1, -0.95, 0.2]) };
}
/* ---------------- goals ---------------- */
const free = (t: Theatre, id: string): void => { const v = t.field.vols.get(id)!.spec; v.still = v.critical = false; };
const clipCut = (tube: string, a: number, b: number, c: number, o: { first?: Goal["first"]; say?: Goal["say"] } = {}): Goal[] => [{ do: "clip", tube, at: [a, b], ...(o.first ? { first: o.first } : {}), ...(o.say ? { say: o.say } : {}) }, { do: "divide", tube, at: c, tool: "robot-scissors" }];
const undock = (t: Theatre): void => { for (const id of ["armC", "armL", "armR"]) t.field.show(id, false); };
op({
  num: 113, field,
  also: {
    outside, join,
    skin: () => front({ ports: PORTS, target: [0, 10], size: 166, fat: 8, extra: { props: [{ id: "sack", name: n("the bag with the specimen", "装有标本的标本袋"), model: "sack", at: [0, 0, 50], dir: [0.12, -0.2, 1], up: [0, 1, 0], size: 34 }, arm("armC", 0, "the camera arm", "镜头臂", [0.05, -0.9, 0.62], true), arm("armL", 1, "arm 1", "1号臂", [0.75, -0.4, 0.62]), arm("armR", 2, "arm 2", "2号臂", [-0.75, -0.4, 0.62])] } }),
  },
  steps: {
    access: [openEntry([8, 10])[0], { do: "place", prop: "trocar0", tool: "trocar", tol: 5, say: n("8 mm port for the camera through the navel", "经脐置入8 mm镜头套管") }, ...openEntry([8, 10]).slice(2)],
    ports: [
      ...morePorts(1, 3), { do: "place", prop: "armC", tool: "hand", tol: 6, say: n("Dock the robot over the child's head: camera arm, then arms 1 and 2", "机械臂对接：先镜头臂，再1、2号臂") }, { do: "place", prop: "armL", tool: "hand", tol: 6 }, { do: "place", prop: "armR", tool: "hand", tol: 6 },
    ],
    explore: [{ do: "look", in: "main", spots: ["ductAt", "fundus", "hilum"], say: n("The bile duct is swollen by something solid inside it: 2.5 by 2.5 by 5 cm", "肝门部胆总管增粗，腔内实性占位，约2.5 cm×2.5 cm×5 cm") }],
    jejunojejunostomy: [
      { do: "cut", in: "outside", slit: "wound", first: (t) => { const f = t.field; for (const id of ["jejunum", "meso", "arc0", "arc1", "arc2"]) f.show(id, false); }, say: n("Camera out. Widen the cut in the navel", "退出镜头，扩大脐部切口") }, { do: "open", slit: "wound" },
      { do: "hold", at: "loop", tool: "bowel-lift", s: 1.6, of: n("the marked loop, 15 cm from the ligament of Treitz: bring it out", "距屈氏韧带15 cm处标记的空肠袢：提出腹腔外"), then: (t) => { for (const id of ["jejunum", "meso", "arc0", "arc1", "arc2"]) t.field.show(id); } },
      { do: "eat", region: "nick", tool: "bovie", share: 0.5 },
      { do: "staple", tube: "jejunum", at: 0.555, say: n("Divide the bowel at the mark", "于标记处离断空肠") },
      { do: "stitch", slit: "blind", n: 3, first: (t) => { const f = t.field; for (const id of ["jejunum", "meso", "arc0", "arc1", "arc2"]) f.show(id, false); f.show("joined"); f.show("mesoB"); mop(t); }, say: n("Close the lower end: this will be the limb for the bile duct", "关闭远断端，作为胆支") },
      { do: "stitch", slit: "foot", n: 6, say: n("Sew the upper end into the side of the limb, 15 cm below its closed end", "近断端与距胆支盲端15 cm处空肠行端侧吻合") },
      { do: "look", spots: ["jj", "end"], say: n("The join is open: no narrowing, no leak", "吻合口通畅，无狭窄及渗漏") },
      { do: "stitch", slit: "defect", n: 3, say: n("Close the gap in the mesentery", "关闭系膜裂孔") },
      { do: "hold", at: "loop", tool: "bowel-hand", s: 1.4, of: n("the bowel: feed it back into the belly", "肠管：还纳腹腔"), then: (t) => { for (const id of ["joined", "mesoB"]) t.field.show(id, false); t.field.slit("wound").want = 6; } },
      { do: "hold", in: "main", at: "limbAt", tool: "robot-grasper", s: 1.6, of: n("the closed end of the limb: draw it up behind the colon, no twist", "胆支盲端：经横结肠后上提，无扭转"), then: (t) => { const v = t.field.vols.get("limb")!; v.pose = [16, -48, 4]; v.poseGoal = [16, -30, 6]; t.field.show("limb"); } },
    ],
    hilum: [
      { do: "hold", at: "fundus", tool: "robot-needle", s: 1.4, of: n("the gallbladder: a stitch through the belly wall to hang it up", "胆囊底：经腹壁缝线悬吊"), then: (t) => { lay(t, "hitchA"); } },
      { do: "hold", at: "roundAt", tool: "robot-needle", s: 1.4, of: n("the round ligament: another, and the liver lifts", "肝圆韧带：同法悬吊，抬起肝脏显露肝门"), then: (t) => lay(t, "hitchB") },
      ...clipCut("cysticA", 0.42, 0.7, 0.56, { say: n("The cystic artery: two clips, then cut", "胆囊动脉：两端夹闭后离断") }),
      { do: "eat", region: "bed", tool: "robot-scissors", share: 0.45, first: (t) => { t.field.vols.get("bed")!.spec.still = false; }, say: n("Free the gallbladder down to the duct. Leave it hanging on", "游离胆囊至胆总管，暂不离断") },
    ],
    choledochotomy: [
      { do: "eat", region: "film", tool: "robot-scissors", share: 0.5, first: (t) => { t.field.vols.get("bed")!.spec.still = true; } },
      { do: "look", spots: ["ductAt"], s: 1.2, say: n("The tumour is inside and stuck to the wall. Leave the duct shut: it comes out in one piece", "肿瘤在管腔内并与管壁粘连。不要切开胆管，稍后整段切除") },
      { do: "sep", margin: "bit", tool: "robot-scissors", share: 0.4, first: (t) => free(t, "liver"), say: n("A small piece from the edge of the liver", "切取肝缘小块组织") }, { do: "take", margin: "bit", tool: "robot-grasper", then: (t) => { const v = t.field.vols.get("liver")!.spec; v.still = v.critical = true; } }, { do: "seal", tool: "robot-seal" },
      { do: "place", prop: "bag", tool: "grasper", tol: 5, say: n("The liver sample into a bag of its own", "肝组织单独装入标本袋"), then: (t) => t.field.show("bag", false) },
    ],
    "duct-excision": [
      ...clipCut("lower", 0.34, 0.62, 0.48, { say: n("Follow the duct down to where it is narrow and clean. Clip it there and divide", "向远端游离至胆管变细、无肿瘤处，夹闭后离断") }),
      { do: "look", spots: ["fork", "hilum"], s: 1.1, say: n("Right and left hepatic ducts both open, no extra duct on the right. Only now divide", "确认左右肝管通畅、无右副肝管，方可离断") },
      { do: "clip", tube: "upper", at: [0.24], say: n("One clip on the tumour side first, so that nothing spills when the duct is cut", "先在瘤侧夹闭一枚，离断时避免内容物外溢") },
      { do: "divide", tube: "upper", at: 0.42, tool: "robot-scissors", say: n("Divide at the common hepatic duct", "于肝总管处离断") },
      { do: "take", margin: "tubeout", tool: "robot-grasper", first: (t) => { const f = t.field; f.show("tumour", false); f.show("stuck", false); free(t, "duct"); free(t, "gall"); f.trim("upper", 0, 0.42); f.trim("lower", 0, 0.48); f.trim("cysticA", 0.56, 1); f.show("cystic", false); f.show("film", false); f.show("hitchA", false); }, say: n("Lift the duct away, still shut, with the tumour inside and the gallbladder on it", "将未切开的含瘤胆管连同胆囊整段取下"), then: (t) => { t.field.free(t.field.margins.get("sac")!); t.toss("sac"); t.field.show("bed", false); t.body.lose(4); } },
      { do: "place", prop: "bagD", tool: "grasper", tol: 5, say: n("Straight into the bag, unopened", "不切开，立即装入标本袋"), then: (t) => t.field.show("bagD", false) },
      { do: "press", label: n("Both cut ends of the duct to frozen section: no tumour seen", "胆管两端切缘送冰冻病理：未见肿瘤") },
      { do: "sep", in: "join", margin: "trim", tool: "robot-scissors", share: 0.4, first: (t) => free(t, "stump"), say: n("Trim the end of the hepatic duct into a trumpet", "修整肝总管断端呈喇叭口状") }, { do: "take", margin: "trim", tool: "robot-grasper", then: (t) => { t.field.vols.get("stump")!.spec.critical = true; } },
    ],
    hepaticojejunostomy: [
      ...bileJoinGoals("join", { back: 6, front: 7, say: n("Then the front, one running suture all the way", "再以同一缝线连续缝合前壁") }).map((g, i) => (i === 0 ? { ...g, tool: "robot-scissors", say: n("Open the limb for 1.5 cm, 1 cm from its closed end", "距胆支盲端约1 cm处纵行切开肠壁约1.5 cm") } as Goal : g.do === "stitch" ? { ...g, tool: "robot-needle" } as Goal : g)),
      { do: "stitch", in: "main", slit: "window", n: 3, tool: "robot-needle", first: (t) => { t.field.vols.get("limb")!.poseGoal = [5, 2, -9]; t.field.close("upper", 0.47, "tie"); }, say: n("Close the window in the mesocolon round the limb", "关闭胆支穿过处的横结肠系膜裂孔") },
    ],
    retrieval: [
      { do: "place", in: "skin", prop: "sack", tool: "hand", tol: 6, first: (t) => { undock(t); t.field.show("trocar0", false); }, say: n("Bring the bag out through the navel, whole, and send it to pathology", "经脐部切口完整取出标本袋，送病理检查"), then: (t) => t.field.show("sack", false) },
    ],
    washout: [
      { do: "wash", in: "main", at: "hilum", ml: 300, of: n("the hilum with warm saline", "以温生理盐水冲洗肝门区") }, { do: "dry" },
      { do: "look", spots: ["hilum"], s: 1, say: n("No blood, no bile", "无活动性出血，无胆漏") }, { do: "place", prop: "drain", tool: "robot-grasper", tol: 5 },
    ],
    closure: [
      { ...closeUp([], "main")[0], start: 9 } as Goal,
      { do: "hold", in: "skin", at: "fascia0", tool: "needle", s: 1.4, first: (t) => t.field.show("trocar0", false), of: n("the fascia of the widened cut in the navel: close it with a deep stitch", "扩大的脐部切口深面筋膜：深部缝合关闭") },
      ...closeUp(PORTS, "main").slice(1),
    ],
  },
  hazards: { piecemeal: { hurts: ["tumour"] }, "blind-hilar-division": { hurts: ["rhd", "lhd"] } },
  synthetic: ["where the ports sit in millimetres on a small child", "gas pressure 8 to 10 mmHg", "bowel divided with a stapler outside the navel, three stitches for its end, six for the join, three for the mesentery", "how cystic duct and artery lie, two clips on the artery", "size of the piece of liver, about 1 cm", "six bites behind and seven in front for the bile duct join, three for the mesocolon", "300 mL of saline for the washout; where the drain lies", "the robot stands at the child's head", "the gallbladder goes out with the duct", "the duct taken out unopened with the tumour inside, a clip on the tumour side, and frozen section of both ends: the record opened the duct and stripped the tumour out first", "the fascia of the navel cut closed on its own"],
});
