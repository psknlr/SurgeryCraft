/** 108 · A treated tumour in the right lobe of the liver: the lobe freed and rolled over, the liver cut through beside the tumour. */
import type { FieldSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, cross, dot, mad, mul, norm, sub, type V3 } from "../core/vec.ts";
import { blend, both, cut, ellipsoid, grow, rind, rough, union, type Sdf } from "../core/sdf.ts";
import { apron, bagOut, closeUp, dome, falciform, fan, front, gallbladder, land, liver, morePorts, openEntry, patches, porta, scope, slope, type PortAt } from "../fields/lap.ts";
import { colon } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, 0], mm: 10, name: ["camera", "观察孔"] },
  { at: [2, 88], mm: 12, name: ["subxiphoid", "剑突下操作孔"] },
  { at: [-54, 62], mm: 12, name: ["right subcostal", "右肋缘下操作孔"] },
  { at: [-100, 28], mm: 5, name: ["right flank", "右侧腹辅助孔"] },
];
const EYE: V3 = [30, 4, 116], TO: V3 = [-50, 0, -34];
/** How far the lobe moves up and to the left once its ligaments are cut. */
const ROLL: V3 = [27, 10, 5];
const LIVER = liver({ at: [10, -2, -14], k: 1.04, big: 1.22, edge: 4 });
const SKIN = land(LIVER, EYE, sub([-88, -4, -30], EYE)), UPON = slope(LIVER, SKIN, 5), T = mad(SKIN, UPON, -12);
/** The line of sight on the tumour after the roll: the cut goes in along it, so that its bottom can be seen. */
const SIGHT = norm(sub(add(T, ROLL), EYE)), SIDE = norm(cross(SIGHT, [0, 1, 0])), UP = cross(SIDE, SIGHT);
const spot = (a: number, u: number, q: number): V3 => add(T, add(mul(SIDE, a), add(mul(UP, u), mul(SIGHT, q))));
const RIM = 28;
/** Tumour with a centimetre of liver round it: straight sided towards the eye, rounded beneath. */
const block: Sdf = (x, y, z) => { const p: V3 = [x - T[0], y - T[1], z - T[2]], q = Math.max(0, dot(p, SIGHT)), l = dot(p, p) - dot(p, SIGHT) ** 2; return (Math.sqrt(Math.max(0, l) + (q * 0.86) ** 2) - RIM) * 0.95; };
const round = (a: number): V3 => land(LIVER, mad(spot(Math.cos(a) * RIM, Math.sin(a) * RIM, 0), SIGHT, -70), SIGHT);
const LINE = Array.from({ length: 13 }, (_, i) => round(-1.15 + (i / 12) * 3.3));

