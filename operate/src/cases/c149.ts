/** 149 · Two brain tumours in one sitting through a coronal incision: right frontotemporal round the middle cerebral artery, then left frontal, each with its own bone flap, slack dural patch, drain and four plates. */
import type { Goal } from "../core/goals.ts";
import { fbm3 } from "../core/noise.ts";
import { both, grow, rough, ellipsoid, type Sdf } from "../core/sdf.ts";
import { addTissue } from "../core/tissue.ts";
import type { V3 } from "../core/vec.ts";
import { baked, bay, BONE, boneBack, boreHoles, closeScalp, cortex, dome, graftSheet, growth, lidded, meningeal, openStar, pane, pial, PIA, platesAt, round, seam, show, spill, turnScalp, vault, type Bay, type Dome, type P2, type Vault } from "../fields/skull.ts";
import { n, op } from "./book.ts";

addTissue("fish-flesh", "tumour", { a: [0.36, 0.30, 0.27], b: [0.52, 0.455, 0.41], c: [0.36, 0.022, 0.022], pattern: 1, size: 5.5, vessels: 0.9, sheet: 13, relief: [0.11, 0.09, 0.03], rough: 0.34, wet: 1, kPa: 8, ooze: 3 });
addTissue("grey-tumour", "tumour", { a: [0.255, 0.225, 0.215], b: [0.42, 0.375, 0.355], c: [0.34, 0.022, 0.022], size: 6, vessels: 0.7, sheet: 15, relief: [0.10, 0.10, 0.04], rough: 0.38, wet: 0.95, kPa: 25, ooze: 2.5 });
addTissue("tight-gyrus", "brain", { a: [0.50, 0.315, 0.255], b: [0.61, 0.435, 0.365], c: [0.40, 0.024, 0.026], under: [0.85, 0.35, 0.25], thin: 0.55, vessels: 1, sheet: 15, relief: [0.025, 0.02, 0.006], rough: 0.22, wet: 1, ooze: 1.4 });
addTissue("gauze-lining", "gel", { a: [0.50, 0.40, 0.29], b: [0.62, 0.54, 0.42], c: [0.32, 0.13, 0.08], pattern: 2, size: 0.8, relief: [0.05, 0.14, 0.10], rough: 0.6, wet: 0.6 });

/* the top of the forehead from behind: face at the top of the picture, the patient's right on the right */
const D0 = dome(88, 96), muscle0 = (x: number, y: number): number => Math.min(5.6, 0.34 * (Math.abs(x) - 64 - 0.0035 * (y + 4) ** 2));
const V0: Vault = {
  D: D0, win: pane(60, 40), box: { w: 60, h: 40 }, size: 176, view: { w: 206, h: 146 }, at: [0, 2], lean: [0, 0.14],
  cut: [[-99, -12], [-84, -30], [-58, -42], [-28, -48], [0, -50], [28, -48], [58, -42], [84, -30], [99, -12]], base: [[-99, 47], [99, 47]], hinge: 20,
  muscle: { thick: muscle0, fibre: [0.3, 1, 0] }, sutures: [[[0, -80], [1, -66], [0, -54]]],
  flapName: n("the frontal scalp flap", "额部头皮瓣"),
  regions: { right: { in: "muscle", region: (x) => 61 - x, lo: [61, -38, -60], hi: [90, 44, -14], name: n("the bone under the front of the right temporal muscle", "右侧颞线上方颞肌深面颅骨") }, left: { in: "muscle", region: (x) => x + 61, lo: [-90, -38, -60], hi: [-61, 44, -14], name: n("the bone under the front of the left temporal muscle", "左侧颞线上方颞肌深面颅骨") } },
};

