/** 148 · A schwannoma of the left phrenic nerve beside the hilum: taken out through one 3 cm cut, and the nerve sewn end to end. */
import type { FieldSpec, TubeSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, Curve, lerp3, type V3 } from "../core/vec.ts";
import { ellipsoid, grow, rough, union, type Sdf } from "../core/sdf.ts";
import { between, blend, both, capsule, cage, cut, drainOut, fbm3, goIn, goOut, interspace, laid, lay, lump, lungs, lungSkin, mop, on, onS, oneLung, patches, scope, sealOff, sleeve, strands, tube, twoLungs, wave } from "../fields/thorax.ts";
import { n, op } from "./book.ts";

const TO: V3 = [-14, 12, -40], EYE: V3 = [6, -10, 44];
const LO: V3 = [-96, -64, -86], HI: V3 = [74, 98, -4];
const MID = between(true, { lo: LO, hi: HI, h: 1.8 });
const NERVE = new Curve(MID.tubes.find((t) => t.id === "phrenic")!.pts, 12);
/** Where on the nerve the tumour sits. */
const U0 = (() => { let b = 0.5, d = 99; for (let i = 0; i <= 200; i++) { const y = Math.abs(NERVE.at(i / 200)[1] - 14); if (y < d) (d = y), (b = i / 200); } return b; })();
const T: V3 = add(NERVE.at(U0), [0.5, 0, 4.6]), LEN = NERVE.length;
const span = (a: number, b: number, k = 12): V3[] => Array.from({ length: k + 1 }, (_, i) => NERVE.at(a + ((b - a) * i) / k));
const TOP = add(T, [1.5, 12, -3.4]), FOOT = add(T, [-2, -12, -2.6]);
const mass: Sdf = rough(blend(5, ellipsoid(T, [9.2, 9.8, 7.8]), ellipsoid(add(T, [2.4, 5, -0.5]), [6.6, 7, 6.2]), capsule(add(T, [0.6, 7, -1.6]), TOP, 4.2, 1.7), capsule(add(T, [-0.6, -7, -1.4]), FOOT, 4.4, 1.7)), 0.8, 6, 3);
const UP: V3[] = [...span(0.02, U0 - 17 / LEN), add(TOP, [0, 1.2, 0]), add(TOP, [0, -1.5, 0.2])], DOWN: V3[] = [add(FOOT, [0, 1.5, 0.2]), add(FOOT, [0, -1.2, 0]), ...span(U0 + 17 / LEN, 0.98)];

/** What oozes right beside the nerve has stopped by itself: no bipolar is asked for there. */
const keepOff = (t: Theatre): void => { for (const q of t.field.blood.sources) if (NERVE.nearest(q.at).d < 8) q.open = 0; };

