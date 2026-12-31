/** 53 · A right heart failing behind stiff lung arteries, awake on the table: pressures first, then a small, measured hole between the atria kept open by a 4 mm shunt. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { ellipsoid } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, Curve, mad, smooth, type V3 } from "../core/vec.ts";
import { echo, FOUR, gone, kind, lobe, melt, oval, passed, pulled, raRoom, reads, seg2, share, shownAt, track, type Room2 } from "../fields/cath.ts";
import { art, begin, bendy, dye, enterVein, leaveVein, lungArteries, pool, RIGHT_PA, SEPT, thorax, THROUGH, TO_FOSSA, TO_LA, TO_SVC, TO_TRUNK, veinSite } from "../fields/angio.ts";
import { n, op } from "./book.ts";

const size = 168, U = size / 100, BIG = 1.5;
kind("mpa6", { a: 0, b: Infinity, r: 1, x: 0.46 }, { a: 0.3, b: 1.8, r: 1.1, x: 0.95 });
kind("tsheath", { a: 0, b: Infinity, r: 1.45, x: 0.34 }, { a: 0.4, b: 2, r: 1.6, x: 1.2 });
kind("sheath10", { a: 0, b: Infinity, r: 2.15, x: 0.32 }, { a: 0.4, b: 2.2, r: 2.3, x: 1.2 });
const LA_WIRE: V3[] = [...TO_FOSSA.slice(0, -1), SEPT, [2, 4, -23], [15, 9, -29], [27, 4, -31], [28, -7, -28], [16, -11, -25], [6, -4, -25], [10, 7, -27]];
const HERE = share(LA_WIRE, SEPT), LONG = new Curve(LA_WIRE, 12).length;
/* the wedge of the right lung artery, and up into the trunk by way of a swollen right heart */
const WEDGE: V3[] = [...TO_TRUNK, ...RIGHT_PA.slice(1, 6)];
const disc = (id: string, name: [string, string], held: boolean): PropSpec => ({ id, name: n(...name), model: "angio:shunt", at: SEPT, dir: THROUGH, up: [0, 1, 0], args: { unit: U, disc: 8, hole: 2, held, slide: THROUGH } });
const view = (lao: number, target: V3, big: number) => (): FieldSpec => {
  const b = thorax({ size: big, target, lao, big: 0.94, ra: 1.42, beats: 3.4 }), V = big / 100, L = lao < 10 ? lungArteries(V, { right: { pa: (u) => 14 - 6 * u }, left: (u) => 13 - 4 * u, seed: 6, poor: (p) => p[1] > 84 }) : { volumes: [], tubes: [] };
  return {
    ...b, volumes: [...b.volumes, ...L.volumes, { id: "trunk", solid: ellipsoid([33, 45, -2], [21, 19, 17]), lo: [8, 22, -23], hi: [58, 68, 19], h: 2.6, moves: 0, still: true, xray: true, beats: 1.6, layers: [{ kind: "heart" }], mu: 0.0068 * V }, pool("ra", ["the huge right atrium", "巨大右心房"], raRoom(BIG), [-86, -72, -44], [12, 56, 44], V, { run: "ra", x: 0.2, h: 2.2, amp: 1.4, beats: 2, tau: 2.4 }), pool("la", ["the left atrium", "左心房"], ellipsoid([12, 6, -28], [18, 15, 13]), [-8, -11, -43], [32, 23, -13], V, { run: "jet", delay: 0.6, x: 0.22, h: 1.8, amp: 1 })],
    tubes: [...L.tubes, art("jet", ["the jet through the shunt", "经分流器血流束"], [mad(SEPT, THROUGH, -4), SEPT, mad(SEPT, THROUGH, 6), add(mad(SEPT, THROUGH, 18), [0, 2, 0])], (u) => (1.9 + 1.4 * u) * (1 - 0.8 * smooth(0.62, 1, u)), { run: "jet", delay: 0.3, x: 1.9 })],
    props: [
      ...b.props, passed("mpa", ["the 6F MPA2 catheter", "6F MPA2导管"], "mpa6", WEDGE, V), passed("mpaout", ["the MPA2 catheter", "MPA2导管"], "mpa6", TO_TRUNK, V), passed("up", ["the 8.5F sheath up in the great vein", "上腔静脉内8.5F穿刺鞘"], "tsheath", TO_SVC, V), pulled("down", ["the sheath, drawn down", "回撤中的穿刺鞘"], "tsheath", TO_SVC, V, { to: share(TO_SVC, [-30, -14, -8]) }), passed("fossa", ["the sheath on the septum", "抵于房间隔的穿刺鞘"], "tsheath", TO_FOSSA, V, { from: 0.86 }), passed("across", ["the sheath in the left atrium", "左心房内穿刺鞘"], "tsheath", TO_LA, V, { from: 0.9 }),
      passed("rail", ["the 260 cm stiff wire", "260 cm加硬导丝"], "stiff", LA_WIRE, V), passed("ds", ["the 10F delivery sheath", "10F输送鞘"], "sheath10", TO_LA, V, { from: 0.3 }), pulled("dsback", ["the 10F sheath, back in the right atrium", "撤回右心房的10F鞘"], "sheath10", TO_LA, V, { to: share(TO_LA, mad(SEPT, THROUGH, -9)) }), pulled("dsout", ["the delivery sheath", "输送鞘"], "sheath10", TO_LA, V, { from: share(TO_LA, mad(SEPT, THROUGH, -24)), to: 0.03 }), pulled("railout", ["the stiff wire", "加硬导丝"], "stiff", LA_WIRE, V),
      bendy("bal", ["the 6 mm by 4 cm balloon", "6 mm×4 cm高压球囊"], 6, LA_WIRE, HERE - 20 / LONG, HERE + 20 / LONG, V, { waist: 0.5, wide: 0.07, shaft: 0.9, x: 0.85 }), disc("shunt", ["the D-Shant, 4 mm", "D-Shant分流器（4 mm）"], true), disc("set", ["the D-Shant, released", "已释放的D-Shant分流器"], false),
    ],
    spots: { ra: [-40, -8, 0], pa: [23, 46, -4], wedge: RIGHT_PA[4], septum: SEPT, la: [14, 6, -28], shunt: SEPT },
  };
};
/* echo from the apex: a right side swollen until the left is a slit */
const rooms: Room2[] = [
  { id: "rv", name: ["the right ventricle", "右心室"], f: melt(12, lobe([-24, 6], [-6, 44], 21, 10), oval(-28, 4, 22, 14)), beats: 2.6 }, { id: "lv", name: ["the left ventricle", "左心室"], f: melt(6, lobe([34, 10], [27, 42], 9.5, 6), oval(34, 6, 11, 9)), beats: 5 },
  { id: "ra", name: ["the right atrium", "右心房"], f: melt(8, oval(-24, -42, 38, 34), oval(-26, -20, 26, 12)), beats: 1.4 }, { id: "la", name: ["the left atrium", "左心房"], f: melt(6, oval(37, -36, 15, 20), oval(36, -20, 11, 10)), beats: 2 },
];
const scan = (): FieldSpec => {
  const needle = track("needle", ["the sheath and needle", "穿刺鞘与穿刺针"], [[-66, -70], [-46, -66], [-22, -54], [2, -42], [18, -36], [30, -34]], 1.2, { parts: 11, x: 2.9 }), bright = track("jet", ["the opened hole", "扩张后的通道"], [[8, -38], [19, -36], [29, -34]], 1.7, { hollow: true, parts: 5, x: 2.6 });
  const plate = track("plates", ["the two discs", "分流器双盘"], [[14, -52], [13.4, -36], [14, -20]], 1.1, { parts: 6, x: 3 }), plate2 = track("plates2", ["the two discs", "分流器双盘"], [[22.5, -51], [23.4, -36], [22.5, -21]], 1.1, { parts: 6, x: 3 }), up = (v: ReturnType<typeof track>): typeof v => v;
  return echo({ rooms, lines: [...FOUR.lines.slice(0, 2).map((f) => (x: number, y: number) => f(x + 2, y)), melt(2, seg2([24, -8], [30, 1], 0.8), seg2([30, 1], [33, 4], 0.7)), melt(2, seg2([45, -8], [40, 1], 0.8), seg2([40, 1], [36, 4], 0.7)), melt(4, seg2([18, -34], [18.4, -44], 0.7), seg2([18, -34], [18.6, -26], 0.7))], wall: melt(16, lobe([2, 6], [8, 46], 50, 21), oval(-6, -40, 62, 42)), volumes: [needle, bright, up(plate), plate2].flatMap((x) => x.volumes), props: [needle, bright, plate, plate2].map((x) => x.prop), spots: { fossa: [18, -36, 0], beyond: [30, -34, 0], left: [37, -34, 0], mitral: [35, -4, 0], vein: [46, -52, 0], hole: [18, -36, 0] } });
};
const sat = (t: Theatre, drop: number, id = "shuntflow"): void => t.body.add({ id, spo2: -drop, on: 5, last: Infinity, off: 8 });
const ask = (en: string, zh: string, s = 2): Goal => ({ do: "hold", at: "septum", tool: "probe", s, reads: { label: n("Saturation", "血氧饱和度"), from: 90, to: 85, unit: "%", digits: 0 }, of: n(en, zh) });
const mm = (at: string, en: string, zh: string, label: [string, string], to: number, from = 0, unit = "mmHg", digits = 0): Goal => reads(at, n(en, zh), n(...label), from, to, unit, digits, { s: 1.5 });
op({
  num: 53, field: veinSite(8), also: { view: view(4, [-6, 14, 0], size), side: view(32, [-12, 4, -10], 128), scan }, start: (t) => begin(t),
  steps: {
    "local-anaesthesia": [{ do: "inject", spots: ["in1", "in2", "in3"], ml: 12, of: n("the skin and the tissue round the right femoral vein. Then touch and ask: is it numb", "右股静脉穿刺点皮肤及周围组织，注射后测试麻醉效果") }],
    rhc: [
      ...enterVein({ F: 8 }), { do: "thread", in: "view", prop: "mpa", tool: "catheter", route: "vein", to: 1, say: n("Pass the 6F MPA2 through the huge right atrium and the straining ventricle, out to the lung artery", "6F MPA2导管经巨大右心房、右心室送入肺动脉") }, mm("ra", "the right atrium: mean pressure", "右心房平均压", ["Right atrium", "右房压"], 20), mm("pa", "the trunk of the lung artery: mean pressure, 122 over 74", "肺动脉压122/74 mmHg，平均压", ["Lung artery mean", "肺动脉平均压"], 84), mm("pa", "the output of the heart", "心输出量", ["Cardiac output", "心输出量"], 4.2, 0, "L/min", 1), mm("wedge", "the resistance of the lung vessels", "肺血管阻力", ["PVR", "肺血管阻力"], 1840, 0, "dyn·s·cm⁻⁵"),
    ],
    transseptal: [
      { do: "thread", prop: "up", tool: "catheter", route: "vein", to: 1, first: (t) => gone(t, "mpa"), say: n("Take the 8.5F sheath and needle up into the superior vena cava", "8.5F房间隔穿刺鞘及穿刺针送至上腔静脉") }, { do: "thread", prop: "down", tool: "catheter", route: "vein", to: 1, first: (t) => gone(t, "up"), say: n("Turn it left and back, and draw it down slowly until it drops", "指向左后方缓慢回撤，直至出现落空感") }, { do: "thread", prop: "fossa", tool: "catheter", route: "vein", to: 1, first: (t) => gone(t, "down"), say: n("Rest the tip on the septum. Do not push yet", "鞘尖抵住房间隔，暂不穿刺") },
      { do: "look", in: "scan", spots: ["fossa", "left"], s: 1.1, first: (t) => { const p = t.field.props.get("needle")!; p.shown = 1; p.phase = p.goalPhase = 0.8; }, of: n("the probe on the chest: the tip is on the fossa ovalis, the thin part of the septum, and there is room beyond it in the small left atrium", "经胸超声：鞘尖位于卵圆窝，其后左心房空间足够") },
      { do: "drill", tool: "cannula", at: "fossa", to: "beyond", r: 1, beyond: "la", first: (t) => { t.field.props.get("needle")!.goalPhase = 0.8; }, then: (t) => { t.field.props.get("needle")!.goalPhase = 1; }, of: n("the fossa ovalis, a short firm push, and stop", "卵圆窝：短促用力穿刺，穿过即停") },
      { do: "thread", in: "view", prop: "across", tool: "catheter", route: "vein", to: 1, first: (t) => gone(t, "fossa"), say: n("Slide the sheath over the needle into the left atrium", "鞘管沿穿刺针滑入左心房") },
    ],
    "sheath-test": [
      { do: "inject", in: "main", spots: ["enter"], ml: 5, swell: 0.02, tint: 0.01, of: n("heparin through the sheath, now that the septum is crossed. No air in the line", "穿刺成功后经鞘管注入肝素，管路排净气泡") }, mm("enter", "a blood sample for the clotting time, before the stiff wire and the big sheath", "送入加硬导丝与大鞘前，取血测ACT", ["ACT", "ACT"], 270, 128, "s"),
      { do: "thread", in: "view", prop: "rail", route: "vein", to: 1, then: (t) => gone(t, "across"), say: n("Coil the shaped 260 cm stiff wire in the left atrium", "预塑形260 cm加硬导丝盘曲于左心房") }, { do: "thread", in: "side", prop: "ds", tool: "catheter", route: "vein", to: 1, first: (t) => shownAt(t, ["rail"]), say: n("Pass the 10F sheath across: 4.3 mm wide, it stretches the hole to size", "10F输送鞘（外径4.3 mm）跨越房间隔，预扩通道") }, { do: "thread", prop: "dsback", tool: "catheter", route: "vein", to: 1, first: (t) => gone(t, "ds"), then: (t) => sat(t, 5), say: n("Draw it back into the right atrium and watch her", "回撤至右心房，观察患者") },
      ask("the saturation as blood crosses from right to left. Ask her: any tightness, any dizziness? None", "右向左分流后血氧变化，并询问有无胸闷、头晕：均无", 3),
    ],
    bas: [
      { do: "inflate", prop: "bal", label: n("Pressure", "压力"), unit: "atm", ok: [10, 12], max: 18, s: 2, first: (t) => { t.field.show("bal"); }, say: n("Inflate the 6 mm by 4 cm balloon across the septum until the waist opens", "6 mm×4 cm高压球囊跨房间隔充盈，至腰征消失") }, { do: "hold", at: "septum", tool: "inflator", s: 5, reads: { label: n("Held", "维持"), from: 0, to: 30, unit: "s", digits: 0 }, of: n("the pressure for thirty seconds, once only", "维持30秒，仅扩张一次"), then: (t) => { gone(t, "bal"); sat(t, 7); } },
      { do: "look", in: "scan", spots: ["hole"], s: 1, first: (t) => { gone(t, "needle"); shownAt(t, ["jet"]); }, of: n("echo: a stream about 4 mm wide through the septum", "超声：房间隔约4 mm宽分流束") }, { do: "hold", in: "side", at: "septum", tool: "probe", s: 3, reads: { label: n("Saturation", "血氧饱和度"), from: 85, to: 83, unit: "%", digits: 0 }, of: n("the saturation on room air: 83 at its lowest, then steady. Ask her again", "不吸氧血氧：最低83%后稳定，再次询问症状"), then: (t) => sat(t, 5) },
    ],
    implant: [
      { do: "thread", prop: "ds", tool: "catheter", route: "vein", to: 1, first: (t) => { gone(t, "dsback"); const p = t.field.props.get("ds")!; p.phase = p.goalPhase = 0; }, say: n("Take the delivery sheath across once more, and the wire out", "输送鞘再次跨越房间隔，撤出导丝"), then: (t) => gone(t, "rail") },
      { do: "deploy", prop: "shunt", tool: "handle", s: 4, first: (t) => { gone(t, "ds"); shownAt(t, ["dsback"]); }, say: n("The D-Shant (WKASD 16-4 mm): open the left disc in the left atrium, draw it back on to the septum, then open the right disc on this side", "D-Shant分流器（WKASD 16-4 mm）：先在左心房张开左盘，回拉贴靠房间隔，再释放右盘") }, { do: "hold", at: "shunt", tool: "handle", s: 2, of: n("the push and pull test: it bends the septum and does not move", "推拉试验：随房间隔移动、位置稳固") },
      { do: "look", in: "scan", spots: ["hole", "mitral", "vein"], s: 0.8, first: (t) => { gone(t, "jet"); shownAt(t, ["plates", "plates2"]); }, of: n("echo: both discs flat, a 4 mm channel, clear of the mitral valve, the lung veins and the coronary sinus", "超声：双盘成形良好，通道4 mm，未影响二尖瓣、肺静脉及冠状静脉窦") }, dye("ra,jet", 15, n("the right atrium, and the thin stream through the shunt into the left", "右心房及经分流器进入左心房的4 mm血流束"), { in: "side" }),
      mm("shunt", "the pressures on both sides at once: what is left between them", "左右心房同步测压：跨房间压差", ["Gradient", "跨房压差"], 4, 8), { do: "press", label: n("Gradient 4, saturation above 85, she feels well: let the shunt go", "压差4 mmHg、血氧>85%、无不适：释放分流器"), cue: "click", then: (t) => { gone(t, "shunt", "dsback"); shownAt(t, ["set"]); const p = t.field.props.get("dsout")!; t.field.show("dsout"); p.phase = p.goalPhase = 0; sat(t, 4); t.body.add({ id: "fill", co: 1.05, hr: 1.03, on: 10, last: Infinity, off: 10 }); } },
    ],
    "post-measure": [
      mm("ra", "the right atrium again: mean", "右心房平均压（术后）", ["Right atrium", "右房压"], 20), mm("la", "the left atrium: mean, up from the filling it now gets", "左心房平均压", ["Left atrium", "左房压"], 16), mm("ra", "the output of the heart", "心输出量（术后）", ["Cardiac output", "心输出量"], 4.9, 4.2, "L/min", 1), mm("ra", "the resistance of the lung vessels", "肺血管阻力（术后）", ["PVR", "肺血管阻力"], 1513, 1840, "dyn·s·cm⁻⁵"),
      { do: "look", in: "scan", spots: ["hole", "left"], s: 0.9, of: n("echo: blood crossing from right to left through a channel about 4 mm wide", "超声：心房水平右向左分流，通道约4 mm") },
    ],
    closure: [
      { do: "thread", in: "side", prop: "dsout", tool: "handle", route: "vein", to: 1, then: (t) => gone(t, "dsout"), say: n("Draw the delivery system out, clear of the shunt", "撤出输送系统，避免触碰分流器") }, ...leaveVein({ in: "main", press: n("the right groin: press until it is dry. Her veins are full, so take longer", "右侧腹股沟：静脉压高，适当延长压迫"), pad: n("An elastic pressure bandage over gauze", "纱布加弹力绷带加压包扎") }),
    ],
  },
  hazards: { "deep-sedation": { notes: ["setting"] }, "blind-puncture": { hurts: ["la"], notes: ["plunge"] } },
  synthetic: ["amount of local anaesthetic", "8F size of the first vein sheath, and needle and wire technique", "the thirty seconds of the balloon are played in five", "balloon pressure of 10 to 12 atmospheres", "a view 32° to the left to see the septum edge on", "contrast volumes", "heparin and the ACT readings once the septum is crossed", "gradient of 8 mmHg before the shunt, worked out from the two recorded mean pressures, falling to the recorded 4", "echo pictures drawn for the checks"],
});

