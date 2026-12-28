/** 38 · Defibrillator on the left and a contractility modulator on the right: three leads on one septum, kept well apart. */
import type { FieldSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { V3 } from "../core/vec.ts";
import { dist } from "../core/vec.ts";
import { carm, chest, generator, gone, IVC, LABEL, LEFT_VEIN, needle, passed, pocket, pulled, reads, RIGHT_VEIN, watch } from "../fields/cath.ts";
import { n, op } from "./book.ts";

const size = 236, U = size / 100, LOW: V3 = [47, -43, 21], MIDS: V3 = [22, -20, 19], HIGH: V3 = [11, 2, 24], DOWN = [...IVC].reverse(), IN = { l: [104, 66, 48] as V3, r: [-108, 66, 48] as V3 }, VEIN = { l: [76, 96.6, 34] as V3, r: [-80, 96.4, 34] as V3 };
const TIP: Record<string, V3[]> = {
  icd: [...LEFT_VEIN, [-26, 2, 4], [-14, -14, 14], [4, -27, 21], [26, -37, 24], LOW], mid: [...RIGHT_VEIN, [-29, 4, 0], [-22, -14, 10], [-8, -26, 22], [8, -27, 27], MIDS], high: [...RIGHT_VEIN, [-31, 6, 0], [-28, -12, 8], [-14, -24, 22], [2, -19, 31], [9, -8, 30], HIGH],
};
const cm = (a: V3, b: V3): number => Math.round(dist(a, b)) / 10;
const screen = (): FieldSpec => {
  const c = chest({ size, y0: -125, y1: 145, big: 1.08, beats: 1.8 }), b: V3 = [-0.6, 1.2, 0];
  return {
    ...carm(size, [-1, 18, 0]), volumes: c.volumes,
    props: [
      ...c.props, needle("needle-l", IN.l, VEIN.l, U), needle("needle-r", IN.r, VEIN.r, U), passed("wire-l", ["the left guidewire", "左侧导丝"], "wire", [...LEFT_VEIN, ...DOWN], U, { to: 0.92 }), passed("wire-r", ["the right guidewire", "右侧导丝"], "wire", [...RIGHT_VEIN, ...DOWN], U, { to: 0.92 }),
      passed("sheath-l", ["the left peel-away sheath", "左侧可撕开鞘"], "sheath", LEFT_VEIN, U, { to: 0.5 }), passed("sheath-r", ["the right peel-away sheath", "右侧可撕开鞘"], "sheath", RIGHT_VEIN, U, { to: 0.5 }), pulled("peel-l", ["the left peel-away sheath", "左侧可撕开鞘"], "sheath", LEFT_VEIN, U, { from: 0.5 }), pulled("peel-r", ["the right peel-away sheath", "右侧可撕开鞘"], "sheath", RIGHT_VEIN, U, { from: 0.5 }),
      passed("icd", ["the 6935 defibrillation lead", "6935除颤导线"], "icd", TIP.icd, U, { beat: b }), passed("mid", ["the first 5076 lead", "第一根5076导线"], "lead", TIP.mid, U, { beat: b }), passed("high", ["the second 5076 lead", "第二根5076导线"], "lead", TIP.high, U, { beat: b }),
    ],
    spots: { low: LOW, mid: MIDS, high: HIGH, coil: [26, -37, 24], between: [17, -9, 22], far: [35, -32, 20] },
  };
};
const right = (): FieldSpec => pocket({ side: "right", leads: 2, props: [generator("can", ["the CCM device, its leads coiled beneath", "CCM脉冲发生器及盘绕其下的导线"], "ccm", 2, 1, { mirror: true }), generator("bench", ["the CCM device", "CCM脉冲发生器"], "ccm", 2, 1, { bench: true, mirror: true })] });
const numb = (): Goal => ({ do: "inject", spots: ["in1", "in2", "in3", "in4", "deep"], ml: 20, of: n("the skin along the cut, the fat and the pocket; draw back before each push", "切口皮肤、皮下与囊袋区，每次推注前回抽") });
const vein = (s: "l" | "r", en: string, zh: string): Goal[] => [
  { do: "drill", in: "screen", tool: "cannula", at: IN[s], to: VEIN[s], r: 1, prop: `needle-${s}`, of: n(`the ${en} subclavian vein, until dark blood comes back`, `${zh}锁骨下静脉，见暗红色回血为止`) },
  { do: "thread", prop: `wire-${s}`, route: "vein", to: 1, then: (t) => gone(t, `needle-${s}`), say: n("Pass the wire down past the heart into the lower cava: it is in a vein", "送入导丝，越过心影进入下腔静脉，证实在静脉系统内") },
  { do: "thread", prop: `sheath-${s}`, tool: "catheter", route: "vein", to: 1, then: (t) => gone(t, `wire-${s}`), say: n("Slide the sheath in over the wire, then take out dilator and wire", "沿导丝送入鞘管，撤出扩张器与导丝") },
];
const room = (view: string): Goal[] => [{ do: "cut", in: view, slit: "wound" }, { do: "open", slit: "wound" }, { do: "clear", region: "pocket", share: 0.45 }, { do: "seal" }];
const lead = (id: string, at: string, en: string, zh: string): Goal[] => [
  { do: "thread", in: "screen", prop: id, tool: "catheter", route: "vein", to: 1, say: n(`Through the valve and on to ${en}. Ease off when it resists`, `经三尖瓣送至${zh}。遇阻力即松`) },
  { do: "hold", at, tool: "driver-lead", s: 1.6, of: n("the lead tip: turn the helix out into the septum", "导线头端：旋出螺旋固定于间隔") },
];
const test = (at: string, en: string, zh: string, r: number, v: number, z: number): Goal[] => [reads(at, n(`${en}: sensing`, `${zh}：感知`), LABEL.r, 0, r, "mV"), reads(at, n(`${en}: threshold at 0.42 ms`, `${zh}：0.42 ms 起搏阈值`), LABEL.v, 3, v, "V"), reads(at, n(`${en}: impedance`, `${zh}：阻抗`), LABEL.z, 0, z, "Ω", 0)];
const join = (view: string, k: number, en: string, zh: string): Goal[] => [
  { do: "place", in: view, prop: "bench", first: (t) => { for (let i = 1; i <= k; i++) t.field.show(`lead${i}`); }, say: n(`Bring ${en} to the leads and slide the pins home in its header`, `将${zh}移至导线旁，把导线插头推入接口`) },
  { do: "hold", at: view === "main" ? [6, -13, 9] : [-6, -15, 9], tool: "driver", s: 1.6, of: n("the set screws, until the driver clicks", "紧固螺丝，直至螺丝刀发出咔嗒声") },
];
const close = (view: string, ties: Goal[], en: string, zh: string): Goal[] => [
  ...ties, { do: "place", in: view, prop: "can", first: (t) => { gone(t, "bench", "lead1"); if (t.field.tubes.has("lead2")) gone(t, "lead2"); }, say: n(`Coil the spare lead and lay ${en} on top of it in the pocket`, `盘绕余线，将${zh}压于其上放入囊袋`) },
  { do: "wash", at: "bleed", ml: 200 }, { do: "seal" }, { do: "stitch", slit: "wound", n: 6 },
];
const tie = (view: string, i: number): Goal => ({ do: "clip", in: view, tube: `lead${i}`, kind: "tie", tool: "tie", at: [0.29, 0.39], say: n("Tie the sleeve down to the fascia at both grooves", "在袖套两道凹槽处结扎，固定于筋膜") });
op({
  num: 38, field: () => pocket({ leads: 1, props: [generator("can", ["the defibrillator, its lead coiled beneath", "除颤器及盘绕其下的导线"], "icd", 1), generator("bench", ["the defibrillator", "除颤器"], "icd", 1, -1, { bench: true })] }), also: { screen, right },
  start: watch,
  steps: {
    "local-infiltration": [numb(), { ...numb(), in: "right" }],
    "left-access": [...vein("l", "left", "左侧"), ...room("main")],
    "icd-lead": [...lead("icd", "low", "the low septum", "右室低位间隔"), { do: "thread", prop: "peel-l", tool: "hand", route: "vein", to: 1, first: (t) => gone(t, "sheath-l"), then: (t) => gone(t, "peel-l"), say: n("Split the sheath and peel it back, the lead held still", "固定导线，撕开并撤出鞘管") }, ...test("low", "the defibrillation lead", "除颤导线", 10.8, 0.9, 1120)],
    "right-access": [...vein("r", "right", "右侧"), ...room("right")],
    "ccm-leads": [
      ...lead("mid", "mid", "the mid septum", "右室中位间隔"), ...lead("high", "high", "the high septum", "右室高位间隔"),
      reads("between", n("the space between the two new leads: more than 2 cm", "两根新导线之间的间距：应大于2 cm"), n("Apart", "间距"), 0, cm(MIDS, HIGH), "cm"), reads("far", n("the space to the defibrillation lead, against the length of its coil: more than 3 cm", "与除颤导线的间距（以线圈长度为参照）：应大于3 cm"), n("Apart", "间距"), 0, cm(MIDS, LOW), "cm"),
      { do: "thread", prop: "peel-r", tool: "hand", route: "vein", to: 1, first: (t) => gone(t, "sheath-r"), then: (t) => gone(t, "peel-r"), say: n("Peel the right sheath away, both leads held still", "固定两根导线，撕开并撤出右侧鞘管") },
      ...test("mid", "the mid lead", "中位导线", 10.6, 0.9, 720), ...test("high", "the high lead", "高位导线", 11.2, 0.7, 710),
    ],
    "connect-test": [
      ...join("main", 1, "the defibrillator", "除颤器"), ...join("right", 2, "the CCM device", "CCM发生器"),
      { do: "dial", label: n("the output of the CCM device", "CCM输出电压"), unit: "V", min: 2.5, max: 7.5, step: 0.5, start: 4, ok: [7.5, 7.5] },
      reads("coil", n("the defibrillator while the CCM device fires: every beat counted once", "CCM发放时的除颤器感知：每搏仅计数一次"), n("Extra counts", "额外计数"), 0, 0, "/ min", 0, { in: "screen", s: 2.4 }),
    ],
    closure: [...close("main", [tie("main", 1)], "the defibrillator", "除颤器"), ...close("right", [tie("right", 1), tie("right", 2)], "the CCM device", "CCM发生器")],
  },
  synthetic: ["local anaesthetic, 20 mL a side", "how both pockets were made, how the sleeves were tied and how the wounds were closed", "needle and wire technique on both sides", "R waves of 10.8, 10.6 and 11.2 mV standing for the recorded more than 10 mV", `measured spaces of ${cm(MIDS, HIGH)} and ${cm(MIDS, LOW)} cm standing for the recorded more than 2 and more than 3 cm`],
});
