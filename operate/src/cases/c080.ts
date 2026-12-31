/** 080 · Right talus: a cyst under worn gristle opened, scraped and packed with crushed bone from the crest, all through the arthroscope. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rind, rough, union, type Sdf } from "../core/sdf.ts";
import { add, cross, mad, mul, norm, type V3 } from "../core/vec.ts";
import { AJ, ankleInside, anklePortals, at, baked, bled, crestCut, crestGraft, fronds, inScope, lay, onto, talus, tibiaLow, way } from "../fields/limb.ts";
import { n, op } from "./book.ts";

const C = crestGraft(), P = anklePortals([{ id: "am", name: ["the anteromedial portal", "前内侧入路切口"], at: [-16, 2] }, { id: "al", name: ["the anterolateral portal", "前外侧入路切口"], at: [18, 1] }, { id: "an", name: ["the anterior portal, beside the great toe's extensor", "前方入路切口（拇长伸肌腱旁）"], at: [-1, 3] }], { scopeIn: 1 });
/** The talus as it hangs in the water, the cyst in its upper inner part, and the way in. In the ankle's frame. */
const GAP = 2.6, tal: Sdf = (x, y, z) => talus(x, y + GAP, z), IN = norm([-0.05, -0.80, -0.60]), LES: V3 = onto(tal, [-7, 6, 12.6], [0, -1, 0]), CY = mad(LES, IN, 9.2), depth = (x: number, y: number, z: number): number => (x - LES[0]) * IN[0] + (y - LES[1]) * IN[1] + (z - LES[2]) * IN[2];
const cyst = rough(blend(2, ellipsoid(CY, [5.6, 5.2, 5.6]), ellipsoid(add(CY, [2.6, -0.5, -2]), [3.6, 3.4, 3.8])), 0.35, 2.6, 4), way1 = capsule(mad(LES, IN, -4), CY, 0.8), tunnel = capsule(mad(LES, IN, -4), CY, 3.1);
const patch: Sdf = rough((x, y, z) => (Math.hypot((x - LES[0]) / 6, (z - LES[2] + 0.02 * y) / 7) - 1) * 6, 0.7, 3.4, 6), talusHollow = cut(tal, grow(cyst, 0));
const skin = (s: Sdf, a: number, b: number): Sdf => (x, y, z) => { const d = s(x, y, z); return Math.max(d - b, a - d); };
const spurs = rough(blend(1.2, ...([[-12, 3.6, 18, 2.4], [-5, 3.2, 19, 2.6], [3, 3.2, 19, 2.2], [10, 3.8, 18.4, 2.6]] as number[][]).map(([x, y, z, r]) => ellipsoid([x, y, z], [r * 1.4, r * 0.8, r]))), 0.4, 2, 4), tibia = blend(1.6, tibiaLow, spurs);

