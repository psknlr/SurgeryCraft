/** 1 · A hole in the right diaphragm lets dialysate into the chest: found with blue dye, closed with a running stitch. */
import type { FieldSpec } from "../core/field.ts";
import { add, mad, mul, norm, type V3 } from "../core/vec.ts";
import { cut, ellipsoid, grow, rough, tube } from "../core/sdf.ts";
import { closeUp, dome, falciform, front, laid, land, liver, morePorts, openEntry, pelvisView, runOn, scope, slope, type PortAt } from "../fields/lap.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, 0], mm: 10, name: ["camera", "观察孔"] },
  { at: [-72, 0], mm: 12, name: ["main working", "主操作孔"] },
  { at: [2, 92], mm: 5, name: ["assisting", "副操作孔"] },
  { at: [-98, 42], mm: 5, name: ["traction", "牵拉孔"] },
  { at: [-26, 88], mm: 5, name: ["liver-retraction", "肝脏牵拉孔"] },
];
const DRAIN: V3[] = [[-108, 96, -2], [-112, 100, 12], [-119, 109, 20], [-132, 122, 18], [-160, 140, 8]];
const EYE: V3 = [14, 2, 78];
function field(): FieldSpec {
  const lo: V3 = [-122, -92, -118], hi: V3 = [116, 96, 24];
  const d = dome({ c: [-4, 4, -12], r: [116, 90, 98], thick: 5.4, h: 1.75, lo, hi, tendon: [{ c: [-14, 28, -104], r: [62, 44, 40] }, { c: [46, 2, -92], r: [40, 30, 34] }] });
  const mid = land(d.solid, [-6, 38, 20], [-0.06, 0.02, -1]), out = slope(d.solid, mid);
  const line = [-25, -13, 0, 13, 25].map((t): V3 => land(d.solid, [mid[0] + t * 0.97, mid[1] + t * 0.24, 20], [0, 0.02, -1]));
  // a hole right through: its edges are held apart by the pull of the muscle round it
  const gap = tube(line, 1.6), thru = (x: number, y: number, z: number): number => { if (gap(x, y, z) > 10) return 9; let m = 1e9; for (let k = -7; k <= 7; k++) m = Math.min(m, gap(x - out[0] * k, y - out[1] * k, z - out[2] * k)); return m; };
  const lung = rough(ellipsoid([-14, 40, -150], [92, 62, 42]), 1.2, 16, 2);
  const L = cut(liver({ at: [34, -46, -14], k: 1.04 }), grow(d.solid, 0.5));
  const fal = cut(falciform([[80, -30, 8], [74, -16, -18], [66, -2, -44], [58, 4, -72], [54, 0, -90]], [[88, 78, 0], [84, 74, -30], [76, 66, -58], [66, 52, -82], [58, 26, -100]], 6), grow(d.solid, -1.5));
  const grip = land(L, [-34, 80, -44], [0, -1, 0]), face = slope(L, grip), back = norm(add([-0.42, 0.62, 0.72], mul(face, 0)));
  const flat = norm(add(back, mul(face, 0.12 - (back[0] * face[0] + back[1] * face[1] + back[2] * face[2]))));
  const wet = [-7, -12, -20, -30, -42, -56].map((y, i): V3 => land(d.solid, [mid[0] + 4 * Math.sin(i * 1.4), mid[1] + y, 20], [0, 0.02, -1]));
  return {
    ...scope(EYE, [-8, 16, -78], 108, [0.12, -0.95, -0.28]),
    volumes: [
      { ...d.spec, solid: cut(d.solid, thru) },
      { id: "lung", name: n("the lung", "肺"), solid: lung, lo: [-104, -26, -190], hi: [80, 104, -104], h: 2.6, moves: 0, still: true, layers: [{ kind: "lung" }] },
      { id: "liver", name: n("the liver", "肝脏"), solid: L, lo: [-116, -90, -112], hi: [112, 40, 14], h: 1.9, moves: 0.6, critical: true, layers: [{ kind: "hepar" }] },
      { id: "falciform", name: n("the falciform ligament", "镰状韧带"), solid: fal, lo: [40, -44, -110], hi: [104, 90, 20], h: 1.5, moves: 0.7, layers: [{ kind: "omentum", in: (x, y, z) => fal(x, y, z) + 2.6 }, { kind: "thinPeritoneum" }] },
    ],
    slits: [{ id: "defect", name: n("the diaphragmatic defect", "膈肌缺损"), path: line, out, depth: 9, max: 20, in: ["diaphragm"], open: true, thread: "prolene" }],
    props: [
      { id: "fan", name: n("the liver retractor", "肝脏拉钩"), model: "fan", at: mad(grip, face, 2.4), dir: flat, up: face, size: 30, on: "liver" },
      laid("dye", ["the methylene blue", "亚甲蓝"], "seep", 7, wet, { out }),
      laid("seam", ["the running suture", "连续缝线"], "running", 7, line, { out, n: 10, gauge: 0.42 }),
      laid("airway", ["the airway pressure", "气道压力"], "seep", 1, wet, { out }),
    ],
    spots: { nine: mid, dome: land(d.solid, [40, 56, 20], [0, 0, -1]), right: land(d.solid, [-70, 34, 0], [-0.3, 0, -1]), hiatus: land(d.solid, [66, 4, 10], [0, 0, -1]) },
    lo, hi, breathes: [0.3, -1.6, 1.2],
  };
}
/** The dialysis catheter runs down the front wall and lies curled behind the womb. */
const CATH: V3[] = [[-46, 58, 40], [-50, 40, 14], [-42, 10, 6], [-24, -18, 2], [-4, -34, -6], [16, -40, -18], [24, -42, -36], [12, -42, -48], [-4, -44, -40], [-6, -46, -26], [6, -48, -18], [18, -50, -24]];
const survey = (): FieldSpec => pelvisView({ props: [laid("catheter", ["the dialysis catheter", "腹膜透析管"], "line", 2.5, CATH, { mat: "white", stripe: "blue", holes: 26 }, true)], spots: { tip: [10, -44, -34], cuff: [-44, 22, 9] } });
op({
  num: 1, field,
  also: { pelvis: survey, skin: () => front({ ports: PORTS, target: [-30, 42], size: 236, extra: { tubes: [{ id: "drain", name: n("the right chest drain", "右侧胸腔引流管"), kind: "silicone", pts: DRAIN, r: 4.4, flow: "air", critical: true }], props: [{ id: "tie", name: n("the drain's stitch", "引流管固定线"), model: "ligature", at: [-112, 100, 13], dir: [-0.5, 0.75, 0.4], size: 5, shown: true }] } }) },
  steps: {
    access: openEntry([12, 14]),
    ports: morePorts(1, 4),
    explore: [
      { do: "look", in: "pelvis", spots: ["cuff", "tip", "womb", "bladder"], say: n("Look round first: the dialysis catheter in its place, smooth peritoneum in the pelvis", "先全面探查：腹膜透析管位置正常，盆腔腹膜光滑") },
      { do: "place", in: "main", prop: "fan", tool: "grasper", tol: 4, say: n("Lay the retractor on the dome of the liver and press it down", "将拉钩置于肝脏膈面，向下牵开"), then: (t) => { t.field.vols.get("liver")!.poseGoal = [0, -30, 5]; t.field.vols.get("falciform")!.poseGoal = [2, -13, 2]; } },
      { do: "look", spots: ["right", "dome"], say: n("Look over the abdominal face of the right diaphragm", "观察右侧膈肌腹面") },
    ],
    dye: [
      { do: "inflate", prop: "dye", tool: "syringe", label: n("0.5% methylene blue through the chest drain", "经胸腔引流管注入0.5%亚甲蓝"), unit: "mL", ok: [19, 21], max: 26, s: 4, say: n("Hold to have the dye pushed in through the chest drain, 20 mL, and watch the diaphragm", "按住，经胸腔引流管推注亚甲蓝20 mL，同时观察膈面"), first: (t) => t.field.show("dye"), then: (t) => { const f = t.field, at = f.spot("nine"); f.wheals.push({ at, n: norm(f.props.get("dye")!.spec.args!.out as V3), r: 24, h: 0.6, tint: 1 }); f.props.get("dye")!.goalPhase = 1; } },
      { do: "hold", at: "nine", tool: "probe", s: 1.8, of: n("the hole at 9 o'clock in the central tendon: measure it", "中心腱9点钟处的缺损：测量大小"), reads: { label: n("Length of the defect", "缺损长径"), from: 0, to: 5, unit: "cm", digits: 1 } },
    ],
    repair: [{ do: "stitch", slit: "defect", n: 9, say: n("Close the hole from one end to the other: bites 10 mm from the edge, 5 mm apart", "自一端向另一端连续缝合：边距10 mm，针距5 mm"), then: runOn("defect", "seam") }],
    "leak-test": [
      { do: "wash", at: "nine", ml: 200, of: n("the repair", "修补处"), then: (t) => { t.field.show("dye", false); t.field.wheals.length = 0; } },
      { do: "inflate", prop: "airway", tool: "probe", label: n("sustained lung inflation: airway pressure", "持续膨肺：气道压"), unit: "cmH₂O", ok: [29, 31], max: 45, s: 3.4, say: n("Hold while the lungs are kept inflated at 30 cmH₂O, and look for bubbles through the saline", "按住，持续膨肺至30 cmH₂O，观察盐水中有无气泡"), on: (t, v) => { const f = t.field, k = Math.min(1, v / 30); f.soft.holds.set("lungs", { at: f.spot("nine"), to: mul(f.props.get("seam")!.spec.args!.out as V3, 7 * k), r: 46, grip: 0.7 }); }, then: (t) => { t.field.soft.holds.delete("lungs"); } },
      { do: "look", spots: ["nine"], s: 1, say: n("No bubbles: look along the whole suture line", "无气泡：沿缝合线全长观察") },
    ],
    closure: [{ do: "dry", then: (t) => { t.field.show("fan", false); t.field.vols.get("liver")!.poseGoal = [0, 0, 0]; t.field.vols.get("falciform")!.poseGoal = [0, 0, 0]; } }, ...closeUp(PORTS)],
  },
  hazards: { "clamp-chest-drain": { hurts: ["drain"] } },
  synthetic: ["open first port, away from the dialysis catheter", "where the ports lie to the nearest centimetre or two", "the hole lies in the front part of the tendon of the right dome, as 9 o'clock with the hiatus at 12", "methylene blue pushed in over a few seconds", "200 mL of saline run over the repair for the leak test", "ports of 10 mm and more closed in the deep layer first, then single skin stitches", "the way the drain leaves the chest"],
});
