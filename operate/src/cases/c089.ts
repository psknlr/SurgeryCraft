/** 89 · A leaking aortic valve with little calcium and a steep root: the first release sits wrong, the second jumps the pocket, and because the valve can be taken back the third is right. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { Curve, type V3 } from "../core/vec.ts";
import { addTool } from "../core/tools.ts";
import { AT, beats, carm, echo, FLOW, framed, gone, groin, hub, IVC, LABEL, LONG, lv, onRail, passed, pulled, RAIL, reads, RV_APEX, share, shownAt, still, tavr, up1, valve } from "../fields/cath.ts";
import { begin, flood, swayed, treed } from "../fields/angio.ts";
import { n, op } from "./book.ts";

addTool("closer", "needle", "Closure device", "血管缝合器");
const size = 158, U = size / 100, FIRST = up1(4.5), LEAP = up1(25);
/* the leap: let go too high, it springs up out of the ring */
let leapT = -1, clock: Theatre | null = null;
const HIGH = up1(9), leaping = ((): V3 => { const a: V3 = [0, 0, 0]; for (const k of [0, 1, 2] as const) Object.defineProperty(a, k, { get: () => { const q = leapT < 0 || !clock ? 0 : Math.min(1, (clock.t - leapT) / 0.8), e = q * q * (3 - 2 * q); return HIGH[k] + (LEAP[k] - HIGH[k]) * e; }, enumerable: true }); return a; })();
/* before the snare the nose lies against the outer wall, askew; drawn over, it runs down the middle */
const ASKEW: V3[] = RAIL.map((p, i): V3 => (i === 9 ? [p[0] - 2, p[1] - 4, p[2]] : i === 10 ? [p[0] - 5, p[1] - 3, p[2]] : i === 11 ? [p[0] - 7, p[1] + 1, p[2]] : i === 12 ? [p[0] - 7, p[1] + 4, p[2]] : i === 13 ? [p[0] - 4, p[1] + 2, p[2]] : p)), SNARE = new Curve(RAIL, 12).at(share(RAIL, up1(52)));
const seat = (id: string, name: [string, string], at: V3, a: PropSpec["args"]): PropSpec => valve(id, name, "tall", at, AT.out, U, { cap: 12, ...a });
const field = (lao: number, cranial: number) => (): FieldSpec => {
  const f = tavr({
    size, big: 1.1, pigtail: "groin", calcium: { heavy: 0.5, seed: 9, x: 0.22 }, volumes: [lv(U, 1.08, { run: "leak", delay: 0.35, x: 0.72 })],
    props: [
      passed("lead", ["the temporary pacing lead", "临时起搏导线"], "pacewire", [...IVC, ...RV_APEX], U, { beat: [-0.6, 1.2, 0] }), passed("del0", ["the VenusA-Pro delivery system", "VenusA-Pro输送系统"], "tall", ASKEW, U, { from: 0.2, to: share(ASKEW, up1(-30)) }), swayed("del", ["the delivery system, drawn into line", "输送系统（同轴调整）"], "tall", ASKEW, RAIL, share(RAIL, up1(-30)), U), onRail("shaft", ["the delivery catheter", "输送导管"], "shaft", 66, U), pulled("railout", ["the stiff wire", "超硬导丝"], "stiff", RAIL, U),
      passed("snarecath", ["the snare catheter", "圈套器导管"], "catheter", [[13, -190, -44], [17, -110, -48], [22, -50, -50], [26, 0, -50], [28, 40, -48], [27, 66, -44], [21, 84, -34], [9, 94, -21], [-5, 92, -8], [-12, 78, 2], [SNARE[0] + 8, SNARE[1] + 3, SNARE[2]]], U),
      { id: "loop", name: n("the snare round the delivery system", "套住输送系统的圈套器"), model: "cath:snare", at: SNARE, dir: [-0.42, 0.88, 0.16], up: [0, 1, 0], size: 15, args: { unit: U } },
      seat("v1", ["the L29 valve", "L29瓣膜"], FIRST, { to: 0.66 }), seat("v1back", ["the half-open valve", "部分释放的瓣膜"], FIRST, { from: 0.66, to: 0.03 }), seat("v2", ["the L29 valve", "L29瓣膜"], HIGH, { from: 0.03, to: 0.62 }), seat("v2up", ["the valve that jumped", "上移的瓣膜"], leaping, { from: 0.62, to: 0.62 }), seat("v2back", ["the valve that jumped", "上移的瓣膜"], LEAP, { from: 0.62, to: 0.03 }),
      seat("v3", ["the L29 valve", "L29瓣膜"], AT.valve, { from: 0.03, to: 0.66 }), seat("v3rest", ["the L29 valve", "L29瓣膜"], AT.valve, { from: 0.66 }),
    ],
  });
  return treed({ ...f, ...carm(size, [7, 33, 0], lao, cranial) });
};
const right = (): FieldSpec => { const g = groin({ vessel: "artery" }); return { ...g, props: [hub("s8", 8, g), hub("s18", 18, g), hub("out", 18, g, { out: true }), { id: "pad", name: n("the pressure dressing", "加压敷料"), model: "cath:pad", at: [g.enter[0], g.enter[1] + 4, g.enter[2] + 1.5], size: 46 }] }; };
const left = (): FieldSpec => {
  const g = groin({ side: "left", vessel: "artery" }), v = groin({ side: "left", vessel: "vein" });
  return { ...g, slits: [g.slits![0], { ...v.slits![0], id: "nick2" }], spots: { ...g.spots, enterV: v.enter }, props: [hub("sa", 6, g), hub("sv", 7, v), hub("outa", 6, g, { out: true }), hub("outv", 7, v, { out: true })] };
};
const rate = (t: Theatre, v: number): void => { t.body.rhythm = "paced"; t.body.pacedRate = v; };
const pace = (then?: (t: Theatre) => void): Goal => ({ do: "dial", label: n("the pacing rate", "起搏频率"), unit: "/ min", min: 80, max: 220, step: 10, start: 90, ok: [180, 180], on: rate, then: (t) => { still(t, 180); then?.(t); } });
const put = (t: Theatre, id: string): void => { const p = t.field.props.get(id)!; t.field.show(id); p.phase = p.goalPhase = 0; };
const recapture = (was: string, id: string, en: string, zh: string): Goal => ({ do: "thread", prop: id, tool: "handle", route: "aorta", to: 1, first: (t) => { gone(t, was); put(t, id); }, then: (t) => beats(t), say: n(en, zh) });
op({
  num: 89, field: right, also: { left, root: field(12, 0), cusp: field(-18, -9), view: () => echo({ ...LONG, volumes: framed(), spots: { valve: [28, 15, 0], lv: [-22, 0, 0], leak: [22, 1, 0] } }) },
  start: (t) => { begin(t); clock = t; leapT = -1; t.body.add({ id: "leak", co: 0.94, on: 1, last: Infinity, off: 8 }); },
  steps: {
    access: [
      { do: "hold", at: "pulse", tool: "ultrasound", s: 1.5, of: n("the right groin: the artery beats and will not flatten", "右侧腹股沟：股动脉搏动、不可压瘪") }, { do: "drill", tool: "cannula", at: "enter", to: [-4, 6, -17.5], r: 1, vol: "skin", of: n("the front wall of the right femoral artery", "右股动脉前壁") },
      { do: "hold", at: "enter", tool: "closer", s: 2, of: n("two closing stitches, laid crosswise in the wall and left loose for later", "预置两把血管缝合器，交叉置线，暂不收紧") }, { do: "place", prop: "s18", say: n("Pass the big sheath over a stiff wire, slowly", "沿加硬导丝缓慢置入大鞘") },
      { do: "drill", in: "left", tool: "cannula", at: "enter", to: [4, 6, -17.5], r: 1, vol: "skin", of: n("the left femoral artery, for the pigtail", "左股动脉（猪尾导管入路）") }, { do: "place", prop: "sa" }, { do: "drill", tool: "cannula", at: "enterV", to: [-8, 4, -18.5], r: 1, vol: "skin", of: n("the left femoral vein, for the pacing lead", "左股静脉（起搏导线入路）") }, { do: "place", prop: "sv" },
      { do: "inject", spots: ["enter"], ml: 5, swell: 0.02, tint: 0.01, of: n("heparin through the sheath", "经鞘管注入肝素") }, reads("enter", n("a blood sample for the clotting time: 250 to 300 seconds before the delivery system goes in", "取血测ACT：达到250～300 s后方可送入输送系统"), n("ACT", "ACT"), 128, 268, "s", 0),
      { do: "thread", in: "root", prop: "pigtail", tool: "catheter", route: "aorta", to: 1, say: n("Pass the pigtail over the arch to the floor of the non-coronary sinus", "将猪尾导管经主动脉弓置于无冠窦底") }, { do: "thread", prop: "lead", tool: "catheter", route: "vein", to: 1, say: n("Float the pacing lead up from the groin to the tip of the right ventricle", "经股静脉将临时起搏导线送至右心室心尖部") },
    ],
    "root-angiogram": [flood("root,leak", 20, n("the root: the leaflets move well but do not meet, and the whole ventricle fills", "主动脉根部：瓣叶活动尚可但对合不良，整个左心室显影")), { do: "look", spots: ["sinus", "lv", "lm", "rca"], s: 0.6, of: n("the valve sinuses, the dark ventricle, and both coronary mouths", "主动脉窦、显影的左心室及双侧冠状动脉开口") }],
    "pacing-test": [pace(), { do: "hold", at: "apexRV", tool: "probe", s: 2.6, reads: { label: n("Pulse pressure", "脉压"), from: 52, to: 6, unit: "mmHg", digits: 0 }, of: n("the trace: one beat for every spike, and the pulse gone flat. Then stop", "心电与压力波形：1:1夺获、脉压消失，随后停止起搏"), then: (t) => beats(t) }],
    cross: [
      { do: "thread", prop: "guide", tool: "catheter", route: "aorta", to: 1, say: n("Bring a catheter to just above the leaflets", "送入导管至瓣上") }, { do: "thread", prop: "cross", route: "valve", to: 1, say: n("Cross the open leaflets with the straight wire", "直头导丝过瓣") }, { do: "thread", prop: "rail", route: "aorta", to: 1, first: (t) => gone(t, "guide", "cross"), say: n("Exchange it for the stiff wire, curled free in the ventricle", "交换超硬导丝，软头盘曲于左心室") },
      { do: "thread", prop: "del0", tool: "handle", route: "aorta", to: 1, say: n("Take the VenusA-Pro over the arch. The root lies steep, and the nose rides the outer wall", "将VenusA-Pro输送系统送过主动脉弓。根部成角大，头端偏向外侧壁") }, { do: "thread", prop: "snarecath", tool: "catheter", route: "aorta", to: 1, then: (t) => t.field.show("loop"), say: n("Bring the snare alongside and slip its loop over the delivery system above the valve", "送入圈套器，在瓣上方套住输送系统") },
      { do: "thread", prop: "del", tool: "handle", route: "aorta", to: 1, first: (t) => { gone(t, "del0"); put(t, "del"); }, then: (t) => gone(t, "loop", "snarecath"), say: n("Draw on the snare, gently, until the system runs down the middle of the ring", "轻柔牵拉圈套器，直至输送系统与瓣环同轴") },
    ],
    "first-release": [
      { do: "dial", in: "cusp", label: n("the C-arm: right and caudal, until the left and right sinuses lie over each other", "C臂：右前斜加足位，使左、右冠窦重叠"), unit: "°", min: -30, max: 30, step: 2, start: 12, ok: [-18, -14], first: (t) => { shownAt(t, ["pigtail", "lead", "rail"]); shownAt(t, ["del"]); } }, pace(),
      { do: "deploy", prop: "v1", tool: "handle", s: 3, first: (t) => { gone(t, "del"); shownAt(t, ["shaft"]); }, say: n("Begin a little high. Let two thirds of the valve out, drawing back gently as it takes hold", "略高于常规位置开始释放，适时轻度回拉，释放至2/3") }, flood("root,leak", 10, n("the root at two thirds: the depth is not quite right", "释放至2/3时造影：植入深度欠佳")),
      { do: "look", spots: ["valve", "sinus"], s: 0.9, of: n("the lower end of the frame against the floor of the sinuses. It can still come back", "瓣架下缘与窦底的关系。此时仍可回收") },
    ],
    recapture: [
      recapture("v1", "v1back", "Wind the sheath forward over the valve until it is closed again", "前推外鞘，将瓣膜完全回收入鞘"), pace((t) => { gone(t, "v1back"); }),
      { do: "deploy", prop: "v2", tool: "handle", s: 2.6, then: (t) => { gone(t, "v2"); leapT = t.t; shownAt(t, ["v2up"]); t.cue("alarm"); t.body.add({ id: "jump", co: 0.8, on: 1, last: 12, off: 6 }); }, say: n("Set it again, higher this time, and let it out", "重新定位，较前偏高，再次释放") }, { do: "look", spots: [LEAP, "valve"], s: 0.9, of: n("the valve: it has sprung up out of the ring. It has jumped the sinus", "瓣膜：弹跳上移脱离瓣环，即“跳窦”") },
      recapture("v2up", "v2back", "Do not let go. Take it back into its sheath a second time", "切勿完全释放。再次将瓣膜回收入鞘"),
    ],
    "final-release": [
      { do: "place", prop: "v3", tool: "handle", tol: 4, first: (t) => { gone(t, "v2back"); put(t, "v3"); }, then: (t) => { put(t, "v3"); }, say: n("Bring the closed valve down again until its lower mark lies at the ring", "将回收后的瓣膜重新送至瓣环水平") }, pace(),
      { do: "deploy", prop: "v3", tool: "handle", s: 2.6, say: n("Third time: two thirds out, and hold", "第三次释放：释放至2/3并保持") }, flood("root", 10, n("the root at two thirds: the depth is right now", "释放至2/3时造影：植入深度满意")),
      { do: "deploy", prop: "v3rest", tool: "handle", s: 2.2, first: (t) => gone(t, "v3"), then: (t) => { gone(t, "shaft"); beats(t); t.body.end("leak"); t.body.add({ id: "valve", co: 1.06, svr: 1.1, on: 6, last: Infinity, off: 10 }); }, say: n("Still pacing: let go of the rest", "保持快速起搏，完全释放") },
    ],
    assessment: [
      flood("root", 18, n("the root: nothing runs back, nothing beside the frame, both coronaries fill", "主动脉根部：基本无瓣周漏，双侧冠状动脉显影")), { do: "look", spots: ["valve", "leak", "lm", "rca"], s: 0.6, of: n("the frame, its edge, the left main and the right coronary", "瓣架、瓣架边缘、左主干及右冠状动脉") }, { do: "look", in: "view", spots: ["valve", "leak", "lv"], s: 0.8, of: n("the leaflets opening and closing inside the frame, no jet beside it", "瓣架内瓣叶启闭良好，无瓣周漏") }, reads("valve", n("the probe: gradient across the new valve", "超声：跨瓣压差"), LABEL.mm, 21, 0, "mmHg", 0),
      { do: "look", in: "cusp", spots: ["apexRV"], s: 0.9, of: n("the lead and the ECG: is every beat still conducted", "起搏导线与心电图：观察房室传导") },
    ],
    closure: [
      { do: "thread", prop: "railout", tool: "hand", route: "out", to: 1, first: (t) => gone(t, "rail", "pigtail"), then: (t) => gone(t, "railout"), say: n("Straighten the curl and draw the stiff wire out, clear of the valve", "撤出超硬导丝，避免牵动瓣膜") }, { do: "inject", in: "main", spots: ["enter"], ml: 5, swell: 0.02, tint: 0.01, of: n("protamine, slowly", "缓慢注入鱼精蛋白") },
      { do: "thread", prop: "out", tool: "hand", route: "out", to: 1, first: (t) => gone(t, "s18"), then: (t) => gone(t, "out"), say: n("Draw the big sheath out while the waiting stitches are run down", "拔出大鞘，同时收紧预置缝线") }, { do: "stitch", slit: "nick", n: 2 }, { do: "hold", at: "enter", tool: "swab", s: 3, of: n("the right groin: press until it is dry", "右侧穿刺点：压迫至不出血") }, { do: "place", prop: "pad" },
      { do: "thread", in: "left", prop: "outa", tool: "hand", route: "out", to: 1, first: (t) => gone(t, "sa"), then: (t) => gone(t, "outa"), say: n("Draw the left arterial sheath", "拔出左股动脉鞘") }, { do: "hold", at: "enter", tool: "swab", s: 3, of: n("the left artery: press until it is dry", "左股动脉穿刺点：压迫至不出血") }, { do: "hold", at: "pulse", tool: "ultrasound", s: 1.4, of: n("the pulse below the puncture, then both feet: warm, pulses there", "穿刺点远端搏动及双足皮温、足背动脉搏动") },
    ],
  },
  hazards: { "release-without-pacing": { notes: ["setting"] }, "commit-despite-depth": { notes: ["malposition"] } },
  synthetic: ["which groin took the big sheath, sheath sizes and closing stitches (the report gives no access)", "heparin, ACT readings and protamine", "pacing at 180 a minute and the pulse pressure read during the test", "how high the valve lay at each try, and how far it leapt", "where the snare took hold of the delivery system", "contrast volumes and C-arm angles", "echo long-axis view drawn for the check", "the catheters and wires used to cross the valve", "the pacing lead and its vein sheath left in at the end"],
});