const holes: V3[] = [[-4.4, -4], [3.6, -4.4], [-4.6, 3.4], [4.2, 3.4], [0, 5.6]].map(([a, b]) => onto(tal, [LES[0] + a, 6, LES[2] + b], [0, -1, 0]));
function inside(): FieldSpec {
  const inn = (s: Sdf): Sdf => lay(AJ, s), bones = grow(blend(1, tibia, tal), 0.15), pt = (q: V3): V3 => at(AJ, q);
  const front = fronds([[-21, 3, 17], [-13, 11, 23], [0, 14, 26], [13, 11, 23], [20, 2, 16]], 3, 130, [0, -0.75, -0.3], 1), sides = union(fronds([[-22, -2, 14], [-23, -12, 14], [-20, -22, 18]], 2.4, 48, [0.8, 0.1, 0.1], 5), fronds([[23.4, -4, 16], [24, -13, 17], [20, -23, 20]], 2.4, 48, [-0.8, 0.1, 0.1], 8));
  const syn = (id: string, s: Sdf, nm: [string, string], lo: V3, hi: V3): VolSpec => ({ id, name: n(...nm), solid: inn(cut(s, bones)), lo, hi, h: 0.62, moves: 0.7, loose: true, layers: [{ kind: "limb-fronds" }] });
  const flap = rough(both(skin(tal, 0.12, 1.5), patch), 0.25, 1.5, 3), lifted: Sdf = (x, y, z) => { const k = Math.max(0, z - LES[2]) / 7, d = 1.9 * k * k; return flap(x, y - d, z); };
  const box1 = (r: number): { lo: V3; hi: V3 } => { const q = pt(CY); return { lo: [q[0] - r, q[1] - r, q[2] - r], hi: [q[0] + r, q[1] + r, q[2] + r] }; }, L = pt(LES), cysty = grow(cyst, 1.8);
  const bonesV = ankleInside({ tibia, talus: (x, y, z) => talusHollow(x, y - GAP, z), gap: GAP, talLayers: [
    { kind: "limb-worn", in: inn((x, y, z) => Math.max(-tal(x, y, z) - 1.2, patch(x, y, z))) }, { kind: "limb-marble", in: inn(cysty) },
    { kind: "limb-gristle", in: inn(both((x, y, z) => -tal(x, y, z) - 1.7, (x, y, z) => Math.max(Math.hypot(y + 21.5 + GAP, z) - 21.6, Math.abs(x) - 14.8, -26 - y))) }, { kind: "periosteum", in: inn((x, y, z) => -tal(x, y, z) - 0.6) }, { kind: "limb-bone", in: inn((x, y, z) => -tal(x, y, z) - 1.5) }, { kind: "cancellous" }] });
  return {
    ...inScope(40, [L[0] - 9, L[1] + 17, L[2] + 31], [L[0] - 1.5, L[1] - 2, L[2] - 0.5], { fov: 58 }),
    volumes: [...bonesV,
      syn("front", front, ["the overgrown lining along the front", "前方增生滑膜"], [-25, -4, 12], [25, 16, 32]), syn("sides", sides, ["the overgrown lining of both gutters", "内外侧沟增生滑膜"], [-29, -31, 8], [29, 4, 38]),
      { id: "flap", name: n("the loose gristle", "剥脱软骨"), solid: inn(lifted), lo: [L[0] - 9, L[1] - 9, L[2] - 10], hi: [L[0] + 9, L[1] + 7, L[2] + 11], h: 0.34, moves: 0.5, loose: true, layers: [{ kind: "limb-gristle", in: inn(rough((x, y, z) => patch(x, y, z) + 1.5, 0.5, 2, 3)) }, { kind: "limb-worn" }] },
      { id: "sac", name: n("the lining of the cyst", "囊壁组织"), solid: inn(both(rough((x, y, z) => { const d = cyst(x, y, z); return Math.max(d + 0.1, -1.3 - d); }, 0.4, 1.8, 3), (x, y, z) => -tunnel(x, y, z))), ...box1(9.5), h: 0.4, moves: 0.3, loose: true, layers: [{ kind: "limb-fronds" }] },
      { id: "fluid", name: n("the fluid in the cyst", "囊液"), solid: inn(union(both(grow(cyst, -1.5), tal), capsule(mad(LES, IN, -1.2), CY, 0.7))), ...box1(11), h: 0.4, moves: 0, loose: true, hidden: true, layers: [{ kind: "limb-honey" }] },
      { id: "fill", name: n("the graft", "植骨"), solid: () => 5, ...box1(12), h: 0.42, moves: 0, layers: [{ kind: "limb-crumb" }] },
    ],
    regions: {
      front: { in: "front", region: () => -1, lo: [-25, -4, 12], hi: [25, 16, 32], name: n("the front of the joint, clear of thick lining", "清除前方增生滑膜") }, sides: { in: "sides", region: () => -1, lo: [-29, -31, 8], hi: [29, 4, 38], name: n("both gutters", "内外侧沟") },
      flap: { in: "flap", region: () => -1, lo: [L[0] - 9, L[1] - 9, L[2] - 10], hi: [L[0] + 9, L[1] + 7, L[2] + 11], name: n("the bone under the loose gristle", "剥脱软骨下骨面") },
      tunnel: { in: "talus", region: inn(both(tunnel, (x, y, z) => -cyst(x, y, z))), ...box1(13), name: n("the tunnel into the cyst", "进入囊腔的骨隧道") },
      fluid: { in: "fluid", region: () => -1, ...box1(11), name: n("the empty cyst", "囊腔（吸净囊液）") }, sac: { in: "sac", region: () => -1, ...box1(9.5), name: n("the bare wall of the cyst", "囊壁骨面") },
      deep: { in: "fill", region: baked(inn(both(union(cyst, tunnel), (x, y, z) => Math.max(5.6 - depth(x, y, z), tal(x, y, z)))), box1(12).lo, box1(12).hi, 0.4), ...box1(12), name: n("the depth of the cyst", "囊腔深部") }, rest: { in: "fill", region: baked(inn(both(union(cyst, tunnel), (x, y, z) => tal(x, y, z) + 0.25)), box1(12).lo, box1(12).hi, 0.4), ...box1(12), name: n("the rest, flush with the bone round it", "其余囊腔与隧道，与周围骨面平齐") },
    },
    props: [
      { id: "k", name: n("the K-wire", "克氏针"), model: "limb-kwire", at: pt(mad(LES, IN, -0.4)), dir: way(AJ, mul(IN, -1)), size: 0.6, args: { length: 10, out: 26 } },
      { id: "cann", name: n("the cannula for the graft", "植骨套管"), model: "limb-spout", at: pt(mad(LES, IN, -0.6)), dir: norm([0.32, 0.72, 0.62]), up: [0, 0, 1], size: 6.6, args: { length: 30 } },
    ],
    spots: { med: [18, -10, 15], lat: [-18, -12, 16], front: [0, -15, 27], lesion: L, soft: L, bleed: mad(L, [0, 1, 0.3], 0.4), rim: pt(mad(LES, IN, -0.3)), wall: pt(mad(CY, IN, 4)), dome: [0, -4, 9] },
    lo: [-36, -42, -14], hi: [36, 28, 45],
  };
}
const side = norm(cross(IN, [1, 0, 0])), prick = [[1.6, 0], [-1.6, 0.4], [0, 1.6], [0.3, -1.5]].map(([a, b]): { at: V3; to: V3 } => { const q = add(mad(CY, IN, 3.6), add(mul([1, 0, 0], a), mul(side, b))); return { at: at(AJ, q), to: at(AJ, mad(q, IN, 5)) }; });
op({
  num: 80, field: C.field, also: { bench: C.bench, ports: () => ({ ...P.spec, props: [...P.spec.props!, { id: "drain", name: n("the drain", "引流管"), model: "drain", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 1.7, args: { along: [mad(P.spec.spots!["at-al"] as V3, [0.1, -0.2, 1], -16), mad(P.spec.spots!["at-al"] as V3, [-0.1, -0.1, 1], 3), add(P.spec.spots!["at-al"] as V3, [-5, 2, 5]), add(P.spec.spots!["at-al"] as V3, [-17, 6, 0]), [-50, 14, -36], [-66, 22, -92], [-92, 30, -96]] as V3[], mat: "white" } }] }), inside },
  steps: {
    "iliac-exposure": C.take({}),
    "graft-harvest": [...crestCut({ bench: "bench" }), ...C.close({ in: "main" })],
    tourniquet: [
      { do: "hold", in: "ports", at: "calf", tool: "swab", s: 1.8, of: n("the raised leg: wrap the rubber bandage from the foot up to drive the blood out", "抬高的右下肢：自足部向近端缠绕驱血带") },
      { do: "dial", label: n("thigh tourniquet pressure", "大腿止血带压力"), unit: "mmHg", min: 100, max: 400, step: 10, start: 150, ok: [200, 260], on: (t, v) => void (t.body.tourniquet = v), say: n("Set it from his systolic pressure: add 70 to 130 mmHg", "按收缩压设定：加70~130 mmHg") },
      { do: "press", label: n("Say the time aloud: tourniquet up", "大声报时：止血带已充气"), cue: "click" },
    ],
    portals: [
      { do: "hold", at: "nerve", tool: "limb-marker", s: 1.2, of: n("the nerve under the skin in front of the outer ankle: draw its line", "外踝前方皮下腓浅神经：画线标记"), then: (t) => t.field.show("ink") },
      ...(["am", "al", "an"] as const).flatMap((k): Goal[] => [{ do: "cut", slit: k, say: k === "am" ? n("Anteromedial portal: skin only, just inside the front tibial tendon", "前内侧入路：仅切开皮肤，紧贴胫前肌腱内侧") : k === "al" ? n("Anterolateral portal: skin only, clear of the line of the nerve", "前外侧入路：仅切开皮肤，避开神经标记线") : n("Anterior portal: skin only, between the tendons", "前方入路：仅切开皮肤，经肌腱间隙") }, { do: "hold", at: `at-${k}`, tool: "limb-spreader", s: 0.9, of: n("the small cut: spread down to the joint", "小切口：钝性撑开至关节囊") }, { do: "place", prop: `tube-${k}`, tool: "holder", tol: 4 }]),
      { do: "dial", label: n("water pressure", "灌注压力"), unit: "mmHg", min: 20, max: 120, step: 5, start: 90, ok: [35, 60] },
      { do: "look", in: "inside", spots: ["lat", "front", "med", "lesion"], s: 0.6, say: n("Look round: overgrown lining, and the loose gristle on the front inner corner of the talus, 12 by 14 mm", "探查：滑膜增生，距骨前内侧软骨局限性剥脱，约12 mm×14 mm") },
    ],
    microfracture: [
      { do: "clear", region: "flap", tool: "shaver", share: 0.7, say: n("Shave the loose gristle back to a firm edge", "刨除剥脱软骨至稳定边缘") },
      ...holes.map((q, i): Goal => ({ do: "drill", at: at(AJ, mad(q, [0, 1, 0], 0.2)), to: at(AJ, add(q, [0, -3.6, -1.2])), r: 0.7, vol: "talus", tool: "limb-pick", of: n(`microfracture hole ${i + 1} of 5`, `微骨折孔（第${i + 1}个，共5个）`), then: i === 4 ? (t) => bled(t, 1, "bleed") : undefined })),
      { do: "clear", region: "front", tool: "shaver", share: 0.6 }, { do: "clear", region: "sides", tool: "rf-wand", share: 0.5 },
      { do: "hold", at: "soft", tool: "limb-hookprobe", s: 1.8, of: n("the bare patch: feel for the place that gives", "软骨缺损区：探查质软凹陷处"), reads: { label: n("Gives by", "下陷"), from: 0, to: 2, unit: "mm" } },
    ],
    "cyst-access": [
      { do: "drill", at: at(AJ, mad(LES, IN, -0.4)), to: at(AJ, mad(LES, IN, 6.6)), r: 0.8, vol: "talus", tool: "limb-wire", of: n("the K-wire into the front inner talus, until it drops into the cyst", "克氏针经距骨前内侧钻入，至突破感进入囊腔"), then: (t) => { t.field.show("fluid"); } },
      { do: "clear", region: "fluid", tool: "suction", share: 0.55, say: n("Pale yellow fluid runs out. Suck it away", "淡黄色囊液流出，吸净") },
      { do: "eat", region: "tunnel", tool: "limb-smallburr", share: 0.72, say: n("Widen the tunnel so that the curette can get in", "扩大骨隧道，以便刮匙进入"), first: (t) => t.field.show("fluid", false) },
    ],
    "cyst-debridement": [
      { do: "clear", region: "sac", tool: "limb-smallcurette", share: 0.3, say: n("Scrape the inner wall of the cyst with the small curette", "用小刮匙刮除内侧囊壁") }, { do: "clear", region: "sac", tool: "shaver", share: 0.5, say: n("Then the shaver for what is left", "再用刨削刀清理残余囊壁") },
      ...prick.map((q, i): Goal => ({ do: "drill", ...q, r: 0.6, vol: "talus", tool: "limb-wire", of: n(`the hard wall, hole ${i + 1} of 4`, `硬化囊壁钻孔（第${i + 1}个，共4个）`), then: i === 3 ? (t) => bled(t, 1, "wall") : undefined })),
    ],
    "graft-impaction": [
      { do: "place", prop: "cann", tool: "holder", tol: 4 },
      { do: "pack", region: "deep", layer: 0, of: n("bone fragments, passed down the cannula into the depth of the cyst", "经套管送入碎骨颗粒，填充囊腔深部") },
      { do: "pack", region: "rest", layer: 0, first: (t) => t.field.show("cann", false), of: n("the rest of the fragments, pressed home level with the bone", "其余碎骨颗粒，压实至与周围骨面平齐") },
      { do: "hold", at: "rim", tool: "limb-hookprobe", s: 1.4, of: n("the graft: firm, flush, and staying where it is", "植骨面：确认平整、稳定") },
      { do: "dry", say: n("Suck the joint empty", "吸净关节腔液体") },
    ],
    closure: [
      { do: "dial", in: "ports", label: n("tourniquet let down to", "止血带放气至"), unit: "mmHg", min: 0, max: 300, step: 10, start: 230, ok: [0, 0], first: (t) => { for (const k of ["am", "al", "an"]) t.field.show(`tube-${k}`, false); }, on: (t, v) => void (t.body.tourniquet = v) },
      { do: "hold", at: "foot", tool: "hand", s: 1.6, of: n("the foot: warm, pink, and the pulse is there", "足部：皮温、颜色与足背动脉搏动"), reads: { label: n("Colour returns in", "毛细血管充盈"), from: 6, to: 2, unit: "s" } },
      { do: "thread", prop: "drain", route: "drain", to: 1 },
      ...["am", "an", "al"].map((k): Goal => ({ do: "stitch", slit: k, n: 1, then: k === "al" ? undefined : P.sewn(k) })),
      { do: "hold", at: "mid", tool: "swab", s: 1.6, of: n("the sterile dressing", "无菌敷料") },
    ],
  },
  hazards: { "harvest-at-asis": { hurts: ["lfcn"], notes: ["outside", "stray"] }, "high-pump-pressure": { notes: ["setting"] } },
  synthetic: ["size of the bone column (22 mm along the crest, 15 mm deep), 4 cm behind the front spine", "tourniquet pressure (200 to 260 mmHg accepted: systolic pressure, about 128 mmHg, plus 70 to 130 after BOAST 2021) and water pressure", "shaving the loose gristle before the holes, and five holes", "place of the cyst: upper inner talus, up to 15 mm deep, after the scan", "a separate look at each portal and the line of the nerve", "a stitch in each portal: the report does not say how they were closed", "drain through the anterolateral portal", "the ankle is drawn slightly opened by the water", "a thigh tourniquet: the report says only that it was on the right leg", "fragments of 3 to 5 mm", "four holes in the hard wall of the cyst"],
});
void bled; void grow; void rind; void way;
