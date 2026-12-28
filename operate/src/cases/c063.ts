/** 063 · A vascular malformation of T7 and its canal: cement into T7 through both pedicles, then the T5 to T8 laminae lifted off and the grey-white tissue freed from the dura. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3 } from "../core/noise.ts";
import { both, box, cut, ellipsoid, grow, rough, union, type Sdf } from "../core/sdf.ts";
import { mad, type V3 } from "../core/vec.ts";
import { addTool } from "../core/tools.ts";
import { addProp } from "../view/props.ts";
import { bar, block, join, put, rod } from "../view/shape.ts";
import { across, back, bony, cling, screen, theca, yellow } from "../fields/spine.ts";
import { gone, seen, thorax } from "../fields/neuro.ts";
import { n, op } from "./book.ts";

addTool("cement-gun", "inflator", "Cement injector", "骨水泥推注器");
/** The screw injector's hose, locked on to a needle: comes up out of the wound and away. */
addProp("cement-line", (r, a) => ({ parts: [{ s: join(rod(r * 2.2, 0, 9, 20), rod(r * 1.5, 9, 13, 18)), m: "white" }, { s: bar(a.along as V3[], r, { seg: 12, rings: 50 }), m: "clear" }, { s: bar(a.along as V3[], r * 0.62, { seg: 10, rings: 50 }), m: "bone" }, { s: put(block(15, 6, 5, 1.4), [0, 0, 5]), m: "blue" }] }));

