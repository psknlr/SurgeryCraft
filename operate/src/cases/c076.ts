/** 76 · An insulinoma in the neck of the pancreas, lit up by a green dye, marked by its glow and shelled out. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, cross, mad, mul, norm, sub, type V3 } from "../core/vec.ts";
import { blend, both, cut, ellipsoid, grow, rind, rough, tube, union } from "../core/sdf.ts";
import { apron, bagOut, closeUp, core, dome, front, laid, land, liver, morePorts, openEntry, pancreas, patches, scope, slope, stomach, wave, type PortAt } from "../fields/lap.ts";
import { around, colon } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, 0], mm: 10, name: ["camera", "观察孔"] },
  { at: [58, 26], mm: 12, name: ["left working", "左侧主操作孔"] },
  { at: [-58, 26], mm: 5, name: ["right working", "右侧操作孔"] },
  { at: [-84, 62], mm: 5, name: ["right subcostal", "右肋缘下辅助孔"] },
];
const EYE: V3 = [2, 12, 74], TO: V3 = [2, -8, -34];
const GLAND: V3[] = [[88, 16, -66], [62, 9, -58], [36, 1, -50], [14, -5, -43], [-6, -9, -40], [-24, -16, -44], [-38, -28, -48]];
const PAN = pancreas(GLAND, (u) => 13.6 - 2.2 * Math.sin(Math.PI * Math.min(1, Math.max(0, (u - 0.35) / 0.55))) + 6 * Math.max(0, u - 0.82) / 0.18);
const SKIN = land(PAN, EYE, sub([-5, -9.5, -34], EYE)), OUTWARD = slope(PAN, SKIN, 5), T = mad(SKIN, OUTWARD, -3), SIGHT = norm(sub(T, EYE));
const TUM = rough(ellipsoid(T, [7.5, 5.2, 5]), 0.5, 4, 2), ACROSS = norm(cross(SIGHT, [0, 1, 0])), UP = cross(ACROSS, SIGHT);
/** The edge of the glow on the surface: where the mark goes. */
const RING = Array.from({ length: 15 }, (_, i): V3 => { const a = (i / 14) * 1.96 * Math.PI, all = blend(3, PAN, TUM); for (let k = 1; k > 0.4; k -= 0.06) { const q = land(all, EYE, sub(add(T, add(mul(ACROSS, 9.8 * k * Math.cos(a)), mul(UP, 8.2 * k * Math.sin(a)))), EYE)); if (Math.hypot(q[0] - T[0], q[1] - T[1], q[2] - T[2]) < 13) return q; } return T; });
const LIFT: V3 = [0, 30, -8], DROP: V3 = [0, -14, 6];

