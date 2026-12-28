/** 4 · A stroke with two blocks in one line: past the choked carotid in the neck to the clot in the brain first, then back to stent the neck behind a net. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { Curve, type V3 } from "../core/vec.ts";
import { carm, gone, groin, hub, kind, passed, pulled, reads, shownAt } from "../fields/cath.ts";
import { begin, bendy, brainArteries, CAROTID, carotid, dye, INTO_M2, M1, neckBones, neckVessels, NOTHING, onGauze, PLAQUE, roadmap, SIPHON, skull, stent, tight, turnTo } from "../fields/angio.ts";
import { n, op } from "./book.ts";

kind("hydro", { a: 0, b: 40, r: 0.42, x: 0.75 }, { a: 40, b: Infinity, r: 0.42, x: 0.95 });
kind("long8", { a: 0, b: Infinity, r: 1.55, x: 0.42 }, { a: 0, b: Infinity, r: 1.5, x: 0.16, ring: 1.6 }, { a: 0.5, b: 2, r: 1.7, x: 1.5 });
kind("inter", { a: 0, b: Infinity, r: 0.86, x: 0.46 }, { a: 0, b: 60, r: 0.84, x: 0.16, ring: 1.1 }, { a: 0.3, b: 1.3, r: 0.95, x: 1.4 });
kind("micro", { a: 0, b: Infinity, r: 0.42, x: 0.42 }, { a: 0.2, b: 0.9, r: 0.5, x: 1.4 }, { a: 29.5, b: 30.2, r: 0.5, x: 1.4 });
kind("mwire", { a: 0, b: 30, r: 0.24, x: 1.2 }, { a: 30, b: Infinity, r: 0.2, x: 0.5 });
kind("caught", { a: 0, b: 30, r: 1, x: 0.2 }, { a: 0, b: 30, r: 1.05, x: 0.5, ring: 1.7 }, { a: 0, b: 1, r: 1.15, x: 1.5 }, { a: 30, b: 31, r: 0.5, x: 1.5 }, { a: 31, b: Infinity, r: 0.22, x: 0.7 });
/* ---------------- the neck ---------------- */
const ns = 138, NU = ns / 100, LEN = carotid.length, u = (mm: number): number => PLAQUE + mm / LEN, SHEATH = u(-34), bit = (a: number, b: number): V3[] => Array.from({ length: 9 }, (_, i) => carotid.at(a + ((b - a) * i) / 8));
let neckPast = 0.12, brainPast = 0;
const NEAR = u(-24), FAR = u(16), SEAT = bit(NEAR, FAR), basket: PropSpec = { id: "filter", name: n("the SpiderFX 6 mm filter", "SpiderFX 6.0 mm保护伞"), model: "angio:filter", at: carotid.at(u(36)), dir: carotid.tangent(u(36)), up: [0, 1, 0], args: { unit: NU, mm: 5.2, slide: carotid.tangent(u(36)) } };
const neck = (): FieldSpec => {
  const v = neckVessels(NU, { ica: (x) => tight(x, u(1), 5.4 / LEN, 0.075) * (1 - 0.1 * Math.sin(x * 190) ** 2 * Math.exp(-(((x - u(1)) / 0.06) ** 2))), ica1: (x) => tight(x, u(1), 5.2 / LEN, 0.36), ica2: (x) => 1 + 0.12 * Math.exp(-(((x - u(4)) / 0.05) ** 2)) - 0.1 * Math.exp(-(((x - u(1)) / 0.02) ** 2)) }, { run: "neck", past: () => neckPast, late: () => (neckPast < 0.9 ? 0.7 : 0.08) });
  return {
    ...carm(ns, [2, -2, 0]), volumes: [...neckBones(NU), ...v.volumes, ...[[2.2, 2.6, 2.6, 1.5], [7.4, 4.4, -1.6, 1.2], [1.2, -1, -2.4, 1.1]].map(([x, y, z, r], i) => ({ id: `chalk${i}`, solid: (a: number, b: number, c: number) => Math.hypot(a - x, (b - y) * 0.5, c - z) - r, lo: [x - 3, y - 5, z - 3] as V3, hi: [x + 3, y + 5, z + 3] as V3, h: 0.5, moves: 0, still: true, xray: true, layers: [{ kind: "calcium" as const }], mu: 0.09 * NU }))], tubes: v.tubes,
    props: [
      NOTHING, passed("guide", ["the hydrophilic wire", "亲水导丝"], "hydro", CAROTID, NU, { to: u(-14) }), passed("long", ["the 8F long sheath", "8F长鞘"], "long8", CAROTID, NU, { to: SHEATH }), passed("mw", ["the fine wire", "微导丝"], "mwire", CAROTID, NU, { from: SHEATH, to: 1 }),
      bendy("b2", ["the 2 by 15 mm balloon", "2.0×15 mm球囊"], 2, CAROTID, u(-6.5), u(8.5), NU, { waist: 0.5, at: 0.5, shaft: 0.42, x: 0.9 }), passed("mid", ["the 5F support catheter", "5F颅内支撑导管"], "inter", CAROTID, NU, { from: SHEATH }), passed("fwire", ["the wire of the filter", "保护伞导丝"], "mwire", CAROTID, NU, { from: SHEATH, to: u(46) }), basket,
      passed("cap", ["the retrieval sheath", "保护伞回收鞘"], "inter", CAROTID, NU, { from: SHEATH, to: u(37) }), pulled("fout", ["the filter, closed in its sheath", "回收的保护伞"], "inter", CAROTID, NU, { from: u(48), to: SHEATH }), bendy("b5", ["the 5 by 30 mm balloon", "5.0×30 mm球囊"], 5, CAROTID, u(-14), u(16), NU, { waist: 0.55, at: 0.5, shaft: 0.45, x: 0.9 }),
      stent("stent", ["the 8 to 6 by 40 mm stent", "8–6×40 mm颈动脉支架"], SEAT, NU, { r0: 3.95, r1: 2.75, waist: 0.12, at: 0.62, wide: 0.12, crimp: 0.75, sheath: 1.05, pitch: 2.5, cells: 9, strut: 0.09, x: 0.55, dot: 0.3 }),
    ],
    spots: { tight: carotid.at(u(1)), far: carotid.at(u(40)), below: carotid.at(u(-24)), stent: carotid.at(u(0)), ext: [-8.6, 30, -1] },
  };
};
/* ---------------- the head ---------------- */
const hs = 128, HU = hs / 100, STOP = 0.52, W = new Curve(INTO_M2, 12), LUMP = W.nearest(new Curve(M1, 12).at(0.7)).u, h = (mm: number): number => LUMP + mm / W.length, END = W.nearest(SIPHON[SIPHON.length - 1]).u, NET: V3[] = Array.from({ length: 11 }, (_, i) => W.at(h(-11 + 3 * i)));
const head = (): FieldSpec => {
  const v = brainArteries(HU, { run: "head", stop: STOP, past: () => brainPast, late: () => 0, blush: () => brainPast });
  return {
    ...carm(hs, [26, 8, 0], 0, 0), volumes: [...skull(HU), ...v.volumes], tubes: v.tubes,
    props: [
      NOTHING, passed("mid", ["the 5F support catheter", "5F颅内支撑导管"], "inter", INTO_M2, HU, { to: END - 2 / W.length }), passed("mw", ["the micro wire", "微导丝"], "mwire", INTO_M2, HU, { from: END - 0.03 }), passed("mc", ["the microcatheter", "微导管"], "micro", INTO_M2, HU, { from: END - 0.03, to: h(20) }),
      stent("net", ["the 6 by 30 mm stent retriever", "6.0×30 mm取栓支架"], NET, HU, { net: true, r0: 1.45, r1: 1.2, waist: 0.35, at: 0.36, wide: 0.14, crimp: 0.36, sheath: 0.44, pitch: 3, cells: 4, strut: 0.075, x: 0.75, marks: 3, dot: 0.34 }), passed("push", ["the wire of the retriever", "取栓支架推送杆"], "mwire", INTO_M2, HU, { to: h(-10) }), pulled("haul", ["the retriever with the clot in it", "携带血栓的取栓支架"], "caught", INTO_M2, HU, { from: h(19), to: END - 34 / W.length }),
    ],
    spots: { clot: new Curve(M1, 12).at(0.62), ica: SIPHON[7], aca: [2, 10, 26], mca: [42, 14, -8], far: [54, 36, -16], face: W.at(END) },
  };
};
/** What the net brought out. */
const tray = (): FieldSpec => onGauze(46, [{ id: "clot1", name: ["the clot", "血栓"], kind: "clot", at: [2, 0.4, 1.7], r: [4.6, 1.6, 1.3], seed: 5, rough: 0.5 }, { id: "clot2", name: ["a smaller piece of clot", "血栓碎块"], kind: "clot", at: [13.4, -3.4, 0.9], r: [1.7, 1, 0.8], seed: 9 }], [{ id: "lattice", name: n("the opened retriever", "取栓支架"), model: "angio:stent", at: [0, 0, 0], up: [0, 1, 0], shown: true, args: { table: true, net: true, along: [[-12, -0.6, 1.9], [-4, 0.2, 1.9], [4, 0.6, 1.9], [12, 0, 1.8], [17, -0.8, 1.6]] as V3[], r0: 1.9, r1: 2, crimp: 0.4, pitch: 3.4, cells: 5, strut: 0.15 } }]);
const site = (): FieldSpec => { const g = groin({ vessel: "artery" }); return { ...g, props: [hub("s8", 8, g), hub("out", 8, g, { out: true }), { id: "wireout", model: "cath:wire-out", at: g.enter, dir: g.way, up: [0, 1, 0] }, { id: "pad", name: n("the pressure dressing", "加压敷料"), model: "cath:pad", at: [g.enter[0], g.enter[1] + 4, g.enter[2] + 1.5], size: 46 }] }; };
/** Stretching the bulb slows the heart and drops the pressure for a moment. */
const reflex = (t: Theatre, k: number): void => t.body.add({ id: "sinus", hr: 1 - 0.38 * k, svr: 1 - 0.2 * k, on: 2, last: 14, off: 12 });
op({
  num: 4, field: site, also: { neck, head, tray }, start: (t) => { begin(t); neckPast = 0.12; brainPast = 0; },
  steps: {
    "femoral-access": [
      { do: "hold", at: "pulse", tool: "ultrasound", s: 1.4, of: n("the groin: the artery beats and will not flatten. After alteplase it must be one clean needle", "腹股沟：股动脉搏动、不可压瘪。溶栓后力求一针穿刺成功") }, { do: "drill", tool: "cannula", at: "enter", to: [-4, 6, -17.5], r: 1, vol: "skin", of: n("the front wall of the femoral artery", "股动脉前壁"), then: (t) => t.field.show("wireout") }, { do: "cut", slit: "nick", say: n("A small nick beside the wire", "沿导丝切开皮肤小口") }, { do: "place", prop: "s8", first: (t) => gone(t, "wireout"), say: n("Slip the 8F sheath in over the wire", "沿导丝置入8F鞘管") },
    ],
    "long-sheath": [
      { do: "thread", in: "neck", prop: "guide", route: "carotid", to: 1, say: n("Steer the hydrophilic wire into the left common carotid, and stop short of the fork", "亲水导丝选入左颈总动脉，止于分叉以下") }, { do: "thread", prop: "long", tool: "catheter", route: "carotid", to: 1, say: n("Change the short sheath for the 8F long sheath over the wire, and follow until its mark lies below the fork", "沿导丝将短鞘更换为8F长鞘，跟进至左颈总动脉远端") },
      dye("neck", 8, n("the fork of the left carotid, bone taken away", "左颈动脉分叉（减影）"), { sub: true, first: (t) => gone(t, "guide") }), { do: "look", spots: ["tight", "far"], s: 0.9, of: n("the start of the internal carotid: a thin line of dye, and hardly any flow beyond", "颈内动脉起始部：次全闭塞，仅细线样显影，远端血流极慢") },
    ],
    predilate: [
      { do: "thread", prop: "mw", route: "carotid", to: 1, say: n("Pass the fine wire through the narrow channel and on up the internal carotid", "微导丝通过狭窄段，送至颈内动脉远端") }, { do: "inflate", prop: "b2", label: n("Pressure", "压力"), unit: "atm", ok: [6, 8], max: 13, s: 1.8, first: (t) => t.field.show("b2"), then: (t) => { gone(t, "b2"); turnTo(t, "ica", "ica1"); neckPast = 0.55; }, say: n("Open the 2 by 15 mm balloon just enough to let the catheters by", "2.0×15 mm球囊扩张，开辟通道即可") },
    ],
    intermediate: [
      { do: "thread", prop: "mid", tool: "catheter", route: "carotid", to: 1, say: n("Take the 5F support catheter through the opened channel", "5F颅内支撑导管通过扩张后的通道") }, { do: "thread", in: "head", prop: "mid", tool: "catheter", route: "siphon", to: 1, say: n("On through the bends in the skull base to the end of the internal carotid", "继续通过颅底虹吸段，到达颈内动脉末端") },
      dye("head", 5, n("the brain arteries from in front", "颅内动脉正位（减影）"), { sub: true }), { do: "look", spots: ["clot", "aca"], s: 0.9, of: n("the middle cerebral artery cut off in M1, while the anterior cerebral artery fills", "左大脑中动脉M1段截断，大脑前动脉显影") },
    ],
    retriever: [
      { do: "thread", prop: "mw", route: "m1", to: 1, first: (t) => roadmap(t, true), say: n("On the roadmap, slide the micro wire past the clot, tip curled, into M2", "路图引导下，微导丝越过血栓进入M2段") }, { do: "thread", prop: "mc", tool: "catheter", route: "m1", to: 1, say: n("Follow with the microcatheter beyond the clot", "微导管跟进越过血栓"), then: (t) => gone(t, "mw") },
      { do: "deploy", prop: "net", tool: "handle", s: 3.4, first: (t) => { gone(t, "mc"); shownAt(t, ["push"]); }, then: (t) => { brainPast = 0.4; }, say: n("Line the 6 by 30 mm retriever up across the clot and unsheathe it. The far end opens first", "6.0×30 mm取栓支架跨越血栓定位，回撤微导管释放，远端先张开") }, { do: "hold", at: "clot", tool: "handle", s: 3, reads: { label: n("Held", "静置"), from: 0, to: 5, unit: "min", digits: 0 }, of: n("the net where it is, while it grows into the clot", "静置数分钟，使支架与血栓充分嵌合") },
    ],
    thrombectomy: [
      { do: "hold", at: "face", tool: "suction", s: 2, first: (t) => roadmap(t, false), of: n("the suction on the support catheter: no blood comes back, so it is on the clot", "支撑导管持续负压抽吸：无血液回流，提示已接触血栓") }, { do: "thread", prop: "haul", tool: "handle", route: "m1", to: 1, first: (t) => gone(t, "net", "push"), then: (t) => gone(t, "haul"), say: n("Draw net and clot back into the catheter, slowly, with the suction on", "持续抽吸下缓慢将支架与血栓一并回拉入导管") },
      { do: "look", in: "tray", spots: ["clot1", "clot2"], s: 0.9, of: n("the net on the gauze: the clot, whole, in one pass", "纱布上的取栓支架：一次取出完整血栓") }, dye("head", 6, n("the brain arteries again", "再次颅内动脉造影"), { in: "head", sub: true, first: (t) => { brainPast = 1; gone(t, "m1", "m1b"); t.field.show("m1open"); } }), { do: "look", spots: ["clot", "mca", "far"], s: 0.7, of: n("the middle cerebral artery, open to its last twigs", "左大脑中动脉完全再通，远端分支显影良好") },
    ],
    protection: [
      dye("neck", 8, n("back to the neck: the internal carotid is still badly narrowed, and flow beyond is slow", "返回颈部：颈内动脉起始部仍重度狭窄，远端血流缓慢"), { in: "neck", sub: true, first: (t) => { gone(t, "mid", "mw"); neckPast = 0.45; } }), { do: "thread", prop: "fwire", route: "carotid", to: 1, say: n("Pass the filter on its wire through the narrowing, closed", "收拢状态下将保护伞及导丝送过狭窄段") }, { do: "deploy", prop: "filter", tool: "handle", s: 2, say: n("Open the 6 mm SpiderFX in a straight stretch well above the narrowing, its mouth to the flow", "在狭窄远端颈内动脉平直段张开6.0 mm SpiderFX保护伞，开口迎向血流") },
    ],
    stenting: [
      { do: "inflate", prop: "b5", label: n("Pressure", "压力"), unit: "atm", ok: [6, 8], max: 13, s: 2, first: (t) => { t.field.show("b5"); reflex(t, 1); }, then: (t) => gone(t, "b5"), say: n("One quick inflation of the 5 by 30 mm balloon. Watch the heart rate: the bulb is being stretched", "5.0×30 mm球囊短暂扩张一次，注意颈动脉窦反射引起的心率、血压下降") },
      { do: "deploy", prop: "stent", tool: "handle", s: 3.4, then: (t) => { turnTo(t, "ica1", "ica2"); neckPast = 1; reflex(t, 0.4); }, say: n("Bring the 8 to 6 by 40 mm stent over the filter wire, across the fork, and release it from above down", "沿保护伞导丝送入8–6×40 mm支架，跨越分叉，自远端向近端释放") }, dye("neck", 8, n("the stent and the vessel beyond it", "支架及远端颈内动脉"), { sub: true }), { do: "look", spots: ["stent", "far", "ext"], s: 0.6, of: n("the stent open and flat on the wall, the way beyond clear, the outer branch still filling", "支架膨胀良好、贴壁满意，远端通畅，颈外动脉显影") },
      { do: "thread", prop: "cap", tool: "catheter", route: "carotid", to: 1, say: n("Slide the retrieval sheath up over the filter", "送入回收鞘套收保护伞") }, { do: "thread", prop: "fout", tool: "catheter", route: "carotid", to: 1, first: (t) => gone(t, "cap", "filter", "fwire"), then: (t) => gone(t, "fout"), say: n("Bring it down through the stent without catching an edge", "经支架内平稳撤出，避免勾挂支架") },
    ],
    closure: [
      dye("neck", 8, n("the neck, one last time", "颈部最后造影"), { sub: true }), dye("head", 7, n("and the head: every branch fills at once", "颅内血流：各级分支即刻显影"), { in: "head", sub: true }), reads("mca", n("flow into the last branches", "前向血流分级"), n("TICI", "TICI"), 0, 3, "", 0),
      { do: "thread", in: "main", prop: "out", tool: "hand", route: "out", to: 1, first: (t) => gone(t, "s8"), then: (t) => gone(t, "out"), say: n("Take the 8F long sheath out", "撤出8F长鞘") }, { do: "stitch", slit: "nick", n: 2, say: n("Tie a deep figure-of-eight stitch over the puncture", "皮下8字缝合穿刺口") }, { do: "hold", at: "enter", tool: "swab", s: 4, of: n("the groin: press longer than usual, the alteplase is still at work", "穿刺点：溶栓药物仍在作用，延长压迫") }, { do: "place", prop: "pad" },
    ],
  },
  hazards: { "stent-without-filter": { notes: ["malposition"] } },
  synthetic: ["right groin for the puncture, and how it was closed", "the short sheath changed for the long one over the wire", "contrast volumes and balloon pressures", "the retriever left in place about five minutes before it is drawn", "the projections: neck from the side, head from in front", "the brief slowing of the heart when the bulb was stretched", "the size and look of the clot", "the course of this patient's arteries"],
});
