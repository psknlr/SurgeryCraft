/** 144 · A left diploic meningioma: the lump under the temporal muscle peeled off, the eaten bone cut out, a 5 cm tumour freed from the frontoparietal brain, titanium mesh. */
import { grow } from "../core/sdf.ts";
import { fbm3 } from "../core/noise.ts";
import type { V3 } from "../core/vec.ts";
import { addTissue } from "../core/tissue.ts";
import { bay, BONE, lidded, boreHoles, closeScalp, cortex, cutFeeder, dome, graftSheet, growth, openDura, pane, pial, PIA, meningeal, round, seam, show, spill, turnScalp, vault, type Bay, type P2, type Vault } from "../fields/skull.ts";
import { n, op } from "./book.ts";

addTissue("meningioma", "tumour", { a: [0.34, 0.125, 0.095], b: [0.52, 0.29, 0.235], c: [0.36, 0.016, 0.018], pattern: 1, size: 6.5, vessels: 0.95, sheet: 17, relief: [0.17, 0.09, 0.03], rough: 0.36, wet: 0.95, ooze: 5 });
addTissue("moth-eaten", "cancellous", { a: [0.34, 0.12, 0.07], b: [0.60, 0.42, 0.27], c: [0.17, 0.02, 0.015], size: 1.9, relief: [0.10, 0.20, 0.14], ooze: 3 });

// the left side of the head, crown up: the face is to the left of the picture
const D = dome(76, 80), W = 82, H = 70, win = pane(W, H);
const hump = (x: number, y: number): number => 9.5 * Math.max(0, 1 - ((x + 2) / 21) ** 2 - ((y + 5) / 20.5) ** 2) ** 0.62;
const line = (x: number): number => 14 - ((x + 6) / 46) ** 2 * 22;
const V: Vault = {
  D, win, box: { w: W, h: H }, view: { w: 178, h: 136 }, size: 152, at: [0, 0],
  cut: [[-54, -46], [-55, -10], [-48, 26], [-26, 46], [4, 50], [34, 44], [51, 22], [55, -10], [54, -46]], base: [[-54, -46], [54, -46]], hinge: 20,
  holes: [[-37, 24], [2, 34], [38, 18], [33, -27], [-32, -28]],
  rise: hump,
  muscle: { thick: (x, y) => Math.min(5.2, 0.42 * (line(x) - y)), fibre: [0.1, 1, 0] },
  bump: (x, y) => { const q = Math.hypot((x + 2) / 27, (y + 4) / 26); return q > 1 ? 0 : -1.9 * (1 - q * q) * (0.75 + 0.9 * fbm3(x / 4, y / 4, 2, 2)); },
  bone: [{ kind: "moth-eaten", in: (x, y) => (Math.hypot((x + 2) / 27, (y + 4) / 26) - 1) * 20 + 7 * fbm3(x / 7, y / 7, 1, 2) }],
  sutures: [[[-20, 66], [-23, 34], [-30, 6], [-36, -24]], [[-36, -24], [-10, -32], [18, -28], [44, -36]]],
  extra: [{ id: "mass", name: n("the mass on the skull, 4 × 4 cm", "颅骨外肿物（4 × 4 cm）"), solid: (x, y, z) => { const d = D.d(x, y, z), q = hump(x, y); return Math.max(-d - q + 0.7 * fbm3(x / 6, y / 6, 3, 2) + 0.3, d - 1.0, 1.2 - q) * 0.75; }, lo: [-26, -29, -12], hi: [22, 19, 11], h: 0.66, moves: 0.1, layers: [{ kind: "meningioma" }] }],
  margins: [{ id: "lump", in: "mass", region: (x, y, z) => D.d(x, y, z) + 0.7, lo: [-26, -29, -12], hi: [22, 19, 3], width: 2.0, name: n("the mass on the skull, 4 × 4 cm", "颅骨外肿物（4 × 4 cm）") }],
  regions: { muscle: { in: "muscle", region: (x, y) => pane(104, 88)(x, y), lo: [-52, -44, -26], hi: [52, 20, 16], name: n("the mass and the bone round it, under the temporal muscle", "颞肌深面的肿物及周围颅骨") } },
  tubes: meningeal(D, [{ p: [[-14, -42], [-17, -24], [-14, -6], [-19, 12], [-16, 40]], r: 1.0 }, { p: [[-14, -6], [-2, 8], [2, 24], [10, 40]], r: 0.75 }, { p: [[-17, -24], [4, -16], [20, -6], [46, 2]], r: 0.7 }], BONE + 0.4),
  props: [graftSheet("graft", D, round(W + 3, H + 3, 28, 0), n("the dural patch", "硬膜补片"), BONE - 0.2), { id: "mesh", name: n("the titanium mesh", "钛网"), model: "skull-mesh", at: D.at(0, 0, -0.9), up: [0, 1, 0], size: 94, args: { height: 82, rx: 76, ry: 80, pitch: 4.6 } }],
  spots: { m1: D.at(-42, 26, -1), m2: D.at(41, 26, -1), m3: D.at(41, -27, -1), m4: D.at(-42, -27, -1) },
};

