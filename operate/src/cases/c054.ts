/** 054 · Two-portal endoscopy at L5/S1 on the right: a window in the laminae, the S1 root eased off a gas cyst, bubbles in the water. */
import type { FieldSpec, SlitSpec, VolSpec } from "../core/field.ts";
import { fbm3 } from "../core/noise.ts";
import { blend, both, box, cut, ellipsoid, grow, move, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { mad, type V3 } from "../core/vec.ts";
import { back, bony, cling, column, sacrum, screen, upright, yellow } from "../fields/spine.ts";
import { n, op } from "./book.ts";

const C0 = column(["L4", "L5", "S1"], "L5", { scale: 0.96 }), S1 = C0.at.S1;
const C: typeof C0 = { ...C0, bones: { ...C0.bones, S1: union(C0.bones.S1, move(cut(sacrum(C0.v.S1), (x, y, z) => Math.hypot(x / (C0.v.S1.cw / 2), z / (C0.v.S1.cd / 2)) * 7 - 7), S1)) } };
const TOP = 52, BASE: V3 = [13.4, -13, 12];
/** The two cuts: 1.5 cm above and below the crossing of the lines. The lower one is for the scope, the upper one for the instruments. */
const UP: V3 = [BASE[0], BASE[1] + 15, TOP], LOW: V3 = [BASE[0], BASE[1] - 15, TOP];
const yS = S1[1], ROOT: V3[] = [[3.4, 4, 0.6], [5.4, yS + 25, 0.4], [7.8, yS + 14, 0.4], [9.8, yS + 5, -0.2], [12, yS - 5, -1.6], [15, yS - 17, -4]];
const CYST: V3 = [13.7, yS + 7.6, -3.4], cystShape = rough(ellipsoid(CYST, [3.6, 4.2, 3.5]), 0.25, 2.4, 2);

function skin(): FieldSpec {
  const w = back({ top: TOP, fat: 15, len: 40, w: 124, h: 96, floor: 6, slot: 0, roof: 6.5, h0: 1.25, dome: 5, at: [0, BASE[1]] });
  const cutAt = (id: string, name: [string, string], p: V3, len: number): SlitSpec => ({ id, name: n(...name), path: [-1, 0, 1].map((k): V3 => [p[0] + (k * len) / 2, p[1], w.skin(p[0] + (k * len) / 2, p[1])]), out: [0, 0, 1], depth: 20, max: len * 0.62, in: ["wall"], spring: 0.4, thread: "nylon" });
  const line = (a: V3, b: V3): V3[] => Array.from({ length: 9 }, (_, i): V3 => { const x = a[0] + ((b[0] - a[0]) * i) / 8, y = a[1] + ((b[1] - a[1]) * i) / 8; return [x, y, w.skin(x, y) + 0.5]; });
  const lines = (id: string, name: [string, string], a: V3, b: V3) => ({ id, name: n(...name), model: "ink", at: [0, 0, 0] as V3, up: [0, 1, 0] as V3, size: 0.55, args: { along: line(a, b) } });
  const lean = (p: V3, k: number): V3 => { const d: V3 = [0.10, k * 0.34, 1], l = Math.hypot(...d); return [d[0] / l, d[1] / l, d[2] / l]; };
  const port = (id: string, name: [string, string], p: V3, k: number, model: string, size: number, args: Record<string, number | boolean>) => ({ id, name: n(...name), model, at: mad([p[0], p[1], w.skin(p[0], p[1])], lean(p, k), -26) as V3, dir: lean(p, k), up: [0, k, 0] as V3, size, args });
  return {
    ...upright(98, TOP - 4, 0.08, [6, BASE[1]]), volumes: [{ ...w.volume, name: n("the skin and muscle over L5/S1", "L5/S1后方皮肤与肌肉") }],
    slits: [cutAt("low", ["the lower, viewing cut (5 mm)", "下方观察孔切口（5 mm）"], LOW, 5.5), cutAt("up", ["the upper, working cut (8 mm)", "上方工作孔切口（8 mm）"], UP, 8)],
    props: [
      lines("inkH", ["the line across, at the base of the L5 spinous process", "横线：L5椎板与棘突根部交界处"], [-6, BASE[1], 0], [32, BASE[1], 0]), lines("inkV", ["the line down the inner borders of the pedicles", "竖线：上下椎弓根内缘连线"], [BASE[0], BASE[1] + 25, 0], [BASE[0], BASE[1] - 25, 0]),
      port("dilL", ["the dilator in the lower cut", "下方切口扩张管"], LOW, -1, "dilator", 2.6, { length: 62 }), port("dilU", ["the dilators in the upper cut", "上方切口逐级扩张管"], UP, 1, "dilator", 3.9, { length: 62 }),
      port("scope", ["the endoscope in its sheath", "内镜与镜鞘"], LOW, -1, "sheath", 2.7, { length: 52 }), port("work", ["the working cannula", "工作套管"], UP, 1, "sheath", 4, { length: 40, tap: false }),
    ],
    spots: { cross: [BASE[0], BASE[1], TOP], high: [BASE[0], BASE[1] + 20, TOP], lowS: LOW, upS: UP, bleed: UP },
    lo: [-64, BASE[1] - 50, 2], hi: [64, BASE[1] + 50, 60], drape: { shape: "slot", w: 112, h: 76, z: TOP - 5 }, breathes: [0, 0, 0.7],
  };
}
/** Under water, through the lower portal: the head is at the top of the picture. */
function inside(): FieldSpec {
  const all: Sdf = (x, y, z) => { let d = 1e9; for (const id of C.ids) if (Math.abs(C.at[id][1] - y) < 56) d = Math.min(d, C.bones[id](x, y, z)); return d; };
  const flav = yellow(C, ["L5"], 3.6), sac = rough((x, y, z) => { const k = 8.4 - 0.035 * (20 - y), q = Math.hypot((x + 1.2) / k, (z + 0.2) / 5.6); return Math.max((q - 1) * 5.6 * 0.9, Math.abs(y + 24) - 46); }, 0.12, 5, 3), rootS = rough(tube(ROOT, (u) => 2.7 + 0.5 * Math.sin(u * 3)), 0.1, 3, 1);
  const winA = rough(box([6.4, -13.2, 14], [6.2, 6.6, 13], 3), 0.7, 3, 4), winB = rough(box([11.2, yS + 7, 12], [7.4, 7.6, 13], 3), 0.7, 3, 7);
  const cover = cling(all, { by: 2.6, wide: 40, bed: (x) => 14 - 0.006 * x * x, floor: (x) => (Math.abs(x) > 14 ? 1 : 6) });
  const room = ellipsoid([11, -23, 30], [27, 31, 27]), cave: Sdf = rough((x, y, z) => Math.max(-room(x, y, z), room(x, y, z) - 5, z - 52) * 0.95, 1.4, 6, 5);
  const web1 = cut(cut(rough(blend(3, grow(cystShape, 1.6), ellipsoid([12.6, yS + 13, -2.2], [3.4, 5, 2.6]), ellipsoid([14.6, yS + 0.5, -2.6], [2.4, 4, 2.4])), 0.9, 2.2, 6), grow(cystShape, 0.2)), grow(union(sac, rootS), 0.15));
  const fat = cut(rough(both((x, y, z) => Math.hypot((x - 8) / 9.5, (z - 3.4) / 4.4) * 4.4 - 4.4, (_x, y) => Math.abs(y - yS - 12) - 17), 1.5, 3.4, 8), grow(union(sac, rootS, flav), 0.2));
  const floor = rough(cut((x, y, z) => Math.max(z + 7.6, -13 - z, Math.abs(x) - 26, Math.abs(y + 26) - 40), grow(cystShape, 0.3)), 0.4, 4);
  const lo: V3 = [-8, -62, -10], hi: V3 = [36, 8, 28];
  const vols: VolSpec[] = [
    { id: "bones", name: n("the L5 and S1 laminae", "L5、S1椎板"), solid: cut(all, rough(ellipsoid([13.4, yS + 7.6, -1.6], [5, 5.8, 5.4]), 0.3, 3, 9)), lo, hi, h: 0.6, moves: 0, layers: bony([], 1.7) },
    { id: "cave", solid: cut(cut(cave, grow(all, 0.4)), box([2, -24, 0], [21, 34, 11], 4)), lo: [-22, -60, 0], hi: [44, 14, 54], h: 1.5, moves: 0.5, still: true, fibre: [0.2, 1, 0], layers: [{ kind: "stripped" }] },
    { id: "cover", name: n("the soft tissue on the laminae", "椎板表面软组织"), solid: cut(cover, (x) => x + 8), lo: [-8, -58, 0], hi: [38, 6, 28], h: 0.85, moves: 0.3, loose: true, fibre: [0.3, 1, 0], layers: [{ kind: "lobes", in: (x, y, z) => fbm3(x / 6, y / 8, z / 6, 2) * 6 + 0.4 }, { kind: "stripped" }] },
    { id: "flavum", name: n("the right yellow ligament", "右侧黄韧带"), solid: flav, lo: [-14, -42, -3], hi: [16, -4, 15], h: 0.5, moves: 0.1, layers: [{ kind: "yellow" }] },
    { id: "fat", name: n("the epidural fat", "硬膜外脂肪"), solid: cut(fat, grow(all, 0.2)), lo: [-3, -44, -3], hi: [19, -4, 9], h: 0.5, moves: 0.5, loose: true, layers: [{ kind: "lobes" }] },
    { id: "sac", name: n("the dural sac", "硬膜囊"), solid: cut(sac, grow(rootS, -0.6)), lo: [-11, -62, -8], hi: [9, 8, 7], h: 0.6, moves: 0.3, beats: 0.3, critical: true, layers: [{ kind: "theca" }] },
    { id: "root", name: n("the right S1 root", "右侧S1神经根"), solid: rootS, lo: [-1, yS - 22, -8], hi: [19, 6, 5], h: 0.42, moves: 0.6, critical: true, fibre: [0.3, -1, 0], layers: [{ kind: "sleeve" }] },
    { id: "webs", name: n("the inflamed tissue round the cyst", "囊肿周围增生组织"), solid: cut(web1, grow(all, 0.1)), lo: [7, yS - 7, -10], hi: [20, yS + 19, 4], h: 0.36, moves: 0.5, loose: true, layers: [{ kind: "granulation" }] },
    { id: "cyst", name: n("the gas cyst", "气体囊肿"), solid: cystShape, lo: [9.4, yS + 2.6, -7.8], hi: [18.2, yS + 12.6, 1.2], h: 0.28, moves: 0.5, layers: [{ kind: "web", to: 0.7 }, { kind: "cyst" }] },
    { id: "floor", name: n("the back of the disc and the S1 body", "椎间盘后缘与S1椎体后壁"), solid: floor, lo: [-26, -66, -14], hi: [26, 14, -6], h: 0.9, moves: 0.1, still: true, layers: [{ kind: "annulus" }] },
  ];
  const ring = Array.from({ length: 14 }, (_, i): V3 => { const a = (i / 14) * 2 * Math.PI; return [CYST[0] + 3 * Math.cos(a), CYST[1] + 3.7 * Math.sin(a), CYST[2] + 0.4]; });
  return {
    view: "scope", size: 42, camera: { at: [18, yS + 3, 48], target: [10.4, yS + 11.5, 3], up: [0, 1, 0], fov: 50 }, down: [0, 0, -1],
    volumes: vols,
    regions: {
      cover: { in: "cover", region: (x, y) => Math.max(2.5 - x, x - 27, Math.abs(y - yS - 13) - 23), lo: [2.5, yS - 9, 1], hi: [27, 0, 26], name: n("the lower edge of the L5 lamina and the top of S1", "L5椎板下缘与S1椎板上缘") },
      winA: { in: "bones", region: winA, lo: [-0.6, -21, 1], hi: [13.4, -6, 24], name: n("the lower edge of the right L5 lamina", "右侧L5椎板下缘") },
      winB: { in: "bones", region: winB, lo: [3.2, yS - 1.4, 0.5], hi: [19.4, yS + 15.4, 20], name: n("the upper edge of the right S1 lamina, inside the pedicle", "右侧S1椎板上缘（椎弓根内侧）") },
      flavum: { in: "flavum", region: (x) => 0.6 - x, lo: [0.6, -41, -3], hi: [16, -5, 15], name: n("the right yellow ligament", "右侧黄韧带") },
      fat: { in: "fat", region: (x) => -3 - x, lo: [-3, -43, -3], hi: [19, -5, 9], name: n("the S1 root, clear of fat", "清除脂肪后的S1神经根") },
      webs: { in: "webs", region: () => -1, lo: [7, yS - 7, -10], hi: [20, yS + 19, 4], name: n("the cyst, freed from the root", "与神经根分离后的囊肿") },
    },
    margins: [{ id: "cystcut", in: "cyst", region: (x, y, z) => sphere(CYST, 9)(x, y, z), lo: [9, yS + 2, -8], hi: [18.4, yS + 13, 1.4], width: 0.4, along: ring, name: n("the cyst", "囊肿") }],
    props: [{ id: "bubbles", name: n("gas bubbles in the water", "水中气泡"), model: "bubbles", at: [14.6, yS + 8, 0.4], dir: [0.1, 0.25, 1], up: [0, 1, 0], size: 4.2 }],
    spots: { root: [9.2, yS + 7, 2.6], shoulder: [7.6, yS + 15, 3], cyst: [14.4, yS + 7.4, 0], bed: [13.6, yS + 5, -6], bleed: [15, yS + 9, 0] },
    lo: [-22, -66, -14], hi: [44, 14, 52], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.25],
  };
}
const level = (): FieldSpec => ({ ...screen(C, "ap", { size: 150, at: [0, -18, 0], h: 1.5 }), props: [{ id: "needle", name: n("the marker, where the L5 lamina meets the base of its spinous process", "标记针（L5椎板与棘突根部交界处）"), model: "wire", at: [BASE[0], BASE[1], 24], dir: [0.6, 0.1, 0.8], up: [0, 1, 0], size: 0.9, args: { length: 2, out: 70 } }], spots: { ped5: [C.v.L5.cw / 2 + 1, 0, 0], ped1: [C.v.S1.cw / 2 + 1, yS, 0], disc: [0, yS + 15, 0] } });

