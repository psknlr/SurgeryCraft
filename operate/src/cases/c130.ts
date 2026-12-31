/** 130 · Morphine into the spinal fluid by a port under the skin, the patient awake: a needle at L2 to L3, a catheter up to T6, a tunnel round to a port on the right costal margin, and a pump outside. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import { addTool } from "../core/tools.ts";
import { mad, norm, sub, type V3 } from "../core/vec.ts";
import { column, screen } from "../fields/spine.ts";
import { bench, flank, gone, nook, nookTop, over1, pane, seen, thorax, whole } from "../fields/neuro.ts";
import { n, op } from "./book.ts";

addTool("soft-catheter", "catheter", "Silicone catheter", "硅胶鞘内导管", { model: "hand" });
addTool("catheter-end", "catheter", "Hand, with the catheter", "手（持导管）", { model: "hand" });
addTool("feel", "probe", "Gloved finger", "手指", { model: "hand" });

/* ---------------- lying on the left side, seen from behind and from in front ---------------- */
const T = flank(1), IN: [number, number] = [83, 10], RIB: [number, number] = [-34, 58], WAY: [number, number][] = [[-31, 44], [-14, 34], [14, 22], [44, 12], [66, 8], [79, 9]];
function side(rear: boolean): FieldSpec {
  const e = T.on(...IN), b = T.on(...RIB), start = T.on(...WAY[0]), end = T.on(...WAY[5]), mark = T.on(87, 146);
  const ink = (id: string, name: [string, string], pts: [number, number][], r = 0.9): PropSpec => ({ id, name: n(...name), model: "ink", at: [0, 0, 0], up: [0, 1, 0], size: r, args: { along: over1(T, pts, 0.4, 6) }, shown: true });
  return whole(T, {
    size: rear ? 370 : 330, up: [1, 0, 0], at: rear ? [-44, 34, -60] : [30, 34, -40], lean: rear ? -52 : 32, name: ["his right side, from the shoulder blade to the hip", "患者右侧躯干（肩胛至髋部）"], window: pane(1, -76, 100, -100, 178),
    props: [
      { id: "ecg", name: n("the ECG electrode stuck over the spine as a marker", "贴于棘突上方作标记的心电电极片"), model: "electrode", at: mad(mark.p, mark.n, 3.4), dir: mark.n, up: [0, 1, 0], size: 30, shown: true },
      ink("ink23", ["the line across at L2 to L3", "L2～L3水平标线"], [[74, 14], [88, 14], [98, 14]]), ink("inkmid", ["the midline", "后正中线"], [[88, 44], [88, 14], [88, -18]]),
      ink("inkb", ["the marked cut on the right costal margin", "右肋缘切口标记"], [[RIB[0], RIB[1] + 16], [RIB[0], RIB[1] - 16]]),
      { id: "cutE", name: n("the nick at the needle's way", "穿刺点小切口"), model: "wound-mark", at: mad(e.p, e.n, 1.2), dir: e.n, up: [0, 1, 0], size: 16, args: { w: 5 } }, { id: "cutB", name: n("the wound on the right costal margin", "右肋缘切口"), model: "wound-mark", at: mad(b.p, b.n, 1.6), dir: b.n, up: [0, 1, 0], size: 34, args: { w: 13 } },
      { id: "rod", name: n("the tunnelling rod under the skin", "皮下隧道器"), model: "ridge", at: [0, 0, 0], up: [0, 1, 0], size: 3.4, args: { along: over1(T, WAY, -1), out: start.n, out2: end.n } },
      { id: "tail", name: n("the catheter, drawn through to the costal wound", "导管（经隧道引至肋缘切口）"), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 1.1, args: { along: [mad(e.p, e.n, 1), mad(T.on(81, 9).p, e.n, 5), ...over1(T, [...WAY].reverse(), -4), mad(start.p, start.n, 4), mad(T.on(-42, 40).p, start.n, 10), mad(T.on(-52, 24).p, T.on(-52, 24).n, 3), mad(T.on(-50, 4).p, T.on(-50, 4).n, 2)], tip: false } },
    ],
    spots: { entry: e.p, entryA: T.on(79, 18).p, entryB: T.on(84, 0).p, ribA: T.on(RIB[0], RIB[1] + 10).p, ribB: T.on(RIB[0], RIB[1] - 10).p, ribC: T.on(RIB[0] - 9, RIB[1]).p, wayA: T.on(-12, 34).p, wayB: T.on(20, 20).p, wayC: T.on(52, 10).p, mark: mad(mark.p, mark.n, 4), bleed: rear ? e.p : b.p },
  });
}

