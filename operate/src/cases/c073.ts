/** 73 · A giant arteriovenous malformation of the right middle lobe: the lobe taken out, its artery closed first. */
import type { FieldSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, Curve, type V3 } from "../core/vec.ts";
import { ellipsoid, grow, rough, union, type Sdf } from "../core/sdf.ts";
import { between, blend, cage, cut, drainOut, fold, laid, land, lay, lump, lungSkin, mop, noise3, patches, pipe, portsIn, portsOut, scope, sideAt, sideOn, stapling, strands, tube, underWater, wave, type PortAt } from "../fields/thorax.ts";
import { n, op } from "./book.ts";

/** Right chest: the front of the patient is at the right of the picture. */
const PORTS: PortAt[] = [
  { at: [-4, -52], mm: 10, name: ["camera", "观察孔"] },
  { at: [34, 10], mm: 12, cut: 34, name: ["working", "主操作孔"] },
  { at: [-48, -38], mm: 12, name: ["rear", "后方辅助孔"] },
];
const TO: V3 = [16, 2, -32], EYE: V3 = [2, -14, 72];
const LO: V3 = [-74, -84, -86], HI: V3 = [84, 88, -8];
const UPPER = fold([8, 56, -28], [66, 33, 20], { spin: -0.08, seed: 3 }), LOWER = fold([-40, -34, -32], [31, 54, 19], { spin: -0.32, seed: 6 });
/** The middle lobe, drawn forwards and outwards; the sac stands out of its surface. */
const MID0 = fold([54, -18, -20], [34, 27, 15], { spin: -0.25, seed: 9 }), SAC: V3 = [57, -26, -6];
const sac: Sdf = rough(blend(4, ellipsoid(SAC, [15, 12.5, 11]), ellipsoid(add(SAC, [-12, 6, -1]), [8, 7, 7]), ellipsoid(add(SAC, [10, 9, -2]), [7.5, 6.5, 6.5])), 1.2, 7, 5);
const MIDDLE: Sdf = cut(blend(7, MID0, grow(sac, -4)), grow(sac, 0.2));
/** Lung that still joins upper and middle lobe where the fissure is not complete. */
const BRIDGE: Sdf = cut(blend(9, fold([46, 19, -23], [30, 22, 13], { seed: 12 }), fold([66, 18, -25], [18, 24, 11], { seed: 14 })), union(grow(UPPER, 0.2), grow(MIDDLE, 0.2)));
const AT = (x: number, y: number): V3 => { const q = land(BRIDGE, [x, y, 40], [0, 0, -1]); return q[2] > 30 ? [x, y, -22] : q; };
const LINE = ([[90, 17], [82, 16.5], [70, 15], [58, 14], [46, 14.5], [34, 14], [22, 14], [14, 15]] as [number, number][]).map(([x, y]) => AT(x, y));
const CUT = stapling({ id: "fire", vol: "bridge", solid: BRIDGE, line: LINE, count: 2, across: [0, -1, 0], eye: EYE, deep: 34, lobe: n("the lung bridging the fissure", "叶间未分开的肺组织") });

const A: V3[] = [[-7, 13, -43], [2, 10.5, -39], [12, 7, -35], [22, 1, -30], [33, -5, -25]], V: V3[] = [[11, -18, -46], [17, -19, -41], [23, -18.5, -36], [30, -17, -31], [38, -16, -26]], B: V3[] = [[-9, -3, -55], [0, -5, -50], [11, -7, -44], [23, -9, -36], [35, -11, -28]];
const PA: V3[] = [[4, 42, -54], [-3, 26, -48], [-9, 10, -46], [-14, -8, -47], [-20, -34, -48]], SPV: V3[] = [[21, 42, -42], [17, 24, -45], [13, 2, -48], [7, -18, -50], [-2, -30, -60]], IB: V3[] = [[-13, 40, -58], [-12, 14, -58], [-11, -8, -58], [-16, -34, -56]];