function field(): FieldSpec {
  const wall = cage(true, { lo: [-90, -74, -76], hi: [88, 108, 50], h: 2.7 });
  const L = lungs({ c: [-41, 2, -33], r: [44, 82, 23], seed: 4 }), high = onS(L.high, true), low = onS(L.lower, true), keep = [grow(MID.solid, 0.4), grow(mass, 0.2)];
  // pleura and fat over the front of the mass; loose tissue all round it behind
  const veilS: Sdf = cut(both(rough(grow(mass, 2.1), 0.7, 5, 6), (_x, _y, z) => T[2] - 3.5 - z), union(...keep)), bedS = cut(both(sleeve(mass, 4.6, keep, 3, 0.10), (_x, _y, z) => z - T[2] + 1), grow(veilS, 0.4));
  const web = cut(both(rough(union(tube(span(0.12, U0 - 0.1), 4.2), tube(span(U0 + 0.09, 0.78), 4.2)), 1.2, 6, 4), rough(grow(MID.solid, 1.5), 0.5, 5, 8)), union(grow(MID.solid, 0.2), tube(UP, 1.5), tube(DOWN, 1.5)));
  const feed = (from: V3, to: V3, k: number): V3[] => wave([from, lerp3(from, to, 0.35), lerp3(from, to, 0.7), to], 1, k), beside = new Curve(MID.tubes.find((t) => t.id === "beside")!.pts, 10);
  const A: V3[] = feed(add(beside.at(U0 - 0.055), [0, 0, 0.6]), add(T, [-7.6, 5, 4.2]), 3), B: V3[] = feed(add(T, [7.4, -5, 4.4]), add(T, [17, -13, 1.5]), 8);
  const tubes: TubeSpec[] = [
    ...wall.bundles, ...MID.tubes.filter((t) => t.id !== "phrenic"),
    { id: "nerveUp", name: n("the phrenic nerve above the mass", "肿物上方的膈神经"), kind: "thorax-nerve", pts: UP, r: (u) => 1.55 + 0.5 * Math.max(0, u - 0.8) * 5, moves: 0.3, critical: true },
    { id: "nerveDown", name: n("the phrenic nerve below the mass", "肿物下方的膈神经"), kind: "thorax-nerve", pts: DOWN, r: (u) => 1.55 + 0.5 * Math.max(0, 0.2 - u) * 5, moves: 0.3, critical: true },
    { id: "mended", name: n("the mended phrenic nerve", "吻合后的膈神经"), kind: "thorax-nerve", pts: [...span(0.02, U0 - 0.14), ...span(U0 - 0.1, U0 + 0.1, 8).map((q, i): V3 => add(q, [0.4 * Math.sin(i * 0.9), 0, 0.9])), ...span(U0 + 0.14, 0.98)], r: 1.6, moves: 0.3, critical: true, hidden: true },
    { id: "feedA", name: n("a small artery running into the mass", "进入肿物的小动脉"), kind: "thorax-artery", pts: A, r: 0.95, flow: "artery" },
    { id: "feedB", name: n("a small vein leaving the mass", "肿物引流小静脉"), kind: "thorax-vein", pts: B, r: 1.05, flow: "vein" },
  ];
  const around = (r: number): { lo: V3; hi: V3 } => ({ lo: add(T, [-r, -r, -r]), hi: add(T, [r, r, r]) });
  return {
    ...scope(EYE, TO, 94, [-0.1, -0.35, -0.93]),
    volumes: [
      { ...wall.spec, id: "cage" }, MID.spec,
      { id: "upper", name: n("the upper lobe, let down", "萎陷的左肺上叶"), solid: high, lo: [-6, -70, -62], hi: [94, 92, -4], h: 1.9, moves: 0.7, critical: true, still: true, layers: lungSkin() },
      { id: "lower", name: n("the lower lobe, let down", "萎陷的左肺下叶"), solid: low, lo: [-6, -92, -62], hi: [94, 60, -4], h: 2.2, moves: 0.7, critical: true, still: true, layers: lungSkin() },
      { id: "mass", name: n("the mass on the phrenic nerve", "膈神经肿物"), solid: mass, ...around(17), h: 0.8, moves: 0.35, critical: true, still: true, layers: [{ kind: "thorax-fat", in: (x, y, z) => Math.max(-mass(x, y, z) - 0.9, patches(6, 0.34, 3)(x, y, z)) }, { kind: "thorax-capsule", to: 1.4 }, { kind: "schwannoma" }] },
      { id: "cover", name: n("the pleura over the mass", "肿物表面的胸膜"), solid: veilS, ...around(18), h: 0.75, moves: 0.35, loose: true, layers: [{ kind: "thorax-fat", in: patches(8, 0.16, 5) }, { kind: "thorax-film" }] },
      { id: "bed", name: n("the loose tissue behind the mass", "肿物深面的疏松组织"), solid: bedS, ...around(20), h: 0.8, moves: 0.35, loose: true, layers: [{ kind: "thorax-film" }] },
      { id: "web", name: n("the tissue that ties the nerve down", "束缚神经的结缔组织"), solid: web, lo: [-44, -38, -58], hi: [-2, 58, -20], h: 0.76, moves: 0.3, loose: true, layers: [{ kind: "thorax-fat", in: patches(9, 0.2, 2) }, { kind: "thorax-film" }] },
    ],
    tubes,
    regions: {
      cover: { in: "cover", region: (x, y, z) => veilS(x, y, z) - 1, ...around(17.5), name: n("the pleura and fat over the capsule", "包膜表面的胸膜与脂肪") },
      bed: { in: "bed", region: (x, y, z) => bedS(x, y, z) - 1, ...around(19.5), name: n("the plane round the capsule", "包膜周围间隙") },
      web: { in: "web", region: (x, y, z) => web(x, y, z) - 1, lo: [-43, -37, -57], hi: [-3, 57, -21], name: n("the nerve, above and below", "上下两段神经") },
    },
    margins: [lump("mass", "mass", T, n("the tumour, whole in its capsule", "包膜完整的肿瘤"))],
    props: [
      { id: "ring", name: n("a lung grasper", "肺钳"), model: "thorax-ring", at: [17, 26, -14], dir: [0.42, -0.1, 0.9], up: [0, 1, 0], size: 9, shown: true },
      { id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: add(T, [4, -5, 17]), dir: [0.2, 0.45, 0.85], size: 34 },
      { id: "join", name: n("the stitches round the nerve", "神经吻合缝线"), model: "thorax-join", at: add(NERVE.at(U0), [0.4, 0, 0.9]), dir: [0, 0, 1], up: [0, 1, 0], size: 1.7 },
      { id: "spray", name: n("thrombin over the raw surface", "创面凝血酶"), model: "thorax-cover", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 0.7, args: { mat: "thorax-glue", cols: 9, along: Array.from({ length: 72 }, (_, i): V3 => { const x = T[0] - 8 + (i % 9) * 2, y = T[1] - 7 + Math.floor(i / 9) * 2; let z = T[2] + 6; while (z > -80 && MID.solid(x, y, z) > 0.3) z -= 0.3; return [x, y, z]; }) } },
      laid("drain", ["the 26 F chest drain", "26F胸腔引流管"], "thorax-drain", 4.3, [[6, 84, -16], [2, 60, -20], [-2, 34, -18], [10, 6, -2], [30, -22, 14], [52, -46, 30]]),
    ],
    spots: { below: add(NERVE.at(U0 + 0.17), [0, 0, 1]), mass: add(T, [0, 0, 8.4]), top: add(TOP, [0, 2, 2]), foot: add(FOOT, [0, -2, 2]), hilum: on([-3, 18, -38], true), arch: on([-24, 57, -36], true), heart: on([44, -14, -30], true), lung: [30, 0, -12], above: add(NERVE.at(U0 - 0.17), [0, 0, 1]), raw: add(T, [0, 0, -7]), bleed: add(T, [4, 6, -7]) },
    lo: [-84, -62, -78], hi: [80, 92, 20], breathes: [0.2, -0.5, 0.5],
  };
}
/** The two trimmed ends, close to: a flat bed of pericardium and fat with the nerve across the picture from top to bottom. */
function mend(): FieldSpec {
  const R = 2.45, line: V3[] = [[1.2, 21, -0.6], [0.5, 10, 0.1], [0, 0, 0.3], [-0.4, -10, 0.1], [-1.4, -21, -0.8]], nerve = rough(tube(line, (u) => R * (1 + 0.05 * Math.sin(u * 23))), 0.18, 2.4, 3);
  const ground: Sdf = (x, y, z) => (z + 3.1 - 1.1 * fbm3(x / 9, y / 9, 1, 2) - 0.012 * x * x - 0.35 * fbm3(x / 2.4, y / 2.4, 4, 2)) * 0.9, bed: Sdf = (x, y, z) => Math.max(ground(x, y, z), -9 - z);
  const strand = strands([[-9, 14, -2.4], [-8, 4, -2], [-9, -12, -2.4]], [[-2.2, 13, 0], [-2.2, 6, 0.3], [-2.4, -13, 0]], 5, 3, { r: 0.22, veil: 0.35, foot: 0.4 });
  return {
    ...scope([3, -8, 23], [0, 0, 0], 26.5, [0, -0.5, -0.86]),
    volumes: [
      { id: "ground", name: n("the pericardium", "心包"), solid: bed, lo: [-22, -20, -9], hi: [22, 20, 3], h: 0.42, moves: 0.4, still: true, layers: [{ kind: "thorax-fat", in: (x, y, z) => patches(11, 0.07, 6)(x * 1.6, y * 1.6, z) }, { kind: "thorax-sac" }] },
      { id: "nerve", name: n("the two ends of the phrenic nerve", "膈神经两断端"), solid: nerve, lo: [-5, -20, -4.2], hi: [5, 20, 4], h: 0.2, moves: 0.6, critical: true, still: true, fibre: [0, 1, 0], layers: [{ kind: "thorax-nerve", to: 0.42 }, { kind: "thorax-fascicle" }] },
      { id: "strand", solid: strand, name: n("loose tissue", "疏松组织"), lo: [-11, -16, -4], hi: [-1, 16, 3], h: 0.3, still: true, layers: [{ kind: "thorax-film" }] },
    ],
    tubes: [{ id: "vessel", name: n("the vessels beside the nerve", "心包膈血管"), kind: "thorax-artery", pts: wave([[6.4, 21, -1.2], [5.6, 8, -1.2], [5.4, -6, -1.1], [4.2, -21, -1.6]], 0.6, 2), r: 0.75, flow: "artery" }],
    slits: [{ id: "join", name: n("the ends of the nerve", "神经断端"), path: [-1.12, -0.75, -0.37, 0, 0.37, 0.75, 1.12].map((a): V3 => [Math.sin(a) * R, 0.15 * Math.sin(a * 5), 0.3 + Math.cos(a) * R]), out: [[-0.75, 0, 0.66], [0, 0, 1], [0.75, 0, 0.66]], depth: 2 * R + 0.6, max: 2.3, in: ["nerve"], open: true, thread: "prolene" }],
    spots: { nerve: [0, 0, 3] }, lo: [-20, -18, -8], hi: [20, 18, 8], breathes: [0, -0.1, 0.15], pulses: 0,
  };
}
const skin = (): FieldSpec => interspace({
  left: true, len: 30, max: 26, name: ["the cut in the fifth space, 3 cm", "第五肋间切口（约3.0 cm）"], space: ["the fifth space, along the upper edge of the sixth rib", "第五肋间（沿第六肋上缘）"],
  props: [{ id: "sack", name: n("the bag with the tumour", "装有肿瘤的标本袋"), model: "sack", at: [0, 0, 11], dir: [0.1, -0.2, 1], up: [0, 1, 0], size: 25 }, { ...drainOut([12, 1.6, 0.4], 4.3, [0.7, -0.9, 0.1]) }],
  spots: { drain: [12, 1.6, 0.4] },
});
/** The lung comes up again and the drain works. */
const up = (t: Theatre): void => twoLungs(t);

