/** 083 · Left tibia, a 13 cm gap: frame, plate and cement spacer out, both ends squared, a printed titanium tibia built up in three parts. */
import type { Goal } from "../core/goals.ts";
import type { FieldSpec, PropSpec } from "../core/field.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, tube, type Sdf } from "../core/sdf.ts";
import { mad, norm, type V3 } from "../core/vec.ts";
import { slab } from "../fields/joints.ts";
import { apart, at, bled, boneIn, boxed, calcaneus, camera, canalF, canalT, fibulaLow, footSkin, held, hole, lay, midfoot, parted, pin, screen, sewn, sheetAt, shut, skinOf, sleeveAt, strapped, talus, tibiaLow, vanish, way, type Frame, type Limb } from "../fields/limb.ts";
import { n, op } from "./book.ts";

void apart; void vanish;
/** The leg on its back, foot to the right, its outer side up the picture. */
const F: Frame = { o: [112, 0, -34], e: [[0, 1, 0], [-1, 0, 0], [0, 0, 1]] };
/** Where each end of the bone stops now, and where it will be cut (mm above the ankle). */
const LOW = 50, HIGH = 178, CUT0 = 45, CUT1 = 183, W = 27;
const ragLow: Sdf = (x, y, z) => y - LOW - 2.4 * Math.sin(x * 0.42 + 1) - 1.8 * Math.sin(z * 0.5) - 1.2 * Math.sin((x - z) * 0.9), ragHigh: Sdf = (x, y, z) => HIGH - y - 2.2 * Math.sin(x * 0.45) - 2 * Math.sin(z * 0.4 + 2) - 1.1 * Math.sin((x + z) * 0.85);
const low0 = rough(both(tibiaLow, ragLow), 0.5, 2.6, 4), high0 = rough(both(tibiaLow, ragHigh), 0.5, 2.6, 6), canalUp = tube([[-4, 260, 1], [-4, 175, 0.6]], 6);
const spacer = rough(both(blend(5, tube([[-4, 48, -0.5], [-4, 90, 0.5], [-4.5, 140, 1.5], [-4, 180, 1]], 14.2), ellipsoid([-6, 110, 4], [13, 40, 13])), (x, y, z) => Math.max(-ragLow(x, y, z), -ragHigh(x, y, z)) + 1), 0.7, 7, 8);
const bag0 = blend(6, tube([[-3.6, 40, -1], [-4, 60, 0], [-4, 90, 0.5], [-4.5, 140, 1.5], [-4, 172, 1], [-4, 188, 1]], 15.4), ellipsoid([-6, 110, 4], [14.2, 42, 14.2]));
const membrane = rough(both(cut(grow(bag0, 3), grow(bag0, 0)), (_x, y) => Math.max(52 + 2 * Math.sin(_x * 0.5) - y, y - 176 - 2.5 * Math.sin(_x * 0.4 + 1))), 0.6, 6, 5);
const flapEdge = (x: number, y: number): number => (Math.pow(Math.abs((x - 6) / 100) ** 3.2 + Math.abs((y - 15) / 38) ** 3.2, 1 / 3.2) - 1) * 38 + 1.2 * Math.sin(x * 0.11) + 0.8 * Math.sin(x * 0.29 + y * 0.2);
const skin = blend(9, footSkin(0), tube([[8, 178, 6], [8, 110, 9], [7, 46, 9]], 26));
const outer = lay(F, skin);
const limb: Limb = {
  solid: outer, lo: [-172, -58, -98], hi: [152, 58, 14], h: 2.2, fat: 5, bare: true, deep: [{ kind: "periosteum", t: 1.6, near: 30 }], c: [-4, -3], long: 206, wide: 62, cutLong: 0.9, max: 30, depth: 11, line: (x) => -23 + 0.0010 * (x - 6) ** 2 * 0.9,
  floor: (x, y) => -42.5 + 1.4 * Math.sin(x * 0.05) - 0.06 * Math.abs(y), room: lay(F, blend(5, grow(bag0, 3.4), grow(tibiaLow, 2))),
  front: [{ kind: "scar", in: both((x, y, z) => -outer(x, y, z) - 2.6, (x, y) => Math.abs(flapEdge(x, y)) - 2 - 0.7 * Math.sin(x * 0.3)) }, { kind: "limb-flap", in: both((x, y, z) => -outer(x, y, z) - 2.2, flapEdge) }],
  name: ["the skin and the healed flap", "皮肤与已成活皮瓣"], slit: ["the incision, along the inner edge of the flap", "沿皮瓣内侧缘的切口"],
};
const S = skinOf(limb), pt = (q: V3): V3 => at(F, q), B = (lo: V3, hi: V3): { lo: V3; hi: V3 } => boxed(F, lo, hi);

