/** 100 · A toddler's first vertebra slipped forward on the second: four 3.5 mm pedicle screws under the exoscope, C1 drawn back on to two rods, bone laid between them. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3 } from "../core/noise.ts";
import { both, cut, ellipsoid, grow, move, rough, sphere, union, type Sdf } from "../core/sdf.ts";
import { addTool } from "../core/tools.ts";
import { mad, norm, sub, type V3 } from "../core/vec.ts";
import { across, back, bony, cling, screen, type Column } from "../fields/spine.ts";
import { chips, toddler, within } from "../fields/neuro.ts";
import { n, op } from "./book.ts";

addTool("reducer", "inflator", "Reduction forceps on C1", "C1复位钳", { model: "clamp" });
addTool("ball-probe", "probe", "Ball-tipped probe", "球头探子");
addTool("track-awl", "awl", "Hand drill, turned slowly", "手动开路器");
addTool("driver-hand", "holder", "Set screw on its driver", "螺母及螺丝刀", { model: "driver" });
addTool("small-burr", "burr", "Small burr", "细磨钻", { r: 1.7, takes: ["bone"] });

const SLIP = 4.6, UP: V3 = [0, 0, SLIP], T = toddler(SLIP), TOP = 29, y1 = T.at.C1[1];
interface Way { at: V3; to: V3; dir: V3 }
const way = (a: V3, b: V3, length: number): Way => { const dir = norm(sub(a, b)); return { at: a, dir, to: mad(a, dir, -length) }; };
/** C1: through the back arch, under the artery's groove, into the lateral mass. C2: through a pedicle barely wider than the screw. */
const W: Record<string, Way> = Object.fromEntries(([1, -1] as const).flatMap((k): [string, Way][] => { const s = k > 0 ? "R" : "L"; return [[`c1${s}`, way([k * 13.6, y1 + 0.2, 12.4 - SLIP], [k * 11.4, y1 + 1.2, -14 - SLIP], 26)], [`c2${s}`, way([k * 14.6, -0.6, 5], [k * 4.6, 2.6, -9.4], 22)]]; }));
const SCREWS = ["c1L", "c1R", "c2L", "c2R"], LEN: Record<string, number> = { c1L: 26, c1R: 26, c2L: 22, c2R: 22 };
const side = (id: string): [string, string] => (id.endsWith("R") ? ["right", "右侧"] : ["left", "左侧"]), lv = (id: string): string => (id.startsWith("c1") ? "C1" : "C2");
/** The tulips turn to face the surgeon, their slots in line with the rod. */
const FACE: V3 = [0, -0.06, 1], ALONG = (id: string): V3 => norm(sub(W[`c1${id.slice(-1)}`].at, W[`c2${id.slice(-1)}`].at));
const seat = (id: string): V3 => mad(W[id].at, FACE, 3.7);
const screw = (id: string): PropSpec => ({ id, name: n(`the ${side(id)[0]} ${lv(id)} screw`, `${lv(id)}${side(id)[1]}螺钉`), model: "tulip-screw", at: W[id].at, dir: W[id].dir, up: [0, 1, 0], size: 1.75, args: { length: LEN[id], head: within(FACE, W[id].dir), rod: within(ALONG(id), W[id].dir) }, on: lv(id) === "C1" ? "atlas" : "axis" });
/** The rod lies where C1's screw will be once it is drawn back. */
const rod = (k: "R" | "L"): PropSpec => { const a0 = seat(`c1${k}`), a: V3 = [a0[0], a0[1], a0[2] + SLIP], b = seat(`c2${k}`), c: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], q = (u: number, up: number): V3 => [a[0] + (b[0] - a[0]) * u - c[0], a[1] + (b[1] - a[1]) * u - c[1], a[2] + (b[2] - a[2]) * u - c[2] + up]; return { id: `rod${k}`, name: n(`the ${k === "R" ? "right" : "left"} rod`, `${k === "R" ? "右" : "左"}侧连接棒`), model: "spine-rod", at: c, up: [0, 1, 0], size: 1.6, args: { along: [q(-0.28, -0.6), q(0, 0), q(0.5, 0.9), q(1, 0), q(1.28, -0.5)] } }; };
const nut = (id: string): PropSpec => { const p = seat(id); return { id: `nut${id}`, name: n(`the set screw of the ${side(id)[0]} ${lv(id)} screw`, `${lv(id)}${side(id)[1]}锁紧螺母`), model: "set-screw", at: lv(id) === "C1" ? [p[0], p[1], p[2] + SLIP + 1.4] : mad(p, FACE, 1.4), dir: FACE, up: [0, 1, 0], size: 1.75 }; };

