/** 114 · Right ankle through the arthroscope: forty pearls of gristle taken out, the sick lining shaved, the spurs burred down. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, union, type Sdf } from "../core/sdf.ts";
import { norm, type V3 } from "../core/vec.ts";
import { AJ, ankleInside, anklePortals, bled, fibulaLow, fronds, inScope, lay, ankleRoom, talus, tibiaLow } from "../fields/limb.ts";
import { n, op } from "./book.ts";

const P = anklePortals([{ id: "am", name: ["the anteromedial portal", "前内侧入路切口"], at: [-16, 2] }, { id: "al", name: ["the anterolateral portal", "前外侧入路切口"], at: [18, 1] }], { scopeIn: 1 });
/** Where the pearls lie (outwards, up, forwards; size): inner gutter, outer gutter, along the front. Eight large ones first, then the rest in groups that lie together. */
const BIG: [number, number, number, number][] = [[-9, -14, 24, 8], [8, -13, 24.5, 7.4], [0, -15, 27, 7.6], [-18, -10, 14, 7], [18.4, -12, 15, 7.2], [-16.6, -19, 20, 6.6], [14, -20, 23, 6.8], [4, -21, 31, 6.6]];
const GROUPS: [number, number, number][] = [[-4, -12, 22], [3.6, -10.6, 21.6], [-13.4, -12, 20], [13.4, -10, 19.4], [-18.6, -16.6, 13.4], [18.6, -18.4, 17], [-8, -20.4, 28.6], [10, -20, 29]];
const spread: [number, number, number][] = [[-1.9, -1.2, 0.6], [1.9, -1.5, 0.2], [-0.4, 1.5, -0.8], [0.6, -3.6, 1.6]];
const pearls = [...BIG.map(([x, y, z, d], i) => ({ g: i, c: [x, y, z] as V3, d })), ...GROUPS.flatMap(([x, y, z], g) => spread.map(([a, b, c], i) => ({ g: 8 + g, c: [x + a * (1 + 0.1 * Math.sin(g + i)), y + b, z + c] as V3, d: 4 + ((g * 3 + i * 5) % 5) * 0.28 })))];
/** They lie where they would come to rest: none inside another, none in bone, all within the lining. */
{
  const bone = (x: number, y: number, z: number): number => Math.min(talus(x, y + 2.4, z), tibiaLow(x, y, z), fibulaLow(x, y, z)), push = (q: { c: V3 }, f: Sdf, need: number): void => { const [x, y, z] = q.c, d = f(x, y, z); if (d >= need) return; const g = norm([f(x + 0.3, y, z) - f(x - 0.3, y, z), f(x, y + 0.3, z) - f(x, y - 0.3, z), f(x, y, z + 0.3) - f(x, y, z - 0.3)]); for (let i = 0; i < 3; i++) q.c[i] += g[i] * Math.min(1, need - d); };
  for (let k = 0; k < 400; k++) {
    for (let i = 0; i < pearls.length; i++) for (let j = i + 1; j < pearls.length; j++) { const a = pearls[i], b = pearls[j], v: V3 = [b.c[0] - a.c[0], b.c[1] - a.c[1], b.c[2] - a.c[2]], d = Math.hypot(...v) || 0.01, need = (a.d + b.d) / 2 + (a.g === b.g ? 0.75 : 1.5); if (d < need) for (let m = 0; m < 3; m++) { const e = v[m] / d * (need - d) * 0.3; a.c[m] -= e; b.c[m] += e; } }
    for (const q of pearls) { if (k < 360) { q.c[2] -= 0.05; q.c[1] -= 0.02; } push(q, bone, q.d / 2 + 0.2); push(q, (x, y, z) => -ankleRoom(x, y, z), q.d / 2 + 0.3); }
  }
}
const pearl = (q: { c: V3; d: number }, i: number, by = 0): Sdf => ellipsoid(q.c, [q.d / 2 * (0.95 + 0.05 * Math.sin(i * 3)) + by, q.d / 2 * (0.88 + 0.07 * Math.cos(i * 5)) + by, q.d / 2 * 0.93 + by]);
const spurs = rough(blend(1.1, ...([[-13, 4, 18, 3.4], [-7, 3.4, 19.4, 3.6], [0, 3.2, 19.4, 3.2], [7, 3.6, 19, 3.8], [13, 4.6, 17.6, 3.2]] as number[][]).map(([x, y, z, r]) => ellipsoid([x, y, z], [r * 1.1, r * 0.8, r]))), 0.5, 2.2, 4), spurZone: Sdf = (x, y, z) => Math.max(spurs(x, y, z) - 0.6, 15.6 - z + 0.02 * x * x * -0.2);
const tibia = blend(1.4, tibiaLow, spurs);

