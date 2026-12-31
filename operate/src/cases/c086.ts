/** 086 · Mitral and pulmonary valve replacement with porcine valves, tricuspid repair and ablation of atrial fibrillation: a four-cusped pulmonary valve, thrombus in the left atrial appendage. */
import type { FieldSpec } from "../core/field.ts";
import type { V3 } from "../core/vec.ts";
import { cleanCut, ARTERIOTOMY, ATRIOTOMY, breast, bypassGear, cannulate, clampGoals, closeGoals, excise, facing, leftAtrium, MV, openChest, openGoals, openVessel, rightAtrium, seat, taken, TV, unclampGoals, VALVE, weanGoals } from "../fields/heart.ts";
import { n, op } from "./book.ts";

const M = facing([MV.c[0], MV.c[1], MV.c[2] + 1.5], [0, 0, 1]), T = facing([TV.c[0], TV.c[1], TV.c[2] + 1.5], [0, 0, 1]), Q = VALVE.pulmonary;
/** Two larger cusps and two smaller. */
const FOUR = [0.75, 2.75, 3.95, 5.65];

function chest(): FieldSpec {
  const f = openChest({ closed: true, ra: 1.12, pa: 16 });
  f.props!.push(...bypassGear());
  f.slits!.push(ATRIOTOMY, ARTERIOTOMY);
  return f;
}
function right(): FieldSpec {
  const f = rightAtrium({ gap: 2.2, dilate: 1.12 }), d = 1.12;
  f.slits = [
    { id: "septum", name: n("the atrial septum, through the oval fossa", "房间隔（经卵圆窝）"), path: [[-18, -20, -34], [-6, -21, -35], [6, -21, -35]], out: [0, 0.1, 1], depth: 5, max: 9, in: ["room"], thread: "prolene", spring: 0.7 },
    seat("ring-line", "room", T, TV.r[0] * d + 2.4, n("the tricuspid ring, sparing the part by the conduction tissue", "三尖瓣环（避开传导束区域）"), { ry: TV.r[1] * d + 2.4, z: 2, from: -0.45, to: 3.35 }),
  ];
  f.props!.push({ id: "ring", name: n("the annuloplasty ring", "三尖瓣成形环"), model: "tricuspid-ring", at: T.at([0, 0, 0.6]), up: [0, 1, 0], size: TV.r[0] * d * 2 + 3, args: { ry: TV.r[1] * d * 2 + 3 } });
  return f;
}
function left(): FieldSpec {
  const f = leftAtrium({ calcium: 1, gap: 2, clot: true }), size = { id: "sizer", name: n("the 27 mm sizer", "27 mm测瓣器"), model: "sizer", at: M.at([0, 0, -1]), up: [0, 1, 0] as V3, size: 27 };
  f.volumes[0].critical = false;
  f.margins = [excise("mitral", M, [MV.r[0] - 1.6, MV.r[1] - 1.6], n("the calcified mitral leaflets", "钙化挛缩的二尖瓣瓣叶"), 1.6), { id: "clot", in: "thrombus", region: () => -5, lo: [-40, -2, -49], hi: [-15, 24, -20], along: [[-26, 9, -25]], name: n("the thrombus", "血栓") }];
  f.slits = [
    { id: "veins", name: n("round the openings of the pulmonary veins", "环绕肺静脉开口"), path: [[-23, -12, -26], [-15, -9.5, -30], [0, -13.6, -31], [14, -11.5, -31], [24, -11, -28]], out: [0, 0.12, 1], depth: 1.3, max: 0.6, in: ["room"], spring: 0 },
    { id: "ear-line", name: n("from the veins to the appendage", "肺静脉至左心耳"), path: [[-23, -11, -26], [-25.5, -5, -28], [-25.5, 0.5, -28]], out: [0.15, 0, 1], depth: 1.3, max: 0.6, in: ["room"], spring: 0 },
    seat("mitral-ring", "room", M, MV.r[0] + 1.6, n("the mitral ring", "二尖瓣环"), { ry: MV.r[1] + 1.4, z: 1.5 }),
  ];
  f.props!.push(size, taken(size, [10, -24, 40]), { id: "mosaic-m", name: n("the size 27 Mosaic porcine valve", "27号Mosaic猪生物瓣"), model: "bioprosthesis", at: M.at([0, 0, 0.6]), dir: [0, 0, -1], up: [0, 1, 0], size: 31.5, args: { sink: 0, open: 0.10 } });
  return f;
}
function artery(): FieldSpec {
  const f = openVessel({ kind: "pulmonary", cusps: FOUR, gap: 1.5, thick: 1.6, R: 13, mouth: [31, 19] }), at = Q.at([0, 0, 2]);
  f.volumes[0].critical = false;
  f.margins = [excise("cusps", Q, [12, 12], n("the four pulmonary leaflets", "四叶肺动脉瓣瓣叶"), 1.3)];
  f.slits = [seat("pulmonary-ring", "room", Q, 14, n("the pulmonary ring", "肺动脉瓣环"), { z: 1.5 })];
  const size = { id: "sizer", name: n("the 25 mm sizer", "25 mm测瓣器"), model: "sizer", at, dir: Q.z, up: Q.y, size: 24 };
  f.props!.push(size, taken(size, [-10, -24, 40]), { id: "mosaic-p", name: n("the size 25 Mosaic porcine valve", "25号Mosaic猪生物瓣"), model: "bioprosthesis", at, dir: Q.z, up: Q.y, size: 27, args: { open: 0.08 } });
  return f;
}
const gone = (t: import("../core/theatre.ts").Theatre): void => t.field.show("sizer", false);

