/** 005 · A spinal cord stimulator in one sitting, the patient awake enough to talk: two eight-contact leads up the back of the canal to T1 and T2, tested, then tunnelled to a generator in the left buttock. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { addTool } from "../core/tools.ts";
import { box, rough } from "../core/sdf.ts";
import { mad, norm, sub, type V3 } from "../core/vec.ts";
import { generator } from "../fields/cath.ts";
import { column, screen } from "../fields/spine.ts";
import { gone, nook, over1, prone, seen, thorax, whole } from "../fields/neuro.ts";
import { n, op } from "./book.ts";

addTool("hand-lead", "catheter", "Hand, drawing the leads through", "手（牵引导线）", { model: "hand" });
addTool("eye-hand", "probe", "Gloved finger", "手指", { model: "hand" });
addTool("lead-driver", "catheter", "Lead on its stylet", "电极导线（带导丝）");

const T = prone(), ENTRY: [number, number] = [0, 28], BUTT: [number, number] = [-78, -128], FAT = 12;

/* ---------------- the whole back ---------------- */
const line = (xs: [number, number][]): V3[] => over1(T, xs, 0.4, 6);
const band = (): PropSpec["args"] => { const nu = 25, g: V3[] = []; for (let j = 0; j < 7; j++) for (let i = 0; i < nu; i++) { const x = (i / (nu - 1) - 0.5) * 270, y = 116 + j * 9 - 0.0016 * x * x, q = T.on(x, y); g.push(mad(q.p, q.n, 1.1)); } return { grid: g, nu }; };
const arc = (y: number): [number, number][] => [-136, -100, -60, -20, 20, 60, 100, 136].map((x) => [x, y - 0.0016 * x * x]);
const WAY: [number, number][] = [[-6, 14], [-24, -20], [-46, -62], [-66, -104]];
function body(): FieldSpec {
  const e = T.on(...ENTRY), b = T.on(...BUTT), start = T.on(...WAY[0]), end = T.on(...WAY[3]);
  const ink = (id: string, name: [string, string], a: V3[], r = 1): PropSpec => ({ id, name: n(...name), model: "ink", at: [0, 0, 0], up: [0, 1, 0], size: r, args: { along: a }, shown: true });
  return whole(T, {
    size: 418, up: [1, 0, 0], at: [0, -8, -22], lean: 0, name: ["his back, from the shoulder blades to the buttocks", "患者背部（肩胛至臀部）"], window: rough(box([0, 0, 0], [128, 182, 200], 26), 2, 50, 3),
    props: [
      ink("ink12", ["the line across at T12 to L1", "T12～L1水平标线"], line([[-34, 28], [0, 28], [34, 28]])), ink("inkmid", ["the midline", "后正中线"], line([[0, 60], [0, 28], [0, -4]])),
      ink("inkb", ["the marked pocket on the left buttock", "左臀部囊袋标记"], Array.from({ length: 25 }, (_, i): V3 => { const t = (i / 24) * 2 * Math.PI, q = T.on(BUTT[0] + 30 * Math.cos(t), BUTT[1] - 10 + 36 * Math.sin(t)); return mad(q.p, q.n, 0.4); })),
      ink("pain1", ["the upper edge of the painful band", "疼痛区上缘"], line(arc(172)), 0.9), ink("pain2", ["the lower edge of the painful band", "疼痛区下缘"], line(arc(114)), 0.9),
      { id: "feelR", name: n("where he feels it on the right", "右侧刺激感覆盖区"), model: "tingle", at: [0, 0, 0], up: [0, 1, 0], args: band() },
      { id: "cutE", name: n("the wound over T12 to L1", "T12～L1切口"), model: "wound-mark", at: e.p, dir: e.n, up: [0, 1, 0], size: 40, args: { w: 13 } }, { id: "cutB", name: n("the wound in the left buttock", "左臀部切口"), model: "wound-mark", at: b.p, dir: b.n, up: [1, 0.1, 0], size: 56, args: { w: 17 } },
      { id: "rod", name: n("the tunnelling rod under the skin", "皮下隧道器"), model: "ridge", at: [0, 0, 0], up: [0, 1, 0], size: 4.2, args: { along: over1(T, WAY, -1.4), out: start.n, out2: end.n } },
      { id: "tails", name: n("both leads, drawn through to the buttock", "两根导线（经隧道引至臀部）"), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 1.1, args: { along: [mad(e.p, e.n, 2), mad(T.on(14, 22).p, T.on(14, 22).n, 8), mad(T.on(6, 12).p, e.n, 5), ...over1(T, WAY, -4.5), mad(end.p, end.n, 6), mad(T.on(-88, -122).p, end.n, 12), mad(T.on(-108, -112).p, T.on(-108, -112).n, 5), mad(T.on(-104, -92).p, T.on(-104, -92).n, 3)], tip: false } },
    ],
    spots: { entry: e.p, entryR: T.on(9, 14).p, entryL: T.on(-9, 14).p, pocketA: T.on(BUTT[0] + 16, BUTT[1] + 2).p, pocketB: T.on(BUTT[0] - 14, BUTT[1] - 2).p, pocketC: T.on(BUTT[0], BUTT[1] - 26).p, left: T.on(-88, 140).p, mid: T.on(-6, 142).p, right: T.on(88, 140).p, plug: mad(e.p, e.n, 6), bleed: e.p },
  });
}