/* the brain: a tumour 5 × 5 cm, broad on the dura, pressed into the frontoparietal cortex */
const T0 = D.at(-1, -1, PIA + 14.2), G = growth(D, T0, [25, 24.5, 15.2]);
const C = cortex(D, { wave: 15.5, seed: 9, swell: (x, y) => { const q = Math.hypot(x + 1, y + 1) / 34; return q > 1 ? 0 : -1.2 * (1 - q) + 0; } });
const names = { f1: n("a feeding artery from the brain surface", "脑表面供血小动脉"), f2: n("a second feeding artery", "第二支供血动脉") };
const MMA: { p: P2[]; r: number }[] = [{ p: [[-14, -42], [-17, -24], [-14, -6], [-19, 12], [-16, 40]], r: 1.0 }, { p: [[-14, -6], [-2, 8], [2, 24], [10, 40]], r: 0.75 }, { p: [[-17, -24], [4, -16], [20, -6], [46, 2]], r: 0.7 }];
const B: Bay = {
  D, C, win, box: { w: W, h: H }, size: 88, lean: [0, 0.12], aim: 10, down: 35, h: 0.74, drape: 13,
  flap: { cut: [[-36, 24], [-37, -6], [-32, -26], [-8, -30.5], [14, -30], [33, -24], [37, -4], [36, 24]], base: [[-36, 26], [36, 26]], len: 17 },
  hollow: grow(G.bed, 0.3), net: { count: 46, not: (x, y) => G.plan(x, y) - 1.5 },
  brain: [{ kind: "gyrus", in: (x, y, z) => D.d(x, y, z) - C.deep(x, y) - 2.6 }, { kind: "gliosis", in: grow(G.bed, 4) }, { kind: "whitematter" }],
  extra: [{ id: "tumour", name: n("the tumour, 5 × 5 cm", "肿瘤（5 × 5 cm）"), solid: G.solid, lo: G.lo, hi: G.hi, h: 0.72, moves: 0.3, beats: 0.4, layers: [{ kind: "meningioma" }] }],
  margins: [{ id: "core", in: "tumour", region: G.inner, lo: G.lo, hi: G.hi, width: 1.6, along: G.skin(2.7), name: n("the tumour, whole", "完整肿瘤") }],
  tubes: [
    ...meningeal(D, MMA),
    ...pial(C, { not: (x, y) => G.plan(x, y) - 2, veins: [{ from: [31, -37], to: [27, 39], r: 1.25, critical: true, id: "vein", name: n("a draining vein beside the tumour", "肿瘤旁引流静脉") }, { from: [-44, -12], to: [-24, 39], r: 1.1 }, { from: [-32, -39], to: [-4, -40], r: 0.8 }, { from: [44, -14], to: [30, -10], r: 0.7 }], arteries: [{ from: [44, 8], to: [24, -38], r: 0.62 }, { from: [-44, 20], to: [-24, -38], r: 0.6 }, { from: [44, 28], to: [8, 38], r: 0.5 }] }),
    { id: "f1", name: names.f1, kind: "pial-artery", flow: "artery", moves: 0.4, r: 0.75, pts: C.lay([[37, -10], [31, -9], [26, -7]], 0.6).concat([D.at(21.5, -5.5, PIA - 0.6), D.at(16, -6.5, PIA - 0.6)]) },
    { id: "f2", name: names.f2, kind: "pial-artery", flow: "artery", moves: 0.4, r: 0.7, pts: C.lay([[-38, 2], [-31, 5], [-26.5, 5]], 0.6).concat([D.at(-22, 6.5, PIA - 0.6), D.at(-17, 6, PIA - 0.6)]) },
  ],
  props: [
    { id: "patty1", name: n("a cottonoid on the brain edge", "脑缘保护棉片"), model: "patty", at: D.at(-29.5, -13, PIA - 0.6), dir: D.up(-29, -13), up: [0.94, 0.34, 0], size: 15, args: { seed: 3, out: [-8, 22, 8] } },
    { id: "patty2", name: n("a second cottonoid", "第二块棉片"), model: "patty", at: D.at(17, -27, PIA - 0.6), dir: D.up(17, -27), up: [0.5, 0.86, 0], size: 14, args: { seed: 7, out: [24, -16, 8] } },
    graftSheet("graft", D, round(W - 9, H - 9, 28, 0), n("a sheet of dural substitute", "人工硬膜")),
  ],
  slits: [seam("sew", D, round(W - 11, H - 11, 25, 0).concat([round(W - 11, H - 11, 25, 0)[0]]), n("the edge of the dural patch", "硬膜补片边缘"))],
  spots: { speech: C.lay([[-33, -22]])[0], motor: C.lay([[33, 14]])[0], bed: D.at(0, 0, PIA + 24), bedA: D.at(12, 8, PIA + 20), bedB: D.at(-13, -8, PIA + 20) },
};

