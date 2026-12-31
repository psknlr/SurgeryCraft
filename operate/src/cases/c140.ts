/** 140 · A mass at the top of the right upper lobe, stuck to the great vessels: a fish bone in a granuloma, wedged out with a rim left on the vessels. */
import type { FieldSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { add, mad, norm, sub, type V3 } from "../core/vec.ts";
import { ellipsoid, grow, rough, union, type Sdf } from "../core/sdf.ts";
import { between, blend, cage, cut, drainOut, fold, laid, land, lay, lump, lungSkin, mop, noise3, oneLung, onSurface, patches, pipe, portsIn, portsOut, scope, sideAt, sideOn, stapling, strands, tube, twoLungs, underWater, wave, type PortAt } from "../fields/thorax.ts";
import { n, op } from "./book.ts";

/** Right chest: the front of the patient is at the right of the picture. */
const PORTS: PortAt[] = [
  { at: [-2, -48], mm: 10, name: ["camera", "观察孔"] },
  { at: [36, 18], mm: 12, cut: 30, name: ["working", "主操作孔"] },
  { at: [-50, -30], mm: 12, name: ["rear", "后方辅助孔"] },
];
const TO: V3 = [2, 72, -36], EYE: V3 = [6, 26, 50];
const LO: V3 = [-76, -4, -86], HI: V3 = [80, 132, -6];
/** The mass in the apical segment, against the superior vena cava behind it and the vessels over the top. */
const M: V3 = [9, 86, -36];
const ARTERY: V3[] = [[-8, 74, -66], [-12, 96, -58], [-8, 110, -46], [6, 118, -30], [20, 122, -10]], VEIN: V3[] = [[11, 92, -56], [18, 104, -49], [32, 110, -36], [46, 110, -18]];
const LUNG0 = blend(12, fold([-20, 28, -37], [44, 35, 18], { seed: 5 }), fold([-3, 65, -37], [27, 23, 11], { spin: 0.1, seed: 8 }));
const mass: Sdf = rough(blend(4, ellipsoid(M, [13.5, 12.5, 11.5]), ellipsoid(add(M, [6, 4, -3]), [8, 8, 8])), 1.5, 6, 4);
const AT = (x: number, y: number): V3 => { const q = land(LUNG0, [x, y, 40], [0, 0, -1]); return q[2] > 30 ? [x, y, -34] : q; };
const LINE = ([[38, 74], [28, 69], [18, 66], [6, 64.5], [-6, 65.5], [-18, 69], [-28, 76], [-37, 86]] as [number, number][]).map(([x, y]) => AT(x, y));
const CUT = stapling({ id: "fire", vol: "lung", solid: LUNG0, line: LINE, count: 2, across: [0, 1, 0], eye: EYE, deep: 40, lobe: n("the apical segment below the mass", "肿物下方的尖段肺组织") });
/** Everything behind this level inside the mass stays on the vessels. */
const REAR = M[2] - 7.2;

function field(): FieldSpec {
  const wall = cage(false, { lo: [-88, -14, -78], hi: [86, 146, 40], h: 2.7 }), mid = between(false, { lo: LO, hi: HI, h: 2.1, runs: [{ pts: ARTERY, r: 5.2, kind: "thorax-arteryveil" }, { pts: VEIN, r: 5.6, kind: "thorax-veinveil" }] });
  const keep = union(grow(mid.solid, 0.2), grow(wall.solid, 0.2)), top = cut(LUNG0, union(grow(mass, 0.2), grow(mid.solid, 0.6)));
  const body = cut(mass, grow(mid.solid, 0.3));
  // what ties lung and mass down: scar to the wall behind, to the dome above, to the vessels
  const back = cut(strands([AT(-23, 76), AT(-26, 66), AT(-40, 54), AT(-50, 44), AT(-56, 34)], [[-46, 98, -34], [-53, 86, -36], [-61, 72, -36], [-67, 56, -36], [-71, 40, -36]], 12, 4, { r: 1.5, veil: 1.5, foot: 3 }), union(keep, grow(LUNG0, -0.8)));
  const tops = [-11, -6, 0, 6, 12].map((x): V3 => land(mass, [M[0] + x, M[1] + 40, M[2] + 3 + 0.2 * x], [0, -1, 0])), ends = [-24, -12, 2, 16, 28].map((x): V3 => land(wall.solid, [M[0] + x * 1.1, 98, M[2] + 4], [0.12 * Math.sign(x), 1, 0.05]));
  const dome2 = cut(strands(tops, ends, 11, 6, { r: 1.7, veil: 1.7, foot: 3.4, sag: [0, 0, 1.5] }), union(keep, grow(mass, -0.6)));
  const hold = cut(rough(blend(6, tube([[30, 68, -42], [23, 60, -42], [19, 48, -42]], 5.5), tube([[26, 74, -40], [20, 66, -42]], 5)), 1.8, 6, 3), union(keep, grow(LUNG0, 0.2), grow(mass, 0.2)));
  const cavity = ellipsoid(add(M, [0, 0, 1]), [9.4, 8.6, 7.6]), rim: Sdf = (x, y, z) => Math.abs(z - REAR - 0.8 * noise3(x / 4, y / 4, 2)) - 1.7;
  const feeders: TubeSpec[] = [pipe("feed1", ["a small feeding vessel", "肿物的细小供血血管"], "thorax-artery", wave([[26, 112, -34], add(M, [10, 14, 1]), add(M, [6, 7, 9])], 1, 3), 0.95, "artery"), pipe("feed2", ["a small feeding vessel", "肿物的细小供血血管"], "thorax-vein", wave([[-14, 110, -36], add(M, [-10, 14, 0]), add(M, [-7, 6, 9])], 1, 6), 1, "vein")];
  const b = (c: V3, r: number): { lo: V3; hi: V3 } => ({ lo: add(c, [-r, -r, -r]), hi: add(c, [r, r, r]) });
  const lung = (id: string, name: [string, string], s: Sdf, lo: V3, hi: V3, h: number, more: Partial<VolSpec> = {}): VolSpec => ({ id, name: n(...name), solid: s, lo, hi, h, moves: 0.7, critical: true, still: true, layers: lungSkin(), ...more });
  const aired = cut(blend(12, fold([-18, 28, -34], [52, 40, 25], { seed: 5, aired: true }), fold([-2, 64, -34], [33, 28, 17], { spin: 0.1, seed: 8, aired: true })), (x, y, z) => -CUT.side(x, y, z) - 1.5, 5), look = norm(sub(AT(4, 60), EYE));
  const cover = (id: string, name: [string, string], mat: string, w: number, h: number, c: V3, size: number, extra = {}) => ({ id, name: n(...name), model: "thorax-cover", at: [0, 0, 0] as V3, dir: [0, 0, 1] as V3, up: [0, 1, 0] as V3, size, args: { mat, cols: 13, ...extra, along: Array.from({ length: 13 * 11 }, (_, i): V3 => { const x = c[0] + ((i % 13) / 12 - 0.5) * w, y = c[1] + (Math.floor(i / 13) / 10 - 0.5) * h; let z = c[2]; for (let k = 0; k < 240 && Math.min(mid.solid(x, y, z), wall.solid(x, y, z)) > 0.3; k++) z -= 0.3; return [x, y, z]; }) } });
  return {
    ...scope(EYE, TO, 110, [0, -0.35, -0.94]),
    volumes: [
      wall.spec, mid.spec,
      lung("lung", ["the upper lobe, let down", "萎陷的右肺上叶"], top, [-70, -10, -60], [34, 94, -12], 1.6, { layers: [CUT.edge, ...lungSkin(false, [{ kind: "thorax-lung-sick", in: (x, y, z) => Math.max(mass(x, y, z) - 9 - 4 * noise3(x / 6, y / 6, z / 6), -LUNG0(x, y, z) - 2.2) }])] }),
      lung("aired", ["the upper lobe, filled again", "复张的右肺上叶"], aired, [-76, -14, -62], [40, 96, -4], 2.2, { hidden: true, layers: lungSkin(true) }),
      { id: "mass", name: n("the mass", "肿物"), solid: body, ...b(M, 21), h: 0.95, moves: 0.3, critical: true, still: true, layers: [{ kind: "necrosis", in: ellipsoid(add(M, [-3, -2, -1]), [3.2, 2.6, 3]) }, { kind: "thorax-slough", in: cavity }, { kind: "thorax-lung-sick", in: (x, y, z) => Math.max(-mass(x, y, z) - 1.3, patches(6, 0.12, 5)(x, y, z)) }, { kind: "scar", to: 3 }, { kind: "granulation" }] },
      { id: "back", name: n("the adhesions behind", "后段粘连带"), solid: back, lo: [-80, 24, -54], hi: [-16, 106, -12], h: 1.15, moves: 0.4, layers: [{ kind: "thorax-film" }] },
      { id: "over", name: n("the adhesions to the dome of the chest", "胸顶处粘连"), solid: dome2, lo: [-30, 84, -52], hi: [50, 136, -14], h: 1.15, moves: 0.2, layers: [{ kind: "thorax-fat", in: patches(8, 0.22, 3) }, { kind: "thorax-film" }] },
      { id: "hold", name: n("the loose tissue near the hilum", "近肺门处疏松组织"), solid: hold, lo: [6, 38, -58], hi: [44, 84, -28], h: 1.1, moves: 0.4, loose: true, layers: [{ kind: "thorax-fat", in: patches(9, 0.1, 6) }, { kind: "thorax-film" }] },
    ],
    tubes: [...wall.bundles, ...mid.tubes, ...CUT.tubes, ...feeders],
    slits: [{ id: "mouth", name: n("the mass, from its front", "肿物前面（自内部切开）"), path: [[-9, 1.5], [-4.5, 0.6], [0, 0], [4.5, -0.6], [9, -1]].map(([x, y]) => land(mass, [M[0] + x, M[1] + y, 40], [0, 0, -1])), out: [0, 0, 1], depth: 11, max: 13, in: ["mass"], spring: 0.25 }],
    regions: {
      back: { in: "back", region: (x, y, z) => back(x, y, z) - 1, lo: [-79, 25, -53], hi: [-17, 105, -13], name: n("the adhesions behind, close to the lung", "后段粘连，紧贴肺侧") },
      over: { in: "over", region: (x, y, z) => dome2(x, y, z) - 1, lo: [-29, 85, -51], hi: [49, 135, -15], name: n("the adhesions to the chest wall", "与胸壁的粘连") },
      hold: { in: "hold", region: (x, y, z) => hold(x, y, z) - 1, lo: [7, 39, -57], hi: [43, 83, -29], name: n("the tunnel along the mediastinal side", "沿纵隔面的隧道") },
    },
    margins: [
      { id: "wedge", in: "lung", region: (x, y, z) => -CUT.side(x, y, z), lo: [0, 0, 0], hi: [1, 1, 1], along: [AT(-8, 76)], name: n("the wedge of lung with the mass", "含肿物的楔形肺组织") },
      { id: "front", in: "mass", region: (x, y, z) => REAR + 0.8 * noise3(x / 4, y / 4, 2) - z, ...b(M, 18), width: 2.2, name: n("the mass, leaving a rim on the vessels", "肿物（血管面保留少量组织）") },
    ],
    props: [
      ...CUT.props,
      { id: "ring", name: n("a lung grasper", "肺钳"), model: "thorax-ring", at: add(AT(-34, 44), [0, 0, -3]), dir: [-0.45, -0.35, 0.82], up: [0, 1, 0], size: 8.5, shown: true },
      { id: "fish", name: n("the fish bone", "鱼刺样异物"), model: "thorax-fishbone", at: add(M, [0.5, 0.2, 6.6]), dir: [0.12, 0.2, 0.97], up: [0.3, 0.95, 0], size: 18 },
      { id: "fishOut", name: n("the fish bone, out", "取出的鱼刺"), model: "thorax-fishbone", at: add(M, [26, -26, 22]), dir: [0.1, 0.3, 0.9], up: [0.3, 0.95, 0], size: 17 },
      { id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: add(M, [0, -10, 26]), dir: [0, 0.6, 0.8], size: 58 },
      { id: "water", name: n("saline over the staple line", "浸没钉线的盐水"), model: "thorax-water", at: [2, 66, -8], dir: [0, 0, 1], up: [0, 1, 0], size: 180, args: { height: 140 } },
      laid("held", ["the staple line on the lung", "肺钉线"], "staples", 1.05, onSurface(aired, LINE.map((q): V3 => [q[0], q[1] - 6, q[2]]), look, 0.2), { out: [0, 0.2, 1] }),
      cover("gauze", ["haemostatic gauze", "止血纱布"], "thorax-gauze", 30, 26, [10, 88, 0], 1, { weave: true }), cover("glue", ["fibrin glue", "纤维蛋白胶"], "thorax-glue", 36, 32, [10, 88, 2.4], 0.9),
      laid("drain", ["the chest drain", "胸腔引流管"], "thorax-drain", 4.4, [[-30, 112, -26], [-46, 94, -24], [-52, 70, -18], [-44, 44, -4], [-22, 22, 14]]),
    ],
    spots: { mass: land(mass, [M[0] - 3, M[1] + 2, 40], [0, 0, -1]), cava: [13, 58, -46], azygos: [-31, 45, -40], backs: [-46, 72, -32], apexs: [6, 108, -30], raw: [M[0], M[1], REAR], inside: add(M, [0, 0, 4]), line: [-4, 60, -18], line2: [16, 60, -20], bleed: [4, 98, -40], under: [22, 62, -38] },
    lo: [-78, 0, -82], hi: [82, 128, 18], breathes: [0.1, -0.5, 0.4],
  };
}
const skin = (): FieldSpec => sideOn({ ports: PORTS, props: [{ id: "sack", name: n("the bag with the wedge", "装有标本的标本袋"), model: "sack", at: add(sideAt(36, 18), [0, 0, 24]), dir: [0.1, -0.2, 1], up: [0, 1, 0], size: 44 }, drainOut(sideAt(-2, -48), 4.4, [-0.7, -0.8, 0.1])] });

op({
  num: 140, field, also: { skin },
  steps: {
    exploration: [
      ...portsIn({ ports: PORTS }),
      { do: "look", in: "main", spots: ["azygos", "backs", "mass", "cava", "apexs"], first: (t) => oneLung(t, 4), say: n("Look round: adhesions behind, and the mass stuck to the superior vena cava, the pleura beside it and the top of the chest", "探查：后段粘连；肿物与上腔静脉、纵隔胸膜及胸顶致密粘连") },
      { do: "hold", at: "mass", tool: "thorax-hold", s: 1.8, of: n("the mass: hard, no movement on the vessels", "肿物：质硬，与血管间无活动度"), reads: { label: n("Across", "横径"), from: 0, to: 26, unit: "mm" } },
    ],
    "posterior-adhesiolysis": [
      { do: "eat", region: "back", tool: "scissors", share: 0.6, say: n("Cut the adhesions behind first, close to the lung, without current near the great vessels", "先锐性剪断后段粘连，紧贴肺侧，大血管旁不用电凝") },
      { do: "seal", tool: "bipolar", say: n("Then coagulate what bleeds, point by point", "随后逐点电凝止血") },
    ],
    tunnel: [
      { do: "clear", region: "hold", tool: "dissector", share: 0.6, say: n("Open the loose plane on the mediastinal side near the hilum", "于近肺门纵隔面分离疏松间隙") },
      { do: "hold", at: "under", tool: "dissector", s: 2, of: n("the tunnel: pass the dissector behind the lung, away from the dense scar on the cava", "隧道：分离钳自肺后方穿过，远离上腔静脉处致密粘连") },
    ],
    "stapled-division": CUT.goals.map((g, i): Goal => ({ ...g, say: [n("Blue cartridge: one jaw through the tunnel, one in front of the lung. Hold until compressed, then fire", "蓝色钉仓：一侧钳口经隧道置于肺后方，另一侧位于肺前方，压榨后击发"), n("Next blue cartridge, across the rest of the apical segment: the diseased part is off the healthy lung", "第二枚蓝色钉仓，横断尖段其余部分：病变部分与正常肺离断")][i] })),
    "chest-wall-release": [
      ...(["feed1", "feed2"] as const).flatMap((id): Goal[] => [{ do: "clip", tube: id, at: [0.18, 0.55] }, { do: "divide", tube: id, at: 0.37 }]),
      { do: "eat", region: "over", tool: "hook", share: 0.6, say: n("Draw the diseased lung down and free the mass from the chest wall above it", "向下牵引病肺，将肿物自胸顶壁层完全游离") },
    ],
    "open-mass": [
      { do: "cut", slit: "mouth", tool: "hook", say: n("Do not strip the mass off the vessels. Open it from its front with the hook and work from inside", "勿强行剥离血管面。以电钩自肿物前面切开，由内部处理"), then: (t) => { lay(t, "fish"); } },
      { do: "open", slit: "mouth", tool: "thorax-lift", say: n("Part the edges: white dead tissue, and a thin hard spur of bone", "撑开切缘：内为白色坏死组织，并见骨刺样异物") },
      { do: "hold", at: "inside", tool: "grasper", s: 1.8, of: n("a piece of the wall for frozen section: fibrous tissue with inflammatory cells", "取壁组织送冰冻：纤维组织增生伴炎性细胞浸润") },
      { do: "place", prop: "fishOut", tool: "grasper", tol: 6, from: add(M, [0.5, 0.2, 6.6]), first: (t) => { t.field.show("fish", false); const q = t.field.props.get("fishOut")!; q.phase = q.goalPhase = 1; }, say: n("Draw the fish bone out whole", "完整取出鱼刺"), then: (t) => t.field.show("fishOut", false) },
    ],
    "wedge-completion": [
      { do: "sep", margin: "front", tool: "thorax-round", share: 0.5, say: n("Cut across the back of the mass, leaving a thin rim on the cava and the subclavian vessels", "横断肿物后部，在上腔静脉及锁骨下血管表面保留薄层组织"), first: (t) => { const s = t.field.slit("mouth"); s.want = s.spec.max * 0.4; } },
      { do: "take", margin: "front", tool: "grasper", say: n("Lift the mass away with the wedge of lung", "将肿物连同楔形肺组织一并提起取下"), first: (t) => { t.pieceOf("wedge"); for (let i = 0; i < 2; i++) t.field.show(`fire${i}row1`, false); for (const id of ["feed1", "feed2"]) t.field.trim(id, 0.4, 1); }, then: (t) => { t.toss("wedge"); mop(t); } },
      { do: "hold", at: "raw", tool: "bipolar", s: 2.4, of: n("the rim left on the vessels: burn its surface only, in short touches", "血管表面残留组织：短促点触，仅烧灼表层") },
      { do: "place", prop: "bag", tool: "grasper", then: (t) => t.field.show("bag", false) },
      { do: "place", in: "skin", prop: "sack", tool: "grasper", tol: 5, say: n("Bring the bag out through the working cut", "经主操作孔取出标本袋"), then: (t) => t.field.show("sack", false) },
    ],
    haemostasis: [
      { do: "seal", in: "main", tool: "bipolar", say: n("Go over the raw areas and seal what oozes", "检查各创面并处理渗血点"), then: (t) => t.body.lose(45) },
      ...underWater({ at: "line", spots: ["line", "line2"], look: n("The staple line under water: no bubbles", "水下观察钉线：无气泡"), before: (t) => { twoLungs(t); mop(t); for (const id of ["lung", "ring", "fire0row-1", "fire1row-1"]) t.field.show(id, false); lay(t, "aired", "held"); } }),
      { do: "place", prop: "gauze", tool: "grasper", tol: 6, say: n("Lay haemostatic gauze over the raw area", "将止血纱布覆盖于创面") },
      { do: "hold", at: "raw", tool: "thorax-spray", s: 2.2, of: n("fibrin glue over gauze and raw area", "于纱布及创面喷洒纤维蛋白胶"), then: (t) => lay(t, "glue") },
    ],
    closure: [
      { do: "place", prop: "drain", tool: "grasper", tol: 6, say: n("Lead the chest drain up to the apex", "将胸腔引流管引至胸顶") },
      { do: "hold", in: "skin", at: "port0", tool: "needle", s: 1.8, of: n("the drain, out through the camera port: tie it in and connect the water seal", "引流管（经观察孔引出）：缝扎固定并接水封瓶"), first: (t) => { t.field.show("trocar0", false); lay(t, "drain-out"); } },
      ...portsOut({ ports: PORTS }),
    ],
  },
  hazards: { "strip-off-vessels": { hurts: ["between"] }, "needle-biopsy-svc": {} },
  synthetic: [
    "three ports, their places and sizes, and a fall of 4 points of saturation on one lung",
    "scissors without current for the adhesions, then bipolar point by point",
    "two blue cartridges and their course",
    "two small feeding vessels clipped at the top of the chest",
    "how the mass is opened from its front, and the size and look of the fish bone",
    "thickness of the rim left on the vessels, about 3 mm",
    "leak test at 15 to 25 cmH2O, drain, number of stitches",
    "shape of the mass, adhesions, great vessels and lung",
    "that the mass feels hard", "fixing the drain and connecting its water seal",
  ],
});
void mad;
