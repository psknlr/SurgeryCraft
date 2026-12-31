/** 45 · An eccrine porocarcinoma of the left temple by Mohs technique: a 5 mm margin cut down to the superficial temporal fascia, the bowl of tissue divided, inked and mapped, frozen sections clear, the gap covered with a full-thickness graft. */
import type { FieldSpec } from "../core/field.ts";
import { both, rough, type Sdf } from "../core/sdf.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import type { V3 } from "../core/vec.ts";
import { block, bar, join, put } from "../view/shape.ts";
import { bolster, clean, cloth, donor, down, dressing, inkLine, lashes, look, numeral, oval, ownProp, P, pen, ringPath, skinPiece, strokes, tableTop, temple as T0, under } from "../fields/neck.ts";
import { n, op } from "./book.ts";

const C: [number, number] = [2, 4], RX = 25, RY = 27, FAT = 5.6;
const lump = (x: number, y: number): number => { const q = Math.hypot((x - C[0]) / 12.6, (y - C[1]) / 12.4), k = 10 * Math.sqrt(Math.max(0, 1 - q ** 2.6)); return k > 0 ? k + 1.5 * fbm3(x / 5, y / 5, 3, 3) * Math.min(1, k / 4) : 0; };
const top = (x: number, y: number): number => T0(x, y) + lump(x, y), edge = oval(C[0], C[1], RX, RY, 2.1), wave: Sdf = (x, y) => edge(x, y, 0) + 0.7 * noise3(x * 0.12, y * 0.12, 1);
const sheetL = (sd = 0): FieldSpec["volumes"][number]["layers"] => [{ kind: "nk-poro", in: both(oval(C[0], C[1], 12.6, 12.4), (x, y, z) => T0(x, y) - z - 3.4 - 1.4 * fbm3(x / 5, y / 5, sd, 2)) }, { kind: "nk-flush", in: both(rough(oval(C[0], C[1], 19, 20), 5, 8, 3), down(T0, 1.2)) }, { kind: "nk-skin", in: down(T0, 1.3) }, { kind: "nk-dermis", in: down(T0, 2.4) }, { kind: "nk-fat" }];
function field(): FieldSpec {
  const lids: Sdf = (x, y, z) => Math.max(Math.abs(y + 27.4 + 4.2 * Math.sin(Math.PI * Math.min(1, 0.3 + ((x + 78) / 33) * 0.8)) - 5.4 * Math.max(0, (x + 78) / 33) ** 3) - 0.5, x + 44.6, T0(x, y) - z - 1.4);
  const at = (x: number, y: number, up = 0): V3 => [C[0] + x, C[1] + y, top(C[0] + x, C[1] + y) + up], ring = (k: number, a: number): V3 => at(RX * k * Math.cos(a), RY * k * Math.sin(a));
  const window = oval(0, 0, 92, 72, 4), graftTop = (x: number, y: number): number => T0(x, y) - 1.5 + 0.35 * noise3(x * 0.2, y * 0.2, 4) - 1.1 * Math.exp(-(((edge(x, y, 0) + 1.2) / 1.4) ** 2));
  const deep = (x: number, y: number): number => T0(x, y) - FAT;
  const stfA: V3[] = [[40, -46, 0], [30, -30, 0], [23, -12, 0], [17, 2, 0], [6, 13, 0], [-8, 22, 0], [-26, 36, 0]].map(([x, y]): V3 => [x, y, deep(x, y) - 0.7]), stfB: V3[] = [[18, 0, 0], [19, 14, 0], [24, 30, 0], [30, 52, 0]].map(([x, y]): V3 => [x, y, deep(x, y) - 0.6]), vein: V3[] = [[44, -44, 0], [34, -28, 0], [27, -12, 0], [21, 4, 0], [9, 17, 0], [-4, 27, 0], [-20, 44, 0]].map(([x, y]): V3 => [x, y, deep(x, y) - 0.8]);
  const nerve = (pts: [number, number][]): V3[] => pts.map(([x, y]): V3 => [x, y, deep(x, y) - 3.4]);
  return {
    ...look(118, 126, [-8, -2, -4], 0.06, -0.05),
    volumes: [
      { id: "skin", name: n("the skin and fat of the temple", "颞部皮肤与皮下脂肪"), solid: rough((x, y, z) => Math.max(both(under(top, 0, 30), window)(x, y, z), T0(x, y) - FAT + 0.25 - z, -lids(x, y, z)), 0.12, 5), lo: [-94, -74, -46], hi: [94, 74, 12], h: 1.02, layers: sheetL() },
      { id: "graft", name: n("the full-thickness graft", "全厚皮片"), hidden: true, solid: both(under(graftTop, 0, 2.6), (x, y) => wave(x, y, 0) - 0.5), lo: [C[0] - 28, C[1] - 30, -14], hi: [C[0] + 28, C[1] + 30, 4], h: 0.75, layers: [{ kind: "nk-graft", in: down(graftTop, 1.4) }, { kind: "nk-dermis" }] },
      { id: "fascia", name: n("the superficial temporal fascia", "颞浅筋膜"), solid: both(under(deep, 0, 2), oval(0, 0, 50, 46, 3)), lo: [-52, -48, -22], hi: [54, 50, 0], h: 0.75, critical: true, fibre: [0.5, 1, 0], layers: [{ kind: "nk-stf" }] },
      { id: "temporalis", name: n("the temporalis muscle under its fascia", "颞肌及颞深筋膜"), solid: both(under((x, y) => deep(x, y) - 4.6, 0, 7), oval(0, 0, 50, 46, 3)), lo: [-52, -48, -34], hi: [54, 50, -5], h: 1.6, still: true, critical: true, layers: [{ kind: "nk-fascia", in: down((x, y) => deep(x, y) - 4.6, 1.4) }, { kind: "muscle" }] },
    ],
    tubes: [
      { id: "sta", name: n("the superficial temporal artery", "颞浅动脉"), kind: "nk-artery", pts: stfA, r: (u) => 1.25 - 0.4 * u, flow: "artery", critical: true, moves: 0.8 }, { id: "sta2", name: n("its parietal branch", "颞浅动脉顶支"), kind: "nk-artery", pts: stfB, r: 0.8, flow: "artery", critical: true, moves: 0.8 },
      { id: "stv", name: n("the superficial temporal vein", "颞浅静脉"), kind: "nk-vein", pts: vein, r: 1.25, flow: "vein", critical: true, moves: 0.8 },
      { id: "frontal", name: n("the frontal branch of the facial nerve", "面神经额支"), kind: "nerve", pts: nerve([[30, -46], [10, -30], [-10, -10], [-30, 6], [-50, 20]]), r: 0.7, critical: true, moves: 0.5 },
    ],
    slits: [
      { id: "ring", name: n("the marked margin, 5 mm outside the growth", "肿物外5 mm标记线"), path: ringPath(C[0], C[1], RX, RY, T0, -90, 270, 40), out: [0, 0, 1], depth: FAT - 0.7, max: 3, in: ["skin"], spring: 0.5, thread: "nylon" },
      { id: "rim", name: n("the edge of the graft", "皮片边缘"), path: ringPath(C[0], C[1], RX, RY, T0, -90, 270, 40), out: [0, 0, 1], depth: 1.6, max: 0.5, in: ["graft"], thread: "silk" },
    ],
    margins: [{ id: "bowl", in: "skin", region: edge, lo: [C[0] - 27, C[1] - 29, -16], hi: [C[0] + 27, C[1] + 29, 10], width: 0.8, name: n("the growth with its margin", "肿物及切缘组织"), along: [0.94, 0.72, 0.46, 0.2].flatMap((k, j) => Array.from({ length: [26, 18, 12, 5][j] }, (_, i): V3 => { const a = (i / [26, 18, 12, 5][j]) * 2 * Math.PI, x = C[0] + RX * k * Math.cos(a), y = C[1] + RY * k * Math.sin(a); return [x, y, deep(x, y) + 0.35]; })) }],
    props: [
      lashes(T0),
      { ...inkLine("mark", [...ringPath(C[0], C[1], RX, RY, T0, -90, 270, 40)].map((p): V3 => [p[0], p[1], p[2] + 0.25]), 0.55), shown: false },
      strokes("zones", [0, 1, 2, 3].map((q) => { const a = (q * Math.PI) / 2 + 0.785; return [0.66, 0.8, 0.94, 1.08].map((k): V3 => { const p = ring(k, a); return [p[0], p[1], p[2] + 0.3]; }); }).concat([0, 1, 2, 3].flatMap((q) => numeral(q + 1, ring(1.22, (q * Math.PI) / 2 + 0.785), 3.4))), 0.42),
      dressing("press", ["a pad of gauze", "纱布垫"], T0, C, 78, 74, { lift: 1.5, turn: 0.12 }), { ...bolster("tie", T0, C, 56, 60, { ties: 12, up: 9 }) },
      skinPiece("sheet", ["the full-thickness graft", "全厚皮片"], graftTop, C, (x, y) => wave(C[0] + x, C[1] + y, 0), 36, { thick: 0.6 }),
    ],
    spots: { ...Object.fromEntries(Array.from({ length: 8 }, (_, i) => [`r${i}`, ring(1.0, (i / 8) * 2 * Math.PI)])), ...Object.fromEntries(Array.from({ length: 8 }, (_, i) => [`i${i}`, ring(1.18, (i / 8) * 2 * Math.PI + 0.3)])), ...Object.fromEntries([0, 1, 2, 3].map((q) => [`z${q + 1}`, ring(1.0, (q * Math.PI) / 2 + 0.785)])), test: at(-19, 0), bed: [C[0], C[1], deep(...C)], wide: [C[0], C[1], deep(...C)], top: at(0, 0), artery: stfA[3], mid: [C[0], C[1], T0(...C)] },
    lo: [-60, -56, -30], hi: [66, 62, 12], drape: { shape: "slot", w: 172, h: 112, z: -8 }, breathes: [0, 0, 0],
  };
}
/** The specimen on the side table, skin up, 12 o'clock at the top. */
function map(): FieldSpec {
  const t = (x: number, y: number): number => 6.4 - 0.004 * (x * x + y * y) + lump(C[0] + x, C[1] + y) * 0.96, g = (x: number, y: number): number => 6.4 - 0.004 * (x * x + y * y), e: Sdf = (x, y) => wave(C[0] + x, C[1] + y, 0) + 0.4;
  const at = (k: number, a: number): V3 => { const x = RX * k * Math.cos(a), y = RY * k * Math.sin(a); return [x, y, t(x, y)]; }, across = (y1: boolean, k: 1 | -1): V3[] => [0.6, 0.72, 0.84, 1.0].map((q) => at(q * k, y1 ? Math.PI / 2 : 0));
  const quarter = (i: number): Sdf => { const sx = i % 2 ? 1 : -1, sy = i > 1 ? -1 : 1; return (x, y) => Math.max(-x * sx, -y * sy); };
  void quarter;
  return {
    ...tableTop(92, 0.24, [13, 0, 0]),
    volumes: [{ id: "tissue", name: n("the excised tissue", "切除组织"), solid: rough((x, y, z) => Math.max(z - t(x, y), e(x, y, z) + 0.5 * Math.max(0, g(x, y) - z - 1.5), 0.4 + 0.5 * fbm3(x / 4, y / 4, 1, 2) - z) * 0.85, 0.2, 4), lo: [-29, -31, -1], hi: [29, 31, 20], h: 0.72, layers: [
      { kind: "nk-poro", in: both(oval(0, 0, 12.6, 12.4), (x, y, z) => g(x, y) - z - 3.4) }, { kind: "nk-flush", in: both(rough(oval(0, 0, 19, 20), 5, 8, 3), down(g, 1.2)) }, { kind: "nk-skin", in: down(g, 1.3) }, { kind: "nk-dermis", in: down(g, 2.4) }, { kind: "nk-fat" }] }],
    slits: ([["n", true, 1], ["s", true, -1], ["w", false, -1], ["e", false, 1]] as const).map(([id, v, k]) => ({ id, name: n("the line between two zones", "分区线"), path: across(v, k), out: [0, 0, 1] as V3, depth: 7.4, max: 3.4, in: ["tissue"], spring: 0.9 })),
    margins: [{ id: "core", in: "tissue", region: oval(0, 0, 14.4, 14.2), lo: [-16, -16, 0], hi: [16, 16, 18], width: 0.8, name: n("the centre, with the growth", "中央肿物"), along: ringPath(0, 0, 14.4, 14.2, t, 0, 350, 30).map((p): V3 => [p[0], p[1], p[2] - 0.3]) }],
    props: [cloth(-0.6, 260, 220, { seed: 4, folds: 0.15 }), ownProp("card", ["the map", "定位图"], () => [P(put(block(30, 40, 0.5, 0.2), [54, 4, 1.0], [0, 0, -0.12]), "white"), P(join(...[ringPath(54, 6, 9, 9.7, () => 2, 0, 360, 40), [[54, 15.7, 2], [54, 6, 2], [54, -3.7, 2]] as V3[], [[45, 6, 2], [54, 6, 2], [63, 6, 2]] as V3[]].map((l) => bar(l, 0.28, { seg: 5, rings: 60 }))), "nkInk")], { shown: true })],
    spots: { d1: at(0.86, 0.785), d2: at(0.86, 2.356), d3: at(0.86, 3.927), d4: at(0.86, 5.498), all: [0, 0, 4], card: [54, 6, 2] },
  };
}
const CLAV = (x: number, y: number): number => -0.0022 * x * x - 0.0016 * y * y + 5.5 * Math.exp(-(((y + 40 + 0.10 * x + 0.0012 * x * x) / 8.5) ** 2)) - 4.6 * Math.exp(-(((y + 14 + 0.06 * x) / 21) ** 2) - ((x - 8) / 46) ** 2) + 2.4 * Math.exp(-(((x + 62 - 0.35 * y) / 13) ** 2));
const collar = (): FieldSpec => donor({ top: CLAV, w: 58, l: 112, turn: -0.06, size: 150, see: 132, name: ["the skin above the left collar bone", "左锁骨上皮肤"], drape: [184, 122] });
/** The graft turned over: its fat side up. */
function turned(): FieldSpec {
  const e: Sdf = (x, y) => oval(0, 0, 27, 29, 2.2)(x, y, 0) + 0.8 * noise3(x * 0.12, y * 0.12, 8), g = (x: number, y: number): number => 2.6 + 0.6 * noise3(x * 0.05, y * 0.05, 3), fatTop = (x: number, y: number): number => g(x, y) + 2.6 + 2.6 * fbm3(x / 7, y / 7, 2, 2);
  return {
    ...tableTop(88, 0.24),
    volumes: [{ id: "graft", name: n("the graft, its underside up", "皮片（真皮面朝上）"), solid: (x, y, z) => Math.max(z - fatTop(x, y), e(x, y, z) + 0.35 * Math.max(0, z - g(x, y)), 0.3 - z) * 0.85, lo: [-31, -33, -1], hi: [31, 33, 11], h: 0.62, layers: [{ kind: "nk-dermis", in: (x, y, z) => z - g(x, y) }, { kind: "nk-fat" }] }],
    regions: { fat: { in: "graft", region: (x, y, z) => g(x, y) + 0.1 - z, lo: [-28, -30, 2], hi: [28, 30, 10], name: n("the fat on the underside of the graft", "皮片真皮面脂肪") } },
    props: [cloth(-0.6, 260, 220, { seed: 7, folds: 0.15 })], spots: { mid: [0, 0, 4] },
  };
}
op({
  num: 45, field, also: { map, collar, turned }, start: clean,
  steps: {
    infiltration: [
      { do: "press", label: n("Ask him to raise both eyebrows, and write down what you see before the local anaesthetic goes in", "请患者抬起双侧眉毛，注射局麻药之前先记录所见"), cue: "tick" },
      { do: "inject", spots: ["i0", "i1", "i2", "i3", "i4", "i5", "i6", "i7"], ml: 8, swell: 0.5, of: n("1% lidocaine with adrenaline 1:200 000 round the marked area, drawing back each time", "1%利多卡因加1:200 000肾上腺素，环绕病灶逐点浸润，注射前回抽") },
      { do: "hold", at: "test", s: 1.5, of: n("a pin beside the growth: he feels touch, no pain", "针尖轻触病灶旁皮肤：有触觉，无痛觉"), reads: { label: n("Numb", "麻醉起效"), from: 0, to: 100, unit: "%" } },
    ],
    marking: [
      pen(["r0", "r1", "r2", "r3", "r4", "r5", "r6", "r7"], "mark", "Draw the margin, 5 mm outside the edge you can see and feel", "在肉眼及触诊边界外5 mm画出切缘标记线"),
      pen(["z1", "z2", "z3", "z4"], "zones", "Mark the four zones, so that every piece can be traced back to its place", "标记四个分区，使每块组织均可对应原位"),
    ],
    excision: [
      { do: "cut", slit: "ring", say: n("Cut round the line, the blade leaning so that the edge slopes, through skin and fat", "沿标记线环形切开皮肤和皮下，刀刃倾斜使切缘呈斜面"), then: (t) => t.body.lose(3) }, { do: "seal", tool: "bipolar" },
      { do: "sep", margin: "bowl", tool: "scissors", share: 0.6, say: n("Lift it off the superficial temporal fascia. Stay on top of the fascia: the frontal branch lies beneath it", "于颞浅筋膜表面分离并掀起组织，勿穿过筋膜，其深面有面神经额支") },
      { do: "take", margin: "bowl", say: n("Lift the tissue off whole, keeping it the way it lay", "完整取下组织，保持原有方位"), then: (t) => { for (const i of ["mark", "zones"]) t.field.show(i, false); t.body.lose(4); } },
    ],
    mapping: [
      { do: "sep", in: "map", margin: "core", tool: "scalpel", share: 0.9, first: clean, say: n("Free the centre with the growth from the bowl of tissue round it", "切开中央肿物与周围碗状组织的分界") }, { do: "take", margin: "core" },
      ...(["n", "e", "s", "w"] as const).map((slit, i) => ({ do: "cut" as const, slit, tool: "scalpel", say: n(`Divide the bowl on the drawn line: ${i + 1} of 4`, `沿分区线切开外周碗状组织（${i + 1}/4）`) })),
      { do: "inject", spots: ["d2", "d1"], tool: "nk-dye", ml: 0.2, tint: 1, swell: 1.15, say: n("Ink the upper zones blue", "上方两区切缘染蓝色") }, { do: "inject", spots: ["d3", "d4"], tool: "nk-dye", ml: 0.2, tint: 2, swell: 1.15, say: n("Ink the lower zones green", "下方两区切缘染绿色") },
      { do: "hold", at: "card", tool: "nk-pen", s: 1.4, of: n("the map: zones 1 to 4 and their colours. Send it with the tissue for frozen sections", "定位图：标注1～4区及染色，随组织送冰冻切片") },
    ],
    "margin-result": [
      { do: "seal", in: "main", tool: "bipolar" }, { do: "place", prop: "press", tool: "hand", tol: 5, say: n("Press a pad of gauze on the wound while you wait", "等待期间以纱布垫加压覆盖创面") },
      { do: "press", label: n("The frozen sections: zones 1 to 4 and the deep edge are clear", "冰冻切片报告：1～4区及基底切缘均阴性"), cue: "tick" },
      { do: "look", spots: ["bed", "artery"], first: (t) => t.field.show("press", false), say: n("Take the pad off: a dry bed of fascia, its vessels whole", "移去纱布：筋膜创面干净无出血，血管完整") },
      { do: "hold", at: "wide", tool: "nk-calliper", s: 1.5, of: n("the gap: 5 × 5.5 cm", "缺损：约5 cm × 5.5 cm"), reads: { label: n("Height", "纵径"), from: 0, to: 5.5, unit: "cm", digits: 1 } },
    ],
    "graft-harvest": [
      { do: "inject", in: "collar", spots: ["a", "b", "c", "d", "mid"], ml: 8, swell: 0.6, of: n("lidocaine at the donor site above the collar bone", "锁骨上供区局部浸润利多卡因") },
      { do: "cut", slit: "lens", say: n("Cut round the graft, a long oval in the skin crease", "沿皮纹作长梭形切口，切取全厚皮片") }, { do: "sep", margin: "piece", tool: "scalpel", share: 0.6, say: n("Lift it at the level just under the dermis", "于真皮深面掀起皮片") }, { do: "take", margin: "piece" }, { do: "seal", tool: "bipolar" },
      { do: "stitch", slit: "close", n: 9, first: (t) => { t.field.show("skin", false); t.field.show("shutting"); }, say: n("Close the donor site straight across", "供区直接拉拢缝合") },
      { do: "eat", in: "turned", region: "fat", tool: "scissors", share: 0.62, first: clean, say: n("Turn the graft over and trim the fat off until the white dermis shows", "翻转皮片，修剪脂肪至显露白色真皮") },
    ],
    "graft-inset": [
      { do: "place", in: "main", prop: "sheet", tool: "forceps", tol: 4, say: n("Lay the graft into the gap", "将全厚皮片铺入缺损"), then: (t) => { t.field.show("sheet", false); t.field.show("graft"); } },
      { do: "stitch", slit: "rim", n: 16, say: n("Stitch it in all round. Leave the ends long", "环周缝合固定，线尾留长") },
      { do: "place", prop: "tie", tool: "hand", tol: 4, say: n("Lay a roll of gauze on the graft and tie the long ends over it", "皮片上置纱布卷，长线打包加压包扎") },
    ],
  },
  hazards: { "deep-to-fascia": { hurts: ["fascia", "sta", "sta2", "stv", "frontal", "temporalis"], notes: ["too-deep"] } },
  synthetic: [
    "the check of both eyebrows before the local anaesthetic: the record does not say what was found",
    "local anaesthetic: drug, 8 mL in eight places at the temple and 8 mL at the donor site, and the pin test",
    "how far the growth can be felt beyond its 2.5 cm (about 4 cm across); with the 5 mm margin this gives the recorded gap of 5 × 5.5 cm",
    "four zones, their numbers and the two colours of ink",
    "thickness of skin and fat at the temple (5.6 mm) and the course of the vessels and of the frontal branch",
    "the pad pressed on the wound while waiting",
    "donor site above the left collar bone, a long oval 5.8 × 11.2 cm, wide enough for the gap, closed with nine stitches",
    "sixteen stitches round the graft and the tie-over of gauze",
  ],
});
