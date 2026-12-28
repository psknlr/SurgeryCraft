/** 92 · A tumour of 23 cm filling the right chest: lifted off diaphragm and mediastinum through the seventh space, and the diaphragm rebuilt. */
import type { FieldSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, Curve, norm, type V3 } from "../core/vec.ts";
import { ellipsoid, grow, rough, union, type Sdf } from "../core/sdf.ts";
import { between, blend, both, cage, cut, drainOut, fbm3, fold, frame, goIn, goOut, interspace, laid, land, lay, lump, lungSkin, mop, noise3, oneLung, patches, pipe, tube, twoLungs, underWater, wave } from "../fields/thorax.ts";
import { n, op } from "./book.ts";

/** The capsule of the tumour, with its slow lobes and the veins that run over it. */
const knob = (s: Sdf, k = 1): Sdf => rough(rough(s, 6 * k, 46 * k, 3), 1.1 * k, 12 * k, 8);
const BIG = knob(ellipsoid([4, -8, -128], [115, 95, 104]));
/** Through the held open seventh space: the tumour fills the gap, the lung is a flat rim above it. Front of the patient to the right. */
function field(): FieldSpec {
  const F = frame({ w: 92, h: 56, size: 210 }), at = (x: number, y: number): V3 => land(BIG, [x, y, 40], [0, 0, -1]);
  const flat = fold([-14, 92, -62], [96, 26, 26], { spin: -0.06, seed: 4 }), sac = rough(ellipsoid([92, 40, -118], [60, 70, 64]), 1.8, 30, 5), wall: Sdf = (x, y, z) => { const d = ellipsoid([0, 0, -70], [128, 150, 106])(x, y, z); return Math.max(-d, d - 9) - 0.0 * x; };
  const lines: [V3[], number, string][] = [[[at(-84, -30), at(-50, -16), at(-14, -20), at(22, -6), at(60, -14)], 1.9, "thorax-vein"], [[at(-14, -20), at(0, 6), at(-8, 30), at(-30, 50)], 1.5, "thorax-vein"], [[at(76, 36), at(46, 26), at(22, 32), at(-2, 22)], 1.3, "thorax-artery"], [[at(-70, 34), at(-48, 18), at(-40, -4), at(-52, -30)], 1.2, "thorax-artery"], [[at(22, -6), at(34, -26), at(28, -50)], 1.4, "thorax-vein"]];
  const up = fold([-6, 30, -96], [110, 98, 54], { spin: -0.1, seed: 4, aired: true }), upLow = fold([-34, -44, -104], [84, 62, 46], { spin: 0.3, seed: 9, aired: true });
  const floor = rough(ellipsoid([10, -108, -112], [122, 84, 84]), 2.4, 30, 6);
  return {
    view: "open", size: 214, camera: { at: [0, -104, 556], target: [0, 2, -24], up: [0, 1, 0], fov: 21.5 }, down: [0, -0.3, -1], drape: F.drape, breathes: [0, 0, 1.2],
    volumes: [
      F.rim, { id: "back", name: n("the chest wall and mediastinum behind", "后胸壁与纵隔"), solid: wall, lo: [-138, -120, -186], hi: [138, 130, -40], h: 5, moves: 0.1, still: true, layers: [{ kind: "thorax-pleura" }] },
      { id: "tumour", name: n("the giant tumour, 23 × 19 cm", "巨大肿瘤（约23 × 19 cm）"), solid: BIG, lo: [-126, -112, -236], hi: [130, 98, -14], h: 3.6, moves: 0.35, critical: true, still: true, layers: [{ kind: "thorax-giant" }] },
      { id: "lung", name: n("the right lung, pressed flat", "受压变薄的右肺"), solid: cut(flat, grow(BIG, 0.3)), lo: [-116, 58, -92], hi: [88, 124, -34], h: 2.8, moves: 0.6, critical: true, still: true, layers: lungSkin() },
      { id: "sac", name: n("the pericardium", "心包"), solid: cut(sac, grow(BIG, 0.6)), lo: [26, -34, -186], hi: [130, 112, -52], h: 3.8, moves: 0.4, critical: true, still: true, layers: [{ kind: "thorax-fat", in: patches(26, 0.06, 5) }, { kind: "thorax-sac" }] },
      { id: "floor", name: n("the mended diaphragm", "修复后的膈肌"), solid: floor, lo: [-116, -112, -178], hi: [130, -18, -26], h: 3.6, moves: 0.8, critical: true, still: true, hidden: true, fibre: [0.2, 0.4, 1], layers: [{ kind: "thorax-tendon", in: (x, y, z) => Math.hypot((x - 8) / 1.3, z + 104) - 44 - 8 * noise3(x / 14, 2, z / 14) }, { kind: "thorax-midriff" }] },
      { id: "upper", name: n("the right lung, filling again", "逐步复张的右肺"), solid: up, lo: [-126, -78, -158], hi: [112, 128, -30], h: 3.8, moves: 0.7, critical: true, still: true, hidden: true, layers: lungSkin(true) }, { id: "lower", name: n("the lower lobe, filling again", "逐步复张的右肺下叶"), solid: cut(upLow, union(grow(up, 1), grow(floor, 1))), lo: [-124, -112, -158], hi: [58, 24, -40], h: 3.6, moves: 0.7, critical: true, still: true, hidden: true, layers: lungSkin(true) },
    ],
    tubes: lines.map(([p, r, kind], i) => pipe(`v${i}`, ["a vessel on the capsule", "包膜表面血管"], kind, wave(p.map((q) => add(q, [0, 0, -0.2])), 2.4, i + 2).map((q) => add(land(BIG, [q[0], q[1], 40], [0, 0, -1]), [0, 0, r * 0.15])), (u) => r * (1 - 0.35 * u), undefined, { moves: 0.35 })),
    margins: [lump("whole", "tumour", [4, 0, -60], n("the tumour, whole in its capsule", "包膜完整的肿瘤"))],
    props: [
      F.spreader, { id: "tape", name: n("a rule across it", "测量肿瘤横径"), model: "thorax-rule", at: add(at(-72, 8), [0, 0, 7]), dir: norm([0, 0.1, 1]), up: [0, 1, 0], size: 144 },
      { id: "water", name: n("saline over the lung", "浸没肺的盐水"), model: "thorax-water", at: [0, 0, -34], dir: [0, 0, 1], up: [0, 1, 0], size: 178, args: { height: 108 } },
      laid("drain", ["the chest drain", "胸腔引流管"], "thorax-drain", 5, [[-60, 40, -50], [-74, 16, -42], [-66, -20, -38], [-36, -46, -26], [-8, -66, -4], [6, -100, 14]]),
    ],
    spots: { face: at(-6, 4), right: at(48, -20), lung: [-20, 66, -46], heart: [84, 26, -54], under: [0, -50, -60], bleed: [-20, -20, -110], inside: [-20, 10, -46], deep: [-30, -10, -112] },
    lo: [-126, -108, -180], hi: [126, 108, 8],
  };
}
/* ---------------- between tumour and diaphragm ---------------- */
const LOWER = knob(ellipsoid([-2, 74, -10], [100, 84, 62]), 0.9), MIDRIFF0 = ellipsoid([4, -112, -40], [116, 86, 96]);
const MIDRIFF: Sdf = rough((x, y, z) => MIDRIFF0(x, y, z) - 0.8 * noise3(x / 5, 1, z / 40), 2, 32, 5), SIT: V3 = land(MIDRIFF, [6, 40, 2], [0, -1, -0.1]), EDGE = 25;
const inPatch: Sdf = (x, y, z) => Math.hypot((x - SIT[0]) / 1.25, (z - SIT[2]) * 1.0) - EDGE + 0 * y;
function below(): FieldSpec {
  const neck: Sdf = cut(rough(blend(9, ellipsoid([SIT[0] - 8, SIT[1] + 8, SIT[2] - 2], [22, 17, 17]), ellipsoid([SIT[0] + 13, SIT[1] + 8, SIT[2] - 4], [19, 16, 15])), 2.2, 9, 4), union(grow(LOWER, 0.3), grow(MIDRIFF, 0.3)));
  const sheet: Sdf = (x, y, z) => { const d = MIDRIFF(x, y, z); return Math.max(d, -d - 6.5); }, liver = rough(ellipsoid([4, -122, -40], [106, 84, 88]), 1.2, 24, 2);
  const lid = (x: number, z: number): V3 => land(MIDRIFF, [x, 40, z], [0, -1, 0]), lineOf = (pts: [number, number][]): V3[] => pts.map(([x, z]) => lid(x, z));
  const vessels: TubeSpec[] = [pipe("pa", ["a phrenic artery feeding the pedicle", "膈动脉供瘤支"], "thorax-artery", wave([...lineOf([[-64, 26], [-46, 20], [-34, 14]]), [SIT[0] - 26, SIT[1] + 7, SIT[2] + 9], [SIT[0] - 14, SIT[1] + 12, SIT[2] + 17]], 1, 3), 1.7, "artery"), pipe("pb", ["a vein from the pedicle", "蒂部引流静脉"], "thorax-vein", wave([...lineOf([[70, 18], [52, 16], [42, 12]]), [SIT[0] + 29, SIT[1] + 6, SIT[2] + 8], [SIT[0] + 20, SIT[1] + 14, SIT[2] + 12]], 1, 5), 2, "vein")];
  const hole = lineOf([[-26, 0], [-13, 5], [2, 7], [18, 5], [34, 0]]), mendS: VolSpec["layers"] = [{ kind: "thorax-tendon", in: (x, _y, z) => Math.hypot((x - 6) / 1.35, z - 4) - 40 - 7 * noise3(x / 12, 2, z / 12) }, { kind: "thorax-midriff" }];
  const box: Pick<VolSpec, "lo" | "hi"> = { lo: [-92, -88, -62], hi: [98, -14, 76] };
  return {
    view: "open", size: 126, camera: { at: [2, 30, 336], target: [3, -20, 0], up: [0, 1, 0], fov: 21.5 }, down: [0, -1, -0.1], drape: { shape: "none", w: 0, h: 0, z: 0 }, breathes: [0, 0.8, 0.3],
    volumes: [
      { id: "behind", name: n("the chest wall behind", "后胸壁"), solid: rough((x, y, z) => (z + 58 - 0.004 * x * x - 1.6 * Math.cos(y * 0.23 + x * 0.04)) * 0.9, 1.6, 20, 4), lo: [-104, -80, -72], hi: [104, 76, -14], h: 3.4, moves: 0.1, still: true, layers: [{ kind: "thorax-rib", in: (x, y) => 0.25 - Math.cos(y * 0.23 + x * 0.04) + 0.3 * noise3(x / 6, y / 6, 1) }, { kind: "thorax-between" }] },
      { id: "tumour", name: n("the lower face of the tumour", "肿瘤下面"), solid: LOWER, lo: [-104, -16, -76], hi: [104, 62, 56], h: 2.7, moves: 0.3, critical: true, still: true, layers: [{ kind: "thorax-giant" }] },
      { id: "neck", name: n("the pedicle on the diaphragm", "膈肌侧瘤蒂"), solid: neck, lo: [-34, -36, -28], hi: [48, 12, 26], h: 1.6, moves: 0.4, layers: [{ kind: "thorax-fat", in: patches(12, 0.22, 3) }, { kind: "thorax-stem" }] },
      { id: "midriff", name: n("the right diaphragm", "右侧膈肌"), solid: sheet, ...box, h: 1.75, moves: 0.7, critical: true, still: true, fibre: [0.2, 0.2, 1], layers: [{ kind: "invaded", in: both(inPatch, (x, y, z) => 7 * noise3(x / 7, y / 7, z / 7) + Math.hypot(x - SIT[0], z - SIT[2]) - 23) }, ...mendS] },
      { id: "mended", name: n("the edges of the diaphragm", "膈肌缺损边缘"), solid: sheet, ...box, h: 1.75, moves: 0.8, critical: true, still: true, hidden: true, fibre: [0.2, 0.2, 1], layers: mendS },
      { id: "liver", name: n("the liver under the diaphragm", "膈下肝脏"), solid: liver, lo: [-80, -80, -60], hi: [88, -34, 48], h: 3, moves: 0.7, critical: true, still: true, layers: [{ kind: "hepar" }] },
    ],
    tubes: vessels,
    slits: [
      { id: "gap", name: n("the gap in the diaphragm", "膈肌缺损"), path: hole, out: [0, 0.72, 0.69], depth: 9.5, max: 25, in: ["mended"], open: true, thread: "prolene" },
      { id: "crus", name: n("the muscle at the back edge, to take the pull off", "后缘膈脚肌肉（减张）"), path: lineOf([[-62, 2], [-54, 14], [-48, 26], [-44, 40]]), out: [-0.3, 0.75, 0.6], depth: 3.6, max: 6, in: ["mended"], spring: 0.5 },
    ],
    regions: { neck: { in: "neck", region: (x, y, z) => neck(x, y, z) - 1, lo: [-33, -35, -27], hi: [47, 11, 25], name: n("the pedicle on the diaphragm, a little at a time", "膈肌侧瘤蒂（逐步离断）") } },
    margins: [{ id: "disc", in: "midriff", region: inPatch, lo: [SIT[0] - 36, SIT[1] - 18, SIT[2] - 30], hi: [SIT[0] + 36, SIT[1] + 6, SIT[2] + 30], width: 3, name: n("the invaded part of the diaphragm", "受侵膈肌") }, lump("away", "tumour", [0, 30, 20], n("the tumour", "肿瘤"))],
    spots: { neck: add(SIT, [0, 8, 18]), disc: add(SIT, [0, 1, 12]), line: hole[2], bleed: add(SIT, [0, 2, 10]) },
    lo: [-94, -76, -60], hi: [98, 72, 60],
  };
}
/* ---------------- behind the tumour, through the second cut ---------------- */
const STEM: V3[] = [[-40, 4, -58], [-26, 4, -52], [-8, 3, -46], [12, 2, -40], [30, 2, -36]];
function rear(): FieldSpec {
  const mid = between(false, { lo: [-78, -62, -86], hi: [40, 66, -20], h: 2.1 }), wall = cage(false, { lo: [-88, -70, -76], hi: [20, 74, 40], h: 2.6 }), mass = knob(ellipsoid([66, 6, -22], [52, 80, 52]), 0.8), stem = tube(STEM, (u) => 12.5 + 3.5 * u * u + 2 * (1 - u) ** 3);
  const veil: Sdf = cut(both(rough(grow(stem, 3.4), 1.4, 8, 4), (x, y, z) => -46 - z + 0.35 * (x + 10) + 5 * noise3(x / 9, y / 9, 3)), union(grow(stem, 0.2), grow(mid.solid, 0.3), grow(mass, 0.3)));
  const ride = (k: number, h: number): V3[] => Array.from({ length: 7 }, (_, i): V3 => { const c = new Curve(STEM, 8).at(0.04 + i * 0.15); return add(land((x, y, z) => stem(x, y, z), [c[0], c[1] + k + 2.4 * Math.sin(i * 1.4 + k), 20], [0, 0, -1]), [0, 0, h]); });
  return {
    view: "scope", size: 98, camera: { at: [-10, -10, 48], target: [-8, 2, -42], up: [0, 1, 0], fov: 58 }, down: [0, -0.3, -0.95], breathes: [0.1, -0.3, 0.5],
    volumes: [
      wall.spec, mid.spec, { id: "mass", name: n("the tumour from behind", "肿瘤后面"), solid: mass, lo: [10, -62, -66], hi: [72, 72, 20], h: 2, moves: 0.3, critical: true, still: true, layers: [{ kind: "thorax-giant" }] },
      { id: "veil", name: n("the pleura over the pedicle", "瘤蒂表面胸膜"), solid: veil, lo: [-50, -20, -62], hi: [36, 26, -14], h: 1.25, moves: 0.4, loose: true, layers: [{ kind: "thorax-fat", in: patches(10, 0.12, 3) }, { kind: "thorax-film" }] },
    ],
    tubes: [
      ...wall.bundles, ...mid.tubes, { id: "stem", name: n("the pedicle on the back of the mediastinum", "后纵隔侧瘤蒂"), kind: "thorax-stem", pts: STEM, r: (u) => 12.5 + 3.5 * u * u + 2 * (1 - u) ** 3, moves: 0.4 },
      pipe("sa", ["the large feeding artery in the pedicle", "蒂内粗大供血动脉"], "thorax-artery", ride(4.5, 0.6), 2.3, "artery"), pipe("sb", ["a second feeding artery", "蒂内第二支供血动脉"], "thorax-artery", ride(-5.6, 0.3), 1.6, "artery"), pipe("sv", ["the draining vein in the pedicle", "蒂内引流静脉"], "thorax-vein", ride(-0.8, 0.5), 2.6, "vein"),
    ],
    regions: { veil: { in: "veil", region: (x, y, z) => veil(x, y, z) - 1, lo: [-49, -19, -61], hi: [35, 25, -15], name: n("the vessels in the pedicle", "蒂内血管") } },
    spots: { sa: ride(4.5, 3)[3], sb: ride(-5.6, 3)[3], sv: ride(-0.8, 3)[3], base: [-42, 4, -48], bleed: [-20, 4, -38] },
    lo: [-78, -60, -80], hi: [66, 64, 20],
  };
}
const long = (): FieldSpec => interspace({ len: 176, size: 262, fine: 128, fat: 11, muscle: 13, max: 112, name: ["the thoracotomy over the seventh space", "第七肋间开胸切口"], space: ["the seventh space, along the upper edge of the eighth rib", "第七肋间（沿第八肋上缘）"], beyond: [{ id: "lung", name: n("the tumour under the pleura", "胸膜下的肿瘤"), solid: knob(ellipsoid([0, -6, -112], [150, 110, 60])), lo: [-150, -112, -124], hi: [150, 104, -50], h: 4.2, moves: 0.3, still: true, critical: true, layers: [{ kind: "thorax-giant" }] }] });
const small2 = (): FieldSpec => interspace({ len: 40, name: ["the second cut, 4 cm, in the ninth space", "第九肋间辅助切口（约4.0 cm）"], space: ["the ninth space, along the upper edge of the tenth rib", "第九肋间（沿第十肋上缘）"], props: [drainOut([12, -2, 0.4], 5, [0.7, -0.9, 0.1])], spots: { drain: [12, -2, 0.4] } });
const slowLung = (t: Theatre): void => { twoLungs(t); mop(t); t.field.show("lung", false); lay(t, "upper", "lower"); };
/** Closed and cut at once: what a staple line across the pedicle does to the vessels in it. */
const across = (t: Theatre): void => { for (const id of ["sa", "sb", "sv"]) { const f = t.field; f.close(id, 0.4, "staple"); f.close(id, 0.6, "staple"); f.divide(id, 0.5); } mop(t); };

