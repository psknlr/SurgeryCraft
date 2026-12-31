/** 34 · Aortic valve through the groin: the first valve slips up and is let go in the descending aorta, a second is set, the heart stops, ECMO through the armpit, a last balloon. */
import type { FieldSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import type { V3 } from "../core/vec.ts";
import { AT, balloon, beats, contrast, FLOW, gone, groin, hub, LABEL, onRail, reads, shownAt, sternum, still, tavr, up1, valve, watch, wrist} from "../fields/cath.ts";
import { bed, over } from "../fields/pocket.ts";
import { n, op } from "./book.ts";

const U = 1.56, HIGH = up1(27), REST: V3 = [31.5, 44, -50];
/* the slip: it rides up out of the ring as it opens */
let slipT = -1, clock: Theatre | null = null;
const slip = ((): V3 => { const a: V3 = [0, 0, 0]; for (const k of [0, 1, 2] as const) Object.defineProperty(a, k, { get: () => { const q = slipT < 0 || !clock ? 0 : Math.min(1, (clock.t - slipT) / 1.3), e = q * q * (3 - 2 * q); return AT.valve[k] + (HIGH[k] - AT.valve[k]) * e; }, enumerable: true }); return a; })();
const root = (): FieldSpec => tavr({
  pigtail: "radial", toe: true, big: 1.16, calcium: { heavy: 1.15, seed: 23 },
  props: [
    onRail("bshaft", ["the balloon catheter", "球囊导管"], "balloon-shaft", -24, U), balloon("b20", ["the 20 mm Z-MED II balloon", "20 mm Z-MED II球囊"], 20, 40, up1(2), AT.out, U, { waist: 0.3, x: 0.85 }), balloon("b25", ["the 25 mm Z-MED II balloon", "25 mm Z-MED II球囊"], 25, 40, up1(3), AT.out, U, { waist: 0.2, x: 0.85 }),
    onRail("del", ["the delivery system with the 29 mm valve", "装载29 mm瓣膜的输送系统"], "tall", -29, U, 0.2), onRail("shaft", ["the delivery catheter", "输送导管"], "shaft", 66, U),
    valve("v1", ["the first 29 mm Venus A valve", "第一枚29 mm Venus A瓣膜"], "tall", AT.valve, AT.out, U, { to: 0.74 }), { ...valve("v1up", ["the slipped valve", "移位的瓣膜"], "tall", slip, AT.out, U, { from: 0.74, to: 0.74, cap: 2 }) },
    { ...valve("haul", ["the slipped valve", "移位的瓣膜"], "tall", [0, 0, 0], [0, 0, 1], U), model: "cath:valve-ride", up: [0, 1, 0], args: { unit: U, kind: "tall", from: 0.74, to: 0.74, cap: 2, along: FLOW.slice(1, 11).map((p, i): V3 => (i === 0 ? HIGH : p)).concat([[31.5, 62, -49], REST]) } },
    valve("v1down", ["the first valve", "第一枚瓣膜"], "tall", REST, [-0.03, -0.99, -0.05], U, { from: 0.74 }), valve("v2", ["the second 29 mm Venus A valve", "第二枚29 mm Venus A瓣膜"], "tall", up1(1), AT.out, U, { tight: 0.4 }), valve("v2wide", ["the second valve, fully open", "充分展开的第二枚瓣膜"], "tall", up1(1), AT.out, U, { tight: 0.05 }),
  ],
});
/** Below the right collar bone, over the axillary artery. */
function armpit(): FieldSpec {
  const b = bed({ fat: 10, len: 58, max: 36, cut: 12, dome: [10, 7], w: 134, h: 108, thread: "vicryl" });
  const art: V3[] = [[-56, 6, -25], [-28, 1, -22.5], [0, -2, -22], [28, 1, -22.5], [56, 8, -25]], out: V3[] = [[1, -3, -23], [-9, 1, -19], [-20, 9, -8], [-30, 20, 5], [-42, 34, 10], [-60, 52, 12]];
  return {
    ...over(112, 0.3), volumes: [{ ...b.volume, name: n("the chest wall below the right collar bone", "右锁骨下胸壁") }], slits: [b.slit],
    tubes: [{ id: "axillary", name: n("the right axillary artery", "右腋动脉"), kind: "artery", pts: art, r: 3.7, flow: "artery" }, { id: "axvein", name: n("the axillary vein", "腋静脉"), kind: "vein", pts: art.map(([x, y, z]): V3 => [x, y - 11, z - 1]), r: 4.6, flow: "vein" }],
    regions: { muscle: { in: "skin", region: (x, y, z) => Math.max(Math.hypot(x / 27, (y + 4) / 13) * 13 - 13, -z - 25), lo: [-27, -17, -25], hi: [27, 9, -10], name: n("the split in the chest muscle, down to the axillary artery", "分开胸大肌，显露腋动脉") } },
    props: [{ id: "cannula", name: n("the 19F arterial cannula", "19F动脉插管"), model: "cath:cannula", at: [1, -3, -22], dir: [-0.55, 0.42, 0.72], up: [0, 1, 0], args: { way: out.map(([x, y, z]): V3 => [x - 1, y + 3, z + 22]) } }],
    spots: { artery: [1, -2, -19], bleed: [0, -6, -18] }, lo: [-64, -50, -48], hi: [64, 50, 16], drape: { shape: "slot", w: 106, h: 78, z: 0 }, breathes: [0, 0, 0.6],
  };
}
const right = (): FieldSpec => { const g = groin({ vessel: "artery" }); return { ...g, props: [hub("s8", 8, g), hub("s18", 18, g), hub("out", 18, g, { out: true })] }; };
/** Both left femoral vessels, a sheath in each. */
const left = (): FieldSpec => {
  const g = groin({ side: "left", vessel: "artery" }), v = groin({ side: "left", vessel: "vein" });
  return { ...g, slits: [g.slits![0], { ...v.slits![0], id: "nick2" }], spots: { ...g.spots, enterV: v.enter }, props: [hub("sa", 8, g), { ...hub("sv", 7, v) }, hub("outa", 8, g, { out: true }), hub("outv", 7, v, { out: true })] };
};
const neck = (): FieldSpec => { const g = groin({ neck: true, vessel: "vein" }); return { ...g, props: [hub("s6", 6, g), hub("out", 6, g, { out: true })] }; };
const press = (view: string, of: string, zh: string, s = 3): Goal => ({ do: "hold", in: view, at: "enter", tool: "swab", s, of: n(`${of}: press until it is dry`, `${zh}：压迫至不出血`) });
const pull = (view: string, out: string, was: string, en: string, zh: string): Goal => ({ do: "thread", in: view, prop: out, tool: "hand", route: "out", to: 1, first: (t) => gone(t, was), then: (t) => gone(t, out), say: n(en, zh) });
op({
  num: 34, field: right, also: { left, wrist: () => wrist({ props: (g) => [hub("s6", 6, g as never), hub("out", 6, g as never, { out: true })] }), neck, root, chest: sternum, armpit },
  start: (t) => { watch(t); clock = t; slipT = -1; },
  steps: {
    access: [
      { do: "hold", at: "pulse", tool: "ultrasound", s: 1.6, of: n("the right groin: the artery beats and will not flatten", "右侧腹股沟：股动脉搏动、不可压瘪") }, { do: "drill", tool: "cannula", at: "enter", to: [-4, 6, -17.5], r: 1, vol: "skin", of: n("the front wall of the right femoral artery", "右股动脉前壁") }, { do: "place", prop: "s8" },
      { do: "drill", in: "wrist", tool: "cannula", at: "enter", to: "into", r: 0.7, vol: "skin", of: n("the right radial artery", "右桡动脉") }, { do: "place", prop: "s6" }, { do: "thread", in: "root", prop: "pigtail", tool: "catheter", route: "radial", to: 1, say: n("Bring the pigtail round from the wrist and seat it on the floor of the root", "经桡动脉送入猪尾导管，置于主动脉窦底") },
    ],
    "ecmo-sheaths": [
      { do: "drill", in: "left", tool: "cannula", at: "enter", to: [4, 6, -17.5], r: 1, vol: "skin", of: n("the left femoral artery", "左股动脉") }, { do: "place", prop: "sa" }, { do: "drill", tool: "cannula", at: "enterV", to: [-8, 4, -18.5], r: 1, vol: "skin", of: n("the left femoral vein", "左股静脉") }, { do: "place", prop: "sv" },
    ],
    pacing: [
      { do: "drill", in: "neck", tool: "cannula", at: "enter", to: [3.4, -5, -13.4], r: 0.9, vol: "skin", of: n("the right internal jugular vein", "右颈内静脉") }, { do: "place", prop: "s6" }, { do: "thread", in: "root", prop: "pace", tool: "catheter", route: "svc", to: 1, say: n("Float the balloon-tipped wire through the valve to the tip of the right ventricle", "漂浮送入带球囊的起搏导线，经三尖瓣至右心室心尖") },
      reads("apexRV", n("the pacing wire: every spike followed by a beat", "起搏导线：每个脉冲均夺获"), LABEL.v, 3, 0.7, "V", 1, { first: (t) => { t.body.rhythm = "paced"; t.body.pacedRate = 100; }, then: (t) => { t.body.rhythm = "sinus"; } }),
    ],
    cross: [
      { do: "inject", in: "neck", spots: ["enter"], ml: 5, swell: 0.02, tint: 0.01, of: n("heparin through the neck sheath, before anything enters the left heart", "器械进入左心前，经颈静脉鞘注入肝素") }, reads("enter", n("a blood sample for the clotting time: 250 to 300 seconds before the valve is crossed", "取血测ACT：达到250～300 s后再跨瓣"), n("ACT", "ACT"), 128, 272, "s", 0),
      { do: "thread", in: "root", prop: "guide", tool: "catheter", route: "aorta", to: 1, say: n("Bring the AL1.0 catheter over the arch to just above the leaflets", "将AL1.0导管经主动脉弓送至瓣上") }, { do: "thread", prop: "cross", route: "valve", to: 1, say: n("Probe with the straight wire for the gap between the stiff leaflets, and slip through as they open", "用直头导丝在钙化瓣叶间探寻瓣口，待瓣叶开放时通过") },
      { do: "thread", prop: "pigLV", tool: "catheter", route: "valve", to: 1, first: (t) => gone(t, "guide", "cross"), say: n("Change to a pigtail in the ventricle", "更换为左室内猪尾导管") }, reads("lv", n("the two pressures at once: ventricle against aorta", "同步测压：左心室与主动脉"), LABEL.mm, 0, 43, "mmHg", 0, { s: 2.2 }),
      { do: "thread", prop: "rail", route: "aorta", to: 1, first: (t) => gone(t, "pigLV"), say: n("Lay the Lunderquist wire: its soft curl in the ventricle, its stiff part through the valve", "置入Lunderquist加硬导丝：软头盘曲于左心室，硬段跨过瓣口") },
    ],
    bav: [
      { do: "place", in: "main", prop: "s18", first: (t) => gone(t, "s8"), say: n("Change to the 18F sheath in the right femoral artery, wide enough for balloon and valve", "右股动脉更换为18F鞘管，供球囊与瓣膜通过") },
      { do: "thread", in: "root", prop: "bshaft", tool: "catheter", route: "aorta", to: 1, then: (t) => t.field.show("b20"), say: n("Bring the 20 mm balloon round until its two marks lie either side of the calcium", "送入20 mm球囊，使两标记分居钙化瓣环两侧") }, { do: "dial", label: n("the pacing rate", "起搏频率"), unit: "/ min", min: 80, max: 220, step: 10, start: 100, ok: [180, 180], on: (t, v) => { t.body.rhythm = "paced"; t.body.pacedRate = v; } },
      { do: "inflate", prop: "b20", label: n("Balloon", "球囊"), unit: "mm", ok: [19, 20], max: 25, s: 2, first: (t) => still(t), then: (t) => { gone(t, "b20", "bshaft"); beats(t); }, say: n("The heart is still. Fill it quickly until the waist gives, then empty it at once", "心脏静止。快速充盈至腰征消失，随即回抽") },
    ],
    deploy: [
      { do: "thread", prop: "del", tool: "handle", route: "aorta", to: 1, say: n("Bring the first valve round the arch and across the leaflets", "将第一枚瓣膜经主动脉弓送过瓣口") },
      contrast("root", 12, n("the root: the lower end of the frame against the floor of the valve sinuses", "主动脉根部：瓣架下缘与窦底的位置关系")),
      { do: "deploy", prop: "v1", tool: "handle", s: 3.4, first: (t) => { gone(t, "del"); shownAt(t, ["shaft"]); }, then: (t) => { gone(t, "v1"); shownAt(t, ["v1up"]); slipT = t.t; t.body.add({ id: "slip", co: 0.8, on: 2, last: 25, off: 10 }); }, say: n("Let it out slowly, lower end first, and watch it", "缓慢释放，下端先展开，密切观察") },
      { do: "look", spots: [HIGH, "valve"], s: 0.9, of: n("the valve: it has moved up above the leaflets and cannot be taken back into its sheath", "瓣膜：已向上移位至瓣上，且无法回收入鞘") },
    ],
    "aortic-release": [
      { do: "thread", prop: "haul", tool: "handle", route: "aorta", to: 1, first: (t) => { gone(t, "v1up"); shownAt(t, ["haul"], 0); }, say: n("Draw the half-open valve up and round the arch, gently, clear of the neck vessels", "轻柔牵拉半释放的瓣膜，上行越过主动脉弓，避开头臂血管") },
      { do: "deploy", prop: "v1down", tool: "handle", s: 2.2, first: (t) => gone(t, "haul", "shaft"), say: n("Let it go in the straight part of the descending aorta", "在降主动脉平直段将其完全释放") },
    ],
    "second-valve": [
      { do: "thread", prop: "del", tool: "handle", route: "aorta", to: 1, first: (t) => shownAt(t, ["del"], 0), say: n("A new valve, through the first one and round again to the leaflets", "送入第二枚瓣膜，穿过第一枚并再次到达瓣口") }, contrast("root", 12, n("the root once more", "再次主动脉根部造影")),
      { do: "deploy", prop: "v2", tool: "handle", s: 3.6, first: (t) => { gone(t, "del"); shownAt(t, ["shaft"]); }, then: (t) => { gone(t, "shaft"); t.body.add({ id: "crash", co: 0.28, on: 3, last: Infinity, off: 20 }); t.cue("alarm"); }, say: n("Hold this one steady against the wire, and release it more slowly still", "以导丝稳住系统，更缓慢地释放") },
      { do: "look", spots: ["valve", "crown"], s: 0.8, of: n("the valve: well placed, but its waist is pinched, and the pressure is falling away", "瓣膜：位置良好，但腰部受压、膨胀不全，血压骤降") },
    ],
    resus: [
      { do: "strike", in: "chest", prop: "hands", tool: "palms", hits: 14, first: (t) => { t.field.show("hands"); t.field.props.get("hands")!.goalPhase = 0; t.body.add({ id: "cpr", co: 1.7, on: 2, last: Infinity, off: 6 }); }, say: n("Chest compressions, now: press, let it rise, press again, about two a second", "立即胸外按压：下压、完全回弹、再压，约每秒两次") },
      { do: "inject", in: "neck", spots: ["enter"], ml: 10, swell: 0.02, tint: 0.01, then: (t) => { t.body.end("cpr"); t.body.add({ id: "crash", co: 0.62, on: 2, last: Infinity, off: 20 }); t.body.pressor(1, 90); }, of: n("adrenaline through the neck sheath, small doses, watching the pressure", "经颈静脉鞘小剂量注入肾上腺素，观察血压") },
    ],
    "axillary-ecmo": [
      { do: "cut", in: "armpit", slit: "wound" }, { do: "open", slit: "wound" }, { do: "clear", region: "muscle", share: 0.5, say: n("Split the chest muscle along its fibres and sweep it off the axillary artery", "沿肌纤维钝性分开胸大肌，显露腋动脉") },
      { do: "clip", tube: "axillary", kind: "clamp", tool: "vessel-clamp", at: [0.36, 0.64], of: n("the axillary artery, above and below", "腋动脉近、远端") }, { do: "place", prop: "cannula", say: n("Slip the 19F arterial cannula in through a small cut in its front wall and tie it", "经前壁小切口置入19F动脉插管并固定") }, { do: "unclamp", tube: "axillary" }, { do: "unclamp", tube: "axillary" },
      { do: "dial", label: n("the ECMO flow, blood going forward to the arch from the arm", "ECMO流量（经腋动脉顺行供血）"), unit: "L/min", min: 0, max: 5, step: 0.5, start: 0, ok: [3, 4], on: (t, v) => { if (v >= 3) { t.body.end("crash"); t.body.add({ id: "ecmo", co: 1.18, svr: 1.05, on: 6, last: Infinity, off: 10 }); } } },
    ],
    "post-dilation": [
      { do: "thread", in: "root", prop: "bshaft", tool: "catheter", route: "aorta", to: 1, first: (t) => shownAt(t, ["bshaft"], 0), then: (t) => t.field.show("b25"), say: n("Bring the 25 mm balloon into the pinched waist", "将25 mm球囊送入受压的瓣架腰部") },
      { do: "inflate", prop: "b25", label: n("Balloon", "球囊"), unit: "mm", ok: [24, 25], max: 31, s: 2, first: (t) => still(t), then: (t) => { gone(t, "b25", "bshaft", "v2"); shownAt(t, ["v2wide"]); beats(t); t.body.end("crash"); }, say: n("Pace, fill until the frame is round, empty at once", "快速起搏下充盈，至瓣架圆整后立即回抽") },
      reads("valve", n("echo from the oesophagus: peak gradient", "经食管超声：峰值跨瓣压差"), LABEL.mm, 43, 5.6, "mmHg", 1), reads("valve", n("echo from the oesophagus: mean gradient", "经食管超声：平均跨瓣压差"), LABEL.mm, 30, 2.4, "mmHg", 1), reads("lv", n("the catheters: gradient", "导管测压：跨瓣压差"), LABEL.mm, 43, 3, "mmHg", 0),
      contrast("root", 15, n("the root: both coronaries fill, and only a little leaks beside the frame", "主动脉根部：双侧冠状动脉显影，仅见轻度瓣周反流")), { do: "look", spots: ["lm", "rca", "leak"], s: 0.6, of: n("the left main, the right coronary, and the edge of the frame", "左主干、右冠状动脉开口及瓣架边缘") },
    ],
    closure: [
      { do: "dial", label: n("the ECMO flow: turn it down and off", "ECMO流量：逐渐减停"), unit: "L/min", min: 0, max: 5, step: 0.5, start: 3.5, ok: [0, 0], on: (t, v) => { if (v <= 0.5) t.body.end("ecmo"); } },
      { do: "clip", in: "armpit", tube: "axillary", kind: "tie", tool: "tie", at: [0.5], first: (t) => gone(t, "cannula"), of: n("the opening in the axillary artery: the snug stitch comes down as the cannula leaves", "腋动脉插管口：撤管同时收紧荷包") }, { do: "seal" }, { do: "stitch", slit: "wound", n: 6 },
      pull("left", "outa", "sa", "Draw the left arterial sheath and close the artery", "拔出左股动脉鞘并缝合动脉"), { do: "stitch", slit: "nick", n: 2 }, pull("left", "outv", "sv", "Draw the left venous sheath and close the vein", "拔出左股静脉鞘并缝合静脉"), { do: "stitch", slit: "nick2", n: 2 },
      pull("main", "out", "s18", "Draw the 18F sheath from the right groin while the closing stitch is drawn tight", "拔出右股动脉18F鞘，同时收紧缝合线"), { do: "stitch", slit: "nick", n: 2 }, press("main", "the right groin", "右侧穿刺点"),
      pull("neck", "out", "s6", "Take out the pacing wire and its sheath", "拔出起搏导线及鞘管"), press("neck", "the neck", "颈部", 2), pull("wrist", "out", "s6", "Take the sheath out of the wrist", "拔出桡动脉鞘"), press("wrist", "the wrist", "腕部", 2),
    ],
  },
  synthetic: ["heparin and the ACT readings before the valve is crossed", "needle, wire and sheath technique and sheath sizes other than the recorded 19F", "18F sheath for the valve, put in before the balloon", "pacing threshold 0.7 V", "contrast volumes", "how far the waist of the second valve was pinched", "14 compressions standing for the resuscitation, adrenaline as the vasoactive drug", "the right side for the axillary cut-down", "how the axillary artery was reached, clamped and cannulated, and how it was repaired", "ECMO flow of 3 to 4 L/min drained from the left femoral vein", "starting values of the gradients read after the last balloon", "how each puncture was closed", "path by which the slipped valve travelled"],
});
