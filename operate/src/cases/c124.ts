/** 124 · Stones packed in the liver behind an old join of bile duct and bowel: the join opened, a giant stone and some fifty others cleared, the ducts shaped into one wide mouth and joined to the same loop. */
import type { FieldSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { blend, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { fbm3, seeded } from "../core/noise.ts";
import { add, Curve, smooth, type V3 } from "../core/vec.ts";
import { addTool } from "../core/tools.ts";
import { abdomen, backwall, bileJoin, bileJoinGoals, closeUpView, deepBlade, fan, goIn, goOut, liverUp, lump, mass, opened, organ, packAt, patches, scarWeb, UPPER as A, vessel } from "../fields/organs.ts";
import { laid } from "../fields/lap.ts";
import { down, hollow } from "../fields/lumen.ts";
import { n, op } from "./book.ts";

addTool("stone-forceps", "curette", "Stone forceps", "取石钳", { model: "clamp", r: 2.4, sound: "grasp" });

/** The old join, blown up round its stone. */
const C: V3 = [-4, 2, -50], R: V3 = [36, 35, 31];
const LOOP: V3[] = [[82, -104, -60], [68, -58, -46], [50, -20, -42], [36, 12, -46], [22, 34, -54]];
const FORE: V3[] = [[112, 92, -86], [108, 54, -62], [94, 14, -50], [78, -30, -48], [54, -62, -52], [16, -62, -50], [-20, -48, -46], [-48, -40, -50], [-66, -60, -60], [-62, -100, -70]];

function field(): FieldSpec {
  const f = opened({ w: 240, h: 188, size: 196, packs: [[200, 340]], blades: [[60, 46, 32], [120, 46, 36], [182, 42, 40], [-2, 42, 40], [-52, 36, 34], [-128, 36, 34]] }), lv = liverUp({ at: [30, -8, -2] });
  const lobe = rough(blend(10, ellipsoid(C, R), tube([[-6, 24, -56], [-28, 48, -64], [-46, 66, -72]], 13), tube([[-2, 26, -56], [22, 50, -62], [44, 64, -68]], 13)), 1.2, 16, 3), loop = rough(tube(LOOP, (u) => 14 * (1 + 0.05 * Math.sin(u * 26))), 0.8, 15, 4), body = blend(9, lobe, loop);
  const inner = blend(6, ellipsoid(C, [R[0] - 3.8, R[1] - 3.8, R[2] - 3.8]), tube([[-6, 24, -56], [-28, 48, -64], [-46, 66, -72]], 9.5), tube([[-2, 26, -56], [22, 50, -62], [44, 64, -68]], 9.5)), sac = cut(body, inner), stone = rough(ellipsoid(add(C, [0, -1, 1]), [30, 27.5, 26]), 2.2, 9, 5);
  const fore = rough(tube(FORE, (u) => 26 * (1 - smooth(0.1, 0.55, u)) + 13.5 * smooth(0.1, 0.55, u) + 0.8 * Math.sin(u * 40)), 1.2, 22, 6), col = organ.colon([[-120, -58, -62], [-84, -78, -46], [-24, -94, -40], [40, -92, -40], [96, -66, -50], [124, -30, -66]], 17);
  const cbd: V3[] = [[-10, -20, -58], [-13, -34, -60], [-14, -46, -64], [-10, -60, -72]];
  const web1 = blend(4, scarWeb([[-90, 46, -30], [-50, 39, -20], [-10, 41, -18], [34, 50, -20]], [[-94, -40, -38], [-46, -44, -28], [-4, -55, -26], [52, -42, -28]], { seed: 7, holes: 0.42, cords: 5, sag: [0, 0, 11], thick: 2.2 }), cut(rough(ellipsoid([-6, 2, -20], [38, 26, 7]), 3, 11, 5), patches(17, 0.10, 6)));
  const bands = mass("bands", ["the dense adhesions of the upper belly", "上腹部致密粘连"], web1, [-28, -4, -18], [74, 60, 26], { h: 1.9, keep: [grow(lv, -1), grow(body, 0.3), grow(fore, 0.2)], layers: [{ kind: "caul", in: patches(20, 0.10, 3) }, { kind: "scarred" }] });
  const near = mass("near", ["the scar between the old join and the duodenum", "旧吻合口与十二指肠之间的粘连"], rough(blend(5, ellipsoid([-28, -30, -38], [22, 8, 9]), ellipsoid([6, -42, -40], [24, 9, 9])), 2.2, 7, 3), [-10, -36, -40], [44, 22, 18], { keep: [grow(body, 0.2), grow(fore, 0.2), tube(cbd, 7)], h: 1.4 });
  const plate = mass("plate", ["the hilar plate, under the edge of the liver", "肝门板"], rough(blend(6, ellipsoid([-28, 40, -36], [22, 9, 9]), ellipsoid([12, 42, -36], [24, 9, 9])), 2, 6, 6), [-8, 41, -36], [48, 18, 18], { keep: [grow(body, 0.2), grow(lv, -0.4)], h: 1.4, loose: true });
  const front: V3[] = [-24, -10, 6, 20, 34].map((y): V3 => [-4 + 0.06 * y, y, -10]);
  return {
    ...f,
    volumes: [
      f.wall, backwall({ under: [{ along: A.cava, r: 12, kind: "caval" }, { along: A.aorta, r: 10, kind: "trunk" }], bare: ellipsoid([-10, 0, -90], [56, 50, 18]), seed: 3 }),
      { ...organ.liver(lv), lo: [-120, 28, -112], hi: [122, 108, 0], still: true }, col,
      { id: "sac", name: n("the old join of bile duct and bowel, blown up by a stone", "扩张的胆总管空肠旧吻合口"), solid: sac, lo: [-64, -112, -96], hi: [102, 84, -12], h: 1.85, critical: true, layers: [{ kind: "bileStained", in: (x, y, z) => inner(x, y, z) - 1.7 }, { kind: "gut", in: (x, y, z) => loop(x, y, z) - lobe(x, y, z) }, { kind: "scarred", in: patches(24, 0.08, 5) }, { kind: "bileduct" }] },
      { id: "stone", name: n("the giant stone", "巨大结石"), solid: stone, lo: [-40, -34, -80], hi: [32, 34, -16], h: 1.6, layers: [{ kind: "pigment" }] },
      { id: "fore", name: n("the stomach and duodenum", "胃与十二指肠"), solid: fore, lo: [-88, -112, -112], hi: [142, 116, -18], h: 2.6, critical: true, layers: [{ kind: "gastric", to: 3 }, { kind: "mucosa" }] },
      { id: "shut", name: n("the lower end of the bile duct", "胆总管远端"), solid: rough(tube([[-13, -32, -58], [-13, -42, -62], [-9, -66, -76]], (u) => 6.6 + 1.2 * (1 - u)), 0.4, 7, 2), lo: [-26, -76, -88], hi: [4, -20, -46], h: 1, hidden: true, critical: true, layers: [{ kind: "bileduct", to: 2 }, { kind: "bileStained" }] },
      bands.vol, near.vol, plate.vol,
    ],
    tubes: [vessel("cbd", ["the common bile duct", "胆总管"], "bileduct", cbd, 6.6, "bile"), vessel("portal", ["the portal vein, behind", "后方的门静脉"], "caval", [[-6, -70, -84], [-10, -30, -86], [-14, 20, -88], [-20, 70, -86]], 7, "vein", { critical: true }), vessel("artery", ["the hepatic artery", "肝动脉"], "trunk", [[48, -34, -72], [34, -10, -80], [30, 20, -80], [34, 56, -76]], 2.8, "artery", { critical: true })],
    slits: [
      { id: "length", name: n("the front of the old join, lengthwise, up to the second-order ducts", "沿旧吻合口前壁纵行切开至二级胆管起始部"), path: front, out: [0, 0, 1], depth: 8, max: 50, in: ["sac"], spring: 0.3, thread: "vicryl" },
      { id: "distal", name: n("the lower end of the bile duct", "胆总管远端断口"), path: [[-19.5, -31, -52], [-13, -30.5, -48], [-6.5, -31, -52]], out: [0, 0.45, 0.9], depth: 3, max: 4.5, in: ["shut"], open: true, thread: "prolene" },
    ],
    regions: { ...bands.region, ...near.region, ...plate.region }, margins: [lump("giant", "stone", C, ["the giant stone, 6.0 × 5.5 × 6.0 cm", "巨大结石（6.0×5.5×6.0 cm）"])],
    props: [
      ...f.gear, laid("bileRun", ["golden bile", "金黄色胆汁"], "seep", 13, [[-6, 10, -16], [-24, -8, -22], [-44, -22, -34], [-62, -28, -52], [-82, -34, -66]], { mat: "goldBile", out: [-0.4, 0.1, 1] }),
      
    ],
    spots: { sac: [-6, 6, -16], bed: [-84, 48, -20], beads: [-70, 62, -18], left: [70, 74, -20], bile: [-44, -20, -30], hollow: [-4, 2, -70], bleed: [-30, -20, -60] },
  };
}

/* ---------------- the opened hilum, stones in every duct ---------------- */
const BASE: V3[] = [[0, -58, -17], [0, -30, -17], [0, -8, -17]], RIGHT: V3[] = [[0, -10, -17], [-18, 10, -21], [-34, 30, -32], [-46, 50, -46]], LEFT: V3[] = [[0, -10, -17], [20, 10, -21], [38, 26, -32], [56, 40, -46]], R3: V3[] = [[-22, 15, -24], [-44, 16, -34], [-60, 20, -46]], L3: V3[] = [[24, 14, -24], [46, 10, -34], [62, 10, -46]];
const WAYS: [V3[], (u: number) => number][] = [[BASE, () => 15], [RIGHT, (u) => 11.5 - 4 * u], [LEFT, (u) => 11.5 - 4 * u], [R3, (u) => 7 - 2 * u], [L3, (u) => 7 - 2 * u]];
function ducts(): FieldSpec {
  const inner = blend(4, ...WAYS.map(([q, r]) => tube(q, r))), outer = blend(5, ...WAYS.map(([q, r]) => tube(q, (u) => r(u) + 2.6))), flat = blend(4, ...WAYS.map(([q, r]) => tube(q.map(([x, y]): V3 => [x, y, 0]), (u) => r(u) - 0.6)));
  const open: Sdf = (x, y, z) => Math.max(flat(x, y, 0), -21 - z, y - 27 - 0.05 * Math.abs(x), Math.abs(x) - 38), wall = cut(rough(outer, 0.6, 9, 2), union(inner, open));
  const liver0: Sdf = (x, y, z) => { const e = 17 + 0.0040 * x * x + 2 * Math.sin(x * 0.07), d = Math.max((e - y + 0.55 * (-10 - z)) * 0.8, z + 6 + 0.0014 * x * x + 0.04 * Math.max(0, 26 - y)); return d + 0.9 * fbm3(x / 16, y / 16, z / 16, 2); };
  const rnd = seeded(41), pebbles: Sdf[] = [];
  for (const [q, r] of WAYS.slice(1)) { const c = new Curve(q, 10); for (let u = 0.12, k = 0; u < 0.86; u += 2.5 / c.length, k++) { const p = c.at(u), w = r(u) - 2.6, a = k * 2.3 + rnd(), s = 2.6 + 2.4 * rnd(); pebbles.push(rough(ellipsoid([p[0] + Math.cos(a) * w * 0.7, p[1] + Math.sin(a) * w * 0.5, p[2] + 1.5 + Math.sin(a * 1.7) * w * 0.4], [s, s * (0.75 + 0.3 * rnd()), s * 0.85]), 0.5, 2.6, k)); } }
  const stones = union(...pebbles), part = (id: string, name: [string, string], k: 1 | -1) => ({ [id]: { in: "stones", region: ((x, y, z) => Math.max(stones(x, y, z) - 0.8, -k * x)) as Sdf, lo: (k > 0 ? [0, -12, -46] : [-60, -12, -46]) as V3, hi: (k > 0 ? [62, 46, -8] : [0, 50, -8]) as V3, name: n(...name) } });
  return {
    ...closeUpView(96, 112, [0, 2, -16], 0.22),
    volumes: [
      backwall({ z: -62, rise: 30, w: 220, h: 190, kidneys: false, bare: ellipsoid([0, -30, -56], [60, 40, 16]), seed: 9 }),
      { id: "liver", name: n("the liver", "肝脏"), solid: cut(liver0, grow(outer, 0.2)), lo: [-104, -6, -76], hi: [104, 92, 2], h: 1.9, critical: true, still: true, layers: [{ kind: "hepatic" }] },
      { id: "ducts", name: n("the opened hilar ducts", "切开的肝门部胆管"), solid: wall, lo: [-72, -80, -60], hi: [74, 60, 2], h: 1.25, critical: true, layers: [{ kind: "bileStained", in: (x, y, z) => Math.min(inner(x, y, z), open(x, y, z)) - 1.6 }, { kind: "bileduct" }] },
      { id: "stones", name: n("the stones", "结石"), solid: stones, lo: [-62, -14, -48], hi: [64, 50, -6], h: 0.95, layers: [{ kind: "pigment" }] },
    ],
    tubes: [vessel("portal", ["the portal vein, behind the ducts", "胆管后方的门静脉"], "caval", [[14, -80, -48], [12, -30, -46], [6, 0, -46], [-20, 20, -56]], 8, "vein", { critical: true }), vessel("artery", ["the hepatic artery", "肝动脉"], "trunk", [[40, -80, -40], [30, -44, -34], [28, -16, -36], [44, 2, -44]], 2.8, "artery", { critical: true })],
    regions: { ...part("rightStones", ["the stones in the ducts of the right liver", "右肝内胆管结石"], -1), ...part("leftStones", ["the stones in the ducts of the left liver", "左肝内胆管结石"], 1) },
    props: [
      laid("catR", ["a soft catheter in the right ducts", "右侧胆管内导尿管"], "line", 2, [[-10, -60, 34], [-6, -30, 4], [-12, 4, -16], [-30, 26, -28], [-44, 48, -44]], { mat: "latex" }), laid("catL", ["a soft catheter in the left ducts", "左侧胆管内导尿管"], "line", 2, [[14, -60, 34], [8, -30, 4], [14, 4, -16], [34, 23, -28], [54, 39, -44]], { mat: "latex" }),
      packAt("packL", [-66, -46, -20], 78, 60, { seed: 3, bow: 10, up: [0.2, 1, 0] }), packAt("packR", [70, -46, -20], 78, 60, { seed: 7, bow: 10, up: [-0.2, 1, 0] }), deepBlade("blade", [6, 46, 4], [0.05, 1, 0], 50, 60),
    ],
    spots: { right: [-24, 18, -16], left: [26, 18, -16], bleed: [0, -40, -26] }, lo: [-84, -70, -70], hi: [86, 66, 6],
  };
}

/* ---------------- down the choledochoscope ---------------- */
const scopeView = (seed: number, ways: { path: V3[]; r: number }[], spots: Record<string, V3>) => (): FieldSpec => {
  const w = hollow([{ path: [[0, 0, 12], [0, 0, -16], [0.5, 0, -26]], r: 5.6 }, ...ways], { folds: 0.35, gap: 3.4, wall: 2.2, join: 2.6, seed });
  return {
    ...down(11, 20, 80), volumes: [{ id: "wall", name: n("the wall of the bile duct", "胆管壁"), solid: w.solid, lo: [-22, -18, -52], hi: [22, 18, 6], h: 0.42, critical: true, still: true, layers: [{ kind: "bileStained", to: 1.1 }, { kind: "scarred" }] }],
    props: [{ id: "scope", name: n("the choledochoscope", "胆道镜"), model: "catheter", at: [0, 0, 0], size: 0.12, args: { along: [[0, -6, 0], [0, -6, 1], [0, -6, 2]] as V3[] } }], spots, breathes: [0.08, 0.25, 0.5], lo: [-22, -18, -52], hi: [22, 18, 6], basin: () => true,
  };
};
const leftDucts = scopeView(2, [{ path: [[0.5, 0, -24], [6, 4, -34], [11, 8, -46]], r: 3.1 }, { path: [[0.5, 0, -24], [6, -3.5, -34], [12, -7, -46]], r: 3 }, { path: [[0.5, 0, -24], [-4, 1.5, -33], [-9, 4, -44]], r: 2.7 }], { hepatic: [0, 4.6, -14], two: [7.4, 5, -36], three: [7.4, -4.4, -36], four: [-5, 2, -34] });
const rightDucts = scopeView(6, [{ path: [[0.5, 0, -24], [-5, -4, -34], [-11, -8, -46]], r: 3.4 }, { path: [[0.5, 0, -24], [2, 5, -34], [3, 9, -46]], r: 3 }], { six: [-6, -4.8, -36], front: [2, 5.6, -36] });

/* ---------------- the tube in the bowel ---------------- */
const J: V3[] = [[-92, 30, -34], [-56, 14, -20], [-20, 4, -13], [14, 0, -12], [48, -8, -18], [90, -30, -34]];
function limb(): FieldSpec {
  const gut = rough(tube(J, (u) => 13.4 * (1 + 0.04 * Math.sin(u * 40))), 0.7, 14, 3);
  return {
    ...closeUpView(92, 106, [0, -2, -12], 0.22),
    volumes: [
      backwall({ z: -60, rise: 32, w: 230, h: 190, kidneys: false, seed: 12 }), { id: "limb", name: n("the loop of jejunum", "空肠袢"), solid: gut, lo: [-104, -50, -52], hi: [104, 50, 6], h: 1.35, layers: [{ kind: "gut", to: 2.6 }, { kind: "mucosa" }] },
      { id: "meso", name: n("its mesentery", "空肠系膜"), solid: cut(fan(J.slice(1, -1).map((q) => add(q, [0, -9, -3])), [[-52, -52, -44], [-14, -60, -46], [24, -62, -46], [58, -60, -44]], 3, 7, { lumps: 0.9, seed: 5, sag: [0, 0, 6] }), grow(gut, -1.5)), lo: [-68, -72, -54], hi: [72, 12, 0], h: 1.8, layers: [{ kind: "caul" }] },
    ],
    slits: [{ id: "nick", name: n("a small opening in the bowel, away from its mesentery", "空肠对系膜缘小切口"), path: [[-5, 7, 6], [0, 6.6, 6], [5, 6.2, 6]], out: [0, 0.4, 1], depth: 4, max: 5.5, in: ["limb"], spring: 0.9 }, { id: "round", name: n("the bowel round the tube", "导管周围肠壁"), path: [[-12, 9.6, 6], [-6, 9, 6], [0, 8.4, 6], [6, 7.8, 6], [12, 7, 6]], out: [0, 0.4, 1], depth: 1.4, max: 1.4, in: ["limb"], thread: "silk" }],
    props: [{ id: "tee", name: n("the 16 Fr T-tube", "16 Fr T管"), model: "t-tube", at: [0, 6.6, -1.4], dir: [0, 0.4, 1], up: [0, 1, -0.4], size: 2.7, args: { arm: 20, along: [[0, 0, -4], [0, 3, 10], [-10, 16, 22], [-40, 38, 26], [-90, 62, 24]] as V3[] } }, packAt("packL", [-70, -40, -16], 90, 56, { seed: 4, bow: 12 }), packAt("packR", [76, 40, -26], 96, 60, { seed: 8, bow: 12 }), deepBlade("blade", [30, 52, 2], [0.1, 1, 0], 46, 60)],
    spots: { nick: [0, 6.6, 2] }, lo: [-92, -62, -70], hi: [94, 62, 10],
  };
}
const skin = (): FieldSpec => {
  const s = abdomen({ path: [[-124, 40], [-92, 56], [-58, 72], [-26, 88], [2, 100], [30, 104]], name: ["the old scar below the right ribs", "右肋缘下原手术瘢痕"], target: [-30, 58], max: 64, scars: [[[-124, 40], [-92, 56], [-58, 72], [-26, 88], [2, 100], [30, 104]]] }), at = (x: number, y: number): V3 => [x, y, s.top(x, y)];
  s.slits!.push({ id: "stab", name: n("a stab in the right upper abdominal wall", "右上腹壁戳口"), path: [at(-102, 14), at(-96, 14), at(-90, 14)], out: [0, 0, 1], depth: 14, max: 8, in: ["skin"], spring: 0.5, thread: "silk" });
  s.props = [{ id: "teeOut", name: n("the T-tube, out through the wall", "T管自腹壁引出"), model: "line", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 2.7, args: { mat: "latex", along: [add(at(-96, 14), [0, 0, -10]), add(at(-96, 14), [0, 0, 4]), add(at(-100, 4), [0, 0, 12]), add(at(-112, -18), [0, 0, 5]), add(at(-126, -52), [0, 0, 4])] } }];
  return s;
};
const drawBack = (t: Theatre): void => { t.field.vols.get("fore")!.poseGoal = [-4, -17, -4]; };

op({
  num: 124, field,
  also: { skin, ducts, leftDucts, rightDucts, limb, join: () => bileJoin({ shaped: true, props: [
    laid("drainA", ["the drain below the liver", "肝下引流管"], "line", 2.6, [[-112, 2, 2], [-84, 14, -16], [-54, 24, -36], [-26, 20, -46], [0, 24, -48]], { mat: "white", stripe: "blue", holes: 12 }),
    laid("drainB", ["the drain beside the join", "吻合口旁引流管"], "line", 2.6, [[-112, -44, 4], [-80, -40, -8], [-50, -10, -4], [-32, 2, -8], [-20, 8, -14]], { mat: "white", stripe: "blue", holes: 12 }),
  ], r: 7.2, wide: 13.5, thread: "vicryl", ducts: [[[-30, 54, -44], [-20, 40, -30], [-10, 24, -16], [-6.8, 10, -9]], [[32, 52, -44], [21, 40, -30], [10, 24, -16], [6.8, 10, -9]]] }) },
  steps: {
    adhesiolysis: [
      ...goIn(n("Go in through the old scar below the right ribs", "沿右肋缘下原瘢痕切口入腹")), { do: "eat", in: "main", region: "bands", tool: "bovie", share: 0.6, say: n("Divide the dense adhesions sharply with diathermy, keeping to the liver side", "电刀锐性分离致密粘连，贴近肝面进行"), then: (t) => t.body.lose(120) },
      { do: "look", spots: ["bed", "sac"], say: n("No gallbladder. The old join of bile duct and bowel is hugely wide, with a stone inside it", "胆囊缺如。胆总管空肠旧吻合口显著扩张，内有巨大结石") },
      { do: "hold", at: "beads", tool: "hand", s: 2, of: n("the liver: feel stones slide under the surface like beads", "肝脏：触及肝内结石，如串珠样滑动") },
    ],
    duodenum: [{ do: "eat", region: "near", tool: "scissors", share: 0.6, then: drawBack }, { do: "seal" }],
    "hilar-plate": [{ do: "clear", region: "plate", share: 0.6, say: n("Push the hilar plate down off the liver to show the front of the ducts. The portal vein lies behind", "降低肝门板，显露肝门部胆管前壁，注意后方门静脉"), then: (t) => { t.field.vols.get("liver")!.poseGoal = [0, 9, 4]; t.body.lose(60); } }],
    "open-anastomosis": [
      { do: "cut", slit: "length", tool: "bovie" }, { do: "open", slit: "length", then: (t) => { t.field.show("bileRun"); const q = t.field.props.get("bileRun")!; q.phase = 0; q.goalPhase = 1; } },
      { do: "take", margin: "giant", tool: "forceps", say: n("Ease the giant stone out whole", "将巨大结石完整取出") }, { do: "dry", say: n("Suck away the golden bile", "吸净金黄色胆汁"), then: (t) => t.field.show("bileRun", false) }, { do: "press", label: n("Bile sent for culture", "胆汁送细菌培养"), cue: "click" },
    ],
    "divide-cbd": [
      { do: "clip", tube: "cbd", at: [0.26, 0.62], kind: "clamp", tool: "vessel-clamp", say: n("Clamp the bile duct below the old join, in two places", "于旧吻合口下方两处钳夹胆总管") }, { do: "divide", tube: "cbd", at: 0.44 },
      { do: "stitch", slit: "distal", n: 5, first: (t) => { const f = t.field; f.show("cbd", false); f.show("shut"); }, say: n("Close the lower end with a running stitch", "连续缝合关闭胆总管远端") },
    ],
    stones: [
      { do: "eat", in: "ducts", region: "rightStones", tool: "stone-forceps", share: 0.7, say: n("Pick the stones out of the right ducts, only those you can see", "取石钳取出右侧胆管内可见结石") }, { do: "thread", prop: "catR", tool: "catheter", route: "catR", from: 0.2, to: 1, tol: 0.1 }, { do: "wash", at: "right", ml: 500, of: n("the right ducts through the catheter, until it runs clear", "经导管冲洗右侧胆管，直至清亮"), then: (t) => t.field.show("catR", false) },
      { do: "eat", region: "leftStones", tool: "stone-forceps", share: 0.7, say: n("Now the stones of the left ducts", "再取左侧胆管结石") }, { do: "thread", prop: "catL", tool: "catheter", route: "catL", from: 0.2, to: 1, tol: 0.1 }, { do: "wash", at: "left", ml: 500, of: n("the left ducts: about 50 stones are out in all", "左侧胆管：共取出结石约50枚"), then: (t) => { t.field.show("catL", false); t.body.lose(120); } },
    ],
    choledochoscopy: [
      { do: "thread", in: "leftDucts", prop: "scope", route: "hepatic", to: 1, tool: "scope", say: n("Pass the choledochoscope into the left hepatic duct", "将胆道镜送入左肝管") }, { do: "look", spots: ["hepatic", "four", "three", "two"], say: n("Left hepatic duct without a tight place; then the ducts of segments IV, III and II: no stones left", "左肝管无明显狭窄；依次观察IV、III、II段胆管：无残余结石") },
      { do: "thread", in: "rightDucts", prop: "scope", route: "six", to: 1, tool: "scope", say: n("Then into the right side", "再进入右侧胆管") }, { do: "look", spots: ["six"], s: 0.9, say: n("The duct of segment VI: no stones left", "VI段胆管：无残余结石") }, { do: "press", label: n("The ducts of segments I, V, VII and VIII looked at too (not in the report, not shown)", "I、V、VII、VIII段胆管也已逐一查看（原报告未记录，画面未显示）"), cue: "tick" },
    ],
    "pelvis-anastomosis": [
      { do: "seal", in: "join" }, { do: "sep", margin: "trim", tool: "scissors", share: 0.7, say: n("Trim the scarred rim of the ducts back to healthy wall", "修剪胆管断缘瘢痕至正常管壁") }, { do: "take", margin: "trim" }, { do: "press", label: n("Trimmed rim of duct sent to pathology", "胆管断缘组织送病理"), cue: "click" }, { do: "stitch", slit: "septum", n: 3, say: n("Sew the right anterior and left medial ducts side by side into one wide mouth", "将右前支与左内支胆管相邻壁缝合，整形为一个宽大开口（肝胆管盆）") },
      ...bileJoinGoals("join", { back: 7, front: 8 }).slice(0, 3).map((g, i): Goal => (i === 1 ? { ...g, say: n("Sew the back row with fine absorbable stitches, mucosa to mucosa. The report used silk, which can seed new stones", "以细的可吸收线间断缝合后壁，黏膜对黏膜。原报告用丝线，丝线头可成为结石核心") } : i === 2 ? { ...g, say: n("Then the front row, evenly spaced, with the same absorbable suture", "再以同样的可吸收线间断缝合前壁，针距边距均匀") } : g)), { do: "stitch", slit: "again", n: 5, say: n("Reinforce the join with a few outer stitches", "吻合口外层加强缝合数针") }, { do: "look", spots: ["join"], s: 0.9, say: n("Look: pink, no tension, no bile leaking", "检查：血运良好，无张力，无胆漏"), then: (t) => t.body.lose(150) },
    ],
    jejunostomy: [
      { do: "cut", in: "limb", slit: "nick", tool: "bovie", say: n("Open the bowel a little, 10 cm beyond the join", "距吻合口约10 cm处于空肠作小切口") }, { do: "place", prop: "tee", tool: "holder", tol: 4 }, { do: "stitch", slit: "round", n: 4, say: n("Sew the bowel snugly round the tube", "缝合固定导管周围肠壁") },
      { do: "cut", in: "skin", slit: "stab", first: (t) => { t.field.slit("wound").want = 22; } }, { do: "place", prop: "teeOut", tol: 4 }, { do: "stitch", slit: "stab", n: 2, say: n("Fix the tube to the skin", "将T管固定于皮肤") },
    ],
    closure: [{ do: "seal", in: "join" }, { do: "place", prop: "drainA", tol: 4 }, { do: "place", prop: "drainB", tol: 4, then: (t) => t.body.lose(100) }, ...goOut(11)],
  },
  hazards: { "deep-diathermy": { hurts: ["portal", "artery"] } },
  synthetic: [
    "fine absorbable suture for the join: the report used interrupted silk",
    "the bile culture and the pathology of the trimmed rim: not recorded",
    "the look into the ducts of segments I, V, VII and VIII: not recorded, said in words only",
    "the incision: through an old scar below the right ribs",
    "the course of the adhesions, and the shape of the wide old join",
    "the clamps on the bile duct and five stitches in its lower end",
    "the ducts drawn in section with their stones; about 50 in all is recorded, fewer are drawn",
    "rinsing volumes",
    "how many stitches: three between the ducts, seven behind, eight in front, five to reinforce",
    "where the tube leaves the belly, and the stitches that hold it",
    "two drains and their places",
    "how the 600 mL of blood loss is shared out over the steps",
  ],
});