/* ---------------- the skin over the needle's way ---------------- */
const DOME: [number, number] = [8, 3], DIR = norm([0.20, -0.38, 1]), P: V3 = [10, 0, nookTop(10, 0, DOME)];
function entry(): FieldSpec {
  const hub = mad(P, DIR, 53), needle = (id: string, stylet: boolean): PropSpec => ({ id, name: n("the 17 G needle", "17 G穿刺针"), model: "tuohy", at: mad(P, DIR, -30), dir: DIR, up: [0, 1, 0], size: 0.9, args: { length: 72, sink: 30, stylet } });
  return nook({
    name: ["the skin over L2 to L3, right of the midline", "L2～L3右侧旁正中皮肤"], fat: 12, len: 13, dir: "y", max: 7, cut: 8, at: [10, 2], size: 92, up: [1, 0, 0], tilt: 0.16, dome: DOME, thread: "nylon", look: [8, -8], wound: ["the nick beside the catheter", "导管旁小切口"],
    props: [
      needle("needle", true), needle("needleO", false),
      { id: "csf", name: n("clear cerebrospinal fluid", "清亮脑脊液"), model: "drip", at: mad(hub, [-1, 0, 0], 3), up: [0, 1, 0], size: 1.6, args: { fall: [-1, 0, -0.1] } },
      { id: "line", name: n("the catheter in the needle", "穿刺针内导管"), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 0.65, args: { along: [mad(hub, DIR, -6), mad(hub, DIR, 4), mad(mad(hub, DIR, 14), [-1, 0, 0], 5), [-4, -46, 46], [-14, -48, 22], [-20, -34, 2]], tip: false } },
      { id: "cath", name: n("the catheter", "鞘内导管"), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 0.75, args: { along: [mad(P, DIR, -6), mad(P, DIR, 1), mad(P, DIR, 9), [16, -14, 10], [15, -26, 2], [4, -34, 1], [-14, -30, 0], [-24, -14, -1], [-28, 10, -2]], tip: false } },
      { id: "pad", name: n("the dressing", "敷料"), model: "dressing", at: [10, 2, 1], up: [0, 1, 0], size: 32, args: { h: 40, bow: 0.002 } },
    ],
    spots: { hub: mad(P, DIR, 58), drops: mad(hub, [-1, 0, 0], 6), grip: mad(P, DIR, 40), air: mad(P, DIR, 58) },
  });
}

