/** 090 · A recurrent melanoma of the right temporo-occipital brain: black diploe and dura, black sludge out of the tumour, more of it on the wall of the ventricle and the choroid plexus; the stained dura cut away and replaced. */
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, capsule, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import type { V3 } from "../core/vec.ts";
import { bay, BONE, boneBack, closeScalp, cortex, dome, graftSheet, growth, lidded, meningeal, openDura, pane, pial, PIA, platesAt, round, seam, show, spill, turnScalp, vault, type Bay, type P2, type Vault } from "../fields/skull.ts";
import { n, op } from "./book.ts";

addTissue("black-dura", "dura", { a: [0.030, 0.022, 0.022], b: [0.17, 0.115, 0.10], c: [0.20, 0.02, 0.02], under: [0.2, 0.1, 0.1], thin: 0.15, pattern: 0, size: 6, vessels: 0.5, sheet: 26, relief: [0.09, 0.08, 0.03], rough: 0.34, wet: 1 });
addTissue("old-graft", "dura", { a: [0.52, 0.43, 0.34], b: [0.62, 0.54, 0.44], pattern: 0, size: 3, vessels: 0.35, sheet: 20, relief: [0.03, 0.06, 0.04], wet: 0.95 });
addTissue("black-diploe", "cancellous", { a: [0.030, 0.020, 0.018], b: [0.22, 0.13, 0.085], c: [0.012, 0.008, 0.008], size: 1.0, ooze: 2.4 });
addTissue("black-tumour", "melanoma", { a: [0.014, 0.009, 0.010], b: [0.085, 0.040, 0.034], c: [0.22, 0.015, 0.015], size: 3, vessels: 0.5, sheet: 14, relief: [0.17, 0.14, 0.05], rough: 0.36, wet: 0.7, kPa: 6, ooze: 7 });
addTissue("sludge", "clot", { a: [0.018, 0.006, 0.006], b: [0.10, 0.022, 0.016], relief: [0.14, 0.10, 0.03], size: 3, rough: 0.2 });
addTissue("ependyma", "white", { a: [0.52, 0.37, 0.31], b: [0.64, 0.50, 0.43], c: [0.26, 0.03, 0.06], vessels: 1, sheet: 16, relief: [0.02, 0.02, 0.006], rough: 0.2, wet: 1 });
addTissue("plexus", "granulation", { a: [0.36, 0.035, 0.030], b: [0.58, 0.17, 0.12], size: 0.9, relief: [0.16, 0.18, 0.06] });

