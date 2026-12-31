/** 39 · Leadless pacemaker through the right femoral vein with no X-ray: the way up is measured and watched on echo. */
import type { FieldSpec } from "../core/field.ts";
import { bigVein, closeVein, echo, FOUR, gleam, LABEL, lobe, melt, oval, reads, track, watch } from "../fields/cath.ts";
import { n, op } from "./book.ts";

const UP: [number, number][] = [[-31, -78], [-30, -58], [-29, -36], [-27, -20]], BOW: [number, number][] = [[-31, -78], [-30, -56], [-30, -32], [-29, -10], [-25, 5], [-16, 13], [-1.5, 17]];
const view = (): FieldSpec => {
  const wire = track("wire", ["the ultrasound wire", "超声导丝"], UP, 0.8, { parts: 8, to: 0.72, x: 1.6 }), gem = gleam("gem", ["its diamond tip", "菱形头端"], (x, y) => (Math.abs(x + 29) + Math.abs(y + 34)) * 0.72 - 2.6, 3), sheath = track("sheath", ["the delivery sheath", "输送鞘"], UP, 3.4, { hollow: true, parts: 12, x: 2.4 });
  const system = track("system", ["the delivery system", "输送系统"], BOW, 2.3, { parts: 12, from: 0.45 }), back = track("empty", ["the emptied delivery system", "已释放的输送系统"], BOW, 1.8, { parts: 12, from: 0.76, to: 0.4 }), micra = gleam("micra", ["the pacemaker", "起搏器"], melt(3, lobe([-25, 9], [-3, 16.5], 2.7, 2.7), oval(-2.5, 17, 2.2, 4.6)), 3.0);
  return echo({
    ...FOUR, volumes: [wire, gem, sheath, system, back, micra].flatMap((q) => q.volumes), props: [wire, gem, sheath, system, back, micra].map((q) => q.prop),
    spots: { mid: [-29, -34, 0], tip: [-2, 17, 0], bend: [-28, 0, 0], valve: [-24, 4, 0], sac1: [-46, 0, 0], sac2: [2, 64, 0], sac3: [0, -72, 0] },
  });
};
const full = (t: Parameters<NonNullable<Parameters<typeof op>[0]["start"]>>[0], id: string): void => { t.field.show(id); const p = t.field.props.get(id)!; p.phase = p.goalPhase = 1; };
op({
  num: 39, field: () => bigVein({ sizes: [11, 18, 23] }), also: { view },
  start: (t) => { watch(t); t.body.rhythm = "block"; },
  steps: {
    access: [
      { do: "hold", at: "see", tool: "ultrasound", s: 1.8, of: n("the right groin: vein to the inner side, flattening under the probe; artery beating beside it", "右侧腹股沟：静脉居内侧，加压可压瘪；旁为搏动的动脉") },
      { do: "drill", tool: "cannula", at: "enter", to: [8, 4, -18.5], r: 1, vol: "skin", of: n("the right femoral vein", "右股静脉"), then: (t) => t.field.show("wireout") },
      { do: "place", prop: "s11", then: (t) => t.field.show("wireout", false) },
    ],
    heparin: [
      { do: "dial", label: n("the dose of heparin", "肝素剂量"), unit: "U", min: 0, max: 10000, step: 500, start: 0, ok: [4000, 4000] },
      { do: "inject", spots: ["enter"], ml: 4, swell: 0.02, tint: 0.01, of: n("heparin through the sheath, then flush", "经鞘管注入肝素并冲管") },
    ],
    predilate: [
      { do: "cut", slit: "nick", first: (t) => { t.field.show("s11", false); t.field.show("wireout"); }, say: n("Nick the skin beside the wire", "沿导丝切开皮肤小口") },
      { do: "place", prop: "s18", say: n("Pass the 18F sheath over the wire to stretch the track", "沿导丝送入18F鞘，预扩张通道"), then: (t) => { t.field.show("s18", false); t.field.show("wireout"); } },
    ],
    measure: [
      { do: "thread", in: "view", prop: "wire", route: "ivc", to: 1, say: n("Advance the ultrasound wire and look for it coming up into the right atrium", "推进超声导丝，在右心房内寻找其回声"), then: (t) => { full(t, "gem"); } },
      { do: "hold", at: "mid", tool: "ultrasound", s: 1.8, of: n("the diamond tip in the middle of the atrium: read the length of wire from the skin", "右心房中部的菱形头端：读取自皮肤起的导丝长度"), reads: { label: n("Puncture to mid atrium", "穿刺点至右房中部"), from: 0, to: 41, unit: "cm" } },
    ],
    "sheath-ra": [
      { do: "place", in: "main", prop: "s23", first: (t) => t.field.show("wireout", false), say: n("Pass the delivery sheath into the vein over its dilator", "沿扩张器将输送鞘送入股静脉") },
      { do: "thread", in: "view", prop: "sheath", tool: "catheter", route: "ivc", to: 0.8, tol: 0.06, first: (t) => { t.field.show("gem", false); }, then: (t) => t.field.show("wire", false), say: n("Go up by the measured length and no more. Stop when the two bright tracks reach the middle of the atrium", "仅按测得长度推进，见两条平行亮线到达右心房中部即停") },
    ],
    deliver: [{ do: "thread", prop: "system", tool: "handle", route: "ivc", to: 1, first: (t) => { t.field.props.get("sheath")!.phase = 0.45; t.field.props.get("sheath")!.goalPhase = 0.36; }, say: n("Sheath drawn back to the mouth of the cava. Bend the system across the valve and bring its cup up against the septum", "鞘管退至下腔静脉入口。打弯输送系统跨过三尖瓣，将输送杯顶住室间隔") }],
    contact: [
      { do: "look", spots: ["tip"], s: 1.4, of: n("the cup: it sits on the septum and moves with it", "输送杯：紧贴室间隔并随之运动") },
      { do: "look", spots: ["mid", "bend", "tip"], s: 0.7, of: n("the whole system: atrium, valve, ventricle, one goose-neck curve", "输送系统全程：右房、三尖瓣、右室，呈“鹅颈”状") },
    ],
    release: [
      { do: "hold", at: "tip", tool: "handle", s: 2.6, of: n("the handle: slide the cup back and let the hooks take the muscle", "手柄：回撤输送杯，使固定翼钩入心肌"), reads: { label: n("Cup drawn back", "输送杯回撤"), from: 0, to: 100, unit: "%" }, then: (t) => { t.field.show("system", false); full(t, "micra"); } },
      { do: "thread", prop: "empty", tool: "handle", route: "ivc", to: 1, say: n("Draw the empty cup well back, the tether still on", "回撤空输送杯，系绳仍保留") },
    ],
    "tug-test": [
      reads("tip", n("the tether: tug gently, the pacemaker and the septum move as one", "系绳：轻柔牵拉，起搏器与间隔同步移动"), n("Hooks holding", "已钩住的固定翼"), 0, 3, "/ 4", 0, { s: 2.4 }),
      reads("tip", n("the pacemaker: threshold at 0.24 ms", "起搏器：0.24 ms 起搏阈值"), LABEL.v, 2, 0.5, "V", 1, { then: (t) => { t.body.rhythm = "paced"; t.body.pacedRate = 60; } }),
      reads("tip", n("the pacemaker: impedance", "起搏器：阻抗"), LABEL.z, 0, 1000, "Ω", 0),
    ],
    tether: [
      { do: "divide", in: "main", tube: "tether", at: 0.6, first: (t) => t.field.show("tether"), then: (t) => t.field.show("tether", false), say: n("Cut one side of the tether and draw it out: the pacemaker is on its own", "剪断系绳一侧并抽出：起搏器完全释放") },
      { do: "look", in: "view", spots: ["tip", "sac1", "sac2", "sac3"], s: 0.6, first: (t) => { t.field.show("empty", false); t.field.show("sheath", false); }, of: n("the pacemaker high on the septum, and no dark rim of fluid round the heart", "起搏器位于右室高位间隔，心脏周围无液性暗区") },
    ],
    closure: closeVein({ in: "main", last: 23, s: 4 }).map((g) => (g.do === "stitch" ? { ...g, say: n("Lay a figure-of-eight stitch under the skin round the sheath, ready to be tied", "围绕鞘管预置皮下“8”字缝合，备打结") } : g)),
  },
  hazards: { "sheath-blind": { notes: ["too-far", "forced"] } },
  synthetic: ["41 cm from the puncture to the middle of the right atrium", "complete heart block at 40 a minute as the resting rhythm, pacing at 60", "three of four hooks holding at the tug test", "figure-of-eight stitch under the skin and time of pressure", "one apical four-chamber echo view stands for all the echo views used"],
});