/* the frame: four pins into the inner front of the bone, clamps and a bar */
const PINS = [[-9, 222, 9], [-9, 203, 9], [-14, 30, 8], [-15, 12, 8]] as V3[], out = norm([-0.52, 0, 0.85]), fo = way(F, out), fx = norm([1, 0, 0]);
const frameAt = pt([-11, 122, 9]), side: V3 = [fo[1] * fx[2] - fo[2] * fx[1], fo[2] * fx[0] - fo[0] * fx[2], fo[0] * fx[1] - fo[1] * fx[0]];
const rel = (q: V3): V3 => { const d = [q[0] - frameAt[0], q[1] - frameAt[1], q[2] - frameAt[2]]; return [d[0] * -side[0] + d[1] * -side[1] + d[2] * -side[2], d[0] * fx[0] + d[1] * fx[1] + d[2] * fx[2], d[0] * fo[0] + d[1] * fo[1] + d[2] * fo[2]].map((v, i) => (i === 0 ? -v : v)) as V3; };
const feet = PINS.map((q) => rel(pt(q)));
const frame = (part: string): PropSpec => ({ id: part === "pins" ? "pins" : "frame", name: part === "pins" ? n("the pins", "固定针") : n("the external frame", "单侧外固定支架"), model: "limb-frame", at: frameAt, dir: fo, up: fx, size: 5, shown: true, args: { part, pins: feet, stand: 66 } });
const clampAt = PINS.map((q) => mad(pt(q), fo, 66));

const metal = (f: Frame): PropSpec[] => {
  const bone = blend(4, tibiaLow, spacer), plate = strapped(f, bone, { id: "plate", name: ["the lateral locking plate", "外侧锁定钢板"], line: [[10, 232, 2], [11, 170, 3], [12, 110, 4], [12, 60, 4], [15, 16, 5]], out: [[0.86, 0, 0.5], [0.86, 0, 0.5], [0.86, 0, 0.5], [0.86, 0, 0.5], [0.8, 0, 0.6]], size: 11, args: { holes: 14, t: 3.6, flare: 1.4 } });
  const up = way(f, [0, 1, 0]), fr = way(f, [0, 0, 1]);
  const part = (id: string, name: [string, string], y: number, args: PropSpec["args"], k = W): PropSpec => ({ id, name: n(...name), model: "limb-printed", at: at(f, [-3.6, y, 0.3]), dir: up, up: fr, size: k, args });
  return [plate,
    part("cap", ["the distal cap of the prosthesis", "假体远端帽"], CUT0, { part: "cap" }, 34), part("stem", ["the proximal stemmed part", "带髓内柄的近端部件"], CUT1, { part: "stem", length: 74 }), part("mid", ["the middle section", "假体中段"], CUT0 + 6.6, { part: "mid", length: CUT1 - CUT0 - 14.2 }, 28),
    ...[[-17, -5], [-7, 12], [8, 10]].map(([x, z], i) => { const c = norm([x + 3, 0, z]), a: V3 = [-3.6 + c[0] * 18, CUT0 - 6 - (i % 2) * 3, 0.3 + c[2] * 17.6]; return pin(f, { id: `pile${i}`, name: [`pile screw ${i + 1} of the cap`, `远端帽第${i + 1}枚桩钉`], model: "screw", size: 1.9, from: a, to: [-3.6 - c[0] * 6, CUT0 - 24, -c[2] * 6], args: { mat: "steel" } }); }),
    ...[0, 1, 2, 3].map((i) => { const y = i < 2 ? CUT0 + 13 : CUT1 - 14, g = i % 2 ? 0.42 : -0.42, c: V3 = [Math.sin(g), 0, Math.cos(g)]; return pin(f, { id: `mod${i}`, name: [`modular screw ${i + 1} of 4`, `组配螺钉（第${i + 1}枚，共4枚）`], model: "screw", size: 2.1, from: [-3.6 + c[0] * 14.6, y, 0.3 + c[2] * 14.6], to: [-3.6 + c[0] * 3, y, 0.3 + c[2] * 3], args: { mat: "steel" } }); }),
  ];
};
const M = metal(F), get = (id: string): PropSpec => M.find((q) => q.id === id)!, along = (q: PropSpec): { at: V3; to: V3 } => ({ at: q.at, to: mad(q.at, q.dir!, -(q.args!.length as number)) });
const PS = [0.107, 0.179, 0.25, 0.82, 0.893].map((u) => hole(get("plate"), u));