/* ---------------- the way in, close to ---------------- */
const NEEDLE = (k: 1 | -1): { at: V3; dir: V3 } => { const dir = norm([k * 0.20, -0.86, 1]); return { at: [k * 7.5, -6 + k * 2, -FAT - 3], dir }; };
function entry(): FieldSpec {
  const f = -FAT - 1.6, tail = (k: 1 | -1): V3[] => [[k * 7.4, -4 + k * 2, f - 5], [k * 7.6, -7 + k * 2, f + 0.6], [k * 7.8, -15, f + 1.6], [k * 7.2, -23, f + 2.6], [k * 5, -30 + k * 1.5, f + 7], [k * 1 + 7, -40 + k * 2, 2.6], [22 + k * 1.6, -44 + k * 2.4, 1.6], [42 + k, -34 + k * 3, 0], [58, -14 + k * 4, -3]];
  return nook({
    name: ["the skin over T12 to L1", "T12～L1后方皮肤"], fat: FAT, len: 40, dir: "y", max: 27, cut: FAT + 2, at: [0, -10], size: 104, up: [1, 0, 0], tilt: 0.12, dome: [7, 3], thread: "nylon", look: [0, -6], wound: ["the midline cut, 4 cm", "后正中切口（4 cm）"],
    props: [
      ...([1, -1] as const).flatMap((k): PropSpec[] => { const s = k > 0 ? "R" : "L", en = k > 0 ? "right" : "left", zh = k > 0 ? "右" : "左", q = NEEDLE(k); return [
        { id: `needle${s}`, name: n(`the ${en} needle`, `${zh}侧穿刺针`), model: "tuohy", at: mad(q.at, q.dir, -16), dir: q.dir, up: [0, 0, 1], size: 1.05, args: { length: 74, sink: 16 } },
        { id: `lead${s}`, name: n(`the ${en} lead`, `${zh}侧电极导线`), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 0.65, args: { along: tail(k), tip: false } },
        { id: `anchor${s}`, name: n(`the ${en} lead's anchor`, `${zh}侧导线固定锚`), model: "sleeve", at: [k * 7.6, -15, f + 1.9], up: [0, 1, 0], size: 1.05, args: { length: 15 } },
      ]; }),
      { id: "pad", name: n("the dressing", "敷料"), model: "dressing", at: [0, -10, 1.4], up: [0, 1, 0], size: 40, args: { h: 62, bow: 0.002 } },
    ],
    spots: { gripR: mad(NEEDLE(1).at, NEEDLE(1).dir, 46), gripL: mad(NEEDLE(-1).at, NEEDLE(-1).dir, 46), tieR: [7.6, -15, f + 3], tieL: [-7.6, -15, f + 3], wash: [0, -10, f + 2], lor: mad(NEEDLE(-1).at, NEEDLE(-1).dir, 74) },
  });
}

