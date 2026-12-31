/** 93 · One visit, two operations: the narrowed front artery of the heart stented through the wrist, then, asleep, a new aortic valve through the groin into a ring with no calcium to hold it. */
import type { FieldSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import type { V3 } from "../core/vec.ts";
import { AT, beats, gone, groin, hub, kind, LABEL, LEFT_VEIN, lv, onRail, passed, pulled, RAIL, reads, RV_APEX, shownAt, still, tavr, up1, valve, wrist } from "../fields/cath.ts";
import { bed, over } from "../fields/pocket.ts";
import { begin, bendy, dye, flood, FORK, heartView, LAD, leftCoronary, LM, RADIAL_LM, RADIAL_RC, RC, rightCoronary, spill, stent, stretch, tight, treed } from "../fields/angio.ts";
import { n, op } from "./book.ts";

kind("judkins", { a: 0, b: Infinity, r: 0.95, x: 0.62 }, { a: 0.2, b: 1.6, r: 1.05, x: 0.95 });
kind("runthrough", { a: 0, b: 28, r: 0.24, x: 1.1 }, { a: 28, b: Infinity, r: 0.2, x: 0.42 });
/* ---------------- the coronary part ---------------- */
const cs = 112, CU = cs / 100, A = 0.135, B = 0.34; // where the 80 per cent and the 50 per cent narrowings lie
const sick = (u: number): number => tight(u, A, 0.042, 0.2) * tight(u, B, 0.05, 0.5) * (1 - 0.1 * Math.sin(u * 60) ** 2 * (1 - u)), one = (u: number): number => (u < 0.24 ? 1 : tight(u, B, 0.05, 0.5)), S1: V3[] = stretch(LAD, 0.035, 0.235), S2: V3[] = stretch(LAD, 0.24, 0.24 + 0.19);
const WIRE: V3[] = [...RADIAL_LM.slice(0, -1), ...[[17, 28.4, -4.1], FORK] as V3[], ...stretch(LAD, 0.06, 0.93)], at = (u: number): V3 => stretch(LAD, u, u + 0.01)[0];
const left = (lao: number, cranial: number) => (): FieldSpec => {
  const b = heartView({ size: cs, target: [34, 3, 0], lao, cranial });
  return {
    ...b, volumes: [...b.volumes, spill("cusp", LM, "left", CU)], tubes: leftCoronary({ run: "left", lad: sick, states: { lad1: one, lad2: () => 1 }, lcx: (u) => tight(u, 0.45, 0.06, 0.7) }),
    props: [
      ...b.props, passed("jl", ["the coronary catheter", "冠状动脉造影导管"], "judkins", RADIAL_LM, CU), passed("cwire", ["the coronary wire", "冠状动脉导丝"], "runthrough", WIRE, CU, { from: 0.72 }), passed("pigx", ["the pigtail", "猪尾导管"], "judkins", RADIAL_LM, CU),
      stent("st1", ["the 2.75 by 24 mm stent", "2.75×24 mm支架"], S2, CU, { r0: 1.42, r1: 1.36, crimp: 0.5, whole: true, pitch: 1.5, cells: 6, strut: 0.055, x: 0.36, marks: 0 }), bendy("bal1", ["the balloon of the first stent", "第一枚支架球囊"], 2.75, S2, 0.02, 0.98, CU, { waist: 0.4, at: 0.5, shaft: 0.34, x: 0.75 }),
      stent("st2", ["the 3 by 19 mm stent", "3.0×19 mm支架"], S1, CU, { r0: 1.62, r1: 1.52, crimp: 0.5, whole: true, pitch: 1.5, cells: 6, strut: 0.055, x: 0.36, marks: 0 }), bendy("bal2", ["the balloon of the second stent", "第二枚支架球囊"], 3, S1, 0.02, 0.98, CU, { waist: 0.55, at: 0.5, shaft: 0.34, x: 0.75 }),
    ],
    spots: { lm: [17, 28.4, -4], tightA: at(A), tightB: at(B), cx: [43, 5.4, -26], far: at(0.93), s1: S1[4], s2: S2[4] },
  };
};
const right = (): FieldSpec => { const b = heartView({ size: 118, target: [-8, -8, 0], lao: 40, cranial: 0 }); return { ...b, volumes: [...b.volumes, spill("cusp", RC, "right", 1.18)], tubes: rightCoronary({ run: "right", rca: (u) => tight(u, 0.3, 0.07, 0.7) }), props: [...b.props, passed("jr", ["the right coronary catheter", "右冠状动脉导管"], "judkins", RADIAL_RC, 1.18)], spots: { rca: [-33, 3, 27], crux: [0, -45, -14] } }; };
/* ---------------- the valve part ---------------- */
const size = 156, U = size / 100, SUBCLAVIAN: V3[] = [...LEFT_VEIN, ...RV_APEX];
const root = (): FieldSpec => { const t = tavr({
  size, big: 1.1, pigtail: "groin", calcium: false, volumes: [lv(U, 1.08, { run: "leak", delay: 0.35, x: 0.72 })],
  props: [
    passed("lead", ["the temporary pacing lead", "临时起搏导线"], "pacewire", SUBCLAVIAN, U, { beat: [-0.6, 1.2, 0] }), onRail("del", ["the delivery system with the 29 mm valve", "装载29 mm瓣膜的输送系统"], "tall", -29, U, 0.2), onRail("shaft", ["the delivery catheter", "输送导管"], "shaft", 66, U), pulled("railout", ["the stiff wire", "超硬导丝"], "stiff", RAIL, U),
    valve("v", ["the 29 mm Venus-A valve", "29 mm Venus-A瓣膜"], "tall", AT.valve, AT.out, U, { tight: 0.04 }),
    stent("st1", ["the stents in the front artery", "前降支支架"], S2, U, { r0: 1.42, whole: true, pitch: 1.5, cells: 6, strut: 0.06, x: 0.3, marks: 0 }), stent("st2", ["the stents in the front artery", "前降支支架"], S1, U, { r0: 1.6, whole: true, pitch: 1.5, cells: 6, strut: 0.06, x: 0.3, marks: 0 }),
  ],
}); return treed({ ...t, props: t.props!.map((p) => (p.id === "st1" || p.id === "st2" ? { ...p, shown: true } : p)) }, { left: { lcx: (u) => tight(u, 0.45, 0.06, 0.7) } }); };
/** Below the left collar bone: the subclavian vein lies deep to its middle third, in front of and below the artery. */
const under = (): FieldSpec => {
  const b = bed({ fat: 9, len: 12, max: 4, cut: 6, dome: [11, 9], w: 134, h: 108, thread: "silk", at: [8, -8], name: ["the skin below the left collar bone", "左锁骨下皮肤"] }), top = (x: number, y: number): number => b.top(x, y) + 9.5 * Math.exp(-(((y - 21 - 0.12 * x) / 8.5) ** 2)) - 3.5 * Math.exp(-(((y - 6 - 0.1 * x) / 9) ** 2));
  const lift = (x: number, y: number): number => top(x, y) - b.top(x, y), enter: V3 = [8, -8, top(8, -8)], into: V3 = [-4, 6, -17];
  const way: V3 = [0.45, -0.52, 0.73];
  return {
    ...over(104, 0.24), volumes: [{ ...b.volume, solid: (x, y, z) => b.volume.solid(x, y, z - lift(x, y)), hi: [67, 54, 14], layers: [{ kind: "skin", in: (x, y, z) => top(x, y) - z - 1.9 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - 11 }, { kind: "muscle" }] }],
    slits: [{ ...b.slit, id: "nick", path: [[3, -8, top(3, -8)], [8, -8, top(8, -8)], [13, -8, top(13, -8)]] }],
    tubes: [{ id: "vein", name: n("the left subclavian vein", "左锁骨下静脉"), kind: "vein", pts: [[-54, 14, -20], [-20, 9, -18], [-4, 6, -18], [24, -2, -20], [54, -12, -24]], r: 5.6, flow: "vein" }, { id: "artery", name: n("the left subclavian artery", "左锁骨下动脉"), kind: "artery", pts: [[-54, 26, -30], [-10, 18, -29], [24, 8, -29], [54, -2, -31]], r: 3.8, flow: "artery", critical: true }],
    props: [hub("s6", 6, { enter, way })], spots: { enter, into, in1: [2, -10, top(2, -10)], in2: [14, -8, top(14, -8)] }, lo: [-62, -50, -44], hi: [62, 50, 16], drape: { shape: "round", w: 90, h: 66, z: 0 }, breathes: [0, 0, 0.7],
  };
};
const site = (side: "right" | "left", F: number[]) => (): FieldSpec => { const g = groin({ side, vessel: "artery" }), z = F[F.length - 1]; return { ...g, props: [...F.map((k) => hub(`s${k}`, k, g)), hub("out", z, g, { out: true }), { id: "pad", name: n("the pressure dressing", "加压敷料"), model: "cath:pad", at: [g.enter[0], g.enter[1] + 4, g.enter[2] + 1.5], size: 46 }] }; };
const rate = (t: Theatre, v: number): void => { t.body.rhythm = "paced"; t.body.pacedRate = v; };
const pace = (o: Partial<Goal> = {}): Goal => ({ do: "dial", label: n("the pacing rate", "起搏频率"), unit: "/ min", min: 80, max: 220, step: 10, start: 90, ok: [180, 180], on: rate, ...o }) as Goal;
const shut = (view: string, was: string, en: string, zh: string): Goal[] => [
  { do: "thread", in: view, prop: "out", tool: "hand", route: "out", to: 1, first: (t) => gone(t, was), then: (t) => gone(t, "out"), say: n(`Draw the sheath out of the ${en} groin while the waiting stitches are run down`, `拔出${zh}股动脉鞘管，同时收紧预置缝线`) }, { do: "stitch", slit: "nick", n: 2 }, { do: "hold", at: "enter", tool: "swab", s: 3, of: n(`the ${en} groin: press until it is dry`, `${zh}穿刺点：压迫至不出血`) }, { do: "place", prop: "pad" },
];
const swap = (t: Theatre, a: string, b: string): void => { gone(t, a); t.field.show(b); };
op({
  num: 93, field: () => wrist({ props: (g) => [hub("s6", 6, g as never), hub("out", 6, g as never, { out: true })] }),
  also: { spider: left(-28, -22), left: left(-42, 22), right, root, under, groin: site("right", [8, 18]), other: site("left", [6]) },
  start: (t) => { begin(t); t.body.add({ id: "leak", co: 0.94, on: 1, last: Infinity, off: 10 }); },
  steps: {
    "radial-access": [
      { do: "inject", spots: ["in1"], ml: 2, swell: 0.7, of: n("the skin over the pulse at the right wrist, a small bleb", "右腕桡动脉搏动处皮肤，注射小皮丘") }, { do: "drill", tool: "cannula", at: "enter", to: "into", r: 0.7, vol: "skin", of: n("the right radial artery, at a shallow angle", "右桡动脉，小角度进针") }, { do: "place", prop: "s6", say: n("Slip the 6F sheath in over the wire", "沿导丝置入6F鞘管") },
      { do: "inject", spots: ["enter"], ml: 5, swell: 0.02, tint: 0.01, of: n("heparin through the wrist sheath, before any wire enters a coronary artery", "经桡动脉鞘注入肝素，导丝进入冠状动脉前完成") }, reads("enter", n("a blood sample for the clotting time: 250 to 300 seconds before a coronary is wired", "取血测ACT：达到250～300 s后再送入冠状动脉导丝"), n("ACT", "ACT"), 128, 276, "s", 0),
    ],
    "coronary-angio": [
      { do: "thread", in: "spider", prop: "jl", tool: "catheter", route: "radial", to: 1, say: n("Bring the catheter round from the wrist and let its tip drop into the left main", "经桡动脉送入造影导管，头端落入左主干开口") }, dye("left", 7, n("the left coronary, seen from the right and below", "左冠状动脉（右前斜加足位）")), { do: "look", spots: ["lm", "cx"], s: 0.7, of: n("the left main, clean, and the 30 per cent narrowing in the middle of the circumflex", "左主干无明显狭窄；回旋支中段狭窄30%") },
      dye("left", 7, n("the same artery from the right and above, which lays the front artery out", "左冠状动脉（右前斜加头位），充分展开前降支"), { in: "left", first: (t) => shownAt(t, ["jl"]) }), { do: "look", spots: ["tightA", "tightB"], s: 0.8, of: n("the front artery: 80 per cent near its start, 50 per cent a little further on", "前降支：近段狭窄80%，近中段狭窄50%") },
      { do: "thread", in: "right", prop: "jr", tool: "catheter", route: "radial", to: 1, say: n("Change the catheter and turn it into the right coronary", "更换导管，旋转进入右冠状动脉开口") }, dye("right", 6, n("the right coronary, from the left", "右冠状动脉（左前斜）")), { do: "look", spots: ["rca", "crux"], s: 0.6, of: n("the right coronary: 30 per cent near its start and middle, good flow to the end", "右冠状动脉：近中段狭窄30%，远端血流良好") },
    ],
    "lad-stent": [
      { do: "press", label: n("Loading doses of aspirin and a P2Y12 inhibitor confirmed as given: go on to the stents", "已核对阿司匹林与P2Y12抑制剂负荷剂量均已给药：开始植入支架"), cue: "click" },
      { do: "thread", in: "left", prop: "cwire", route: "lad", to: 1, first: (t) => shownAt(t, ["jl"]), say: n("Steer the fine wire down the front artery, through both narrowings, to its far end", "将冠状动脉导丝通过两处狭窄，送至前降支远端") },
      { do: "inflate", prop: "bal1", label: n("Pressure", "压力"), unit: "atm", ok: [11, 13], max: 20, s: 2, first: (t) => { t.field.show("bal1"); t.field.show("st1"); }, say: n("The 2.75 by 24 mm stent lies across the further narrowing. Raise it to 12 atmospheres", "2.75×24 mm支架跨越远侧病变。加压至12 atm释放"), then: (t) => { gone(t, "bal1"); swap(t, "lad", "lad1"); shownAt(t, ["st1"]); } },
      { do: "deploy", prop: "bal2", tool: "handle", s: 0.6, first: (t) => { t.field.show("st2"); }, then: (t) => { const p = t.field.props.get("bal2")!; p.phase = p.goalPhase = 0; }, say: n("Slide the 3 by 19 mm stent back until it just overlaps the first and covers the tight place", "回撤定位3.0×19 mm支架，与第一枚轻度重叠并覆盖近段重度狭窄") },
      { do: "inflate", prop: "bal2", label: n("Pressure", "压力"), unit: "atm", ok: [11, 13], max: 20, s: 2, on: (t, v) => { t.field.props.get("st2")!.goalPhase = Math.min(1, v / 11); }, say: n("Raise it to 12 atmospheres until the waist is gone", "加压至12 atm，直至腰征消失"), then: (t) => { gone(t, "bal2"); swap(t, "lad1", "lad2"); shownAt(t, ["st2"]); t.body.add({ id: "flow", co: 1.04, on: 10, last: Infinity, off: 10 }); } },
      dye("left", 7, n("the front artery: smooth through both stents, brisk to its tip", "前降支：支架段管腔光滑，远端血流迅速")), { do: "look", spots: ["s1", "s2", "far"], s: 0.6, of: n("the two stents and the far end: nothing left of the narrowing, full flow", "两枚支架及远端：无残余狭窄，TIMI 3级") },
      { do: "thread", in: "main", prop: "out", tool: "hand", route: "out", to: 0.02, tol: 0.2, first: (t) => { t.field.show("out"); gone(t, "s6"); }, then: (t) => { gone(t, "out"); t.field.show("s6"); }, say: n("Take wire and catheter out. Leave the wrist sheath, eased back a touch, for later", "撤出导丝与导管，桡动脉鞘稍回撤后暂留置") },
    ],
    induction: [
      { do: "dial", label: n("the hypnotic, given slowly: watch the diastolic pressure", "缓慢诱导给药，关注舒张压"), unit: "%", min: 0, max: 100, step: 10, start: 0, ok: [60, 80], on: (t, v) => { t.body.add({ id: "asleep", svr: 1 - 0.0016 * v, hr: 0.92, co: 0.97, on: 6, last: Infinity, off: 10 }); } },
      { do: "hold", at: "enter", tool: "probe", s: 2, reads: { label: n("End-tidal CO₂", "呼气末CO₂"), from: 0, to: 36, unit: "mmHg", digits: 0 }, of: n("the breathing tube: the carbon dioxide trace is steady, the chest moves on both sides", "气管导管位置：CO₂波形稳定，双侧胸廓起伏对称") },
    ],
    "temp-pacer": [
      { do: "drill", in: "under", tool: "cannula", at: "enter", to: "into", r: 0.9, vol: "skin", of: n("the left subclavian vein, passing just under the collar bone towards the notch", "左锁骨下静脉，沿锁骨下缘指向胸骨上窝") }, { do: "place", prop: "s6" },
      { do: "thread", in: "root", prop: "lead", tool: "catheter", route: "vein", to: 1, say: n("Float the lead across to the right atrium, through the valve and out to the tip of the right ventricle", "起搏导线经右心房、三尖瓣送至右心室心尖部") }, reads("apexRV", n("the lead: every spike followed by a beat", "起搏导线：每个脉冲均夺获"), LABEL.v, 3, 0.6, "V", 1),
      pace({ first: (t: Theatre) => rate(t, 90), then: (t: Theatre) => { still(t, 180); } } as Partial<Goal>), { do: "hold", at: "apexRV", tool: "probe", s: 2.4, of: n("the arterial trace: the pulse goes flat while it paces, and comes back when it stops", "动脉压力波形：快速起搏时脉压消失，停止后恢复"), then: (t) => beats(t) },
    ],
    "femoral-access": [
      { do: "hold", in: "groin", at: "pulse", tool: "ultrasound", s: 1.4, of: n("the right groin: the artery beats and will not flatten", "右侧腹股沟：股动脉搏动、不可压瘪") }, { do: "drill", tool: "cannula", at: "enter", to: [-4, 6, -17.5], r: 1, vol: "skin", of: n("the front wall of the right femoral artery, for the valve", "右股动脉前壁（瓣膜输送入路）") }, { do: "place", prop: "s8" },
      { do: "drill", in: "other", tool: "cannula", at: "enter", to: [4, 6, -17.5], r: 1, vol: "skin", of: n("the left femoral artery, the helper", "左股动脉（辅助入路）") }, { do: "place", prop: "s6" }, { do: "inject", spots: ["enter"], ml: 3, swell: 0.02, tint: 0.01, of: n("the topping-up dose of heparin through the sheath", "经鞘管补充肝素") }, reads("enter", n("the clotting time again: 250 to 300 seconds before the big sheath goes in", "复测ACT：达到250～300 s后再置入大鞘"), n("ACT", "ACT"), 214, 278, "s", 0),
      { do: "place", in: "groin", prop: "s18", first: (t) => gone(t, "s8"), say: n("With closing stitches waiting in both arteries, change to the big sheath on the right", "两侧股动脉均预置血管缝合器缝线后，右侧更换为大鞘") },
    ],
    "root-angiogram": [
      { do: "thread", in: "root", prop: "pigtail", tool: "catheter", route: "aorta", to: 1, say: n("Pass the pigtail from the left groin over the arch to the floor of the non-coronary sinus", "经左股动脉将猪尾导管置于无冠窦窦底") }, flood("root,leak", 20, n("the root: dye pours back and fills the ventricle with every beat", "主动脉根部：造影剂随每次心搏大量反流入左心室")), { do: "look", spots: ["sinus", "lv"], s: 0.7, of: n("no calcium to mark the ring, and a ventricle as dark as the aorta", "瓣环无钙化标志；左心室显影浓度接近主动脉") },
    ],
    "valve-position": [
      { do: "thread", prop: "guide", tool: "catheter", route: "aorta", to: 1, say: n("Bring a catheter to just above the leaflets", "送入导管至瓣上") }, { do: "thread", prop: "cross", route: "valve", to: 1, say: n("Cross with the straight wire: the leaflets are soft and open wide", "直头导丝过瓣：瓣叶柔软、开放良好") }, { do: "thread", prop: "rail", route: "aorta", to: 1, first: (t) => gone(t, "guide", "cross"), say: n("Exchange it for the stiff wire, its curl lying in the ventricle", "交换超硬导丝，软头盘曲于左心室内") },
      { do: "thread", prop: "del", tool: "handle", route: "aorta", to: 1, say: n("Bring the 29 mm Venus-A over the arch until its lower end lies at the ring", "将29 mm Venus-A经主动脉弓送至瓣环水平") }, flood("root,leak", 10, n("the root: the lower mark of the frame against the floor of the sinus that holds the pigtail", "主动脉根部：以猪尾导管所在窦底为参照确认瓣架下缘")),
    ],
    deploy: [
      pace(), { do: "deploy", prop: "v", tool: "handle", s: 3.8, first: (t) => { still(t, 180); gone(t, "del"); shownAt(t, ["shaft"]); }, then: (t) => { gone(t, "shaft"); beats(t); t.body.end("leak"); t.body.add({ id: "valve", co: 1.08, svr: 1.12, hr: 0.86, on: 6, last: Infinity, off: 10 }); }, say: n("Set the depth, then let it out while the heart is still. Only its own spring holds it", "微调深度后在心脏静止下释放。无钙化，仅靠径向支撑力锚定") },
    ],
    assessment: [flood("root", 18, n("the root: the frame sits square, nothing runs back, nothing beside it", "主动脉根部：瓣架位置良好、固定，无反流及瓣周漏")), { do: "look", spots: ["valve", "leak", "lm", "rca"], s: 0.6, of: n("the frame, its edge, and the mouths of both coronaries", "瓣架、瓣架边缘及双侧冠状动脉开口") }],
    closure: [
      { do: "thread", prop: "railout", tool: "hand", route: "out", to: 1, first: (t) => gone(t, "rail", "pigtail"), then: (t) => gone(t, "railout"), say: n("Straighten the curl and draw the stiff wire out, clear of the new valve", "撤出超硬导丝，避免牵动瓣膜") }, ...shut("groin", "s18", "right", "右侧"), ...shut("other", "s6", "left", "左侧"),
      { do: "thread", in: "main", prop: "out", tool: "hand", route: "out", to: 1, first: (t) => { gone(t, "s6"); const p = t.field.props.get("out")!; p.phase = p.goalPhase = 0; }, then: (t) => gone(t, "out"), say: n("Take the sheath out of the wrist", "拔出桡动脉鞘") }, { do: "hold", at: "enter", tool: "swab", s: 3, of: n("the wrist: press just hard enough that the hand stays pink", "腕部：压迫止血，保持手部血供") },
      { do: "look", in: "root", spots: ["apexRV"], s: 0.9, first: (t) => shownAt(t, ["lead", "v"]), of: n("the pacing lead, left in to watch over the conduction", "临时起搏导线留置，观察传导") },
    ],
  },
  hazards: { "release-unpaced": { notes: ["setting"] }, "release-unchecked": { notes: ["malposition"] } },
  synthetic: ["sheath sizes, needle and wire technique", "projections used for the coronary pictures", "which stent went to which narrowing, and their pressures", "how the wrist sheath was kept between the two parts", "induction: a graded dose without a named drug, and the carbon dioxide reading", "pacing threshold 0.6 V", "ACT readings, and heparin given at the wrist and topped up at the groin", "the check that the antiplatelet loading doses were given", "contrast volumes", "crossing wire and exchange for a stiff wire", "how each puncture was closed"],
});
