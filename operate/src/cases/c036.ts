/** 36 · Seven years after three grafts: every vessel looked at, the one that matters measured, and a drug-coated balloon taken through the mammary artery to the narrowing beyond it. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, Curve, type V3 } from "../core/vec.ts";
import { gone, groin, hub, kind, passed, pulled, reads, shownAt } from "../fields/cath.ts";
import { art, begin, bendy, clips, crux, dye, FEMORAL_LIMA, FEMORAL_LM, FEMORAL_RC, heartView, JOIN, LAD, leftCoronary, LIMA, LM, RC, rightCoronary, spill, sternalWires, stretch, SUBCLAVIAN, thorax, tight, VEIN_OM, VEIN_PDA, wavy } from "../fields/angio.ts";
import { n, op } from "./book.ts";

kind("diag", { a: 0, b: Infinity, r: 0.9, x: 0.6 }, { a: 0.2, b: 1.6, r: 1, x: 0.95 });
kind("jr6", { a: 0, b: Infinity, r: 1, x: 0.62 }, { a: 0.2, b: 1.8, r: 1.1, x: 1.05 });
kind("pwire", { a: 0, b: 29, r: 0.22, x: 1.25 }, { a: 29, b: 30.6, r: 0.36, x: 1.7 }, { a: 30.6, b: Infinity, r: 0.2, x: 0.5 });
kind("rthrough", { a: 0, b: 28, r: 0.22, x: 1.15 }, { a: 28, b: Infinity, r: 0.2, x: 0.45 });
/* old, worn vessels: uneven all along */
const worn = (k: number, s: number) => (u: number): number => 1 - k * (0.5 + 0.5 * Math.sin(u * 37 + s)) * (0.6 + 0.4 * Math.sin(u * 91 + 2 * s));
const LADw = worn(0.42, 1), LCXw = worn(0.3, 4), DISTAL: V3[] = stretch(LAD, JOIN - 0.015, 1), beyond = new Curve(DISTAL, 12), SPOT = 0.42, WIDE = 0.14;
const vol = (id: string, at: V3, run: string, U: number): VolSpec => spill(id, at, run, U);
const old = (U: number): PropSpec[] => [sternalWires(U, { x: 0, top: 80, count: 6 }), clips("limaclips", LIMA.slice(1), 15, U)];
const native = (): FieldSpec => { const U = 1.2, b = heartView({ size: 120, target: [32, 2, 0], lao: -30, cranial: 20 }); return { ...b, volumes: [...b.volumes, vol("cusp", LM, "left", U)], tubes: leftCoronary({ run: "left", lad: LADw, ladEnd: 0.47, lcx: (u) => LCXw(u) * tight(u, 0.42, 0.07, 0.42) }), props: [...b.props, ...old(U), passed("cath", ["the coronary catheter", "造影导管"], "diag", FEMORAL_LM, U)], spots: { stump: stretch(LAD, 0.46, 0.47)[0], cx: [42, 8, -24], lm: [17, 28.4, -4] } }; };
const right = (): FieldSpec => { const U = 1.24, b = heartView({ size: 124, target: [-8, -8, 0], lao: 38, cranial: 0 }); return { ...b, volumes: [...b.volumes, vol("cusp", RC, "right", U)], tubes: rightCoronary({ run: "right", rca: worn(0.3, 2), end: 0.76 }), props: [...b.props, ...old(U), passed("cath", ["the coronary catheter", "造影导管"], "diag", FEMORAL_RC, U)], spots: { stump: [-20, -43, 1], mid: [-37, -12, 26] } }; };
/** Both vein grafts from the front of the aorta: one to the back of the heart, one to its side. */
const veins = (): FieldSpec => {
  const U = 1.6, b = thorax({ size: 160, target: [4, 4, 0], lao: -18, y1: 125 }), q = { x: 1.7, tau: 2 }, w: [string, string] = ["a vein graft", "大隐静脉桥"], g = (o: V3): V3[] => [...FEMORAL_LM.slice(0, 9), [-18, 74, 0], add(o, [-3, 6, -7]), o];
  const om = leftCoronary({ run: "om", stem: false, lcx: () => 0.9, delay: 0.5 }).filter((t) => t.id === "om1" || t.id === "lcx");
  return {
    ...b, volumes: [...b.volumes, vol("cuspA", add(VEIN_OM[0], [2, 0, -3]), "om", U), vol("cuspB", add(VEIN_PDA[0], [6, 0, -4]), "pda", U)], tubes: [art("svg1", w, wavy(VEIN_OM, 1.1, 2, 14), (u) => 2 + 0.25 * Math.sin(u * 16) - 0.3 * u, { run: "om", ...q }), ...om, art("svg2", w, wavy(VEIN_PDA, 1.2, 5, 14), (u) => 2.05 + 0.25 * Math.sin(u * 19 + 1) - 0.35 * u, { run: "pda", ...q }), ...crux("pda", 0.6, { x: 1.7 })],
    props: [...b.props, ...old(U), passed("gA", ["the catheter in the first vein graft", "桥血管导管"], "diag", g(VEIN_OM[0]), U), passed("gB", ["the catheter in the second vein graft", "桥血管导管"], "diag", g(VEIN_PDA[0]), U)], spots: { joinOM: VEIN_OM[6], midOM: VEIN_OM[3], joinPDA: VEIN_PDA[7], midPDA: VEIN_PDA[4] },
  };
};
/* the mammary artery, whole and then close up where it joins */
const lesion = (k: number) => (u: number): number => tight(u, SPOT, WIDE, k) * (1 - 0.12 * Math.sin(u * 40) ** 2), OPEN: Record<string, (u: number) => number> = { ld0: lesion(0.27), ld1: lesion(0.62), ld2: lesion(0.86) };
const lima = (size: number, target: V3, lao: number, cranial: number) => (): FieldSpec => {
  const U = size / 100, b = thorax({ size, target, lao, cranial, y0: -100, y1: size > 150 ? 138 : 110 }), way: V3[] = [...FEMORAL_LIMA.slice(0, -1), ...LIMA.slice(0), ...DISTAL.slice(1)], c = new Curve(way, 12), near = (p: V3): number => c.nearest(p).u, L = c.length, X = near(beyond.at(SPOT));
  const q = { run: "lima", tau: 1.9 }, back = stretch(LAD, 0.5, JOIN), ld = (id: string, f: (u: number) => number, hidden: boolean): ReturnType<typeof art> => art(id, ["the front artery beyond the graft", "吻合口远端前降支"], DISTAL, (u) => (1.12 - 0.5 * u) * f(u), { ...q, delay: 0.55, x: 1.9, hidden });
  return {
    ...b, tubes: [
      art("sub", ["the left subclavian artery", "左锁骨下动脉"], SUBCLAVIAN, 4.4, { ...q, tau: 0.8, x: 0.9 }), art("lima", ["the left internal mammary artery", "左乳内动脉"], wavy(LIMA, 0.9, 3, 13), (u) => 1.35 - 0.2 * u, { ...q, delay: 0.12, x: 1.9 }), art("back", ["the front artery above the graft", "吻合口近端前降支"], back, (u) => 0.5 + 0.55 * u * LADw(0.5 + 0.1 * u), { ...q, delay: 0.75, x: 1.7 }),
      ...Object.entries(OPEN).map(([id, f], i) => ld(id, f, i > 0)), ...[[0.12, [62, -14, 21], [66, -26, 13], 0.55], [0.62, [64, -36, 14], [66, -44, 6], 0.45], [0.2, [50, -16, 22], [46, -24, 17], 0.45], [0.7, [54, -40, 12], [50, -46, 8], 0.4]].map(([u, m, e, r], i) => art(`tw${i}`, ["a side branch", "分支"], [beyond.at(u as number), m as V3, e as V3], (v) => (r as number) * (1 - 0.35 * v), { ...q, delay: 0.7, x: 1.7 })),
    ],
    props: [
      ...b.props, ...old(U), passed("jr", ["the 6F JR3.5 guide", "6F JR3.5指引导管"], "jr6", FEMORAL_LIMA, U), passed("pw", ["the pressure wire", "压力导丝"], "pwire", way, U, { from: near(LIMA[1]), to: 0.985 }), pulled("pback", ["the pressure wire, drawn back", "回撤中的压力导丝"], "pwire", way, U, { from: 0.985, to: near(LIMA[6]) }), passed("rt", ["the Runthrough wire", "Runthrough导丝"], "rthrough", way, U, { from: near(LIMA[1]), to: 0.99 }),
      ...([["b15", 1.5, 12, 0.5, ["the 1.5 by 12 mm balloon", "1.5×12 mm球囊"]], ["b20", 2, 15, 0.42, ["the 2 by 15 mm balloon", "2.0×15 mm球囊"]], ["dcb", 2, 31, 0.18, ["the 2 by 31 mm drug-coated balloon", "2.0×31 mm药物涂层球囊"]]] as [string, number, number, number, [string, string]][]).map(([id, mm, len, waist, name]) => bendy(id, name, mm, way, X - len / 2 / L, X + len / 2 / L, U, { waist, at: 0.5, shaft: 0.32, x: 0.85, wide: 0.16 })),
      passed("dcbway", ["the drug-coated balloon on its way", "推送中的药物涂层球囊"], "dcbshut", way, U, { from: near(LIMA[1]), to: X + 15.5 / L }),
    ],
    spots: { mouth: LIMA[0], course: LIMA[4], join: LIMA[8], lesion: beyond.at(SPOT), far: beyond.at(0.92), vert: [40, 122, -10] },
  };
};
kind("dcbshut", { a: 0, b: 31, r: 0.5, x: 0.7 }, { a: 0.4, b: 1.2, r: 0.55, x: 1.6 }, { a: 30, b: 30.8, r: 0.55, x: 1.6 }, { a: 31, b: Infinity, r: 0.34, x: 0.45 });
const site = (): FieldSpec => { const g = groin({ vessel: "artery" }); return { ...g, props: [hub("s6", 6, g), hub("out", 6, g, { out: true }), { id: "wireout", model: "cath:wire-out", at: g.enter, dir: g.way, up: [0, 1, 0] }, { id: "pad", name: n("the pressure dressing", "加压敷料"), model: "cath:pad", at: [g.enter[0], g.enter[1] + 4, g.enter[2] + 1.5], size: 46 }], spots: { ...g.spots, foot: [-6, -30, -6] } }; };
const swell = (id: string, mm: [number, number], len: string, extra: Partial<Extract<Goal, { do: "inflate" }>> = {}): Goal => ({ do: "inflate", prop: id, label: n("Pressure", "压力"), unit: "atm", ok: [8, 10], max: 16, s: 2, first: (t: Theatre) => { t.field.show(id); t.body.add({ id: "block", co: 0.94, hr: 1.05, on: 2, last: Infinity, off: 5 }); }, then: (t: Theatre) => { gone(t, id); t.body.end("block"); }, say: n(`Inflate the ${mm[0]}.${mm[1]} by ${len} mm balloon across the narrowing until its waist opens`, `${mm[0]}.${mm[1]}×${len} mm球囊跨越狭窄充盈，至腰征消失`), ...extra }) as Goal;
const turn = (t: Theatre, a: string, b: string): void => { gone(t, a); t.field.show(b); };