op({
  num: 86, field: chest, also: { skin: breast, right, left, artery },
  start: (t) => { t.body.rhythm = "af"; },
  steps: {
    sternotomy: openGoals(),
    bypass: cannulate({ act: 400 }),
    "cross-clamp": clampGoals(),
    "mitral-exploration": [
      { do: "cut", slit: "atriotomy", say: n("Open the right atrium, parallel to the groove", "平行房室沟切开右心房"), then: cleanCut("atriotomy") },
      { do: "cut", in: "right", slit: "septum", tool: "microblade", say: n("Cut the septum through the oval fossa to reach the left atrium", "经卵圆窝切开房间隔，进入左心房") },
      { do: "look", in: "left", spots: ["anterior", "posterior", "appendage"], say: n("Look at the mitral leaflets, chalky and drawn in, and at the clot in the mouth of the appendage", "查看二尖瓣：瓣叶钙化挛缩；左心耳口可见血栓") },
      { do: "take", margin: "clot", tool: "forceps", say: n("Lift the thrombus out of the appendage in one piece", "将左心耳血栓完整取出") },
      { do: "wash", at: "appendage", ml: 200, of: n("the appendage and the atrium", "左心耳与左心房") },
    ],
    ablation: [
      { do: "cut", slit: "veins", tool: "rf-wand", say: n("Draw the ablation line round the openings of the pulmonary veins, keeping full contact", "沿肺静脉开口外侧做消融线，保持贴靠") },
      { do: "cut", slit: "ear-line", tool: "rf-wand", say: n("Carry the line on to the mouth of the appendage", "消融线延伸至左心耳口") },
      { do: "hold", at: "appendage", tool: "needle", s: 2.4, of: n("the mouth of the appendage: sew it shut from inside, in two layers", "左心耳口：自心内双层缝闭") },
    ],
    mvr: [
      { do: "sep", margin: "leaflets", tool: "scissors", share: 0.85, say: n("Cut the calcified leaflets out along the ring, leaving a small rim", "沿瓣环剪除钙化瓣叶，保留少许瓣缘") },
      { do: "take", margin: "leaflets", say: n("Lift the leaflets out and keep them for pathology", "取出瓣叶，留送病理"), then: (t) => t.field.show("chordae", false) },
      { do: "place", prop: "sizer", tol: 3, say: n("Try the sizer: 27 fits the ring", "放入测瓣器：27号合适") },
      { do: "stitch", slit: "mitral-ring", n: 12, first: gone, say: n("Place the valve stitches all round the ring", "环瓣环一周置入缝线") },
      { do: "place", prop: "mosaic-m", tol: 3.4, from: M.at([20, -14, 29]), say: n("Slide the size 27 Mosaic valve down its stitches and seat it", "将27号Mosaic瓣沿缝线推送落座") },
      { do: "hold", at: M.at([0, 0, 2]), tool: "tie", s: 2.4, of: n("the stitches: tie them down round the sewing ring", "缝线：环缝合圈逐一打结") },
      { do: "look", spots: [M.at([0, 0, 1])], s: 0.8, say: n("Check that the three leaflets move freely and nothing is caught", "确认三个瓣叶活动自如，无组织卡压") },
    ],
    tricuspid: [
      { do: "stitch", in: "right", slit: "septum", n: 6, say: n("Close the septum", "缝合房间隔切口") },
      { do: "stitch", slit: "ring-line", n: 9, say: n("Place stitches round the tricuspid ring, leaving out the part near the conduction tissue", "沿三尖瓣环置缝线，避开传导束区域") },
      { do: "place", prop: "ring", tol: 3.4 },
      { do: "wash", at: "valve", ml: 150, of: n("saline into the right ventricle: the leaflets meet", "向右心室注水：瓣叶对合良好") },
      { do: "stitch", in: "main", slit: "atriotomy", n: 8, say: n("Close the right atrium", "缝合右心房切口") },
    ],
    "pa-exploration": [
      { do: "cut", slit: "arteriotomy", say: n("Open the main pulmonary artery lengthwise", "纵行切开主肺动脉"), then: cleanCut("arteriotomy") },
      { do: "look", in: "artery", spots: ["cusp1", "cusp2", "cusp3", "cusp4"], say: n("Count the leaflets: four, two larger and two smaller", "清点瓣叶：四叶，两大两小") },
      { do: "sep", margin: "leaflets", tool: "scissors", share: 0.85, say: n("Cut the four leaflets out along the ring", "沿瓣环剪除四个瓣叶") },
      { do: "take", margin: "leaflets", say: n("Lift them out and keep them for pathology", "取出瓣叶，留送病理") },
    ],
    pvr: [
      { do: "place", prop: "sizer", tol: 3, say: n("Try the sizer: 25 fits", "放入测瓣器：25号合适") },
      { do: "stitch", slit: "pulmonary-ring", n: 12, first: gone, say: n("Place the valve stitches round the pulmonary ring", "环肺动脉瓣环一周置入缝线") },
      { do: "place", prop: "mosaic-p", tol: 3.4, from: [22, -18, 6], say: n("Seat the size 25 Mosaic valve, its posts pointing up the artery", "将25号Mosaic瓣落座，瓣脚朝向肺动脉远端") },
      { do: "hold", at: Q.at([0, 0, 4]), tool: "tie", s: 2.4, of: n("the stitches: tie them down", "缝线：逐一打结") },
      { do: "stitch", in: "main", slit: "arteriotomy", n: 7, say: n("Close the pulmonary artery", "缝合肺动脉切口") },
    ],
    wean: [...unclampGoals(), { do: "look", spots: [[10, -20, -28], [22, 44, -33], [-40, 0, -36]], s: 0.8, say: n("With the echo, look at both new valves, the tricuspid repair and the ventricles", "结合食管超声评估两枚人工瓣、三尖瓣成形及心室功能") }, ...weanGoals({ tapes: true }).slice(0, 2)],
    closure: [...weanGoals({ tapes: true }).slice(2), ...closeGoals()],
  },
  hazards: { "handle-heart": { hurts: ["heart"], notes: ["over-retract"] }, "skip-deairing": { notes: ["forced"] } },
  synthetic: [
    "the approach, cannulation sites, purse strings and tapes, and pump flow 2.2 to 2.6 L/min/m²",
    "ACT of 400 s or more before cannulation",
    "cardioplegia into the aortic root and its volume",
    "atrial fibrillation as the rhythm at the start",
    "the thrombus lifted out in one piece, and its size",
    "radiofrequency as the energy, with one line round the vein openings and one to the appendage; the appendage sewn shut from inside, which guidance advises and the record does not mention",
    "how much leaflet and rim is cut away",
    "sizers, and twelve stitches for each new valve",
    "a ring for the tricuspid repair, with nine stitches",
    "saline volumes",
    "de-airing through the root needle",
    "protamine 0.8 to 1.2 mg per 100 U of heparin",
    "two drains, pacing wires, sternal wires and layered closure",
    "sizes and shape of the heart and its chambers",
  ],
});
