/** 009 · A tumour of the muscle coat at the top of the stomach, stuck to the serosa: marked, lifted on blue, its lining turned up on a thread, the muscle opened over it, fluid driven in with the needle drawn back, and the tumour freed whole off a coat as thin as gauze. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { noise3 } from "../core/noise.ts";
import { ellipsoid, type Sdf } from "../core/sdf.ts";
import { add, smooth, type V3 } from "../core/vec.ts";
import { clipped, closing, coats, fly, go, hingeUp, patchy, within } from "../fields/scopes.ts";
import { n, op } from "./book.ts";

const AT: V3 = [2, -2, -41], LO: V3 = [-62, -52, -56], HI: V3 = [62, 54, -14];
/** The top of the stomach blown up with gas, its folds running across; `bulge` how far the tumour pushes the lining in. */
const fundus = (bulge: number, folds = 1): Sdf => { const big = ellipsoid([0, 2, 0], [68, 58, 50]); return (x, y, z) => { let d = big(x, y, z); if (d > 16 || d < -26) return d; const r = Math.hypot(x - AT[0], y - AT[1]), away = smooth(23, 38, r), w = noise3(x / 31, y / 31, z / 31 + 2), s = (x * 0.42 + y * 0.9 + 15 * w + 5 * noise3(x / 13, y / 13, z / 13 + 5)) / 15, f = Math.abs(((s % 1) + 1) % 1 - 0.5) * 2; d += folds * away * (5.2 * (0.5 + 0.5 * Math.cos(Math.PI * Math.min(1, f * 1.25))) * (0.75 + 0.5 * noise3(x / 17, y / 17, 8)) - 1.2); return d + bulge * Math.exp(-((r / 13.5) ** 2.6)) + 0.3 * noise3(x / 6, y / 6, z / 6); }; };
const eyeAt = (): ReturnType<typeof within> => within(62, [0, 1, 8], [1, 0, -64], 80);
const shaft = { id: "shaft", name: n("the scope itself, turned back on itself", "反转的内镜镜身"), model: "sc-shaft", at: [0, 0, 0] as V3, up: [0, 1, 0] as V3, size: 5, shown: true, args: { along: [[-54, 30, -40], [-44, 24, -30], [-34, 20, -16], [-24, 18, 2]] as V3[] } };
function stomach(): FieldSpec {
  const w = coats(fundus(9), AT, { r: [15, 13, 8], deep: 11 }, { cap: [20.5, 18.5], linLo: LO, linHi: HI, back: fundus(9, 0) }), eye = eyeAt(), marks = w.ring(0.84, 14), low = w.on(4, -18.5);
  return {
    ...eye, volumes: w.vols, regions: w.regions,
    margins: [...w.margins, { id: "marks", in: "lining", region: () => 9, lo: [0, 0, 0], hi: [1, 1, 1], along: marks, width: 0.9, name: n("the marks", "标记点") }],
    props: [
      fly(eye.camera, [[0, 1, 8], [0, 0, 2], [1, -1, -6]], { aim: [[1, 0, -64], [1, -1, -62], [2, -2, -60]], name: ["the endoscope", "内镜"] }), shaft,
      { id: "dots", name: n("the marks", "标记点"), model: "sc-dots", at: [0, 0, 0], up: [0, 1, 0], size: 2, args: { along: marks.map((q) => add(q, [0, 0, 0.25])) } },
      { id: "floss", name: n("a clip tied to dental floss", "系有牙线的钛夹"), model: "sc-floss", at: add(low, [0, 1.4, 0.4]), dir: [0.1, 0.2, 1], up: [0, 1, 0], size: 9, args: { along: [[0, 0, 7.2], [1, 3, 14], [0, 12, 26], [-6, 24, 40]] as V3[] } },
      { id: "floss2", name: n("the floss, drawn tight", "收紧的牙线"), model: "sc-floss", at: [3, 14.5, -14], dir: [0.1, 0.75, 0.7], up: [0, 0.7, -0.75], size: 9, args: { along: [[0, 0, 7.2], [0, 1, 14], [-2, 0, 24], [-4, 2, 40]] as V3[] } },
    ],
    spots: { lesion: w.on(2, -2), ...Object.fromEntries(w.ring(1.12, 6).map((q, i) => [`j${i}`, q])), ...Object.fromEntries([[-12, -2], [2, -14], [15, -1], [3, 10]].map(([x, y], i) => [`u${i}`, w.on(x, y, 8.4)])), tumour: w.on(2, -2, 5.4), bed: w.on(2, -2, 9.4), edge: w.on(-12, 6, 6), bleed: w.on(12, -10, 6) },
    breathes: [0.2, 0.6, 0.5], lo: [-60, -50, -64], hi: [60, 52, 8],
  };
}
const LINING: VolSpec["layers"] = [{ kind: "sc-flecks", in: (x, y, z) => Math.max(patchy(9, -0.02, 3)(x, y, z), fundus(1.5)(x, y, z) - 1.6) }, { kind: "sc-pits", to: 1.6 }, { kind: "sc-blue" }];
function shut(): FieldSpec {
  const c = closing(fundus(1.5), AT, [[-19, 3], [-9, 1], [2, -1], [13, -4], [23, -7]], 17, { linLo: LO, linHi: HI, lining: LINING, n: 7, back: fundus(1.5, 0) });
  return { ...within(62, [1, -1, -4], [2, -2, -62], 80), volumes: c.vols, slits: c.slits, props: [shaft, ...c.props], spots: { bed: [2, -1, -48], middle: [2, -1, -42] }, breathes: [0.2, 0.6, 0.5], lo: [-60, -50, -64], hi: [60, 52, 8] };
}
op({
  num: 9, field: stomach, also: { shut },
  steps: {
    marking: [
      { do: "dial", label: n("CO₂ flow", "二氧化碳注气流量"), unit: "L/min", min: 0, max: 4, step: 0.5, start: 0, ok: [1, 2], on: (t, v) => t.body.gas(v > 2 ? 9 : 3) },
      { do: "look", spots: ["lesion"], tool: "sc-eye", s: 1, say: n("High on the back wall of the fundus a smooth mound pushes the lining in. The black shaft is the scope itself, turned back", "胃底后壁可见黏膜下隆起，表面光滑；视野内黑色镜身为反转的内镜") }, go("scope", n("Bring the tip closer", "镜头靠近病灶"), { to: 0.5 }),
      { do: "sep", margin: "marks", tool: "sc-dual", share: 0.8, say: n("Touch the knife to the lining all the way round, 3 mm outside the mound", "用刀尖在病灶外缘逐点电凝标记一周"), then: (t) => t.field.show("dots") },
    ],
    lift: [{ do: "inject", spots: ["j0", "j1", "j2", "j3", "j4", "j5"], ml: 12, tint: 1, swell: 1.05, tool: "sc-needle", say: n("Inject methylene blue in saline, 3 mm outside the marks, at each place. The lining rises and turns blue", "于标记点外侧0.3 cm逐点注射亚甲蓝盐水混合液，黏膜隆起良好、呈蓝色") }],
    incision: [
      { do: "sep", margin: "cap", tool: "sc-dual", share: 0.85, say: n("Cut the lining all round, just outside the marks, down into the blue", "沿标记点外缘环周切开黏膜，直至蓝染的黏膜下层"), then: (t) => { t.field.wheals.length = 0; t.body.lose(4); } }, { do: "seal", tool: "sc-coag" },
    ],
    traction: [
      { do: "place", prop: "floss", tool: "sc-clipper1", tol: 4, say: n("Fix a clip, tied to floss, on the edge on the anal side", "将系有牙线的钛夹固定于病灶肛侧黏膜缘") },
      { do: "flap", margin: "cap", tool: "sc-claw", turn: 2.5, first: (t) => { hingeUp(t, "cap", [2, 13, -40], [-1, 0, 0], [0, 0, 1], 9); t.field.show("dots", false); }, say: n("Pull on the floss outside the mouth: the flap stands up and the blue layer opens", "体外牵拉牙线，黏膜瓣掀起，黏膜下层充分展开"), then: (t) => { t.field.show("floss", false); t.field.show("floss2"); } },
      { do: "eat", region: "cushion", tool: "sc-dual", share: 0.6, say: n("Divide the blue submucosa until the muscle lies bare", "切开蓝染的黏膜下层，显露固有肌层") },
    ],
    "mp-incision": [
      go("scope", n("Closer still", "进一步靠近"), { from: 0.5 }),
      { do: "eat", region: "coat", tool: "sc-dual", share: 0.62, say: n("Open the muscle over the tumour fibre by fibre", "逐层切开肿瘤表面固有肌层"), then: (t) => t.body.lose(6) }, { do: "seal", tool: "sc-coag" },
      { do: "hold", at: "tumour", tool: "sc-sheath", s: 1.6, of: n("the tumour: firm to the sheath. It lies hard on the serosa", "肿瘤：触之质韧，紧贴浆膜层") },
    ],
    "subserosal-injection": [
      { do: "press", label: n("Needle drawn back into its sheath", "确认针头已收回外鞘内"), cue: "click" },
      { do: "inject", spots: ["u0", "u1", "u2", "u3"], ml: 8, tint: 1, swell: 0.7, tool: "sc-sheath", say: n("Press the blunt sheath on the serosa beside the tumour while the assistant injects hard. A space opens", "将外鞘抵住肿瘤旁浆膜层，助手加压注射，浆膜增厚、形成新的操作间隙"), then: (t) => { t.field.wheals.length = 0; t.field.show("gap"); } },
    ],
    dissection: [
      { do: "eat", region: "gap", tool: "sc-dual", share: 0.42, say: n("Follow the blue space round the tumour, on its capsule, off the serosa", "沿蓝染间隙紧贴包膜分离肿瘤，保护浆膜层") },
      { do: "take", margin: "mass", tool: "sc-claw", say: n("It is free, whole, about 2.6 by 3.0 cm. Draw it out with the scope", "肿瘤完整游离，约2.6×3.0 cm，随内镜取出"), then: (t) => { t.field.show("floss2", false); t.field.show("gap", false); t.toss("cap"); t.body.lose(6); } },
      { do: "look", spots: ["bed", "edge"], tool: "sc-eye", s: 1, say: n("The bed: serosa as thin as gauze, fat shining through, and no hole", "创面可见薄纱样浆膜层，透见脂肪，完整无穿孔") },
    ],
    closure: [
      { do: "seal", tool: "sc-coag", say: n("Any small vessel left in the bed", "处理创面残余小血管") }, { do: "hold", at: "bed", tool: "hand", s: 1.6, of: n("the belly, felt from outside: soft. The airway pressure has hardly risen", "体外触诊腹部：柔软不胀，气道压无明显升高"), reads: { label: n("airway pressure", "气道压"), from: 14, to: 16, unit: "cmH₂O", digits: 0 } },
      { do: "stitch", in: "shut", slit: "hole", n: 7, tool: "sc-clipper", say: n("Clip by clip from one end: take one edge, then the other, and close", "自一端开始逐枚夹闭：先夹一侧缘，再带向对侧缘后释放"), then: clipped },
      { do: "dry", say: n("Suck the gas out of the stomach", "吸尽胃内气体"), then: (t) => t.body.gas(0) }, { do: "press", label: n("Withdraw the endoscope", "退镜") },
    ],
  },
  hazards: { "needle-into-serosa": { hurts: ["serosa"] }, "ignore-distension": { notes: ["setting"] } },
  synthetic: [
    "CO₂ at 1 to 2 L/min",
    "marks 3 mm outside the mound; 12 mL injected at six places for the lift, 8 mL at four places under the tumour",
    "the thread is tightened by turning the flap up with the forceps",
    "a touch with coagulating forceps on small vessels in each layer",
    "blood loss of about 15 mL",
    "the tumour feels firm",
    "seven clips",
    "the feel of the belly and the airway pressure checked before closure",
  ],
});
