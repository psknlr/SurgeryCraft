/** 104 · A failing heart behind a two-leaved, stony valve: a pump at the groin first, then the new valve down through the left carotid, one balloon before and one after. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { rough, tube } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { addTool } from "../core/tools.ts";
import type { V3 } from "../core/vec.ts";
import { AT, balloon, beats, echo, framed, gone, groin, hub, INTO_LV, IVC, kind, LABEL, LONG, lv, passed, pulled, reads, RV_APEX, share, shownAt, still, tavr, up1, valve } from "../fields/cath.ts";
import { bed, over } from "../fields/pocket.ts";
import { begin, flood, LAD, pool, stent, stretch, treed } from "../fields/angio.ts";
import { n, op } from "./book.ts";

addTool("purse2", "tie", "Needle holder", "持针器", { model: "needle" });
kind("venacan", { a: 0, b: Infinity, r: 3.3, x: 0.2 }, { a: 0, b: Infinity, r: 3.35, x: 0.2, ring: 2.4 }, { a: 0, b: 2.4, r: 3.4, x: 0.6 });
kind("al1", { a: 0, b: Infinity, r: 0.95, x: 0.5 }, { a: 0.2, b: 1.6, r: 1.05, x: 0.9 });
/* ---------------- down from the neck ---------------- */
const size = 158, U = size / 100;
const DOWN: V3[] = [[62, 196, 14], [50, 158, 6], [40, 130, -4], [29, 110, -15], [15, 98, -19], [-1, 92, -12], [-13, 79, 0], up1(60), up1(40), up1(20)], CRAIL: V3[] = [...DOWN, ...INTO_LV], TO: V3[] = [...DOWN.slice(0, 7), [-16, 64, 6], up1(38), up1(22), up1(13)];
const on = (id: string, name: [string, string], what: string, mm: number, from = 0.05): PropSpec => passed(id, name, what, CRAIL, U, { from, to: share(CRAIL, up1(mm)) });
/* how much runs back past the new valve: moderate, then mild */
let back = 1;
const root = (): FieldSpec => {
  const f = tavr({
    size, target: [9, 38, 0], big: 1.1, toe: true, pigtail: "groin", calcium: { heavy: 1.3, two: true, seed: 31 }, volumes: [pool("back", ["the left ventricle", "左心室"], lv(U, 1.08).solid, [-14, -60, -36], [76, 28, 36], U, { run: "wisp", delay: 0.4, x: 0.2, h: 1.9, when: () => back })],
    props: [
      passed("vena", ["the venous cannula of the ECMO", "ECMO静脉引流管"], "venacan", [...IVC, [-29, 2, -5]], U), passed("lead", ["the temporary pacing lead", "临时起搏导线"], "pacewire", [[-6, -190, -28], [-9, -130, -24], [-13, -80, -16], [-20, -44, -6], [-25, -18, 2], ...RV_APEX], U, { beat: [-0.6, 1.2, 0] }),
      passed("al", ["the AL1.0 catheter", "AL1.0导管"], "al1", TO, U), passed("straight", ["the straight wire", "直头导丝"], "wire", [...TO, up1(0), up1(-15), up1(-28), [28, -27, 0], [36, -32, 2]], U, { from: 0.9 }), passed("al2", ["the AL1.0 catheter in the ventricle", "左室内AL1.0导管"], "al1", [...TO, up1(0), up1(-15), up1(-28), [28, -27, 0]], U, { from: 0.84 }), passed("crail", ["the Lunderquist wire", "Lunderquist超硬导丝"], "stiff", CRAIL, U),
      on("bshaft", ["the balloon catheter", "球囊导管"], "balloon-shaft", -24), balloon("b1", ["the 23 by 40 mm Numed balloon", "23×40 mm Numed球囊"], 23, 40, up1(2), AT.out, U, { waist: 0.06, x: 0.85 }), balloon("b2", ["the 23 by 40 mm Numed balloon", "23×40 mm Numed球囊"], 23, 40, up1(4), AT.out, U, { waist: 0.18, x: 0.85 }),
      on("del", ["the delivery system with the 26 mm valve", "装载26 mm瓣膜的输送系统"], "tall", -29, 0.2), on("shaft", ["the delivery catheter", "输送导管"], "shaft", 66), pulled("railout", ["the Lunderquist wire", "Lunderquist超硬导丝"], "stiff", CRAIL, U),
      valve("v", ["the 26 mm Venus-A Pro valve", "26 mm Venus-A Pro瓣膜"], "tall", up1(3.4), AT.out, U, { tight: 0.3, cap: 14 }), valve("vfull", ["the valve after the balloon", "后扩张后的瓣膜"], "tall", up1(3.4), AT.out, U, { tight: 0.08 }),
      { ...stent("old", ["the stent put in last month", "一个月前植入的支架"], stretch(LAD, 0.72, 0.9), U, { r0: 1.15, whole: true, pitch: 1.6, cells: 6, strut: 0.06, x: 0.45, marks: 0 }), shown: true },
    ],
  });
  return treed(f, { right: { end: 0.16 } });
};
/* ---------------- the pump at the right groin ---------------- */
/** Two wire-wound cannulae out of the groin and away down the thigh, dark blood out and bright blood back. */
const cannula = (id: string, name: [string, string], g: { enter: V3; way: V3 }, r: number, dark: boolean, end: V3): PropSpec => ({ id, name: n(...name), model: "angio:cannula", at: g.enter, dir: [0, 0, 1], up: [0, 1, 0], args: { r, dark, way: [[0, 34, -26], [0, 0, 0], [0, -9, 9], [end[0] * 0.4, -24, 12], [end[0] * 0.75, -40, 9], [end[0], -66, 4]] as V3[] } });
const pump = (): FieldSpec => {
  const a = groin({ vessel: "artery" }), v = groin({ vessel: "vein" });
  return { ...a, slits: [{ ...a.slits![0], id: "nickA" }, { ...v.slits![0], id: "nickV" }], spots: { ...a.spots, enterV: v.enter, seeV: v.spots!.see, foot: [-14, -30, -8] }, props: [{ id: "wA", model: "cath:wire-out", at: a.enter, dir: a.way, up: [0, 1, 0] }, { id: "wV", model: "cath:wire-out", at: v.enter, dir: v.way, up: [0, 1, 0] }, cannula("art", ["the arterial cannula", "动脉灌注管"], a, 2.9, false, [-16, 0, 0]), cannula("ven", ["the venous cannula", "静脉引流管"], v, 3.5, true, [12, 0, 0])] };
};
const left = (): FieldSpec => {
  const g = groin({ side: "left", vessel: "artery" }), v = groin({ side: "left", vessel: "vein" });
  return { ...g, slits: [g.slits![0], { ...v.slits![0], id: "nick2" }], spots: { ...g.spots, enterV: v.enter }, props: [hub("sa", 6, g), hub("sv", 7, v), hub("outa", 6, g, { out: true }), { id: "pad", name: n("the pressure dressing", "加压敷料"), model: "cath:pad", at: [g.enter[0], g.enter[1] + 4, g.enter[2] + 1.5], size: 42 }] };
};
/* ---------------- the left side of the neck ---------------- */
const CCA: V3[] = [[-13, -46, -27], [-9, -24, -24], [-5, -4, -22], [-1, 16, -21.4], [3, 44, -23]], NICK: V3 = [-5.4, -4, -17.8], SW: V3[] = [[0, 0, 0], [-2, 11, 9], [-3, 25, 20], [2, 42, 26], [12, 66, 26]];
const ring = (k: number): V3[] => Array.from({ length: 22 }, (_, i) => { const a = ((k + i / 21) * Math.PI), x = Math.cos(a) * 3.4, y = Math.sin(a) * 4.4; return [NICK[0] + x + y * 0.18, NICK[1] + y, NICK[2] + 0.45 - 0.17 * x * x] as V3; });
const neck = (): FieldSpec => {
  const b = bed({ fat: 6, deep: 38, len: 52, dir: "y", max: 30, cut: 11, dome: [16, 4], w: 124, h: 112, vox: 1, thread: "nylon", at: [-5, -2], name: ["the skin of the left side of the neck", "左颈部皮肤"] });
  const sm: V3[] = [[2, -52, -12], [5, -26, -12], [8, 0, -12.5], [13, 26, -13], [20, 54, -15]];
  return {
    ...over(96, 0.22), volumes: [{ ...b.volume, fibre: [0.12, 1, 0], layers: [{ kind: "skin", in: (x, y, z) => b.top(x, y) - z - 1.8 }, { kind: "fat", in: (x, y, z) => b.top(x, y) - z - 7 }, { kind: "fascia", in: (x, y, z) => b.top(x, y) - z - 8.4 }, { kind: "muscle", in: rough(tube(sm, (u) => 9.5 - 1.5 * Math.sin(u * 3)), 0.5, 7, 3) }, { kind: "areolar", in: (x, y, z) => b.top(x, y) - z - 27 }, { kind: "muscle" }] }],
    slits: [b.slit],
    tubes: [
      { id: "cca", name: n("the left common carotid artery", "左颈总动脉"), kind: "artery", pts: CCA, r: 4.1, flow: "artery" }, { id: "ijv", name: n("the internal jugular vein", "颈内静脉"), kind: "vein", pts: [[-3, -46, -27], [2, -24, -25], [8, -4, -23.5], [13, 16, -23], [18, 44, -25]], r: 5.6, flow: "vein", critical: true }, { id: "vagus", name: n("the vagus nerve", "迷走神经"), kind: "nerve", pts: [[-6, -46, -31], [-2.6, -24, -28.6], [1.6, -4, -26.8], [5.4, 16, -26], [9, 44, -27]], r: 1.15, critical: true },
      { id: "loopA", name: n("the tape below", "近端阻断带"), kind: "tendon", hidden: true, moves: 0, r: 0.8, pts: [[-24, -24, -4], [-15, -21, -17], [-9.4, -20, -19.4], [-4.4, -20, -19.8], [2, -23, -13], [14, -30, -3]] }, { id: "loopB", name: n("the tape above", "远端阻断带"), kind: "tendon", hidden: true, moves: 0, r: 0.8, pts: [[-22, 12, -5], [-10, 10, -15], [-3, 9.6, -17], [2.4, 9.8, -17.4], [8, 11, -12], [18, 16, -3]] },
      { id: "purse", name: n("the purse-string in the carotid", "颈动脉荷包"), kind: "tendon", hidden: true, moves: 0, r: 0.34, pts: [...ring(0), ...ring(1).slice(1)] },
    ],
    regions: { sheath: { in: "skin", region: (x, y, z) => { const c = -5.5 + 0.2 * y; return Math.max(Math.hypot((x - c - 1) / 12.5, (y + 1) / 23) * 12.5 - 12.5, -z - 25.5, z + 8); }, lo: [-24, -25, -25.5], hi: [14, 23, -8], name: n("the carotid sheath: artery to the inner side, vein to the outer, vagus behind and between", "颈动脉鞘：动脉居内、静脉居外、迷走神经位于后方两者之间") } },
    props: [
      { id: "sheathin", name: n("the sheath in the carotid", "颈动脉鞘管"), model: "angio:cannula", at: NICK, dir: [0, 0, 1], up: [0, 1, 0], args: { r: 3, sheath: true, way: SW } }, { id: "sheathout", name: n("the sheath in the carotid", "颈动脉鞘管"), model: "angio:cannula", at: NICK, dir: [0, 0, 1], up: [0, 1, 0], args: { r: 3, sheath: true, way: SW, out: 74 } },
      { id: "wire", model: "cath:wire-out", at: NICK, dir: [-0.06, 0.62, 0.78], up: [0, 1, 0] },
    ],
    spots: { artery: NICK, see: [-4, -2, b.top(-4, -2)], lowA: [-9.4, -20, -20], highA: [-3, 9.6, -17.4], brow: [0, 24, b.top(0, 24)], bleed: NICK }, lo: [-60, -54, -46], hi: [60, 54, 16], drape: { shape: "round", w: 96, h: 92, z: 0 }, breathes: [0, 0, 0.4],
  };
};
const rate = (t: Theatre, v: number): void => { t.body.rhythm = "paced"; t.body.pacedRate = v; };
/** The heart is held still, but the pump at the groin goes on feeding the body. */
const hush = (t: Theatre): void => { still(t, 180); t.body.add({ id: "still", co: 0.74, on: 1, last: Infinity, off: 4 }); };
const pace = (): Goal => ({ do: "dial", label: n("the pacing rate", "起搏频率"), unit: "/ min", min: 80, max: 220, step: 10, start: 90, ok: [180, 180], on: rate, then: hush });
op({
  num: 104, field: pump, also: { left, neck, root, view: () => echo({ ...LONG, volumes: framed(), spots: { valve: [28, 15, 0], lv: [-22, 0, 0], leak: [22, 1, 0] } }) },
  start: (t) => { begin(t); back = 1; t.body.add({ id: "weak", co: 0.86, on: 1, last: Infinity, off: 20 }); },
  steps: {
    ecmo: [
      { do: "hold", at: "seeV", tool: "ultrasound", s: 1.6, of: n("the right groin: vein to the inner side, artery outside it with rough, narrowed walls", "右侧腹股沟：静脉居内侧，动脉居外侧、管壁粗糙狭窄") }, { do: "drill", tool: "cannula", at: "enterV", to: [8, 4, -18.5], r: 1, vol: "skin", of: n("the right femoral vein", "右股静脉"), then: (t) => t.field.show("wV") }, { do: "drill", tool: "cannula", at: "enter", to: [-4, 6, -17.5], r: 1, vol: "skin", of: n("the right femoral artery, at a clean stretch of its front wall", "右股动脉前壁无斑块处"), then: (t) => t.field.show("wA") },
      { do: "inject", spots: ["enterV"], ml: 5, swell: 0.02, tint: 0.01, of: n("heparin, with both wires in and before any cannula", "两根导丝就位后、置入插管前注入肝素") }, reads("enterV", n("a blood sample for the clotting time: 250 to 300 seconds before the cannulae go in", "取血测ACT：达到250～300 s后再置入插管"), n("ACT", "ACT"), 128, 278, "s", 0), { do: "cut", slit: "nickV" }, { do: "place", prop: "ven", first: (t) => gone(t, "wV"), say: n("Pass the long venous cannula up over its wire", "沿导丝置入静脉引流管") }, { do: "cut", slit: "nickA" }, { do: "place", prop: "art", first: (t) => gone(t, "wA"), say: n("Pass the arterial cannula, never against resistance", "置入动脉灌注管，遇阻力不可强行推进") }, { do: "press", label: n("A small cannula pointing down the same artery feeds the leg: placed, cleared of air and connected (it is not drawn here)", "同侧股动脉向远端置入小口径灌注管供应下肢：已置入、排气并连接（画面未绘出）"), cue: "click" },
      { do: "thread", in: "root", prop: "vena", tool: "catheter", route: "vein", to: 1, say: n("On the screen, bring the tip of the venous cannula to where the inferior vena cava meets the right atrium", "透视下将静脉引流管尖端置于下腔静脉与右心房交界处") },
      { do: "dial", in: "main", label: n("the ECMO flow", "ECMO流量"), unit: "L/min", min: 0, max: 4, step: 0.5, start: 0, ok: [2, 2], on: (t, v) => { t.body.add({ id: "ecmo", co: 1 + 0.09 * v, svr: 1.04, hr: 1 - 0.05 * v, on: 6, last: Infinity, off: 10 }); } }, { do: "look", spots: ["foot"], s: 1, of: n("the right leg below the cannula: is it warm, is it pink", "插管侧下肢：皮温与色泽") },
    ],
    "pacing-pigtail": [
      { do: "drill", in: "left", tool: "cannula", at: "enterV", to: [-8, 4, -18.5], r: 1, vol: "skin", of: n("the left femoral vein", "左股静脉") }, { do: "place", prop: "sv" }, { do: "drill", tool: "cannula", at: "enter", to: [4, 6, -17.5], r: 1, vol: "skin", of: n("the left femoral artery", "左股动脉") }, { do: "place", prop: "sa" },
      { do: "thread", in: "root", prop: "lead", tool: "catheter", route: "vein", to: 1, say: n("Bring the pacing lead to the tip of the right ventricle", "将临时起搏导线送至右心室心尖部") }, { do: "thread", prop: "pigtail", tool: "catheter", route: "aorta", to: 1, say: n("Work the pigtail up past the ulcerated plaques and over the arch to the root", "猪尾导管小心越过主动脉溃疡斑块，经弓部置于主动脉根部") }, reads("apexRV", n("the lead: every spike followed by a beat", "起搏导线：每个脉冲均夺获"), LABEL.v, 3, 0.8, "V", 1),
    ],
    "carotid-cutdown": [
      { do: "cut", in: "neck", slit: "wound", say: n("Cut 5 cm along the front edge of the neck muscle, low on the left", "沿左侧胸锁乳突肌前缘下段切开约5 cm") }, { do: "open", slit: "wound" }, { do: "seal" }, { do: "clear", region: "sheath", share: 0.62, say: n("Draw the muscle outwards and open the sheath over the artery, keeping to its front", "向外牵开胸锁乳突肌，在动脉前方打开颈动脉鞘") }, { do: "look", spots: ["artery", "ijv", "vagus"], s: 0.6, of: n("the artery, the vein beside it, the nerve behind", "颈总动脉、外侧颈内静脉、后方迷走神经") },
      { do: "place", prop: "wire", tool: "holder", first: (t) => { t.field.show("loopA"); t.field.show("loopB"); }, say: n("Tapes round the artery above and below. Then needle and wire through its front wall, down towards the chest", "动脉近、远端绕带控制；穿刺前壁，导丝朝心脏方向送入"), then: (t) => t.body.lose(10) },
      { do: "clip", tube: "purse", kind: "tie", tool: "purse2", at: [0.1, 0.35, 0.6, 0.85], first: (t) => t.field.show("purse"), say: n("Take a purse-string round the wire in four shallow bites", "围绕导丝浅缝荷包四针") }, { do: "place", prop: "sheathin", first: (t) => gone(t, "wire"), say: n("Slide the sheath down over the wire and draw the string snug", "沿导丝置入鞘管，收紧荷包"), then: (t) => t.body.lose(15) }, reads("brow", n("the oxygen sensor on the left forehead: the brain is still fed", "左额脑氧监测：脑灌注良好"), n("Brain oxygen", "脑氧饱和度"), 66, 62, "%", 0),
    ],
    cross: [
      { do: "thread", in: "root", prop: "al", tool: "catheter", route: "aorta", to: 1, say: n("Bring the AL1.0 down from the neck, round into the ascending aorta, to just above the calcium", "AL1.0导管经颈动脉进入升主动脉，送至钙化瓣上方") }, { do: "thread", prop: "straight", route: "valve", to: 1, say: n("Probe the stony slit with the straight wire, and slip through as it opens", "用直头导丝探寻瓣口，待瓣叶开放时通过") }, { do: "thread", prop: "al2", tool: "catheter", route: "valve", to: 1, first: (t) => gone(t, "al"), say: n("Follow with the catheter into the ventricle", "导管随导丝进入左心室") },
      { do: "thread", prop: "crail", route: "aorta", to: 1, first: (t) => gone(t, "straight", "al2"), say: n("Exchange for the Lunderquist wire: soft curl in the ventricle, stiff part through the valve", "交换Lunderquist超硬导丝：软头盘曲于左心室，硬段跨瓣") },
    ],
    "root-angiogram": [flood("root", 18, n("the root through the pigtail: the leaflets hardly move, a thin jet between them, the left coronary large", "经猪尾导管主动脉根部造影：瓣叶钙化、活动差，左冠状动脉粗大")), { do: "look", spots: ["valve", "lm", "rca"], s: 0.7, of: n("where the valve opens, the left main, and the stump of the blocked right coronary", "瓣口位置、左主干及闭塞的右冠状动脉残端") }],
    predilation: [
      { do: "thread", prop: "bshaft", tool: "catheter", route: "aorta", to: 1, then: (t) => t.field.show("b1"), say: n("Bring the 23 by 40 mm balloon down until its marks lie either side of the calcium", "送入23×40 mm球囊，两标记分居钙化瓣环两侧") }, pace(), { do: "inflate", prop: "b1", label: n("Balloon", "球囊"), unit: "mm", ok: [22, 23], max: 29, s: 1.8, say: n("Fill it fast. No clear waist shows", "快速充盈，球囊未见明显腰征") },
      flood("root", 10, n("the root with the balloon up: the left coronary still fills", "球囊充盈下造影：左冠状动脉显影正常"), { then: (t) => { gone(t, "b1", "bshaft"); beats(t); } }),
    ],
    deploy: [
      { do: "thread", prop: "del", tool: "handle", route: "aorta", to: 1, say: n("Bring the 26 mm Venus-A Pro down quickly: while it lies across the valve it blocks the way out of the heart", "迅速将26 mm Venus-A Pro送至预定位置，缩短跨瓣阻塞时间") }, pace(), { do: "deploy", prop: "v", tool: "handle", s: 4, first: (t) => { gone(t, "del"); shownAt(t, ["shaft"]); }, then: (t) => { gone(t, "shaft"); beats(t); t.body.end("weak"); t.body.add({ id: "valve", co: 1.1, on: 6, last: Infinity, off: 10 }); }, say: n("Release it slowly at 180 a minute, one millimetre below the ring", "在180次/min起搏下缓慢释放，植入深度1 mm") },
      flood("root,wisp", 15, n("the root: depth 1 mm, the left coronary fills, but dye runs back beside the frame", "主动脉根部：植入深度1 mm，左冠状动脉显影正常，但有中度反流")), { do: "look", spots: ["leak", "lm"], s: 0.8, of: n("the pinched waist of the frame and the leak beside it", "瓣架受压处及瓣周反流") },
    ],
    "post-dilation": [
      { do: "thread", prop: "bshaft", tool: "catheter", route: "aorta", to: 1, first: (t) => shownAt(t, ["bshaft"], 0), then: (t) => t.field.show("b2"), say: n("The same balloon again, into the waist of the frame", "将同一球囊送入瓣架腰部") }, pace(), { do: "inflate", prop: "b2", label: n("Balloon", "球囊"), unit: "mm", ok: [22, 23], max: 29, s: 1.8, then: (t) => { gone(t, "b2", "bshaft", "v"); shownAt(t, ["vfull"]); back = 0.32; beats(t); }, say: n("Fill until the frame is round, then empty it at once", "充盈至瓣架圆整后立即回抽") },
      flood("root,wisp", 15, n("the root: only a little runs back now", "主动脉根部：仅余轻度反流")), { do: "look", in: "view", spots: ["valve", "leak", "lv"], s: 0.7, of: n("echo from the oesophagus: the leaflets open wide in the frame, a small leak beside it", "经食管超声：瓣叶开放良好，旁少量反流") }, reads("valve", n("peak gradient across the new valve", "峰值跨瓣压差"), LABEL.mm, 58, 10, "mmHg", 0),
    ],
    closure: [
      { do: "thread", in: "root", prop: "railout", tool: "hand", route: "out", to: 1, first: (t) => gone(t, "crail"), then: (t) => gone(t, "railout"), say: n("Draw the stiff wire out under the screen", "透视下撤出超硬导丝") },
      { do: "clip", in: "neck", tube: "cca", kind: "clamp", tool: "vessel-clamp", at: [0.72], of: n("the carotid above the sheath. Count the minutes from now", "颈总动脉远端，开始计时") }, { do: "thread", prop: "sheathout", tool: "hand", route: "out", to: 1, first: (t) => { gone(t, "sheathin"); }, then: (t) => { gone(t, "sheathout"); t.body.lose(20); }, say: n("Take the sheath out, and flush air and clot from the opening", "拔出鞘管，冲洗排出气体与血栓") }, { do: "clip", tube: "cca", kind: "clamp", tool: "vessel-clamp", at: [0.30], of: n("the carotid below the opening, as soon as the sheath is out", "颈总动脉近端，鞘管拔出后立即阻断") }, { do: "clip", tube: "purse", kind: "tie", tool: "tie", at: [0.5], of: n("the purse-string, and lay two fine stitches over it", "荷包线，并加固缝合两针") },
      { do: "unclamp", tube: "cca", of: n("the clamp above first: gentle back flow, and the repair is dry", "先松远端：回血通畅，修补处无渗血") }, { do: "unclamp", tube: "cca", of: n("then the clamp below", "再松近端") }, { do: "hold", at: "artery", tool: "injector", s: 1.6, first: (t) => gone(t, "loopA", "loopB"), reads: { label: n("Contrast", "造影剂"), from: 0, to: 8, unit: "mL", digits: 0 }, say: n("Carotid angiogram through the pigtail: full flow, no bleeding, no dissection", "经猪尾导管行颈动脉造影：血流通畅，无出血及夹层") },
      { do: "stitch", slit: "wound", n: 6, say: n("Close the neck in layers", "逐层缝合颈部切口") },
      { do: "thread", in: "left", prop: "outa", tool: "hand", route: "out", to: 1, first: (t) => gone(t, "sa"), then: (t) => gone(t, "outa"), say: n("Take the pigtail and its sheath out of the left groin", "拔出左股动脉猪尾导管及鞘管") }, { do: "hold", at: "enter", tool: "swab", s: 3.4, of: n("the left groin, longer than usual: the heparin is not reversed", "左侧穿刺点：肝素未中和，延长压迫时间") }, { do: "place", prop: "pad" },
      { do: "look", in: "main", spots: ["enter", "enterV", "foot"], s: 0.6, of: n("the pump still running, both cannulae secure, the leg below them warm. They stay in", "ECMO持续运转、插管固定可靠、下肢皮温正常，予以保留") },
    ],
  },
  hazards: { "femoral-delivery": { notes: ["forced"] }, "pace-before-ecmo": { notes: ["setting"] } },
  synthetic: ["cannula sizes and how they were put in, heparin, its dose and the ACT readings", "the small cannula that feeds the leg: the report does not say whether one was used", "sheath sizes in the left groin and the pacing threshold", "the cut in the neck, the tapes, the purse-string, the clamps and the mending of the carotid", "the brain oxygen reading (66 to 62 per cent)", "that the carotid angiogram is made through the pigtail, and its 8 mL of contrast", "that the leak runs beside the frame and the frame was pinched at first", "rapid pacing for the first balloon", "contrast volumes", "the outline of the left coronary and of the old stent"],
});
