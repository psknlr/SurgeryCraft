/** 072 · A tear in the arch with an artery to the brain rising beside it: the neck first, a graft from carotid to subclavian and the stray vertebral moved on to the carotid; then a stent graft through the groin, and coils from the wrist to shut the last way in. */
import type { FieldSpec, PropSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { noise3 } from "../core/noise.ts";
import { blend, capsule, cut, ellipsoid, grow, rough, tube, union } from "../core/sdf.ts";
import { add, Curve, smooth, type V3 } from "../core/vec.ts";
import { art, begin, dye, leaveVein, pool, stent, thorax, veinSite } from "../fields/angio.ts";
import { AORTA, gone, hub, kind, passed, wrist } from "../fields/cath.ts";
import { laid } from "../fields/lap.ts";
import { lay, mop, wrap } from "../fields/lap2.ts";
import { tieCut } from "../fields/organs.ts";
import { endToSide, hide, neckOpen, patchy, pour, tangle } from "../fields/scopes.ts";
import { n, op } from "./book.ts";

/* ---------------- above the left collar bone: head up, the shoulder at the right ---------------- */
const CCA: V3[] = [[-36, -72, -38], [-34, -40, -31], [-32, -10, -27], [-31, 20, -26], [-30, 72, -30]], SUB: V3[] = [[-10, -72, -52], [-1, -40, -41], [13, -20, -33], [32, -15, -31], [58, -22, -33], [98, -38, -42]], VERT: V3[] = [[-23, -72, -48], [-19, -36, -37], [-16, -6, -33], [-16, 18, -35], [-19, 44, -41], [-22, 72, -50]];
const MOVED: V3[] = [[-30, -9, -25], [-24, -6, -23.5], [-18, 3, -27], [-16, 18, -34], [-19, 44, -41], [-22, 72, -50]], IJV: V3[] = [[-52, -72, -34], [-50, -30, -28], [-49, 10, -26], [-48, 72, -30]], TRUNK: V3[] = [[16, -17, -31], [13, 0, -27], [8, 16, -28], [2, 32, -33]], PHREN: V3[] = [[30, 52, -34], [24, 30, -26], [17, 8, -23.4], [8, -12, -25], [2, -34, -34]], GRAFT: V3[] = [[30, -14, -29], [29, -4, -20], [20, 12, -14.5], [2, 21, -14], [-18, 22, -17], [-31, 20, -24]];
const plexus: V3[][] = [[[46, 52, -44], [58, 18, -39], [76, -14, -38], [98, -34, -42]], [[56, 56, -46], [70, 24, -41], [98, -14, -42]]];
function above(): FieldSpec {
  const f = neckOpen({ w: 142, h: 92, size: 118, see: 128, target: [2, 0, -20], floor: -48 }), vessels = union(tube(CCA, 4.5), tube(SUB, 5.6), tube(VERT, 2.8), tube(IJV, 6.6), tube(TRUNK, 2)), cords = union(tube(PHREN, 1.2), ...plexus.map((q) => tube(q, 2.8))), scalene = rough(blend(5, capsule([20, 0, -34], [34, 66, -42], 7, 10), capsule([20, 0, -34], [14, -10, -32], 5)), 0.8, 12, 3);
  const over = union(vessels, cords, scalene, grow(f.ground, 0)), w = wrap(over, [-66, -44], [74, 46], 22, { step: 2.8, thick: 3, lift: 0.8, soft: 5 }), lump = rough(rough(blend(6, ellipsoid([14, 6, -20], [38, 24, 9]), ellipsoid([44, -4, -24], [26, 20, 8]), ellipsoid([-10, -14, -22], [20, 17, 8])), 2.6, 11, 5), 1.2, 5, 2), pad = cut(lump, union(grow(over, 0.4), grow(w.solid, 0.2)));
  const t = (id: string, name: [string, string], kindOf: string, pts: V3[], r: TubeSpec["r"], flow: TubeSpec["flow"], more: Partial<TubeSpec> = {}): TubeSpec => ({ id, name: n(...name), kind: kindOf, pts, r, flow, critical: true, moves: 0.35, ...more }), cl = (id: string, name: [string, string], c: V3[], u: number, r: number, size: number): PropSpec => { const k = new Curve(c, 8), g = k.tangent(u); return { id, name: n(...name), model: "bulldog", at: add(k.at(u), [0, 0, r]), dir: [0, -0.1, 1], up: [g[1], -g[0], 0], size }; };
  return {
    ...f.frame,
    volumes: [
      f.wall, f.floor, { id: "scalene", name: n("the front scalene muscle", "前斜角肌"), solid: scalene, lo: [4, -18, -56], hi: [48, 68, -20], h: 1.1, moves: 0.35, still: true, fibre: [0.2, 1, 0], layers: [{ kind: "sheathing", in: (_x, y, z) => Math.max(8 - y - 8 * noise3(z / 4, y / 9, 2), -99) }, { kind: "muscle" }] },
      { id: "film", name: n("the deep fascia over the vessels", "血管表面深筋膜"), solid: cut(w.solid, grow(f.ground, -1)), lo: [-66, -44, -50], hi: [74, 46, -8], h: 1.15, moves: 0.35, loose: true, layers: [{ kind: "sc-lardy", in: patchy(10, 0.02, 5) }, { kind: "sc-sheath" }] }, { id: "pad", name: n("the fat pad above the collar bone", "锁骨上脂肪垫"), solid: pad, lo: [-34, -36, -38], hi: [74, 34, -6], h: 1.2, moves: 0.4, loose: true, layers: [{ kind: "nodes", in: rough(ellipsoid([22, 12, -14], [9, 6, 6]), 2, 5, 3) }, { kind: "sc-lardy" }] },
    ],
    tubes: [
      t("cca", ["the left common carotid artery", "左颈总动脉"], "sc-carotid", CCA, 4.2, "artery"), t("sub", ["the left subclavian artery", "左锁骨下动脉"], "sc-carotid", SUB, (u) => 5.4 - 0.7 * u, "artery"), t("vert", ["the left vertebral artery, straight from the arch", "左椎动脉（直接起自主动脉弓）"], "sc-carotid", VERT, 2.5, "artery"), t("moved", ["the vertebral artery on the carotid", "转位后的左椎动脉"], "sc-carotid", MOVED, (u) => 2.5 + 0.7 * smooth(0.14, 0.02, u), "artery", { hidden: true }),
      t("graft", ["the 8 mm graft", "8 mm人工血管"], "sc-ptfe", GRAFT, (u) => 4 + 0.7 * smooth(0.08, 0.01, Math.min(u, 1 - u)), "artery", { hidden: true, critical: false }), t("ijv", ["the internal jugular vein", "颈内静脉"], "sc-jugular", IJV, 6.2, "vein"), t("trunk", ["the thyrocervical trunk", "甲状颈干"], "sc-carotid", TRUNK, 1.7, "artery", { critical: false }), t("phrenic", ["the phrenic nerve", "膈神经"], "nerve", PHREN, 1, undefined), ...plexus.map((q, i) => t(`plex${i}`, ["the brachial plexus", "臂丛"], "nerve", q, 2.5, undefined)),
    ],
    regions: { pad: { in: "pad", region: () => -9, lo: [-34, -36, -38], hi: [74, 34, -6], name: n("the fat pad above the collar bone", "锁骨上脂肪垫") }, film: { in: "film", region: () => -9, lo: [-66, -46, -50], hi: [74, 46, -8], name: n("the fascia over the vessels", "血管表面筋膜") } },
    props: [
      f.gear, cl("s1", ["a clamp on the subclavian", "锁骨下动脉阻断钳"], SUB, 0.36, 5, 26), cl("s2", ["a clamp on the subclavian", "锁骨下动脉阻断钳"], SUB, 0.68, 4.8, 26), cl("c1", ["a clamp on the carotid", "颈总动脉阻断钳"], CCA, 0.52, 4.2, 24), cl("c2", ["a clamp on the carotid", "颈总动脉阻断钳"], CCA, 0.76, 4.2, 24), cl("v1", ["a clamp on the vertebral", "椎动脉阻断夹"], VERT, 0.78, 2.5, 15), cl("c0", ["the clamp low on the carotid", "颈总动脉低位阻断钳"], CCA, 0.26, 4.2, 24), cl("c3", ["the clamp below the graft", "人工血管近侧颈总动脉阻断钳"], CCA, 0.53, 4.2, 24),
      laid("drain", ["the drain", "引流管"], "line", 2.1, [[-12, 30, -26], [24, 26, -20], [54, 8, -18], [78, -16, -6], [100, -34, 8]], { mat: "white" }),
    ],
    spots: { sub: [30, -15, -26], cca: [-31, 14, -22], vert: [-16, -4, -30], phren: [18, 10, -22], graftAt: [2, 21, -10], bed: [6, 0, -30] }, lo: [-80, -54, -54], hi: [82, 54, 10],
  };
}
const low = (): FieldSpec => endToSide({ r: [5.4, 4.2], kinds: ["sc-carotid", "sc-ptfe"], lean: [-0.35, 0.62, 0.7] }), high = (): FieldSpec => endToSide({ r: [4.4, 4.2], kinds: ["sc-carotid", "sc-ptfe"], lean: [0.4, 0.6, 0.7] });
const small = (): FieldSpec => endToSide({ r: [4.4, 2.8], kinds: ["sc-carotid", "sc-carotid"], lean: [0.45, 0.62, 0.64], size: 44, props: [{ id: "flow", name: n("a flush of blood", "放血冲洗"), model: "sc-spurt", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 0.4, args: { along: [[4.4, -2.4, 2.4], [6, -5, 3.4], [7.4, -8, 0], [8, -10, -8]] as V3[] } }] });
const top = (x: number, y: number): number => { const clav = (1 - smooth(62, 100, Math.abs(x))) * Math.exp(-(((y + 34 - 0.0016 * x * x + 0.05 * x) / 9) ** 2)), scm = Math.exp(-(((x + 30 - 0.52 * (y + 20)) / 12) ** 2)) * smooth(-34, -8, y); return 6 - 0.0011 * (x + 20) ** 2 * (x > -20 ? 1 : 0.7) + 7 * clav + 5 * scm - 5 * Math.exp(-(((x - 14) / 24) ** 2) - (((y + 8) / 17) ** 2)) + 0.05 * (30 - y) - 0.0009 * y * y; };
const skin = (): FieldSpec => hide({ top, path: [[-34, -17], [-18, -20], [0, -21.5], [18, -21], [36, -18], [50, -13]], name: ["the curved cut above the left collar bone", "左锁骨上弧形切口"], w: 236, h: 164, size: 170, max: 40, depth: 13, fat: 8, props: [laid("tail", ["the drain", "引流管"], "line", 2, [[56, -14, 4], [62, -16, 12], [78, -26, 12], [96, -44, 2]], { mat: "white" })] });
/* ---------------- on the screen: turned to the left, so that the arch lies open ---------------- */
const SIZE = 236, U = SIZE / 100;
kind("sc-mpa4", { a: 0, b: Infinity, r: 0.75, x: 0.5 }, { a: 0.3, b: 1.6, r: 0.85, x: 1.1 }); kind("sc-tevar", { a: 0, b: 16, r: 0.8, to: 3.4, x: 0.5 }, { a: 16, b: Infinity, r: 3.7, x: 0.34 }, { a: 16, b: 18, r: 3.8, x: 1.2 }, { a: 20, b: 150, r: 2.9, x: 0.5 }, { a: 20, b: 150, r: 3.0, x: 0.42, ring: 9 }); kind("sc-coilwire", { a: 0, b: Infinity, r: 0.42, x: 1.5 });
const A = new Curve(AORTA, 12), uAt = (p: V3): number => A.nearest(p).u, LC: V3[] = [[5, 88, -18], [6, 104, -16], [8, 128, -12], [10, 152, -10], [12, 184, -10]], LS: V3[] = [[20, 86, -34], [23, 102, -30], [32, 118, -20], [46, 126, -6], [62, 124, 6], [82, 116, 16], [108, 104, 20], [132, 92, 22], [160, 78, 22]], IN: V3[] = [[-8, 82, -6], [-14, 100, 0], [-24, 114, 4], [-34, 126, 8]], RC: V3[] = [[-24, 114, 4], [-22, 134, 0], [-20, 184, -2]], RS: V3[] = [[-24, 114, 4], [-44, 124, 6], [-76, 116, 14], [-116, 100, 20]], VB: V3[] = [[8, 121, -13], [12, 123, -20], [17, 130, -28], [19, 152, -30], [20, 184, -28]], BY: V3[] = [[42, 125, -9], [36, 136, -6], [24, 140, -6], [14, 138, -8], [9, 135, -12]];
const UPFEM: V3[] = [...[...AORTA].reverse().slice(0, 11)], PIG: V3[] = [...UPFEM, [-9, 47, 8], [-14, 40, 8], [-19, 44, 8], [-17, 50, 8]], LAND = uAt([9, 90, -22]), BACK: V3[] = Array.from({ length: 16 }, (_, i) => A.at(Math.min(0.98, LAND + 0.40) - (i / 15) * 0.40)), RAD: V3[] = [...LS].reverse(), SEAT: V3 = [24.5, 106, -28];
let past = 0, blocked = 0;
function arch(): FieldSpec {
  const c = thorax({ size: SIZE, target: [10, 62, -22], lao: 48, big: 0.98, y0: -80, y1: 190, beats: 3 }), wide = (u: number): number => 15.5 - 2.6 * smooth(0.45, 0.7, u) - 1 * smooth(0.7, 1, u), falseWay: V3[] = [[30, 88, -38], [38, 70, -52], [39, 40, -57], [36, 0, -59], [32, -50, -59], [26, -100, -56]];
  const lumen = tube(AORTA.slice(1, 13), (u) => wide(u) - 4.6 * smooth(0.46, 0.6, u)), sac = cut(tube(falseWay, (u) => 9.5 * Math.min(1, 0.5 + u * 5) - 2 * u), grow(lumen, 1.6)), D = (p: V3[], run: string, d: number, r: TubeSpec["r"], id: string, name: [string, string], x = 1.5, when?: () => number): TubeSpec => art(id, name, p, r, { run, delay: d, x, tau: 1.7, when });
  return {
    ...c, volumes: [...c.volumes, pool("aorta", ["the true lumen", "真腔"], lumen, [-36, -112, -72], [48, 112, 26], U, { run: "arch", x: 0.42, h: 2.2, amp: 0.4, beats: 1.6, tau: 1.6 }), pool("false", ["the false lumen", "假腔"], sac, [16, -112, -74], [54, 100, -26], U, { run: "arch", delay: 0.7, x: 0.3, h: 2, amp: 0.6, tau: 3.2, when: () => 1 - past }), pool("tear", ["the tear, 5 mm from the left subclavian", "破口（距左锁骨下动脉开口约5 mm）"], ellipsoid([28, 84, -40], [5, 4, 4]), [20, 78, -48], [36, 91, -32], U, { run: "arch", delay: 0.35, x: 1.2, h: 1, tau: 2.2, when: () => 1 - past })],
    tubes: [
      D(LC, "arch", 0.35, 4, "lcca", ["the left common carotid artery", "左颈总动脉"]), D(IN, "arch", 0.3, 6.2, "innom", ["the brachiocephalic trunk", "头臂干"], 1.2), D(RC, "arch", 0.45, 3.8, "rcca", ["the right common carotid artery", "右颈总动脉"]), D(RS, "arch", 0.5, 4.2, "rsub", ["the right subclavian artery", "右锁骨下动脉"]),
      D(LS.slice(0, 4), "arch", 0.4, 4.8, "lsa0", ["the root of the left subclavian", "左锁骨下动脉起始段"], 1.4, () => 1 - past * 0.86 - blocked * 0.13), D(LS.slice(3), "arch,arm", 0.85, 4.4, "lsa", ["the left subclavian artery", "左锁骨下动脉"], 1.4), D(BY, "arch", 0.7, 4, "bypass", ["the graft", "人工血管"], 1.6), D(VB, "arch", 0.75, 2.4, "vertebral", ["the left vertebral artery, now off the carotid", "转位后的左椎动脉"], 1.6), D(LS.slice(0, 4), "arm", 0.1, 4.8, "lsaback", ["the root of the left subclavian, filled from the arm", "左锁骨下动脉起始段（逆行显影）"], 1.5, () => 1 - blocked),
    ],
    props: [
      ...c.props, passed("wire", ["the standard wire", "普通导丝"], "wire", PIG, U), passed("pig", ["the pigtail in the ascending aorta", "升主动脉内猪尾导管"], "pigtail", PIG, U), passed("stiffw", ["the stiff wire", "超硬导丝"], "stiff", PIG, U), passed("system", ["the stent graft in its sheath", "胸主动脉支架输送系统"], "sc-tevar", UPFEM, U, { to: new Curve(UPFEM, 12).nearest([4, 90, -16]).u }),
      stent("graft", ["the stent graft", "胸主动脉覆膜支架"], BACK, U, { r0: 13.4, r1: 15.4, crimp: 2.9, sheath: 3.7, pitch: 11, cells: 6, strut: 0.34, x: 1.0, dot: 0.7, marks: 4 }), passed("mpa", ["the 4F MPA catheter from the left wrist", "经左桡动脉4F MPA导管"], "sc-mpa4", [...RAD.slice(0, 7), [25, 110, -27]], U),
      ...[0, 1, 2].map((i) => passed(`coil${i}`, ["a coil", "弹簧圈"], "sc-coilwire", tangle(add(SEAT, [i * 0.8, i * 3.6 - 6, i * 1.6 - 2]), 4.0 - 0.4 * i, [1.6, 7, 2.6], 6 - i, i + 2), U)),
    ],
    spots: { ascending: [-14, 50, 6], tear: [28, 84, -40], land: A.at(LAND), origin: [22, 98, -31], vertAt: [18, 136, -29], bridge: [24, 140, -6], leak: [30, 74, -48] },
  };
}
const armSite = (): FieldSpec => wrist({ props: (g) => [hub("s4", 5, g as never), hub("out", 5, g as never, { out: true }), { id: "pad", name: n("the pressure band", "桡动脉压迫敷料"), model: "cath:pad", at: [g.enter[0], g.enter[1] + 2, g.enter[2] + 1.2], size: 26 }] });
const lost = (ml: number) => (t: Theatre): void => { t.body.lose(ml); }, th = (prop: string, route: string, en: string, zh: string, tool = "catheter", o: { in?: string; first?: (t: Theatre) => void; then?: (t: Theatre) => void } = {}): Goal => ({ do: "thread", ...(o.in ? { in: o.in } : {}), prop, tool, route, to: 1, say: n(en, zh), first: o.first, then: o.then });
op({
  num: 72, field: above, also: { skin, low, high, small, groin: veinSite(8, { artery: true }), arch, wrist: armSite }, start: (t) => { begin(t); past = blocked = 0; },
  steps: {
    "neck-exposure": [
      { do: "cut", in: "skin", slit: "wound", to: 4, say: n("A curved cut two fingers above the left collar bone", "左锁骨上约两横指处作弧形切口") }, { do: "cut", slit: "wound", tool: "bovie", say: n("Through platysma and the outer head of the sternomastoid", "切开颈阔肌及胸锁乳突肌锁骨头"), then: lost(8) }, { do: "seal" }, { do: "open", slit: "wound" },
      { do: "clear", in: "main", region: "pad", tool: "peanut", share: 0.62, say: n("Push the fat pad up and outwards", "将锁骨上脂肪垫向外上方推开"), then: lost(6) }, { do: "clear", region: "film", tool: "peanut", share: 0.7, say: n("Open the fascia over the vessels, and bare the subclavian and the common carotid", "分开血管表面筋膜，显露左锁骨下动脉与左颈总动脉") },
      { do: "look", spots: ["phren", "sub", "cca"], s: 0.8, say: n("The phrenic nerve on its muscle, the subclavian below, the carotid towards the windpipe", "前斜角肌表面为膈神经；下方为锁骨下动脉，内侧为颈总动脉") },
    ],
    "vertebral-mobilisation": [{ do: "hold", at: "vert", tool: "dissector", s: 2, of: n("the stray vertebral artery, thin and pale, rising straight from the arch between the two. Free it all round", "直接起自主动脉弓的迷走左椎动脉：位于两动脉之间，仔细环形游离") }, { do: "look", spots: ["vert"], s: 0.8, say: n("It reaches the carotid without pull", "长度足以无张力到达颈总动脉") }],
    "carotid-subclavian-bypass": [
      { do: "press", label: n("Heparin into a vein", "静脉推注肝素，全身肝素化"), cue: "click" }, { do: "dial", label: n("minutes to wait before any clamp", "阻断前等待时间"), unit: "min", min: 0, max: 8, step: 1, start: 0, ok: [3, 5] },
      { do: "clip", tube: "sub", at: [0.36, 0.68], kind: "clamp", tool: "vessel-clamp", say: n("Clamp the subclavian on both sides", "阻断左锁骨下动脉近、远端"), then: (t) => lay(t, "s1", "s2") }, { do: "stitch", in: "low", slit: "ring", n: 8, say: n("Sew the 8 mm graft, cut on the slant, to the side of the subclavian", "8 mm人工血管修剪斜面，与左锁骨下动脉端侧吻合") }, { do: "stitch", slit: "last", n: 4, say: n("Round the toe and tie", "完成吻合并打结") },
      { do: "clip", in: "main", tube: "cca", at: [0.52, 0.76], kind: "clamp", tool: "vessel-clamp", say: n("Now the carotid, for as short a time as you can", "阻断左颈总动脉，尽量缩短时间"), then: (t) => lay(t, "c1", "c2") }, { do: "stitch", in: "high", slit: "ring", n: 8, say: n("The other end of the graft to the side of the carotid", "人工血管另一端与左颈总动脉端侧吻合") }, { do: "wash", at: "gap", ml: 20, of: n("heparin saline into the graft: no air left", "肝素盐水冲洗管腔，排尽气体") }, { do: "stitch", slit: "last", n: 4 },
      { do: "unclamp", in: "main", tube: "sub", first: (t) => { t.field.show("graft"); mop(t); }, then: (t) => gone(t, "s1", "s2"), say: n("Subclavian open: the graft fills", "开放锁骨下动脉，人工血管充盈") }, { do: "unclamp", tube: "cca", then: (t) => { gone(t, "c1", "c2"); lost(20)(t); }, say: n("Then the carotid", "再开放颈总动脉") },
      { do: "hold", at: "graftAt", tool: "sc-doppler", s: 1.3, of: n("the graft: a good pulse", "人工血管：搏动良好") },
    ],
    "vertebral-transposition": [
      { do: "clip", tube: "vert", at: [0.78], kind: "clamp", tool: "vessel-clamp", say: n("Clamp the vertebral high up", "于远端阻断左椎动脉"), then: (t) => lay(t, "v1") }, ...tieCut("vert", 0.3, 0.38, { say: n("Tie its stump low down, twice", "近端残端双重结扎") }).slice(0, 1), { do: "divide", tube: "vert", at: 0.46, first: (t) => t.field.close("vert", 0.52, "burnt"), say: n("Divide it above the ties", "于结扎线远侧离断") },
      { do: "clip", tube: "cca", at: [0.26, 0.53], kind: "clamp", tool: "vessel-clamp", say: n("Clamp the carotid below the graft. The brain is fed the other way: subclavian, graft, carotid", "于人工血管吻合口近侧阻断颈总动脉；血流经锁骨下动脉、人工血管供应颈总动脉远端"), then: (t) => lay(t, "c0", "c3") },
      { do: "stitch", in: "small", slit: "ring", n: 8, say: n("Sew the vertebral to the side of the carotid, very fine bites", "左椎动脉与左颈总动脉端侧吻合，细密缝合") }, { do: "look", spots: ["gap"], s: 0.9, first: (t) => pour(t, "flow"), then: (t) => t.field.show("flow", false), say: n("Flush it before the last stitches", "最后数针前放血冲洗、排气") }, { do: "stitch", slit: "last", n: 3 },
      { do: "unclamp", in: "main", tube: "cca", first: (t) => { t.field.trim("vert", 0, 0.42); const q = t.field.tubes.get("vert")!.closures; for (let i = q.length - 1; i >= 0; i--) if (q[i].u > 0.42) q.splice(i, 1); t.field.show("moved"); gone(t, "v1"); mop(t); }, then: (t) => { gone(t, "c0", "c3"); lost(15)(t); }, say: n("Clamps off: the carotid was shut for 10 minutes", "开放颈总动脉，缺血时间10 min") }, { do: "hold", at: "vert", tool: "sc-doppler", s: 1.4, of: n("the vertebral artery, on its new root", "转位后的左椎动脉：血流良好") },
    ],
    "femoral-access": [
      { do: "hold", in: "groin", at: "pulse", tool: "ultrasound", s: 1.4, of: n("the right groin: the artery beats and will not flatten", "右侧腹股沟：股动脉搏动、不可压瘪") }, { do: "drill", tool: "cannula", at: "enter", to: [-4, 6, -17.5], r: 1, vol: "skin", of: n("the front wall of the right femoral artery", "右股动脉前壁"), then: (t) => t.field.show("wireout") }, { do: "cut", slit: "nick", say: n("Nick the skin beside the wire", "沿导丝切开皮肤小口") }, { do: "place", prop: "s", first: (t) => t.field.show("wireout", false), say: n("Slip the sheath in over the wire", "沿导丝置入动脉鞘") },
      th("wire", "aorta", "Send the soft wire up through the true lumen and round the arch", "普通导丝经真腔上行，越过主动脉弓", "guidewire", { in: "arch" }), th("pig", "aorta", "Follow it with the pigtail to the ascending aorta", "沿导丝送入猪尾导管至升主动脉", "catheter", { then: (t) => gone(t, "wire") }),
      dye("arch", 20, n("the arch: the tear lies about 5 mm from the left subclavian. The false lumen fills late. Graft and vertebral are open", "主动脉弓：破口距左锁骨下动脉开口约5 mm，假腔延迟显影；人工血管与左椎动脉通畅"), { sub: true }),
    ],
    tevar: [
      th("stiffw", "aorta", "Change the wire for a stiff one", "更换为超硬导丝", "guidewire", { then: (t) => gone(t, "pig") }), th("system", "aorta", "Bring the stent graft up over it, round to the left common carotid", "沿超硬导丝送入胸主动脉覆膜支架系统至左颈总动脉水平", "catheter"),
      { do: "hold", at: "land", tool: "probe", s: 1.6, of: n("the leading end of the graft: it must sit at the back edge of the left common carotid, not over it", "支架近端：对准左颈总动脉开口后缘，不可覆盖其开口") }, { do: "dial", label: n("pressure while it opens, systolic", "释放时控制收缩压"), unit: "mmHg", min: 70, max: 160, step: 10, start: 130, ok: [90, 100] },
      { do: "deploy", prop: "graft", tool: "handle", s: 3.6, first: (t) => gone(t, "system"), then: () => { past = 1; }, say: n("Draw the sheath back and let it open from the arch downwards", "回撤外鞘，自弓部向远端释放支架") },
    ],
    "subclavian-coils": [
      { do: "drill", in: "wrist", tool: "cannula", at: "enter", to: "into", r: 0.7, vol: "skin", of: n("the left radial artery", "左桡动脉") }, { do: "place", prop: "s4" }, th("mpa", "aorta", "Pass the 4F MPA from the wrist down to the root of the left subclavian", "4F MPA导管经左桡动脉送至左锁骨下动脉起始部", "catheter", { in: "arch" }), dye("arm", 6, n("a small run from the arm: the root is open behind the graft", "经上肢小剂量造影：左锁骨下动脉起始段仍开放"), { sub: true }),
      ...[0, 1, 2].map((i): Goal => ({ do: "deploy", prop: `coil${i}`, tool: "guidewire", s: 1.7, say: n(["Push out the first coil. It curls against the wall", "The second, inside the first", "The third, to fill what is left"][i], ["推送第一枚弹簧圈，沿管壁成篮", "第二枚填入其中", "第三枚致密填塞"][i]), ...(i === 2 ? { then: (t: Theatre) => { blocked = 1; gone(t, "mpa"); } } : {}) })),
    ],
    "completion-angiography": [
      th("pig", "aorta", "Put the pigtail back in the ascending aorta", "再次送入猪尾导管至升主动脉", "catheter", { first: (t) => { gone(t, "stiffw"); const p = t.field.props.get("pig")!; p.phase = p.goalPhase = 0; } }), dye("arch", 20, n("the last run: the tear is shut off, nothing fills behind the stent", "复查造影：破口隔绝良好，假腔不再显影"), { sub: true }),
      { do: "look", spots: ["leak", "bridge", "vertAt"], s: 0.9, say: n("No leak. The graft is open, and the left vertebral fills well from the carotid", "无明显内漏；人工血管通畅，左椎动脉显影良好") },
    ],
    closure: [
      { do: "dry", in: "main", say: n("Back to the neck: suck it dry and look", "回到颈部：吸净创面检查") }, { do: "look", spots: ["bed", "graftAt"], s: 0.8, say: n("Every join is dry", "各吻合口无渗血") }, { do: "place", prop: "drain", tool: "forceps", tol: 6, say: n("A drain beside the graft", "人工血管旁留置引流管") },
      { do: "stitch", in: "skin", slit: "wound", n: 8, first: (t) => { lay(t, "tail"); t.field.slit("wound").want = 17; }, say: n("Muscle, platysma, then skin", "依次缝合肌层、颈阔肌与皮肤") },
      ...leaveVein({ in: "groin", press: n("the right groin: close the artery and press until it is dry", "右侧股动脉：缝合并压迫至不出血"), pad: n("A pressure dressing on the groin", "腹股沟加压包扎") }),
      { do: "thread", in: "wrist", prop: "out", tool: "hand", route: "out", to: 1, first: (t) => gone(t, "s4"), then: (t) => gone(t, "out"), say: n("Take the sheath out of the wrist", "拔出左桡动脉鞘") }, { do: "hold", at: "enter", tool: "swab", s: 2.4, of: n("the left wrist: press until it is dry", "左腕部：压迫至不出血") }, { do: "place", prop: "pad", say: n("A pressure band", "桡动脉加压包扎") },
    ],
  },
  hazards: { "stent-before-reconstruction": { notes: ["malposition"] }, "clamp-without-heparin": { notes: ["setting"] } },
  synthetic: [
    "3 to 5 minutes between heparin and the first clamp",
    "the fat pad, the scalene muscle and the phrenic nerve as they are met on the way in",
    "subclavian joined first, then the carotid; washes of heparin saline before the last stitches",
    "systolic pressure of 90 to 100 mmHg while the stent graft opens",
    "20 mL and 6 mL of contrast for each run; the size of the stent graft",
    "how the coils pack, a drain, pressure at groin and wrist, and blood loss of about 50 mL",
  ],
});
