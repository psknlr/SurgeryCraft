/** 55 · Emergency aortic valve through the groin in a failing heart, with no ECMO behind it: one balloon, one valve, one more balloon. */
import type { FieldSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { AT, balloon, beats, contrast, echo, framed, gone, groin, hub, LABEL, LONG, onRail, pulled, RAIL, reads, shownAt, still, tavr, up1, valve, watch } from "../fields/cath.ts";
import { n, op } from "./book.ts";

const size = 156, U = size / 100;
const view = (lao: number) => (): FieldSpec => tavr({
  size, lao, big: 1.12, pigtail: "groin", toe: false, calcium: { heavy: 0.8, seed: 41, x: 0.32 },
  props: [
    onRail("bshaft", ["the balloon catheter", "球囊导管"], "balloon-shaft", -24, U), balloon("b24", ["the 24 by 40 mm balloon", "24×40 mm球囊"], 24, 40, up1(2), AT.out, U, { waist: 0.07, x: 0.85 }), balloon("again", ["the 24 by 40 mm balloon", "24×40 mm球囊"], 24, 40, up1(3), AT.out, U, { waist: 0.1, x: 0.85 }),
    onRail("del", ["the delivery system with the TAV 30 valve", "装载TAV 30瓣膜的输送系统"], "tall", -29, U, 0.2), onRail("shaft", ["the delivery catheter", "输送导管"], "shaft", 66, U), pulled("railout", ["the stiff wire", "超硬导丝"], "stiff", RAIL, U),
    valve("v", ["the MicroPort TAV 30 valve", "微创TAV 30瓣膜"], "wide", AT.valve, AT.out, U, { tight: 0.12 }), valve("vfull", ["the valve, fully open", "充分展开的瓣膜"], "wide", AT.valve, AT.out, U),
  ],
});
const site = (side: "right" | "left", F: number[]) => (): FieldSpec => { const g = groin({ side, vessel: "artery" }), last = F[F.length - 1]; return { ...g, props: [...F.map((k) => hub(`s${k}`, k, g)), hub("out", last, g, { out: true }), { id: "pad", name: n("the pressure dressing", "加压敷料"), model: "cath:pad", at: [g.enter[0], g.enter[1] + 4, g.enter[2] + 1.5], size: 46 }] }; };
const rate = (t: Theatre, v: number): void => { t.body.rhythm = "paced"; t.body.pacedRate = v; };
const pace = (): Goal => ({ do: "dial", label: n("the pacing rate, through the wire in the ventricle", "起搏频率（经左室导丝起搏）"), unit: "/ min", min: 80, max: 220, step: 10, start: 80, ok: [180, 200], on: rate });
const leave = (view: string, was: string, zh: string, en: string): Goal[] => [
  { do: "thread", in: view, prop: "out", tool: "hand", route: "out", to: 1, first: (t) => gone(t, was), then: (t) => gone(t, "out"), say: n(`Draw the sheath out of the ${en} groin while the closing stitch is drawn tight`, `拔出${zh}股动脉鞘管，同时收紧缝合线`) }, { do: "stitch", slit: "nick", n: 2 }, { do: "hold", at: "enter", tool: "swab", s: 3.4, of: n(`the ${en} groin: press until it is dry`, `${zh}穿刺点：压迫至不出血`) }, { do: "place", prop: "pad" },
];
op({
  num: 55, field: site("right", [8, 18]), also: { left: site("left", [6]), ap: view(-6), root: view(14), view: () => echo({ ...LONG, volumes: framed(), spots: { valve: [28, 15, 0], lv: [-22, 0, 0], leak: [22, 1, 0], septum: [-16, 27, 0] } }) },
  start: (t) => { watch(t); t.body.pressor(0.6, 1e4); },
  steps: {
    access: [
      { do: "hold", at: "pulse", tool: "ultrasound", s: 1.4, of: n("the right groin: the weak beat of the artery", "右侧腹股沟：股动脉搏动微弱") }, { do: "drill", tool: "cannula", at: "enter", to: [-4, 6, -17.5], r: 1, vol: "skin", of: n("the right femoral artery, the main way in", "右股动脉（主入路）") }, { do: "place", prop: "s8", say: n("Set the closing sutures in the artery, then slip the first sheath in", "先在动脉上预置缝合线，再置入第一根鞘管") },
      { do: "drill", in: "left", tool: "cannula", at: "enter", to: [4, 6, -17.5], r: 1, vol: "skin", of: n("the left femoral artery, for the pigtail", "左股动脉（猪尾导管入路）") }, { do: "place", prop: "s6", say: n("Set one closing suture, then the small sheath", "预置一道缝合线，再置入小号鞘管") }, { do: "inject", spots: ["enter"], ml: 5, swell: 0.02, tint: 0.01, of: n("heparin through the sheath", "经鞘管注入肝素") }, reads("enter", n("a blood sample for the clotting time: 250 to 300 seconds before the ventricle is entered", "取血测ACT：达到250～300 s后再进入左心室"), n("ACT", "ACT"), 128, 268, "s", 0),
      { do: "thread", in: "ap", prop: "pigtail", tool: "catheter", route: "aorta", to: 1, say: n("Pass the pigtail up and over the arch on to the floor of the root", "将猪尾导管经主动脉弓送至窦底") }, contrast("root", 15, n("the root and the two coronaries", "主动脉根部与双侧冠状动脉")), { do: "look", spots: ["sinus", "lm", "rca"], s: 0.6, of: n("the valve sinuses, the left main, the right coronary", "主动脉窦、左主干与右冠状动脉开口") },
    ],
    rail: [
      { do: "thread", prop: "guide", tool: "catheter", route: "aorta", to: 1, say: n("Bring a guiding catheter over the arch to the valve leaflets", "将指引导管经主动脉弓送至瓣上") }, { do: "thread", prop: "cross", route: "valve", to: 1, say: n("Find the opening between the leaflets with the straight wire", "用直头导丝寻找并通过瓣口") },
      { do: "thread", prop: "rail", route: "aorta", to: 1, first: (t) => gone(t, "guide", "cross"), say: n("Exchange it for the super-stiff wire, its curl lying free in the big ventricle", "交换超硬导丝，软头盘曲于扩大的左心室内") },
      { do: "dial", label: n("the C-arm to the left, until the three valve sinuses stand in one line", "C臂左前斜角度，使三个窦底处于同一平面"), unit: "°", min: -10, max: 40, step: 2, start: -6, ok: [12, 16] },
      { do: "look", in: "root", spots: ["valve", "crown"], s: 0.8, first: (t) => shownAt(t, ["pigtail", "rail"]), of: n("the working picture: calcium, wire and pigtail in line", "工作投照位：钙化瓣环、导丝与猪尾导管关系清晰") },
    ],
    bav: [
      { do: "place", in: "main", prop: "s18", first: (t) => gone(t, "s8"), say: n("Change to the big sheath in the right femoral artery, wide enough for the balloon and the valve", "右股动脉更换为大鞘，供球囊与瓣膜通过") },
      { do: "thread", in: "root", prop: "bshaft", tool: "catheter", route: "aorta", to: 1, then: (t) => t.field.show("b24"), say: n("Bring the 24 by 40 mm balloon round to the calcium", "沿导丝送入24×40 mm球囊至钙化瓣环处") }, pace(),
      { do: "inflate", prop: "b24", label: n("Balloon", "球囊"), unit: "mm", ok: [23, 24], max: 30, s: 1.8, first: (t) => still(t, 190), say: n("Fill it fast. It opens with no clear waist", "快速充盈。球囊无明显“腰征”") },
      contrast("root", 10, n("the root with the balloon up: nothing runs back, both coronaries fill", "球囊充盈下根部造影：无反流，双侧冠状动脉显影正常"), { then: (t) => { gone(t, "b24", "bshaft"); beats(t); } }),
    ],
    deploy: [
      { do: "thread", in: "root", prop: "del", tool: "handle", route: "aorta", to: 1, say: n("Bring the valve over the arch and across the old valve", "将瓣膜经主动脉弓送过瓣口") }, contrast("root", 8, n("the root, to set the depth", "主动脉根部，以确定植入深度")),
      { do: "deploy", prop: "v", tool: "handle", s: 3.6, first: (t) => { gone(t, "del"); shownAt(t, ["shaft"]); }, then: (t) => { gone(t, "shaft"); t.body.add({ id: "valve", co: 1.16, on: 5, last: Infinity, off: 10 }); }, say: n("Release it slowly, lower end first, holding the depth", "缓慢释放，下端先展开，保持植入深度") },
    ],
    "root-angio": [contrast("root", 15, n("the root: the valve opens, both coronaries fill, nothing obvious runs back", "主动脉根部：瓣膜开放良好，冠状动脉显影正常，无明显反流")), { do: "look", spots: ["lm", "rca", "valve"], s: 0.7, of: n("left main, right coronary, and the ventricle below the valve", "左主干、右冠状动脉开口及瓣下左心室") }],
    "post-dilation": [
      { do: "thread", prop: "bshaft", tool: "catheter", route: "aorta", to: 1, first: (t) => shownAt(t, ["bshaft"], 0), then: (t) => t.field.show("again"), say: n("Bring the same balloon back inside the frame", "将同一球囊再次送入瓣架内") }, pace(),
      { do: "inflate", prop: "again", label: n("Balloon", "球囊"), unit: "mm", ok: [23, 24], max: 30, s: 1.8, first: (t) => still(t, 190), then: (t) => { gone(t, "again", "bshaft", "v"); shownAt(t, ["vfull"]); beats(t); }, say: n("Once only: fill, see the frame round out, empty", "仅一次：充盈，见瓣架圆整后立即回抽") },
      reads("lv", n("the two pressures at once: ventricle against aorta", "同步测压：左心室与主动脉"), LABEL.mm, 78, 5, "mmHg", 0, { s: 2.2 }), contrast("root", 12, n("the root once more: a trace beside the frame, no more", "再次根部造影：仅见极少量反流")),
    ],
    tte: [
      { do: "look", in: "view", spots: ["valve", "leak", "lv"], s: 0.9, of: n("the valve opening and closing in its bright frame, the small leak beside it, the wall of the ventricle moving", "瓣架内瓣叶启闭良好、瓣架旁少量瓣周漏、左室壁运动") }, reads("lv", n("the ventricle: share of blood it throws out", "左心室：射血分数"), n("Ejection fraction", "射血分数"), 15.8, 43.2, "%", 1, { s: 2.2, then: (t) => { t.body.end("pressor"); t.body.add({ id: "valve", co: 1.36, svr: 1.32, hr: 1.4, on: 6, last: Infinity, off: 10 }); } }),
    ],
    closure: [
      { do: "thread", in: "root", prop: "railout", tool: "hand", route: "out", to: 1, first: (t) => gone(t, "pigtail", "rail"), then: (t) => gone(t, "railout"), say: n("Straighten the curl and take the stiff wire out, clear of the new valve", "松解盘曲，撤出超硬导丝，避免牵拉瓣膜") },
      ...leave("main", "s18", "右侧", "right"), ...leave("left", "s6", "左侧", "left"),
    ],
  },
  synthetic: ["left femoral artery for the pigtail", "sheath sizes and puncture technique", "rapid pacing at 180 to 200 a minute, given through the wire in the ventricle: the report does not say how the heart was kept still", "contrast volumes", "working view 14° to the left", "heparin and the ACT readings", "closing sutures set beforehand and drawn tight at the end", "echo long-axis view drawn for the check"],
});