function inside(): FieldSpec {
  const tal: Sdf = (x, y, z) => talus(x, y + 2.4, z), inn = (s: Sdf): Sdf => lay(AJ, s), bones = grow(blend(1, tibia, tal), 0.15), all = union(...pearls.map((q, i) => pearl(q, i)));
  const front = fronds([[-21, 3, 17], [-13, 11, 23], [0, 14, 26], [13, 11, 23], [20, 2, 16]], 3.1, 150, [0, -0.75, -0.3], 1), sides = union(fronds([[-22, -2, 14], [-23, -12, 14], [-20, -22, 18]], 2.6, 64, [0.8, 0.1, 0.1], 5), fronds([[23.4, -4, 16], [24, -13, 17], [20, -23, 20]], 2.6, 64, [-0.8, 0.1, 0.1], 8), fronds([[-14, -26, 28], [0, -28, 33], [13, -27, 29]], 2.3, 64, [0, 0.8, -0.1], 3));
  const syn = (id: string, s: Sdf, nm: [string, string], lo: V3, hi: V3): VolSpec => ({ id, name: n(...nm), solid: inn(cut(s, bones)), lo, hi, h: 0.62, moves: 0.7, loose: true, layers: [{ kind: "limb-fronds" }] });
  const span = { lo: [0, 1, 2].map((i) => Math.min(...pearls.map((q) => (i ? q.c[i] : -q.c[0]) - q.d / 2 - 1))) as V3, hi: [0, 1, 2].map((i) => Math.max(...pearls.map((q) => (i ? q.c[i] : -q.c[0]) + q.d / 2 + 1))) as V3 };
  const atfl = rough(blend(0.8, capsule([22, -15, 8], [13.6, -20, 17.6], 1.7), capsule([22.4, -17.4, 8], [14, -22, 17], 1.5), capsule([20, -15, 10.4], [17, -13.4, 14], 0.5, 0.3), capsule([18, -18, 14], [19.6, -15.6, 17.6], 0.5, 0.25), capsule([16, -20, 16.6], [18, -18.6, 20], 0.45, 0.25)), 0.25, 1, 4);
  const box2 = (g: number): { lo: V3; hi: V3 } => { const q = pearls.filter((k) => k.g === g), lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9]; for (const k of q) { const c: V3 = [-k.c[0], k.c[1], k.c[2]]; for (let i = 0; i < 3; i++) (lo[i] = Math.min(lo[i], c[i] - k.d)), (hi[i] = Math.max(hi[i], c[i] + k.d)); } return { lo, hi }; };
  return {
    ...inScope(50, [6, 3, 60], [-0.5, -9, 14], { fov: 58 }),
    volumes: [
      ...ankleInside({ tibia, talus }),
      { id: "bodies", name: n("the loose bodies", "游离体"), solid: inn(rough(all, 0.32, 2.4, 6)), ...span, h: 0.5, moves: 0.1, layers: [{ kind: "limb-pearl" }] },
      syn("front", front, ["the overgrown lining along the front", "前方增生滑膜"], [-25, -4, 12], [25, 16, 32]), syn("sides", sides, ["the overgrown lining of both gutters", "内外侧沟增生滑膜"], [-29, -31, 8], [29, 4, 38]),
      { id: "atfl", name: n("the anterior talofibular ligament, frayed", "距腓前韧带（毛糙）"), solid: inn(atfl), lo: [-26, -26, 5], hi: [-10, -11, 22], h: 0.32, moves: 0.2, still: true, fibre: [0.6, -0.4, 0.7], layers: [{ kind: "limb-ligament" }] },
    ],
    regions: {
      front: { in: "front", region: () => -1, lo: [-25, -4, 12], hi: [25, 16, 32], name: n("the front of the joint, clear of thick lining", "清除前方增厚滑膜") }, sides: { in: "sides", region: () => -1, lo: [-29, -31, 8], hi: [29, 4, 38], name: n("both gutters", "内外侧沟") },
      spurs: { in: "tibia", region: inn(spurZone), lo: [-20, -1, 14], hi: [20, 9, 24], name: n("the spurs along the front edge of the tibia", "胫骨前缘骨赘") },
    },
    margins: Array.from({ length: 16 }, (_, g) => { const q = pearls.map((k, i) => ({ k, i })).filter((e) => e.k.g === g), own = union(...q.map((e) => pearl(e.k, e.i, 0.3))), c = q[0].k.c; return { id: `p${g}`, in: "bodies", region: inn(own), ...box2(g), along: q.map((e): V3 => [-e.k.c[0], e.k.c[1], e.k.c[2]]), name: g < 8 ? n(`a loose body, ${c && q[0].k.d.toFixed(0)} mm`, `游离体（约${q[0].k.d.toFixed(0)} mm）`) : n("a cluster of four small ones, picked off one after another", "四枚小游离体（逐枚夹取）") }; }),
    spots: { med: [18, -10, 15], lat: [-18, -12, 16], front: [0, -15, 27], dome: [0, -4, 9], atfl: [-17.6, -17.5, 14], bleed: [10, 8, 22], recess: [0, -20, 28], tib: [0, 3, 17] },
    lo: [-34, -42, -14], hi: [34, 20, 44],
  };
}
op({
  num: 114, field: () => P.spec, also: { inside },
  steps: {
    portals: [
      { do: "hold", at: "nerve", tool: "limb-marker", s: 1.3, of: n("the nerve that shows under the skin with the foot bent down and in: draw its line", "足跖屈内翻时皮下可见的腓浅神经：画线标记"), then: (t) => t.field.show("ink") },
      { do: "dial", label: n("saline to fill the joint", "关节腔注入生理盐水"), unit: "mL", min: 0, max: 40, step: 5, start: 0, ok: [10, 20] },
      { do: "cut", slit: "am", say: n("Anteromedial portal: skin only, just inside the tendon", "前内侧入路：仅切开皮肤，紧贴胫前肌腱内侧") },
      { do: "hold", at: "at-am", tool: "limb-spreader", s: 1, of: n("the anteromedial cut: spread down to the joint", "前内侧切口：钝性撑开至关节囊") },
      { do: "place", prop: "tube-am", tool: "holder", tol: 4 },
      { do: "cut", slit: "al", say: n("Anterolateral portal: skin only, clear of the line of the nerve", "前外侧入路：仅切开皮肤，避开神经标记线") },
      { do: "hold", at: "at-al", tool: "limb-spreader", s: 1, of: n("the anterolateral cut: spread down to the joint", "前外侧切口：钝性撑开至关节囊") },
      { do: "place", prop: "tube-al", tool: "holder", tol: 4 },
      { do: "dial", label: n("water pressure", "灌注压力"), unit: "mmHg", min: 20, max: 120, step: 5, start: 90, ok: [40, 60] },
    ],
    survey: [{ do: "look", in: "inside", spots: ["med", "lat", "front", "dome"], s: 0.7, say: n("Go round the joint in order: inner gutter, outer gutter, along the front, the dome", "按顺序探查：内侧沟、外侧沟、前方、距骨穹窿") }],
    "remove-bodies": [
      ...Array.from({ length: 16 }, (_, g): Goal => ({ do: "take", margin: `p${g}`, tool: "limb-pituitary", say: g === 0 ? n("Take the bodies out one by one with the pituitary rongeur, the largest first. All go to the laboratory", "用髓核钳逐枚取出游离体，先取大者，全部送病理") : g === 8 ? n("Now the small ones, down to 4 mm, one after another", "继续逐枚夹取小游离体（最小约4 mm）") : undefined })),
      { do: "press", label: n("Count aloud with the nurse: forty bodies in the pot", "与护士核对：共取出40枚游离体"), cue: "click" },
    ],
    synovectomy: [
      { do: "hold", at: "front", tool: "limb-pituitary", s: 1.4, of: n("a piece of the thick lining: for the laboratory, before the shaver goes in", "增厚滑膜：刨削前先钳取一块送病理") }, { do: "clear", region: "front", tool: "shaver", share: 0.62, say: n("Shave the thick, rough lining off the front of the joint. Keep the mouth of the shaver away from the front wall: the artery and nerve lie just beyond it", "用刨削刀清除关节前方肥厚粗糙的滑膜。刨刀开口勿朝向前方关节囊，其前即为血管神经") },
      { do: "clear", region: "sides", tool: "rf-wand", share: 0.62, say: n("Then both gutters with the plasma wand", "再用等离子射频处理内外侧沟滑膜"), then: (t) => bled(t, 5, "bleed") },
    ],
    osteophytes: [{ do: "eat", region: "spurs", tool: "limb-smallburr", share: 0.7 }],
    "atfl-probe": [{ do: "hold", at: "atfl", tool: "limb-hookprobe", s: 2, of: n("the ligament between the outer ankle and the talus: frayed, but it holds", "距腓前韧带：表面毛糙，探查张力"), reads: { label: n("Gives by", "松弛度"), from: 0, to: 2, unit: "mm" } }],
    "final-check": [
      { do: "look", spots: ["med", "lat", "front", "tib"], s: 0.6, say: n("Go round once more: no diseased lining is left", "再次探查：炎性滑膜已清除干净") },
      { do: "seal", tool: "rf-wand" }, { do: "wash", at: "front", ml: 3000 }, { do: "dry", say: n("Suck the joint empty before the scope comes out", "退镜前吸净关节腔液体") },
    ],
    closure: [
      { do: "stitch", in: "main", slit: "am", n: 1, first: (t) => { t.field.show("tube-am", false); t.field.show("tube-al", false); }, then: P.sewn("am") }, { do: "stitch", slit: "al", n: 1, then: P.sewn("al") },
      { do: "hold", at: "mid", tool: "swab", s: 1.8, of: n("the elastic bandage, from the foot up", "弹力绷带自足部向近端加压包扎") },
    ],
  },
  hazards: { "stab-portal": { notes: ["too-deep", "stray"] }, "discard-bodies": {} },
  synthetic: ["a piece of the lining taken for the laboratory before the shaver: the report does not say what was sent", "nerve line drawn before the cuts, blunt spreading, filling volume and water pressure", "place and size of each of the forty bodies between the recorded 4 and 8 mm; eight are taken singly and the rest in eight grasps of four", "shape of the spurs", "how far the ligament gives on the probe", "wash volume", "no tourniquet is recorded, so none is used"],
});
