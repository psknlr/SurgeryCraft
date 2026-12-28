/** 64 · Leadless pacemaker into a right heart with a huge atrium: a snare from the atrial side holds the delivery system steady against the septum. */
import type { FieldSpec } from "../core/field.ts";
import type { V3 } from "../core/vec.ts";
import { bigVein, closeVein, contrast, gone, gooseneck, LABEL, leadless, passed, reads, release, watch } from "../fields/cath.ts";
import { n, op } from "./book.ts";

const BIG = 1.42, U = 1.72, LOST: V3[] = [...gooseneck("mid", { bow: 7 }).slice(0, 8), [-2, -2, 25], [6, -12, 30], [14, -14, 31], [23, -9, 30]];
const view = (lao: number) => (): FieldSpec => leadless({
  lao, where: "mid", big: BIG,
  props: [
    passed("astray", ["the delivery system", "输送系统"], "micra-system", LOST, U, { from: 0.72 }),
    passed("snarecath", ["the snare catheter", "圈套器导管"], "catheter", [[-14, -190, -26], [-15, -130, -22], [-18, -80, -14], [-24, -44, -4], [-30, -20, 4], [-30, -2, 8], [-26, 10, 13]], U),
    { id: "snare", name: n("the snare, 15 mm across", "15 mm圈套器"), model: "cath:snare", at: [-22, 12, 13], dir: [0.82, 0.05, 0.56], up: [0, 1, 0], size: 15, args: { unit: U, slide: [0.82, 0.05, 0.56] } },
  ],
});
op({
  num: 64, field: () => bigVein({ sizes: [8, 23], dilators: [14, 18] }), also: { rao: view(-30), lao: view(40) },
  start: (t) => { watch(t); t.body.rhythm = "af"; },
  steps: {
    "local-infiltration": [{ do: "inject", spots: ["in1", "in2", "in3"], ml: 15, of: n("the skin and the tissue round the vein; draw back before each push", "穿刺点皮肤及静脉周围组织，每次推注前回抽") }],
    "access-angiography": [
      { do: "hold", at: "see", tool: "ultrasound", s: 1.6, of: n("the groin: the vein lies to the inner side of the artery and flattens under the probe", "腹股沟：股静脉在动脉内侧，加压可压瘪") },
      { do: "drill", tool: "cannula", at: "enter", to: [8, 4, -18.5], r: 1, vol: "skin", of: n("the femoral vein", "股静脉"), then: (t) => t.field.show("wireout") },
      { do: "place", prop: "s8", then: (t) => t.field.show("wireout", false) },
      { do: "thread", in: "rao", prop: "pig", tool: "catheter", route: "ivc", to: 1, say: n("Pass the angiographic catheter up to the right atrium", "送入造影导管至右心房") },
      contrast("right", 25, n("the huge right atrium, then the ventricle, right oblique 30°", "巨大右心房，随后右心室（右前斜30°）")),
      { do: "look", spots: ["atrium", "valve", "apex"], s: 0.7, of: n("the picture: atrium, valve and tip of the ventricle, to steer by later", "造影图像：右房、三尖瓣与心尖，作为导航标志") },
      contrast("right", 25, n("the septum on edge, left oblique 40°", "切线位显示室间隔（左前斜40°）"), { in: "lao", first: (t) => { t.field.show("pig"); t.field.props.get("pig")!.phase = 1; t.field.props.get("pig")!.goalPhase = 1; } }),
    ],
    deliver: [
      { do: "cut", in: "main", slit: "nick", say: n("Nick the skin beside the wire so that the big sheath can pass", "沿导丝切开皮肤小口，便于大鞘通过"), first: (t) => { t.field.show("s8", false); t.field.show("wireout"); } },
      { do: "place", prop: "d14", first: (t) => t.field.show("wireout", false), then: (t) => t.field.show("d14", false) }, { do: "place", prop: "d18", then: (t) => t.field.show("d18", false) }, { do: "place", prop: "s23" },
      { do: "thread", in: "rao", prop: "sheath", tool: "catheter", route: "ivc", to: 1, first: (t) => { t.field.show("pig", false); t.field.show("wire"); t.field.props.get("wire")!.phase = t.field.props.get("wire")!.goalPhase = 1; }, then: (t) => t.field.show("wire", false), say: n("Bring the big sheath up over the stiff wire to the middle of the atrium", "沿加硬导丝将大鞘送至右心房中部") },
      { do: "thread", prop: "astray", tool: "handle", route: "ivc", to: 1, say: n("Bend the system across the valve and look for the septum. It swings about in this atrium", "打弯输送系统跨过三尖瓣，寻找间隔。在巨大右房内头端摆动不稳") },
      contrast("tip", 5, n("the tip of the cup: the dye drifts off, so it is not on the wall", "输送杯头端：造影剂散开，说明未贴靠室间隔")),
    ],
    "snare-support": [
      { do: "thread", prop: "snarecath", tool: "catheter", route: "ivc", to: 1, say: n("Bring the snare catheter up beside it to the atrial side of the bend", "将圈套器导管送至弯曲段的心房侧") },
      { do: "deploy", prop: "snare", tool: "catheter", s: 1.8, say: n("Slide the loop over the delivery system, then hold to close it", "将圈套环套过输送系统，按住收紧") },
      { do: "thread", prop: "system", tool: "handle", from: 0.55, route: "ivc", to: 1, first: (t) => { t.field.show("astray", false); t.field.props.get("system")!.phase = 0.55; }, say: n("Pull back on the snare and steer: the tip comes round, square on to the mid septum", "回拉圈套器提供支撑并调弯：头端转向，垂直抵住中位间隔") },
    ],
    "position-check": [
      contrast("tip", 6, n("the tip against the septum, right oblique: it spreads up and down the wall", "右前斜位：造影剂沿间隔上下铺开")),
      contrast("tip", 6, n("the tip against the septum, left oblique: the system stands square to the wall", "左前斜位：输送系统与间隔垂直"), { in: "lao", first: (t) => { t.field.show("pig", false); for (const k of ["sheath", "system"]) { t.field.show(k); const p = t.field.props.get(k)!; p.phase = p.goalPhase = 1; } } }),
      { do: "look", in: "rao", spots: ["neck", "valve", "tip"], s: 0.7, of: n("the curve of the system, a moderate goose neck, with enough pressure on the wall", "输送系统弧度：中等“鹅颈”，头端压力适中") },
    ],
    release: release(n("The tip is steady and square. Hold to let the hooks out into the septum", "头端稳定且垂直。按住释放，固定翼展开并钩入间隔")),
    "tug-test": [
      reads("tip", n("the pacemaker: sensing", "起搏器：感知"), LABEL.r, 0, 9.2, "mV"), reads("tip", n("the pacemaker: impedance", "起搏器：阻抗"), LABEL.z, 0, 720, "Ω", 0),
      reads("tip", n("the pacemaker: threshold at 0.24 ms", "起搏器：0.24 ms 起搏阈值"), LABEL.v, 2, 0.625, "V", 3, { then: (t) => { t.body.rhythm = "paced"; t.body.pacedRate = 60; } }),
      reads("tip", n("the tether: tug gently and watch the hooks bend while the body stays", "系绳：轻柔牵拉，见固定翼弯曲而起搏器不移位"), n("Hooks holding", "固定牢靠的固定翼"), 0, 3, "/ 4", 0, { s: 2.4 }),
    ],
    "effusion-check": [
      { do: "look", spots: ["tip", "border", "base"], s: 0.8, of: n("the septum for dye left in the muscle, and the edge of the heart: it moves with each beat, so there is no fluid round it", "间隔有无造影剂滞留，以及心影边缘：随搏动移动，说明无心包积液") },
      reads("tip", n("the pacemaker again: impedance", "起搏器复测：阻抗"), LABEL.z, 720, 680, "Ω", 0), reads("tip", n("the pacemaker again: sensing", "起搏器复测：感知"), LABEL.r, 0, 9, "mV"), reads("tip", n("the pacemaker again: threshold at 0.4 ms", "起搏器复测：0.4 ms 起搏阈值"), LABEL.v, 2, 0.5, "V"),
    ],
    closure: closeVein({ in: "main", tether: true, last: 23, s: 4, back: "rao", before: (t) => gone(t, "snare", "snarecath") }).map((g) => (g.do === "stitch" ? { ...g, say: n("Lay a figure-of-eight stitch under the skin round the sheath, ready to be tied", "围绕鞘管预置皮下“8”字缝合，备打结") } : g)),
  },
  hazards: { "release-unconfirmed": { notes: ["malposition"] }, "force-apex": { notes: ["forced"] } },
  synthetic: ["15 mL of local anaesthetic", "puncture under ultrasound, 8F sheath first, then 14F and 18F dilators and the 23F delivery sheath", "contrast volumes of 25 mL and 5 to 6 mL", "atrial fibrillation as the resting rhythm", "figure-of-eight stitch laid before the sheath is drawn, 4 seconds standing for the time of pressure", "pacing at 60 a minute"],
});
