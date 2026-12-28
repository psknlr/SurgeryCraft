/** 150 · A lost occluder in the right ventricle: patch closure of a doubly committed subarterial defect, removal of the occluder, tricuspid annuloplasty. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { V3 } from "../core/vec.ts";
import { cleanCut, APEX, ARTERIOTOMY, ATRIOTOMY, breast, bypassGear, cannulate, circle, clampGoals, closeGoals, openChest, openGoals, openVessel, patchTable, remove, rightAtrium, rightVentricle, taken, TV, unclampGoals, VSD, weanGoals } from "../fields/heart.ts";
import { n, op } from "./book.ts";

const VENT: V3 = [-6, -21, -32];
function chest(): FieldSpec {
  const f = openChest({ closed: true });
  f.props!.push(...bypassGear());
  f.slits!.push(ATRIOTOMY, ARTERIOTOMY);
  return f;
}
function atrium(): FieldSpec {
  const f = rightAtrium({ gap: 1.5 }), c = TV.c, a = TV.ap, p = (k: number, z: number): V3 => [c[0] + Math.cos(a) * TV.r[0] * k, c[1] + Math.sin(a) * TV.r[1] * k, z];
  f.slits = [
    { id: "fossa", name: n("the floor of the oval fossa", "卵圆窝底"), path: [[-11, -21, -34], [-6, -21, -35], [-1, -21, -34]], out: [0, 0.1, 1], depth: 4.5, max: 6, in: ["room"], thread: "prolene" },
    { id: "commissure", name: n("the ring at the anteroposterior commissure", "前后瓣交界处瓣环"), path: [p(0.62, -34), p(0.8, -33), p(0.98, -31), p(1.12, -29)], out: [0, 0, 1], depth: 4, max: 4, in: ["tricuspid"], thread: "prolene", open: true },
  ];
  const vent: PropSpec = { id: "vent", name: n("the left heart vent", "左心引流管"), model: "line", at: VENT, up: [0, 1, 0], size: 2.4, args: { along: [[0, 2, -9], [0, 0, 0], [-3, -5, 16], [-12, -22, 34], [-24, -70, 40]], blood: "bloodA", wound: 0 } };
  f.props!.push(vent, taken(vent, [-14, -15, 24]));
  return f;
}
function artery(): FieldSpec {
  const f = openVessel({ kind: "pulmonary", vsd: true });
  f.props!.push({ id: "patch", name: n("the pericardial patch", "心包补片"), model: "patch-sheet", at: VSD.at([0, 0, 0.9]), dir: VSD.z, up: VSD.y, size: 13, args: { w: 13.6, h: 13.6, bow: 0.8, sq: 2 } });
  f.slits = [{ id: "rim", name: n("the edge of the defect", "缺损边缘"), path: circle(VSD, 6.6, 0.5), out: VSD.z, depth: 1.5, max: 1, in: ["room"], thread: "prolene", spring: 0 }];
  return f;
}
function ventricle(): FieldSpec {
  const f = rightVentricle({ occluder: true });
  f.props!.push(taken(f.props!.find((p) => p.id === "occluder")!, [22, -22, 48]));
  return f;
}

op({
  num: 150, field: chest, also: { skin: breast, atrium, artery, ventricle, table: () => patchTable({ w: 14, h: 14 }) },
  steps: {
    sternotomy: openGoals(),
    cpb: cannulate(),
    arrest: clampGoals(),
    atriotomy: [
      { do: "cut", slit: "atriotomy", say: n("Open the right atrium, parallel to the groove", "平行房室沟切开右心房"), then: cleanCut("atriotomy") },
      { do: "cut", in: "atrium", slit: "fossa", tool: "microblade", say: n("Make a small cut in the oval fossa for the vent", "在卵圆窝做一小切口以放置引流") },
      { do: "place", prop: "vent", tol: 3.4, say: n("Pass the vent through it into the left atrium", "经此将引流管送入左心房") },
      { do: "look", spots: ["septal", "anterior", "posterior", "sinus"], say: n("Look over the septum and the tricuspid valve: the defect is not here but higher, just below the pulmonary valve", "检查房间隔、室间隔与三尖瓣：缺损不在此处，位于其上方、肺动脉瓣下（干下型）") },
    ],
    "pa-repair": [
      { do: "cut", in: "main", slit: "arteriotomy", say: n("Open the main pulmonary artery lengthwise", "纵行切开主肺动脉"), then: cleanCut("arteriotomy") },
      { do: "hold", in: "artery", at: "valve", tool: "retractor", s: 1.6, of: n("the valve leaflets: draw them aside to see the defect just below", "肺动脉瓣叶：牵开以显露其正下方的缺损"), then: (t) => { t.field.show("cusps", false); t.field.show("cusps-back"); } },
      { do: "hold", at: VSD.at([0, 0, 0.5]), tool: "probe", s: 1.6, of: n("the defect, to size it", "测量缺损"), reads: { label: n("Across the defect", "缺损直径"), from: 0, to: 10, unit: "mm" } },
      { do: "sep", in: "table", margin: "patch", tool: "scissors", say: n("Cut the pericardial patch a little larger than the hole", "将心包补片剪裁至略大于缺损") }, { do: "take", margin: "patch" },
      { do: "place", in: "artery", prop: "patch", tol: 3, from: [18, -16, 2] },
      { do: "stitch", slit: "rim", n: 10, say: n("Sew the patch down all round with 5-0 polypropylene, shallow bites where the valve ring forms the rim", "5-0聚丙烯线环周连续缝合补片，靠瓣环处浅缝") },
      { do: "look", spots: [VSD.at([0, 0, 1])], s: 0.8, say: n("Check that the patch lies flat, with no gap at its edge", "确认补片平整，边缘无缝隙") },
    ],
    occluder: [
      { do: "look", in: "ventricle", spots: ["chordae", "papillary", "apex"], say: n("Look into the right ventricle through the tricuspid valve and find the occluder at the apex", "经三尖瓣探查右心室，在心尖部找到封堵器") },
      { do: "clear", region: "adhesion", tool: "micro-dissector", share: 0.72, say: n("Free the scar from the occluder little by little, along its edge, without pulling", "沿封堵器边缘一点点分离粘连，切勿牵拉") },
      { ...remove("occluder", APEX.at([0, 0, 1.4]), n("Now that it is loose, lift the occluder out through the valve", "完全松动后，经瓣口取出封堵器")), tol: 6 } as Goal,
      { do: "look", spots: ["apex", "papillary"], say: n("Check the apex and the chordae: whole, no tear", "检查心尖和腱索：完整，无撕裂") },
    ],
    "septum-deair": [
      { ...remove("vent", VENT, n("Draw the vent out as the left heart fills", "左心充盈时拔出引流管")), in: "atrium" },
      { do: "wash", at: "fossa", ml: 200, of: n("saline over the septum, so that air leaves the left atrium as the lungs are inflated", "盐水灌注房间隔处，膨肺排出左心气体") },
      { do: "stitch", slit: "fossa", n: 4, say: n("Close the cut in the septum", "缝合房间隔切口") },
    ],
    tricuspid: [
      { do: "wash", at: "valve", ml: 150, of: n("saline into the right ventricle: a small leak shows at the anteroposterior commissure", "向右心室注入盐水：前后瓣交界处见少量反流") },
      { do: "stitch", slit: "commissure", n: 3, say: n("Draw the ring together at the anteroposterior commissure", "在前后瓣交界处缝缩瓣环") },
      { do: "wash", at: "valve", ml: 150, of: n("saline again: the leaflets meet", "再次注水试验：瓣叶对合良好") },
    ],
    release: [...unclampGoals(), { do: "look", spots: [[10, -20, -28], [22, 44, -33], [-40, 0, -36]], s: 0.8, say: n("With the echo, look at the patch, the valves and how the heart fills", "结合食管超声评估补片、瓣膜及心脏充盈") }],
    closure: [
      { do: "stitch", slit: "arteriotomy", n: 7, say: n("Close the pulmonary artery", "缝合主肺动脉切口") }, { do: "stitch", slit: "atriotomy", n: 8, say: n("Close the right atrium, then let go the two snares round the cavae", "缝合右心房切口，随后松开上、下腔静脉阻断带"), then: (t) => { t.field.show("tape-svc", false); t.field.show("tape-ivc", false); } },
      ...weanGoals(), ...closeGoals(),
    ],
  },
  hazards: { "yank-occluder": { hurts: ["room"], notes: ["outside"] }, "cannulate-before-act": { notes: ["setting"] } },
  synthetic: [
    "the approach, cannulation sites, purse strings and tapes, and pump flow 2.2 to 2.6 L/min/m²",
    "ACT of 480 s or more before cannulation",
    "cardioplegia into the aortic root and its volume",
    "size and shape of the cut in the fossa, and the path of the vent",
    "the patch cut from the patient's own pericardium on a table, about 13 mm across",
    "number of stitches in every suture line",
    "the look and extent of the scar round the occluder",
    "saline volumes for the tests and the de-airing",
    "closing the artery and atrium after the clamp is off, as the record's order gives it",
    "protamine 0.8 to 1.2 mg per 100 U of heparin",
    "two drains, pacing wires, sternal wires and layered closure",
    "sizes and shape of the heart and its chambers",
    "the snares let go once the atrium is closed",
  ],
});
