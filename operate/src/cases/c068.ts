/** 068 · A smooth, round-headed growth, broad at its foot, where rectum turns into sigmoid: lifted, ringed, freed where fat and muscle run into each other, out in one piece, laid out, and the hole clipped shut. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { noise3 } from "../core/noise.ts";
import { blend, ellipsoid, rough, type Sdf } from "../core/sdf.ts";
import { Curve, smooth, type V3 } from "../core/vec.ts";
import { clipped, closing, fly, go, hingeUp, sessile, within } from "../fields/scopes.ts";
import { bench } from "../fields/thorax.ts";
import { n, op } from "./book.ts";

const AT: V3 = [6, -6, -46], LO: V3 = [-56, -40, -70], HI: V3 = [40, 41, 12];
/** The bowel where it turns: the far wall faces the scope, the way on goes off up and to the left, half-moon folds across it. */
const wall = (folds: number) => {
  const near = new Curve([[3, -3, 40], [3, -3, 0], [3, -3, -26]], 10), on = new Curve([[2, -2, -16], [-14, 10, -30], [-36, 24, -46], [-60, 34, -72]], 10);
  const tube = (c: Curve, r: number, gap: number, by: number, sd: number): Sdf => (x, y, z) => { const q = c.nearest([x, y, z]), s = q.u * c.length + 2.4 * noise3(x / 18, y / 18, sd), p = c.at(q.u), a = Math.atan2(y - p[1], x - p[0]), k = Math.floor(s / gap + 0.5), at = Math.abs(s - k * gap), half = smooth(-0.35, 0.75, Math.sin(a + k * 2.1 + sd)); return q.d - r + folds * by * half * Math.exp(-((at / 2.5) ** 2)) - 1.2 * Math.sin((s / gap) * Math.PI) ** 2; };
  const both = blend(9, tube(near, 31, 19, 7, 1), tube(on, 19, 17, 6.5, 3));
  return (x: number, y: number, z: number): number => { const d = both(x, y, z); return d > 14 || d < -30 ? d : d + 0.45 * noise3(x / 9, y / 9, z / 9) + 0.16 * noise3(x / 3, y / 3, z / 3); };
};
const bowel = wall(1), back = wall(0);
const foot = (() => { let z = -20; while (bowel(AT[0], AT[1], z) < 0) z -= 0.2; return [AT[0], AT[1], z] as V3; })();
const growth: Sdf = rough(blend(4, ellipsoid([foot[0], foot[1], foot[2] + 4.2], [12.4, 9.2, 8.6]), ellipsoid([foot[0] + 1.5, foot[1] + 1.5, foot[2] + 8], [8.4, 7.4, 6.4])), 0.35, 6, 5);
const LINING: VolSpec["layers"] = [{ kind: "sc-colonic", to: 1.7 }, { kind: "sc-blue" }];
function rectum(): FieldSpec {
  const w = sessile(bowel, foot, growth, { cap: [17.5, 14], linLo: LO, linHi: HI, lining: LINING, back, h: 0.84 }), eye = within(56, [2, -2, 6], [0, -1, -66], 82);
  return {
    ...eye, volumes: w.vols, regions: w.regions, margins: w.margins,
    props: [fly(eye.camera, [[4, -5, 20], [2, -2, 6], [3, -4, -4]], { aim: [[-5, 2, -50], [0, -1, -66], [4, -5, -64]], name: ["the endoscope", "内镜"] })],
    spots: { growth: [foot[0], foot[1], foot[2] + 13], ...Object.fromEntries(w.ring(1.1, 5).map((q, i) => [`j${i}`, q])), base: w.on(6, -14, 3.2), bed: w.on(6, -6, 5.6), left: w.on(-4, -3, 5.6), right: w.on(14, -8, 5.6) },
    breathes: [0.3, 0.5, 0.3], pulses: 0.2, lo: [-54, -42, -72], hi: [40, 40, 10],
  };
}
function shut(): FieldSpec {
  const c = closing(bowel, foot, [[-10, -2], [-3, -4], [6, -6], [14, -9], [21, -11]], 21, { linLo: LO, linHi: HI, lining: LINING, n: 6, floor: "sc-coat", h: 0.84, back });
  return { ...within(56, [2, -2, 2], [2, -3, -66], 82), volumes: c.vols, slits: c.slits, props: c.props, spots: { middle: foot }, breathes: [0.3, 0.5, 0.3], lo: [-54, -42, -72], hi: [40, 40, 10] };
}
/** The growth on a cork board: cuff of lining spread flat under it. */
function board(): FieldSpec {
  const top = 5, flat: Sdf = rough((x, y, z) => { const a = Math.atan2(y, x), r = Math.hypot(x / 18, y / 14.5) - 1 - 0.04 * Math.sin(a * 5 + 1) - 0.03 * Math.sin(a * 8); return Math.max(r * 14, Math.abs(z - top - 1) - 1.1 - 0.4 * noise3(x / 5, y / 5, 1)); }, 0.2, 3, 2), body = rough(blend(4, ellipsoid([0, 0, top + 5.4], [12.4, 9.2, 8.8]), ellipsoid([1.5, 1.5, top + 9.4], [8.4, 7.4, 6.4])), 0.35, 6, 5), floor: Sdf = (x, y, z) => top + 0.1 - z;
  const lies: Sdf = (x, y, z) => Math.max(blend(2, flat, body)(x, y, z), floor(x, y, z)), pins: V3[] = [[-15.6, 3, top + 2], [2, 11.8, top + 2], [15.6, -3, top + 2], [-2, -11.8, top + 2]];
  return bench({
    size: 74, rule: [2, -23, 6],
    volumes: [{ id: "cork", name: n("the cork board", "软木板"), solid: rough((x, y, z) => Math.max(Math.abs(x) - 29, Math.abs(y - 1) - 18.5, z - top, 1 - z), 0.18, 1.2, 3), lo: [-31, -20, 0], hi: [31, 22, 7], h: 0.6, moves: 0, still: true, layers: [{ kind: "sc-cork" }] }, { id: "piece", name: n("the growth, whole", "完整切除的病变"), solid: lies, lo: [-21, -17, 4], hi: [21, 17, 24], h: 0.42, moves: 0.1, still: true, layers: [{ kind: "sc-teratoma", in: (x, y, z) => body(x, y, z) - 0.7 }, { kind: "sc-colonic" }] }],
    props: pins.map((at, i) => ({ id: `pin${i}`, name: n("a pin", "固定针"), model: "sc-pin", at, dir: [0.12 * (i - 1.5), 0.1, 1] as V3, up: [0, 1, 0] as V3, size: 6 })),
    spots: { head: [1.5, 1.5, 20], ...Object.fromEntries(pins.map((q, i) => [`p${i}`, q])) },
  });
}
op({
  num: 68, field: rectum, also: { shut, board },
  steps: {
    inspection: [
      { do: "dial", label: n("CO₂ flow", "二氧化碳注气流量"), unit: "L/min", min: 0, max: 4, step: 0.5, start: 0, ok: [1, 2], on: (t, v) => t.body.gas(v > 2 ? 9 : 3) },
      go("scope", n("Advance to 15 cm from the anus, where the rectum turns", "进镜至距肛门15 cm（直肠乙状结肠交界处）"), { from: 0, to: 0.5 }),
      { do: "look", spots: ["growth"], tool: "sc-eye", s: 1.4, say: n("A smooth growth with a round head and a broad base. Its surface shows none of the usual pattern of the bowel lining", "隆起性病变，头部圆钝、基底宽、表面光滑，未见明显结肠黏膜结构") },
    ],
    injection: [{ do: "inject", spots: ["j0", "j1", "j2", "j3", "j4"], ml: 12, tint: 1, swell: 0.9, tool: "sc-needle", say: n("Inject under the lining round the base: saline with a little methylene blue. The base must rise", "于病变基底周围黏膜下注射含少量亚甲蓝的盐水，观察基底抬举") }],
    incision: [{ do: "sep", margin: "cap", tool: "sc-dual", share: 0.85, say: n("Cut the lining all round the outer edge of the base", "沿病变基底外缘环周切开黏膜"), then: (t) => { t.field.wheals.length = 0; t.body.lose(3); } }, { do: "seal", tool: "sc-coag" }],
    dissection: [
      go("scope", n("Bring the clear cap up to the edge", "透明帽贴近切缘"), { from: 0.5 }),
      { do: "flap", margin: "cap", tool: "sc-claw", turn: 1.15, first: (t) => hingeUp(t, "cap", [foot[0], foot[1] + 9.5, foot[2] + 1], [-1, 0, 0], [0, 0, 1], 7), say: n("Lift the lower edge so the blue layer under the growth opens", "掀起病变下缘，展开基底部蓝染的黏膜下层") },
      { do: "eat", region: "cushion", tool: "sc-dual", share: 0.58, say: n("Divide the blue layer in short strokes, along the wall and never into it", "平行于肠壁短促切开蓝染层，避免切向肌层") }, { do: "seal", tool: "sc-coag" },
      { do: "hold", at: "base", tool: "sc-dual", s: 1.4, of: n("the base: here there is no plane. Yellow fat runs in among the muscle fibres", "基底部：病变与固有肌层间无明显界限，脂肪组织与肌纤维混杂") },
    ],
    excision: [
      { do: "eat", region: "mixed", tool: "sc-dual", share: 0.5, say: n("Take the fat and strands close against the muscle. Do not cut into the growth", "紧贴固有肌层切断脂肪及纤维条索，不切入病变"), then: (t) => t.body.lose(4) },
      { do: "take", margin: "cap", tool: "sc-claw", say: n("The last strands give: grasp it whole", "最后的条索离断，病变完整切除，钳夹取出") },
    ],
    retrieval: [
      { do: "hold", in: "board", at: "head", tool: "sc-touch", s: 1.2, of: n("the growth, out of the bowel: smooth, its head hard. About 2.5 × 1.8 × 1.5 cm", "取出的病变：表面光滑，头部质硬，约2.5×1.8×1.5 cm") },
      ...[0, 1, 2, 3].map((i) => ({ do: "place", prop: `pin${i}`, tool: "sc-pinner", tol: 2.4, say: n(["Spread the cuff on cork and pin the oral side", "Pin the left side", "Pin the anal side", "Pin the right side, then into formalin"][i], ["将黏膜缘展平于软木板，固定口侧", "固定左侧缘", "固定肛侧", "固定右侧缘，随后置入福尔马林"][i]) }) as const),
    ],
    "bed-check": [
      { do: "wash", in: "main", at: "bed", ml: 60, of: n("the bed, through the scope", "经内镜冲洗创面") }, { do: "look", spots: ["left", "bed", "right"], tool: "sc-eye", s: 0.9, say: n("Go over the bed from side to side: muscle everywhere, no hole", "由一侧至另一侧逐处检查创面：固有肌层完整，无穿孔") }, { do: "seal", tool: "sc-coag", say: n("Any vessel that is bleeding, with a brief touch", "点触处理出血的血管") },
    ],
    "clip-closure": [
      { do: "stitch", in: "shut", slit: "hole", n: 6, tool: "sc-clipper", say: n("Close from one end with clips, edge to edge, until no bed shows", "自一端开始用软组织夹逐枚对合，至创面完全闭合"), then: clipped },
      { do: "dry", say: n("Suck out the gas as you come back", "退镜时吸尽肠腔气体"), then: (t) => t.body.gas(0) }, { do: "press", label: n("Withdraw the endoscope", "退镜") },
    ],
  },
  hazards: { rebiopsy: { notes: ["too-deep"] }, piecemeal: { notes: ["stray"], hurts: ["coat"] } },
  synthetic: [
    "CO₂ at 1 to 2 L/min",
    "12 mL of saline with methylene blue at five places",
    "the knife, the coagulating forceps and how the base is lifted",
    "four pins on a cork board, and formalin",
    "a 60 mL wash of the bed",
    "six clips",
    "blood loss of about 10 mL", "a clear cap on the tip of the scope",
  ],
});
