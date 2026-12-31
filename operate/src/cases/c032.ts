/** 32 · A nodule deep in the left lower lobe wedged out with a stapler, oxygenation carried by veno-venous ECMO. */
import type { FieldSpec, TubeSpec } from "../core/field.ts";
import { add, cross, mad, norm, sub, type V3 } from "../core/vec.ts";
import { ellipsoid, grow, rough, type Sdf } from "../core/sdf.ts";
import { bench, between, blend, cage, cut, dome, drainOut, land, laid, lungs, lungSkin, lump, mop, noise3, on, onSurface, oneLung, onS, patches, portsIn, portsOut, scope, sideAt, sideOn, stapling, twoLungs, underWater, wave, type PortAt } from "../fields/thorax.ts";
import { n, op } from "./book.ts";

/** Left chest: the front of the patient is at the left of the picture. */
const PORTS: PortAt[] = [
  { at: [4, -52], mm: 10, name: ["camera", "观察孔"] },
  { at: [-30, 6], mm: 12, cut: 30, name: ["working", "主操作孔"] },
  { at: [46, -34], mm: 12, name: ["rear", "后方辅助孔"] },
];
const TO: V3 = [22, -30, -32], EYE: V3 = [6, -14, 72];
const LO: V3 = [-70, -104, -86], HI: V3 = [96, 62, -8];
/** Middle of the tumour, in S9b and S10b, a little under the pleura. */
const T: V3 = on([-28, -47, -33], true);
const BASE = lungs({ seed: 4 }), LOW0 = onS(BASE.lower, true), HIGH = onS(BASE.high, true);
const LOW: Sdf = blend(9, LOW0, ellipsoid(T, [16.5, 14, 13.5]));
/** Round the tumour, from the lower edge of the lobe to its back edge. */
const AT = (x: number, y: number): V3 => land(LOW, [x, y, 40], [0, 0, -1]);
const ACROSS = norm(sub(T, [8, -20, T[2]]));
const LINE: V3[] = ([[8, -85], [8.5, -72], [9.5, -56], [14, -42], [24, -30.5], [38, -26], [50, -27], [62, -30]] as [number, number][]).map(([x, y]) => { const q = AT(x, y); return q[2] > 30 ? [x, y, -38] : q; });
const CUT = stapling({ id: "fire", vol: "lower", solid: LOW, line: LINE, count: 3, across: ACROSS, eye: EYE, deep: 40, lobe: n("the lung along the edge of the tumour", "肿瘤边缘的肺组织") });