/* ---------------- the screens ---------------- */
const L = column(["T11", "T12", "L1", "L2"], "T12", { scale: 0.98, bend: 2 }), yG = L.at.T12[1] - 17.6;
/** Both needles: under the skin, on the lamina of L1, and in the epidural space. */
const way = (k: 1 | -1): { skin: V3; lam: V3; space: V3; dir: V3 } => { const space: V3 = [k * 3.2, yG + 2.5 + k * 1.2, 7.4], dir = norm([k * 0.20, -0.86, 1]); return { space, dir, lam: mad(space, dir, 11), skin: mad(space, dir, 58) }; };
function low(view: "ap" | "lat"): FieldSpec {
  const s = screen(L, view, { size: 128, at: view === "ap" ? [0, -22, 0] : [0, -22, 2], h: 1.4 });
  return { ...s, lo: [-70, -120, -60], hi: [70, 60, 80], props: ([1, -1] as const).flatMap((k): PropSpec[] => { const w = way(k), s1 = k > 0 ? "R" : "L", nm = n(`the ${k > 0 ? "right" : "left"} needle`, `${k > 0 ? "右" : "左"}侧穿刺针`), seg = (id: string, a: V3, b: V3): PropSpec => ({ id: `${id}${s1}`, name: nm, model: "bone-needle", at: b, dir: w.dir, up: [0, 0, 1], size: 1.05, args: { sink: Math.hypot(...sub(a, b)), length: 88, open: false } }); return [seg("lam", w.skin, w.lam), seg("tip", w.lam, w.space)]; }), spots: { t12: [0, L.at.T12[1] - 4, -20], l1: [0, L.at.L1[1] - 4, -20], gap: [0, yG + 2, 8], canal: way(-1).space } };
}
const U = thorax(["C7", "T1", "T2", "T3", "T4", "T5"], "T2", { bend: 3 }), low1 = U.at.T1[1] - U.v.T1.h * 0.67 + 1, up2 = U.at.T2[1] + U.v.T2.h * 0.33 - 1;
const path = (k: 1 | -1): V3[] => { const top = k < 0 ? low1 : up2, z = (y: number): number => 7 - 3 * (y / 60) ** 2; return [-112, -90, -66, -44, -24, -6].map((y, i): V3 => [k * (3.1 + 0.8 * Math.sin(i * 1.4 + k)), y, z(y)]).concat([[k * 3.4, top - 12, z(top - 12)], [k * 3.2, top, z(top)]]); };
function high(view: "ap" | "lat"): FieldSpec {
  const s = screen(U, view, { size: 142, at: view === "ap" ? [0, -10, 0] : [0, -10, -4], h: 1.5 });
  return { ...s, lo: [-70, -120, -60], hi: [70, 60, 60], props: ([-1, 1] as const).map((k): PropSpec => ({ id: k < 0 ? "leadL" : "leadR", name: k < 0 ? n("the left lead", "左侧电极导线") : n("the right lead", "右侧电极导线"), model: "scs-lead", at: [0, 0, 0], up: [0, 1, 0], size: 0.72, args: { along: path(k), mat: "blue" } })), spots: { tipL: path(-1)[7], tipR: path(1)[7], t1: [0, U.at.T1[1] - 3, -16], t2: [0, U.at.T2[1] - 3, -16], back: [0, -10, 7], backLow: [0, -44, 6] } };
}