op({
  num: 36, field: site, also: { native, right, veins, whole: lima(190, [32, 37, 0], -8, 0), close: lima(80, [54, -16, 20], -14, 14) }, start: begin,
  steps: {
    access: [
      { do: "inject", spots: ["in1", "in2", "in3"], ml: 10, of: n("the skin and the tissue down to the artery, drawing back before each push", "穿刺点皮肤至动脉周围，每次推注前回抽") }, { do: "hold", at: "pulse", tool: "ultrasound", s: 1.5, of: n("the right groin: the common femoral artery, above its fork", "右侧腹股沟：股总动脉，分叉以上") }, { do: "drill", tool: "cannula", at: "enter", to: [-4, 6, -17.5], r: 1, vol: "skin", of: n("the front wall of the right common femoral artery", "右股总动脉前壁"), then: (t) => t.field.show("wireout") }, { do: "place", prop: "s6", first: (t) => gone(t, "wireout"), say: n("Slip the 6F sheath in over the wire", "沿导丝置入6F鞘管") },
      { do: "inject", spots: ["enter"], ml: 5, swell: 0.02, tint: 0.01, of: n("heparin through the sheath", "经鞘管注入肝素") }, reads("enter", n("a drop of blood in the clotting machine", "取血测定ACT"), n("ACT", "ACT"), 126, 292, "s", 0),
    ],
    angiography: [
      { do: "thread", in: "native", prop: "cath", tool: "catheter", route: "aorta", to: 1, say: n("Bring the catheter over the arch and into the left main", "导管经主动脉弓进入左主干开口") }, dye("left", 7, n("the left coronary", "左冠状动脉")), { do: "look", spots: ["stump", "cx"], s: 0.8, of: n("the front artery (LAD), diseased all along and blocked beyond its middle, TIMI 0; the circumflex, diseased all along, 60% at its worst, TIMI 3", "前降支弥漫病变、中段以远闭塞（TIMI 0）；回旋支弥漫病变，最重60%（TIMI 3）") },
      { do: "thread", in: "right", prop: "cath", tool: "catheter", route: "aorta", to: 1, say: n("Turn it into the right coronary", "转入右冠状动脉开口") }, dye("right", 6, n("the right coronary", "右冠状动脉")), { do: "look", spots: ["mid", "stump"], s: 0.7, of: n("the right coronary, blocked beyond its third part, TIMI 0", "右冠状动脉第三段以远闭塞（TIMI 0）") },
      { do: "thread", in: "veins", prop: "gA", tool: "catheter", route: "aorta", to: 1, say: n("Find the mouth of the higher vein graft on the front of the aorta", "在升主动脉前壁寻找较高的静脉桥开口") }, dye("om", 7, n("the vein graft to the first marginal", "主动脉—静脉桥—第一钝缘支")), { do: "thread", prop: "gB", tool: "catheter", route: "aorta", to: 1, first: (t) => gone(t, "gA"), say: n("Then the lower one, turned to the right", "转向右侧，进入较低的静脉桥开口") }, dye("pda", 7, n("the vein graft to the posterior descending artery", "主动脉—静脉桥—后降支")), { do: "look", spots: ["joinOM", "joinPDA"], s: 0.7, of: n("both joins, wide open", "两处吻合口均通畅") },
    ],
    "guide-lima": [
      { do: "thread", in: "whole", prop: "jr", tool: "catheter", route: "subclavian", to: 1, say: n("Turn the 6F JR3.5 into the left subclavian artery, draw back, and let it drop into the mouth of the mammary artery. Only the mouth", "6F JR3.5指引导管进入左锁骨下动脉，轻柔回撤旋转，落入左乳内动脉开口。仅置于开口，不可深插") }, dye("lima", 7, n("the whole mammary artery, down to the heart", "左乳内动脉全程至前降支")), { do: "look", spots: ["mouth", "course", "lesion"], s: 0.7, of: n("the guide lying in line, the graft clean, and the 75% narrowing in the front artery beyond the join", "指引导管同轴、桥血管通畅，吻合口远端前降支节段性狭窄75%") },
    ],
    ffr: [
      { do: "hold", at: "mouth", tool: "probe", s: 2, reads: { label: n("Pd / Pa", "Pd/Pa"), from: 0.94, to: 1, unit: "", digits: 2 }, of: n("the two pressures at the mouth of the graft, and set them equal", "于乳内动脉开口处校准，使两处压力一致") }, dye("lima", 5, n("the join and the narrowing, close up", "吻合口与狭窄段放大"), { in: "close", first: (t) => shownAt(t, ["jr"]) }), { do: "thread", prop: "pw", route: "lima", to: 1, say: n("Pass the pressure wire down the graft, round the join and beyond the narrowing", "压力导丝经桥血管、吻合口通过病变，送至前降支远端") }, reads("far", n("the resting index beyond the narrowing", "病变远端静息指标"), n("RFR", "RFR"), 1, 0.67, "", 2),
      { do: "hold", in: "whole", at: "mouth", tool: "syringe", s: 2, then: (t) => { t.body.add({ id: "adenosine", svr: 0.94, hr: 0.94, on: 3, last: 10, off: 8 }); }, of: n("adenosine through the guide into the graft, to open every small vessel. Warn him of a tight chest, and watch the heart rhythm", "经指引导管向桥血管内注入腺苷，诱导最大充血；告知可能出现短暂胸闷，同时观察心律") }, reads("far", n("the index at full flow: 0.80 or below matters", "最大充血状态下的血流储备分数（≤0.80有意义）"), n("FFR", "FFR"), 0.67, 0.61, "", 2, { in: "close", s: 2.4 }), { do: "thread", prop: "pback", tool: "wire", route: "lima", to: 1, first: (t) => gone(t, "pw"), then: (t) => gone(t, "pback"), say: n("Draw the wire back slowly: the pressure steps up exactly at the narrowing", "缓慢回撤导丝：压力阶差恰位于狭窄段") },
    ],
    predilate: [
      { do: "thread", prop: "rt", route: "lima", to: 1, say: n("Steer the Runthrough wire across the narrowing to the far end of the front artery", "Runthrough导丝通过狭窄，送至前降支远端") }, swell("b15", [1, 5], "12"), swell("b20", [2, 0], "15", { then: (t: Theatre) => { gone(t, "b20"); t.body.end("block"); turn(t, "ld0", "ld1"); } }), dye("lima", 5, n("the narrowing: much better, with no tear in the wall", "狭窄明显减轻，未见夹层")), { do: "look", spots: ["lesion"], s: 0.8, of: n("the opened place: smooth enough for a drug-coated balloon", "预扩后管腔满意，适合药物涂层球囊") },
    ],
    dcb: [
      { do: "thread", in: "whole", prop: "dcbway", tool: "catheter", route: "lima", to: 1, first: (t) => { shownAt(t, ["jr", "rt"]); turn(t, "ld0", "ld1"); }, say: n("Send the 2 by 31 mm drug-coated balloon down the winding graft without stopping: the drug is washing off", "将2.0×31 mm药物涂层球囊快速经乳内动脉送达病变，减少药物丢失") },
      swell("dcb", [2, 0], "31", { in: "close", say: n("Inflate it across the whole of the prepared stretch", "覆盖全部预扩段，充盈药物涂层球囊") }), { do: "hold", at: "lesion", tool: "inflator", s: 4, reads: { label: n("Held", "维持"), from: 0, to: 60, unit: "s", digits: 0 }, first: (t) => shownAt(t, ["dcb"]), then: (t) => { gone(t, "dcb"); turn(t, "ld1", "ld2"); }, of: n("the balloon: keep it up against the wall for a minute, so that the drug goes in", "球囊：维持充盈约60秒，使药物充分释放") },
    ],
    remeasure: [
      { do: "thread", prop: "pw", route: "lima", to: 1, first: (t) => { gone(t, "rt"); const p = t.field.props.get("pw")!; p.phase = p.goalPhase = 0; }, say: n("Pass the pressure wire once more", "再次送入压力导丝") }, reads("far", n("the resting index again: better, though 0.89 or below still counts as low", "复测静息指标：较前改善，但≤0.89仍属偏低"), n("RFR", "RFR"), 0.67, 0.86, "", 2), dye("lima", 6, n("the front artery beyond the join: open to its tip", "吻合口远端前降支：狭窄明显改善，远端血流良好")), { do: "look", spots: ["join", "lesion", "far"], s: 0.6, of: n("the join, the treated place, and the far end", "吻合口、治疗段及血管远端") },
    ],
    closure: [
      { do: "thread", in: "main", prop: "out", tool: "hand", route: "out", to: 1, first: (t) => gone(t, "s6"), then: (t) => gone(t, "out"), say: n("Wire and guide out first. Once the ACT has come down, the sheath", "先撤出导丝与指引导管，待ACT下降后拔除鞘管") }, { do: "hold", at: "enter", tool: "swab", s: 4, of: n("the artery, just above the skin mark: press until it is dry", "皮肤穿刺点稍上方：压迫至不出血") }, { do: "place", prop: "pad" }, { do: "hold", at: "foot", tool: "probe", s: 1.4, of: n("the pulses of the right foot: as strong as before", "右足背及胫后动脉搏动：与术前一致") },
    ],
  },
  hazards: { "deep-seat": { notes: ["forced", "too-far"] }, "oversize-stent": { notes: ["overpressure"] } },
  synthetic: ["right groin, needle and sheath technique", "heparin and the ACT readings", "contrast volumes, balloon pressures and the minute for which the coated balloon was held (played in four seconds)", "how the adenosine was given: here through the guide into the graft", "projections used for each picture", "the course of the two vein grafts and the wires and clips left from the old operation", "the sheath drawn once the ACT has come down, and pressing by hand to close the artery"],
});