function field(): FieldSpec {
  const wall = cage(false, { lo: [-88, -96, -76], hi: [84, 104, 44], h: 3 }), mid = between(false, { lo: LO, hi: HI, h: 2.4 });
  const roots = union(tube(A, 4.4), tube(V, 4.9), tube(B, 5.3), tube(PA, 7.8), tube(SPV, 6.6), tube(IB, 7.4));
  // fat and thin tissue filling the root of the lobe
  const pad: Sdf = cut(rough(blend(9, tube([[-6, 9, -40], [8, 5, -35], [20, 0, -30], [28, -4, -26]], 7.6), tube([[2, -4, -44], [16, -7, -38], [28, -9, -31]], 7), tube([[4, -17, -45], [16, -18, -38], [28, -16, -30]], 8)), 2.4, 8, 4), union(grow(roots, 0.15), grow(MIDDLE, 0.3), grow(LOWER, 0.3), grow(UPPER, 0.3), grow(BRIDGE, 0.3), grow(mid.solid, 0.3)));
  const news: [string, [number, number][], number, string][] = [["na", [[24, 30], [30, 22], [34, 14], [40, 6], [44, 0]], 1.35, "thorax-vein"], ["nb", [[40, 31], [43, 23], [41, 14], [48, 5]], 1.05, "thorax-lung-artery"], ["nc", [[55, 29], [52, 20], [57, 12], [56, 3]], 1.45, "thorax-vein"], ["nd", [[66, 26], [64, 17], [68, 10], [65, 2]], 1.1, "thorax-lung-artery"], ["ne", [[30, 18], [40, 19], [50, 16], [60, 18]], 0.95, "thorax-vein"]];
  const all: Sdf = union(BRIDGE, UPPER, MIDDLE), news2: TubeSpec[] = news.map(([id, q, r, kind], i) => pipe(id, ["the new vessels in the fissure", "叶间裂内新生血管"], kind, wave(q.map(([x, y]): V3 => add(land(all, [x, y, 40], [0, 0, -1]), [0, 0, r * 0.3])), 1.3, i + 3), (u) => r * (0.8 + 0.35 * Math.sin(u * 9 + i)), kind === "thorax-vein" ? "vein" : "artery", { moves: 0.7 }));
  const lung = (id: string, name: [string, string], s: Sdf, lo: V3, hi: V3, h: number, more: Partial<VolSpec> = {}): VolSpec => ({ id, name: n(...name), solid: s, lo, hi, h, moves: 0.7, critical: true, still: true, layers: lungSkin(), ...more });
  return {
    ...scope(EYE, TO, 124, [0.05, -0.3, -0.95]),
    volumes: [
      wall.spec, mid.spec,
      lung("upper", ["the upper lobe", "右肺上叶"], UPPER, [-64, 18, -56], [82, 96, -2], 2.1), lung("lower", ["the lower lobe", "右肺下叶"], LOWER, [-90, -92, -58], [12, 28, -6], 2.1),
      lung("middle", ["the middle lobe", "右肺中叶"], MIDDLE, [14, -56, -42], [96, 18, 2], 1.5), lung("bridge", ["the lung bridging the fissure", "叶间未分开的肺组织"], BRIDGE, [8, -12, -42], [90, 48, -4], 1.5, { layers: [CUT.edge, ...lungSkin()] }),
      { id: "sac", name: n("the giant sac of the malformation", "动静脉畸形瘤样扩张的囊腔"), solid: sac, lo: [30, -46, -24], hi: [80, -4, 10], h: 1.1, moves: 0.7, critical: true, still: true, layers: [{ kind: "thorax-aneurysm" }] },
      { id: "pad", name: n("the fat round the root of the lobe", "肺门处脂肪结缔组织"), solid: pad, lo: [-20, -28, -60], hi: [42, 24, -16], h: 1.15, moves: 0.4, loose: true, layers: [{ kind: "thorax-film", in: patches(8, 0.05, 4) }, { kind: "thorax-fat" }] },
      lung("upperAired", ["the upper lobe, filled", "充气的右肺上叶"], fold([8, 57, -24], [72, 36, 26], { spin: -0.08, seed: 3, aired: true }), [-74, 10, -56], [92, 102, 8], 2.6, { hidden: true, layers: lungSkin(true) }), lung("lowerAired", ["the lower lobe, filled", "充气的右肺下叶"], fold([-42, -36, -28], [36, 59, 25], { spin: -0.32, seed: 6, aired: true }), [-98, -102, -58], [18, 32, 4], 2.6, { hidden: true, layers: lungSkin(true) }),
    ],
    tubes: [
      ...wall.bundles, ...mid.tubes, ...news2, ...CUT.tubes,
      pipe("trunk", ["the pulmonary artery in the fissure", "叶间肺动脉干"], "thorax-lung-artery", PA, 7.2, "artery", { critical: true }), pipe("superior", ["the superior pulmonary vein", "上肺静脉"], "thorax-lung-vein", SPV, 6, "vein", { critical: true }), pipe("stem", ["the intermediate bronchus", "中间段支气管"], "thorax-bronchus", IB, 6.8, "air", { critical: true }),
      pipe("artery", ["the middle lobe artery, much enlarged", "增粗的右肺中叶动脉"], "thorax-lung-artery", A, (u) => 3.9 + 0.35 * Math.sin(u * 7), "artery"), pipe("vein", ["the middle lobe vein, much enlarged", "增粗的右肺中叶静脉"], "thorax-lung-vein", V, (u) => 4.4 + 0.3 * Math.sin(u * 8 + 1), "vein"), pipe("bronchus", ["the middle lobe bronchus", "右肺中叶支气管"], "thorax-bronchus", B, 4.7, "air"),
    ],
    regions: { pad: { in: "pad", region: (x, y, z) => pad(x, y, z) - 1, lo: [-19, -27, -59], hi: [41, 23, -17], name: n("the artery and vein of the middle lobe", "右肺中叶动脉及静脉") } },
    margins: [lump("lobe", "middle", [50, -16, -14], n("the middle lobe", "右肺中叶")), lump("sacOut", "sac", SAC, n("the sac", "囊腔")), { id: "half", in: "bridge", region: (x, y, z) => -CUT.side(x, y, z), lo: [0, 0, 0], hi: [1, 1, 1], along: [[48, 6, -16]], name: n("the lung below the staple line", "钉线下方肺组织") }],
    props: [
      ...CUT.props,
      { id: "ring", name: n("a lung grasper", "肺钳"), model: "thorax-ring", at: add(land(UPPER, [12, 42, 40], [0, 0, -1]), [0, 0, -3]), dir: [0.1, 0.55, 0.83], up: [1, 0, 0], size: 9, shown: true },
      { id: "ring2", name: n("a lung grasper", "肺钳"), model: "thorax-ring", at: add(land(LOWER, [-32, -28, 40], [0, 0, -1]), [0, 0, -3]), dir: [-0.6, -0.15, 0.78], up: [0, 1, 0], size: 9, shown: true },
      { id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: [42, -14, 14], dir: [0, 0.5, 0.86], size: 80 },
      { id: "water", name: n("saline over the stumps", "浸没残端的盐水"), model: "thorax-water", at: [16, -2, -6], dir: [0, 0, 1], up: [0, 1, 0], size: 190, args: { height: 150 } },
      laid("drain", ["the chest drain", "胸腔引流管"], "thorax-drain", 4.6, [[-52, 66, -8], [-48, 40, -6], [-40, 10, -4], [-22, -20, 8], [-6, -52, 28], [0, -74, 44]]),
    ],
    spots: { artery: new Curve(A, 8).at(0.55), vein: new Curve(V, 8).at(0.6), fissure: AT(48, 14), sac: add(SAC, [-4, 2, 11]), up: land(UPPER, [20, 46, 40], [0, 0, -1]), down: land(LOWER, [-30, -10, 40], [0, 0, -1]), upAired: [18, 44, 0], downAired: [-32, -14, 0], stump: new Curve(B, 8).at(0.4), bleed: [10, -2, -44] },
    lo: [-78, -80, -80], hi: [90, 92, 24], breathes: [0.1, -0.5, 0.4],
  };
}
const skin = (): FieldSpec => sideOn({ ports: PORTS, props: [{ id: "sack", name: n("the bag with the lobe", "装有中叶的标本袋"), model: "sack", at: add(sideAt(34, 10), [0, 0, 30]), dir: [0.1, -0.2, 1], up: [0, 1, 0], size: 56 }, drainOut(sideAt(-4, -52), 4.6, [-0.7, -0.8, 0.1])] });
const AIR = ["upper", "lower"];
const air = (t: Theatre, on: boolean): void => { for (const id of AIR) { t.field.show(id, !on); t.field.show(`${id}Aired`, on); } for (const id of ["ring", "ring2"]) t.field.show(id, !on); };
const fires = CUT.goals.map((g, i): Goal => ({ ...g, say: i ? n("Second blue cartridge: finish the fissure down to the hilum", "第二枚蓝色钉仓：完成叶间裂至肺门") : n("Blue cartridge: set the stapler along the fissure, away from the sac. Hold until compressed, then fire", "蓝色钉仓：沿叶间裂夹闭，避开囊腔，压榨充分后击发"), then: (t) => { (g.then as (t: Theatre) => void)(t); for (const id of i ? ["na", "nb", "ne"] : ["nc", "nd"]) t.field.show(id, false); } }));