// the right side of the head, crown up: the face is to the right of the picture
const D = dome(80, 84), W = 78, H = 68, win = pane(W, H), stain = (x: number, y: number): number => fbm3(x / 8, y / 8, 2, 3);
const graftArea = (x: number, y: number): number => pane(50, 42, [0, -1], 2.6)(x, y) + 1.5 * noise3(x / 7, y / 7, 3) + 0.7 * noise3(x / 2.6, y / 2.6, 5);
const duraLayers = [{ kind: "old-graft", in: graftArea as unknown as Sdf }, { kind: "black-dura", in: ((x: number, y: number) => 9 * (-0.42 - stain(x, y))) as unknown as Sdf }, { kind: "dura-mater" }];
const OLD: P2[] = [[-46, -40], [-48, -8], [-42, 24], [-20, 41], [8, 43], [34, 36], [47, 14], [49, -12], [47, -40]];
const V: Vault = {
  D, win, box: { w: W, h: H }, size: 146, view: { w: 172, h: 132 }, cut: OLD, base: [[-46, -40], [47, -40]], hinge: 22,
  bone: [{ kind: "healed", in: (x, y) => Math.abs(win(x, y)) - 1.15 }, { kind: "black-diploe", in: (x, y, z) => { const d = D.d(x, y, z); return Math.max(1.7 - d, d - 5.4, 1.1 * (-0.55 - stain(x, y))); } }],
  bump: (x, y) => -0.7 * Math.exp(-((win(x, y) / 1.3) ** 2)),
  sutures: [[[-60, 34], [-38, 26], [-20, 40], [-10, 62]]],
  dura: duraLayers,
  props: [
    ...platesAt(D, [{ p: [-28, 29], a: 2.25 }, { p: [30, 28], a: 0.85 }, { p: [0, -34], a: 1.571 }], 15, "old"),
    ...platesAt(D, [{ p: [-28, 29], a: 2.25 }, { p: [30, 28], a: 0.85 }, { p: [-37.5, -10], a: 0.1 }, { p: [38, -12], a: 0.1 }], 15),
    graftSheet("graft", D, round(W + 4, H + 4, 28, 0), n("the artificial dura", "人工硬脑膜"), BONE - 0.1),
  ].map((p) => (p.id.startsWith("old") ? { ...p, shown: true } : p)),
  spots: Object.fromEntries([...([[-28, 29], [30, 28], [0, -34]] as P2[]).map((p, i) => [`old${i}s`, D.at(p[0], p[1], -1)]), ["flapEdge1", [14, -51, 9] as V3], ["flapEdge2", [66, -22, 1] as V3]]),
};
const T0 = D.at(-1, -2, PIA + 14), G = growth(D, T0, [20.5, 17.5, 15.5], { amp: 2.6, size: 9, seed: 8 }), C = cortex(D, { wave: 14.5, seed: 4 });
const old = rough(ellipsoid([T0[0], T0[1], T0[2] + 5], [15.5, 12.8, 14]), 1.4, 7, 5);
const spots: Sdf = (x, y, z) => { const e = fbm3(x / 3.4 + 5, y / 3.4, 1, 2), r = Math.hypot(x, y) / 34; return Math.max(D.d(x, y, z) - C.deep(x, y) - 0.9, 3 * (0.50 + 0.10 * r - e)); };
const FL = { cut: [[-24, 14], [-26.5, -5], [-21, -19.5], [0, -22.5], [21, -19.5], [26.5, -5], [24, 14]] as P2[], base: [[-24, 15], [24, 15]] as [P2, P2], len: 13 };
const VENT: V3 = D.at(0, -2, 43.5), vent = blend(5, ellipsoid(VENT, [18, 9.5, 7.6]), capsule([VENT[0] - 12, VENT[1] + 1, VENT[2]], [VENT[0] + 14, VENT[1] - 2, VENT[2] + 1], 6.6), ellipsoid([VENT[0], VENT[1], VENT[2] + 6], [10.5, 7.6, 6]));
const common: Omit<Bay, "size"> = {
  D, C, win, box: { w: W, h: H }, lean: [0, 0.1], down: 29, h: 0.72, drape: 13, flap: FL, dura: duraLayers,
  bone: [{ kind: "black-diploe", in: (x, y, z) => { const d = D.d(x, y, z); return Math.max(1.7 - d, d - 5.4, 1.1 * (-0.55 - stain(x, y))); } }],
};
const B: Bay = {
  ...common, size: 80, aim: 10, hollow: grow(G.bed, 0.3), net: { count: 52, not: (x, y) => G.plan(x, y) - 1.5, seed: 5 },
  brain: [{ kind: "black-tumour", in: spots }, { kind: "black-tumour", in: ellipsoid([VENT[0] + 1, VENT[1], VENT[2] + 7], [8, 6, 5]) }, { kind: "gyrus", in: (x, y, z) => D.d(x, y, z) - C.deep(x, y) - 2.6 }, { kind: "gliosis", in: grow(G.bed, 4) }, { kind: "whitematter" }],
  extra: [{ id: "tumour", name: n("the black tumour", "黑色肿瘤"), solid: G.solid, lo: G.lo, hi: G.hi, h: 0.66, moves: 0.35, beats: 0.4, layers: [{ kind: "sludge", in: old }, { kind: "black-tumour" }] }],
  regions: {
    inside: { in: "tumour", region: old, lo: [T0[0] - 17, T0[1] - 14.5, T0[2] - 10.5], hi: [T0[0] + 17, T0[1] + 14.5, T0[2] + 17], name: n("the old blood and black sludge inside the tumour", "瘤内陈旧积血与黑色淤泥样物") },
    stained: { in: "dura", region: ((x: number, y: number) => win(x, y) + 0.8) as unknown as Sdf, lo: [-W / 2, -H / 2, -34], hi: [W / 2, H / 2, -BONE + 1], name: n("the thickened black dura round the field", "术野周边增厚变黑的硬脑膜") },
  },
  margins: [{ id: "core", in: "tumour", region: G.inner, lo: G.lo, hi: G.hi, width: 1.6, along: G.skin(2.6), name: n("the rest of the tumour with its capsule", "残余瘤体及包膜") }],
  tubes: [...meningeal(D, [{ p: [[30, -42], [31.5, -24], [30, -4], [33, 14], [30, 40]], r: 0.8 }, { p: [[-32, -40], [-31, -20], [-33, 4], [-31, 22], [-33, 38]], r: 0.65 }]), ...pial(C, { not: (x, y) => G.plan(x, y) - 2, veins: [{ from: [-30, -39], to: [-26, 39], r: 1.25, critical: true, id: "labbe", name: n("the large vein beside the tumour", "肿瘤旁粗大引流静脉") }, { from: [43, -10], to: [22, 38], r: 1.0 }, { from: [42, 14], to: [28, 18], r: 0.7 }, { from: [-2, -39], to: [34, -36], r: 0.9 }], arteries: [{ from: [43, -22], to: [8, -39], r: 0.6 }, { from: [-43, 10], to: [-12, 38], r: 0.6 }, { from: [43, 26], to: [6, 38], r: 0.5 }] })],
  props: [
    graftSheet("graft", D, round(W - 1, H - 1, 28, 0), n("the artificial dura", "人工硬脑膜"), BONE + 0.2),
    { id: "patty1", name: n("a cottonoid on the brain edge", "脑缘保护棉片"), model: "patty", at: D.at(-25, 3, PIA - 0.5), dir: D.up(-25, 3), up: [0.98, 0.2, 0], size: 14, args: { seed: 3, out: [-10, 14, 9] } },
  ],
  slits: [seam("sew", D, [...round(W - 4, H - 4, 25, 0), round(W - 4, H - 4, 25, 0)[0]], n("the edge of the artificial dura", "人工硬膜边缘"))],
  spots: { c1: C.lay([[-31, 14]])[0], c2: C.lay([[30, 4]])[0], c3: C.lay([[6, -28]])[0], bed: D.at(0, 0, PIA + 24), e0: D.at(-38, 8, 4), e1: D.at(12, 33.4, 4), e2: D.at(38, -8, 4), e3: D.at(-10, -33.2, 4) },
};
/* the floor of the bed, where it opens into the ventricle */
const worm: V3[] = [[-17, 2.5, -4.6], [-8, 0.5, -5.2], [1, -1.5, -5.4], [9, -2.6, -4.8], [18, -1.4, -3.6]].map(([x, y, z]) => [VENT[0] + x, VENT[1] + y, VENT[2] + z]);
const plexus = rough(rough(tube(worm, (u) => 2.7 + 0.8 * Math.sin(u * 9)), 1.3, 2.7, 3), 0.5, 1.1, 8, 1), blobs = rough(union(ellipsoid([VENT[0] - 8.5, VENT[1] + 5.4, VENT[2] - 0.5], [6, 4.4, 5]), ellipsoid([VENT[0] + 5.5, VENT[1] - 2.8, VENT[2] - 3.2], [5.6, 4.2, 3.4])), 1.2, 3.4, 2);
const DEEP: Bay = {
  ...common, micro: true, open: true, film: false, size: 47, at: [0, -2], aim: 40, lean: [0.02, 0.06], down: 44, h: 0.74, drape: 6,
  hollow: blend(3, grow(G.bed, 0.3), vent),
  brain: [{ kind: "ependyma", in: (x, y, z) => Math.max(vent(x, y, z) - 1.6, z - VENT[2] - 6.4) }, { kind: "gyrus", in: (x, y, z) => D.d(x, y, z) - C.deep(x, y) - 2.6 }, { kind: "gliosis", in: grow(G.bed, 4) }, { kind: "whitematter" }],
  extra: [
    { id: "plexus", name: n("the choroid plexus", "脉络丛"), solid: plexus, lo: [VENT[0] - 21, VENT[1] - 7, VENT[2] - 10], hi: [VENT[0] + 22, VENT[1] + 8, VENT[2] + 1], h: 0.34, moves: 0.4, beats: 0.2, critical: true, layers: [{ kind: "plexus" }] },
    { id: "spread", name: n("black tumour on the wall of the ventricle and the choroid plexus", "附着于脑室内壁及脉络丛的黑色肿瘤"), solid: blobs, lo: [VENT[0] - 16, VENT[1] - 9, VENT[2] - 8], hi: [VENT[0] + 13, VENT[1] + 11, VENT[2] + 6], h: 0.36, moves: 0.3, layers: [{ kind: "black-tumour" }] },
  ],
  regions: { onwall: { in: "spread", region: (x) => x - VENT[0] + 1, lo: [VENT[0] - 16, VENT[1] - 1, VENT[2] - 7], hi: [VENT[0] - 1, VENT[1] + 11, VENT[2] + 6], name: n("the tumour stuck to the inner wall", "脑室内壁的肿瘤") }, onplexus: { in: "spread", region: (x) => VENT[0] - 1 - x, lo: [VENT[0] - 1, VENT[1] - 8, VENT[2] - 8], hi: [VENT[0] + 13, VENT[1] + 3, VENT[2] + 2], name: n("the tumour on the choroid plexus", "脉络丛上的肿瘤") } },
  tubes: [{ id: "tsv", name: n("a vein in the wall of the ventricle", "脑室壁静脉"), kind: "pial-vein", flow: "vein", critical: true, moves: 0.4, r: 0.55, pts: [[-16, 1.5, -4], [-11, -4.6, -3.6], [-3, -6.4, -3.8], [6, -7.6, -2.6], [15, -6.6, 0]].map(([x, y, z]): V3 => [VENT[0] + x, VENT[1] + y, VENT[2] + z]) }],
  props: [
    { id: "plug", name: n("a cottonoid in the opening, to keep blood out of the ventricle", "堵住脑室开口的棉片，防止血液流入"), model: "patty", at: [VENT[0] + 13.5, VENT[1] + 1.5, VENT[2] + 5.4], dir: [-0.25, 0, 1], up: [0.2, 1, 0], size: 10, args: { seed: 5, h: 5.6, out: [12, 12, 20] } },
    { id: "blade", name: n("the brain retractor", "脑压板"), model: "spatula", at: [-13.5, 3, D.z(0, 0) - 31], up: [0, 1, 0], size: 9, args: { to: [-30, 12, 46] }, shown: true },
  ],
  spots: { wall: [VENT[0] - 9, VENT[1] + 5, VENT[2] - 3], px: [VENT[0] + 5, VENT[1] - 2, VENT[2] - 3.4], roof: [VENT[0] + 1, VENT[1] + 1, VENT[2] - 6], bleed: [VENT[0] - 12, VENT[1] + 9, VENT[2] + 12] },
};
const bone4 = (["e0", "e1", "e2", "e3"] as const).map((at, i) => ({ do: "hold" as const, ...(i ? {} : { in: "brain" }), at, tool: "bipolar", s: 1.1, of: n(`the edge of the bone window, side ${i + 1} of 4`, `骨窗缘（第${i + 1}处，共4处）`) }));
op({
  num: 90, field: () => vault(V), also: { brain: () => bay(B), deep: () => bay(DEEP), skin: () => lidded(V) },
  steps: {
    reopen: [
      ...turnScalp(V, { cut: n("Cut through the old scar, down to the bone", "沿原切口瘢痕切开头皮，直达颅骨") }),
      ...[0, 1, 2].map((i) => ({ do: "hold" as const, at: `old${i}s`, tool: "driver", s: 1.1, of: n(`old plate ${i + 1} of 3: take out its screws`, `原连接片（第${i + 1}枚，共3枚）：旋出螺钉`), then: (t: import("../core/theatre.ts").Theatre) => show(t, false, `old${i}`) })),
      { do: "saw", margin: "bone-flap", tool: "bone-cutter", share: 0.8, say: n("Free the old bone flap along its healed edge", "沿愈合的骨缝游离原骨瓣") },
      { do: "take", margin: "bone-flap", say: n("Lift the old flap. Its diploe is stained black", "掀起原骨瓣，板障明显黑染") }, { do: "seal", tool: "wax" },
    ],
    "dura-open": [
      { do: "look", in: "brain", spots: [D.at(-31, 12, BONE), D.at(30, -20, BONE), D.at(2, 0, BONE)], say: n("Look at the dura: the old graft in the middle is mostly spared, the native dura round it is black and thick", "检查硬膜：中央原人工硬膜大部未受累，周围自体硬膜黑染增厚") },
      ...openDura(B, { cut: n("Open the dura along the edge of the old graft", "沿原人工硬膜边缘剪开硬膜"), turn: n("Turn it back: black tumour lies at the surface, and black spots are scattered over the arachnoid", "翻开硬膜：皮层表面见黑色肿瘤，蛛网膜散在黑色斑点") }),
      { do: "look", spots: ["c1", "c2", "c3"] },
    ],
    resection: [
      { do: "place", prop: "patty1" },
      { do: "eat", region: "inside", tool: "cusa", share: 0.6, say: n("It is soft and falls apart. Take out the old blood and black sludge first, so the walls fall in", "肿瘤质软易碎，先吸除瘤内陈旧积血和黑色淤泥样物，使瘤壁塌陷"), then: spill(120) }, { do: "seal", tool: "fine-bipolar" },
      { do: "sep", margin: "core", tool: "micro-dissector", share: 0.62, say: n("Now follow the clear border between tumour and brain, all the way round and down", "沿肿瘤与脑组织的清楚界面，环绕向深部分离") },
      { do: "take", margin: "core", then: (t) => { show(t, false, "tumour", "arachnoid"); spill(80)(t); } }, { do: "dry" }, { do: "seal", tool: "fine-bipolar" },
    ],
    ventricle: [
      { do: "place", in: "deep", prop: "plug", tool: "forceps", say: n("The ventricle is open. Lay a cottonoid in the opening before you go on, so that nothing runs into it", "脑室已开放，先用棉片堵住开口，防止血液和碎屑流入") },
      { do: "eat", region: "onwall", tool: "cusa", share: 0.7, say: n("Ease the black tumour off the inner wall of the ventricle", "将黑色肿瘤自脑室内壁轻柔切除") },
      { do: "eat", region: "onplexus", tool: "cusa", share: 0.7, say: n("Take it off the choroid plexus, leaving the plexus itself", "切除附着于脉络丛的肿瘤，保留脉络丛") },
      { do: "seal", tool: "fine-bipolar" }, { do: "wash", at: "roof", ml: 100, of: n("the ventricle, until it runs clear", "脑室，直至冲洗液清亮") },
      { do: "look", spots: ["wall", "px", "roof"], say: n("No black tissue is left on the wall or the plexus: all of it is out", "脑室壁与脉络丛无黑色组织残留，肿瘤全切除"), then: (t) => show(t, false, "plug") },
    ],
    "dura-excision": [
      { do: "eat", in: "brain", region: "stained", tool: "bipolar-cut", share: 0.7, first: (t) => { show(t, false, "dura-fold", "patty1", "mma0", "mma1"); t.field.blood.pool = 0; }, say: n("Coagulate and cut away the thickened black dura round the field, out to the bone edge", "电凝并切除术野周边增厚变黑的硬脑膜，直至骨窗缘") },
    ],
    duraplasty: [{ do: "place", prop: "graft", tool: "forceps", tol: 4, say: n("Lay artificial dura over the whole gap", "用人工硬脑膜覆盖全部缺损") }, { do: "stitch", slit: "sew", n: 12, say: n("Sew it to the dura under the bone edge, all the way round", "环绕一周将其与骨缘下硬膜缝合") }],
    "bone-edges": [...bone4, ...["flapEdge1", "flapEdge2"].map((at, i) => ({ do: "hold" as const, ...(i ? {} : { in: "main" as const }), at, tool: "bipolar", s: 1.2, of: n(`the edge of the bone flap, side ${i + 1} of 2`, `骨瓣边缘（第${i + 1}处，共2处）`), ...(i ? {} : { first: (t: import("../core/theatre.ts").Theatre) => { show(t, true, "graft"); const q = t.pieceOf("bone-flap"); q.out = false; q.fade = 1; q.move = [32, -20, 15]; q.goal = [32, -20, 15]; q.vol.touchAll(); t.field.epoch++; } }) }))],
    closure: [{ do: "press", label: n("The flap has black marrow. The report put it back. Many surgeons would leave such bone out", "骨瓣板障黑染：原报告将其复位，不少术者会弃用这样的骨瓣") }, ...boneBack(V, ["plate0", "plate1", "plate2", "plate3"], [32, -20, 15]), ...closeScalp(12)],
  },
  hazards: {},
  synthetic: [
    "the skin cut in the old scar, its shape, and the three old plates",
    "the size of the bone flap (8 × 7 cm) and how it was freed from its healed edge",
    "where the old graft lies, and the pattern of the black staining, drawn after the words of the report",
    "that the tumour was hollowed out before its border was followed",
    "the shape and depth of the way into the ventricle, and that it is the atrium",
    "the brain retractor and the cottonoids, one of them in the opening of the ventricle",
    "a vein in the wall of the ventricle",
    "twelve stitches for the artificial dura, four plates for the bone",
    "the remark that many surgeons would not put stained bone back",
    "about 200 mL of blood lost from the tumour: not recorded",
    "volume of the wash, and the galea sewn and the skin stapled",
  ],
});