/* ---------------- the screens ---------------- */
const L = column(["L1", "L2", "L3", "L4"], "L2", { bend: 2 }), yG = L.at.L2[1] - 20;
const sac: V3 = [0.8, yG + 4, 4.6], epi = mad(sac, DIR, 4.8), skinP = mad(sac, DIR, 62);
function low(view: "ap" | "lat"): FieldSpec {
  const s = screen(L, view, { size: 138, at: view === "ap" ? [0, -20, 0] : [0, -20, 4], h: 1.45 }), seg = (id: string, a: V3, b: V3): PropSpec => ({ id, name: n("the 17 G needle", "17 G穿刺针"), model: "bone-needle", at: b, dir: DIR, up: [0, 0, 1], size: 0.95, args: { sink: Math.hypot(...sub(a, b)), length: 90 } });
  return { ...s, lo: [-70, -130, -60], hi: [70, 70, 90], props: [seg("epi", skinP, epi), seg("tip", epi, sac)], spots: { l2: [0, L.at.L2[1] - 3, -20], l3: [0, L.at.L3[1] - 3, -20], gap: [0, yG + 2, 8], epiAt: epi, tipAt: sac } };
}
const U = thorax(["T5", "T6", "T7", "T8", "T9", "T10"], "T7", { bend: 4 }), uy = (i: string): number => U.at[i][1], tipY = uy("T6") - U.v.T6.h * 0.62;
function chest(view: "ap" | "lat"): FieldSpec {
  const s = screen(U, view, { size: 160, at: view === "ap" ? [0, -6, 0] : [0, -6, 4], h: 1.55 }), way: V3[] = [[1.8, uy("T10") - 34, 4.6], [2.4, uy("T10"), 4.6], [1.2, uy("T9"), 4.6], [-0.8, uy("T8"), 4.6], [-1.6, uy("T7"), 4.6], [-0.6, tipY, 4.4]];
  return { ...s, lo: [-70, -130, -60], hi: [70, 90, 80], props: [
    { id: "run", name: n("the silicone catheter", "硅胶导管"), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 0.62, args: { along: way, mat: "steel" } },
    { id: "ecg", name: n("the ECG electrode on the skin", "皮肤表面心电电极片"), model: "electrode", at: [0, uy("T7") - 8, 56], dir: [0, 0, 1], up: [0, 1, 0], size: 30, shown: true },
  ], spots: { tip: way[5], marker: [0, uy("T7") - 8, 58], t6: [0, uy("T6") - 3, -20], back: [0, uy("T8"), 4.6] } };
}

/* ---------------- the pocket on the costal margin ---------------- */
const S = 25, PC: V3 = [4, 0, -17.5], OUT: V3 = [2, -34, 0], way0 = norm([-0.9, 0.42, 0]), turnUp: V3 = norm([-0.42, -0.9, 0]), spout = mad([OUT[0], OUT[1], OUT[2] + S * 0.18], way0, S * 0.37 + S * 0.2);
function costal(): FieldSpec {
  const eye = (deg: number): V3 => { const t = (deg * Math.PI) / 180; return [PC[0] + Math.cos(t) * S * 0.475, PC[1] + Math.sin(t) * S * 0.475, PC[2] + S * 0.1 + 0.8]; }, hp: V3 = [PC[0], PC[1], PC[2] + S * 0.42 - 2];
  return nook({
    name: ["the skin over the right costal margin", "右肋缘皮肤"], fat: 19, len: 32, dir: "y", max: 30, cut: 16, at: [0, 0], size: 96, dome: [8, 4], up: [1, 0, 0], tilt: 0.24, look: [0, -4], thread: "nylon", wound: ["the 3 cm cut on the right costal margin", "右肋缘3 cm纵切口"],
    pocket: { c: [3, 0, -13], r: [20, 25, 6.5], name: ["the pocket, 4 by 5 cm", "皮下囊袋（4 cm×5 cm）"] },
    props: [
      { id: "port", name: n("the port, joined to the catheter", "输注港（已连接导管）"), model: "it-port", at: PC, up: [0, 1, 0], size: S, args: { tail: [[S * 0.57, 0, 4.5], [20, -3, 4], [23, -12, 2.5], [15, -21, 1], [-4, -23, 0], [-24, -16, -1], [-34, -12, -2]] as V3[] } },
      { id: "out", name: n("the port", "输注港"), model: "it-port", at: OUT, up: turnUp, size: S },
      { id: "end", name: n("the end of the catheter, from the tunnel", "隧道引出的导管末端"), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 0.9, args: { along: [[-20, 2, -15], [-13, 3, -11], [-8, -3, -4], [-16, -12, 1.5], [-24, -20, 3], mad(mad(spout, way0, 6), [0, 0, 1], 0), mad(spout, way0, -4)] as V3[], tip: false } },
      ...([[90, "1"], [210, "2"], [330, "3"]] as const).map(([d, i]): PropSpec => ({ id: `knot${i}`, name: n("a 2-0 silk stitch", "2-0丝线缝线"), model: "knot", at: eye(d), up: [0, 1, 0], size: 1.7 })),
      { id: "huber", name: n("the Huber needle with its wings", "蝶翼无损伤针（Huber针）"), model: "huber", at: hp, dir: [0, 0, 1], up: [0, 1, 0], size: 0.55, args: { high: -hp[2] + 1.6, line: [[0, -6, -hp[2] + 2.6], [1, -18, -hp[2] + 1.6], [-8, -32, -hp[2] + 1], [-24, -38, -hp[2]], [-46, -40, -hp[2] - 3]] } },
      { id: "pad", name: n("the clear dressing's frame", "无菌敷料"), model: "dressing", at: [3, 0, 5.2], up: [0, 1, 0], size: 44, args: { h: 56, bow: 0.004 } },
    ],
    spots: { deep: [2, 0, -17], eye1: eye(90), eye2: eye(210), eye3: eye(330), over: [3, 0, PC[2] + S * 0.45], skinA: [3, 0, 0], skinB: [3, 18, -0.6], skinC: [3, -18, -0.6], paint: [3, 0, 0.4] },
  });
}
const PUMP = 62;
const table = (): FieldSpec => bench(172, [
  { id: "epump", name: n("the electronic pump with its 260 mL bag", "电子镇痛泵（储药袋260 mL）"), model: "line-pump", at: [-8, 16, 0], up: [0, 1, 0], size: PUMP, shown: true },
  { id: "tube", name: n("the pump's line to the port", "泵管（连接输注港）"), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 1.4, args: { along: [[76, -56, 1.6], [58, -40, 1.8], [36, -52, 1.8], [14, -58, 2], [-4, -52, 4], [-8, -41, 9]] as V3[], tip: false } },
], { keys: [-8, 16, PUMP * 0.44], start: [-8, -6, PUMP * 0.45] }, 0.7);