const onLung = (pts: [number, number][], r: number): V3[] => pts.map(([x, y]) => add(AT(x, y), [0, 0, r * 0.35]));
function field(): FieldSpec {
  const wall = cage(true, { lo: [-84, -114, -76], hi: [88, 84, 40], h: 3 }), mid = between(true, { lo: LO, hi: HI, h: 2.5 }), d = dome(true, { top: -74, lo: [-88, -124, -96], hi: [92, -68, 30], h: 2.8 });
  const sick: Sdf = (x, y, z) => Math.hypot(x - T[0], y - T[1], z - T[2]) - 23 - 7 * noise3(x / 11, y / 11, z / 11) - 5 * noise3(x / 4, y / 4, z / 4), nod = rough(ellipsoid(T, [15, 12.5, 11.5]), 1.1, 7, 4);
  const big = lungs({ c: [-4, 0, -32], r: [66, 90, 33], seed: 4, aired: true }), airLow = cut(onS(big.lower, true), (x, y, z) => -CUT.side(x, y, z) - 1.5, 5);
  const lines: [string, [number, number][], number, string][] = [
    ["va", [[15, -47], [20, -44], [26, -42], [33, -44], [39, -49]], 1.25, "thorax-vein"], ["vb", [[14, -61], [20, -57], [25, -52], [31, -50]], 1.05, "thorax-vein"], ["vc", [[28, -33], [30, -38], [28, -44], [31, -52], [29, -59]], 1.15, "thorax-vein"],
    ["vd", [[44, -34], [41, -40], [37, -43], [33, -50], [36, -57]], 1.0, "thorax-lung-artery"], ["ve", [[17, -70], [22, -65], [27, -62], [31, -56]], 0.95, "thorax-lung-artery"], ["vf", [[46, -46], [40, -52], [35, -56], [27, -57]], 0.85, "thorax-vein"],
  ];
  const vessels: TubeSpec[] = lines.map(([id, q, r, kind], i) => ({ id, name: n("dilated vessels over the mass", "肿物周围扩张充血的血管"), kind, pts: wave(onLung(q, r), 1.1, i + 2), r: (u) => r * (0.75 + 0.4 * Math.sin(Math.PI * u)), flow: kind === "thorax-vein" ? "vein" : "artery", moves: 0.7 }));
  const look = norm(sub(AT(22, -40), EYE)), mids = LINE.map((q, i): V3 => { const t = norm(sub(LINE[Math.min(LINE.length - 1, i + 1)], LINE[Math.max(0, i - 1)])), w = cross(t, look), s = w[0] * ACROSS[0] + w[1] * ACROSS[1] > 0 ? -1 : 1; return mad(q, w, s * 6); });
  const rows = [laid("held", ["the staple line on the lung", "肺钉线"], "staples", 1.05, onSurface((x, y, z) => airLow(x, y, z), mids, look), { out: [0, 0, 1] })];
  return {
    ...scope(EYE, TO, 122, [0.1, -0.3, -0.95]),
    volumes: [
      wall.spec, mid.spec, d.spec,
      { id: "upper", name: n("the upper lobe", "左肺上叶"), solid: HIGH, lo: [-64, -84, -70], hi: [70, 84, -4], h: 2.3, moves: 0.7, critical: true, still: true, layers: lungSkin() },
      { id: "lower", name: n("the lower lobe", "左肺下叶"), solid: LOW, lo: [-34, -92, -72], hi: [72, 52, -2], h: 1.7, moves: 0.7, critical: true, still: true, layers: [{ kind: "thorax-tumour", in: nod }, CUT.edge, ...lungSkin(false, [{ kind: "thorax-lung-sick", in: (x, y, z) => Math.max(sick(x, y, z), -LOW(x, y, z) - 2.2) }])] },
      { id: "upperAired", name: n("the upper lobe, aired again", "复张的左肺上叶"), solid: onS(big.high, true), lo: [-72, -92, -72], hi: [78, 92, 6], h: 2.8, moves: 0.7, critical: true, still: true, hidden: true, layers: lungSkin(true) },
      { id: "lowerAired", name: n("the lower lobe, aired again", "复张的左肺下叶"), solid: airLow, lo: [-40, -96, -72], hi: [80, 60, 6], h: 2.2, moves: 0.7, critical: true, still: true, hidden: true, layers: lungSkin(true) },
    ],
    tubes: [...wall.bundles, ...mid.tubes, ...vessels, ...CUT.tubes],
    margins: [{ id: "wedge", in: "lower", region: (x, y, z) => -CUT.side(x, y, z), lo: [0, 0, 0], hi: [1, 1, 1], along: [T], name: n("the wedge of lung with the tumour", "含肿瘤的楔形肺组织") }],
    props: [
      ...CUT.props, ...rows,
      { id: "ring", name: n("a lung grasper", "肺钳"), model: "thorax-ring", at: add(AT(-2, 8), [0, 0, -3]), dir: [-0.5, 0.25, 0.83], up: [0, 1, 0], size: 9, shown: true },
      { id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: add(T, [-6, 2, 30]), dir: [0.1, 0.5, 0.85], size: 60 },
      { id: "water", name: n("saline over the staple line", "浸没钉线的盐水"), model: "thorax-water", at: [22, -34, 2], dir: [0, 0, 1], up: [0, 1, 0], size: 190, args: { height: 150 } },
      laid("drain", ["the chest drain", "胸腔引流管"], "thorax-drain", 4.6, [[24, 58, 2], [36, 34, 6], [46, 8, 9], [46, -20, 16], [34, -48, 30], [20, -74, 44]]),
    ],
    spots: { mass: add(AT(T[0], T[1]), [0, 0, 1]), vessels: AT(20, -44), stiff: AT(38, -36), fissure: AT(-8, 6), dome: [-4, -78, -22], line: add(AT(12, -44), [0, 0, 2]), line2: add(AT(34, -24), [0, 0, 2]), bleed: AT(18, -34) },
    lo: [-76, -100, -80], hi: [90, 74, 30], breathes: [0.1, -0.7, 0.4],
  };
}
/** The specimen on the side table, to be opened across the tumour. */
function table(): FieldSpec {
  const piece = rough(blend(10, ellipsoid([-3, 0, 9.5], [20.5, 18.5, 10.5]), ellipsoid([13, -9, 7], [9, 9, 6.5])), 1.6, 9, 5), nod = rough(ellipsoid([-2, 0.5, 9.5], [15, 12.5, 9.8]), 0.9, 6, 2);
  return bench({
    size: 92, rule: [-22, -23, 1.4],
    volumes: [{ id: "piece", name: n("the wedge of lung", "楔形切除标本"), solid: piece, lo: [-28, -24, -4], hi: [28, 24, 24], h: 0.62, moves: 0.7, layers: [{ kind: "thorax-tumour", in: nod }, { kind: "thorax-lung-sick", to: 1.3 }, { kind: "thorax-lung-raw" }] }],
    slits: [{ id: "through", name: n("the specimen, across the tumour", "标本（经肿瘤切面）"), path: [[-23, 1, 14], [-12, 0.5, 19], [0, 0, 20], [12, -1, 18], [20, -2, 13]], out: [0, 0, 1], depth: 13, max: 17, in: ["piece"], spring: 0.2 }],
    spots: { face: [-2, 0, 13] },
  });
}
const skin = (): FieldSpec => sideOn({ left: true, ports: PORTS, props: [{ id: "sack", name: n("the bag with the wedge", "装有标本的标本袋"), model: "sack", at: add(sideAt(-30, 6, true), [0, 0, 22]), dir: [0.1, -0.2, 1], up: [0, 1, 0], size: 42 }, drainOut(add(sideAt(4, -52, true), [0, 0, 0]), 4.4, [0.7, -0.8, 0.1])] });