const boneAll = union(T.atlas, T.axis, T.c3, T.c4), backC1 = move(T.atlas, UP);
/** Chips from C1's arch, back in its place, down to the laminae of C2, on each side of the midline. */
const bed = (k: 1 | -1): Sdf => cut(chips(both(ellipsoid([k * 5.6, 7.4, 9.4], [4.8, 9.6, 4.6]), (x) => 1.4 - k * x), 2.6, k + 3), grow(union(backC1, T.axis), 0.05));

function field(): FieldSpec {
  const w = back({ top: TOP, fat: 5, neck: true, len: 52, at: [0, 3], w: 92, h: 88, floor: -4, slot: 2.4, max: 37, h0: 1.12, dome: 7 });
  const skull = rough(ellipsoid([0, 56, -6], [44, 32, 31]), 0.4, 7, 2), strip = cut(cling(union(boneAll, skull), { by: 2.4, wide: 26, bed: (x, y) => 8.5 - 0.004 * x * x - 0.1 * Math.max(0, y - 14), floor: (x) => (Math.abs(x) > 9 ? -1 - (Math.abs(x) - 9) * 0.2 : 3.4) }), grow(T.dura, 0.4));
  const shave = (s: Sdf, half: number, y0: number, z0: number): Sdf => (x, y, z) => Math.max(-s(x, y, z) - 1.15, Math.abs(x) - half, y0 - y, z0 - z);
  const deep = cut((x, y, z) => { const t = -7 - 0.012 * Math.max(0, Math.abs(x) - 8) ** 2 + 1.1 * fbm3(x / 6, y / 8, 1, 2); return Math.max(z - t, t - 6 - z); }, grow(union(boneAll, T.dura), 0.25));
  const vols: VolSpec[] = [
    { ...w.volume, moves: 0.5 },
    { id: "atlas", name: n("the back arch of C1", "C1后弓"), solid: T.atlas, lo: [-30, y1 - 9, -28], hi: [30, y1 + 9, 17], h: 0.56, moves: 0, layers: bony([], 1.2, 0.3) },
    { id: "axis", name: n("C2: its laminae and lateral masses", "C2椎板与侧块"), solid: T.axis, lo: [-22, -13, -20], hi: [22, 13, 21], h: 0.56, moves: 0, layers: bony([], 1.2, 0.3) },
    { id: "below", name: n("C3 and C4", "C3、C4椎体"), solid: union(T.c3, T.c4), lo: [-22, -36, -18], hi: [22, -5, 17], h: 0.72, moves: 0, layers: bony([], 1.2) },
    { id: "skull", name: n("the back of the skull", "枕骨"), solid: skull, lo: [-40, 20, -30], hi: [40, 46, 27], h: 1.2, moves: 0, still: true, layers: bony([], 1.6) },
    { id: "strip", name: n("the muscle on C1 and C2", "附着于C1、C2的肌肉"), solid: strip, lo: [-27, -34, -7], hi: [27, 36, 27], h: 0.84, moves: 0.12, loose: true, fibre: [0.4, 1, 0.1], layers: [{ kind: "tendon", in: (x, _y, z) => Math.max(Math.abs(x) - 1.5, 7 - z) }, { kind: "stripped" }] },
    { id: "membrane", name: n("the membrane between C1 and C2", "寰枢后膜"), solid: cut(cut(T.membrane, grow(boneAll, 0.1)), grow(T.dura, 0.15)), lo: [-12, 2, -5], hi: [12, 16, 9], h: 0.44, moves: 0.1, layers: [{ kind: "film" }] },
    { id: "dura", name: n("the dura over the cord", "硬脊膜（内为脊髓）"), solid: T.dura, lo: [-9, -34, -11], hi: [9, 32, 7], h: 0.56, moves: 0.12, beats: 0.35, critical: true, layers: [{ kind: "theca" }] },
    { id: "deep", solid: deep, lo: [-44, -40, -24], hi: [44, 44, -4], h: 1.3, moves: 0.3, still: true, fibre: [0.4, 1, 0], layers: [{ kind: "stripped" }] },
    { id: "graft", name: n("the bone graft", "植骨"), solid: sphere([0, 8, -30], 1), lo: [-12, -5, -31], hi: [12, 20, 17], h: 0.5, moves: 0, layers: [{ kind: "chips" }] },
  ];
  return {
    ...across(78, 6, 0.1, 3), volumes: vols,
    tubes: ([1, -1] as const).map((k) => ({ id: k > 0 ? "vaR" : "vaL", name: k > 0 ? n("the right vertebral artery", "右椎动脉") : n("the left vertebral artery", "左椎动脉"), kind: "artery", pts: T.artery(k), r: 1.45, flow: "artery" as const, critical: true, moves: 0.1 })),
    slits: [w.slit],
    regions: {
      left: { in: "strip", region: (x, y) => Math.max(x + 1.6, y - 20, -12 - y), lo: [-20, -12, -4], hi: [-1.6, 20, 23], name: n("the left side of the C1 arch and C2, out to the lateral mass", "左侧C1后弓与C2椎板、侧块") },
      right: { in: "strip", region: (x, y) => Math.max(1.6 - x, y - 20, -12 - y), lo: [1.6, -12, -4], hi: [20, 20, 23], name: n("the right side of the C1 arch and C2, out to the lateral mass", "右侧C1后弓与C2椎板、侧块") },
      mid: { in: "strip", region: (x, y) => Math.max(Math.abs(x) - 1.6, y - 20, -11 - y), lo: [-1.6, -11, 3], hi: [1.6, 20, 23], name: n("the midline of C1 and C2", "C1、C2中线") },
      raw1: { in: "atlas", region: shave(T.atlas, 9, y1 - 6, 4), lo: [-9, y1 - 4.4, 4], hi: [9, y1 + 5, 16], name: n("the back of the C1 arch, to bleeding bone", "C1后弓背侧，至骨面渗血") },
      raw2: { in: "axis", region: shave(T.axis, 9.6, -7.4, 5.4), lo: [-9.6, -7.4, 5.4], hi: [9.6, 6.4, 19], name: n("the C2 laminae, to bleeding bone", "C2椎板，至骨面渗血") },
      chipsL: { in: "graft", region: bed(-1), lo: [-11.6, -4, 4], hi: [-0.4, 19, 16], name: n("bone chips from C1 to C2 on the left", "左侧C1～C2间植骨") },
      chipsR: { in: "graft", region: bed(1), lo: [0.4, -4, 4], hi: [11.6, 19, 16], name: n("bone chips from C1 to C2 on the right", "右侧C1～C2间植骨") },
    },
    props: [
      { id: "spread", name: n("the self-retaining retractor", "自动撑开器"), model: "spine-retractor", at: [0, 3, TOP - 1], up: [0, 1, 0], size: 52, args: { gap: 38, blade: 20, deep: 18, end: 34 } },
      ...SCREWS.map(screw), rod("L"), rod("R"), ...SCREWS.map(nut), { id: "pull", model: "nothing", at: [0, y1, 6] },
    ],
    spots: { ...Object.fromEntries(SCREWS.flatMap((id) => [[id, W[id].at], [`${id}n`, lv(id) === "C1" ? [seat(id)[0], seat(id)[1], seat(id)[2] + SLIP] as V3 : seat(id)]])), arch: [0, y1, 13 - SLIP], gap: [4, 8, 6], bleed: [12, 6, 4], bed: [0, 6, 9] },
    lo: [-46, -42, -24], hi: [46, 46, 36], drape: { shape: "slot", w: 86, h: 82, z: TOP - 5 }, breathes: [0, 0, 0.25],
  };
}
/** The C-arm. `ap` from behind, `lat` from the side: C1 back over C2, the dens apart from its body, the four screws. */
function film(view: "ap" | "lat", before = false): FieldSpec {
  const up = before ? 0 : SLIP, bones = { C1: union(move(T.atlas, [0, 0, up]), move(T.os, [0, 0, up])), C2: T.axis, C3: T.c3, C4: T.c4 }, at = { ...T.at, C1: [0, y1, up - SLIP] as V3 };
  const s = screen({ ids: ["C1", "C2", "C3", "C4"], at, bones } as unknown as Column, view, { size: 86, at: view === "ap" ? [0, 2, 0] : [0, 2, 0], h: 0.92 }), f = field();
  return {
    ...s, lo: [-50, -60, -50], hi: [50, 50, 50],
    volumes: [s.volumes[0], ...s.volumes.slice(1), { id: "jaw", solid: ellipsoid([0, 60, 8], [46, 34, 40]), lo: [-48, 24, -34], hi: [48, 60, 50], h: 2.2, moves: 0, xray: true, layers: [{ kind: "bone" }], mu: 0.006 }],
    props: before ? [] : (f.props ?? []).filter((p) => SCREWS.includes(p.id) || p.id.startsWith("rod") || p.id.startsWith("nut")).map((p) => ({ ...p, on: undefined, at: p.model === "tulip-screw" && p.id.startsWith("c1") ? [p.at[0], p.at[1], p.at[2] + SLIP] as V3 : p.at, shown: true })),
    spots: { arch: [0, y1, 16 + up - SLIP], dens: [0, 14, -10 + up - SLIP], body: [0, 0, -11], tipC1: mad(W.c1R.to, UP, view === "lat" ? 1 : 0), tipC2: W.c2R.to, tipC1L: W.c1L.to, tipC2L: W.c2L.to, canal: [0, y1, 2], gap: [0, y1 - 2, -15 + up - SLIP] },
  };
}
const place = (id: string): Goal[] => { const w = W[id], [en, zh] = side(id), v = lv(id), vol = v === "C1" ? "atlas" : "axis"; return [
  { do: "drill", at: w.at, to: mad(w.at, w.dir, -LEN[id] * 0.86), r: 1.1, vol, tool: "track-awl", ok: 1.06, beyond: `va${id.slice(-1)}`, say: v === "C1" ? n(`${v}, ${en}: start on the arch below the artery's groove. Line up the dot and turn slowly into the lateral mass`, `${v}${zh}：于后弓椎动脉沟下方进入，圆点居中，缓慢旋入侧块`) : n(`${v}, ${en}: the pedicle is barely wider than the screw. Keep the dot in the middle and go step by step`, `${v}${zh}：椎弓根仅略宽于螺钉，保持圆点居中，逐步推进`) },
  { do: "hold", at: id, tool: "ball-probe", s: 1.3, of: n(`the walls and floor of the ${en} ${v} track: bone all round`, `${v}${zh}钉道四壁与底部：均为骨质`), reads: { label: n("Depth of the track", "钉道深度"), from: 0, to: LEN[id], unit: "mm" } },
  { do: "drill", at: w.at, to: w.to, r: 1.5, vol, prop: id, tool: "driver", beyond: `va${id.slice(-1)}`, of: n(`the ${en} ${v} screw, 3.5 × ${LEN[id]} mm`, `${v}${zh}螺钉（3.5 × ${LEN[id]} mm）`) },
]; };
const mm = (t: { field: { vols: Map<string, { poseGoal: V3 }> } }, v: number): void => void (t.field.vols.get("atlas")!.poseGoal = [0, 0, Math.min(SLIP, v)]);
op({
  num: 100, field, also: { before: () => film("lat", true), lat: () => film("lat"), ap: () => film("ap") },
  steps: {
    exposure: [
      { do: "look", in: "before", spots: ["body", "dens", "gap"], say: n("C-arm, from the side: the dens stands apart from the body of C2, and C1 lies too far forward with it", "C臂侧位：齿突与C2椎体不连，C1随齿突前移") },
      { do: "cut", in: "main", slit: "wound", to: 5, say: n("Cut skin and fat in the midline, from below the skull to C3", "自枕骨下至C3沿后正中线切开皮肤和皮下") },
      { do: "cut", slit: "wound", tool: "bovie", say: n("Stay in the pale midline ligament down to the bone: it hardly bleeds", "沿项韧带切至骨面，此层出血少") },
      { do: "open", slit: "wound", then: (t) => t.field.show("spread") },
      { do: "clear", region: "left", tool: "elevator", share: 0.62, say: n("Strip the left side of C1 and C2. On the arch keep to its lower edge and go out no further than the screw entry point: the artery runs above, and in a small child it lies close to the midline", "骨膜下剥离左侧C1、C2。后弓处保持在下缘，向外不超过进钉点：椎动脉在其上方，幼儿的椎动脉离中线更近") },
      { do: "clear", region: "right", tool: "elevator", share: 0.62, say: n("The same on the right", "右侧同法"), then: (t) => t.clear("mid") }, { do: "seal", tool: "bipolar" },
    ],
    "c1-screws": [...place("c1L"), ...place("c1R")],
    "c2-screws": [...place("c2L"), ...place("c2R")],
    reduction: [
      { do: "place", prop: "rodL", tool: "holder", tol: 4, say: n("Seat the left rod in the C2 screw. It stands clear above C1, which is still too deep", "将左侧棒置入C2钉尾，此时C1仍偏深，棒位于其上方") }, { do: "place", prop: "rodR", tool: "holder", tol: 4 },
      { do: "inflate", prop: "pull", tool: "reducer", label: n("C1 drawn back", "C1后移"), unit: "mm", ok: [4, 5], max: 8, s: 4.5, on: mm, then: (t) => mm(t, SLIP), say: n("With the halo traction held, draw C1 straight back until its screws meet the rods. Slowly", "维持头环牵引，将C1缓慢向后提拉，直至钉尾与棒贴合") },
      ...["c1L", "c1R", "c2L", "c2R"].map((id): Goal => ({ do: "place", prop: `nut${id}`, tool: "driver-hand", tol: 4 })),
      { do: "hold", at: "c1Ln", tool: "torque", s: 1.8, of: n("the four set screws, one after another", "依次拧紧四枚螺母"), reads: { label: n("Torque", "扭矩"), from: 0, to: 3, unit: "N·m", digits: 1 } },
    ],
    "imaging-check": [
      { do: "look", in: "lat", spots: ["body", "dens", "canal"], say: n("From the side: C1 and the dens are back over C2, and the canal is open", "侧位：C1与齿突已复位至C2上方，椎管恢复") },
      { do: "look", spots: ["tipC1", "tipC2"], say: n("The tips of the C1 and C2 screws stay inside the bone in front", "C1、C2钉尖均未穿出前方骨皮质") },
      { do: "look", in: "ap", spots: ["tipC1L", "tipC1", "tipC2L", "tipC2"], say: n("From behind: all four screws lie clear of the canal and of the holes for the arteries", "正位：四枚螺钉均避开椎管及椎动脉孔") },
    ],
    graft: [
      { do: "eat", in: "main", region: "raw1", tool: "small-burr", share: 0.55 }, { do: "eat", region: "raw2", tool: "small-burr", share: 0.5 },
      { do: "pack", region: "chipsL", layer: 0 }, { do: "pack", region: "chipsR", layer: 0 },
    ],
    closure: [
      { do: "wash", ml: 100, at: "bleed", say: n("Wash gently beside the graft", "在植骨旁轻柔冲洗") }, { do: "seal", tool: "bipolar" },
      { do: "stitch", slit: "wound", n: 9, first: (t) => t.field.show("spread", false), say: n("Close muscle, ligament and skin in layers. The fixation now holds the neck: let the traction off, and put the collar on before he is moved", "逐层缝合肌肉、项韧带和皮肤。内固定已稳定颈椎：解除牵引，搬动前戴好颈托") },
    ],
  },
  hazards: { "free-hand-c2": { hurts: ["vaL", "vaR", "dura"], notes: ["off-axis"] } },
  synthetic: ["length of the incision (5 cm)", "which level took which screws: 26 mm at C1 and 22 mm at C2", "entry points and lean of the screws, and 86% of the length opened before each screw", "how far forward C1 lay (4.6 mm) and that it was drawn back with forceps on to rods already seated in C2", "torque of 3 N·m", "sizes of the vertebrae, taken from published CT measurements of small children", "the C-arm pictures", "that the graft was laid as chips on both sides of the midline", "volume of the wash", "that the traction is let off once the screws are locked: the record gives a collar afterwards but not when the halo came off"],
});