function field(mode: "white" | "nir" | "after" = "white"): FieldSpec {
  const lit = mode !== "white", kind = (white: string, nir: string): string => (lit ? nir : white);
  const back = dome({ c: [0, 0, 20], r: [122, 92, 112], lo: [-122, -98, -102], hi: [122, 98, 66], h: 3.1, thick: 9, still: true });
  const sto = stomach({ pts: [[86, 50, -62], [66, 30, -36], [34, 15, -20], [2, 12, -16], [-26, 13, -22], [-46, 7, -36], [-54, -4, -46]], r: (u) => 25 - 9 * u + 3 * Math.sin(u * 9) - 3 * Math.max(0, u - 0.85) / 0.15, fundus: false });
  const duo = tube([[-54, -4, -46], [-64, -14, -50], [-66, -32, -50], [-56, -52, -48], [-30, -62, -48], [6, -68, -54], [44, -64, -66], [70, -54, -76]], (u) => 11.5 + Math.sin(u * 23));
  const col = colon([[-112, -40, -14], [-86, -48, 6], [-44, -54, 14], [2, -56, 18], [52, -52, 14], [92, -40, 2], [116, -24, -18]], 14, 3);
  const curtain = cut(apron([[72, 14, -26], [44, -4, -12], [8, -8, -4], [-28, -6, -8], [-50, -10, -28]], [[78, -34, 6], [44, -42, 18], [2, -45, 22], [-40, -43, 18], [-66, -40, 4]], 2.7, 6), union(grow(sto, -1.5), grow(col.solid, -1.5)));
  const hole = core(T, SIGHT, 8.8, 8), gland = mode === "after" ? cut(PAN, hole) : blend(3, PAN, TUM);
  const lv = liver({ at: [-26, 62, -26], k: 0.9 });
  const ARTERY = wave([[96, 32, -66], [70, 25, -53], [52, 16, -51], [38, 20, -45], [24, 12, -45], [10, 14, -48], [0, 18, -60], [-4, 24, -78]], 2.6, 3), HEP = wave([[0, 18, -62], [-6, 13, -52], [-16, 8, -46], [-28, 6, -46], [-36, 14, -50], [-40, 30, -56]], 1, 5);
  const SMV: V3[] = [[-13, -100, -28], [-10, -62, -34], [-9, -40, -40], [-8, -24, -46], [-8, -8, -54], [-14, 14, -62]], GCT: V3[] = wave([[-52, -70, -16], [-34, -46, -26], [-26, -38, -32], [-16, -30, -39], [-9, -26, -44]], 1, 2);
  const DUCT = mad(T, SIGHT, 11), duct = [[70, 12, -64], [36, 2, -55], [14, -3, -50], DUCT, [-26, -18, -52]] as V3[];
  const bowel1: VolSpec["layers"] = lit ? [{ kind: "nirSoft" }] : [{ kind: "taenia", in: both(col.taenia, rind(col.solid, 0.8)) }, { kind: "serosa", to: 2.6 }, { kind: "mucosa" }];
  const b = around(RING, 9);
  return {
    ...scope(EYE, TO, 78, [0, -0.94, 0.3]),
    volumes: [
      { ...back.spec, name: n("the back wall", "后腹膜"), layers: lit ? [{ kind: "nirFat", in: patches(24, 0.05, 3) }, { kind: "nirSoft" }] : [{ kind: "fatVeil", in: patches(24, 0.05, 3) }, { kind: "thinPeritoneum" }] },
      { id: "pancreas", name: n("the pancreas", "胰腺"), solid: gland, lo: [-62, -56, -72], hi: [104, 36, -20], h: 1.15, moves: 0.4, critical: true, layers: [...(mode === "after" ? [] : [{ kind: kind("islet", "nirGland"), in: TUM }]), { kind: kind("lobules", "nirGland") }] },
      { id: "stomach", name: n("the stomach", "胃"), solid: sto, lo: [-72, -26, -84], hi: [116, 82, 14], h: 2.3, moves: 0.7, critical: true, still: true, layers: lit ? [{ kind: "nirSoft" }] : [{ kind: "belly", to: 3.2 }, { kind: "mucosa" }] },
      { id: "duodenum", name: n("the duodenum", "十二指肠"), solid: duo, lo: [-82, -86, -92], hi: [86, 14, -28], h: 2, moves: 0.4, critical: true, still: true, layers: lit ? [{ kind: "nirSoft" }] : [{ kind: "belly", to: 3 }, { kind: "mucosa" }] },
      { id: "colon", name: n("the transverse colon", "横结肠"), solid: col.solid, lo: [-122, -82, -36], hi: [122, -8, 40], h: 2.6, moves: 0.7, critical: true, still: true, layers: bowel1 },
      { id: "liver", name: n("the liver", "肝脏"), solid: lv, lo: [-120, 24, -116], hi: [70, 100, 4], h: 2.6, moves: 0.6, critical: true, layers: [{ kind: kind("hepar", mode === "after" ? "glowLiver" : "nirDark") }] },
      ...(lit ? [] : [{ id: "curtain", name: n("the gastrocolic ligament", "胃结肠韧带"), solid: curtain, lo: [-76, -56, -38], hi: [88, 24, 34] as V3, h: 1.5, layers: [{ kind: "omentum" }] } as VolSpec]),
    ],
    tubes: [
      { id: "splenic", name: n("the splenic artery", "脾动脉"), kind: kind("bigArtery", "nirSoft"), pts: ARTERY, r: 2.6, flow: "artery", critical: true },
      { id: "hepatic", name: n("the common hepatic artery", "肝总动脉"), kind: kind("bigArtery", "nirSoft"), pts: HEP, r: 2.3, flow: "artery", critical: true },
      { id: "smv", name: n("the superior mesenteric vein", "肠系膜上静脉"), kind: kind("bigVein", "nirDark"), pts: SMV, r: 5, flow: "vein", critical: true },
      { id: "trunk", name: n("the gastrocolic vein", "胃结肠干"), kind: kind("bigVein", "nirDark"), pts: GCT, r: 1.8, flow: "vein", critical: true },
      { id: "duct", name: n("the main pancreatic duct", "主胰管"), kind: kind("ureter", "nirSoft"), pts: duct, r: 1.3, critical: true },
    ],
    slits: mode === "nir" ? [{ id: "mark", name: n("the edge of the glow", "荧光边界"), path: RING, out: RING.map((q) => mul(SIGHT, -1)), depth: 1.4, max: 0.4, in: ["pancreas"], spring: 0 }] : [],
    regions: lit ? {} : { curtain: { in: "curtain", region: (x, y, z) => curtain(x, y, z) - 1.5, lo: [-75, -55, -37], hi: [87, 23, 33], name: n("the gastrocolic ligament, below the gastroepiploic arcade", "胃结肠韧带（胃网膜血管弓下方）") } },
    margins: lit ? [] : [{ id: "lesion", in: "pancreas", region: hole, lo: add(T, [-14, -14, -14]), hi: add(T, [14, 14, 14]), width: 1.9, name: n("the tumour, along the mark", "沿标记切除的肿瘤") }],
    props: lit ? [laid("clock", ["the dye", "染料"], "line", 0.1, [T, add(T, [1, 0, 0])])] : [
      laid("dose", ["the dye", "染料"], "line", 0.1, [T, add(T, [1, 0, 0])]),
      { id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: add(T, [22, -14, 22]), dir: [0.1, 0.35, 0.9], size: 34 },
    ],
    spots: { tumour: add(SKIN, mul(OUTWARD, 1.5)), tail: [62, 8, -44], head: [-34, -22, -34], bed: mad(T, SIGHT, 7), liver: land(lv, [-30, 34, 60], [0, 0.05, -1]), omentum: [10, -26, 14], stomach: [30, 14, 2], ringBox: b.lo },
    lo: [-110, -84, -88], hi: [112, 92, 50], breathes: [0.15, -0.5, 0.6],
  };
}
/** The dye arriving: how strongly each place shines, from 0 to 1. */
const shine = (t: Theatre, where: [V3, number, number][]): void => { const f = t.field, U = f.unit; f.wheals.length = 0; for (const [at, r, k] of where.slice(0, 8)) if (k > 0) f.wheals.push({ at, n: mul(SIGHT, -1), r, h: 0.5 * U * Math.min(1, k), tint: 2 }); };
const open = (t: Theatre): void => { const f = t.field; f.vols.get("stomach")!.poseGoal = LIFT; f.vols.get("colon")!.poseGoal = DROP; };
const opened = (t: Theatre): void => { const f = t.field; for (const [id, by] of [["stomach", LIFT], ["colon", DROP]] as const) { const v = f.vols.get(id)!; v.pose = [...by]; v.poseGoal = [...by]; } };
const wait = (lab: [string, string], ok: [number, number], max: number, on: (t: Theatre, v: number) => void, first?: Goal["first"], inn?: string): Goal => ({ do: "inflate", prop: "clock", tool: "probe", label: n(...lab), unit: "s", ok, max, s: 4, on, first, ...(inn ? { in: inn } : {}), say: n("Hold, keep the scope still, and watch the dye arrive", "按住并保持镜头稳定，观察染料显影") });
op({
  num: 76, field: () => field(),
  start: (t) => t.body.add({ id: "lowsugar", hr: 1.08, on: 1, last: Infinity, off: 60 }),
  also: { skin: () => front({ ports: PORTS, target: [-8, 26], size: 220, extra: { props: [bagOut([58, 26], 20)] } }), nir: () => field("nir"), after: () => field("after") },
  steps: {
    access: [...openEntry([12, 14]), ...morePorts(1, 3), { do: "look", in: "main", spots: ["liver", "stomach", "omentum"], say: n("Look round the belly: liver, stomach, omentum", "探查腹腔：肝、胃、大网膜") }],
    exposure: [
      { do: "eat", region: "curtain", tool: "harmonic", share: 0.6, then: open },
      { do: "look", spots: ["tail", "head", "tumour"], say: n("Follow the pancreas from tail to head: a small firm lump in the neck", "自胰尾至胰头探查：胰颈部可见一质韧小结节") },
      { do: "hold", at: "tumour", tool: "probe", s: 1.8, of: n("the lump: feel how firm it is and measure it", "肿瘤：触诊质地并测量"), reads: { label: n("Longest side", "最大径"), from: 0, to: 1.5, unit: "cm", digits: 1 } },
      { do: "press", label: n("Read back the glucose: 2.6 mmol/L. Wait while glucose goes into the vein", "复述血糖：2.6 mmol/L。等待静脉补充葡萄糖") },
    ],
    icg: [
      { do: "inflate", prop: "dose", tool: "syringe", label: n("indocyanine green into the vein", "静脉推注吲哚菁绿"), unit: "mg", ok: [7.6, 8.4], max: 12, s: 2.4, say: n("Hold to have the dye pushed in: 8.0 mg, fast", "按住快速静脉推注吲哚菁绿8.0 mg") },
      wait(["After the push", "推注后"], [29, 32], 45, (t, v) => shine(t, [[T, 9.5, (v - 14) / 14], [T, 7, (v - 18) / 12], [mad(T, ACROSS, 3), 5, (v - 18) / 12]]), opened, "nir"),
    ],
    mark: [
      { do: "cut", slit: "mark", tool: "hook", say: n("Go round the edge of the green with the tip of the hook", "用电钩尖沿绿色荧光边缘点状标记一周") },
      wait(["After the push", "推注后"], [60, 66], 90, (t, v) => { const k = Math.max(0, (v - 32) / 28); shine(t, [[T, 9.5, 1], [T, 7, 1], [GLAND[1], 24, k], [GLAND[3], 18, k], [GLAND[5], 20, k], [[-60, 44, -30], 40, k], [[-10, 50, -30], 40, k], [[30, -50, -40], 30, k * 0.6]]); }),
    ],
    excise: [
      { do: "hold", in: "main", at: "tumour", tool: "probe", s: 1.6, first: (t) => { const b = around(RING, 3); t.field.take("pancreas", tube(RING, 1), b.lo, b.hi, { at: RING[0], dry: 0 }); }, of: n("the lump with the ultrasound probe: how deep the main duct lies", "以超声探头探查：主胰管深度"), reads: { label: n("Tumour to main duct", "肿瘤至主胰管"), from: 0, to: 4, unit: "mm", digits: 0 } },
      { do: "sep", margin: "lesion", tool: "harmonic", share: 0.62, say: n("Keep to the mark, close on the tumour, and do not dig deep", "沿标记贴近肿瘤切除，勿向深部挖掘") },
      { do: "place", prop: "bag" },
      { do: "take", margin: "lesion", tool: "grasper", then: (t) => { t.field.show("bag", false); t.body.end("lowsugar"); } },
    ],
    "icg-recheck": [
      wait(["After the second push", "第二次推注后"], [29, 32], 45, () => undefined, opened, "after"),
      { do: "look", spots: ["bed", "tail", "head", "liver"], say: n("The liver shines, the pancreas stays dark: no glow is left. This supports the ultrasound, it does not replace it", "肝脏显影，胰腺无荧光。这只是辅助，不能代替术中超声") },
    ],
    retrieval: [
      { do: "seal", in: "main", tool: "bipolar" },
      { do: "wash", at: "bed", ml: 200 }, { do: "dry" },
      { do: "place", in: "skin", prop: "sack", tool: "grasper", tol: 5, first: (t) => t.field.show("trocar1", false), say: n("Draw the little bag out through the 12 mm port", "经12 mm戳孔取出标本袋"), then: (t) => t.field.show("sack", false) },
    ],
    closure: [...closeUp(PORTS), { do: "press", label: n("Read back the glucose: 4.3 mmol/L", "复述血糖：4.3 mmol/L") }],
  },
  hazards: { "deep-energy-dissection": { hurts: ["duct"] } },
  synthetic: ["open first port, three more ports and where they lie, gas pressure 12 to 14 mmHg", "lesser sac entered through the gastrocolic ligament with ultrasonic shears", "mark made with the hook round the edge of the glow", "distance to the main pancreatic duct (4 mm) read with an ultrasound probe before cutting", "tumour shelled out with ultrasonic shears just outside the mark", "second look at 30 s after a second push, dose not given in the record", "glucose given into the vein at 2.6 mmol/L: the record gives the value, not the treatment", "bipolar forceps and 200 mL washout for the raw surface, no drain shown", "bag taken out through the 12 mm port"],
});
