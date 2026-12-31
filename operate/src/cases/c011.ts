/** 011 · A stalked growth at the mouth of the left upper lobe, taken off through a flexible bronchoscope: down past the cords, round both lungs, snare, basket, a light touch of argon on the base. */
import type { FieldSpec } from "../core/field.ts";
import { both, cut, ellipsoid, grow, sphere, type Sdf } from "../core/sdf.ts";
import { add, Curve, type V3 } from "../core/vec.ts";
import { polyp } from "../fields/lumen.ts";
import { airLayers, ducts, ended, fly, froth, go, LUNG, standAt, throat, within } from "../fields/scopes.ts";
import { n, op } from "./book.ts";

/* ---------------- the right side ---------------- */
function right(): FieldSpec {
  const W = LUNG.right.map((d, i) => (i === 0 || i === 1 || i === 6 ? d : ended(d))), w = ducts(W), eye = within(19, [0, 0.4, 6], [0, 0.2, -16], 80), c = W.map((d) => new Curve(d.path, 8));
  const foam = froth(c, w.inside, [[0, 0.36, 1.5], [0, 0.45, 1.1], [0, 0.62, 1.4], [6, 0.2, 1.5], [6, 0.45, 1.2], [5, 0.3, 1.2], [1, 0.35, 1.3]], 3);
  return {
    ...eye, volumes: [{ id: "wall", name: n("the right bronchi", "右侧支气管"), solid: w.solid, lo: [-13, -16, -82], hi: [30, 14, 12], h: 0.52, moves: 0.5, critical: true, still: true, layers: airLayers(w) }, { id: "foam", name: n("white frothy sputum", "白色泡沫痰"), solid: foam, lo: [-10, -14, -66], hi: [18, 8, 4], h: 0.34, layers: [{ kind: "sc-froth" }] }],
    regions: { foam: { in: "foam", region: () => -9, lo: [-10, -14, -66], hi: [18, 8, 4], name: n("the white frothy sputum", "白色泡沫痰") } },
    props: [fly(eye.camera, [[0, 0.4, 6], [0, 0.3, -8], [-0.6, 0, -22], [-1, -0.6, -34]], { ahead: 22, name: ["the bronchoscope", "支气管镜"] })],
    spots: { upper: [8, 1, -17], middle: [-0.4, 4, -48], apical: [0, -7, -49], basal: [-1, -3, -61] }, breathes: [0.1, 0.3, 0.6], lo: [-13, -16, -82], hi: [30, 14, 12],
  };
}
/* ---------------- the left side: the growth, and the lower lobe beyond ---------------- */
const HEAD: V3 = [-2.6, 1.2, -25.4], FOOT: V3 = [-7.7, 3.2, -28.6];
function left(): FieldSpec {
  const W = LUNG.left.map((d, i) => (i === 0 || i === 1 || i === 4 ? d : ended(d))), w = ducts(W, { seed: 3 }), eye = within(16, [0, 0, 6], [0, 0, -14], 80), c = W.map((d) => new Curve(d.path, 8));
  const tumour = both(polyp(HEAD, 4.1, FOOT, 1.3), w.inside), stalk: Sdf = ellipsoid([-7.3, 3, -28.4], [1.5, 1.7, 1.7]);
  const foam = froth(c, w.inside, [[4, 0.42, 1.3], [4, 0.6, 1.1], [4, 0.8, 1.3], [5, 0.3, 1.1], [0, 0.55, 1.1]], 5);
  return {
    ...eye,
    volumes: [
      { id: "wall", name: n("the wall of the bronchus", "支气管壁"), solid: w.solid, lo: [-23, -17, -72], hi: [15, 15, 12], h: 0.46, moves: 0.5, critical: true, layers: [{ kind: "sc-raw", in: (x, y, z) => Math.hypot(x - FOOT[0], y - FOOT[1], z - FOOT[2]) - 2 }, ...airLayers(w).slice(0, 3), { kind: "sc-airway", to: 1.5 }, { kind: "meniscus" }] },
      { id: "growth", name: n("the growth", "肿物"), solid: tumour, lo: [-13, -4, -36], hi: [2, 9, -19], h: 0.22, layers: [{ kind: "sc-hamartoma" }] },
      { id: "foam", name: n("white frothy sputum", "白色泡沫痰"), solid: foam, lo: [-4, -15, -52], hi: [8, 2, -2], h: 0.32, layers: [{ kind: "sc-froth" }] },
    ],
    regions: {
      bed: { in: "growth", region: (x, y, z) => stalk(x, y, z) - 0.6, lo: [-10, 0.6, -31], hi: [-5, 5.4, -26], name: n("the base, the surface only", "基底（仅限表层）") },
      foam: { in: "foam", region: () => -9, lo: [-4, -15, -52], hi: [8, 2, -2], name: n("the white frothy sputum", "白色泡沫痰") },
    },
    margins: [{ id: "stalk", in: "growth", region: cut(grow(tumour, 1), stalk), lo: [-10.5, 0, -32], hi: [-3.5, 6.5, -25], width: 0.4, name: n("the stalk, just above its root", "瘤蒂（根部稍上方）") }],
    props: [
      fly(eye.camera, [[0, 0, 6], [0, 0, -2], [2.2, -1.4, -14], [1.4, -1.4, -20], [2.2, -3, -29]], { aim: [[0, 0, -14], [-2.4, 1, -24], [-4.6, 1.8, -28], [1, -2, -40], [3.6, -5.6, -49]], name: ["the bronchoscope", "支气管镜"] }),
      { id: "loop", name: n("the snare", "圈套器"), model: "snare-loop", at: [-6, 2.5, -27.5], dir: [-0.78, 0.32, -0.52], up: [0.2, 0.9, 0.2], size: 5 },
      { id: "basket", name: n("the foreign-body basket", "异物网篮"), model: "sc-basket", at: HEAD, dir: [0.2, -0.1, 1], up: [0, 1, 0], size: 4.8 },
    ],
    spots: { head: [-1.8, 0.6, -21.6], stalk: [-6, 2.4, -26.8], root: [-7, 2.8, -28], upper: [-6.5, 2.8, -34], apical: [2.9, -8, -41], basal: [3.6, -5.6, -48], main: [3, -5, -12] }, breathes: [0.1, 0.3, 0.6], lo: [-23, -17, -72], hi: [15, 15, 12],
  };
}
op({
  num: 11, field: () => throat(), also: { right, left },
  steps: {
    "airway-survey": [
      { do: "look", spots: ["epiglottis", "cordL", "cordR"], tool: "sc-eye", say: n("Epiglottis normal; both cords move, and evenly", "会厌正常；双侧声带活动对称") },
      go("scope", n("Hold to pass between the cords, without touching them. Ease off when it catches", "按住推进，自两侧声带之间通过，勿触碰；遇阻力即松"), { to: 0.4 }),
      go("scope", n("On down the windpipe to the fork", "沿气管继续推进至隆突"), { from: 0.4 }),
      { do: "look", spots: ["back", "carina"], tool: "sc-eye", say: n("The soft back wall moves normally. The fork is a sharp edge", "膜部活动正常，隆突锐利") },
      go("scope", n("Into the right main bronchus first", "先进入右主支气管"), { in: "right", to: 0.36 }),
      { do: "clear", region: "foam", tool: "suction", share: 0.7, say: n("Plenty of white froth lies here. Suck it clear", "管腔内较多白色泡沫痰，吸引清除") },
      go("scope", n("Go on down, past the upper lobe", "越过右上叶开口继续推进"), { from: 0.36 }),
      { do: "look", spots: ["middle", "apical", "basal"], tool: "sc-eye", say: n("Middle lobe, top of the lower lobe, base: smooth lining, open, nothing growing", "中叶、下叶背段及基底段：黏膜光滑，管腔通畅，未见新生物") },
    ],
    lesion: [
      go("scope", n("Draw back to the fork, then into the left main bronchus", "退回隆突，再进入左主支气管"), { in: "left", to: 0.3 }),
      { do: "look", spots: ["head", "stalk"], tool: "sc-eye", say: n("A round, smooth growth on a stalk sits in the mouth of the left upper lobe and partly blocks it", "左肺上叶开口处可见圆形、带蒂、表面光滑的新生物，部分阻塞管腔") },
      { do: "hold", at: "head", tool: "probe", s: 1.4, of: n("the growth: rather firm, and it swings on its stalk", "肿物：质地偏硬，可随蒂摆动") },
    ],
    snare: [go("scope", n("Close in on it, and bring its stalk into view", "靠近肿物，显露瘤蒂"), { from: 0.3 , to: 0.5 }), { do: "place", prop: "loop", tool: "holder", tol: 3.4, say: n("Open the snare, pass it over the growth and let it lie just above the root of the stalk", "张开圈套器套过肿物，落于蒂根部稍上方") }],
    resection: [
      { do: "dial", label: n("inspired oxygen, before any current", "通电前的吸入氧浓度"), unit: "%", min: 21, max: 100, step: 1, start: 60, ok: [21, 30], on: (t, v) => t.body.add({ id: "fio2", spo2: v < 35 ? -1.8 : 0.8, on: 10, last: Infinity, off: 10 }) },
      { do: "sep", margin: "stalk", tool: "snare", share: 0.55, say: n("Tighten slowly and burn through the stalk in short bursts", "缓慢收紧圈套，边凝边切，逐步切断瘤蒂"), then: (t) => { t.field.show("loop", false); t.body.lose(3); } },
    ],
    retrieval: [
      { do: "place", prop: "basket", tool: "holder", tol: 3.4, say: n("Bring the open basket over the loose growth and close it", "张开网篮套住离断的肿物并收紧") },
      { do: "take", margin: "stalk", tool: "grasper", say: n("Draw basket, growth and scope out together", "网篮、肿物与气管镜一并退出"), then: (t) => { t.field.show("basket", false); standAt(t, "scope", 0); } },
    ],
    "base-apc": [
      go("scope", n("Go back in, down to the base", "再次进镜至肿瘤基底"), { to: 0.5 }),
      { do: "eat", region: "bed", tool: "sc-apc", share: 0.6, say: n("Brush the base with argon in light, quick touches. Whiten the surface and go no deeper", "氩气刀轻快扫过基底，仅使表层变白，不可向深部烧灼"), then: (t) => { t.body.end("fio2"); t.field.take("wall", sphere(FOOT, 1.7), add(FOOT, [-2.5, -2.5, -2.5]), add(FOOT, [2.5, 2.5, 2.5]), { at: FOOT, dry: 0.1 }); } },
    ],
    lavage: [{ do: "wash", at: "root", ml: 60, say: n("Rinse the base and the bronchus with saline", "生理盐水充分灌洗基底及支气管") }, { do: "dry", say: n("Suck the return into the trap: for cytology, sequencing and culture", "回吸灌洗液入标本瓶：送细胞学、二代测序及培养") }],
    haemostasis: [{ do: "seal", tool: "sc-norad", say: n("Spray 1:10 000 noradrenaline on whatever still oozes", "对仍有渗血处喷洒1:10 000去甲肾上腺素") }],
    "left-airways": [
      go("scope", n("On into the left lower lobe", "继续进入左肺下叶"), { from: 0.5 }),
      { do: "clear", region: "foam", tool: "suction", share: 0.6, say: n("Suck the froth out of the lower lobe", "吸净下叶支气管内白色泡沫痰") },
      { do: "look", spots: ["apical", "basal"], tool: "sc-eye", say: n("The lower lobe is open, its lining smooth: no other growth", "下叶各支气管通畅，黏膜光滑，未见其他新生物") },
    ],
    finish: [
      { do: "look", spots: ["root"], s: 2.2, tool: "sc-eye", first: (t) => standAt(t, "scope", 0.5), say: n("Back to the base, and wait: no bleeding", "退回基底处观察片刻：无活动性出血") },
      { do: "press", label: n("Withdraw the scope and hand over to the anaesthetist", "退镜，交由麻醉医生处理") },
    ],
  },
  hazards: { "deep-base-burn": { hurts: ["wall"], notes: ["outside"] }, "energise-high-oxygen": { notes: ["setting"] } },
  synthetic: [
    "size of the growth (about 8 mm) and of its stalk, and which wall it springs from",
    "inspired oxygen of 30% or less before current (usual advice for airway electrosurgery)",
    "60 mL of saline for the lavage",
    "that the growth swings on its stalk when it is touched",
    "where the froth lies, and the shape of the airway and its branches",
    "2 seconds of watching the base before withdrawal; blood loss of a few millilitres",
  ],
});