op({
  num: 144, field: () => vault(V), also: { brain: () => bay(B), skin: () => lidded(V, (x, y) => 1.1 / (1 + Math.exp(0.5 * pane(94, 82)(x, y)))) },
  steps: {
    "scalp-flap": [
      ...turnScalp(V, { turn: n("Turn the scalp flap down off the temporal muscle", "将头皮瓣自颞肌表面向下翻开") }),
      { do: "clear", region: "muscle", tool: "elevator", share: 0.62, say: n("Strip the temporal muscle down until you see the lump that bulges from the skull", "向下剥离颞肌，直到显露自颅骨隆起的肿物") },
      { do: "sep", margin: "lump", tool: "penfield", share: 0.7, say: n("Peel the lump slowly off the bone, all the way round", "沿四周将肿物自颅骨表面缓慢剥离") }, { do: "take", margin: "lump", then: (t) => show(t, false, "mass") }, { do: "seal", tool: "wax" },
    ],
    "burr-holes": boreHoles(V),
    craniotomy: [
      ...["under1", "under3"].map((at, i) => ({ do: "hold" as const, at, tool: "penfield", s: 1.4, of: n(`the dura: free it from the bone through hole ${i ? 4 : 2}, under vision`, `经第${i ? 4 : 2}孔直视下将硬膜自颅骨内面剥离`) })),
      { do: "saw", margin: "bone-flap", tool: "bone-cutter", share: 0.8, say: n("Join the holes with the craniotome", "用铣刀连接各骨孔") },
      { do: "take", margin: "bone-flap", say: n("Lift the eaten bone out, easing the last of the dura off it. Do not lever", "取出受侵骨瓣，同时分离残余硬膜粘连，不可强行撬起"), then: spill(120) },
      { do: "seal", tool: "wax", say: n("Rub wax into the bleeding bone edges and open diploic veins", "骨蜡封闭骨缘出血点和板障静脉") },
    ],
    "dura-opening": [
      { do: "hold", in: "brain", at: "speech", tool: "stimulator", s: 1.6, of: n("the dominant side: check the responses before the dura is opened", "优势半球：打开硬膜前核对诱发电位"), reads: { label: n("Evoked response, of the start", "诱发电位（占基线）"), from: 0, to: 100, unit: "%" } },
      ...openDura(B),
    ],
    dissection: [
      ...cutFeeder("f1", 0.62, names.f1), ...cutFeeder("f2", 0.62, names.f2),
      { do: "place", prop: "patty1" }, { do: "place", prop: "patty2" },
      { do: "sep", margin: "core", tool: "micro-dissector", share: 0.66, say: n("Work round the tumour in the plane of its membrane. Go round and round, deeper each time. Do not pull", "沿包膜界面环绕分离肿瘤，一圈圈逐步加深，不可牵拉") },
      { do: "take", margin: "core", then: (t) => { show(t, false, "tumour", "f1", "f2", "arachnoid"); spill(180)(t); } }, { do: "dry" },
      { do: "seal", tool: "fine-bipolar" }, { do: "wash", at: "bed", ml: 200 },
      { do: "look", spots: ["bed", "bedA", "bedB"], say: n("Look over the bed: no tumour left, no bleeding", "检查瘤床：无残留，无活动性出血") },
    ],
    cranioplasty: [
      { do: "place", prop: "graft", tool: "forceps", first: (t) => show(t, false, "patty1", "patty2", "dura-fold", "arachnoid") }, { do: "stitch", slit: "sew", n: 12, say: n("Sew the patch to the edge of the dura, all the way round", "环绕一周将补片与硬膜缘缝合") },
      { do: "place", in: "main", prop: "mesh", tol: 4, first: (t) => { show(t, true, "graft"); for (const id of t.field.tubes.keys()) t.field.show(id, false); } },
      ...["m1", "m2", "m3", "m4"].map((at, i) => { const p = V.spots![at] as V3; return { do: "drill" as const, at, to: [p[0] * 0.985, p[1] * 0.985, p[2] - 5] as V3, r: 0.8, tool: "driver", of: n(`screw ${i + 1} of 4 at the edge of the mesh`, `钛网边缘螺钉（第${i + 1}枚，共4枚）`) }; }),
    ],
    closure: [{ do: "seal" }, { do: "hold", in: "skin", at: "scalp-cut", tool: "needle", s: 2, of: n("the deep layer of the scalp, the flap laid back: buried absorbable stitches", "头皮瓣复位后，可吸收线缝合帽状腱膜") }, ...closeScalp(12, n("Then the skin, with staples", "皮肤缝合器缝合皮肤"), { galea: false })],
  },
  hazards: { "lever-bone": { hurts: ["dura"] }, "avulse-tumour": { hurts: ["brain", "vein"] } },
  synthetic: [
    "the place and shape of the scalp flap, and that its base lies towards the ear",
    "the size and place of the bone window (8 × 7 cm) and five burr holes",
    "the dura freed through the burr holes before the bone is cut, and bone wax on its edges",
    "the shape of the dural flap, its base towards the crown",
    "two small arteries from the brain surface into the tumour, coagulated and cut",
    "the reading of the evoked response before the dura is opened",
    "cottonoids on the brain edge",
    "a patch of dural substitute sewn in all round: the report does not say how the dura was closed",
    "size of the mesh and four screws put in by hand",
    "about 300 mL of blood lost with the bone and the tumour: not recorded",
    "volume of the wash, and layered closure",
    "the deep layer of the scalp stitched and the skin stapled",
  ],
});