op({
  num: 54, field: skin, also: { level, inside },
  steps: {
    mark: [
      { do: "place", in: "level", prop: "needle", tool: "holder", say: n("On the C-arm: bring the marker to the place where the right L5 lamina meets the base of the spinous process", "C臂透视：将标记针对准右侧L5椎板与棘突根部交界处") },
      { do: "look", spots: ["ped5", "ped1"], say: n("Find the inner borders of the L5 and S1 pedicles: they give the upright line", "确认L5、S1椎弓根内缘，据此画竖线") },
      { do: "hold", in: "main", at: "cross", tool: "pen", s: 1.2, of: n("the line across", "横线"), then: (t) => t.field.show("inkH") }, { do: "hold", at: "high", tool: "pen", s: 1.2, of: n("the upright line. The cuts lie 1.5 cm above and below the crossing", "竖线。切口位于交点上、下各1.5 cm"), then: (t) => t.field.show("inkV") },
    ],
    portals: [
      { do: "cut", slit: "low" }, { do: "cut", slit: "up" },
      { do: "place", prop: "dilL", tool: "holder", tol: 4 }, { do: "place", prop: "dilU", tool: "holder", tol: 4, say: n("Pass the dilators, one over another, down to the lamina", "逐级置入扩张管，直达椎板") },
      { do: "place", prop: "scope", tool: "holder", tol: 4, first: (t) => t.field.show("dilL", false) }, { do: "place", prop: "work", tool: "holder", tol: 4, first: (t) => t.field.show("dilU", false) },
      { do: "dial", label: n("irrigation pressure, with a free outflow", "灌注压力（保持出水通畅）"), unit: "mmHg", min: 10, max: 100, step: 5, start: 60, ok: [20, 40] },
    ],
    "clear-lamina": [
      { do: "clear", in: "inside", region: "cover", tool: "rf-wand", share: 0.45, say: n("Under water: sweep the soft tissue off the laminae with the radiofrequency probe", "水下用射频电极清理椎板表面软组织") },
      { do: "eat", region: "cover", tool: "pituitary", share: 0.65, say: n("Pick the loosened shreds off the bone with the pituitary rongeur", "用髓核钳夹除椎板表面残余软组织") },
      { do: "seal", tool: "rf-seal" },
    ],
    laminotomy: [
      { do: "eat", region: "winA", tool: "kerrison", share: 0.62, say: n("Kerrison punch: bite away the lower edge of the right L5 lamina", "椎板咬骨钳咬除右侧L5椎板下缘") },
      { do: "eat", region: "winB", tool: "kerrison", share: 0.62, say: n("Then part of the S1 lamina, because the cyst lies below its upper endplate", "再咬除部分S1椎板，因囊肿位于S1上终板下方") },
    ],
    flavum: [
      { do: "eat", region: "flavum", tool: "kerrison", share: 0.68 }, { do: "clear", region: "fat", tool: "micro-dissector", share: 0.6 },
      { do: "look", spots: ["shoulder", "root", "cyst"], say: n("There is the S1 root. Beside it, deeper, lies the cyst in a cuff of inflamed tissue", "显露S1神经根，其腹侧旁可见囊肿，周围为增生组织") },
    ],
    separate: [{ do: "clear", region: "webs", tool: "nerve-hook", share: 0.6, first: (t) => { const p = t.field.props.get("bubbles")!; p.shown = 1; p.phase = 0; p.goalPhase = 1; }, say: n("Ease the root off the inflamed tissue with the nerve hook, gently. Bubbles rise round the cyst", "用神经钩轻柔分离神经根与增生组织，囊肿周围可见气泡逸出"), then: (t) => t.field.show("bubbles", false) }],
    "remove-cyst": [
      { do: "sep", margin: "cystcut", tool: "microscissors", share: 0.35, say: n("Cut the cyst free at its base", "沿基底部游离囊肿") }, { do: "take", margin: "cystcut", tool: "grasper", say: n("Take the cyst out for histology", "取出囊肿，送病理") },
    ],
    haemostasis: [
      { do: "seal", tool: "rf-seal" },
      { do: "dial", label: n("irrigation pressure turned down, to look for hidden bleeding", "降低灌注压力，检查隐匿出血"), unit: "mmHg", min: 0, max: 60, step: 5, start: 30, ok: [0, 10] },
      { do: "look", spots: ["root", "shoulder"], say: n("With the pressure down nothing bleeds, and the dura is whole", "降压后无活动性出血，硬膜完整") },
      { do: "hold", at: "root", tool: "nerve-hook", s: 1.8, of: n("the S1 root: is it slack?", "S1神经根：是否松弛"), reads: { label: n("Root moves", "神经根活动度"), from: 1, to: 6, unit: "mm" } },
    ],
    closure: [
      { do: "dial", in: "main", label: n("irrigation turned off", "关闭灌注，压力降至"), unit: "mmHg", min: 0, max: 60, step: 5, start: 10, ok: [0, 0] },
      { do: "hold", at: "lowS", tool: "swab", s: 2, of: n("the back, to press the irrigation fluid out", "背部，挤出残留灌注液"), first: (t) => { t.field.show("scope", false); t.field.show("work", false); t.field.show("inkH", false); t.field.show("inkV", false); } },
      { do: "stitch", slit: "low", n: 1 }, { do: "stitch", slit: "up", n: 2 },
    ],
  },
  hazards: { "raise-pressure": { notes: ["setting"] }, "hard-retraction": { hurts: ["root"] } },
  synthetic: ["irrigation pressure (20 to 40 mmHg accepted)", "depth and lean of the two portals", "how much of the L5 and S1 laminae is removed", "that the cyst was cut free at its base with micro scissors before removal", "a second look for bleeding with the irrigation pressure turned down", "pressing the back to let the irrigation fluid out", "how far the slack root moves (6 mm)", "sizes of the vertebrae and the course of the root", "closure of the portals with nylon"],
});
