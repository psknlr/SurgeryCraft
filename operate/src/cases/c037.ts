/** 037 · Dual-chamber pacemaker: pocket under the left collar bone, then two leads on the X-ray screen. */
import type { FieldSpec } from "../core/field.ts";
import type { V3 } from "../core/vec.ts";
import { along, chest, vessel } from "../fields/fluoro.ts";
import { bed, over, pouch } from "../fields/pocket.ts";
import { n, op } from "./book.ts";

const VEIN: V3[] = [[118, 72, 34], [84, 82, 22], [44, 78, 8], [6, 70, 0], [-20, 60, -4], [-26, 38, -4], [-27, 14, -2]];
const RV: V3[] = [...VEIN, [-18, -8, 6], [2, -24, 14], [18, -22, 18], [26, -12, 18]];
const RA: V3[] = [...VEIN.slice(0, 6), [-30, 18, -2], [-32, 2, 4], [-22, -2, 14], [-14, 12, 20], [-16, 20, 20]];
const IVC: V3[] = [...VEIN, [-26, -16, -6], [-22, -60, -10], [-20, -120, -12]];

const screen = (): FieldSpec => ({
  view: "xray", size: 215, camera: { at: [20, 0, 620], target: [20, 0, 0], up: [0, 1, 0], fov: 23 },
  volumes: chest({ heartSize: 1.08, beats: 3.4 }),
  tubes: [vessel("vein", ["the axillary vein", "腋静脉"], VEIN, 5, "vein")],
  props: [along("wire", ["the guidewire", "导丝"], "guidewire", IVC, 0.7), along("rv", ["the ventricular lead", "心室导线"], "lead", RV, 1.1, { poles: 2 }), along("ra", ["the atrial lead", "心房导线"], "lead", RA, 1.1, { poles: 2 }), along("sheath", ["the peel-away sheath", "可撕开鞘"], "catheter", VEIN.slice(0, 4), 2.1, { mat: "steel" })],
  spots: { rvTip: [26, -12, 18], raTip: [-16, 20, 20], entry: [108, 76, 32] },
  lo: [-150, -130, -90], hi: [150, 130, 80],
});
function skin(): FieldSpec {
  const b = bed({ fat: 11, len: 52, max: 36, cut: 13, dome: [10, 8] }), room = pouch([2, -9, -15], [25, 18, 6]);
  return {
    ...over(108), volumes: [{ ...b.volume, name: n("the chest wall", "胸壁") }], slits: [b.slit],
    tubes: [{ id: "cephalic", name: n("the cephalic vein", "头静脉"), kind: "vein", pts: [[46, -34, -15], [38, -8, -15.5], [40, 18, -16], [30, 40, -18]], r: 1.7, flow: "vein", critical: true }],
    regions: { pocket: { in: "skin", region: room, lo: [-24, -28, -22], hi: [28, 10, -10], name: n("the fascia of the chest muscle, room for the pacemaker", "胸大肌筋膜表面的囊袋") } },
    props: [
      { id: "leads", name: n("the two leads, tied to the fascia", "固定于筋膜的两根导线"), model: "cannula-cpb", at: [0, 0, 0], size: 1.1, args: { along: [[22, 26, -13], [16, 14, -12], [2, 8, -10], [-14, -2, -8], [-10, -20, -7]] as V3[], mat: "blue" } },
      { id: "can", name: n("the pacemaker", "起搏器"), model: "pacemaker", at: [2, -9, -13.5], dir: [0, 0, 1], up: [0, 1, 0], size: 40 },
      { id: "bench", name: n("the pacemaker, beside the wound", "切口旁的起搏器"), model: "pacemaker", at: [2, -31, 3], dir: [0, 0, 1], up: [0, 1, 0], size: 40 },
    ],
    spots: { in1: [-24, 0, 0], in2: [0, 0, 0], in3: [24, 0, 0], deep: [2, -14, -8], header: [2, -16, 8], sleeves: [9, 11, -10], bleed: [2, -14, -14] },
    lo: [-65, -50, -46], hi: [65, 50, 14], drape: { shape: "slot", w: 104, h: 80, z: 0 }, breathes: [0, 0, 0.8],
  };
}
op({
  num: 37, field: skin, also: { screen },
  start: (t) => { t.body.rhythm = "lbbb"; },
  steps: {
    "local-infiltration": [{ do: "inject", spots: ["in1", "in2", "in3", "deep"], ml: 20, of: n("the skin, the fat and the pocket", "皮肤、皮下与囊袋区") }],
    pocket: [{ do: "cut", slit: "wound" }, { do: "open", slit: "wound" }, { do: "clear", region: "pocket", share: 0.5, say: n("Free a pocket on the chest muscle with the blunt dissector", "用分离钳在胸大肌筋膜表面钝性分离囊袋") }, { do: "seal" }],
    access: [
      { do: "drill", in: "screen", tool: "cannula", at: [124, 66, 40], to: [104, 77, 29], r: 0.8, of: n("the axillary vein", "腋静脉"), then: (t) => { t.field.tubes.get("vein")!.dye = 0.9; } }, { do: "thread", prop: "wire", route: "vein", to: 1, then: (t) => { t.field.tubes.get("vein")!.dye = 0; }, say: n("Pass the wire down past the heart into the lower cava: it is in a vein", "送入导丝，越过心影进入下腔静脉，证实在静脉系统内") },
      { do: "thread", prop: "sheath", tool: "catheter", route: "vein", to: 1, then: (t) => t.field.show("wire", false), say: n("Slide the peel-away sheath in over the wire, then take out dilator and wire", "沿导丝送入可撕开鞘，撤出扩张器与导丝") }],
    "rv-lead": [
      { do: "press", label: n("Ask for pacing to stand ready", "请准备好体外起搏"), cue: "click" },
      { do: "thread", prop: "rv", route: "vein", to: 1, say: n("Pass the lead across the valve to the septum. Hold to advance, ease off when it resists", "将导线经三尖瓣送至室间隔。按住推进，遇阻力即松") },
      { do: "hold", at: "rvTip", tool: "driver", s: 1.6, of: n("the lead tip: turn the screw into the septum", "导线头端：旋出螺旋固定于室间隔") },
      { do: "hold", at: "rvTip", tool: "probe", s: 2.2, of: n("the ventricular lead: R wave", "心室导线：R波振幅"), reads: { label: n("R wave", "R波振幅"), from: 0, to: 9.4, unit: "mV", digits: 1 } },
      { do: "hold", at: "rvTip", tool: "probe", s: 1.6, of: n("the ventricular lead: impedance", "心室导线：阻抗"), reads: { label: n("Impedance", "阻抗"), from: 0, to: 680, unit: "Ω", digits: 0 } },
      { do: "hold", at: "rvTip", tool: "probe", s: 2.2, of: n("the ventricular lead: threshold. Ask her to breathe in deeply and cough: it holds, and the diaphragm does not twitch", "心室导线：起搏阈值。嘱深吸气、咳嗽：导线稳定，无膈肌刺激"), reads: { label: n("Threshold", "起搏阈值"), from: 2.6, to: 0.6, unit: "V", digits: 1 }, then: (t) => { t.body.rhythm = "paced"; t.body.pacedRate = 60; } },
    ],
    "ra-lead": [
      { do: "thread", prop: "ra", route: "vein", to: 1, say: n("Pass the second lead and let it curl into the atrial appendage", "送入第二根导线，使其弯入右心耳") },
      { do: "hold", at: "raTip", tool: "driver", s: 1.4, of: n("the atrial lead tip: turn the screw in", "心房导线头端：旋出螺旋固定") },
      { do: "hold", at: "raTip", tool: "probe", s: 2, of: n("the atrial lead: P wave", "心房导线：P波振幅"), reads: { label: n("P wave", "P波振幅"), from: 0.4, to: 2.8, unit: "mV", digits: 1 } },
      { do: "hold", at: "raTip", tool: "probe", s: 1.6, of: n("the atrial lead: threshold", "心房导线：起搏阈值"), reads: { label: n("Threshold", "起搏阈值"), from: 2.4, to: 0.8, unit: "V", digits: 1 } },
      { do: "hold", at: "entry", tool: "hand", s: 1.6, of: n("the sheath: split it and peel it back, both leads held still", "鞘管：固定两根导线，撕开并撤出"), then: (t) => t.field.show("sheath", false) },
    ],
    connect: [{ do: "place", prop: "leads", in: "main" }, { do: "hold", at: "sleeves", tool: "tie-needle", s: 1.6, of: n("the sleeve of each lead: tie it down to the fascia, so that the lead cannot slip", "两根导线的固定袖套：缝扎于胸大肌筋膜，防止导线移位") }, { do: "place", prop: "bench", say: n("Bring the pacemaker to the leads and slide both pins home in its header", "将起搏器移至导线旁，把两根导线插头推入接口") },
      { do: "hold", at: "header", tool: "driver", s: 1.6, of: n("the set screws of the header", "接口紧固螺丝") },
      { do: "press", label: n("Set dual-chamber mode: each P wave is sensed, and each is followed by a paced beat", "程控为双腔模式：心房感知良好，心室起搏跟随"), cue: "click", then: (t) => { t.body.pacedRate = 70; } }],
    closure: [
      { do: "wash", at: "bleed", ml: 100, first: (t) => t.field.show("bench", false) }, { do: "seal" },
      { do: "place", prop: "can", say: n("Coil the spare lead and lay the pacemaker on top of it in the pocket", "盘绕余线，将起搏器压于其上放入囊袋") }, { do: "stitch", slit: "wound", n: 6, say: n("Close the wound in layers", "逐层缝合切口") },
    ],
  },
  hazards: { "no-pacing-backup": { notes: ["forced"] } },
  synthetic: ["whole technique: the report records that a pacemaker was implanted, not how", "volume of local anaesthetic", "lead test values", "pacing rates 60 and 70/min", "route through the axillary vein", "one peel-away sheath drawn for both leads", "one stitch stands for tying down both sleeves"],
});