function field(): FieldSpec {
  const inn = (s: Sdf): Sdf => lay(F, s), handle = (id: string, c: V3): FieldSpec["volumes"][number] => ({ id, solid: (x, y, z) => Math.hypot(x - c[0], y - c[1], z - c[2]) - 3, lo: [c[0] - 5, c[1] - 5, c[2] - 5], hi: [c[0] + 5, c[1] + 5, c[2] + 5], h: 1.6, moves: 0, hidden: true, layers: [{ kind: "steel" }] });
  const grip = mad(frameAt, fo, 66), pg = hole(get("plate"), 0.5).at;
  return {
    ...camera(236, { target: [-2, -4, -22], tilt: 0.22 }),
    volumes: [
      S.shut, S.held,
      { id: "low", name: n("the lower end of the tibia", "胫骨远端"), solid: inn(low0), ...B([-32, -24, -24], [24, 60, 22]), h: 1.25, moves: 0, layers: boneIn(inn(tibiaLow), 2.2, { marrow: inn(both(canalT, (_x, y) => 30 - y)) }) },
      { id: "high", name: n("the upper end of the tibia", "胫骨近端"), solid: inn(high0), ...B([-26, 168, -18], [16, 262, 22]), h: 1.25, moves: 0, layers: boneIn(inn(tibiaLow), 5, { marrow: inn(canalUp) }) },
      { id: "spacer", name: n("the cement spacer", "骨水泥占位器"), solid: inn(spacer), ...B([-24, 44, -20], [16, 186, 22]), h: 1.4, moves: 0, layers: [{ kind: "cement" }] },
      { id: "membrane", name: n("the induced membrane", "诱导膜"), solid: inn(membrane), ...B([-28, 34, -24], [20, 192, 26]), h: 1.15, moves: 0.4, hidden: true, fibre: [1, 0, 0], layers: [{ kind: "limb-membrane", to: 1.5 }, { kind: "granulation" }] },
      handle("frameH", grip), handle("plateH", pg),
    ],
    tubes: [
      { id: "graft", name: n("the vein graft that feeds the foot", "供应足部血运的静脉移植段"), kind: "vein", pts: [pt([17, 236, -10]), pt([19, 190, -7]), pt([19, 140, -6]), pt([19, 90, -6]), pt([18, 40, -2]), pt([10, 4, 14])], r: 2.1, flow: "artery", critical: true, moves: 0.2 },
      { id: "pedicle", name: n("the pedicle of the flap", "皮瓣血管蒂"), kind: "artery", pts: [pt([19, 166, -6]), pt([21, 154, 0]), pt([24, 140, 8]), pt([26, 124, 13])], r: 1.6, flow: "artery", critical: true, moves: 0.4 },
      { id: "nerve", name: n("the superficial peroneal nerve", "腓浅神经"), kind: "nerve", pts: [pt([24, 236, -4]), pt([25, 160, -3]), pt([24, 90, 0]), pt([20, 30, 6])], r: 1.5, critical: true, moves: 0.3 },
    ],
    slits: [S.slit, { id: "sac", name: n("the membrane over the spacer", "占位器表面诱导膜"), path: [176, 140, 110, 80, 52].map((y) => pt([-4.4, y, 20])), out: [0, 0, 1], depth: 7, max: 34, in: ["membrane"], spring: 0.15, thread: "vicryl" }],
    margins: [
      { id: "frameM", in: "frameH", region: () => -1, lo: [grip[0] - 5, grip[1] - 5, grip[2] - 5], hi: [grip[0] + 5, grip[1] + 5, grip[2] + 5], along: [grip], name: n("the frame", "外固定支架") },
      { id: "plateM", in: "plateH", region: () => -1, lo: [pg[0] - 5, pg[1] - 5, pg[2] - 5], hi: [pg[0] + 5, pg[1] + 5, pg[2] + 5], along: [pg], name: n("the plate", "钢板") },
      { id: "spacerM", in: "spacer", region: () => -1, ...B([-24, 44, -20], [16, 186, 22]), along: [pt([-4, 114, 6])], name: n("the cement spacer", "骨水泥占位器") },
      slab("cut1", "high", pt([-4, CUT1, 0]), way(F, [0, -1, 0]), B([-26, 170, -18], [16, 192, 22]).lo, B([-26, 170, -18], [16, 192, 22]).hi, ["the upper end, through the marked plane", "胫骨近端截骨面"]),
      slab("cut0", "low", pt([-4, CUT0, 0]), way(F, [0, 1, 0]), B([-28, 36, -20], [20, 58, 22]).lo, B([-28, 36, -20], [20, 58, 22]).hi, ["the lower end, through the marked plane", "胫骨远端截骨面"]),
    ],
    props: [
      sheetAt(-108, 280), sleeveAt("sleeve", [-122, 0, -58], [-1, 0, 0], 53, { length: 120, r1: 66 }), sleeveAt("sock", [136, 0, -26], [0.72, 0, 0.7], 42, { length: 120, r1: 40, sock: true, flat: 1 }, [-0.7, 0, 0.7]),
      ...M, ...PS.map((h, i): PropSpec => ({ id: `old${i}`, name: n(`plate screw ${i + 1} of 5`, `钢板螺钉（第${i + 1}枚，共5枚）`), model: "screw", at: h.at, dir: h.out, size: 2, args: { length: 28, mat: "steel" } })), frame("pins"), frame("frame"),
      { id: "l1", model: "lever", at: pt([22, 196, 3]), dir: norm([0, -0.28, 1]), up: norm([0, 1, 0.1]), size: 26, args: { rise: 40 } }, { id: "l2", model: "lever", at: pt([22, 60, 3]), dir: norm([0, -0.28, 1]), up: norm([0.1, 1, 0.1]), size: 26, args: { rise: 40 } },
      { id: "l3", model: "lever", at: pt([-29, 116, 6]), dir: norm([0, 0.28, 1]), up: norm([0, -1, 0.1]), size: 26, args: { rise: 40 } },
    ],
    spots: { c0: clampAt[0], c1: clampAt[1], c2: clampAt[2], c3: clampAt[3], canal0: pt([-4, CUT1 - 1, 0.6]), canal1: pt([-4, CUT1 + 76, 1]), bed: pt([-4, 110, -12]), foot: [128, 0, -20], bleed: pt([-4, 120, 12]), join0: pt([-3.6, CUT0 + 4, 14]), join1: pt([-3.6, CUT1 - 4, 14]), whole: pt([-3.6, 114, 13]) },
    lo: [-172, -60, -100], hi: [152, 58, 60], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}
const X: Frame = { o: [0, -104, 0], e: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] };
function fluoro(): FieldSpec {
  const b = (lo: V3, hi: V3): { lo: V3; hi: V3 } => boxed(X, lo, hi), low = both(tibiaLow, (_x, y) => y - CUT0), high = both(tibiaLow, (_x, y) => CUT1 - y), fib = blend(5, fibulaLow, ellipsoid([19.5, 118, -7], [8.5, 17, 8]));
  return screen({
    size: 330, at: [0, 4, 0], flesh: lay(X, skin), box: { lo: [-66, -150, -84], hi: [66, 118, 60] }, soft: 0.017, bone: 0.12,
    bones: [
      { id: "low", solid: lay(X, low), core: lay(X, both(grow(tibiaLow, -2), (_x, y) => y - CUT0 + 1)), ...b([-32, -24, -24], [24, 48, 22]), h: 1.7 },
      { id: "high", solid: lay(X, high), core: lay(X, capsule([-4, 150, 0], [-4, 260, 1], 6.5)), ...b([-26, 176, -18], [16, 222, 22]), h: 1.5, mu: 0.13 },
      { id: "fib", solid: lay(X, fib), core: lay(X, canalF), ...b([6, -30, -20], [36, 222, 12]), h: 1.4, mu: 0.14 },
      { id: "tal", solid: lay(X, talus), ...b([-18, -44, -26], [18, 0, 30]), h: 1.9 }, { id: "calc", solid: lay(X, calcaneus), ...b([-20, -46, -58], [20, -32, 36]), h: 2.4, mu: 0.02 }, { id: "mid", solid: lay(X, midfoot), ...b([-30, -46, 40], [32, -18, 58]), h: 2.4, mu: 0.02 },
    ],
    props: metal(X).filter((q) => q.id !== "plate").map((q) => ({ ...q, shown: true })),
    spots: { stem: at(X, [-4, 210, 0]), j1: at(X, [-4, CUT1, 0]), j0: at(X, [-4, CUT0, 0]), ankle: at(X, [0, 0, 0]) },
  });
}