/* ---------------- the pocket in the buttock ---------------- */
const RP: V3 = [27, 18, 7];
function buttock(): FieldSpec {
  const ipg = generator("ipg", ["the pulse generator, the slack of its leads coiled beneath", "脉冲发生器（多余导线盘于其下）"], "ccm", 2, -1), out = generator("bench", ["the pulse generator", "脉冲发生器"], "ccm", 2, -1, { bench: true });
  return nook({
    name: ["the left buttock", "左臀部"], fat: 24, len: 58, dir: "x", max: 38, cut: 15, at: [0, 6], size: 118, dome: [12, 9], w: 146, h: 118, thread: "nylon", tilt: 0.3, wound: ["the cut in the left buttock", "左臀部切口"],
    pocket: { c: [0, -3, -17], r: RP, name: ["the pocket in the fat of the buttock", "臀部皮下囊袋"] },
    props: [
      { ...ipg, at: [0, -7, -21.4], dir: norm([0, 0.10, 1]) }, { ...out, at: [6, -40, -2], dir: norm([0, -0.24, 1]), args: { ...out.args, sink: 0 } },
      { id: "ends", name: n("the two lead ends from the tunnel", "隧道引出的两根导线末端"), model: "cath:leads", at: [0, 0, 0], up: [0, 1, 0], args: { way0: [[-24, 16, -18], [-14, 8, -13], [-2, 2, -7], [12, -6, 0.6], [22, -18, 1.2], [26, -30, 2.2], [24.6, -20, 4.4]] as V3[], way1: [[-27, 12, -18], [-17, 3, -13], [-6, -4, -7], [6, -12, 0.4], [14, -22, 1], [20, -30, 2], [22, -24.4, 4]] as V3[], r0: 0.75, r1: 0.75 } },
      { id: "pad", name: n("the dressing", "敷料"), model: "dressing", at: [0, 6, 1.2], up: [0, 1, 0], size: 78, args: { h: 40, bow: 0.002 } },
    ],
    spots: { deep: [0, -6, -20], port0: [18, -19, 6], port1: [18, -23, 4], imp: [6, -44, 6] },
  });
}
const amps = (t: Theatre, id: string, v: number, full: number): void => { const p = t.field.props.get(id)!; p.shown = 1; p.goalPhase = p.phase = Math.min(1, v / full); };
const needles = (k: 1 | -1): Goal[] => { const s = k > 0 ? "R" : "L", w = way(k), q = NEEDLE(k), en = k > 0 ? "right" : "left", zh = k > 0 ? "右" : "左"; return [
  { do: "drill", in: "entry", at: q.at, to: mad(q.at, q.dir, -16), r: 0.9, vol: "skin", prop: `needle${s}`, tool: "cannula", say: k < 0 ? n("Left needle: through the fascia beside the midline, flat, pointing to the head", "左侧穿刺针：中线旁穿过筋膜，低角度指向头侧") : n("Right needle: the same on the other side", "右侧穿刺针：对侧同法") },
  { do: "drill", in: "ap", at: w.skin, to: w.lam, r: 1, prop: `lam${s}`, tool: "cannula", say: n(`C-arm from behind: bring the ${en} needle to the gap between T12 and L1, just off the midline`, `C臂正位：将${zh}侧针送至T12～L1椎板间隙中线旁`) },
  { do: "drill", in: "lat", at: w.lam, to: w.space, r: 1, prop: `tip${s}`, tool: "cannula", ok: 1.12, first: (t) => seen(t, k > 0 ? ["tipL", "lamR"] : ["lamL"]), then: (t) => gone(t, `lam${s}`), say: n("From the side: go on slowly through the yellow ligament and stop as it gives", "侧位：缓慢穿过黄韧带，突破感出现即停") },
  { do: "hold", at: "canal", tool: "lor", s: 1.7, of: n("the plunger: it goes in freely, so the tip is in the epidural space", "推注无阻力：针尖位于硬膜外间隙"), reads: { label: n("Resistance", "推注阻力"), from: 100, to: 6, unit: "%" } },
]; };
op({
  num: 5, field: body, also: { entry, ap: () => low("ap"), lat: () => low("lat"), high: () => high("ap"), highLat: () => high("lat"), buttock },
  steps: {
    infiltration: [
      { do: "inject", spots: ["entry", "entryR", "entryL"], ml: 10, swell: 0.32, of: n("the marked entry point over T12 to L1. He is drowsy but answers: tell him first", "T12～L1穿刺标记点。患者镇静但可应答，请先告知") },
      { do: "inject", spots: ["pocketA", "pocketB", "pocketC"], ml: 15, swell: 0.42, of: n("the marked pocket on the left buttock", "左臀部囊袋标记区") },
    ],
    "epidural-needle": [
      { do: "look", in: "ap", spots: ["t12", "l1", "gap"], say: n("Count T12 and L1 and find the gap between their laminae", "确认T12、L1及其椎板间隙") },
      { do: "cut", in: "entry", slit: "wound", say: n("Cut 4 cm in the midline down to the fascia", "后正中切开4 cm，直达筋膜") }, { do: "open", slit: "wound" }, { do: "seal" },
      ...needles(-1), ...needles(1),
    ],
    leads: [
      { do: "thread", in: "high", prop: "leadL", tool: "lead-driver", route: "epidural", to: 1, say: n("Steer the left lead up just left of the midline until its tip lies at the lower border of T1. If it resists, turn it, do not push", "将左侧电极沿中线左侧上送，头端至T1下缘。遇阻力时旋转，不可强推") },
      { do: "thread", prop: "leadR", tool: "lead-driver", route: "epidural", to: 1, say: n("Then the right lead beside it, its tip at the upper border of T2", "再送右侧电极，头端至T2上缘") },
      { do: "look", spots: ["tipL", "tipR"], say: n("Left tip at the lower border of T1, right tip at the upper border of T2, one each side of the midline", "左侧头端位于T1下缘，右侧位于T2上缘，分居中线两侧") },
      { do: "look", in: "highLat", spots: ["back", "backLow"], first: (t) => seen(t, ["leadL", "leadR"]), say: n("From the side: both leads lie at the back of the canal", "侧位：两根电极均位于硬膜外后间隙") },
    ],
    test: [
      { do: "dial", in: "main", label: n("the right lead: 40 Hz, 400 µs, contacts 3, 4, 7 and 8 positive, 1, 2, 5 and 6 negative. Raise the current until he feels it", "右侧电极：40 Hz、400 µs，3、4、7、8触点为正极，1、2、5、6为负极。逐步增加电流至有感觉"), unit: "mA", min: 0, max: 20, step: 1, start: 0, ok: [10, 10], on: (t, v) => amps(t, "feelR", v, 21) },
      { do: "hold", at: "right", tool: "eye-hand", s: 1.4, of: n("the right side of the chest: he feels it here", "右侧胸背部：患者确认有刺激感") },
      { do: "dial", label: n("the left lead: 40 Hz, 400 µs, contacts 9, 12, 13 and 14 positive, 10, 11, 15 and 16 negative", "左侧电极：40 Hz、400 µs，9、12、13、14触点为正极，10、11、15、16为负极"), unit: "mA", min: 0, max: 25, step: 1, start: 0, ok: [15, 15], on: (t, v) => amps(t, "feelR", 10 + v * 0.74, 21) },
      { do: "look", spots: ["left", "mid", "right"], say: n("Ask him at each place. The tingling covers the whole painful band on both sides", "逐点询问：刺激感完全覆盖双侧疼痛区域"), then: (t) => gone(t, "feelR") },
    ],
    pocket: [
      { do: "cut", in: "buttock", slit: "wound" }, { do: "open", slit: "wound" },
      { do: "clear", region: "pocket", tool: "two-fingers", share: 0.42, say: n("Make the pocket with blunt strokes in the fat, no deeper than 2 cm, just big enough for the generator", "在皮下脂肪层钝性分离囊袋，深度不超过2 cm，大小与发生器相符") }, { do: "seal" },
    ],
    tunnel: [
      { do: "hold", in: "entry", at: "gripL", tool: "grasper", s: 1.3, of: n("the left needle: draw it out over the lead, the lead held still", "左侧穿刺针：固定导线，沿导线退出"), then: (t) => { gone(t, "needleL"); seen(t, ["leadL"]); } }, { do: "hold", at: "gripR", tool: "grasper", s: 1.3, of: n("the right needle: the same", "右侧穿刺针：同法退出"), then: (t) => { gone(t, "needleR"); seen(t, ["leadR"]); } },
      { do: "place", prop: "anchorL", tool: "holder", tol: 4, say: n("Slide the anchor down the left lead on to the fascia", "将固定锚沿左侧导线推至筋膜表面") }, { do: "hold", at: "tieL", tool: "tie-needle", s: 1.4, of: n("the left anchor: tie it to the fascia", "左侧固定锚：缝扎于筋膜") },
      { do: "place", prop: "anchorR", tool: "holder", tol: 4 }, { do: "hold", at: "tieR", tool: "tie-needle", s: 1.4, of: n("the right anchor: tie it to the fascia", "右侧固定锚：缝扎于筋膜") },
      { do: "thread", in: "main", prop: "rod", tool: "tunneller", route: "fat", to: 1, first: (t) => { seen(t, ["cutE", "cutB"]); gone(t, "ink12", "inkmid", "inkb", "pain1", "pain2"); }, say: n("Push the tunnelling rod just under the skin from the back wound to the buttock. Watch the ridge it raises", "将隧道器于皮下自背部切口推向左臀部切口，注意皮肤隆起") },
      { do: "thread", prop: "tails", tool: "hand-lead", route: "fat", to: 1, first: (t) => gone(t, "rod"), say: n("Draw both leads through to the buttock", "将两根导线经隧道引至臀部切口") },
    ],
    connect: [
      { do: "place", in: "buttock", prop: "bench", tool: "holder", tol: 5, first: (t) => seen(t, ["ends"]), say: n("Bring the generator up and push each lead end home into its port", "取发生器，将两根导线末端分别插入接口") },
      { do: "hold", at: "port0", tool: "torque-key", s: 1.3, of: n("the first set screw: turn until it clicks", "第一枚固定螺丝：拧至弹响") }, { do: "hold", at: "port1", tool: "torque-key", s: 1.3, of: n("the second set screw", "第二枚固定螺丝") },
      { do: "hold", at: "imp", tool: "programmer", s: 1.8, of: n("the impedance of every contact: all in range", "各触点阻抗：均在正常范围"), reads: { label: n("Impedance", "阻抗"), from: 0, to: 640, unit: "Ω" } },
      { do: "place", prop: "ipg", tool: "holder", tol: 4, first: (t) => gone(t, "bench", "ends"), say: n("Coil the slack beneath it and seat the generator in the pocket, writing side up", "多余导线盘于其下，将发生器置入囊袋，标识面朝外") },
    ],
    closure: [
      { do: "wash", ml: 200, at: "deep", of: n("the buttock wound", "臀部切口") }, { do: "stitch", slit: "wound", n: 7, say: n("Close the buttock in layers", "逐层缝合臀部切口") }, { do: "place", prop: "pad", tol: 5 },
      { do: "wash", in: "entry", ml: 100, at: "wash", of: n("the back wound", "背部切口") }, { do: "stitch", slit: "wound", n: 5, first: (t) => { for (const i of ["leadL", "leadR"]) gone(t, i); }, say: n("Close the back wound, the leads looped beneath it", "缝合背部切口，导线盘曲于其下") }, { do: "place", prop: "pad", tol: 5 },
    ],
  },
  hazards: { "force-lead": { notes: ["forced"] } },
  synthetic: ["entry between T12 and L1, one needle on each side of the midline, and their angle", "length of the back wound (4 cm), made before the needles go in", "volume of local anaesthetic (10 mL and 15 mL)", "resistance and impedance values (640 ohm)", "size, depth (2 cm or less) and place of the pocket in the buttock", "anchors tied to the fascia, and the straight tunnel to the buttock", "that the needle tips are passed first to the lamina and then through the yellow ligament", "how the patient's words on coverage are shown on the skin", "volumes of the wash and the stitches"],
});