op({
  num: 32, field, also: { skin, table },
  steps: {
    "ecmo-check": [
      { do: "dial", in: "skin", label: n("ECMO sweep gas", "ECMO气流量"), unit: "L/min", min: 0, max: 8, step: 0.5, start: 1, ok: [3, 3] },
      { do: "dial", label: n("oxygen in the sweep gas", "ECMO气体氧浓度"), unit: "%", min: 20, max: 100, step: 5, start: 30, ok: [60, 60] },
      { do: "dial", label: n("ECMO flow, pump at 3500/min, no heparin", "ECMO血流量（转速3500/min，不抗凝）"), unit: "L/min", min: 0, max: 6, step: 0.1, start: 2, ok: [3.4, 3.6] },
      { do: "dial", label: n("tidal volume left on the left lung as it is let down", "左肺逐步萎陷时保留的潮气量"), unit: "mL", min: 0, max: 400, step: 20, start: 300, ok: [0, 60], then: (t) => oneLung(t, 2) },
    ],
    ports: portsIn({ ports: PORTS }),
    explore: [
      { do: "look", in: "main", spots: ["fissure", "dome", "vessels", "mass"], say: n("Look round: fissure, diaphragm, the wide congested vessels, and the mass in the lower lobe", "探查：叶间裂、膈肌、扩张充血的血管及左肺下叶肿物") },
      { do: "hold", at: "mass", tool: "thorax-hold", s: 2, of: n("the mass through the lung: firm and fixed, the pleura over it is not invaded", "隔肺触探肿物：质韧、固定，脏层胸膜未受侵"), reads: { label: n("Across", "横径"), from: 0, to: 27, unit: "mm" } },
      { do: "hold", at: "stiff", tool: "thorax-hold", s: 1.4, of: n("the lung round it: stiff, without spring", "周围肺组织：僵硬，弹性差") },
    ],
    wedge: [...CUT.goals.map((g, i) => ({ ...g, ...(i ? { say: n("Next cartridge: carry the line on round the tumour, hold, fire", "更换钉仓：沿肿瘤边缘继续，压榨后击发") } : { say: n("Set the 45 mm stapler across the lung beside the tumour. Hold until it is compressed, then fire", "45 mm腔镜切割闭合器夹住肿瘤旁肺组织，压榨充分后击发") }) }))],
    retrieve: [
      { do: "take", margin: "wedge", tool: "grasper", say: n("Lift the wedge off the staple line", "沿钉线提起楔形标本"), first: (t) => { t.pieceOf("wedge"); for (const id of ["va", "vb", "vc", "vd", "ve", "vf"]) t.field.show(id, false); for (let i = 0; i < 3; i++) t.field.show(`fire${i}row1`, false); } },
      { do: "place", prop: "bag", tool: "grasper", then: (t) => t.field.show("bag", false) },
      { do: "place", in: "skin", prop: "sack", tool: "grasper", tol: 5, say: n("Bring the bag out through the working cut", "经主操作孔取出标本袋"), then: (t) => t.field.show("sack", false) },
      { do: "cut", in: "table", slit: "through", say: n("On the side table: cut the specimen across the tumour", "于器械台上经肿瘤切开标本") },
      { do: "open", slit: "through", say: n("Turn the cut faces apart: grey white, solid, sharply bounded", "翻开切面：灰白、实性、界限较清") },
      { do: "place", prop: "rule", tool: "hand", tol: 5, say: n("Lay the rule beside it: wedge 4.0 × 3.8 × 2.4 cm, tumour 3.0 × 2.5 × 2.3 cm", "以标尺测量：肺组织4.0 × 3.8 × 2.4 cm，肿瘤3.0 × 2.5 × 2.3 cm") },
    ],
    "staple-check": [
      { do: "seal", in: "main", tool: "bipolar", say: n("Go along the staple line and seal what oozes", "沿钉线检查并处理渗血点") },
      { do: "wash", at: "line", ml: 800, of: n("warm saline into the chest, until the staple line is under it", "温盐水注入胸腔，浸没钉线") },
      ...underWater({ at: "line", spots: ["line", "line2"], look: n("Watch the staple line under the water: no bubbles", "水下观察钉线：无气泡"), before: (t) => { twoLungs(t); mop(t); for (const id of ["upper", "lower", ...[0, 1, 2].flatMap((i) => [`fire${i}row-1`])]) t.field.show(id, false); for (const id of ["upperAired", "lowerAired", "held"]) t.field.show(id); } }).slice(1),
    ],
    drain: [
      { do: "place", prop: "drain", tool: "grasper", tol: 6, say: n("Lead the drain up behind the lung to the apex", "将引流管沿肺后方引至胸顶") },
      { do: "hold", in: "skin", at: "port0", tool: "needle", s: 1.8, of: n("the drain, out through the camera port: tie it in and connect the water seal", "引流管（经观察孔引出）：缝扎固定并接水封瓶"), first: (t) => { t.field.show("trocar0", false); t.field.show("drain-out"); const q = t.field.props.get("drain-out")!; q.phase = q.goalPhase = 1; } },
    ],
    closure: portsOut({ ports: PORTS }),
  },
  hazards: { "cannula-pull": {}, "heparin-bolus": {} },
  synthetic: [
    "three ports, their places and sizes (the record gives none)",
    "tidal volume left on the left lung, and a fall of 2 points of saturation as it is let down on ECMO",
    "three firings of the 45 mm stapler and the course of the line, drawn wider of the tumour than the recorded specimen shows",
    "wide surface vessels drawn as six branches",
    "opening the specimen on the side table to see the recorded cut surface",
    "saline test at 15 to 25 cmH2O, 800 mL of saline",
    "path of the drain, out through the camera port, and the number of stitches",
    "shape of the lung, fissure, chest wall and diaphragm",
  ],
});
void grow; void mad; void lump; void patches;
