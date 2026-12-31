/** 131 · Fatty growth of the left kidney that has run down its vein to within a centimetre of the cava: the tip found with ultrasound and milked back, the kidney on ice, the growth shelled out, the vein opened, emptied, looked into with a scope and sewn. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { blend, both, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { add, Curve, mad, mul, norm, type V3 } from "../core/vec.ts";
import { echo, lobe, melt, oval, watch } from "../fields/cath.ts";
import { laid, runOn } from "../fields/lap.ts";
import { lay, mop } from "../fields/lap2.ts";
import { abdomen, backwall, closeUpView, deepBlade, goIn, goOut, opened, packAt, roundNavel, spleenAt } from "../fields/organs.ts";
import { drawTight, ducts, fly, go, renal, renalBed, within } from "../fields/scopes.ts";
import { n, op } from "./book.ts";

/* ---------------- through the belly: head up, the cava at the left of the picture ---------------- */
const K = renal({ at: [63, -8, -80], long: [-0.10, 1, 0.05], lat: [1, 0.1, -0.12], half: [51, 27, 21], seed: 7 });
const TC = K.at(35, 6, -13), TUM: Sdf = rough(blend(6, ellipsoid(TC, [24, 24, 20]), ellipsoid(add(TC, [9, 8, 4]), [15, 15, 14]), ellipsoid(add(TC, [-10, 4, 5]), [13, 14, 12])), 1.4, 11, 3);
const VEIN: V3[] = [[-44, -1, -86], [-30, 3, -77], [-13, 6, -69], [6, 4, -69], [22, -1, -74], [38, -8, -82]], ART: V3[] = [[-16, -10, -92], [-4, -14, -86], [10, -16, -82], [24, -14, -82], [40, -11, -84]], CAVA: V3[] = [[-54, 108, -88], [-52, 40, -91], [-50, -30, -91], [-47, -108, -88]], AORTA: V3[] = [[-20, 108, -92], [-19, 40, -95], [-18, -30, -95], [-17, -108, -92]];
const GON: V3[] = [[17, 0, -73], [19, -24, -80], [23, -56, -86], [26, -104, -88]], ADR: V3[] = [[4, 5, -70], [8, 24, -78], [14, 42, -86]], URE: V3[] = [[36, -18, -86], [34, -40, -88], [36, -70, -90], [40, -106, -90]];
function belly(): FieldSpec {
  const f = opened({ w: 252, h: 196, size: 190, see: 214, target: [4, 0, -32], blades: [[64, 44, 34], [120, 44, 36], [180, 40, 36], [-2, 40, 40], [-58, 36, 34], [-122, 36, 34]] });
  const back = backwall({ z: -99, rise: 46, w: 270, h: 216, kidneys: false, vox: 2.7, seed: 4 }), vessels = union(tube(VEIN, 7.4), tube(ART, 3.4), tube(CAVA, 12.5), tube(AORTA, 9.6), tube(GON, 2.2), tube(ADR, 2)), body = blend(2.5, K.body, TUM);
  const cover = cut(rough(blend(9, tube([[-56, 40, -84], [-52, 2, -79], [-50, -40, -84]], 13), tube([[-40, 4, -76], [-14, 8, -66], [10, 4, -66], [30, 2, -72]], 11), ellipsoid([-16, -20, -84], [30, 18, 12])), 2.6, 12, 5), union(grow(vessels, 0.3), grow(body, 0.6), grow(back.solid, -0.6)));
  const outer = rough(blend(9, grow(K.body, 8), grow(TUM, 4), ellipsoid([58, -62, -86], [26, 22, 18]), ellipsoid([92, 10, -84], [22, 46, 20])), 3.4, 16, 8), fat = cut(rough(outer, 1.3, 6, 2), union(grow(body, 0.4), grow(vessels, 0.4), grow(cover, 0.3), grow(back.solid, -0.6)));
  const heap = (s: Sdf, seed: number): Sdf => { const r: Sdf = (x, y, z) => s(x, y, z) + 3.4 * fbm3(x / 12 + seed, y / 12, z / 12, 2) + 1.7 * Math.abs(noise3(x / 3.4, y / 3.4 + seed, z / 3.4)); return cut(r, union(grow(body, 0.4), grow(vessels, 1.4), grow(back.solid, -0.6))); };
  const side = heap(ellipsoid([98, -4, -76], [22, 58, 20]), 1), foot = heap(ellipsoid([62, -66, -78], [40, 19, 17]), 4), inner = heap(blend(6, ellipsoid([36, 40, -74], [18, 17, 14]), ellipsoid([64, 60, -72], [36, 12, 15])), 8), slush = (id: string, solid: Sdf, lo: V3, hi: V3): VolSpec => ({ id, name: n("the ice slush", "冰屑"), solid, lo, hi, h: 1.7, moves: 0.3, still: true, hidden: true, loose: true, layers: [{ kind: "sc-slush" }] });
  const lies = [-16, -11, -6, 0, 6, 11, 16].map((k): V3 => K.skin(35 + k * 0.4, k * 0.9 - 2, -20)), seamed = cut(K.body, tube(lies, (u) => 0.6 + 2.8 * Math.sin(Math.PI * u) ** 0.6), 2.6), LAID = lies.map((q) => { let r = add(q, [0, 0, 5]); for (let i = 0; i < 80 && seamed(...r) > 0.1; i++) r = add(r, [0, 0, -0.15]); return r; }), sp = spleenAt([112, 78, -70], 0.8);
  const heapProp = (id: string, at: V3): PropSpec => ({ id, name: n("a scoop of ice slush", "一捧冰屑"), model: "pack", at, dir: [0, 0, 1], up: [0, 1, 0], size: 40, args: { height: 24, bow: 4, seed: 2 } });
  const kid: VolSpec["layers"] = [{ kind: "sc-aml", in: grow(TUM, 0.3) }, ...K.layers], bx: { lo: V3; hi: V3 } = { lo: [26, -66, -108], hi: [96, 66, -38] };
  return {
    ...f,
    volumes: [
      f.wall, back,
      { id: "kidney", name: n("the left kidney with the growth at its upper pole", "左肾及上极肿瘤"), solid: body, ...bx, h: 1.35, moves: 0.4, critical: true, still: true, layers: kid }, { id: "mended", name: n("the left kidney, sewn", "缝合后的左肾"), solid: seamed, ...bx, h: 1.45, moves: 0.4, critical: true, still: true, hidden: true, layers: K.layers },
      { id: "spleen", name: n("the spleen", "脾脏"), solid: cut(sp, grow(outer, 1)), lo: [78, 38, -110], hi: [134, 112, -36], h: 2.4, still: true, critical: true, layers: [{ kind: "spleen" }] },
      { id: "fat", name: n("the fat round the kidney", "肾周脂肪"), solid: fat, lo: [18, -92, -108], hi: [120, 78, -32], h: 1.9, moves: 0.5, loose: true, layers: [{ kind: "scarred", in: rough(ellipsoid(add(TC, [-4, 0, 20]), [15, 13, 9]), 3, 6, 2) }, { kind: "perirenal" }] },
      { id: "cover", name: n("the tissue over the cava and the renal vein", "下腔静脉与肾静脉表面组织"), solid: cover, lo: [-76, -62, -100], hi: [44, 60, -48], h: 1.6, moves: 0.4, loose: true, layers: [{ kind: "nodes", in: (x, y, z) => 4 * noise3(x / 13, y / 13, z / 13) + 1 }, { kind: "retrofat" }] },
      slush("iceA", side, [74, -66, -100], [126, 58, -48]), slush("iceB", foot, [18, -92, -100], [106, -40, -54]), slush("iceC", inner, [14, 20, -96], [104, 80, -50]),
    ],
    tubes: [
      { id: "cava", name: n("the inferior vena cava", "下腔静脉"), kind: "caval", pts: CAVA, r: 12.3, flow: "vein", critical: true }, { id: "aorta", name: n("the aorta", "腹主动脉"), kind: "trunk", pts: AORTA, r: 9.4, flow: "artery", critical: true },
      { id: "vein", name: n("the left renal vein, with the thrombus in it", "左肾静脉（内含瘤栓）"), kind: "bigVein", pts: VEIN, r: (u) => 6.4 + 1.2 * Math.sin(Math.PI * Math.min(1, u * 1.1)), flow: "vein", critical: true }, { id: "artery", name: n("the left renal artery", "左肾动脉"), kind: "bigArtery", pts: ART, r: 3.2, flow: "artery", critical: true },
      { id: "gonadal", name: n("the left gonadal vein", "左性腺静脉"), kind: "bigVein", pts: GON, r: 1.9, flow: "vein" }, { id: "adrenal", name: n("the left adrenal vein", "左肾上腺静脉"), kind: "bigVein", pts: ADR, r: 1.7, flow: "vein" }, { id: "ureter", name: n("the left ureter", "左输尿管"), kind: "ureter", pts: URE, r: 2.4, flow: "urine", critical: true },
    ],
    regions: {
      cover: { in: "cover", region: (_x, _y, z) => -90 - z, lo: [-74, -50, -90], hi: [40, 52, -48], name: n("the tissue over the cava, then along the renal vein", "自下腔静脉沿左肾静脉表面的组织") },
      fat: { in: "fat", region: (x, _y, z) => Math.max(-80 - z, x - 98), lo: [20, -70, -82], hi: [100, 74, -32], name: n("the fat over the kidney and the growth", "肾及肿瘤表面脂肪") },
    },
    margins: [{ id: "mass", in: "kidney", region: grow(TUM, 0.5), lo: add(TC, [-28, -28, -24]), hi: add(TC, [30, 30, 26]), width: 2, name: n("the growth, in its own plane", "肿瘤（沿包膜平面）") }],
    props: [
      ...f.gear, packAt("bowel", [-30, -74, -52], 150, 40, { dir: [0, 0.35, 0.93], bow: 18, seed: 5 }), packAt("high", [6, 78, -52], 110, 34, { dir: [0, -0.4, 0.92], up: [0, -1, -0.3], bow: 12, seed: 2 }),
      heapProp("scoopA", [96, -6, -50]), heapProp("scoopB", [62, -62, -54]), heapProp("scoopC", [50, 54, -52]),
      { id: "dogA", name: n("the clamp on the renal artery", "肾动脉阻断钳"), model: "bulldog", at: add(ART[2], [0, 0, 3.4]), dir: [0, -0.2, 1], up: [1, 0.05, 0], size: 26 }, { id: "dogG", name: n("the clamp on the gonadal vein", "性腺静脉阻断钳"), model: "bulldog", at: add(new Curve(GON, 8).at(0.2), [0, 0, 2]), dir: [0.1, -0.2, 1], up: [1, 0.05, 0], size: 18 }, { id: "dogR", name: n("the clamp on the adrenal vein", "肾上腺静脉阻断钳"), model: "bulldog", at: add(new Curve(ADR, 8).at(0.35), [0, 0, 2]), dir: [0.1, 0.2, 1], up: [1, 0.05, 0], size: 18 }, { id: "clampV", name: n("the clamp on the renal vein, on the cava's side of the thrombus", "肾静脉阻断钳（瘤栓近腔静脉侧）"), model: "bulldog", at: add(new Curve(VEIN, 8).at(0.17), [0, 0, 6.6]), dir: [-0.2, -0.1, 1], up: [1, 0.2, 0.2], size: 36 },
      laid("sewn", ["the barbed suture", "倒刺缝线"], "running", 9, LAID, { out: [0, 0, 1], n: 9, gauge: 0.6 }), laid("vsewn", ["the 5-0 suture line in the vein", "肾静脉5-0缝合线"], "running", 1.7, [0.42, 0.5, 0.58, 0.66, 0.74].map((u) => add(new Curve(VEIN, 8).at(u), [0, 0.5, 7.4])), { out: [0, 0, 1], n: 11, gauge: 0.26 }),
      laid("drain", ["the drain behind the peritoneum", "腹膜后引流管"], "line", 4.4, [[70, 44, -70], [94, 26, -62], [100, -10, -58], [92, -48, -56], [104, -78, -30], [124, -96, 4]], { mat: "white" }),
    ],
    spots: { cavaAt: [-51, 10, -78], tip: [-32, 3, -70], growth: add(TC, [0, 0, 20]), pole: K.skin(-20, 0, -20), veinAt: [6, 4, -61], bed: TC },
    lo: [-126, -98, -112], hi: [126, 98, 8],
  };
}
/* ---------------- what the probe shows ---------------- */
/** The vein along the picture, the cava at the left, the aorta under it; the thrombus runs in from the right and sways. */
function scan(): FieldSpec {
  const cava = oval(-50, 2, 17, 24), vein = melt(7, lobe([-40, 6], [-6, 14], 8.4, 9.2), lobe([-6, 14], [36, 10], 9.2, 10), lobe([36, 10], [80, 2], 10, 11)), way = new Curve([[86, 2, 0], [58, 6, 0], [30, 11, 0], [2, 14.5, 0], [-18, 11.5, 0], [-28, 9.5, 0]], 10), N = 15;
  const e = echo({ rooms: [{ id: "cava", name: ["the inferior vena cava", "下腔静脉"], f: cava, beats: 2 }, { id: "vein", name: ["the left renal vein", "左肾静脉"], f: vein, beats: 1.4 }, { id: "aorta", name: ["the aorta", "腹主动脉"], f: oval(-6, -20, 13, 12.4), beats: 6 }], lines: [], wall: (x, y) => Math.min(cava(x, y) - 2, vein(x, y) - 2, Math.hypot(x + 6, y + 20) - 15) });
  const seen = (): number => { const t = theatre, q = t?.fieldNamed("scan")?.props.get("milk"); return 1 - 0.42 * (q?.phase ?? 0); };
  return {
    ...e, volumes: [...e.volumes, ...Array.from({ length: N }, (_, i): VolSpec => { const a = i / N, b = (i + 1) / N, m = way.at((a + b) / 2); return { id: `clot${i}`, name: n("the thrombus, waving in the stream", "随血流漂动的瘤栓"), solid: rough(ellipsoid([m[0], m[1] + 1.6 * noise3(i * 1.7, 2, 1), 0], [6.8, 6.2 - 2.4 * a + 1.2 * noise3(i * 2.3, 5, 1), 4]), 1.1, 3, i), lo: [m[0] - 13, m[1] - 11, -6], hi: [m[0] + 13, m[1] + 11, 6], h: 0.8, moves: 0, still: true, xray: true, beats: 2 + i * 0.5, layers: [{ kind: "calcium" }], get mu() { return -0.25 * Math.max(0, Math.min(1, seen() * N - i)); } }; })],
    props: [...(e.props ?? []), { id: "milk", name: n("the thrombus", "瘤栓"), model: "cath:nothing", at: [0, 0, 0], shown: true }], spots: { mouth: [-34, 7, 0], tip: [-27, 9.6, 0], back: [16, 13, 0], ...(e.spots ?? {}) },
  };
}
let theatre: (Theatre & { fieldNamed: (id: string) => FieldLike | undefined }) | undefined;
type FieldLike = Theatre["field"];
const see = (t: Theatre): void => { watch(t); const f = t.field; theatre = Object.assign(Object.create(t) as Theatre, { fieldNamed: (id: string): FieldLike | undefined => (f.props.has("milk") ? (id === "scan" ? f : undefined) : undefined) }); };
/* ---------------- the vein, close to ---------------- */
const RUN: V3[] = [[-74, -8, -20], [-44, -3, -14], [-14, 1, -11], [16, 1, -11], [46, -3, -15], [80, -9, -22]], RC = new Curve(RUN, 10);
function vein(): FieldSpec {
  const R = 10.4, whole = rough(tube(RUN, R), 0.35, 7, 2), room = rough(tube(RUN, R - 1.5), 0.3, 6, 5), solid = cut(whole, room), clot = both(rough(rough(tube([[-10, 0.6, -12.5], [4, 0.6, -12], [24, 0, -12.6], [48, -3, -16], [78, -9, -23]], (u) => 5.6 + 1.6 * Math.sin(u * 9) + 0.8 * Math.min(1, u * 5)), 1.6, 5.5, 4), 0.5, 2, 2), grow(room, -0.6));
  const top = (u: number): V3 => { const q = RC.at(u); return [q[0], q[1] + 0.4, q[2] + R - 0.05]; }, line = [0.36, 0.42, 0.48, 0.54, 0.60, 0.64].map(top), cava = rough(tube([[-84, 60, -34], [-82, 0, -33], [-80, -60, -34]], 19), 0.6, 14, 3), bed: Sdf = (x, y, z) => (z + 27 - 0.0032 * (x * x + y * y) + 2.8 * noise3(x / 13, y / 13, 4) + 1.2 * noise3(x / 5, y / 5, z / 5)) * 0.8, art = [[-60, -22, -30], [-30, -23, -25], [4, -20, -24], [40, -20, -26], [78, -26, -32]] as V3[];
  return {
    ...closeUpView(86, 68, [2, 0, -12], 0.22),
    volumes: [
      { id: "vein", name: n("the renal vein", "左肾静脉"), solid, lo: [-78, -24, -36], hi: [82, 16, 2], h: 0.72, moves: 0.6, layers: [{ kind: "bigVein", in: (x, y, z) => -whole(x, y, z) - 0.75 }, { kind: "sc-intima" }] },
      { id: "clot", name: n("the thrombus: fatty, soft and friable", "瘤栓：脂肪样，质脆"), solid: clot, lo: [-18, -16, -32], hi: [82, 10, -3], h: 0.62, moves: 0.6, layers: [{ kind: "sc-thrombus" }] },
      { id: "cava", name: n("the inferior vena cava", "下腔静脉"), solid: cut(cava, grow(whole, -0.4)), lo: [-106, -62, -56], hi: [-60, 62, -12], h: 2, still: true, critical: true, layers: [{ kind: "caval" }] },
      { id: "bed", name: n("the tissue behind the vein", "静脉后方组织"), solid: cut(bed, union(grow(whole, -0.5), grow(tube(art, 4), -0.3))), lo: [-104, -64, -46], hi: [104, 64, 2], h: 1.8, still: true, layers: [{ kind: "nodes", in: (x, y, z) => 4 * noise3(x / 11, y / 11, z / 11) - 0.4 }, { kind: "retrofat" }] },
    ],
    tubes: [{ id: "artery", name: n("the renal artery, clamped", "已阻断的左肾动脉"), kind: "bigArtery", pts: art, r: 4, critical: true }],
    slits: [{ id: "veno", name: n("the front wall of the renal vein", "肾静脉前壁"), path: line, out: [0, 0, 1], depth: 2.6, max: 8.5, in: ["vein"], spring: 0.1, thread: "prolene" }],
    margins: [{ id: "clot", in: "clot", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [[10, 0, -12]], name: n("the thrombus", "瘤栓") }],
    props: [
      { id: "clamp", name: n("the vein clamp, on the cava's side", "肾静脉阻断钳"), model: "sc-vclamp", at: add(RC.at(0.2), [0, 2, 9]), dir: [-0.15, 0.1, 1], up: [1, 0.1, 0.1], size: 40, shown: true },
      { id: "hep", name: n("heparin saline running through", "肝素盐水冲洗"), model: "sc-pool", at: [2, 1, -7], dir: [0, 0, 1], up: [0, 1, 0], size: 3, args: { rx: 13, ry: 3.6 } },
      laid("wire", ["the guidewire", "导丝"], "line", 0.55, [[30, -2, -14], [14, 0, -11], [0, 0.6, -4], [-16, -8, 10], [-32, -34, 34], [-40, -70, 60]], { mat: "blue" }), laid("scope", ["the flexible ureteroscope", "软性输尿管镜"], "line", 1.7, [[22, -1, -12.6], [12, 0.2, -10.6], [0, 0.6, -4], [-16, -8, 10], [-32, -34, 34], [-40, -70, 60]], { mat: "black" }),
      laid("line", ["the 5-0 polypropylene suture", "5-0 Prolene缝线"], "running", 1.6, line.map((q) => add(q, [0, 0, 0.1])), { out: [0, 0, 1], n: 14, gauge: 0.22, mat: "blue" }),
    ],
    spots: { inlet: [2, 0.6, -8], end: line[5], front: line[2] }, lo: [-98, -60, -40], hi: [98, 60, 40],
  };
}
/* ---------------- inside the vein ---------------- */
function within1(): FieldSpec {
  const d = ducts([{ path: [[0, 0, 26], [0, 0, 0], [1, 1, -26], [2, 3, -44]], r: (u) => 9.4 - 1.4 * u }, { path: [[2, 3, -40], [9, 7, -52], [22, 13, -70]], r: (u) => 6 - 1.6 * u }, { path: [[2, 3, -40], [-6, 1, -54], [-15, -3, -74]], r: (u) => 5.6 - 1.4 * u }, { path: [[4, -2, -22], [10, -11, -30], [14, -20, -36]], r: 2.4 }], { wall: 1.8, join: 3, seed: 3, rough: 0.35 });
  const bit = both(rough(blend(2, ellipsoid([-7.4, -0.6, -52], [4.2, 3.6, 5.4]), ellipsoid([-9.4, -2.6, -56], [3.4, 3, 4])), 0.9, 2.6, 5), grow(d.inside, 0.4)), eye = within(24, [0, 0, 16], [0, 1, -14], 80);
  return {
    ...eye,
    volumes: [{ id: "wall", name: n("the lining of the vein", "静脉内膜"), solid: d.solid, lo: [-22, -26, -80], hi: [30, 20, 24], h: 0.62, moves: 0.3, layers: [{ kind: "sc-intima" }] }, { id: "bit", name: n("the last of the thrombus", "残余瘤栓"), solid: bit, lo: [-15, -8, -63], hi: [-1, 6, -45], h: 0.4, moves: 0.4, layers: [{ kind: "sc-thrombus" }] }],
    margins: [{ id: "bit", in: "bit", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [[-7.4, -0.6, -52]], name: n("the last of the thrombus, in the branch to the bed", "通向瘤床属支内的残余瘤栓") }],
    props: [fly(eye.camera, [[0, 0, 16], [0.4, 0.4, 0], [0.6, 1.4, -24]], { aim: [[0, 1, -14], [0.5, 1.6, -32], [-3, 1.4, -48]], name: ["the ureteroscope", "输尿管镜"] }), laid("wire", ["the hydrophilic wire", "亲水导丝"], "line", 0.5, [[5, -6.4, -7], [3.4, -3, -20], [0.6, 0.6, -36], [-5, -0.2, -48]], { mat: "blue" })],
    spots: { bit: [-5.6, 0.8, -47.4], right: [8, 6.4, -50], wallA: [-7.5, 2, -20], wallB: [7.4, 4, -26] }, breathes: [0, 0, 0], pulses: 0.1, lo: [-20, -24, -80], hi: [28, 18, 22],
  };
}
/* ---------------- the bed ---------------- */
function bed(): FieldSpec {
  const P: V3 = [10, 8, 0], base = renalBed({ long: 58, wide: 46, deep: 17, see: 92, pelvis: false, round: "ice", stumps: [[[-20, -2, 0], "artery"], [[17, -9, 0], "vein"], [[-14, -13, 0], "vein"]] }), at = base.put(P[0], P[1]), plug = rough(blend(1.2, ellipsoid(add(at, [0, 0, 0.6]), [2.8, 2.5, 2.7]), ellipsoid(add(at, [0.8, 0.5, 2.4]), [1.7, 1.5, 1.5])), 0.4, 1.7, 3), rest = rough(blend(1, ellipsoid(add(at, [0, 0, 1.2]), [2.5, 2.1, 2.8]), ellipsoid(add(at, [-1.8, 1.4, 2.8]), [2, 1.6, 1.5])), 0.5, 1.5, 8);
  const mouth = cut(rough(ellipsoid(add(at, [0, 0, -1.6]), [4.6, 4.2, 3]), 0.3, 2, 2), ellipsoid(add(at, [0, 0, 0.4]), [3.5, 3.1, 4])), chunk = (id: string, solid: Sdf, hidden: boolean): VolSpec => ({ id, name: n("thrombus in the mouth of the branch vein", "属支静脉断口内瘤栓"), solid, lo: add(at, [-5, -5, -4]), hi: add(at, [5, 5, 6]), h: 0.3, moves: 0.5, hidden, layers: [{ kind: "sc-thrombus" }] });
  base.volumes.push({ id: "mouth", name: n("the branch vein in the bed", "瘤床内属支静脉"), solid: mouth, lo: add(at, [-6, -6, -5]), hi: add(at, [6, 6, 2.4]), h: 0.34, moves: 0.5, layers: [{ kind: "sc-intima" }] }, chunk("plug", plug, false), chunk("rest", rest, true));
  base.margins = [{ id: "plug", in: "plug", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [add(at, [0, 0, 1])], name: n("the end of the thrombus", "瘤栓断端") }, { id: "rest", in: "rest", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [add(at, [0, 0, 1.4])], name: n("what the wire has pushed out", "导丝推出的残余瘤栓") }];
  base.props!.push({ id: "glow", name: n("the light of the scope, shining through", "透出的镜光"), model: "sc-glow", at: add(at, [0, 0, 2]), dir: [0, 0, 1], up: [0, 1, 0], size: 15 }); base.spots!.branch = add(at, [0, 0, 2]);
  return base;
}
const skin = (): FieldSpec => abdomen({ path: roundNavel(112, -46), name: ["the midline cut", "正中切口"], target: [0, 34], size: 200, fat: 16 });
const lost = (ml: number) => (t: Theatre): void => { t.body.lose(ml); };
const ice = (prop: string, vol: string, say?: ReturnType<typeof n>) => ({ do: "place", prop, tool: "hand", tol: 8, ...(say ? { say } : {}), then: (t: Theatre) => { t.field.show(prop, false); t.field.show(vol); } }) as const;
op({
  num: 131, field: belly, also: { skin, scan, vein, inside: within1, bed },
  steps: {
    exposure: [
      ...goIn(n("Cut the skin in the midline, from below the breastbone past the navel", "自剑突下至脐下行正中切口，切开皮肤")),
      { do: "clear", in: "main", region: "cover", tool: "peanut", share: 0.6, say: n("Bowel packed away. Free the front of the cava, then follow it on to the left renal vein", "纱垫隔开肠管，游离下腔静脉前壁，并沿其显露左肾静脉"), then: lost(15) },
      { do: "clear", region: "fat", tool: "peanut", share: 0.6, say: n("Free the kidney. The fat over the growth sticks a little", "游离左肾；肿瘤表面脂肪轻度粘连"), then: lost(15) },
      { do: "look", spots: ["growth", "tip"], say: n("The growth sits on the upper pole, about 5 cm long. There is thrombus in the renal vein: do not squeeze it", "肿瘤位于肾上极，长约5 cm；肾静脉内有瘤栓，勿挤压") },
    ],
    ultrasound: [
      { do: "hold", at: "veinAt", tool: "ultrasound", s: 1.8, of: n("the renal vein: lay the probe along it, from kidney to cava", "肾静脉：将探头沿静脉自肾侧移向腔静脉侧") },
      { do: "look", in: "scan", spots: ["back", "tip"], s: 1.4, first: see, say: n("The thrombus waves in the stream like waterweed. Its tip is about 1 cm from the opening into the cava", "瘤栓在静脉内似水草样漂动，尖端距下腔静脉开口约1 cm") },
    ],
    cooling: [
      { ...ice("scoopA", "iceA", n("Pack sterile ice slush along the outer side of the kidney", "于肾外侧填入无菌冰屑")), in: "main" }, ice("scoopB", "iceB", n("Then round the lower pole", "再填于肾下极周围")), ice("scoopC", "iceC", n("And above and inside it, clear of the vessels", "最后填于肾上内侧，避开血管")),
      { do: "dial", label: n("minutes on ice before clamping", "阻断前冰屑降温时间"), unit: "min", min: 0, max: 20, step: 1, start: 0, ok: [8, 15] },
    ],
    milking: [
      { do: "hold", at: "tip", tool: "hand", s: 1.6, of: n("the vein at the cava: finger and thumb round it, so nothing can slip past", "肾静脉近腔静脉端：手指捏控，防止瘤栓脱落"), },
      { do: "thread", in: "scan", prop: "milk", route: "thrombus", first: see, from: 0, to: 1, tol: 0.05, tool: "hand", say: n("Watching the screen, stroke the thrombus slowly back towards the kidney", "超声监视下，将瘤栓缓慢向肾侧挤回") },
      { do: "look", spots: ["mouth", "tip"], s: 0.9, say: n("The opening into the cava is clear. There is room for a clamp", "腔静脉开口处已无瘤栓，可放置阻断钳") },
    ],
    clamp: [
      { do: "clip", in: "main", tube: "gonadal", at: [0.2], kind: "clamp", tool: "vessel-clamp", say: n("Two small veins empty into the renal vein. Clamp the gonadal vein first", "两支小静脉汇入左肾静脉：先阻断性腺静脉"), then: (t) => lay(t, "dogG") }, { do: "clip", tube: "adrenal", at: [0.35], kind: "clamp", tool: "vessel-clamp", say: n("Then the adrenal vein", "再阻断肾上腺静脉"), then: (t) => lay(t, "dogR") },
      { do: "clip", in: "main", tube: "artery", at: [0.45], kind: "clamp", tool: "vessel-clamp", say: n("Now the renal artery", "随后阻断左肾动脉"), then: (t) => lay(t, "dogA") }, { do: "clip", tube: "vein", at: [0.17], kind: "clamp", tool: "vessel-clamp", say: n("Then the vein, on the cava's side of the thrombus", "再于瘤栓近腔静脉侧阻断左肾静脉"), then: (t) => lay(t, "clampV") },
      { do: "press", label: n("Start the clock", "开始记录阻断时间"), cue: "click" },
    ],
    enucleation: [
      { do: "sep", margin: "mass", tool: "elevator", share: 0.42, first: (t) => { t.field.vols.get("kidney")!.spec.critical = false; }, say: n("Open the kidney at the edge of the growth and follow its own plane round", "于肿瘤边缘切开肾被膜，沿包膜平面钝性分离"), then: lost(20) },
      { do: "take", margin: "mass", tool: "forceps", say: n("It shells out whole", "肿瘤完整剜出"), then: (t) => { lost(15)(t); t.field.vols.get("kidney")!.spec.critical = true; } },
      { do: "look", in: "bed", spots: ["branch"], s: 1.2, say: n("In the bed a branch vein stands open, and there is tumour in it", "瘤床内可见一支属支静脉断口，内有瘤栓") }, { do: "take", margin: "plug", tool: "forceps", say: n("Lift out the end that shows", "取出可见的瘤栓断端") },
    ],
    venotomy: [
      { do: "cut", in: "vein", slit: "veno", tool: "scalpel", say: n("Open the front of the renal vein with a pointed blade", "尖刀切开肾静脉前壁") }, { do: "open", slit: "veno" },
      { do: "take", margin: "clot", tool: "forceps", say: n("Draw the thrombus out slowly. It is fatty and breaks easily", "缓慢取出瘤栓：脂肪样，质脆，动作轻柔"), then: lost(10) }, { do: "wash", at: "inlet", ml: 40, of: n("saline through the vein", "生理盐水冲洗静脉腔") },
    ],
    venoscopy: [
      { do: "place", prop: "wire", tool: "forceps", tol: 4, say: n("Pass a guidewire through the opening, towards the kidney", "经静脉切口向肾侧置入导丝") }, { do: "place", prop: "scope", tool: "hand", tol: 4, say: n("Slide the flexible ureteroscope in along it", "沿导丝置入输尿管软镜") },
      go("scope", n("Go forward to where the vein divides", "进镜至静脉分支处"), { in: "inside", to: 1 }), { do: "look", spots: ["right", "bit"], tool: "sc-eye", s: 1, say: n("One branch is empty. In the other, a little thrombus is left", "一支通畅；另一支内可见少量残余瘤栓") },
      { do: "place", prop: "wire", tool: "sc-claw", tol: 4, say: n("Bring the soft wire up to it", "以亲水导丝抵近残余瘤栓") }, { do: "take", margin: "bit", tool: "sc-claw", say: n("Push it on, out of the branch and into the bed", "用导丝将其推出，经属支断口进入瘤床") },
      { do: "look", in: "bed", spots: ["branch"], s: 1, first: (t) => { t.field.show("rest"); lay(t, "glow"); }, say: n("The scope's light shines through the bed, and the piece comes out there", "瘤床可见透出的镜光，残余瘤栓由此推出") }, { do: "take", margin: "rest", tool: "forceps", say: n("Pick it out with forceps", "用血管钳夹出"), then: (t) => t.field.show("glow", false) },
      { do: "wash", in: "inside", at: "bit", ml: 80, of: n("the vein, again and again", "反复冲洗静脉腔") }, { do: "look", spots: ["wallA", "wallB"], tool: "sc-eye", s: 1, say: n("The wall is smooth: no growth into it, no fragments left", "静脉壁光滑，无肿瘤侵犯，无残留碎屑") },
    ],
    "vein-repair": [
      { do: "wash", in: "vein", at: "inlet", ml: 60, first: (t) => { t.field.show("scope", false); t.field.show("wire", false); }, of: n("heparin in saline, through the vein", "肝素盐水冲洗静脉腔") },
      { do: "stitch", slit: "veno", n: 11, tool: "needle", say: n("Close the vein with a running 5-0 polypropylene suture, small even bites", "5-0 Prolene线小针距连续缝合肾静脉切口"), then: runOn("veno", "line") }, { do: "look", spots: ["front"], s: 0.8, say: n("The seam lies flat and the vein is not narrowed", "缝合处平整，管腔无狭窄") },
    ],
    renorrhaphy: [
      { do: "seal", in: "bed", tool: "bipolar", share: 0.6, say: n("Small vessels in the bed", "处理瘤床小血管") }, { do: "stitch", slit: "floor", n: 5, say: n("One run of 2-0 barbed suture along the base, over the branch vein", "2-0倒刺线连续缝合基底，关闭属支静脉断口") },
      { do: "hold", at: "thread", tool: "needle", s: 1.4, of: n("the end of the suture: draw it up until the edges meet", "缝线尾端：逐步收紧使创缘对合"), then: (t) => { drawTight(t); t.field.show("mouth", false); } }, { do: "stitch", slit: "groove", n: 7, say: n("Then from edge to edge", "再连续缝合创缘"), then: runOn("groove", "runner") }, { do: "place", prop: "lock0", tool: "clip", tol: 4 }, { do: "place", prop: "lock1", tool: "clip", tol: 4 },
      { do: "unclamp", in: "main", tube: "vein", first: (t) => { for (const id of ["iceA", "iceB", "iceC", "kidney"]) t.field.show(id, false); t.field.show("mended"); lay(t, "sewn", "vsewn"); mop(t); }, then: (t) => t.field.show("clampV", false), say: n("Ice out. Release the vein", "清除冰屑，松开肾静脉阻断钳") }, { do: "unclamp", tube: "adrenal", then: (t) => t.field.show("dogR", false) }, { do: "unclamp", tube: "gonadal", then: (t) => t.field.show("dogG", false) }, { do: "unclamp", tube: "artery", then: (t) => { t.field.show("dogA", false); lost(20)(t); }, say: n("Then the artery: 41 minutes in all", "再松开肾动脉，总阻断时间41 min") },
      { do: "look", spots: ["veinAt", "pole"], say: n("No bleeding from the vein or from the kidney", "肾静脉及肾表面无活动性出血") },
    ],
    closure: [{ do: "place", prop: "drain", tool: "forceps", tol: 6, say: n("Leave a drain behind the peritoneum, beside the kidney", "于腹膜后肾周留置引流管") }, ...goOut(10)],
  },
  hazards: { "venotomy-uncontrolled": { hurts: ["cava"] }, "warm-ischaemia": { notes: ["setting"] } },
  synthetic: [
    "a midline cut, since the way in is not recorded",
    "8 to 15 minutes on ice before clamping",
    "clamps on the gonadal and adrenal veins before the renal vessels, and their release",
    "the order in which the ice goes round the kidney",
    "a run of suture along the base of the bed and two locking clips",
    "40 to 80 mL for each wash of the vein; vein released before artery",
    "blood loss of about 100 mL",
    "count and layers of the closure",
  ],
});
