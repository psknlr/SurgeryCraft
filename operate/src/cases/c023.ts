/** 23 · A cyst behind the right lung in a baby of one month: freed off vein, gullet and bronchus, and a small leak in the bronchus sewn. */
import type { FieldSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, Curve, lerp3, norm, type V3 } from "../core/vec.ts";
import { ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { small } from "../fields/heart.ts";
import { between, blend, both, cage, cut, dome, drainOut, fan, fbm3, fold, laid, land, lay, lump, lungSkin, mop, noise3, oneLung, patches, pipe, portsIn, portsOut, scope, sealOff, sideAt, sideOn, twoLungs, wave, type PortAt } from "../fields/thorax.ts";
import { n, op } from "./book.ts";

/** Modelled at adult size and made small: a baby's chest is about half as wide and high. Right chest, front at the right of the picture. */
const K = 0.5;
const PORTS: PortAt[] = [
  { at: [6, 16], mm: 5, name: ["camera", "观察孔"] },
  { at: [1, -8], mm: 3, name: ["seventh space", "第7肋间操作孔"] },
  { at: [2, -23], mm: 3, name: ["ninth space", "第9肋间操作孔"] },
];
const TO: V3 = [-6, -12, -36], EYE: V3 = [8, 22, 74];
const LO: V3 = [-78, -88, -88], HI: V3 = [76, 84, -8];
const VEIN: V3[] = [[42, 4, -22], [30, -4, -27], [20, -10, -33], [12, -13, -42], [11, -14, -58]];
const BRON: V3[] = [[-13, 52, -63], [-9, 34, -56], [-3, 20, -50], [8, 12, -42], [22, 9, -33], [38, 10, -24]];
/** The cyst: its long part beside the gullet, its foot turned forwards under the vein. */
const cystAt = (k: number, lift = 0): Sdf => rough(blend(9 * k, ellipsoid([-24, -22 + lift, -37 - (1 - k) * 8], [25 * k, 38 * k, 23 * k]), ellipsoid([-14, 6 + lift, -38 - (1 - k) * 8], [18 * k, 17 * k, 17 * k]), ellipsoid([5, -28 + lift, -46 - (1 - k) * 5], [22 * k, 13.5 * k, 13 * k])), k < 1 ? 3.2 : 1.1, k < 1 ? 9 : 16, 4);
const FULL = cut(cystAt(1), union(tube(VEIN, 6), tube(BRON, 7))), SLACK = cut(cystAt(0.8), union(tube(VEIN, 6.2), tube(BRON, 7)));
const STALK: V3[] = [[-15, 14, -42], [-13, 19, -46], [-10, 24, -50], [-7, 28, -53]];
const LEAK: V3 = add(new Curve(BRON, 10).at(0.52), [-1.5, -4.5, 4.4]);

function adult(): FieldSpec {
  const wall = cage(false, { lo: [-88, -98, -78], hi: [84, 96, 44], h: 3 }), mid = between(false, { lo: LO, hi: HI, h: 2.3 }), d = dome(false, { top: -72, lo: [-90, -118, -96], hi: [88, -66, 30], h: 2.9 });
  const lobe = fold([44, 20, -20], [30, 44, 14], { spin: 0.42, seed: 6 }), upper = fold([10, 66, -26], [58, 28, 18], { spin: -0.1, seed: 3 });
  const hard = union(grow(mid.solid, 0.4), grow(lobe, 0.3), tube(VEIN, 5.9), tube(BRON, 6.9));
  const curtain = cut(fan([[36, -20, -18], [28, -34, -19], [20, -48, -22], [13, -60, -27]], [[8, -26, -44], [5, -38, -45], [3, -50, -46], [1, -62, -47]], 2.6, 4, { lumps: 0.7, seed: 4, sag: [0, 0, 3] }), hard);
  // the pleura over the cyst, and what glues it to the vein, the gullet and the bronchus
  const skinS = cut(both(rough(grow(FULL, 3), 0.6, 7, 5), (x, y, z) => Math.min(9, -38 - z + 0.0 * x + 3 * noise3(x / 12, y / 12, 3))), union(grow(FULL, 0.25), hard));
  const nearVein = tube(VEIN.slice(1, 4), 9.5), glueV = cut(both(rough(nearVein, 1.2, 5, 3), rough(grow(SLACK, 5), 1, 6, 2)), union(grow(SLACK, 0.2), grow(mid.solid, 0.4), tube(VEIN, 5.7)));
  const glueB = cut(both(rough(grow(SLACK, 5), 1.3, 6, 8), (x, y, z) => Math.max(z + 37 + 5 * noise3(x / 9, y / 9, 2), -z - 60, -y - 60, x - 6)), union(grow(SLACK, 0.2), hard, grow(glueV, 0.4), tube(STALK, 3.4)));
  const YOUNG: VolSpec["layers"] = [{ kind: "thorax-lung-young", to: 1.7 }, { kind: "thorax-lung-raw" }];
  const lung = (id: string, name: [string, string], s: Sdf, lo: V3, hi: V3, h: number, more: Partial<VolSpec> = {}): VolSpec => ({ id, name: n(...name), solid: s, lo, hi, h, moves: 0.7, critical: true, still: true, layers: YOUNG, ...more });
  const box: Pick<VolSpec, "lo" | "hi"> = { lo: [-56, -66, -66], hi: [34, 30, -6] };
  const wallet: VolSpec["layers"] = [{ kind: "thorax-cystwall", to: 1.8 }, { kind: "thorax-cystlining" }];
  const tubes: TubeSpec[] = [
    pipe("vein", ["the right inferior pulmonary vein", "右下肺静脉"], "thorax-lung-vein", VEIN, 5.6, "vein", { critical: true }), pipe("bronchus", ["the right lower lobe bronchus", "右肺下叶支气管"], "thorax-bronchus", BRON, 6.6, "air", { critical: true }),
    pipe("stalk", ["the stalk of the cyst", "囊肿蒂部"], "thorax-film", STALK, 3.1, undefined), pipe("feed", ["a small vessel to the cyst", "囊肿滋养小血管"], "thorax-artery", wave([[-50, -30, -52], [-46, -26, -44], [-40, -22, -34], [-33, -20, -24]], 1, 4), 1.3, "artery"),
  ];
  return {
    ...scope(EYE, TO, 126, [0.05, -0.4, -0.9]),
    volumes: [
      wall.spec, mid.spec, d.spec, lung("upper", ["the upper and middle lobes", "右肺上叶与中叶"], upper, [-56, 34, -52], [76, 100, -2], 2.3), lung("lower", ["the lower lobe, held forwards", "牵向前方的右肺下叶"], lobe, [6, -34, -42], [86, 72, 2], 1.9),
      { id: "ligament", name: n("the inferior pulmonary ligament", "下肺韧带"), solid: curtain, lo: [-6, -68, -54], hi: [44, -14, -10], h: 1.35, moves: 0.5, layers: [{ kind: "thorax-fat", in: patches(10, 0.26, 3) }, { kind: "thorax-film" }] },
      { id: "cyst", name: n("the cyst", "囊肿"), solid: FULL, ...box, h: 1.5, moves: 0.5, critical: true, still: true, layers: wallet }, { id: "slack", name: n("the cyst, emptied", "破裂塌陷的囊肿"), solid: SLACK, ...box, h: 1.5, moves: 0.5, critical: true, still: true, hidden: true, layers: wallet },
      { id: "cover", name: n("the pleura over the cyst", "囊肿表面胸膜"), solid: skinS, lo: [-58, -66, -44], hi: [36, 32, -4], h: 1.3, moves: 0.5, loose: true, layers: [{ kind: "thorax-fat", in: patches(12, 0.3, 6) }, { kind: "thorax-film" }] },
      { id: "glueV", name: n("the plane between cyst and vein", "囊肿与下肺静脉间粘连"), solid: glueV, lo: [-12, -34, -64], hi: [46, 12, -14], h: 1.2, moves: 0.5, loose: true, hidden: true, layers: [{ kind: "thorax-film" }] },
      { id: "glueB", name: n("the plane between cyst, gullet and bronchus", "囊肿与食管、支气管间粘连"), solid: glueB, lo: [-58, -64, -64], hi: [12, 32, -10], h: 1.35, moves: 0.5, loose: true, hidden: true, layers: [{ kind: "thorax-fat", in: patches(9, 0.2, 2) }, { kind: "thorax-film" }] },
      lung("lowerUp", ["the lower lobe, filled", "复张的右肺下叶"], fold([20, -8, -22], [54, 50, 22], { spin: 0.6, seed: 6, aired: true }), [-46, -72, -54], [84, 58, 8], 2.4, { hidden: true, layers: lungSkin(true) }),
    ],
    tubes: [...wall.bundles, ...mid.tubes, ...tubes],
    regions: {
      ligament: { in: "ligament", region: (x, y, z) => curtain(x, y, z) - 1, lo: [-5, -67, -53], hi: [43, -15, -11], name: n("the inferior pulmonary ligament", "下肺韧带") },
      cover: { in: "cover", region: (x, y, z) => skinS(x, y, z) - 1, lo: [-57, -65, -43], hi: [35, 31, -5], name: n("the pleura over the cyst", "囊肿表面的胸膜") },
      glueV: { in: "glueV", region: (x, y, z) => glueV(x, y, z) - 1, lo: [-11, -33, -63], hi: [45, 11, -15], name: n("the vein, off the cyst", "下肺静脉") },
      glueB: { in: "glueB", region: (x, y, z) => glueB(x, y, z) - 1, lo: [-57, -63, -63], hi: [11, 31, -11], name: n("the back of the cyst, off gullet and bronchus", "囊肿深面（与食管、支气管分离）") },
    },
    margins: [lump("out", "slack", [-22, -20, -24], n("the cyst", "囊肿"))],
    props: [
      { id: "ring", name: n("a fine lung grasper", "细肺钳"), model: "thorax-ring", at: add(land(lobe, [46, 10, 40], [0, 0, -1]), [0, 0, -3]), dir: [0.6, 0.2, 0.77], up: [0, 1, 0], size: 8, shown: true },
      { id: "water", name: n("saline over the bronchus", "浸没支气管的盐水"), model: "thorax-water", at: [0, 0, -14], dir: [0, 0, 1], up: [0, 1, 0], size: 190, args: { height: 150, leak: [LEAK[0], LEAK[1], LEAK[2] + 14] } },
      { id: "mend", name: n("the four stitches in the bronchus", "支气管修补缝线"), model: "thorax-join", at: add(new Curve(BRON, 10).at(0.52), [0, 0, 0.4]), dir: norm([-0.2, -0.6, 0.78]), up: norm([0.8, -0.3, 0]), size: 6.8, args: { n: 4 } },
      laid("drain", ["the chest drain", "胸腔引流管"], "thorax-drain", 4.4, [[-50, 68, -28], [-56, 40, -30], [-52, 8, -34], [-38, -26, -24], [-14, -54, 10], [4, -66, 40]]),
    ],
    spots: { cyst: land(FULL, [-24, -16, 40], [0, 0, -1]), foot: land(FULL, [8, -29, 40], [0, 0, -1]), vein: add(new Curve(VEIN, 8).at(0.4), [0, 0, 5]), bron: add(new Curve(BRON, 8).at(0.56), [0, 0, 6]), gullet: [-33, -56, -48], leak: LEAK, lobe: land(lobe, [40, 6, 40], [0, 0, -1]), bed: [-24, -20, -52], bleed: [-20, -24, -54] },
    lo: [-80, -86, -82], hi: [80, 84, 24], breathes: [0.3, -1, 0.7],
  };
}
/** The hole in the bronchus close to, about 3 mm. In real size. */
function close(): FieldSpec {
  const line: V3[] = [[-17, 5, -2.2], [-8, 2, -0.8], [0, 0, 0], [8, -1.5, -0.4], [17, -3.5, -2]], r = (u: number): number => 3.3 + 0.12 * Math.cos(u * 74), pipeS = tube(line, r), bore = tube(line, 2.35), s: Sdf = cut(rough(pipeS, 0.12, 2, 3), bore);
  const floor: Sdf = (x, y, z) => Math.max((z + 3.6 - 1.0 * fbm3(x / 6, y / 6, 1, 2) - 0.02 * y * y) * 0.92, -10 - z), at = (t: number): V3 => { const c: V3 = [0.4 + 0.25 * t, -0.6 + 1.6 * t * 0.0, 0]; return land(pipeS, [c[0] + 1.55 * t, c[1] - 0.25 * t, 12], [0, 0, -1]); };
  return {
    ...scope([-2, -9, 21], [0, -0.5, 0], 25, [0, -0.6, -0.8]),
    volumes: [
      { id: "floor", name: n("the mediastinum", "纵隔"), solid: floor, lo: [-22, -20, -10], hi: [22, 20, 4], h: 0.42, moves: 0.4, still: true, layers: [{ kind: "thorax-fat", in: patches(7, 0.05, 6) }, { kind: "thorax-pleura" }] },
      { id: "pipe", name: n("the lower lobe bronchus", "右肺下叶支气管"), solid: s, lo: [-18, -9, -6.4], hi: [18, 10, 4.4], h: 0.21, moves: 0.5, critical: true, still: true, fibre: [0, 1, 0], layers: [{ kind: "thorax-bronchus", to: 0.75 }, { kind: "bronchus" }] },
    ],
    tubes: [pipe("vein", ["the inferior pulmonary vein", "下肺静脉"], "thorax-lung-vein", [[19, -8.5, -1], [9, -9.5, -1.6], [0, -10.5, -2.6], [-9, -13, -4.4]], 2.8, "vein", { critical: true }), pipe("nerve", ["a branch of the vagus nerve", "迷走神经分支"], "thorax-nerve", wave([[-18, 12, -1.8], [-7, 9.4, -1.6], [4, 8.6, -1.6], [18, 7.6, -1.8]], 0.5, 3), 0.42, undefined)],
    slits: [{ id: "hole", name: n("the hole in the bronchus", "支气管破口"), path: [-1, -0.5, 0, 0.5, 1].map(at), out: [0, -0.15, 1], depth: 1.7, max: 1.5, in: ["pipe"], open: true, thread: "prolene" }],
    spots: { hole: add(at(0), [0, 0, 0.3]) }, lo: [-20, -18, -9], hi: [20, 18, 6], breathes: [0, -0.1, 0.3], pulses: 0,
  };
}
const skin = (): FieldSpec => { const f = sideOn({ tiny: K, ports: PORTS, target: [0, 0], fat: 8, props: [{ ...drainOut([0, 0, 0], 2, [-0.7, -0.8, 0.1]) }], spots: {} }), q = f.spots!.port2; f.props!.find((p) => p.id === "drain-out")!.at = [...q]; return f; };
void sideAt; void lerp3;
/** The wall gives way: clear fluid runs out and the cyst falls in. */
const burst = (t: Theatre): void => { const f = t.field; f.show("cyst", false); for (const id of ["slack", "glueV", "glueB"]) f.show(id); f.blood.open("cyst@0.50", f.spot("cyst"), "csf", 9); t.note("burst", n("The cyst has opened: clear fluid runs out. Suck it away and go on round the wall.", "囊壁破裂，流出清亮液体。吸净后继续沿囊壁分离。"), false); };

op({
  num: 23, field: () => small(adult(), K), also: { skin, close },
  steps: {
    ports: portsIn({ ports: PORTS }),
    ligament: [
      { do: "look", in: "main", spots: ["lobe", "cyst"], first: (t) => oneLung(t, 5), say: n("Scope in: the right lung is down. The cyst bulges behind the lower lobe", "置入30°胸腔镜：右肺萎陷，下叶后方可见囊肿膨出") },
      { do: "eat", region: "ligament", tool: "hook", share: 0.62, say: n("Divide the inferior pulmonary ligament with the hook, working up towards the vein", "电钩离断下肺韧带，自下而上直至下肺静脉") },
      { do: "hold", at: "lobe", tool: "thorax-hold", s: 1.6, of: n("the lower lobe: draw it up and forwards", "将右肺下叶向上、向前牵开"), then: (t) => { t.field.vols.get("lower")!.poseGoal = [3, 3.5, 1.5]; } },
    ],
    explore: [
      { do: "look", spots: ["cyst", "foot", "vein", "bron", "gullet"], s: 0.7, say: n("Trace the cyst: along the gullet, up to the lower lobe bronchus, and its foot turned under the inferior pulmonary vein like an L", "追踪囊肿：沿食管，上抵下叶支气管，下部呈“L”形绕至下肺静脉深面") },
      { do: "hold", at: "cyst", tool: "thorax-hold", s: 1.6, of: n("the cyst: soft, full of fluid", "囊肿：质软，内含液体"), reads: { label: n("Long side", "长径"), from: 0, to: 50, unit: "mm" } },
    ],
    dissect: [
      { do: "eat", region: "cover", tool: "hook", share: 0.6, say: n("Open the pleura over the cyst with the hook: brief touches near gullet and bronchus", "电钩切开囊肿表面胸膜：近食管、支气管处短促点触"), then: burst },
      { do: "dry", say: n("The cyst has torn and clear fluid runs out: suck it away", "囊肿破裂，流出清亮液体：吸净"), then: (t) => { for (const s of t.field.blood.sources) if (s.kind === "csf") s.open = 0; mop(t); } },
      { do: "clear", region: "glueV", tool: "dissector", share: 0.6, say: n("The vein first: tease the foot of the cyst off it under vision, a little at a time", "先处理下肺静脉：直视下逐步将囊肿足部自静脉分离") },
      ...sealOff("feed", 0.5, 0.14, n("a small vessel into the cyst: seal it", "进入囊肿的小血管：凝闭"), { tool: "bipolar" }).map((g): Goal => (g.do === "divide" ? { ...g, tool: "scissors" } : g)),
      { do: "clear", region: "glueB", tool: "dissector", share: 0.55, say: n("Then its back, off the gullet and the bronchus", "再分离囊肿深面，使其与食管、支气管分开") },
    ],
    excise: [
      { do: "clip", tube: "stalk", at: [0.62], say: n("Close the stalk with a Hem-o-lok clip", "Hem-o-lok夹闭囊肿蒂部") },
      { do: "divide", tube: "stalk", at: 0.36, tool: "scissors", say: n("Cut the stalk on the side of the cyst", "于囊肿侧剪断蒂部") },
      { do: "take", margin: "out", tool: "grasper", say: n("Lift the whole cyst away", "完整取出囊肿"), first: (t) => { t.field.trim("stalk", 0, 0.38); t.field.trim("feed", 0.5, 1); }, then: (t) => { for (const id of ["glueV", "glueB", "cover"]) t.field.show(id, false); mop(t); } },
    ],
    "leak-test": [
      { do: "wash", at: "bed", ml: 60, of: n("warm saline into the chest, until the bronchus is under it", "温盐水注入胸腔，浸没支气管") },
      { do: "dial", label: n("airway pressure for the leak test, blocker let down", "放松封堵器，试漏时维持的气道压"), unit: "cmH₂O", min: 0, max: 35, step: 1, start: 4, ok: [12, 20], on: (t, v) => { if (v > 25) t.field.say({ type: "note", code: "overpressure" }); }, then: (t) => lay(t, "water") },
      { do: "look", spots: ["leak"], s: 1.6, say: n("Bubbles rise from the lower lobe bronchus: there is a leak", "右肺下叶支气管处有气泡溢出：存在漏气") },
      { do: "dry", say: n("Suck the water out", "吸净盐水"), then: (t) => { t.field.show("water", false); mop(t); } },
    ],
    "bronchus-repair": [
      { do: "look", in: "close", spots: ["hole"], s: 1, say: n("Find the hole in the bronchus", "找到支气管破口") },
      { do: "stitch", slit: "hole", n: 4, say: n("Four fine stitches of 5-0 PDS across the hole", "5-0 PDS线间断缝合4针修补破口") },
      { do: "wash", in: "main", at: "bed", ml: 60, of: n("warm saline into the chest again: test the repair", "再次注入温盐水：检验修补处"), first: (t) => lay(t, "mend") },
      { do: "dial", label: n("airway pressure to test the repair, blocker let down", "放松封堵器，检验修补处的气道压"), unit: "cmH₂O", min: 0, max: 35, step: 1, start: 4, ok: [12, 20], on: (t, v) => { if (v > 25) t.field.say({ type: "note", code: "overpressure" }); } },
      { do: "look", spots: ["leak"], s: 1.4, say: n("No bubbles now: the bronchus is tight", "已无气泡溢出：支气管修补处不漏气") },
      { do: "dry", say: n("Suck the water out", "吸净盐水"), then: mop },
    ],
    drain: [
      { do: "place", in: "main", prop: "drain", tool: "grasper", tol: 6, say: n("Lead the drain up along the spine", "沿脊柱旁放置胸腔引流管") },
      { do: "hold", in: "skin", at: "port2", tool: "needle", s: 1.8, of: n("the drain, out through the ninth space port: tie it in and connect the water seal", "引流管（经第9肋间操作孔引出）：缝扎固定并接水封瓶"), first: (t) => { t.field.show("trocar2", false); lay(t, "drain-out"); } },
    ],
    closure: [
      { do: "dial", in: "main", label: n("airway pressure held to bring the lung up", "膨肺时维持的气道压"), unit: "cmH₂O", min: 0, max: 35, step: 1, start: 4, ok: [12, 20], then: (t) => { twoLungs(t); t.field.show("lower", false); t.field.show("ring", false); lay(t, "lowerUp"); } },
      ...portsOut({ ports: PORTS }),
    ],
  },
  hazards: { "vein-avulsion": { hurts: ["vein"] }, "airway-diathermy": { hurts: ["bronchus"] } },
  synthetic: [
    "a fall of 5 points of saturation on one lung",
    "one small vessel to the cyst, sealed and cut", "that the leak is about 3 mm long and lies on the lower side of the bronchus",
    "airway pressures of 12 to 20 cmH2O and 60 mL of saline for each test, and letting the blocker down for them", "the second water test after the repair (not recorded in the report)", "that the end clipped on the cyst is a stalk", "path of the drain, and that it leaves through the ninth space port",
    "the re-inflation of the lung before closing, number of stitches in the skin", "shape of cyst, vein, bronchus, gullet and lung, made from adult anatomy at half size",
  ],
});
