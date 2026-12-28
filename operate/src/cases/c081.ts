/** 81 · A tumour of the right obturator nerve fills the side of the pelvis: opened from above, freed from its vessels, nerve and muscle, and taken out whole. */
import type { FieldSpec } from "../core/field.ts";
import { add, mad, mul, type V3 } from "../core/vec.ts";
import { blend, both, cut, ellipsoid, grow, rind, rough, shell, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { adnexa, bagOut, bowl, closeUp, cornua, fan, fringe, front, land, morePorts, openEntry, ovary, patches, scope, sigmoid, strands, wave, womb, type PortAt } from "../fields/lap.ts";
import { colon } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, 0], mm: 10, name: ["camera", "观察孔"] },
  { at: [62, -40], mm: 12, name: ["left lower", "左下腹操作孔"] },
  { at: [-66, -34], mm: 5, name: ["right lower", "右下腹操作孔"] },
  { at: [58, 4], mm: 5, name: ["left upper", "左侧腹操作孔"] },
];
const MASS: V3 = [48, 2, -40], R: V3 = [36, 36, 48];
const NERVE: V3[] = wave([[86, -44, 40], [74, -38, 24], [69, -35, 12], [64, -34, 4], [57, -30, -4], [50, -24, -8]], 1, 3);
const ART: V3[] = wave([[56, -66, 30], [53, -58, 14], [47, -46, 2], [42, -36, -4], [40, -27, -8]], 1.2, 5);
const VEIN: V3[] = wave([[46, -68, 28], [43, -58, 12], [37, -46, 0], [32, -36, -8], [31, -26, -14]], 1.2, 8);
const URETER: V3[] = wave([[30, -52, 46], [27, -54, 24], [21, -52, 0], [14, -46, -26], [10, -34, -50]], 1.4, 2);
const CORD: V3[] = wave([[50, -58, 12], [30, -48, -14], [12, -26, -34], [4, 4, -44], [10, 34, -46], [22, 56, -34]], 1.4, 6);
const EIV: V3[] = [[70, -48, 52], [79, -28, 24], [83, -6, -8], [83, 24, -40]], EIA: V3[] = [[66, -36, 56], [78, -13, 28], [83, 11, 0], [79, 36, -30]];
function field(): FieldSpec {
  const body = rough(rough(ellipsoid(MASS, R), 2.6, 21, 3, 2), 0.5, 6, 3), pit = ellipsoid([44, 10, -16], [15, 12, 13]);
  const b = bowl({ ureter: "left", veins: false, c: [0, 4, 36], r: [84, 66, 128], near: 92, bed: [{ kind: "muscle", in: both(grow(body, 4), (x, y, z) => 58 + 3 * Math.sin(y * 0.17) + 2 * Math.sin(y * 0.41 + z * 0.23) - x) }, { kind: "omentum", in: grow(body, 4.6) }] }), sig = colon(sigmoid(), 13, 2);
  const W = { fundus: [-20, 20, -18] as V3, neck: [-8, -14, -66] as V3, wide: 21, r: 14 }, u = womb(W), [cl, cr] = cornua(W);
  const L = adnexa(-1, { cornu: cl, at: [6, 2, 0] });
  const TR: V3[] = wave([cr, add(cr, [7, -4, 9]), [11, -8, -10], [10, -20, -4], [2, -29, 0], [-8, -27, 4]], 1.2, 6), ovR = ovary([4, -24, -16], [14, 9, 9], 4);
  const tumour = cut(body, pit);
  // the peritoneum lies over the tumour and runs from it to the wall, over vessels and nerve
  const ring = Array.from({ length: 9 }, (_, i): number => ((196 + i * 26) * Math.PI) / 180), rimA = ring.map((a): V3 => land(grow(body, 3), [48 + 25 * Math.cos(a), 2 + 25 * Math.sin(a), 60], [0, 0, -1]));
  const rimB = ring.map((a, i): V3 => { const q = land(b.solid, add(rimA[i], [3 * Math.cos(a), 3 * Math.sin(a), 6]), [Math.cos(a), Math.sin(a), 0.5 + 0.3 * Math.max(0, Math.cos(a))]), k = Math.min(1, i / 2.5, (8 - i) / 1.5), q1 = mad(q, [Math.cos(a), Math.sin(a), 0], 5); return add(mul(q1, Math.max(0.1, k)), mul(rimA[i], 1 - Math.max(0.1, k))); });
  const cover = blend(5, both(shell(rough(grow(body, 3.2), 0.7, 9, 6), 2.6), (x, y, z) => -b.solid(x, y, z) - 1), fan(rimA, rimB, 2.1, 5, { lumps: 0.35, seed: 4 }));
  const lines = union(tube(NERVE, 4), tube(ART, 3.4), tube(VEIN, 3.6), tube(EIV, 7), tube(EIA, 6));
  const loose = cut(strands([[72, 0, 18], [60, 0, 14], [46, 0, 8], [32, 0, 0]].map(([x, , z]): V3 => add(land(b.solid, [x, -10, z], [0, -1, 0]), [0, -1, 0])), [[64, -27, -4], [54, -31, -3], [44, -31, -6], [32, -27, -10]], 10, 9, { r: 1, foot: 1.5, sag: [0, 0, 3] }), union(lines, grow(body, 0.3)));
  const side = cut(strands([[9, -18, -30], [6, -2, -38], [8, 18, -42]], [[21, -20, -14], [16, 0, -16], [20, 24, -20]], 9, 4, { r: 1, foot: 1.5 }), union(tube(CORD, 3.6), grow(body, 0.3)));
  const slip = both(rough(ellipsoid([77, -3, -46], [16, 30, 38]), 1.4, 7, 2), (x, y, z) => -Math.min(body(x, y, z) + 1.4, 99));
  const bite: V3 = land(body, [30, 26, 60], [0.08, -0.12, -1]);
  const RD: V3[] = wave([cr, [16, 34, -6], [38, 46, -2], [58, 50, -22], [70, 52, -50]], 1, 4);
  return {
    ...scope([-2, 42, 112], [24, -4, -26], 104, [0, -0.9, 0.3]),
    volumes: [
      b.spec,
      { id: "uterus", name: n("the womb", "子宫"), solid: u, lo: [-54, -40, -86], hi: [20, 48, 6], h: 1.5, critical: true, layers: [{ kind: "womb" }] },
      { id: "ovaries", name: n("the ovaries", "双侧卵巢"), solid: union(ovR, L.ovary), lo: [-72, -42, -38], hi: [26, 6, 6], h: 1.25, critical: true, layers: [{ kind: "ovarian" }] },
      { id: "sigmoid", name: n("the sigmoid colon", "乙状结肠"), solid: sig.solid, lo: [-100, -76, -90], hi: [22, 16, 60], h: 1.8, critical: true, layers: [{ kind: "taenia", in: both(sig.taenia, rind(sig.solid, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
      { id: "tumour", name: n("the tumour", "肿瘤"), solid: tumour, lo: [6, -40, -94], hi: [90, 44, 14], h: 1.5, still: true, layers: [{ kind: "fishflesh", in: grow(pit, 5) }, { kind: "capsule", to: 3 }, { kind: "fishflesh" }] },
      { id: "slip", name: n("the slip of obturator internus on the tumour", "附着于肿瘤的闭孔内肌束"), solid: slip, lo: [56, -36, -88], hi: [96, 30, -4], h: 1.5, layers: [{ kind: "muscle" }] },
      { id: "loose", name: n("the loose tissue round the tumour", "肿瘤周围疏松组织"), solid: loose, lo: [20, -68, -20], hi: [78, -16, 30], h: 1.05, loose: true, layers: [{ kind: "adhesion" }] },
      { id: "side", name: n("the loose tissue between bladder and tumour", "膀胱与肿瘤之间的疏松组织"), solid: side, lo: [0, -28, -50], hi: [28, 32, -6], h: 1.05, loose: true, layers: [{ kind: "adhesion" }] },
      { id: "leaf", name: n("the peritoneum over the tumour", "肿瘤表面腹膜"), solid: cover, lo: [2, -70, -80], hi: [94, 66, 34], h: 1.3, layers: [{ kind: "fatVeil", in: patches(16, 0.34, 3) }, { kind: "thinPeritoneum" }] },
    ],
    tubes: [
      ...L.tubes, { id: "rightTube", name: n("the right tube", "右侧输卵管"), kind: "fallopian", pts: TR, r: (t) => 1.9 + 1.6 * t },
      { id: "round", name: n("the right round ligament", "右侧圆韧带"), kind: "ligament", pts: RD, r: 2.8 },
      { id: "iliacArtery", name: n("the external iliac artery", "髂外动脉"), kind: "bigArtery", pts: EIA, r: 4.6, flow: "artery", critical: true },
      { id: "iliacVein", name: n("the external iliac vein", "髂外静脉"), kind: "bigVein", pts: EIV, r: 5.4, flow: "vein", critical: true },
      { id: "ureter", name: n("the right ureter", "右输尿管"), kind: "ureter", pts: URETER, r: 2.2, flow: "urine", critical: true },
      { id: "cord", name: n("the obliterated umbilical artery", "脐动脉闭锁带"), kind: "ligament", pts: CORD, r: 2.4 },
      { id: "artery", name: n("the obturator artery", "闭孔动脉"), kind: "artery", pts: ART, r: 1.7, flow: "artery" },
      { id: "vein", name: n("the obturator vein", "闭孔静脉"), kind: "bigVein", pts: VEIN, r: 2, flow: "vein" },
      { id: "nerve", name: n("the obturator nerve", "闭孔神经"), kind: "cordNerve", pts: NERVE, r: (t) => 1.9 + 3.2 * Math.max(0, t - 0.72) / 0.28 },
    ],
    regions: {
      leaf: { in: "leaf", region: (x, y, z) => Math.max(cover(x, y, z) - 1, y - 33 + 0.16 * Math.abs(x - 44), 10 - x, -34 - z), lo: [8, -68, -34], hi: [93, 34, 33], name: n("the tumour under the peritoneum", "腹膜下的肿瘤") },
      loose: { in: "loose", region: (x, y, z) => loose(x, y, z) - 1, lo: [21, -66, -20], hi: [77, -18, 29], name: n("the vessels that feed the tumour, and its nerve", "肿瘤的供血血管及神经") },
      side: { in: "side", region: (x, y, z) => side(x, y, z) - 1, lo: [1, -27, -49], hi: [27, 31, -7], name: n("the obturator space, between the obliterated umbilical artery and the tumour", "闭锁脐动脉与肿瘤之间的闭孔间隙") },
      slip: { in: "slip", region: (x, y, z) => Math.max(slip(x, y, z) - 1, x - 83), lo: [56, -36, -88], hi: [84, 30, -4], name: n("the slip of obturator internus the tumour is stuck to", "肿瘤附着处的部分闭孔内肌") },
    },
    margins: [
      { id: "sample", in: "tumour", region: sphere(bite, 9), lo: add(bite, [-10, -10, -10]), hi: add(bite, [10, 10, 10]), width: 2, name: n("a piece for frozen section", "送冰冻切片的组织块") },
      { id: "mass", in: "tumour", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [MASS], name: n("the tumour", "肿瘤") },
    ],
    props: [
      fringe("fimL", L.tubes[0].pts, 6.5), fringe("fimR", TR, 6.5),
      { id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: [18, -10, 22], dir: [0.1, 0.3, 0.9], size: 84 },
    ],
    spots: { womb: add(W.fundus, [0, 2, 14]), ovaryL: [-46, -10, -10], ovaryR: [4, -22, -6], front: land(body, [40, 0, 60], [0, 0, -1]), nerve: NERVE[7], merge: NERVE[10], fossa: [74, -4, -36], feeder: ART[3], nerveEnd: NERVE[3], bite },
    lo: [-90, -76, -90], hi: [96, 76, 50], breathes: [0.2, 0.5, 0.8],
  };
}
op({
  num: 81, field,
  also: { skin: () => front({ ports: PORTS, target: [0, -8], size: 200, extra: { props: [bagOut([62, -40], 44)] } }) },
  steps: {
    access: [...openEntry([12, 14]), ...morePorts(1, 3)],
    explore: [{ do: "look", in: "main", spots: ["womb", "ovaryL", "ovaryR", "front"], say: n("Look round: womb, both ovaries and tubes, then the mass beside the bladder", "探查：子宫、双侧附件，以及膀胱旁的肿物") }],
    retroperitoneum: [
      { do: "eat", region: "leaf", tool: "harmonic", share: 0.7, say: n("Open the peritoneum below the round ligament and peel it back off the tumour", "于圆韧带下方切开腹膜，显露肿瘤") },
      { do: "clear", region: "loose", share: 0.7 },
      { do: "look", spots: ["feeder", "nerve"], say: n("Find the obturator artery coming from the internal iliac, and the obturator nerve", "辨认发自髂内动脉的闭孔动脉和闭孔神经") },
    ],
    "nerve-relation": [
      { do: "hold", at: "nerve", tool: "probe", s: 2, of: n("the obturator nerve from above: how far it still looks normal", "自近端探查闭孔神经：外观正常的长度"), reads: { label: n("Normal nerve", "正常神经长度"), from: 0, to: 20, unit: "mm", digits: 0 } },
      { do: "hold", at: "merge", tool: "probe", s: 1.4, of: n("where the nerve runs into the tumour", "神经与肿瘤融合处") },
    ],
    "frozen-section": [
      { do: "sep", margin: "sample", tool: "scissors", share: 0.6, then: (t) => { t.field.blood.pool += 22; t.field.blood.touch(); } },
      { do: "take", margin: "sample", tool: "grasper", say: n("Lift the piece out for the pathologist", "取出组织块送检") },
      { do: "dry", say: n("The wall is open: suck up the clear fluid at once", "囊壁已开：立即吸净清亮囊液") },
      { do: "press", label: n("Read back the frozen section: spindle cells, some atypical, low-grade malignancy favoured. Take it out whole", "复述冰冻结果：梭形细胞，部分异型，倾向低度恶性。应完整切除") , first: (t) => { const v = t.field.vols.get("tumour")!.spec; v.still = false; v.critical = true; } },
    ],
    "obturator-space": [
      { do: "clear", region: "side", share: 0.7 },
      { do: "look", spots: ["iliacVein", "ureter", "cord"], say: n("Name them before cutting: external iliac vein, ureter, obliterated umbilical artery", "离断前逐一辨认：髂外静脉、输尿管、脐动脉闭锁带") },
    ],
    "en-bloc": [
      { do: "clip", tube: "artery", at: [0.3, 0.42, 0.66] }, { do: "divide", tube: "artery", at: 0.54 },
      { do: "clip", tube: "vein", at: [0.3, 0.42, 0.66] }, { do: "divide", tube: "vein", at: 0.54 },
      { do: "divide", tube: "nerve", at: 0.3, say: n("Divide the obturator nerve high up, near where the iliac vessels part", "于髂血管分叉附近高位切断闭孔神经") },
      { do: "hold", at: "front", tool: "grasper", s: 1.2, of: n("the tumour's coat: draw it towards the middle", "肿瘤包膜：向内侧牵拉"), then: (t) => { const f = t.field; f.vols.get("tumour")!.poseGoal = [-17, -3, 9]; f.trim("nerve", 0.31, 1); f.trim("artery", 0.55, 1); f.trim("vein", 0.55, 1); f.show("leaf", false); } },
      { do: "eat", region: "slip", tool: "harmonic", share: 0.6, first: (t) => void (t.field.vols.get("tumour")!.spec.still = true), say: n("Follow the nerve down along the tumour and take a slip of obturator internus with it. Leave the rest of the muscle", "沿瘤体走向切除远端神经，连同部分闭孔内肌一并切下，保留其余肌层"), then: (t) => t.body.lose(16) },
      { do: "seal", tool: "bipolar" },
    ],
    retrieval: [
      { do: "place", prop: "bag" },
      { do: "take", margin: "mass", tool: "grasper", first: (t) => { const f = t.field, q = t.pieceOf("mass"), v = f.vols.get("tumour")!; q.move = q.goal = [...v.pose]; }, say: n("Bring the tumour whole into the bag, holding its coat gently", "轻夹包膜，将肿瘤完整置入标本袋"), then: (t) => t.field.show("bag", false) },
      { do: "place", in: "skin", prop: "sack", tool: "grasper", tol: 5, first: (t) => t.field.show("trocar1", false), say: n("Draw the sealed bag out whole", "完整取出密闭标本袋"), then: (t) => t.field.show("sack", false) },
    ],
    closure: [
      { do: "dial", in: "main", label: n("lower the gas and look again: pressure", "降低气腹压力后再查：压力"), unit: "mmHg", min: 0, max: 14, step: 1, start: 13, ok: [6, 8], on: (t, v) => t.body.gas(v) },
      { do: "look", spots: ["fossa", "nerveEnd"], say: n("Look over the obturator fossa for bleeding", "检查闭孔窝有无出血") },
      ...closeUp(PORTS),
    ],
  },
  hazards: { "uncontained-morcellation": { hurts: ["tumour"] }, "mass-clamp": { hurts: ["iliacVein", "ureter", "iliacArtery"] } },
  synthetic: ["open first port, gas at 12 to 14 mmHg", "size and place of each port", "how the obturator vessels, ureter, obliterated umbilical artery and iliac vessels lie round the tumour", "three clips each on the obturator artery and vein, cut between them", "site and size of the piece for frozen section, with the clear fluid sucked up at once", "ultrasonic shears for the slip of muscle and bipolar for its raw bed", "bag drawn out through the left lower 12 mm port, widened", "second look at 6 to 8 mmHg, and fascia closed only at the 10 and 12 mm ports"],
});