function field(): FieldSpec {
  const lo: V3 = [-140, -92, -124], hi: V3 = [116, 98, 88];
  const d = dome({ c: [-12, 6, 10], r: [122, 86, 128], lo, hi, h: 2.8, still: true, thick: 6.5, tendon: [{ c: [-20, 34, -112], r: [70, 46, 46] }] });
  const tum = rough(ellipsoid(T, [17.5, 17.5, 22.5]), 1.5, 8, 3), L = cut(cut(blend(12, LIVER, grow(tum, -2.4)), grow(tum, 0.1)), grow(d.solid, 1));
  const gb = gallbladder([-16, -34, 0], [0, -38, -42], 11);
  const fal = cut(falciform([[22, -26, 0], [20, -8, 2], [18, 16, -6], [16, 36, -28], [14, 46, -60], [12, 46, -92]], [[44, 40, 14], [42, 62, 8], [36, 84, -4], [30, 90, -28], [24, 86, -60], [18, 76, -96]], 4.5), union(grow(d.solid, -1.5), grow(L, -2)));
  const hem = [58, 44, 28, 12, -6].map((y, i): V3 => land(LIVER, [-175, y, -20 - i * 5], [1, 0, 0])), wall = hem.map((q, i): V3 => land(d.solid, add(q, [-1.5, 1, 2]), [-1, 0.75 - i * 0.22, 0.42]));
  const tri = cut(fan(hem.map((q) => add(q, [3, 0, 0])), wall.map((q) => add(q, [-3, 1, 1])), 2.4, 3, { lumps: 0.8, sag: [0, 0, 3] }), union(grow(d.solid, -1.5), grow(L, -2)));
  const col = colon([[-132, -58, 10], [-112, -56, 2], [-84, -58, 4], [-46, -64, 14], [0, -66, 22], [54, -62, 20], [104, -50, 6]], 17, 5);
  const om = apron([[-74, -52, 18], [-20, -54, 32], [40, -54, 34], [92, -46, 22]], [[-60, -70, 46], [-10, -78, 56], [44, -78, 56], [92, -66, 46]], 3.4, 4);
  const inBlock = (q: V3): V3 => add(q, ROLL);
  const box2 = (r: number): { lo: V3; hi: V3 } => ({ lo: add(T, [-r, -r, -r]), hi: add(T, [r, r, r]) });
  return {
    ...scope(EYE, TO, 120, [0.25, -0.92, 0.2]),
    volumes: [
      d.spec,
      { id: "liver", name: n("the liver", "肝脏"), solid: L, lo: [-134, -80, -114], hi: [104, 82, 32], h: 2.2, moves: 0.7, critical: true, still: true, layers: [{ kind: "hepar" }] },
      { id: "tumour", name: n("the tumour", "肿瘤"), solid: tum, ...box2(27), h: 1.4, moves: 0.7, critical: true, layers: [{ kind: "treated" }] },
      { id: "gall", name: n("the gallbladder", "胆囊"), solid: cut(gb, grow(L, -1)), lo: [-34, -56, -56], hi: [16, -14, 20], h: 1.5, critical: true, layers: [{ kind: "gall" }] },
      { id: "falciform", name: n("the round and falciform ligaments", "肝圆韧带与镰状韧带"), solid: fal, lo: [0, -44, -106], hi: [56, 96, 28], h: 1.7, layers: [{ kind: "omentum", in: patches(20, 0.12, 4) }, { kind: "thinPeritoneum" }] },
      { id: "triangular", name: n("the right triangular and coronary ligaments", "右三角韧带与右冠状韧带"), solid: tri, lo: [-142, -24, -56], hi: [-76, 84, 10], h: 1.35, layers: [{ kind: "thinPeritoneum" }] },
      { id: "colon", name: n("the colon", "结肠"), solid: col.solid, lo: [-150, -92, -34], hi: [116, -28, 46], h: 3, critical: true, layers: [{ kind: "taenia", in: both(col.taenia, rind(col.solid, 0.8)) }, { kind: "serosa", to: 2.6 }, { kind: "mucosa" }] },
      { id: "omentum", name: n("the omentum", "大网膜"), solid: om, lo: [-80, -90, 4], hi: [104, -34, 70], h: 2.1, loose: true, layers: [{ kind: "omentum" }] },
    ],
    tubes: [
      { id: "hepatic", name: n("a branch of the right hepatic vein", "肝右静脉分支"), kind: "bigVein", pts: [inBlock(spot(46, 26, 6)), inBlock(spot(33, 17, 3)), inBlock(spot(20, 9, 2)), inBlock(spot(12, 4, 2))], r: 2.2, flow: "vein", hidden: true },
      { id: "glisson", name: n("the Glissonean pedicle to this part", "供应该段的Glisson蒂"), kind: "ligament", pts: [inBlock(spot(48, -14, 6)), inBlock(spot(34, -9, 3)), inBlock(spot(20, -5, 2)), inBlock(spot(12, -2, 2))], r: 2.4, flow: "artery", hidden: true },
    ],
    slits: [{ id: "score", name: n("the line a centimetre from the tumour", "距肿瘤约1 cm的切线"), path: LINE, out: LINE.map((q) => slope(LIVER, q, 5)), depth: 2.4, max: 0.6, in: ["liver"], spring: 0 }],
    regions: {
      falciform: { in: "falciform", region: (x, y, z) => Math.max(fal(x, y, z) - 1, Math.min(L(x, y, z) - 9, 99), -44 - z), lo: [2, -40, -44], hi: [55, 95, 27], name: n("the round and falciform ligaments, close to the liver", "近肝侧的肝圆韧带与镰状韧带") },
      triangular: { in: "triangular", region: (x, y, z) => tri(x, y, z) - 1, lo: [-141, -23, -55], hi: [-77, 83, 9], name: n("the right triangular and coronary ligaments", "右三角韧带与右冠状韧带") },
      cleft: { in: "liver", region: (x, y, z) => { const p: V3 = [x - T[0], y - T[1], z - T[2]]; return Math.max(Math.abs(block(x, y, z)) - 3.4, dot(p, SIGHT) - 9); }, ...box2(40), name: n("the liver along the line, a layer at a time", "沿切线逐层离断肝实质") },
    },
    margins: [
      { id: "block", in: "liver", region: block, ...box2(33), width: 3.4, name: n("the block of liver with the tumour", "含肿瘤的肝组织块") },
      { id: "lump", in: "tumour", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [T], name: n("the tumour", "肿瘤") },
    ],
    props: [
      { id: "dropin", name: n("the ultrasound probe", "超声探头"), model: "dropin", at: mad(land(LIVER, spot(30, 8, -60), SIGHT), slope(LIVER, land(LIVER, spot(30, 8, -60), SIGHT), 5), 0.6), dir: slope(LIVER, land(LIVER, spot(30, 8, -60), SIGHT), 5), up: UP, size: 34 },
      { id: "swab", name: n("the white swab", "白纱布"), model: "lap-swab", at: add(spot(2, 0, 17), ROLL), dir: mul(SIGHT, -1), up: UP, size: 44, args: { height: 38, bow: 26 } },
      { id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: add(spot(26, -40, -34), ROLL), dir: [0.2, 0.4, 0.9], size: 70 },
    ],
    spots: { tumour: add(land(tum, EYE, sub(T, EYE)), [0, 0, 1]), dome: [-70, 50, -60], gall: [-16, -34, 10], omentum: [20, -62, 46], deep: spot(26, 6, -8), bed: add(spot(6, 0, 16), ROLL), edge1: add(spot(24, 8, 6), ROLL), edge2: add(spot(-4, 24, 6), ROLL) },
    lo: [-130, -90, -118], hi: [106, 90, 70], breathes: [0.2, -1, 1],
  };
}
/** The ligaments no longer hold it: the lobe and what is fixed to it come up and across. */
const roll = (t: Theatre): void => { const f = t.field; for (const id of ["liver", "tumour", "gall"]) f.vols.get(id)!.poseGoal = ROLL; f.vols.get("falciform")!.poseGoal = mul(ROLL, 0.5); for (const id of ["hepatic", "glisson"]) f.show(id); };
op({
  num: 108, field,
  also: {
    skin: () => front({ ports: PORTS, target: [-26, 40], size: 236, extra: { props: [bagOut([-54, 62], 46)] } }),
    hilum: () => porta({ props: [{ id: "tape", name: n("the tape round the pedicle", "肝蒂阻断带"), model: "tape", at: [-2, -10, -31], dir: [-0.1, -0.79, 0.6], up: [0, 0.6, 0.79], size: 23 }] }),
  },
  steps: {
    access: openEntry([12, 14]),
    ports: morePorts(1, 3),
    explore: [{ do: "look", in: "main", spots: ["omentum", "gall", "tumour", "dome"], say: n("Look round: omentum, gallbladder, the tumour at the edge of the right lobe, the dome", "探查：网膜、胆囊、肝右叶边缘的肿瘤、膈面") }],
    ultrasound: [
      { do: "place", prop: "dropin", tool: "grasper", say: n("Lay the ultrasound probe on the liver beside the tumour", "将超声探头贴放于肿瘤旁肝表面") },
      { do: "hold", at: "deep", tool: "grasper", s: 2, of: n("the probe: read how far the tumour lies from the hepatic vein branch", "超声探头：测量肿瘤与肝静脉分支的距离"), reads: { label: n("Tumour to vein", "肿瘤至静脉"), from: 0, to: 12, unit: "mm", digits: 0 }, then: (t) => t.field.show("dropin", false) },
      { do: "cut", slit: "score", tool: "hook", say: n("Score the liver a centimetre outside the tumour", "电钩沿肿瘤外约1 cm标记切线") },
    ],
    mobilise: [
      { do: "eat", region: "falciform", tool: "harmonic", share: 0.7 },
      { do: "eat", region: "triangular", tool: "harmonic", share: 0.6, then: roll },
      { do: "look", spots: ["bed"], s: 0.9, say: n("The lobe rolls up and to the left: the tumour comes into full view", "右叶向左上翻起，肿瘤充分显露") },
    ],
    inflow: [
      { do: "clear", in: "hilum", region: "window", share: 0.6 },
      { do: "place", prop: "tape", tool: "grasper", tol: 4, say: n("Bring the tape round behind the ligament and out in front", "将阻断带自韧带后方绕过并引出") },
      { do: "dial", label: n("central venous pressure asked of the anaesthetist", "请麻醉医生维持的中心静脉压"), unit: "cmH₂O", min: 0, max: 14, step: 1, start: 9, ok: [2, 5], on: (t, v) => { t.body.add({ id: "lowcvp", co: 0.99 - 0.004 * Math.max(0, 9 - v), on: 20, last: 900, off: 60 }); } },
    ],
    transection: [
      { do: "press", in: "main", label: n("Tape tightened: 15 minutes on, 5 off", "收紧阻断带：阻断15分钟，开放5分钟"), cue: "ratchet" },
      { do: "eat", region: "cleft", tool: "cusa", share: 0.66, first: (t) => { const v = t.field.vols.get("liver")!.spec; v.still = v.critical = false; t.field.vols.get("tumour")!.spec.still = true; } },
      { do: "clip", tube: "hepatic", at: [0.22, 0.5] }, { do: "divide", tube: "hepatic", at: 0.36 },
      { do: "clip", tube: "glisson", at: [0.22, 0.5] }, { do: "divide", tube: "glisson", at: 0.36 },
      { do: "sep", margin: "block", tool: "harmonic", share: 0.62, say: n("Go on round and under the tumour until the block is free", "继续环绕肿瘤深面离断，直至整块游离") },
      { do: "take", margin: "block", tool: "grasper", first: (t) => { const f = t.field; t.pieceOf("lump"); for (const id of ["block", "lump"]) { const q = t.pieceOf(id); q.move = [...ROLL]; q.goal = [...ROLL]; } for (const id of ["hepatic", "glisson"]) f.trim(id, 0.37, 1); }, say: n("Lift the block by its normal liver, not by the tumour", "钳夹正常肝组织提起标本，勿钳夹肿瘤"), then: (t) => t.toss("lump") },
    ],
    haemostasis: [
      { do: "press", label: n("Tape released: blood flows back into the liver", "松开阻断带：恢复入肝血流") },
      { do: "seal", tool: "bipolar" },
      { do: "dial", label: n("gas lowered while you look for bleeding: pressure", "降低气腹压力后检查出血：压力"), unit: "mmHg", min: 4, max: 26, step: 1, start: 13, ok: [7, 9], on: (t, v) => { t.body.gas(v); if (v > 20) t.field.say({ type: "note", code: "overpressure" }); } },
      { do: "place", prop: "swab", tool: "grasper", tol: 5, say: n("Press a white swab on the raw liver", "以白纱布压迫肝创面") },
      { do: "hold", at: "bed", tool: "grasper", s: 2, of: n("the swab, then lift it: no bile, no fresh blood", "纱布，再提起观察：无胆汁、无活动性出血"), then: (t) => t.field.show("swab", false) },
    ],
    retrieval: [
      { do: "place", prop: "bag", then: (t) => t.field.show("bag", false) },
      { do: "hold", in: "skin", at: "fascia2", tool: "bovie", s: 1.6, first: (t) => t.field.show("trocar2", false), of: n("the subcostal port: widen skin and fascia until the bag can pass", "右肋缘下戳孔：扩大皮肤及筋膜切口，使标本袋可通过") },
      { do: "place", prop: "sack", tool: "grasper", tol: 5, say: n("Draw the bag out whole through the widened port", "经扩大的戳孔完整取出标本袋"), then: (t) => t.field.show("sack", false) },
    ],
    closure: closeUp(PORTS),
  },
  hazards: { "pressure-tamponade": { notes: ["overpressure"] }, "grasp-tumour": { hurts: ["tumour"] } },
  synthetic: ["open first port; three working ports (subxiphoid, right subcostal, right flank) for a tumour of the right lobe", "gas pressure 12 to 14 mmHg", "ultrasound with a small probe held in a grasper, 12 mm to the nearest vein branch, and a line 1 cm from the tumour", "falciform, round, right triangular and coronary ligaments divided with ultrasonic shears", "tape round the hepatoduodenal ligament, 15 minutes on and 5 off, central venous pressure 2 to 5 cmH2O", "ultrasonic aspirator for the liver, one vein branch and one Glissonean pedicle clipped", "how much of the tumour shows at the surface, and that it lies at the front of the lobe once it is rolled", "gas lowered to about 8 mmHg to look for bleeding", "white swab test for bile", "bag drawn out through the subcostal port"],
});