op({
  num: 92, field, also: { long, aux: small2, below, rear },
  steps: {
    thoracotomy: [
      { do: "cut", in: "long", slit: "wound", say: n("Right lung down. Cut along the seventh space through skin, fat and muscle", "右肺萎陷。沿右第七肋间切开皮肤、皮下及肌层"), first: (t) => oneLung(t, 5), then: (t) => t.body.lose(30) },
      ...goIn({ inn: "long", cut: n("", ""), space: n("Go through the muscle between the ribs along the upper edge of the eighth rib", "沿第八肋上缘切开肋间肌"), spread: n("Spread the space gently: the mass fills the chest and the lung is pressed behind it", "轻柔撑开肋间：肿瘤充满胸腔，肺被压向后方") }).slice(1, 4),
      { do: "look", in: "main", spots: ["face"], say: n("Spreader in: the tumour fills the whole opening", "放置肋骨牵开器：肿瘤充满整个术野") },
    ],
    explore: [
      { do: "hold", at: "face", tool: "hand", s: 1.8, of: n("the tumour: hard, smooth, in a whole capsule. It hardly moves", "肿瘤：质硬，表面光滑，包膜完整，活动度极小") },
      { do: "place", prop: "tape", tool: "hand", tol: 6, say: n("Measure it: about 23 × 19 cm", "测量：约23 × 19 cm"), then: (t) => t.field.show("tape", false) },
      { do: "look", spots: ["lung", "heart"], s: 0.9, say: n("The lung is pressed flat. No spread on the lung, the pericardium or elsewhere", "右肺受压变薄；脏层胸膜、心包等处未见转移") },
      { do: "look", in: "below", spots: ["neck"], s: 1, say: n("Below: a broad pedicle ties it to the diaphragm", "下方：宽大瘤蒂与膈肌相连") },
    ],
    "diaphragm-pedicle": [
      { do: "clip", tube: "pa", at: [0.42, 0.66] }, { do: "divide", tube: "pa", at: 0.54 }, { do: "clip", tube: "pb", at: [0.42, 0.66] }, { do: "divide", tube: "pb", at: 0.54 },
      { do: "eat", region: "neck", tool: "harmonic", share: 0.62, say: n("Divide the pedicle slowly and steadily with the ultrasonic shears. Do not lever the tumour over", "超声刀缓慢连续离断瘤蒂，勿强行翻动肿瘤"), then: (t) => { t.field.trim("pa", 0.53, 1); t.field.trim("pb", 0.53, 1); t.body.lose(60); } },
      { do: "sep", margin: "disc", tool: "harmonic", share: 0.6, say: n("Cut round the part of the diaphragm that the tumour has grown into", "环形切除受肿瘤侵犯的膈肌") },
      { do: "take", margin: "disc", tool: "grasper", say: n("It comes away with the tumour. The liver shows beneath", "受侵膈肌连同肿瘤切除，其下可见肝脏"), then: (t) => mop(t) },
    ],
    "aux-incision": [
      ...goIn({ inn: "aux", cut: n("The mass cannot be turned. Cut 4 cm over the ninth space in the rear axillary line", "肿瘤无法翻动。右腋后线第九肋间另做4.0 cm辅助切口"), space: n("Go through the muscle along the upper edge of the tenth rib", "沿第十肋上缘切开肋间肌") }),
      { do: "look", in: "rear", spots: ["base"], s: 1, say: n("Now the back of the tumour and its second pedicle can be seen", "由此可显露肿瘤后面及后纵隔侧瘤蒂") },
      { do: "eat", region: "veil", tool: "hook", share: 0.62, say: n("Open the pleura over the pedicle and lay its vessels bare", "切开瘤蒂表面胸膜，显露蒂内血管") },
      { do: "look", spots: ["sa", "sv", "sb"], s: 0.8, say: n("Name what runs in it: two arteries and a vein", "辨认蒂内血管：两支动脉、一支静脉") },
    ],
    "pedicle-staple": [
      { do: "staple", tube: "stem", at: 0.5, say: n("Set the linear stapler across the whole pedicle. Hold until compressed, then fire", "直线切割缝合器横跨整个瘤蒂，压榨充分后击发"), then: across },
      { do: "take", in: "main", margin: "whole", tool: "hand", say: n("Deliver the tumour whole through the thoracotomy", "经开胸切口完整托出肿瘤"), first: (t) => { for (let i = 0; i < 5; i++) t.field.show(`v${i}`, false); }, then: (t) => { t.field.show("floor"); mop(t); t.body.lose(80); } },
    ],
    "diaphragm-repair": [
      { do: "cut", in: "below", slit: "crus", tool: "bovie", first: (t) => { const f = t.field; f.show("midriff", false); f.show("neck", false); f.show("mended"); f.show("pa", false); f.show("pb", false); const q = t.pieceOf("away"); q.out = true; q.fade = 0; mop(t); }, say: n("Release the crural muscle at the back edge, only its upper layer, so that the gap can close without pull", "于后缘局部松解膈脚肌肉浅层，降低缝合张力") },
      { do: "stitch", slit: "gap", n: 8, say: n("Close the gap with everting horizontal mattress stitches, one beside the other", "水平外翻褥式缝合关闭膈肌缺损，逐针进行") },
      { do: "look", spots: ["line"], s: 1, say: n("The edges stand up together and nothing pulls", "切缘外翻对合良好，无张力") },
    ],
    closure: [
      { do: "seal", in: "main", tool: "bipolar", say: n("Check the stumps, the diaphragm and the chest wall, and seal what bleeds", "检查蒂部残端、膈肌修补处及胸壁并止血") },
      { do: "dial", label: n("airway pressure, raised slowly, for a lung long pressed flat", "长期受压肺缓慢膨肺的气道压"), unit: "cmH₂O", min: 0, max: 45, step: 1, start: 4, ok: [10, 20], on: (t, v) => { if (v > 30) t.field.say({ type: "note", code: "overpressure" }); }, then: slowLung },
      ...underWater({ at: "inside", ml: 1500, ok: [15, 20], look: n("The lung under water: no bubbles", "水下观察肺表面：无气泡") }).map((g): Goal => (g.do === "wash" ? { ...g, of: n("warm saline into the chest, until the lung is under it", "温盐水注入胸腔，浸没肺组织") } : g)),
      { do: "place", prop: "drain", tool: "hand", tol: 6, say: n("Lay the drain behind the lung", "将引流管置于肺后方") },
      { do: "hold", in: "aux", at: "drain", tool: "needle", s: 1.8, first: (t) => lay(t, "drain-out"), of: n("the drain, out through the second cut: tie it in and connect the primed water seal", "引流管（经辅助切口引出）：缝扎固定并接预充水封瓶") },
      ...goOut({ inn: "aux", ribs: 3, skin: 4 }),
      ...goOut({ inn: "long", ribs: 5, skin: 9, ribSay: n("Draw the ribs together with five stitches round them", "绕肋骨缝合5针，拉拢肋间") }),
    ],
  },
  hazards: { "blind-pedicle": { hurts: ["stem", "sa", "sb", "sv"] }, "force-mass": { notes: ["over-retract"] } },
  synthetic: [
    "length of the thoracotomy, about 18 cm, and that no rib is cut", "a fall of 5 points of saturation on one lung",
    "one artery and one vein clipped at the pedicle on the diaphragm", "size of the piece of diaphragm taken, about 6 × 5 cm", "two arteries and one vein in the rear pedicle",
    "blood lost at each stage, about 170 mL in all beside what is seen", "how the crus is released and eight mattress stitches for the gap",
    "airway pressure of 10 to 20 cmH2O to fill the lung slowly, saline test, drain through the second cut", "stitches round the ribs, their number and the closing of the layers", "look of the tumour and shape of all structures",
  ],
});
void fbm3;
