/** 135 · Transvenous defibrillator for Brugada syndrome: pocket on the left, shock lead to the right ventricle on the X-ray screen. */
import type { FieldSpec } from "../core/field.ts";
import type { V3 } from "../core/vec.ts";
import { carm, chest, generator, IVC, LABEL, LEFT_VEIN, lumen, needle, passed, pocket, pulled, reads, RV_APEX, SVC, watch } from "../fields/cath.ts";
import { n, op } from "./book.ts";

const size = 225, U = size / 100, LEAD: V3[] = [...LEFT_VEIN, ...RV_APEX], DOWN: V3[] = [...LEFT_VEIN, ...[...IVC].reverse()], IN: V3 = [104, 66, 48], VEIN: V3 = [76, 96.6, 34];
const screen = (): FieldSpec => {
  const c = chest({ size, y0: -125, y1: 145, beats: 3 });
  return {
    ...carm(size, [20, 16, 0]), volumes: c.volumes, tubes: [lumen("vein", ["the axillary vein", "腋静脉"], [...LEFT_VEIN.slice(0, 6), ...SVC.slice(1)], 5, { flow: "vein" })],
    props: [
      ...c.props, needle("needle", IN, VEIN, U), passed("wire", ["the guidewire", "导丝"], "wire", DOWN, U, { to: 0.92 }), passed("sheath", ["the peel-away sheath", "可撕开鞘"], "sheath", LEFT_VEIN, U, { to: 0.5 }), pulled("peel", ["the peel-away sheath", "可撕开鞘"], "sheath", LEFT_VEIN, U, { from: 0.5 }),
      passed("lead", ["the defibrillation lead", "除颤导线"], "icd", LEAD, U, { beat: [-0.8, 1.6, 0] }),
    ],
    spots: { tip: RV_APEX[4], coil: RV_APEX[2], ring: RV_APEX[3] },
  };
};
op({
  num: 135, field: () => pocket({ leads: 1, props: [generator("can", ["the defibrillator, its lead coiled beneath", "除颤器及盘绕其下的导线"], "icd", 1), generator("bench", ["the defibrillator", "除颤器"], "icd", 1, -1, { bench: true })] }), also: { screen },
  start: watch,
  steps: {
    "local-infiltration": [{ do: "inject", spots: ["in1", "in2", "in3", "in4", "deep"], ml: 20, of: n("the skin along the cut, the fat, and the pocket down to the fascia", "切口皮肤、皮下脂肪与深达筋膜的囊袋区") }],
    pocket: [
      { do: "cut", slit: "wound" }, { do: "open", slit: "wound" },
      { do: "clear", region: "pocket", share: 0.45, say: n("Sweep the fat off the chest muscle with the blunt dissector until the can will fit", "用分离钳在胸大肌筋膜表面钝性分离，直至可容纳除颤器") }, { do: "seal" },
    ],
    "venous-access": [
      { do: "drill", in: "screen", tool: "cannula", at: IN, to: VEIN, r: 1, prop: "needle", of: n("the axillary vein over the first rib, until dark blood comes back", "第一肋表面处的腋静脉，见暗红色回血为止") },
      { do: "thread", prop: "wire", route: "vein", to: 1, say: n("Pass the wire down past the heart into the lower cava: that proves it is in a vein", "送入导丝，越过心影进入下腔静脉，证实在静脉系统内"), then: (t) => t.field.show("needle", false) },
      { do: "thread", prop: "sheath", tool: "catheter", route: "vein", to: 1, say: n("Slide the peel-away sheath in over the wire", "沿导丝送入可撕开鞘"), then: (t) => t.field.show("wire", false) },
    ],
    "lead-placement": [
      { do: "thread", prop: "lead", tool: "catheter", route: "vein", to: 1, say: n("Pass the lead through the valve to the right ventricle, the coil lying below the valve. Ease off when it resists", "将除颤导线经三尖瓣送入右心室，使线圈位于瓣下。遇阻力即松") },
      { do: "hold", at: "tip", tool: "driver-lead", s: 1.8, of: n("the lead tip: turn the clip and watch the helix come out into the muscle", "导线头端：旋转旋钮夹，透视下看螺旋旋入心肌") },
      { do: "thread", prop: "peel", tool: "hand", route: "vein", to: 1, first: (t) => t.field.show("sheath", false), say: n("Split the sheath and peel it back, the lead held still", "固定导线，撕开并撤出鞘管"), then: (t) => t.field.show("peel", false) },
    ],
    "lead-testing": [
      reads("tip", n("the lead: sensing", "除颤导线：感知"), LABEL.r, 0, 11, "mV"),
      reads("tip", n("the lead: pacing threshold at 0.5 ms", "除颤导线：0.5 ms 起搏阈值"), LABEL.v, 3, 0.6, "V", 1, { first: (t) => { t.body.rhythm = "paced"; t.body.pacedRate = 90; }, then: (t) => { t.body.rhythm = "sinus"; } }),
      reads("ring", n("the lead: pacing impedance", "除颤导线：起搏阻抗"), LABEL.z, 0, 640, "Ω", 0),
      reads("coil", n("the shock coil", "除颤线圈"), LABEL.hv, 0, 62, "Ω", 0),
    ],
    connect: [
      { do: "clip", in: "main", tube: "lead1", kind: "tie", tool: "tie", at: [0.29, 0.39], first: (t) => t.field.show("lead1"), say: n("Tie the lead's sleeve down to the fascia at both grooves", "在袖套两道凹槽处结扎，将导线固定于筋膜") },
      { do: "place", prop: "bench", say: n("Bring the generator to the lead and slide the pin home in its header", "将除颤器移至导线旁，把导线插头推入接口") },
      { do: "hold", at: [6, -13, 9], tool: "driver", s: 1.8, of: n("the set screw of the header, until the driver clicks", "接口紧固螺丝，直至扳手发出咔嗒声") },
      { do: "place", prop: "can", first: (t) => { t.field.show("bench", false); t.field.show("lead1", false); }, say: n("Coil the spare lead and lay the generator on top of it, in the pocket", "盘绕余线，将除颤器压于其上放入囊袋") },
    ],
    programming: [
      { do: "dial", label: n("the heart rate above which it treats as ventricular fibrillation", "室颤识别频率"), unit: "bpm", min: 150, max: 260, step: 5, start: 170, ok: [200, 230] },
      { do: "dial", label: n("the energy of the first shock", "首次电击能量"), unit: "J", min: 5, max: 40, step: 5, start: 15, ok: [30, 40] },
      reads("header", n("the generator by its programmer: it senses every beat", "程控仪询问除颤器：每搏均感知"), LABEL.r, 0, 11, "mV"),
    ],
    closure: [{ do: "wash", at: "bleed", ml: 200 }, { do: "seal" }, { do: "stitch", slit: "wound", n: 6 }, { do: "hold", at: [0, 0, 0], tool: "swab", s: 1.6, of: n("the dressing, with light pressure", "无菌敷料覆盖，适度加压") }],
  },
  synthetic: ["the whole technique: the report records the implant, not how it was done", "20 mL of local anaesthetic", "route through the axillary vein", "single-coil active-fixation lead at the right ventricular apex", "test values: R wave 11 mV, threshold 0.6 V, impedance 640 Ω, shock impedance 62 Ω", "one ventricular fibrillation zone at 200 to 230 beats a minute with a full-energy first shock"],
});