op({
  num: 148, field, also: { skin, mend },
  steps: {
    incision: [
      ...goIn({ inn: "skin", cut: n("Left lung down. Cut 3 cm in the mid-axillary line over the fifth space", "左肺萎陷。左腋中线第五肋间切开约3.0 cm"), space: n("Go through the muscle between the ribs along the upper edge of the sixth rib, away from the vessels under the fifth", "沿第六肋上缘切开肋间肌，避开第五肋下缘血管") }),
      { do: "look", in: "main", spots: ["lung"], first: (t) => oneLung(t, 3), say: n("Thoracoscope in: the lung is down and held back", "置入胸腔镜：左肺已萎陷并牵开") },
    ],
    exploration: [
      { do: "look", spots: ["arch", "heart", "hilum", "mass"], say: n("Look round: aortic arch, pericardium, hilum, and the mass beside the phrenic nerve", "探查：主动脉弓、心包、肺门，以及膈神经旁肿物") },
      { do: "look", spots: ["top", "foot"], s: 0.8, say: n("Follow it up and down: both its ends run into the phrenic nerve", "追踪上下两极：均与膈神经主干相延续") },
      { do: "hold", at: "mass", tool: "thorax-hold", s: 2, of: n("the mass, gently: medium soft, hardly moves", "肿物（轻触）：质地中等偏软，活动度差"), reads: { label: n("Across", "横径"), from: 0, to: 20, unit: "mm" } },
    ],
    dissection: [
      { do: "eat", region: "cover", tool: "harmonic", share: 0.7, say: n("Open the pleura over the mass and keep to its capsule", "切开肿物表面胸膜，紧贴包膜分离") },
      ...sealOff("feedA", 0.42, 0.12, n("the small artery into the mass: seal it", "进入肿物的小动脉：凝闭")),
      ...sealOff("feedB", 0.5, 0.12, n("the small vein below it: seal it", "下方小静脉：凝闭")),
      { do: "eat", region: "bed", tool: "harmonic", share: 0.5, say: n("Go round the capsule, off the pericardium behind it", "沿包膜环绕分离，使其与深面心包分开") },
      { do: "divide", tube: "nerveUp", at: 0.9, tool: "harmonic", say: n("Seal and divide the nerve where it enters the top of the mass", "超声刀凝闭并离断肿物上极处的膈神经") },
      { do: "divide", tube: "nerveDown", at: 0.09, tool: "harmonic", say: n("Seal and divide it where it leaves the lower end", "超声刀凝闭并离断肿物下极处的膈神经") },
      { do: "take", margin: "mass", tool: "grasper", say: n("Lift the tumour away whole", "完整提起取下肿瘤"), first: (t) => { t.field.trim("nerveUp", 0.93, 1); t.field.trim("nerveDown", 0, 0.06); t.field.trim("feedA", 0.5, 1); t.field.trim("feedB", 0, 0.42); } },
    ],
    retrieval: [
      { do: "place", prop: "bag", tool: "grasper", say: n("Open the bag under the tumour and close it over", "置入标本袋，将肿瘤装入并收口"), then: (t) => t.field.show("bag", false) },
      { do: "place", in: "skin", prop: "sack", tool: "grasper", tol: 5, say: n("Bring the bag out through the cut. Frozen section: a benign schwannoma", "经切口取出标本袋。冰冻病理：良性神经鞘瘤"), then: (t) => t.field.show("sack", false) },
    ],
    "nerve-trim": [
      { do: "divide", in: "main", tube: "nerveUp", at: 0.78, tool: "scissors", say: n("Cut the upper end back until clean bundles show", "剪除上断端病变部分，直至显露正常神经束"), first: (t) => { t.field.tubes.get("nerveUp")!.cuts.length = 0; t.field.trim("nerveUp", 0.885, 1); } },
      { do: "take", margin: "nerveUp", part: [0.8, 0.885], tool: "grasper", say: n("Lift the cut-off stump away", "取出切除的残端") },
      { do: "divide", tube: "nerveDown", at: 0.2, tool: "scissors", say: n("Do the same at the lower end", "同法修剪下断端"), first: (t) => { t.field.tubes.get("nerveDown")!.cuts.length = 0; t.field.trim("nerveDown", 0, 0.105); } },
      { do: "hold", at: "raw", tool: "thorax-hold", s: 1.6, of: n("a measure between the healthy ends", "测量两侧正常断端间距"), reads: { label: n("Gap", "缺损"), from: 0, to: 25, unit: "mm" }, first: (t) => { t.field.trim("nerveDown", 0, 0.21); mop(t); } },
    ],
    "nerve-repair": [
      { do: "clear", region: "web", tool: "dissector", share: 0.55, say: n("Free the nerve above and below until the ends meet without pull", "游离上下段神经，直至两断端可无张力对合") },
      { do: "stitch", in: "mend", slit: "join", n: 7, say: n("Sew the ends together with 5-0 Prolene through the full thickness: three stitches on the proximal side, four on the distal", "5-0 Prolene全层端端吻合：近端侧3针，远端侧4针") },
      { do: "look", spots: ["nerve"], s: 1, say: n("The bundles meet and nothing pulls", "神经束对合良好，无张力") },
    ],
    stimulation: [
      { do: "hold", in: "main", at: "below", tool: "thorax-stim", s: 2, of: n("the nerve below the repair, with the tip of the hook at its lowest setting", "吻合口下方（远端）神经：电钩尖端以最低强度刺激"), first: (t) => { for (const id of ["nerveUp", "nerveDown"]) t.field.show(id, false); lay(t, "join"); t.field.show("mended"); }, then: (t) => { const s = t.field.vols.get("lower")!; s.poseGoal = [0, 7, 1]; } },
      { do: "look", spots: ["lung"], s: 0.9, say: n("The diaphragm twitches and the lung on it moves: the far nerve still responds. The join itself will take months", "膈肌收缩，其上方左肺随之移动：说明远端神经仍可兴奋，吻合口恢复传导需数月"), then: (t) => { t.field.vols.get("lower")!.poseGoal = [0, 0, 0]; } },
    ],
    drain: [
      { do: "place", prop: "drain", tool: "grasper", tol: 6, say: n("Lead the 26 F drain up to the apex", "将26F引流管引至胸顶") },
      { do: "hold", in: "skin", at: "drain", tool: "needle", s: 1.8, of: n("the drain, brought out through the same cut: tie it in and connect the water seal", "引流管（经原切口引出）：缝扎固定并接水封瓶"), first: (t) => lay(t, "drain-out") },
    ],
    haemostasis: [
      { do: "seal", in: "main", tool: "bipolar", first: keepOff, say: n("Find the last oozing points where the mass lay and seal them", "找到瘤床残余渗血点并止血") },
      { do: "hold", at: "raw", tool: "thorax-spray", s: 2, of: n("thrombin over the bed of the tumour", "瘤床局部喷洒重组人凝血酶"), then: (t) => lay(t, "spray") },
    ],
    closure: [
      { do: "dial", label: n("airway pressure held to bring the lung up", "膨肺时维持的气道压"), unit: "cmH₂O", min: 0, max: 45, step: 1, start: 5, ok: [15, 25], then: up },
      ...goOut({ inn: "skin", ribs: 3, skin: 4, before: (t) => t.field.show("drain-out") }),
    ],
  },
  hazards: { "avulse-tumour": { hurts: ["nerveUp", "nerveDown", "mass"] }, "skip-nerve-repair": {} },
  synthetic: [
    "one-lung ventilation lowers saturation by about 3 points",
    "the ring forceps that hold the lung, and the wound protector's size",
    "one small artery and one small vein to the mass",
    "how the nerve is freed above and below before it is sewn",
    "seven stitches set on one line across the nerve, for the recorded three on the proximal and four on the distal side",
    "stimulating below the repair (from the team's later report, 2026), at the lowest setting",
    "fixing the drain and connecting its water seal",
    "the diaphragm's twitch shown by the movement of the lung above it",
    "path of the drain, airway pressure of 15 to 25 cmH2O for bringing up the lung, number of closing stitches",
    "shape of the mass, mediastinum and hilum",
  ],
});
