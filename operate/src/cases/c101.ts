/** 101 · Leadless pacemaker from the right groin, held up by a blocked lower cava behind the liver: dye from below and above, stepped balloons, then the pacemaker. */
import type { FieldSpec } from "../core/field.ts";
import type { V3 } from "../core/vec.ts";
import { balloon, bigVein, carm, chest, closeVein, contrast, gone, groin, hub, IVC, LABEL, leadless, lumen, passed, ra, reads, release, RIGHT_NECK, shownAt, SVC, watch } from "../fields/cath.ts";
import { n, op } from "./book.ts";

const size = 192, U = size / 100, LOW: V3[] = [[-20, -230, -31], [-20, -180, -30], [-20, -130, -26], [-22, -98, -21], [-23, -83, -18]], MID: V3 = [-24.5, -72, -16], ALONG: V3 = [-0.11, 1, 0.19];
const COLL: V3[][] = [
  [[-22, -168, -29], [2, -162, -44], [22, -140, -56], [26, -108, -60], [24, -70, -62], [27, -30, -62], [24, 10, -60], [18, 40, -56]], [[-22, -150, -28], [-44, -146, -44], [-52, -120, -56], [-46, -92, -60], [-34, -64, -62], [-20, -30, -62], [-16, 10, -58]],
  [[-23, -112, -23], [-40, -106, -6], [-58, -92, 6], [-72, -70, 8], [-66, -50, 2], [-50, -44, -4]], [[-22, -104, -22], [-6, -98, -8], [10, -84, 2], [14, -66, 4], [4, -52, 0], [-8, -48, -2]], [[-58, -92, 6], [-70, -104, 0], [-84, -96, -6], [-88, -78, -8]], [[10, -84, 2], [26, -88, 6], [38, -78, 6], [40, -62, 2]],
  [[26, -118, -59], [14, -108, -58], [2, -112, -58], [-14, -106, -58], [-30, -112, -58], [-48, -106, -58]], [[25, -74, -62], [10, -66, -60], [-6, -72, -60], [-22, -64, -61], [-36, -68, -62]],
];
const screen = (): FieldSpec => {
  const c = chest({ size, y0: -200, y1: 70 }), b = (d: number, L: number, waist: number) => balloon(`b${d}`, [`the ${d} by ${L} mm balloon`, `${d}×${L} mm球囊`], d, L, MID, ALONG, U, { waist, x: d > 12 ? 0.8 : 0.62 });
  return {
    ...carm(size, [-14, -62, 0]), volumes: [...c.volumes, ra(U, 1, { run: "up", x: 0.7 })],
    tubes: [
      lumen("low", ["the lower cava below the block", "闭塞段以下的下腔静脉"], LOW, (u) => 11 - 9.4 * Math.max(0, (u - 0.93) / 0.07) ** 2, { flow: "vein", x: 1.1, tau: 4 }),
      lumen("upper", ["the lower cava above the block", "闭塞段以上的下腔静脉"], [[-30, -8, -3], [-30, -24, -6], [-29, -40, -9], [-27, -54, -13], [-26, -62, -15]], (u) => 11.5 - 9 * Math.max(0, (u - 0.75) / 0.25) ** 2 - 9 * Math.max(0, 1 - u / 0.3) ** 2, { run: "up", flow: "vein", x: 1.0, tau: 3 }),
      lumen("svc", ["the upper cava", "上腔静脉"], [...SVC].reverse(), 9.5, { run: "up", flow: "vein", x: 0.7, tau: 1.6 }),
      lumen("through", ["the opened lower cava", "已开通的下腔静脉"], [...LOW.slice(0, 4), MID, [-27, -54, -13], [-30, -22, -5], [-30, -8, -2]], (u) => 11 - 2.6 * Math.exp(-(((u - 0.70) / 0.05) ** 2)) - 8.5 * Math.max(0, (u - 0.93) / 0.07) ** 2, { flow: "vein", x: 1.1, tau: 2 }),
      ...COLL.map((p, i) => lumen(`coll${i}`, ["a collateral vein", "侧支静脉"], p, (u) => [3.4, 3.2, 2.4, 2.2, 1.3, 1.2, 1.5, 1.4][i] * (1 - 0.35 * u) * (1 + 0.16 * Math.sin(u * 40)), { run: "low", delay: 0.35 + 0.1 * i, flow: "vein", tau: 5, x: 0.8 })),
    ],
    props: [
      ...c.props, passed("blocked", ["the guidewire", "导丝"], "wire", [...LOW, [-18, -84, -14], [-14, -93, -12], [-20, -102, -16], [-27, -96, -20]], U),
      passed("pig", ["the pigtail from below", "下方猪尾导管"], "pigtail", [...LOW.slice(0, 3), [-21, -108, -22], [-24, -98, -20], [-30, -95, -18], [-32, -101, -18], [-28, -106, -19], [-24, -103, -20]], U),
      passed("pigup", ["the pigtail from the neck", "经颈猪尾导管"], "pigtail", [...RIGHT_NECK, [-30, -6, -5], [-29, -36, -9], [-28, -48, -12], [-23, -53, -12], [-20, -48, -11], [-23, -43, -10], [-27, -45, -10]], U),
      passed("intro", ["the RUPS-100 introducer", "RUPS-100导引器"], "sheath", [...LOW.slice(0, 3), [-21, -104, -22], [-22, -92, -20]], U), passed("across", ["the wire through the block", "穿过闭塞段的导丝"], "stiff", [...LOW, MID, [-27, -54, -13], ...IVC.slice(4), ...[...SVC].reverse()], U),
      b(6, 100, 0.62), b(10, 40, 0.6), b(12, 40, 0.5), b(14, 40, 0.44), b(20, 40, 0.42),
    ],
    spots: { stop: [-23, -84, -18], block: MID, top: [-26, -60, -14], side: [-66, -92, 6], other: [25, -92, -60] },
  };
};
const neck = (): FieldSpec => { const g = groin({ neck: true, vessel: "vein" }); return { ...g, props: [hub("s6", 6, g), hub("out6", 6, g, { out: true })] }; };
const view = (lao: number) => (): FieldSpec => leadless({ lao, where: "low" });
const blow = (d: number, L: number): Parameters<typeof op>[0]["steps"][string][number] => ({
  do: "inflate", prop: `b${d}`, ok: [6, 8], max: 12, s: 2, first: (t) => t.field.show(`b${d}`), then: (t) => t.field.show(`b${d}`, false),
  say: n(`Fill the ${d} × ${L} mm balloon until its waist gives way, then let it down`, `充盈 ${d}×${L} mm 球囊，直至“腰征”消失后回抽`),
});
op({
  num: 101, field: () => bigVein({ sizes: [8, 23], dilators: [10, 14, 18] }), also: { screen, neck, rao: view(-30), lao: view(40) },
  start: (t) => { watch(t); t.body.rhythm = "sinus"; },
  steps: {
    "femoral-access": [
      { do: "inject", spots: ["in1", "in2", "in3"], ml: 12, of: n("the skin and the tissue round the vein", "穿刺点皮肤及静脉周围组织") },
      { do: "drill", tool: "cannula", at: "enter", to: [8, 4, -18.5], r: 1, vol: "skin", of: n("the right femoral vein", "右股静脉"), then: (t) => t.field.show("wireout") }, { do: "place", prop: "s8", then: (t) => gone(t, "wireout") },
      { do: "thread", in: "screen", prop: "blocked", route: "ivc", to: 1, say: n("Pass the wire up. It curls behind the liver and will not go on: do not push", "推送导丝。导丝在肝后打弯，不能前行：切勿用力") },
    ],
    "ivc-angio": [
      { do: "thread", prop: "pig", tool: "catheter", route: "ivc", to: 1, first: (t) => gone(t, "blocked"), say: n("Change the wire for a pigtail just below the stop", "更换为猪尾导管，置于受阻处下方") },
      contrast("low", 25, n("the lower cava: it ends in a blunt stop, and the blood goes round by the side veins", "下腔静脉：盲端截断，血流经侧支静脉绕行")),
      { do: "look", spots: ["stop", "side", "other"], s: 0.8, of: n("the stop, the veins that carry the blood round it, and no fresh clot below it", "闭塞端及其周围侧支静脉；闭塞下方无新鲜血栓") },
    ],
    "jugular-angio": [
      { do: "inject", in: "neck", spots: ["in1", "in2"], ml: 6, of: n("the skin of the right side of the neck", "右侧颈部皮肤") },
      { do: "hold", at: "see", tool: "ultrasound", s: 1.4, of: n("the neck: the vein lies in front of and outside the artery", "颈部：静脉位于动脉前外侧") },
      { do: "drill", tool: "cannula", at: "enter", to: [3.4, -5, -13.4], r: 0.9, vol: "skin", of: n("the internal jugular vein", "颈内静脉") }, { do: "place", prop: "s6" },
      { do: "thread", in: "screen", prop: "pigup", tool: "catheter", route: "svc", to: 1, first: (t) => shownAt(t, ["pig"]), say: n("Bring the second pigtail down through the upper cava and the atrium to the block", "第二根猪尾导管经上腔静脉、右心房下行至闭塞处") },
      contrast("low,up", 30, n("both ends at once: the gap between the two columns is the block, about 2 cm", "上下同时造影：两段造影剂柱之间即闭塞段，长约2 cm")),
      reads("block", n("the gap between the two columns", "两段造影剂柱之间的距离"), n("Length", "闭塞长度"), 0, 2, "cm"),
    ],
    "balloon-dilation": [
      { do: "thread", prop: "intro", tool: "catheter", route: "ivc", to: 1, first: (t) => gone(t, "pig"), say: n("Bring the RUPS-100 introducer up to the face of the block", "将RUPS-100导引器送至闭塞端") },
      { do: "thread", prop: "across", route: "ivc", to: 1, say: n("Steer the wire through the block towards the pigtail above and on into the atrium. Turn it when it catches", "对准上方猪尾导管，操控导丝穿过闭塞段进入右心房。遇阻即旋转"), then: (t) => gone(t, "pigup") },
      blow(6, 100), blow(10, 40), blow(12, 40), blow(14, 40), blow(20, 40),
      contrast("through,up", 25, n("the cava again: it runs straight through to the atrium", "再次造影：下腔静脉直通右心房")),
      { do: "look", spots: ["stop", "block", "top"], s: 0.6, of: n("the opened stretch, end to end", "已开通节段全程") },
    ],
    sheath: [
      { do: "cut", in: "main", slit: "nick", first: (t) => { gone(t, "s8"); t.field.show("wireout"); }, say: n("Nick the skin beside the stiff wire", "沿加硬导丝切开皮肤小口") },
      ...[10, 14, 18].map((F) => ({ do: "place" as const, prop: `d${F}`, first: (t: Parameters<typeof watch>[0]) => gone(t, "wireout"), then: (t: Parameters<typeof watch>[0]) => gone(t, `d${F}`), say: n(`Stretch the track with the ${F}F dilator`, `用${F}F扩张器扩张通道`) })),
      { do: "place", prop: "s23" },
      { do: "thread", in: "rao", prop: "sheath", tool: "catheter", route: "ivc", to: 1, first: (t) => shownAt(t, ["wire"]), then: (t) => gone(t, "wire"), say: n("Up over the stiff wire, past the opened stretch, to the middle of the atrium. Take out the dilator and the wire", "沿加硬导丝上行，通过已开通节段至右心房中部，撤出扩张器与导丝") },
      { do: "inject", in: "main", spots: ["enter"], ml: 10, swell: 0.02, tint: 0.01, of: n("heparin saline through the side arm of the sheath, now that its dilator is out", "扩张器撤出后，经鞘管侧臂注入肝素盐水冲洗外鞘") },
    ],
    position: [
      { do: "thread", in: "rao", prop: "system", tool: "handle", route: "ivc", to: 1, say: n("Bend the delivery catheter across the valve and bring it down to the low septum", "打弯输送系统跨过三尖瓣，送至右室低位间隔") },
      contrast("tip", 6, n("the tip, right oblique: dye spreads along the septum", "头端，右前斜位：造影剂沿间隔铺开")), { do: "look", spots: ["tip", "neck"], s: 0.6, of: n("the tip and the curve behind it", "头端及其后方弧度") },
      contrast("tip", 6, n("the tip, left oblique: square to the septum", "头端，左前斜位：与间隔垂直"), { in: "lao", first: (t) => shownAt(t, ["sheath", "system"]) }), { do: "look", spots: ["tip"], s: 0.8, of: n("the tip on the septum, away from the thin free wall", "头端贴靠间隔，远离薄弱的游离壁") },
    ],
    "release-test": [
      ...release(n("Square and still. Hold to let the hooks out into the low septum", "垂直且稳定。按住释放，固定翼钩入低位间隔"), "rao"),
      reads("tip", n("the pacemaker: threshold", "起搏器：起搏阈值"), LABEL.v, 2, 0.5, "V", 1, { then: (t) => { t.body.rhythm = "paced"; t.body.pacedRate = 60; } }), reads("tip", n("the pacemaker: sensing", "起搏器：感知"), LABEL.r, 0, 7.8, "mV"), reads("tip", n("the pacemaker: impedance", "起搏器：阻抗"), LABEL.z, 0, 650, "Ω", 0),
    ],
    "tug-test": [
      reads("tip", n("the tether: tug gently and watch the hooks", "系绳：轻柔牵拉并观察固定翼"), n("Hooks holding", "固定牢靠的固定翼"), 0, 3, "/ 4", 0, { s: 2.4 }), reads("tip", n("the pacemaker again: threshold unchanged", "起搏器复测：阈值无变化"), LABEL.v, 2, 0.5, "V"),
      { do: "divide", in: "main", tube: "tether", at: 0.6, first: (t) => t.field.show("tether"), then: (t) => gone(t, "tether"), say: n("Hooks and figures are good. Cut one side of the tether and draw it out", "固定与参数均满意。剪断系绳一侧并抽出") },
    ],
    closure: [
      ...closeVein({ in: "main", last: 23, s: 5, back: "rao" }).map((g) => (g.do === "stitch" ? { ...g, say: n("Lay a figure-of-eight stitch under the skin round the sheath, ready to be tied", "围绕鞘管预置皮下“8”字缝合，备打结") } : g)),
      { do: "thread", in: "neck", prop: "out6", tool: "hand", route: "svc", to: 1, first: (t) => gone(t, "s6"), then: (t) => gone(t, "out6"), say: n("Draw the sheath out of the neck", "拔出颈部鞘管") }, { do: "hold", at: "enter", tool: "swab", s: 3, of: n("the neck: press until it is dry", "颈部穿刺点：压迫至不出血") },
    ],
  },
  hazards: { "force-sheath": { notes: ["forced"] } },
  synthetic: ["local anaesthetic at the groin and neck and its volume", "8F first sheath, 23F delivery sheath", "ultrasound at the neck", "contrast volumes", "balloon pressures of 6 to 8 atm", "course of the collateral veins", "slow sinus rhythm throughout before the pacemaker works, pacing at 60", "no fresh clot below the block: the record does not say", "figure-of-eight stitch at the groin, pressure at the neck and their times"],
});