op({
  num: 73, field, also: { skin }, start: (t) => t.body.add({ id: "oxygen", spo2: 7, on: 25, last: Infinity, off: 30 }),
  steps: {
    exploration: [
      ...portsIn({ ports: PORTS }),
      { do: "look", in: "main", spots: ["sac", "fissure"], say: n("Look in: the giant sac on the middle lobe, and many new vessels in the fissure. Do not grasp the sac", "探查：右肺中叶巨大瘤样囊腔，叶间裂内大量新生血管。勿钳夹囊腔") },
      { do: "hold", at: "down", tool: "thorax-hold", s: 1.6, of: n("the lower lobe, held back by normal lung to open the root of the middle lobe", "钳夹正常肺组织牵开下叶，显露中叶肺门") },
    ],
    fissure: fires,
    "hilar-dissection": [
      { do: "eat", region: "pad", tool: "harmonic", share: 0.66, say: n("Clear the fat off the root of the lobe until artery, bronchus and vein stand free", "分离中叶根部脂肪，游离动脉、支气管及静脉") },
      { do: "hold", at: "artery", tool: "dissector", s: 1.8, of: n("the middle lobe artery: pass the dissector behind it", "右肺中叶动脉：分离钳自后方绕过") },
      { do: "hold", at: "vein", tool: "dissector", s: 1.8, of: n("the middle lobe vein: pass the dissector behind it", "右肺中叶静脉：分离钳自后方绕过") },
    ],
    artery: [{ do: "staple", tube: "artery", at: 0.56, say: n("White cartridge across the middle lobe artery. Hold until compressed, then fire, and watch the saturation", "白色钉仓夹闭右肺中叶动脉，压榨充分后击发，观察血氧饱和度"), then: (t) => { mop(t); t.body.add({ id: "shunt", spo2: 5, on: 25, last: Infinity, off: 60 }); } }, { do: "look", spots: ["artery"], s: 1.4, say: n("Both ends are dry. The saturation climbs from 93% to 98%", "两断端无出血，血氧饱和度由93%升至98%") }],
    vein: [{ do: "staple", tube: "vein", at: 0.56, say: n("Then close and divide the middle lobe vein", "随后闭合并离断右肺中叶静脉"), then: (t) => mop(t) }],
    "bronchus-test": [
      { do: "clip", tube: "bronchus", at: [0.5], kind: "clamp", tool: "thorax-jaws", say: n("Green cartridge: close the jaws across the middle lobe bronchus and do not fire", "绿色钉仓：夹闭右肺中叶支气管，暂不击发") },
      { do: "dial", label: n("airway pressure asked for the test", "试验性膨肺气道压"), unit: "cmH₂O", min: 0, max: 45, step: 1, start: 5, ok: [15, 25], then: (t) => air(t, true) },
      { do: "look", spots: ["upAired", "downAired"], s: 1, say: n("Upper and lower lobe fill, the middle lobe stays down: the clamp is on the correct bronchus", "上叶与下叶复张良好，中叶不张：夹闭位置正确") },
    ],
    bronchus: [
      { do: "staple", tube: "bronchus", at: 0.5, first: (t) => { air(t, false); t.field.tubes.get("bronchus")!.closures.length = 0; t.field.epoch++; }, say: n("Lung down again. Hold the jaws closed, then fire across the bronchus", "再次萎陷肺叶，保持夹闭后击发离断支气管") },
      { do: "take", margin: "lobe", tool: "grasper", say: n("Lift the lobe out by normal lung, never by the sac", "钳夹正常肺组织提出中叶，勿牵拉囊腔"), first: (t) => { for (const id of ["sacOut", "half"]) t.pieceOf(id); for (const [id, u] of [["artery", 0.6], ["vein", 0.6], ["bronchus", 0.55]] as const) t.field.trim(id, u, 1); for (let i = 0; i < 2; i++) t.field.show(`fire${i}row1`, false); }, then: (t) => { t.toss("sacOut"); t.toss("half"); mop(t); } },
      { do: "place", prop: "bag", tool: "grasper", then: (t) => t.field.show("bag", false) },
      { do: "place", in: "skin", prop: "sack", tool: "grasper", tol: 5, say: n("Bring the lobe out in its bag through the working cut", "经主操作孔取出装有中叶的标本袋"), then: (t) => t.field.show("sack", false) },
    ],
    closure: [
      { do: "seal", in: "main", tool: "bipolar", say: n("Check the stumps and seal the oozing points", "检查各残端，处理渗血点") },
      ...underWater({ at: "stump", spots: ["stump", "upAired"], look: n("The bronchial stump under water: no bubbles", "水下观察支气管残端：无气泡"), before: (t) => air(t, true) }),
      { do: "place", prop: "drain", tool: "grasper", tol: 6, say: n("Lead the chest drain up to the apex", "将胸腔引流管引至胸顶") },
      { do: "hold", in: "skin", at: "port0", tool: "needle", s: 1.8, of: n("the drain, out through the camera port: tie it in and connect the water seal", "引流管（经观察孔引出）：缝扎固定并接水封瓶"), first: (t) => { t.field.show("trocar0", false); lay(t, "drain-out"); } },
      ...portsOut({ ports: PORTS }),
    ],
  },
  hazards: { "grasp-sac": { hurts: ["sac"] }, "untested-bronchus": {} },
  synthetic: [
    "a thoracoscopic approach with three ports (the record does not say how the chest was entered)",
    "a saturation of 93% on oxygen before the artery is closed, from the recorded climb from 93% to 98%",
    "two blue cartridges for the fissure, and five new vessels drawn in it",
    "a stapler for the vein (the record names no device)",
    "how artery, bronchus and vein lie at the root of the lobe",
    "test inflation and leak test at 15 to 25 cmH2O, saline test, drain and number of stitches",
    "shape of the lobes, the sac, the mediastinum and the chest wall",
  ],
});
void noise3; void strands;