const C = thorax(["T4", "T5", "T6", "T7", "T8", "T9"], "T7", { bend: 5, scale: 0.97 });
const V = C.v.T7, TOP = 44, Y = 11, bz = -V.cd / 2 - V.d / 2 + 1, by = -V.h * 0.17, bend = (y: number): number => -5 * (y / 62) ** 2;
/** One side's needle: where it enters (upper outer edge of the pedicle), the middle of the pedicle, the back wall, the front quarter. */
const track = (k: -1 | 1): { dir: V3; entry: V3; mid: V3; wall: V3; tip: V3 } => { const lean = 0.19, drop = 0.17, l = Math.hypot(lean, drop, 1), px = V.cw / 2 + V.pw / 2 - 0.1, at = (z: number): V3 => [k * (px + lean * (z + 2)), 0.9 + drop * (z + 2), z]; return { dir: [(k * lean) / l, drop / l, 1 / l], entry: at(12.4), mid: at(-1), wall: at(-V.cd / 2), tip: at(-V.cd / 2 - V.d * 0.74) }; };
const R = track(1), L = track(-1), len = (a: V3, b: V3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sides = <T,>(f: (k: "R" | "L", t: typeof R, s: 1 | -1) => T): T[] => [f("R", R, 1), f("L", L, -1)];
const nm = (k: "R" | "L", en: string, zh: string) => n(`the ${k === "R" ? "right" : "left"} ${en}`, `${k === "R" ? "右" : "左"}侧${zh}`);

const all: Sdf = (x, y, z) => { let d = 1e9; for (const id of C.ids) if (Math.abs(C.at[id][1] - y + 6) < 46) d = Math.min(d, C.bones[id](x, y, z)); return d; };
const allRibs: Sdf = (x, y, z) => { let d = all(x, y, z); for (const id of C.ids) if (Math.abs(C.at[id][1] - y) < 40) d = Math.min(d, C.ribs[id](x, y, z)); return d; };
/** The roof of the canal over two vertebrae, between the joints. */
const lid = (a: string, b: string): Sdf => { const y0 = C.at[b][1] - 40, y1 = C.at[a][1] + 11; return (x, y, z) => Math.max(Math.abs(x) - 8.7 - 0.7 * Math.sin((y - 4) * 0.27) - 0.5 * fbm3(x > 0 ? 1 : 5, y / 4, z / 9, 2), y - y1, y0 - y, 0.6 - z); };
const lidU = lid("T5", "T6"), lidD = lid("T7", "T8");
/** The tissue on the back of the sac, 3.5 cm long, lobed. */
const MASS: V3 = [0.6, 1.5, 5];
const mass = rough(union(ellipsoid(MASS, [7, 17.4, 3.7]), ellipsoid([-2.6, 10, 5.2], [4.6, 7.6, 3.4]), ellipsoid([3.4, -7, 5], [4.7, 8.4, 3.5])), 0.75, 4.2, 5);
const dura = (free: boolean): Sdf => { const s = theca(C, { rx: free ? 6.9 : 6.7, rz: free ? 5.9 : 5.4, z: -0.6, root: 1.9 }); return free ? s : cut(s, grow(mass, 0.15), 1.6); };

function field(deep = false): FieldSpec {
  const w = back({ top: TOP, fat: 7, len: 134, at: [0, Y], w: 156, h: 186, floor: -3, slot: 4, max: 58, h0: 1.95, dome: 5 });
  const ends = union(C.bones.T4, C.bones.T9, C.ribs.T4, C.ribs.T9), up = union(C.bones.T5, C.bones.T6, C.ribs.T5, C.ribs.T6), low = union(C.bones.T7, C.bones.T8, C.ribs.T7, C.ribs.T8);
  const sick: VolSpec["layers"][number] = { kind: "angioma", in: both(grow(C.bones.T7, -1.5), (_x, y) => Math.abs(y + 6) - 19) };
  const lo = (y: number): V3 => [-50, y, -17], hi = (y: number): V3 => [50, y, 38];
  const strip = cling(all, { by: 3.4, wide: 42, bed: (x, y) => bend(y) + 14 - 0.004 * x * x, floor: (x, y) => bend(y) + (Math.abs(x) > 13 ? 2 - (Math.abs(x) - 13) * 0.12 : 7) });
  const zp = (x: number, y: number): number => bend(y) - 11 - 0.010 * Math.max(0, Math.abs(x) - 26) ** 2 + 1.2 * fbm3(x / 7, y / 9, 3, 2);
  const flank = cut((x, y, z) => Math.max(z - zp(x, y) - 10 + 0.012 * Math.max(0, Math.abs(x) - 26) ** 2, zp(x, y) + 3 - z, 12 - Math.abs(x)) * 0.8, grow(allRibs, 0.2));
  const fat = cut(cut((x, y, z) => Math.max((Math.hypot(x / 8.4, (z - bend(y) + 0.4) / 7.4) - 1) * 7.4 + 1.5 * fbm3(x / 3.4, y / 4, z / 3.4, 2) + 0.4, Math.abs(y - Y) - 58), grow(union(dura(false), mass), 0.25)), grow(allRibs, 0.2));
  const drape = { shape: "slot" as const, w: 150, h: 180, z: TOP - 5 };
  if (deep) {
    // through the microscope, after the laminae have come off
    const cutaway = cut(cut(union(up, low), lidU), lidD), lo1: V3 = [-25, -27, -12], hi1: V3 = [25, 34, 20];
    const bond = cut(cut(rough((x, y, z) => { const d = mass(x, y, z); return Math.max(Math.abs(d - 0.8) - 1.3, z - 5.4, -1.5 - z); }, 0.8, 2, 3), grow(mass, 0.12)), grow(dura(false), 0.1));
    return {
      ...across(58, 4, 0.05, 2.5, 0, true), volumes: [
        { ...w.volume, h: 1.8, moves: 0.4 },
        { id: "bones", name: n("the joints of T5 to T8, kept", "保留的T5～T8关节突关节"), solid: cutaway, lo: lo1, hi: hi1, h: 0.58, moves: 0, critical: true, layers: [{ kind: "angioma", in: both(both(grow(union(lidU, lidD), 0.8), grow(all, 1.2)), (_x, y) => Math.abs(y + 5) - 13) }, ...bony([{ kind: "cancellous", in: both(grow(union(lidU, lidD), 0.8), grow(all, 1.2)) }], 1.6)] },
        { id: "far", solid: ends, lo: [-34, -64, -8], hi: [34, 66, 38], h: 1.5, moves: 0, still: true, layers: bony([], 2) },
        { id: "floor", solid: rough((x, y, z) => Math.max(z + 8.6 - 0.004 * Math.max(0, Math.abs(x) - 9) ** 2, -16 - z), 0.9, 6), lo: [-48, -50, -18], hi: [48, 60, -3], h: 1.3, moves: 0.2, still: true, fibre: [0.6, 1, 0], layers: [{ kind: "sleeve", in: (x) => Math.abs(x) - 9 }, { kind: "lobes", in: (x, y) => Math.abs(x) - 17 - 3 * fbm3(y / 6, x / 6, 1, 2) }, { kind: "stripped" }] },
        { id: "strip", solid: cut(strip, (x) => Math.abs(x) - 12.5), lo: [-44, -44, 0], hi: [44, 56, 30], h: 1.3, moves: 0.1, still: true, layers: [{ kind: "stripped" }] },
        { id: "dura", name: n("the dura over the cord", "硬脊膜（内为脊髓）"), solid: dura(false), lo: [-18, -30, -9], hi: [18, 37, 7], h: 0.5, moves: 0.12, beats: 0.06, critical: true, layers: [{ kind: "theca" }] },
        { id: "freed", name: n("the dura, full again", "减压后膨起的硬脊膜"), solid: dura(true), lo: [-18, -30, -9], hi: [18, 37, 7.4], h: 0.5, moves: 0.12, beats: 0.65, critical: true, hidden: true, layers: [{ kind: "theca" }] },
        { id: "fat", solid: cut(fat, (x, y, z) => Math.max(z - 2.8, Math.abs(y - 2) - 25)), lo: [-10, -30, -8], hi: [10, 37, 8], h: 0.62, moves: 0.2, still: true, layers: [{ kind: "lobes" }] },
        { id: "bond", name: n("the web round it, stuck to the dura", "肿物周围与硬膜的粘连"), solid: bond, lo: [-10.5, -19, -2], hi: [11, 22, 6], h: 0.44, moves: 0.15, loose: true, layers: [{ kind: "film" }] },
        { id: "mass", name: n("the grey-white tissue on the dura", "硬膜背侧灰白色组织"), solid: mass, lo: [-9, -18, -1], hi: [11, 21, 11], h: 0.44, moves: 0.2, beats: 0.06, layers: [{ kind: "greywhite" }] },
      ],
      tubes: [
        { id: "feedR", name: n("a tortuous vein at the right edge", "右缘迂曲静脉"), kind: "vein", pts: [[14, 14, -3], [11, 11.6, 1.2], [9.6, 13.4, 3.4], [8.2, 10.4, 4.4], [6.4, 11.6, 6.3], [4.6, 8.6, 7.2], [3, 9.4, 5]], r: (u) => 0.95 - 0.4 * u, flow: "vein", moves: 0.1 },
        { id: "feedL", name: n("a tortuous vein at the left edge", "左缘迂曲静脉"), kind: "vein", pts: [[-14, -5, -3], [-10.6, -3, 0.8], [-9, -5.2, 3], [-7.6, -2.4, 4.2], [-5.8, -4, 6], [-4, -1.4, 7.2], [-2.4, -2.4, 5]], r: (u) => 0.9 - 0.36 * u, flow: "vein", moves: 0.1 },
      ],
      slits: [{ ...w.slit, open: true }],
      regions: {
        webR: { in: "bond", region: (x) => 0.6 - x, lo: [1, -19, -2], hi: [11, 22, 6], name: n("the plane between it and the dura, on the right", "右侧肿物与硬膜的间隙") },
        webL: { in: "bond", region: (x) => x - 0.6, lo: [-10.5, -19, -2], hi: [0, 22, 6], name: n("the plane between it and the dura, on the left", "左侧肿物与硬膜的间隙") },
      },
      margins: [{ id: "whole", in: "mass", region: ellipsoid(MASS, [30, 40, 30]), lo: [-9, -18, -1], hi: [11, 21, 11], width: 0.5, name: n("the whole piece, 3.5 cm long", "完整肿物（长约3.5 cm）"), along: Array.from({ length: 30 }, (_, i): V3 => { const a = (i / 30) * 2 * Math.PI; return [MASS[0] + 5.9 * Math.cos(a), MASS[1] + 15.8 * Math.sin(a), 3.2]; }) }],
      spots: { cap: [0.6, 2, 8.8], topD: [0, 25, 5], lowD: [0, -22, 5], bleed: [9.5, 3, 2], beat: [0, 2, 5.6], fr: [9.4, 12.4, 4.4], fl: [-9.4, -4.2, 3.6] },
      lo: [-50, -52, -20], hi: [50, 62, 46], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.3],
    };
  }
  const needleM = (k: "R" | "L", t: typeof R): PropSpec => ({ id: `needle${k}`, name: nm(k, "needle", "穿刺针"), model: "bone-needle", at: t.mid, dir: t.dir, up: [0, 1, 0], size: 1.5, args: { sink: len(t.entry, t.mid), length: 96 } });
  const line = (k: "R" | "L", t: typeof R, s: 1 | -1): PropSpec => ({ id: `line${k}`, name: nm(k, "injector line", "推注器连接管"), model: "cement-line", at: mad(t.mid, t.dir, 106), dir: t.dir, up: [0, 1, 0], size: 1.9, args: { along: [[0, 0, 12], [s * 6, 8, 26], [s * 30, 30, 30], [s * 62, 62, -30], [s * 74, 110, -64]] as V3[] } });
  return {
    ...across(166, 12, 0.12, Y), volumes: [
      { ...w.volume, moves: 0.5 },
      { id: "ends", name: n("T4 and T9", "T4、T9椎体"), solid: ends, lo: lo(C.at.T9[1] - 34), hi: hi(C.at.T4[1] + 14), h: 1.18, moves: 0, layers: bony([], 1.8) },
      { id: "upper", name: n("T5 and T6", "T5、T6椎体"), solid: up, lo: lo(C.at.T6[1] - 34), hi: hi(C.at.T5[1] + 14), h: 0.98, moves: 0, layers: bony([], 1.7) },
      { id: "lower", name: n("T7 and T8", "T7、T8椎体"), solid: low, lo: lo(C.at.T8[1] - 34), hi: hi(14), h: 0.98, moves: 0, layers: [sick, ...bony([], 1.7)].slice(0, 8) },
      { id: "strip", name: n("the muscle on the laminae", "附着于椎板的肌肉"), solid: strip, lo: [-42, C.at.T9[1] - 14, 0], hi: [42, C.at.T4[1] + 12, 38], h: 1.25, moves: 0.12, loose: true, fibre: [0.35, 1, 0.1], layers: [{ kind: "tendon", in: (x, _y, z) => Math.max(Math.abs(x) - 2.5, 13 - z) }, { kind: "stripped" }] },
      { id: "flavum", name: n("the yellow ligament", "黄韧带"), solid: yellow(C), lo: [-13, C.at.T9[1], -4], hi: [13, C.at.T4[1], 17], h: 0.78, moves: 0.1, layers: [{ kind: "yellow" }] },
      { id: "mass", name: n("the grey-white tissue on the dura", "硬膜背侧灰白色组织"), solid: mass, lo: [-9, -18, -1], hi: [11, 21, 11], h: 0.7, moves: 0.12, layers: [{ kind: "greywhite" }] },
      { id: "dura", name: n("the dura over the cord", "硬脊膜（内为脊髓）"), solid: dura(false), lo: [-18, C.at.T9[1] - 4, -11], hi: [18, C.at.T4[1] + 4, 7], h: 0.78, moves: 0.12, beats: 0.06, critical: true, layers: [{ kind: "theca" }] },
      { id: "freed", name: n("the dura, full again", "减压后膨起的硬脊膜"), solid: dura(true), lo: [-18, C.at.T9[1] - 4, -11], hi: [18, C.at.T4[1] + 4, 7.4], h: 0.78, moves: 0.12, beats: 0.6, critical: true, hidden: true, layers: [{ kind: "theca" }] },
      { id: "fat", solid: fat, lo: [-10, C.at.T9[1] - 2, -10], hi: [10, C.at.T4[1] + 4, 9], h: 1.0, moves: 0.1, still: true, layers: [{ kind: "lobes" }] },
      { id: "flank", solid: flank, lo: [-66, -78, -30], hi: [66, 96, 4], h: 1.9, moves: 0.3, still: true, fibre: [0.6, 1, 0], layers: [{ kind: "stripped" }] },
    ],
    slits: [w.slit],
    regions: {
      left: { in: "strip", region: (x) => x + 2.8, lo: [-39, C.at.T8[1] - 22, 2], hi: [-2.8, C.at.T5[1] + 9, 34], name: n("the left laminae and joints, T5 to T8", "左侧T5～T8椎板与关节突") },
      right: { in: "strip", region: (x) => 2.8 - x, lo: [2.8, C.at.T8[1] - 22, 2], hi: [39, C.at.T5[1] + 9, 34], name: n("the right laminae and joints, T5 to T8", "右侧T5～T8椎板与关节突") },
      mid: { in: "strip", region: box([0, -4, 21], [2.7, 52, 26]), lo: [-2.7, -56, 3], hi: [2.7, 48, 38], name: n("the ligaments between the spinous processes", "棘上及棘间韧带") },
      roofU: { in: "flavum", region: (x, y) => Math.max(Math.abs(x) - 9.4, 9 - y), lo: [-9.4, 9, -2], hi: [9.4, C.at.T5[1] + 4, 17] }, roofD: { in: "flavum", region: (x, y) => Math.max(Math.abs(x) - 9.4, y - 9.5), lo: [-9.4, C.at.T9[1] + 2, -2], hi: [9.4, 9.5, 17] },
      restU: { in: "strip", region: (x, y) => Math.max(Math.abs(x) - 9, 0 - y), lo: [-9, 0, 2], hi: [9, C.at.T5[1] + 6, 38] }, restD: { in: "strip", region: (x, y) => Math.max(Math.abs(x) - 9, y - 6), lo: [-9, C.at.T8[1] - 26, 2], hi: [9, 6, 38] },
    },
    margins: [
      { id: "archU", in: "upper", region: lidU, lo: [-11, C.at.T6[1] - 34, 3], hi: [11, C.at.T5[1] + 13, 38], width: 1.8, name: n("the T5 and T6 spinous processes with both laminae", "T5、T6棘突及双侧椎板") },
      { id: "archD", in: "lower", region: lidD, lo: [-11, C.at.T8[1] - 34, 3], hi: [11, 13, 38], width: 1.8, name: n("the T7 and T8 spinous processes with both laminae", "T7、T8棘突及双侧椎板") },
    ],
    props: [
      { id: "spread", name: n("the self-retaining retractor", "自动撑开器"), model: "spine-retractor", at: [0, Y, TOP - 1], up: [0, 1, 0], size: 140, args: { gap: 59, blade: 42, deep: 28, end: 80 } },
      ...sides(needleM), ...sides(line),
    ],
    spots: { cap: [0, 2, 10], bleed: [9, -6, 6], bed: [0, 4, 6], gripR: mad(R.mid, R.dir, 60), gripL: mad(L.mid, L.dir, 60), facetR: [12, C.at.T6[1] - 12, 11], facetL: [-12, C.at.T7[1] - 12, 11] },
    lo: [-72, -76, -30], hi: [72, 100, 50], drape, breathes: [0, 0, 0.5],
  };
}
/** The C-arm. T7 shows the upright bars of a haemangioma. */
function arm(view: "ap" | "lat"): FieldSpec {
  const inside: Sdf = grow(both(C.bones.T7, box([0, by, bz], [V.w / 2 + 1, V.h / 2, V.d / 2])), -1.6);
  const bars: Sdf = (x, y, z) => Math.max(inside(x, y, z), 1.35 - 2.4 * Math.abs(Math.sin((view === "ap" ? x : z) * 0.86 + 0.3 * Math.sin(y * 0.35 + (view === "ap" ? x : z) * 0.3) + 0.9 * fbm3(x / 9, y / 22, z / 9, 2))) + 0.9 * fbm3(x / 3, y / 3, z / 3, 2));
  const s = screen(C, view, { size: 132, at: view === "ap" ? [0, 0, 0] : [0, 0, -8], h: 1.4, more: [
    { id: "pale", solid: inside, lo: [-17, -15, bz - 16], hi: [17, 11, bz + 15], h: 0.95, moves: 0, xray: true, layers: [{ kind: "marrow" }], mu: -0.007 },
    { id: "bars", solid: bars, lo: [-17, -15, bz - 16], hi: [17, 11, bz + 15], h: 0.62, moves: 0, xray: true, layers: [{ kind: "bone" }], mu: 0.026 },
  ] });
  const part = (id: string, k: "R" | "L", t: typeof R, a: V3, b: V3): PropSpec => ({ id: `${id}${k}`, name: nm(k, "needle", "穿刺针"), model: "bone-needle", at: b, dir: t.dir, up: [0, 1, 0], size: 1.5, args: { sink: len(a, b), length: 96, open: false } });
  const cloud = (id: string, k: "R" | "L", t: typeof R, by0: number, size: number, seed: number): PropSpec => ({ id: `${id}${k}`, name: nm(k, "cement", "骨水泥"), model: "cement-cloud", at: mad(t.tip, t.dir, by0), up: [0, 1, 0], size, args: { seed, shape: [0.9, 0.95, 1.2] as V3 } });
  return {
    ...s,
    props: [
      { id: "marker", name: n("the marker on the right T7 pedicle", "定位针（右侧T7椎弓根）"), model: "wire", at: mad(R.entry, R.dir, 0), dir: [0.62, 0.3, 0.72], size: 1, args: { length: 2, out: 80 } },
      ...sides((k, t) => part("mid", k, t, t.entry, t.mid)), ...sides((k, t) => part("tip", k, t, t.mid, t.tip)),
      ...sides((k, t) => cloud("cem", k, t, -0.5, 6.9, k === "R" ? 2 : 7)), ...sides((k, t) => cloud("more", k, t, 4.5, 7.8, k === "R" ? 11 : 4)),
    ],
    spots: { t9: [0, C.at.T9[1] + by, bz], t8: [0, C.at.T8[1] + by, bz], t7: [0, by, bz], medR: [V.cw / 2 - 1.2, 0, 0], medL: [-V.cw / 2 + 1.2, 0, 0], tipR: R.tip, canal: [0, by + 2, -1], front: [0, by, bz - V.d / 2 - 2], both: [0, by, bz - 6] },
  };
}
const feed = (k: "R" | "L"): Goal[] => { const f = `feed${k}`; return [
  { do: "hold", at: k === "R" ? "fr" : "fl", tool: "bipolar", s: 1.4, then: (t) => { t.field.close(f, 0.3, "burnt"); t.field.close(f, 0.62, "burnt"); }, of: n(`the tortuous vein at the ${k === "R" ? "right" : "left"} edge: coagulate it`, `${k === "R" ? "右" : "左"}缘迂曲静脉：双极电凝`) },
  { do: "divide", tube: f, at: 0.46, tool: "microscissors", say: n("Cut it between the coagulated ends", "于电凝处剪断") },
]; };
op({
  num: 63, field: () => field(), also: { ap: () => arm("ap"), lat: () => arm("lat"), micro: () => field(true) },
  steps: {
    exposure: [
      { do: "cut", slit: "wound", to: 7, say: n("Cut skin and fat in the midline over T5 to T8. A slow stroke cuts deeper", "沿后正中线切开T5～T8皮肤和皮下脂肪。刀走得越慢，切得越深") },
      { do: "cut", slit: "wound", tool: "bovie", say: n("Go on through the fascia to the tips of the spinous processes", "切开深筋膜至棘突尖"), then: (t) => t.body.lose(40) },
      { do: "open", slit: "wound", then: (t) => t.field.show("spread") },
      { do: "clear", region: "left", tool: "elevator", share: 0.7, say: n("Strip the left side close to the bone, spinous process, lamina, then joint", "紧贴骨面剥离左侧：棘突、椎板至关节突") },
      { do: "clear", region: "right", tool: "elevator", share: 0.7, say: n("Strip the right side in the same way", "同法剥离右侧"), then: (t) => t.body.lose(60) },
      { do: "seal" },
    ],
    "level-check": [
      { do: "place", in: "ap", prop: "marker", tool: "holder", say: n("On the C-arm: bring the marker to the right T7 pedicle", "C臂透视：将定位针对准右侧T7椎弓根") },
      { do: "look", spots: ["t9", "t8", "t7"], say: n("Count up from T9. T7 has the upright bars of a haemangioma, as on the scans. Save the picture", "自T9向上计数：T7可见血管瘤的栅栏状骨纹，与术前影像一致，保存图像"), then: (t) => gone(t, "marker") },
    ],
    "pedicle-puncture": [
      { do: "drill", in: "main", at: R.entry, to: R.mid, r: 1.6, vol: "lower", prop: "needleR", tool: "cannula", say: n("Right T7: enter at the upper outer edge of the pedicle, line up the dot, and stop half way down the pedicle", "右侧T7：于椎弓根外上缘进针，圆点居中，至椎弓根中部停止") },
      { do: "drill", at: L.entry, to: L.mid, r: 1.6, vol: "lower", prop: "needleL", tool: "cannula", say: n("The same on the left", "左侧同法") },
      { do: "look", in: "ap", spots: ["medR", "medL"], first: (t) => seen(t, ["midR", "midL"]), say: n("From behind: both tips lie outside the inner wall of the pedicle. Now it is safe to go on", "正位：两侧针尖均在椎弓根内侧壁外侧，可继续进针") },
      { do: "drill", in: "lat", at: R.mid, to: R.tip, r: 1.5, prop: "tipR", tool: "cannula", first: (t) => seen(t, ["midR", "midL"]), then: (t) => gone(t, "midR"), say: n("From the side: go on to the front quarter of the body and stop", "侧位：进针至椎体前1/4即停") },
      { do: "drill", at: L.mid, to: L.tip, r: 1.5, prop: "tipL", tool: "cannula", then: (t) => gone(t, "midL"), say: n("Then the left needle, to the same depth", "左侧针进至同样深度") },
      { do: "hold", in: "main", at: "gripR", tool: "stylet", s: 1.2, of: n("the stylet of the right needle: draw it out", "拔出右侧针芯") }, { do: "hold", at: "gripL", tool: "stylet", s: 1.2, of: n("the stylet of the left needle: draw it out", "拔出左侧针芯") },
    ],
    cement: [
      { do: "press", label: n("Tell the anaesthetist: cement is going in now", "告知麻醉医生：即将注入骨水泥"), cue: "click", then: (t) => t.body.cement() },
      { do: "place", prop: "lineR", tool: "hand", tol: 5, say: n("Lock the injector on to the right needle", "将骨水泥推注器连接右侧穿刺针") },
      { do: "inflate", in: "lat", prop: "cemR", tool: "cement-gun", label: n("Cement, right side", "右侧骨水泥"), unit: "mL", ok: [0.8, 1], max: 3, s: 5, first: (t) => t.field.show("cemR"), say: n("Push slowly and watch it spread. Stop in the green", "缓慢推注，观察弥散，到绿色区停手") },
      { do: "look", spots: ["canal", "front"], say: n("Look before you go on: nothing behind the back wall, nothing in the veins in front", "继续前先观察：椎体后缘及前方静脉均无渗漏") },
      { do: "inflate", prop: "moreR", tool: "cement-gun", label: n("Cement, right side, more", "右侧继续注入"), unit: "mL", ok: [0.8, 1], max: 3, s: 5, first: (t) => t.field.show("moreR"), say: n("A little more on the right, as slowly", "右侧再缓慢注入少量") },
      { do: "place", in: "main", prop: "lineL", tool: "hand", tol: 5, first: (t) => gone(t, "lineR"), say: n("Move the injector to the left needle", "将骨水泥推注器改接左侧穿刺针") },
      { do: "inflate", in: "lat", prop: "cemL", tool: "cement-gun", label: n("Cement, left side", "左侧骨水泥"), unit: "mL", ok: [0.8, 1], max: 3, s: 5, first: (t) => t.field.show("cemL"), say: n("The same on the left, slowly", "左侧同法缓慢注入") },
      { do: "inflate", prop: "moreL", tool: "cement-gun", label: n("Cement, left side, more", "左侧继续注入"), unit: "mL", ok: [0.8, 1], max: 3, s: 5, first: (t) => t.field.show("moreL"), say: n("The last of it: 3.5 mL in all from both sides", "注完最后部分：双侧共3.5 mL") },
      { do: "look", in: "ap", spots: ["both", "medR", "medL"], first: (t) => { gone(t, "midR", "midL"); seen(t, ["tipR", "tipL", "cemR", "cemL", "moreR", "moreL"]); }, say: n("From behind: cement in both halves of T7, the canal clear", "正位：T7两侧均有骨水泥充填，椎管内无渗漏") },
      { do: "hold", in: "main", at: "gripR", tool: "grasper", s: 1.4, first: (t) => gone(t, "lineL"), of: n("the right needle: turn it and draw it out", "右侧穿刺针：旋转退出"), then: (t) => gone(t, "needleR") }, { do: "hold", at: "gripL", tool: "grasper", s: 1.4, of: n("the left needle: turn it and draw it out", "左侧穿刺针：旋转退出"), then: (t) => gone(t, "needleL") },
    ],
    laminectomy: [
      { do: "clear", region: "mid", tool: "bovie", share: 0.55, say: n("Divide the ligaments between the spinous processes, T4 to T9", "切断T4～T9棘上及棘间韧带") },
      { do: "sep", margin: "archU", tool: "thinning-burr", share: 0.84, say: n("Burr a groove down each side of the T5 and T6 laminae, just inside the joints. Put nothing under the bone", "用磨钻沿T5、T6椎板两侧、关节突内侧磨槽，勿将器械伸入椎板下方") },
      { do: "take", margin: "archU", tool: "clamp-forceps", then: (t) => { t.clear("roofU"); t.clear("restU"); t.body.lose(110); }, say: n("Lift T5 and T6 off in one piece, straight up", "垂直向上，整块提起T5、T6棘突与椎板") },
      { do: "sep", margin: "archD", tool: "thinning-burr", share: 0.84, say: n("The same at T7 and T8. This bone is full of vessels", "T7、T8同法磨槽，此处骨质血供丰富") },
      { do: "take", margin: "archD", tool: "clamp-forceps", then: (t) => { t.clear("roofD"); t.clear("restD"); t.body.lose(130); }, say: n("Lift T7 and T8 off slowly. Grey-white tissue clings to their underside", "缓慢提起T7、T8棘突与椎板，其下方有灰白色组织粘连") },
      { do: "seal", tool: "bipolar" },
    ],
    "epidural-mass": [
      { do: "look", in: "micro", spots: ["topD", "cap", "lowD"], say: n("Under magnification: grey-white tissue 3.5 cm long lies on the sac and flattens it. The dura does not beat", "放大视野下：硬膜囊背侧灰白色组织长约3.5 cm，硬膜受压、搏动消失") },
      ...feed("R"), ...feed("L"),
      { do: "clear", region: "webR", tool: "micro-dissector", share: 0.6, say: n("Work along the right edge with the fine dissector, away from the cord", "用显微剥离子沿右缘分离，方向背离脊髓") },
      { do: "clear", region: "webL", tool: "micro-dissector", share: 0.6, say: n("Then the left edge", "再分离左缘") },
      { do: "sep", margin: "whole", tool: "microscissors", share: 0.62, say: n("Cut the last strands under it, all the way round", "剪断其下方残余粘连，环周游离") },
      { do: "take", margin: "whole", tool: "forceps", then: (t) => { t.field.show("dura", false); t.field.show("freed"); t.field.show("bond", false); t.field.trim("feedR", 0.46, 1); t.field.trim("feedL", 0.46, 1); t.body.lose(180); t.body.give(200, true); }, say: n("Lift it out whole, for histology", "完整取出，送病理") },
      { do: "look", spots: ["beat"], s: 1.4, say: n("The dura fills and beats again", "硬膜囊膨起，恢复搏动") },
    ],
    closure: [
      { do: "seal", tool: "bipolar" },
      { do: "wash", in: "main", ml: 1000, at: "bed", first: (t) => { t.field.show("mass", false); t.field.show("dura", false); t.field.show("freed"); } },
      { do: "stitch", slit: "wound", n: 11, first: (t) => t.field.show("spread", false), say: n("Close muscle, fascia, fat and skin in layers", "逐层缝合肌肉、筋膜、皮下和皮肤") },
    ],
  },
  hazards: { "fast-cement": { notes: ["overpressure"] }, "punch-under-lamina": { hurts: ["dura"] } },
  synthetic: ["length of the incision (13 cm)", "marker on the right T7 pedicle for the level check", "size and lean of the needles (3 mm wide, 11° inwards)", "split of the 3.5 mL of cement into four slow pushes, and that the injector was moved from one needle to the other", "that the laminae came off in two pieces after burred grooves on both sides", "two veins at the edges of the epidural tissue", "width and thickness of the epidural tissue (only its length is recorded)", "sizes of the vertebrae", "how the blood loss of about 600 mL is shared out over the steps", "volume of the wash and the layers of the closure", "magnified view for freeing the epidural tissue"],
});