interface Side { id: "R" | "L"; D: Dome; W: number; H: number; c: V3; r: V3; seed: number; kind: string; name: ReturnType<typeof n>; en: string; zh: string; mx: 1 | -1 }
const DR = dome(66, 84), DL = dome(74, 86);
const SIDES: Record<"R" | "L", Side> = {
  R: { id: "R", D: DR, W: 80, H: 60, c: DR.at(1, 0, PIA + 19), r: [22, 16.5, 18.5], seed: 11, kind: "fish-flesh", name: n("the right frontotemporal tumour, grey-white like fish flesh", "右额颞肿瘤（灰白色、鱼肉样）"), en: "right", zh: "右侧", mx: 1 },
  L: { id: "L", D: DL, W: 70, H: 60, c: DL.at(-1, 1, PIA + 17.5), r: [19, 16, 17], seed: 6, kind: "grey-tumour", name: n("the left frontal tumour, grey", "左额肿瘤（灰色）"), en: "left", zh: "左侧", mx: -1 },
};
const thin = (f: (x: number, y: number) => number): Sdf => f as unknown as Sdf;
function side(q: Side) {
  const { D, W, H, mx } = q, win = pane(W, H), hx = W * 0.408, hy = H * 0.408, holes: P2[] = [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]];
  const G = growth(D, q.c, q.r, { amp: 2.4, size: 11, seed: q.seed, top: PIA + 4.5 }), bed: Sdf = (x, y, z) => Math.max(G.bed(x, y, z)), C = cortex(D, { wave: 15, seed: q.seed, furrow: 4.4, swell: (x, y) => 0.5 * Math.exp(-((x / 26) ** 2) - (y / 21) ** 2) });
  // the furrow over the tumour in which the cortex is parted
  const line = C.folds.way([-15, 2], [15, -2], 6), graft = n("the slack dural patch", "减张硬膜补片");
  const V: Vault = {
    D, win, box: { w: W, h: H }, size: 130, view: { w: 152, h: 126 }, at: [0, 0], open: true, cut: [[-74, -40], [-40, -45], [0, -47], [40, -45], [74, -40]], base: [[-74, 44], [74, 44]], hinge: 15, holes,
    muscle: { thick: (x, y) => Math.min(5, 0.36 * (mx * x - 41 - 0.004 * y * y)), fibre: [0.4 * mx, 1, 0] },
    props: [...platesAt(D, holes.map((p, i) => ({ p, a: 0.79 * (i % 2 ? 1 : -1) + (i > 1 ? 3.14 : 0) })), 16), graftSheet("graft", D, round(W + 3, H + 3, 28, 0), graft, BONE - 0.1), { id: "drain", name: n("the subdural drain", "硬膜下引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 1.5, args: { along: [D.at(4 * mx, -4, BONE + 6), D.at(12 * mx, -18, BONE + 2), D.at(hx * mx, -hy, 1), D.at((hx + 7) * mx, -hy - 5, -3), D.at((hx + 16) * mx, -hy - 14, -9), D.at((hx + 30) * mx, -hy - 26, -10)] } }],
    tubes: meningeal(D, [{ p: [[mx * 30, -40], [mx * 24, -18], [mx * 12, -2], [mx * 2, 14], [-mx * 6, 36]], r: 0.95 }, { p: [[mx * 24, -18], [mx * 4, -20], [-mx * 20, -14], [-mx * 44, -16]], r: 0.7 }], BONE + 0.75),
  };
  const star = { c: [0, 0] as P2, corners: round(W - 8, H - 8, 5, 0, [0, 0], 2.6, 0.32), len: 14 };
  const vessels = pial(C, { not: (x, y) => G.plan(x, y) - 1, veins: [{ from: [-W / 2 - 3, 12], to: [8, H / 2 + 4], r: 1.15 }, { from: [W / 2 + 3, -8], to: [16, -H / 2 - 4], r: 1.0 }, { from: [-W / 2 - 3, -14], to: [-14, -H / 2 - 4], r: 0.8 }], arteries: [{ from: [W / 2 + 3, 10], to: [12, H / 2 + 4], r: 0.6 }, { from: [-W / 2 - 3, -2], to: [-22, -H / 2 - 4], r: 0.55 }] });
  const grey: Sdf = (x, y, z) => D.d(x, y, z) - C.deep(x, y) - 3;
  const top: Bay = {
    D, C, win, box: { w: W, h: H }, size: 84, lean: [0, 0.1], aim: 9, down: 17, h: 0.66, drape: 14, star,
    sag: () => -0.35, net: { count: 60, seed: q.seed, not: (x, y) => Math.min(...line.map((p) => Math.hypot(x - p[0], y - p[1]))) - 4 },
    brain: [{ kind: q.kind, in: G.solid }, { kind: "tight-gyrus", in: grey }, { kind: "whitematter" }],
    tubes: [...V.tubes!, ...vessels],
    regions: { door: { in: "brain", region: thin((x, y) => G.plan(x, y) + 3.2), lo: [-22, -18, -28], hi: [24, 18, 0], name: n("the softened cortex over the tumour", "肿瘤表面的皮层") } },
    slits: [{ id: "furrow", name: n("the furrow along the edge of the tumour", "沿肿瘤边界的脑沟"), path: C.lay(line), out: line.map((p) => D.up(...p)), depth: 5, max: 2.6, in: ["brain"], spring: 0.7 }, seam("hang", D, [...round(W - 2.5, H - 2.5, 25, 0), round(W - 2.5, H - 2.5, 25, 0)[0]], n("the dura, up to the bone edge all round", "硬膜与骨窗缘（环周）"), "silk")],
    spots: { tense: D.at(6, -10, BONE), speech: C.lay([[W / 2 - 9, -16]])[0] },
  };
  top.regions!.door.region = (x, y, z) => Math.max(G.plan(x, y) + 3.2, D.d(x, y, z) - PIA - 5.6);
  // in the depth: the cortex over it is open, the tumour lies in its bed
  const bedW: Sdf = grow(bed, 0.3), deepD = PIA + 19;
  const mca: { id: string; pts: V3[]; r: number }[] = q.id === "R" ? [
    { id: "m1", r: 1.5, pts: ([[-26, -7, 30], [-19, -8, 27], [-13, -10, 27.5], [-6, -11.4, 29], [2, -11.6, 30], [11, -10.6, 28.5], [18, -9.6, 25], [27, -9, 20]] as V3[]).map(([x, y, d]) => D.at(x, y, d)) },
    { id: "m2", r: 1.0, pts: ([[-6, -11.4, 29], [-1, -7.5, 33], [6, -4, 35.4], [13, 1, 34], [20, 5, 28], [27, 8, 22]] as V3[]).map(([x, y, d]) => D.at(x, y, d)) },
  ] : [];
  const deep: Bay = {
    D, C, win, box: { w: W, h: H }, micro: true, open: true, film: false, star, size: 58, at: [q.c[0], q.c[1] - 1], aim: 22, lean: [-0.03 * mx, 0.08], down: 40, h: 0.74, drape: 6,
    hollow: bedW, net: { count: 60, seed: q.seed, not: (x, y) => G.plan(x, y) - 1 },
    brain: [{ kind: "tight-gyrus", in: grey }, { kind: "gliosis", in: grow(bed, 4) }, { kind: "whitematter" }],
    extra: [
      { id: "tumour", name: q.name, solid: mca.length ? both(G.solid, (x, y, z) => 0.6 - Math.min(...mca.map((m) => Math.min(...m.pts.map((p) => Math.hypot(x - p[0], y - p[1], z - p[2]) - m.r))))) : G.solid, lo: G.lo, hi: G.hi, h: 0.66, moves: 0.35, beats: 0.4, layers: [{ kind: q.kind }] },
      { id: "lining", name: n("haemostatic gauze over the cavity", "覆盖瘤腔的止血纱布"), solid: ellipsoid([q.c[0], q.c[1], q.c[2] - q.r[2] - 30], [2, 2, 2]), lo: [G.lo[0], G.lo[1], G.lo[2] - 2], hi: [G.hi[0], G.hi[1], q.c[2] + 2] as V3, h: 0.8, moves: 0.35, layers: [{ kind: "gauze-lining" }] },
      ...(q.id === "R" ? [{ id: "rest", name: n("the part left by the internal capsule", "内囊前肢区残留部分"), solid: rough(ellipsoid(D.at(-13, 4, deepD + 15), [6.5, 5, 3.4]), 0.8, 4, 2), lo: [-24, -6, -66] as V3, hi: [1, 14, -34] as V3, h: 0.6, moves: 0.35, still: true, layers: [{ kind: q.kind }] }] : []),
    ],
    tubes: [...vessels, ...mca.map((m) => ({ id: m.id, name: m.id === "m1" ? n("the middle cerebral artery", "大脑中动脉") : n("a branch of the middle cerebral artery", "大脑中动脉分支"), kind: "pial-artery", flow: "artery" as const, critical: true, moves: 0.35, r: m.r, pts: m.pts }))],
    regions: {
      heart: { in: "tumour", region: rough(ellipsoid([q.c[0] + 1, q.c[1] + 2, q.c[2] + 5], [q.r[0] * 0.66, q.r[1] * 0.62, q.r[2] * 0.95]), 1.6, 7, 3), lo: [q.c[0] - q.r[0], q.c[1] - q.r[1], q.c[2] - q.r[2]], hi: [q.c[0] + q.r[0], q.c[1] + q.r[1], G.hi[2]], name: n("the middle of the tumour", "肿瘤中心") },
      front: { in: "tumour", region: (_x, y) => q.c[1] + 1 - y, lo: [G.lo[0], q.c[1] + 1, G.lo[2]], hi: G.hi, name: n("its front part, along the border with normal brain", "肿瘤前部，沿正常脑组织边界") },
      back: { in: "tumour", region: (_x, y) => y - q.c[1] - 1, lo: G.lo, hi: [G.hi[0], q.c[1] + 1, G.hi[2]], name: q.id === "R" ? n("its back part, off the middle cerebral artery and its branches", "肿瘤后部，自大脑中动脉及分支表面分离") : n("its back part, along the border with the speech area", "肿瘤后部，邻近语言功能区边界") },
      lining: { in: "lining", region: baked((x, y, z) => Math.max(Math.abs(bed(x, y, z) + 1.0 + 0.5 * fbm3(x / 4, y / 4, z / 4, 2)) - 0.95, z - q.c[2] + 2, mca.length ? 1.4 - Math.min(...mca.flatMap((m) => m.pts.map((p) => Math.hypot(x - p[0], y - p[1], z - p[2]) - m.r))) : -9), [G.lo[0], G.lo[1], G.lo[2] - 1], [G.hi[0], G.hi[1], q.c[2] - 1], 0.9), lo: [G.lo[0], G.lo[1], G.lo[2] - 1], hi: [G.hi[0], G.hi[1], q.c[2] - 1], name: n("the walls of the cavity, with haemostatic gauze", "瘤腔壁，铺覆止血纱布") },
    },
    props: [
{ id: "patty", name: n("a cottonoid on the brain edge", "脑缘保护棉片"), model: "patty", at: D.at(q.c[0] - mx * (q.r[0] + 5.5), q.c[1] - 7, PIA - 0.6), dir: D.up(-mx * 24, -7), up: [1, 0.25 * mx, 0], size: 13, args: { seed: 3, out: [-mx * 6, -16, 8] }, shown: true },
      { id: "drain", name: n("the subdural drain", "硬膜下引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 1.5, args: { along: [D.at(mx * (W / 2 - 3), -H / 2 + 8, BONE), D.at(mx * 20, -14, PIA + 1), D.at(mx * 14, -9, PIA + 7), D.at(mx * 6, -5, PIA + 16), D.at(-mx * 3, 1, PIA + 21), D.at(-mx * 9, 4, PIA + 21)] } },
    ],
    spots: { bed: D.at(0, 1, PIA + 34), bedA: D.at(11, 5, PIA + 29), bedB: D.at(-11, -4, PIA + 29), pulse: C.lay([[-mx * 27, 13]])[0], guard: C.lay([[mx * 22, -17]])[0], capsule: D.at(-13, 4, deepD + 12), art: D.at(2, -11.6, 29), bleed: D.at(8, 6, PIA + 28) },
  };
  const shut: Bay = { D, C, win, box: { w: W, h: H }, size: 84, lean: [0, 0.1], aim: 6, down: 10, h: 0.9, drape: 14, open: true, star, film: false, hollow: (x, y, z) => Math.max(bedW(x, y, z), D.d(x, y, z) - PIA - 7), brain: [{ kind: "gauze-lining", in: grow(bedW, 1.6) }, ...top.brain!.slice(1)], net: deep.net, tubes: vessels, props: [graftSheet("graft", D, round(W - 5, H - 5, 28, 0), graft)], slits: [seam("sew", D, [...round(W - 7, H - 7, 25, 0), round(W - 7, H - 7, 25, 0)[0]], n("the edge of the patch", "补片边缘"))] };
  const f = { V, top, deep, shut };
  const cap = q.en[0].toUpperCase() + q.en.slice(1);
  const craniotomy: Goal[] = [
    ...boreHoles(V).map((g, i): Goal => (i ? g : { ...g, in: `skull${q.id}` })),
    { do: "saw", margin: "bone-flap", tool: "bone-cutter", share: 0.8, say: n(`${cap}: join the four holes with the craniotome, ${q.id === "R" ? "8 × 6" : "7 × 6"} cm`, `${q.zh}：铣刀连接4孔，形成${q.id === "R" ? "8 × 6" : "7 × 6"} cm骨瓣`) },
    { do: "take", margin: "bone-flap", then: spill(q.id === "R" ? 60 : 40) }, { do: "seal", tool: "wax", say: n("Stop the extradural bleeding: wax on the bone, bipolar on the dura", "硬膜外止血：骨缘涂骨蜡，硬膜电凝") },
    { do: "stitch", in: `top${q.id}`, slit: "hang", n: 8, say: n("Hitch the dura up to the bone edge, all the way round", "沿骨窗缘环周悬吊硬膜") },
    { do: "hold", at: "tense", tool: "finger", s: 1.2, of: q.id === "R" ? n("the dura: it is tense", "硬膜：张力高") : n("the dura and the firm brain under it", "硬膜及其下质地偏硬的额叶") },
    ...(q.id === "R" ? [{ do: "dial" as const, label: n("ask the anaesthetist for relaxation; end-tidal CO₂ held at", "请麻醉医生协助降颅压，呼气末CO₂维持在"), unit: "mmHg", min: 24, max: 50, step: 1, start: 42, ok: [30, 38] as [number, number] }] : []),
    ...openStar(top, n("Nick the dura with the blade, then cut outwards from it in five lines to the bone edge", "尖刀在硬膜上切一小口，再向骨窗缘放射状剪开")),
  ];
  const resection: Goal[] = [
    ...(q.id === "L" ? [{ do: "hold" as const, at: "speech", tool: "probe", s: 1.6, of: n("the speech area behind the tumour, placed from the MRI: keep clear of it", "肿瘤后方语言功能区（按MRI定位）：注意避开") }] : []),
    { do: "cut", slit: "furrow", tool: "bipolar-cut", say: n("Coagulate and open the cortex in the furrow, along the border seen on the MRI", q.id === "R" ? "沿MRI所示增强边界，在脑沟处电凝并切开皮层" : "沿MRI所示肿瘤边界，在脑沟处电凝并切开皮层") },
    { do: "eat", region: "door", tool: "cusa", share: 0.55, say: n("Widen the opening until the tumour shows", "扩大皮层切口，显露肿瘤"), then: spill(20) },
    { do: "eat", in: `deep${q.id}`, region: "heart", tool: "cusa", share: 0.6, say: n(q.id === "R" ? "Grey-white, like fish flesh. Take out the middle first" : "Grey, with a moderate blood supply. Take out the middle first", q.id === "R" ? "肿瘤灰白色、鱼肉样，先行瘤内切除" : "肿瘤灰色，血供中等，先行瘤内切除") }, { do: "seal", tool: "fine-bipolar" },
    { do: "eat", region: "front", tool: "cusa", share: 0.62, then: spill(q.id === "R" ? 45 : 30) },
    { do: "eat", region: "back", tool: "cusa", share: q.id === "R" ? 0.5 : 0.62, say: q.id === "R" ? n("Now the part on the middle cerebral artery. Work along the vessels, never across them", "切除大脑中动脉旁的肿瘤，沿血管走行操作，不可横跨") : n("Now the part next to the speech area. Stay on the tumour side of the border", "切除邻近语言区的肿瘤，始终在肿瘤侧操作"), then: (t) => { show(t, false, "tumour"); spill(q.id === "R" ? 45 : 30)(t); } },
    ...(q.id === "R" ? [{ do: "look" as const, spots: ["capsule", "art"], say: n("Leave the small part by the front limb of the internal capsule. The artery is whole", "内囊前肢区少许肿瘤予以保留；大脑中动脉完整") }] : []),
    { do: "seal", tool: "fine-bipolar", say: n("Go over the whole bed with fine bipolar", "精细双极逐处彻底止血") }, { do: "wash", at: "bed", ml: 300, then: (t) => { t.field.blood.pool = 0; } },
    { do: "look", spots: ["bedA", "bedB", "pulse"], say: n("Wash and look again: nothing bleeds, and the brain pulsates", "反复冲洗后再查：无活动性出血，脑搏动良好") },
  ];
  const closure: Goal[] = [
    { do: "pack", region: "lining", layer: 0, say: n("Line the cavity with haemostatic gauze", "瘤腔壁铺覆止血纱布") },
    { do: "thread", prop: "drain", route: "drain", to: 1, tool: "catheter", say: n("Lay one drain under the dura", "硬膜下置引流管1根") },
    { do: "place", in: `shut${q.id}`, prop: "graft", tool: "forceps", tol: 4, first: (t) => show(t, false, "turned0", "turned1", "turned2", "turned3", "turned4") }, { do: "stitch", slit: "sew", n: 12, say: n("Sew the patch in slack and watertight, all the way round", "减张严密缝合补片一周") },
    ...boneBack(V, ["plate0", "plate1", "plate2", "plate3"], [30 * -mx, -16, 15], `skull${q.id}`).map((g, i): Goal => (i ? g : { ...g, first: (t) => { g.first?.(t); show(t, true, "graft", "drain"); for (const id of t.field.tubes.keys()) t.field.show(id, false); } })),
  ];
  return { ...f, craniotomy, resection, closure };
}
const R = side(SIDES.R), L = side(SIDES.L);
op({
  num: 149, field: () => vault(V0),
  also: { skullR: () => vault(R.V), topR: () => bay(R.top), deepR: () => bay(R.deep), shutR: () => bay(R.shut), skullL: () => vault(L.V), topL: () => bay(L.top), deepL: () => bay(L.deep), shutL: () => bay(L.shut), skin: () => lidded(V0) },
  steps: {
    incision: [
      ...turnScalp(V0, { cut: n("Cut the scalp from ear to ear, in front of the coronal suture", "冠状切开头皮，不超过冠状缝"), turn: n("Turn the frontal flap forwards over the face, with the periosteum", "连同骨膜将额部头皮瓣向前翻转") }).map((g, i): Goal => (i === 1 ? { ...g, of: n("the scalp arteries: coagulate them and clip the edges", "头皮动脉：电凝止血并上头皮夹") } as Goal : g)),
      { do: "clear", region: "right", tool: "elevator", share: 0.55, say: n("Right: strip part of the temporal muscle down from its line", "右侧：自颞线上剥离部分颞肌") },
      { do: "clear", region: "left", tool: "elevator", share: 0.55, say: n("Left: the same", "左侧：同法剥离") }, { do: "seal", then: spill(20) },
    ],
    "right-craniotomy": R.craniotomy, "right-resection": R.resection, "right-closure": R.closure, "left-craniotomy": L.craniotomy, "left-resection": L.resection, "left-closure": L.closure,
    closure: [{ do: "hold", in: "skin", at: "scalp-cut", tool: "needle", s: 2, of: n("the temporal muscle and the deep layer of the scalp, the flap laid back: absorbable stitches", "头皮瓣复位后，可吸收线缝合颞肌与帽状腱膜") }, ...closeScalp(16, n("Then the skin, with staples", "皮肤缝合器缝合皮肤"), { galea: false })],
  },
  hazards: { "dura-slash": { notes: ["setting"], hurts: ["brain"] } },
  synthetic: [
    "the exact line of the scalp cut and how much of the temporal muscle is stripped",
    "where each bone window lies on the forehead and temple",
    "end-tidal carbon dioxide of 30 to 38 mmHg while the tense dura is opened",
    "the dura cut into five leaves",
    "the size and depth of both tumours as modelled: about 4 to 4.5 cm across under each window, less than the 8 cm on the scan",
    "which furrow is opened, and the opening made in the cortex over each tumour",
    "the course of the middle cerebral artery over the floor of the cavity",
    "the size of the part left by the internal capsule",
    "how the 300 mL of blood loss is spread over the steps",
    "eight hitch stitches, twelve stitches for each patch, the place where each drain leaves",
    "the edge of the speech area pointed out from the MRI: the record does not say how it was found",
    "scalp clips, bone wax and the ultrasonic aspirator as the tools used",
    "the muscle and deep layer of the scalp stitched and the skin stapled",
  ],
});
