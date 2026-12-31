/** 105 · Right lung artery squeezed almost shut by tumour in the middle of the chest: one self-expanding stent through the groin vein, then a high-pressure balloon, stopped in good time. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { blend, ellipsoid, rough } from "../core/sdf.ts";
import type { V3 } from "../core/vec.ts";
import { gone, kind, passed, reads, shownAt } from "../fields/cath.ts";
import { begin, bendy, dye, enterVein, leaveVein, lungArteries, RIGHT_PA, rightPA, stent, thorax, tight, TO_TRUNK, turnTo, veinSite } from "../fields/angio.ts";
import { n, op } from "./book.ts";

const size = 158, U = size / 100;
kind("pig5", { a: 0, b: Infinity, r: 0.85, x: 0.55 }, { a: 0, b: 26, r: 0.95, x: 0.2 });
kind("cobra", { a: 0, b: Infinity, r: 0.85, x: 0.55 }, { a: 0.4, b: 1.8, r: 0.98, x: 1 });
kind("stentcath", { a: 0, b: 9, r: 0.5, to: 1.4, x: 0.5 }, { a: 9, b: 72, r: 1.5, x: 0.95 }, { a: 9, b: 10.4, r: 1.65, x: 1.5 }, { a: 70, b: 71.4, r: 1.65, x: 1.5 }, { a: 72, b: Infinity, r: 1.35, x: 0.55 });
const at = (u: number): V3 => rightPA.at(u), MID = 0.36;
/* the narrow stretch: 2 mm across to begin with; what the stent and the balloon make of it */
const full = (u: number): number => 9.6 - 3.4 * u, r0 = (u: number): number => full(u) * tight(u, MID, 0.15, 0.125), r1 = (u: number): number => Math.min(full(u), 6.9) * tight(u, MID, 0.105, 0.5), r2 = (u: number): number => Math.min(full(u), 7) * tight(u, MID, 0.115, 0.7);
const SEAT: V3[] = Array.from({ length: 9 }, (_, i) => at(0.085 + (0.61 * i) / 8)), ACROSS: V3[] = [...TO_TRUNK, ...RIGHT_PA.slice(1)];
let past = 0.32;
/** The nodes that press on it: a lumpy shadow either side of the windpipe and at the right root of the lung. */
const NODES: VolSpec = { id: "nodes", name: n("the enlarged lymph nodes", "肿大的纵隔淋巴结"), solid: rough(blend(9, ellipsoid([-6, 60, -14], [15, 16, 14]), ellipsoid([-17, 50, -8], [15, 12, 13]), ellipsoid([-14, 34, -14], [15, 13, 13]), ellipsoid([-24, 66, -10], [9, 15, 11])), 1.6, 13, 4), lo: [-48, 14, -36], hi: [16, 88, 12], h: 2.4, moves: 0, still: true, xray: true, layers: [{ kind: "carcinoma" }], mu: 0.0105 * U };
const view = (): FieldSpec => {
  const b = thorax({ size, target: [2, 34, 0], lao: 4 }), L = lungArteries(U, { right: { pa: r0, pa1: r1, pa2: r2 }, left: (u) => (10.2 - 3 * u) * tight(u, 0.2, 0.12, 0.76), past: () => past, late: () => (past < 0.8 ? 0.6 : 0.1), mid: MID, noLowerLeft: true, seed: 3 });
  return {
    ...b, volumes: [...b.volumes, ...L.volumes, NODES], tubes: L.tubes,
    props: [
      ...b.props,
      passed("wire", ["the hydrophilic wire", "亲水导丝"], "wire", TO_TRUNK, U), passed("pig", ["the 5F pigtail", "5F猪尾导管"], "pig5", [...TO_TRUNK, [27, 48, -5], [24, 52, -8], [19, 49, -7], [20, 44, -4], [24, 44, -3]], U),
      passed("cobra", ["the 5F Cobra catheter", "5F Cobra导管"], "cobra", ACROSS.slice(0, -1), U), passed("stiff", ["the exchange wire", "交换导丝"], "stiff", ACROSS, U), passed("carrier", ["the stent on its catheter", "支架输送系统"], "stentcath", ACROSS, U, { to: 0.93 }),
      stent("venovo", ["the 14 by 60 mm stent", "14×60 mm支架"], SEAT, U, { r0: 7, r1: 6.6, waist: 0.52, at: 0.45, wide: 0.15, crimp: 1.2, sheath: 1.65, pitch: 5, cells: 9, strut: 0.17, x: 0.62, dot: 0.6 }), stent("venovo2", ["the stent after the balloon", "球囊扩张后的支架"], SEAT, U, { r0: 7, r1: 6.7, waist: 0.3, at: 0.45, wide: 0.17, crimp: 1.2, pitch: 5, cells: 9, strut: 0.17, x: 0.62, dot: 0.6 }),
      bendy("b12", ["the 12 by 80 mm high-pressure balloon", "12×80 mm高压球囊"], 12, ACROSS, 0.70, 0.925, U, { waist: 0.42, gives: 0.45, at: 0.44, wide: 0.13, shaft: 0.9, x: 0.95 }),
    ],
    spots: { tight: at(MID), near: at(0.12), far: at(0.66), left: [36, 55, -18], upper: [-26, 54, -20], leak: at(0.4) },
  };
};
op({
  num: 105, field: veinSite(8), also: { view }, start: (t) => { begin(t); past = 0.32; t.body.add({ id: "pa", spo2: -4, co: 0.92, on: 1, last: Infinity, off: 20 }); },
  steps: {
    "femoral-access": [
      ...enterVein({ F: 8 }),
      { do: "inject", in: "main", spots: ["enter"], ml: 5, swell: 0.02, tint: 0.01, of: n("heparin through the sheath, now that the platelets and clotting are back and acceptable", "血小板与凝血结果可以接受后，经鞘管注入肝素") },
      reads("enter", n("a blood sample for the clotting time: at the unit's target before anything goes to the lung artery", "取血测ACT：达到本单位目标值后再向肺动脉送器械"), n("ACT", "ACT"), 128, 250, "s", 0),
    ],
    "pa-angio": [
      { do: "thread", in: "view", prop: "wire", route: "vein", to: 1, say: n("Steer the hydrophilic wire up the vein, through the right atrium and ventricle, to the trunk of the lung artery", "亲水导丝经下腔静脉、右心房、右心室送入肺动脉主干") }, { do: "thread", prop: "pig", tool: "catheter", route: "vein", to: 1, then: (t) => gone(t, "wire"), say: n("Follow with the 5F pigtail and let it curl in the trunk", "沿导丝送入5F猪尾导管，头端盘曲于肺动脉主干") },
      dye("pa", 20, n("both lung arteries, bone taken away", "双侧肺动脉（减影）"), { sub: true }), { do: "look", spots: ["tight", "left"], s: 0.8, of: n("the right main artery, narrowed by more than 95 per cent, and the mild narrowing where the left begins", "右肺动脉主干狭窄超过95%；左肺动脉起始部轻度狭窄") },
    ],
    cross: [
      { do: "thread", prop: "cobra", tool: "catheter", route: "vein", to: 1, first: (t) => gone(t, "pig"), say: n("Change to the 5F Cobra, turn its tip to the right and pass it through the narrow channel", "更换5F Cobra导管，头端转向右侧，通过狭窄段的细小通道") },
      dye("pa", 12, n("beyond the narrowing: its two ends and the branches it must not cover", "狭窄远端：明确狭窄两端及须避开的分支"), { sub: true, first: () => { past = 0.75; } }), { do: "look", spots: ["near", "far", "upper"], s: 0.7, of: n("where the narrowing starts, where it ends, and the upper-lobe branch", "狭窄起点、终点与右上叶分支开口") },
    ],
    stent: [
      { do: "thread", prop: "stiff", route: "vein", to: 1, first: () => { past = 0.32; }, then: (t) => gone(t, "cobra"), say: n("Leave a stiff exchange wire deep in the lower-lobe artery", "置入加硬交换导丝至下叶动脉远端") }, { do: "thread", prop: "carrier", tool: "handle", route: "vein", to: 1, say: n("Bring the 14 by 60 mm stent up on its catheter until its marks bridge the narrowing", "送入14×60 mm支架，使标记跨越狭窄段") },
      { do: "deploy", prop: "venovo", tool: "handle", s: 3, first: (t) => gone(t, "carrier"), then: (t) => { turnTo(t, "pa", "pa1"); past = 0.86; t.body.add({ id: "pa", spo2: -1.5, co: 0.98, on: 8, last: Infinity, off: 20 }); }, say: n("Slide it to the marks, clear of the trunk and the left artery, and draw the sheath back slowly", "对准标记，避免突入主干及影响左肺动脉，缓慢回撤外鞘释放") },
    ],
    "check-angio": [
      { do: "thread", prop: "pig", tool: "catheter", route: "vein", to: 1, first: (t) => shownAt(t, ["pig"], 0), say: n("Take the pigtail back to the trunk", "再次将猪尾导管送至肺动脉主干") }, dye("pa", 20, n("the lung arteries through the stent", "支架置入后肺动脉"), { sub: true }), reads("tight", n("the middle of the stent against its ends", "支架中段与两端管径比较"), n("Residual narrowing", "残余狭窄"), 95, 50, "%", 0),
    ],
    "post-dilate": [
      { do: "place", in: "main", prop: "s", tol: 6, first: (t) => { t.field.show("s"); }, tool: "hand", say: n("Hold the sheath still in the groin while the balloon catheter goes in over the wire", "固定腹股沟鞘管，沿导丝送入球囊导管") },
      { do: "inflate", in: "view", prop: "b12", label: n("Pressure", "压力"), unit: "atm", ok: [11, 12], max: 18, s: 2.2, first: (t) => { gone(t, "pig"); t.field.show("b12"); t.body.add({ id: "block", co: 0.8, on: 1, last: Infinity, off: 3 }); }, say: n("Raise the 12 by 80 mm balloon to 12 atmospheres across the waist, and no further", "12×80 mm高压球囊跨越腰部狭窄，加压至12 atm，不可超压") },
      { do: "hold", at: "tight", tool: "inflator", s: 5, reads: { label: n("Held", "维持"), from: 0, to: 5, unit: "s", digits: 0 }, of: n("the pressure for five seconds, eyes on the waist and on the blood pressure", "维持5秒，观察球囊腰征与血压"), then: (t) => { gone(t, "b12", "venovo"); turnTo(t, "pa1", "pa2"); shownAt(t, ["venovo2"]); past = 1; t.body.end("block"); t.body.add({ id: "pa", spo2: 0, co: 1.04, on: 10, last: Infinity, off: 20 }); } },
      dye("pa", 20, n("the lung arteries: brisk filling to the edge of the right lung, no dye outside the wall", "肺动脉：右肺动脉分支充盈良好，无造影剂外溢"), { sub: true, first: (t) => shownAt(t, ["pig"]) }), reads("tight", n("the middle of the stent once more. Thirty per cent is enough: the scarred wall would tear", "再测支架中段：残余30%即可，瘢痕化血管壁易撕裂"), n("Residual narrowing", "残余狭窄"), 50, 30, "%", 0), { do: "look", spots: ["leak", "left", "upper"], s: 0.6, of: n("the wall beside the stent, the left artery and the upper-lobe branch, all open", "支架旁血管壁、左肺动脉及右上叶分支均通畅") },
    ],
    closure: leaveVein({ in: "main", pad: n("Gauze, folded thick, under an elastic bandage", "纱布加厚覆盖，弹力绷带加压包扎") }).map((g, i) => (i ? g : { ...g, say: n("Wires and catheters out first, then the sheath in one steady pull", "先撤出导丝与导管，再匀速拔出鞘管") })),
  },
  hazards: { "oversize-balloon": { notes: ["overpressure"] }, "blind-stent": { notes: ["malposition"] } },
  synthetic: ["ultrasound, needle and wire technique at the groin", "contrast volumes", "a stiff exchange wire to the right lower-lobe artery", "how long the narrowing was and where along the artery it lay", "the depth the pigtail and Cobra were taken to", "fall in output while the balloon is up, and the rise in saturation after", "pressing by hand before the dressing", "heparin through the sheath, the ACT readings and an acceptable urgent platelet count"],
});