/** The skin over the pedicle, found by coming down from above. */
const overPedicle: V3 = (() => { const p = at(F, [24, 140, 8]); let z = 40; while (z > -60 && limb.solid(p[0], p[1], z) > 0.4) z -= 0.5; return [p[0], p[1], z]; })();

op({
  num: 83, field, also: { film: fluoro },
  steps: {
    hardware: [
      ...[0, 1, 2, 3].map((i): Goal => ({ do: "hold", at: `c${i}`, tool: "driver", s: 0.8, cue: "ratchet", of: n(`clamp ${i + 1} of the frame, to loosen it`, `松开外固定支架第${i + 1}个固定夹`) })),
      { do: "take", margin: "frameM", tool: "hand", first: (t) => t.field.show("frameH"), say: n("Lift the bar and its clamps off the pins", "将连接杆与固定夹自固定针上取下"), then: (t) => { t.field.props.get("frame")!.goalPhase = 0; } },
      { do: "hold", at: mad(clampAt[0], fo, -26), tool: "driver", s: 2, cue: "ratchet", first: (t) => t.field.show("frame", false), of: n("the four pins, backed out of the bone one after another", "四枚固定针，依次旋出"), then: (t) => { t.field.props.get("pins")!.goalPhase = 0; bled(t, 5); } },
      { do: "hold", at: overPedicle, tool: "soft-doppler", s: 1.8, first: (t) => t.field.show("pins", false), of: n("the skin over the flap's pedicle and the vein graft: hear both, then plan the cut away from them", "皮瓣血管蒂与静脉移植段表面：听清两处血流信号，切口避开") },
      { do: "cut", slit: "wound", to: 6, then: (t) => parted(t, "wound", 6), say: n("Cut along the inner edge of the flap, as the earlier notes and the Doppler allow: clear of its pedicle and of the vein graft", "依据既往手术记录与多普勒定位，沿皮瓣内侧缘切开，避开血管蒂与静脉移植段") },
      { do: "cut", slit: "wound", tool: "bovie", then: (t) => parted(t, "wound") },
      { do: "open", slit: "wound", share: 0.9, say: n("Raise the flap outwards with its blood supply in it. Gently", "连同血供将皮瓣向外侧掀起，动作轻柔"), then: (t) => { held(t, ["l1", "l2", "l3", "membrane"]); for (let i = 0; i < 5; i++) { const q = t.field.props.get(`old${i}`)!; q.shown = 1; q.phase = q.goalPhase = 1; } t.field.show("plate"); const q = t.field.props.get("plate")!; q.phase = q.goalPhase = 1; bled(t, 40, "bleed"); } },
      ...[0, 1, 2, 3, 4].map((i): Goal => ({ do: "hold", at: PS[i].at, tool: "driver", s: 0.8, cue: "ratchet", of: n(`plate screw ${i + 1} of 5`, `钢板螺钉（第${i + 1}枚，共5枚）`), then: (t) => { t.field.props.get(`old${i}`)!.goalPhase = 0; }, first: (t) => { if (i) t.field.show(`old${i - 1}`, false); } })),
      { do: "take", margin: "plateM", tool: "clamp-forceps", first: (t) => { t.field.show("old4", false); t.field.show("plateH"); }, say: n("Draw the plate out from the outer side of the bone", "将钢板自胫骨外侧取出"), then: (t) => { t.field.show("plate", false); bled(t, 20); } },
    ],
    spacer: [
      { do: "cut", slit: "sac", tool: "scalpel", then: (t) => parted(t, "sac"), say: n("Open the membrane along the spacer. Keep it whole: it feeds new bone", "沿占位器切开诱导膜，保持其完整，它有成骨作用") },
      { do: "open", slit: "sac" },
      { do: "take", margin: "spacerM", tool: "clamp-forceps", say: n("Work the cement spacer loose and lift it out", "松动并取出骨水泥占位器"), then: (t) => bled(t, 60, "bed") },
      { do: "look", spots: ["bed"], say: n("The lining oozes fresh blood: it is alive", "诱导膜新鲜渗血，血运良好") },
      { do: "hold", at: "bed", tool: "forceps", s: 1.8, of: n("deep tissue samples: five or more, from the bone ends and the membrane, each in its own pot", "深部组织样本：自骨端与诱导膜取5份以上，分别装瓶送培养") },
    ],
    osteotomy: [
      { do: "saw", margin: "cut1", tool: "limb-gigli", say: n("Upper end: a blunt retractor behind the bone guards the repaired artery. Draw the Gigli wire saw through in the marked plane", "近端：钝性拉钩贴骨保护后方修复的动脉，用线锯在标记平面内截骨") }, { do: "take", margin: "cut1", then: (t) => bled(t, 30, "canal0") },
      { do: "saw", margin: "cut0", say: n("Lower end: square it off with the oscillating saw", "远端：用摆锯修平") }, { do: "take", margin: "cut0", then: (t) => bled(t, 30, "bed") },
    ],
    "distal-cap": [
      { do: "place", prop: "cap", hits: 3, tol: 4, say: n("Seat the cap square on the lower end, its mark to the front so that it does not turn", "将远端帽端正套入胫骨远端，标记朝前，避免旋转") },
      ...[0, 1, 2].map((i): Goal => ({ do: "drill", ...along(get(`pile${i}`)), r: 1.6, vol: "low", prop: `pile${i}`, tool: "driver" })),
      { do: "hold", at: "foot", tool: "hand", s: 1.5, of: n("the foot, to see that the cap has not turned", "足部，确认远端帽无旋转"), reads: { label: n("Turned by", "旋转角度"), from: 4, to: 0, unit: "°" } },
    ],
    "proximal-stem": [
      ...[4.6, 6, 7.2].map((r, i): Goal => ({ do: "drill", at: "canal0", to: "canal1", r, vol: "high", tool: "reamer", of: n(["the upper canal, first reamer", "the upper canal, one size up", "the upper canal, last reamer"][i], ["近端髓腔（首号扩髓钻）", "近端髓腔（加大一号）", "近端髓腔（末号扩髓钻）"][i]) })),
      { do: "place", prop: "stem", hits: 4, tol: 4, first: (t) => bled(t, 40, "canal0"), say: n("Line the stem up with the reamed canal and tap it in until its collar meets the bone", "髓内柄对准已扩髓腔，轻击至领部与骨面贴合") },
    ],
    "middle-screws": [
      { do: "place", prop: "mid", tool: "hand", tol: 4, say: n("Draw the leg out to length and bring the middle section in between the two tapers", "牵引恢复长度，将中段置入两端锥柱之间") },
      ...[0, 1, 2, 3].map((i): Goal => ({ do: "drill", ...along(get(`mod${i}`)), r: 1.6, prop: `mod${i}`, tool: "driver" })),
    ],
    alignment: [
      { do: "hold", at: "foot", tool: "hand", s: 2, of: n("the foot: turn it, bend it and look along the shin", "足部：旋转、屈伸并沿胫骨轴线观察"), reads: { label: n("Movement at the joins", "连接处异常活动"), from: 3, to: 0, unit: "°" } },
      { do: "look", spots: ["join0", "whole", "join1"], s: 0.5 },
      { do: "look", in: "film", spots: ["stem", "j1", "j0", "ankle"], s: 0.7, say: n("On the C-arm: stem in line with the shaft, both joins closed, ankle level", "C臂透视：髓内柄居中，两端接触良好，踝关节水平") },
    ],
    closure: [
      { do: "wash", in: "main", at: "whole", ml: 1000 }, { do: "seal", first: (t) => bled(t, 40, "bed") },
      { do: "stitch", slit: "sac", n: 6, say: n("Draw the membrane together over the prosthesis", "将诱导膜覆盖缝合于假体表面") },
      { do: "stitch", slit: "wound", n: 9, first: (t) => { t.field.slit("sac").stitches.length = 0; shut(t, ["l1", "l2", "l3", "membrane", "nerve", "graft", "pedicle"]); }, then: sewn(limb) },
      { do: "hold", at: [-4, -20, 0], tool: "swab", s: 1.6, of: n("the dressing, loosely, with the flap left in view", "敷料（松紧适度，露出皮瓣便于观察）") },
    ],
  },
  hazards: { "through-flap": { hurts: ["pedicle", "graft"], notes: ["stray", "too-deep"] }, "unreamed-stem": { notes: ["forced"] } },
  synthetic: ["the incision: along the inner edge of the flap", "place of the flap's pedicle and of the vein graft", "number and place of the frame's pins (four) and of the plate's screws (five shown)", "height of the two cuts, a few millimetres each, leaving the recorded gap of about 13 cm", "shape and sizes of the printed parts, three pile screws and four modular screws", "reamer sizes", "membrane sewn over the prosthesis", "blood loss (about 270 mL), not recorded", "no tourniquet, because the foot lives on a vein graft and the report names none", "the C-arm check", "washing with 1 litre before closure", "listening with the Doppler before the cut", "deep tissue samples for culture when the spacer is out"],
});