op({
  num: 130, field: () => side(true), also: { front: () => side(false), entry, ap: () => low("ap"), lat: () => low("lat"), chest: () => chest("ap"), chestLat: () => chest("lat"), costal, table },
  steps: {
    infiltration: [
      { do: "look", spots: ["mark"], say: n("The ECG electrode over the spine marks the level of the lower tip of the shoulder blade", "棘突上方的心电电极片标记肩胛下角水平") },
      { do: "inject", spots: ["entry", "entryA", "entryB"], ml: 6, swell: 0.3, of: n("the marked point beside the spine at L2 to L3, with 1% lidocaine. He is awake: tell him first", "L2～L3旁正中穿刺点，1%利多卡因。患者清醒，请先告知") },
    ],
    "intrathecal-puncture": [
      { do: "look", in: "ap", spots: ["l2", "l3", "gap"], say: n("Count L2 and L3: below the end of the cord. Find the gap between their laminae", "确认L2、L3（位于脊髓末端以下）及其椎板间隙") },
      { do: "drill", in: "entry", at: P, to: mad(P, DIR, -30), r: 0.9, vol: "skin", prop: "needle", tool: "cannula", say: n("Put the 17 G needle in 1 cm to the side of the midline, leaning a little to the head", "17 G针于中线旁开1 cm进针，稍向头侧倾斜") },
      { do: "drill", in: "lat", at: skinP, to: epi, r: 1, prop: "epi", tool: "cannula", ok: 1.06, say: n("From the side: push through the yellow ligament and stop as it gives", "侧位：穿过黄韧带，突破感出现即停") },
      { do: "hold", at: "epiAt", tool: "lor", s: 1.7, of: n("the air test: the air is drawn in by itself, so the tip is in the epidural space", "注气试验：呈负压，针尖位于硬膜外间隙"), reads: { label: n("Pressure", "压力"), from: 6, to: -4, unit: "cmH₂O" } },
      { do: "drill", at: epi, to: sac, r: 1, prop: "tip", tool: "cannula", ok: 1.15, then: (t) => gone(t, "epi"), say: n("Then a few millimetres more, through the arachnoid", "再缓慢推进数毫米，穿过蛛网膜") },
      { do: "hold", in: "entry", at: "hub", tool: "stylet", s: 1.3, of: n("the stylet: draw it out and watch for clear fluid", "针芯：拔除后观察清亮脑脊液流出"), then: (t) => { gone(t, "needle"); seen(t, ["needleO", "csf"]); } },
      { do: "look", spots: ["drops"], say: n("Clear fluid drips from the hub: the tip is in the spinal fluid", "针尾清亮脑脊液滴出，针尖位于蛛网膜下腔") },
      { do: "look", in: "ap", spots: ["tipAt"], first: (t) => { seen(t, ["tip"]); gone(t, "epi"); }, say: n("Confirm the needle on the C-arm", "C臂确认穿刺针位置") },
    ],
    catheter: [
      { do: "thread", in: "chest", prop: "run", tool: "soft-catheter", route: "intrathecal", to: 1, say: n("Feed the silicone catheter up 20 cm, until its tip lies at the lower border of T6, above the marker. Never pull it back through the needle", "将硅胶导管向头侧送入20 cm，至头端位于T6椎体下缘、标记物上方。切勿经针回拉") },
      { do: "look", spots: ["tip", "marker"], say: n("The tip is at the lower border of T6, the electrode just below it", "头端位于T6下缘，电极片标记位于其下方") },
      { do: "look", in: "chestLat", spots: ["tip", "back"], first: (t) => seen(t, ["run"]), say: n("From the side: the catheter lies at the back of the canal", "侧位：导管走行于椎管后部") },
      { do: "cut", in: "entry", slit: "wound", first: (t) => { gone(t, "needle", "csf"); seen(t, ["needleO", "line"]); }, say: n("A nick along the needle for the tunnelling rod, the needle still in to guard the catheter", "沿穿刺针作小切口，供隧道器穿出；保留穿刺针以保护导管") },
      { do: "hold", at: "grip", tool: "stylet", s: 1.5, of: n("the needle: draw it out over the catheter, the catheter held still", "穿刺针：固定导管，沿导管退出"), then: (t) => { gone(t, "needleO", "line"); seen(t, ["cath"]); } },
    ],
    pocket: [
      { do: "inject", in: "front", spots: ["ribA", "ribB", "ribC"], ml: 10, swell: 0.36, of: n("the marked cut on the right costal margin, with the same lidocaine", "右肋缘切口标记处，利多卡因局部浸润") },
      { do: "cut", in: "costal", slit: "wound", say: n("Cut 3 cm along the body on the right costal margin", "右肋缘纵行切开约3 cm") }, { do: "open", slit: "wound" },
      { do: "clear", region: "pocket", tool: "finger", share: 0.42, say: n("Make a pocket of 4 by 5 cm down to the superficial fascia with blunt strokes", "钝性分离至浅筋膜，形成约4 cm×5 cm囊袋") }, { do: "seal" },
    ],
    tunnel: [
      { do: "inject", in: "front", spots: ["wayA", "wayB"], ml: 8, swell: 0.3, of: n("the way of the tunnel round the flank", "侧腹隧道路径"), first: (t) => { seen(t, ["cutB"]); gone(t, "inkb"); } },
      { do: "thread", in: "front", prop: "rod", tool: "tunneller", route: "fat", to: 0.5, first: (t) => gone(t, "ink23", "inkmid"), say: n("Push the tunnelling rod just under the skin from the costal wound round the flank. Watch the ridge it raises", "将隧道器自肋缘切口于皮下绕侧腹推进，注意皮肤隆起") },
      { do: "thread", in: "main", prop: "rod", tool: "tunneller", route: "fat", from: 0.5, to: 1, first: (t) => { seen(t, ["cutB", "cutE"]); seen(t, ["rod"], 0.5); gone(t, "ink23", "inkmid", "inkb"); }, say: n("Go on until its point comes out beside the catheter in the back", "继续推进，至头端自腰部导管旁穿出") },
      { do: "thread", in: "front", prop: "tail", tool: "catheter-end", route: "fat", to: 1, first: (t) => gone(t, "rod"), say: n("Draw the catheter through to the costal wound", "将导管经隧道引至肋缘切口") },
      { do: "place", in: "costal", prop: "out", tool: "holder", tol: 4, say: n("Bring the port up beside the wound", "将输注港置于切口旁") },
      { do: "thread", prop: "end", tool: "catheter-end", route: "tunnel", to: 1, say: n("Bring the catheter out and push it home on the port's spout", "引出导管并推紧于输注港接口") },
    ],
    port: [
      { do: "place", prop: "port", tool: "holder", tol: 4, first: (t) => gone(t, "out", "end"), say: n("Seat the port in the pocket, the slack of the catheter in a gentle loop", "将输注港置入囊袋，多余导管平缓盘曲") },
      { do: "hold", at: "eye1", tool: "tie-needle", s: 1.5, of: n("the upper eye: a 2-0 silk stitch to the fascia", "上方固定孔：2-0丝线缝于筋膜"), then: (t) => seen(t, ["knot1"]) },
      { do: "hold", at: "eye2", tool: "tie-needle", s: 1.5, of: n("one side: the second stitch", "一侧固定孔：第二针"), then: (t) => seen(t, ["knot2"]) },
      { do: "hold", at: "eye3", tool: "tie-needle", s: 1.5, of: n("the other side: the third stitch", "另一侧固定孔：第三针"), then: (t) => seen(t, ["knot3"]) },
    ],
    closure: [
      { do: "wash", ml: 100, at: "over" }, { do: "stitch", slit: "wound", n: 5, say: n("Close the fat and then the skin over the port", "逐层缝合皮下组织与皮肤") },
      { do: "stitch", in: "entry", slit: "wound", n: 2, first: (t) => gone(t, "cath"), say: n("Close the nick in the back", "缝合腰部小切口") }, { do: "place", prop: "pad", tol: 4 },
    ],
    pump: [
      { do: "hold", in: "costal", at: "paint", tool: "feel", s: 1.4, of: n("the port through the clean skin: feel its rim and hold it steady", "消毒后隔皮触摸输注港边缘并固定") },
      { do: "drill", at: [PC[0], PC[1], nookTop(PC[0], PC[1], [8, 4])], to: [PC[0], PC[1], PC[2] + S * 0.42 - 2], r: 0.9, vol: "skin", prop: "huber", tool: "cannula", ok: 1.25, say: n("Pass the Huber needle straight through the skin into the port until it stops on the base", "Huber针垂直穿过皮肤刺入输注港，触及底部即止") },
      { do: "place", prop: "pad", tol: 4, say: n("Cover it with a sterile dressing", "覆盖无菌敷料") },
      { do: "press", in: "table", label: n("Read back with a second person: morphine 72 mg, by the 1 to 300 conversion, in the pump with the 260 mL reservoir", "双人核对：吗啡72 mg，按1:300换算；泵壳总容积260 mL") },
      { do: "dial", label: n("the steady rate", "持续输注速率"), unit: "mL/h", min: 0, max: 3, step: 0.1, start: 0, ok: [0.3, 0.3] },
      { do: "dial", label: n("the extra dose he can give himself", "自控单次追加量"), unit: "mL", min: 0, max: 5, step: 0.5, start: 0, ok: [0.5, 0.5] },
      { do: "thread", prop: "tube", tool: "catheter-end", route: "pump", to: 1, say: n("Join the needle's line to the pump", "将针管路与镇痛泵连接") },
      { do: "hold", at: "start", tool: "feel", s: 1.4, of: n("the start key: the pump runs freely", "启动键：泵运行通畅") },
    ],
  },
  hazards: { "withdraw-through-needle": { notes: ["forced"] } },
  synthetic: ["volumes of lidocaine (6, 10 and 8 mL), and the numbing of the tunnel's way", "side of the needle's entry (right) and its lean", "values shown for the air test", "a nick of about 1 cm along the needle, made while the needle still guards the catheter, to let the tunnelling rod out, and its two stitches", "size of the port (25 mm), its three eyes and the loop of catheter", "numbers of stitches, and the dressings", "that the port is held between the fingers while the needle goes in", "how the pump looks and the order in which it is set", "the side view, with the catheter lying at the back of the canal"],
});
