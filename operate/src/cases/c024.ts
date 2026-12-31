/** 024 · The only kidney, opened: down through the eleventh space along an old scar, the tumour found with ultrasound because nothing shows on the surface, the vessels clamped, kidney split, the fish-flesh growth lifted out whole with its cup, the hollow rinsed, and all of it sewn shut. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { noise3 } from "../core/noise.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { add, mad, norm, smooth, type V3 } from "../core/vec.ts";
import { laid, liver, patches, runOn } from "../fields/lap.ts";
import { lay, mop } from "../fields/lap2.ts";
import { deepBlade, packAt } from "../fields/organs.ts";
import { drawTight, pour, renal, renalBed } from "../fields/scopes.ts";
import { frame, interspace } from "../fields/thorax.ts";
import { n, op } from "./book.ts";

/* ---------------- the wound held open: head to the left, front of the belly up the picture ---------------- */
const K = renal({ at: [4, -4, -72], long: [-1, 0.06, 0], lat: [0.05, -0.36, 0.93], lumps: [[30, 15, 5, 14], [41, 4, -5, 13], [22, 19, -7, 10]], seed: 4, more: [{ kind: "sc-pale", in: rough(ellipsoid([-34, -10, -52], [13, 10, 9]), 3, 7, 2) }] });
const ART: V3[] = [[4, 12, -92], [5, 24, -92], [1, 38, -96], [-1, 54, -104], [0, 74, -116]], VEIN: V3[] = [[-2, 12, -88], [-7, 25, -86], [-13, 39, -90], [-17, 55, -98], [-19, 76, -110]], URE: V3[] = [[14, 10, -92], [34, 22, -96], [58, 28, -95], [86, 30, -88], [118, 32, -78]];
function flankOpen(): FieldSpec {
  const f = frame({ w: 104, h: 62, size: 176, fat: 11, muscle: 14 });
  const floor = (x: number, y: number): number => -110 + 50 * smooth(0.5, 1.05, Math.abs(x) / 118) + 46 * smooth(0.42, 1.05, Math.abs(y - 6) / 82), back: Sdf = (x, y, z) => (z - floor(x, y) + 2.6 * noise3(x / 24, y / 22, z / 24) + 0.6 * noise3(x / 7, y / 7, z / 7)) * 0.8;
  const vessels = union(tube(ART, 3.2), tube(VEIN, 5.4), tube(URE, 2.5)), psoas = rough(capsule([-126, -46, -98], [126, -40, -92], 22), 1, 18, 3), ground = blend(8, back, psoas);
  const outer = rough(rough(blend(17, blend(8, grow(K.body, 8), ellipsoid([-46, 4, -74], [26, 27, 20]), ellipsoid([48, 2, -80], [26, 25, 18])), (x, y, z) => ground(x, y, z) - 4 + 9 * smooth(14, 30, y)), 3.4, 21, 6), 1.5, 8, 2), hem: Sdf = (x, y) => y - 25 - 5 * noise3(x / 15, 2, 3) - 2 * noise3(x / 5, 4, 1), film: Sdf = (x, y, z) => Math.max(Math.abs(outer(x, y, z)) - 1.7, -ground(x, y, z) + 0.6, hem(x, y, z), y > 2 ? -83 - z : -99, Math.abs(x) - 96 - 5 * noise3(y / 9, z / 9, 2), -y - 50 - 5 * noise3(x / 13, 3, 3));
  const hilar = rough(ellipsoid([-4, 38, -89], [30, 19, 10]), 3, 9, 7), packed = cut(union(rough(both(outer, (x, y, z) => Math.hypot((x - 2) / 78, (y - 2) / 44) * 44 - 44), 1.6, 6, 4), hilar), union(grow(K.body, 0.5), grow(vessels, 0.6), grow(ground, -0.5))), fat: Sdf = (x, y, z) => Math.max(packed(x, y, z), Math.min(outer(x, y, z) + 2.1, y > 20 ? hilar(x, y, z) : 99)), top: Sdf = (x, y, z) => Math.max(-88 - z, Math.hypot((x + 6) / 62, (y - 2) / 40) * 40 - 40, Math.min(22 - Math.abs(x + 6), y - 19));
  const line = [-62, -44, -24, -4, 16, 36, 54].map((x): V3 => { const y = 2 + 0.002 * x * x; let z = -24; while (outer(x, y, z) > 1.7) z -= 0.2; return [x, y, z]; });
  const cutLine = [44, 36, 27, 18, 9, 0].map((u) => K.skin(u, 26, 1.5)), cutPuck = [44, 36, 27, 18, 9, 0].map((u) => K.skin(u, 26, 1.5, 0.3)), seam = blend(0.1, cut(K.body, tube(cutPuck, (u) => 0.5 + 2.4 * Math.sin(Math.PI * u) ** 0.6), 2.4)), LAID = [45, 38, 30, 22, 14, 6, -1].map((u) => { let q = K.skin(u, 26, 1.5, 3); for (let i = 0; i < 60 && seam(...q) > 0.1; i++) q = mad(q, norm([0, -0.36, 0.93]), -0.2); return q; });
  const hep = both(liver({ at: [-60, 74, -78], k: 0.8, big: 1.0 }), (x, y) => 34 - y - 0.25 * (x + 60));
  return {
    view: "open", size: 176, camera: { at: [0, -112, 470], target: [0, 0, -46], up: [0, 1, 0], fov: 22 }, down: [0, 0, -1],
    volumes: [
      f.rim,
      { id: "back", name: n("the muscles of the back and the peritoneum pushed forward", "腰背肌群与推向腹侧的腹膜"), solid: ground, lo: [-124, -82, -124], hi: [124, 90, -28], h: 2.6, still: true, moves: 0.3, fibre: [1, 0.1, 0], layers: [{ kind: "sheathing", in: (x, y, z) => Math.max(psoas(x, y, z) - 1.5, Math.abs(z + 78 + 5 * noise3(x / 60, 1, 2)) - 4 - 2.5 * noise3(x / 8, y / 5, z / 2.5)) }, { kind: "muscle", in: (_x, y, z) => y + 30 - 0.35 * (z + 90) }, { kind: "fatVeil", in: patches(17, 0.05, 6) }, { kind: "thinPeritoneum" }] },
      { id: "liver", name: n("the edge of the liver", "肝脏边缘"), solid: cut(hep, grow(outer, 1)), lo: [-124, 14, -118], hi: [10, 90, -40], h: 2.5, still: true, critical: true, layers: [{ kind: "hepar" }] },
      { id: "kidney", name: n("the right kidney, his only one", "右肾（孤立肾）"), solid: K.body, lo: [-60, -36, -104], hi: [66, 32, -36], h: 1.3, moves: 0.5, critical: true, layers: K.layers },
      { id: "mended", name: n("the kidney, sewn", "缝合后的肾脏"), solid: seam, lo: [-60, -36, -104], hi: [66, 32, -36], h: 1.4, moves: 0.5, critical: true, hidden: true, layers: K.layers },
      { id: "fat", name: n("the fat round the kidney", "肾周脂肪"), solid: fat, lo: [-84, -42, -108], hi: [86, 60, -36], h: 1.75, moves: 0.6, loose: true, layers: [{ kind: "perirenal" }] },
      { id: "gerota", name: n("Gerota's fascia", "Gerota筋膜"), solid: film, lo: [-102, -58, -108], hi: [102, 34, -32], h: 1.7, moves: 0.6, layers: [{ kind: "scar", in: rough(ellipsoid([-20, -24, -50], [20, 9, 12]), 4, 8, 3) }, { kind: "gerota" }] },
    ],
    tubes: [
      { id: "artery", name: n("the right renal artery", "右肾动脉"), kind: "bigArtery", pts: ART, r: 3, flow: "artery", critical: true }, { id: "vein", name: n("the right renal vein", "右肾静脉"), kind: "bigVein", pts: VEIN, r: 5.2, flow: "vein", critical: true }, { id: "ureter", name: n("the right ureter", "右输尿管"), kind: "ureter", pts: URE, r: 2.4, flow: "urine", critical: true },
    ],
    slits: [{ id: "gerota", name: n("Gerota's fascia over the kidney", "肾表面Gerota筋膜"), path: line, out: [0, -0.05, 1], depth: 9, max: 47, in: ["gerota"], spring: 0.15, thread: "silk" }, { id: "paren", name: n("the outer border of the kidney, over the tumour", "肿瘤表面肾外侧缘实质"), path: cutLine, out: norm([0.05, -0.36, 0.93]), depth: 14, max: 19, in: ["kidney"], spring: 0.15, thread: "vicryl" }],
    regions: { fat: { in: "fat", region: top, lo: [-70, -40, -90], hi: [60, 46, -36], name: n("the fat over the upper half of the kidney", "肾中上部表面脂肪") }, hilum: { in: "fat", region: (x, y, z) => Math.max(21 - y, y - 54, Math.abs(x + 6) - 24, -110 - z), lo: [-32, 18, -108], hi: [20, 56, -60], name: n("the fat in front of the renal vessels", "肾血管前方脂肪") } },
    props: [
      f.spreader, packAt("push", [2, 58, -58], 118, 30, { dir: [0, -0.5, 0.86], up: [0, 0.86, 0.5], bow: 13, seed: 3, shown: false }), { ...deepBlade("blade", [4, 62, -46], [0, 1, 0.12], 56, 62), shown: false },
      { id: "dogA", name: n("the clamp on the artery", "肾动脉阻断钳"), model: "bulldog", at: add(ART[2], [0, -2, 3.4]), dir: [0.1, -0.3, 1], up: [-0.12, 1, 0.1], size: 26 }, { id: "dogV", name: n("the clamp on the vein", "肾静脉阻断钳"), model: "bulldog", at: add(VEIN[2], [0, 1, 5.4]), dir: [-0.1, -0.3, 1], up: [-0.2, 1, 0.1], size: 30 },
      laid("sewn", ["the barbed suture", "倒刺缝线"], "running", 9, LAID, { out: norm([0.05, -0.36, 0.93]), n: 9, gauge: 0.62 }), ...[0, 6].map((i): PropSpec => ({ id: `lk${i}`, name: n("a locking clip", "Hem-o-lok夹"), model: "lock-clip", at: LAID[i], dir: norm([0.05, -0.36, 0.93]), up: [0, 1, 0.36], size: 7 })),
      laid("inner", ["the drain inside the kidney", "肾内引流管"], "line", 3.2, [K.skin(26, 26, 3, -6), K.skin(26, 26, 4, 3), [-10, -34, -24], [6, -58, -4], [28, -84, 14]], { mat: "rubber" }), laid("drain", ["the drain beside the kidney", "肾窝引流管"], "line", 4.6, [[-34, 30, -80], [6, 30, -80], [44, 26, -76], [70, 6, -58], [84, -30, -16], [92, -70, 12]], { mat: "rubber", holes: 7 }),
    ],
    spots: { pole: K.skin(34, 22, 0), scan: K.skin(24, 25, 1), low: K.skin(-20, 24, 0), vessels: [-6, 36, -88], pleura: [-88, 26, -46], fold: [20, 44, -76] },
    lo: [-110, -72, -112], hi: [110, 76, 10], drape: f.drape, breathes: [-1.1, 0, 0.6],
  };
}
/* ---------------- the kidney split over the tumour, close to ---------------- */
const TC: V3 = [-3, 1, -36];
function split(): FieldSpec {
  const tumour = rough(blend(2.4, ellipsoid(TC, [11.5, 8.6, 8.4]), ellipsoid(add(TC, [8, 1.4, 1]), [6.4, 5.8, 6]), ellipsoid(add(TC, [-7, -1, 2]), [6, 5.4, 5]), ellipsoid(add(TC, [1, 1, 5.5]), [6.4, 5, 4.4])), 1.5, 6, 6), cup: Sdf = (x, y, z) => Math.max(blend(3, grow(tumour, 3), ellipsoid(add(TC, [0, 0, -2]), [16, 11.6, 8.8]))(x, y, z), -tumour(x, y, z) - 0.6, z - TC[2] - 1.5 - 1.6 * noise3(x / 5, y / 5, 3));
  const f = renalBed({
    long: 56, wide: 31, deep: 19, calyx: { r: [14.6, 10.6, 9.4], at: TC }, see: 88, stumps: [[[-17, 8, 0], "artery"], [[16, -8, 0], "vein"], [[13, 9, 0], "artery"], [[-15, -8, 0], "vein"]],
    volumes: [{ id: "tumour", name: n("the tumour in the upper calyx of the kidney", "上盏内肿瘤"), solid: tumour, lo: add(TC, [-17, -13, -12]), hi: add(TC, [18, 13, 14]), h: 0.5, moves: 0.5, critical: true, layers: [{ kind: "sc-fish" }] }, { id: "cup", name: n("the wall of the calyx, all round the tumour", "肿瘤周围肾盏壁"), solid: cup, lo: add(TC, [-20, -15, -14]), hi: add(TC, [20, 15, 5]), h: 0.55, moves: 0.5, layers: [{ kind: "urothelium" }] }],
    regions: { cuff: { in: "cup", region: (x, y, z) => Math.max(TC[2] - 2.5 - z, 1.7 - tumour(x, y, z)), lo: add(TC, [-20, -15, -5]), hi: add(TC, [20, 15, 5]), name: n("the wall of the calyx, outside the tumour", "肿瘤外侧肾盏壁") } },
    margins: [{ id: "mass", in: "tumour", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [TC], name: n("the tumour with its calyx", "肿瘤及所在肾盏") }, { id: "shell", in: "cup", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [add(TC, [13, 0, -2])], name: n("the wall of the calyx", "肾盏壁") }],
    props: [{ id: "soak", name: n("the saline standing in the hollow", "残腔内盐水"), model: "sc-pool", at: [0, 1, -19], dir: [0, 0, 1], up: [0, 1, 0], size: 13, args: { rx: 25, ry: 14 } }, laid("tube", ["the drain inside the kidney", "肾内引流管"], "line", 3.2, [add(TC, [-7, -1, -4]), add(TC, [1, -1, -3]), [10, -5, -26], [19, -10, -12], [30, -26, 4], [44, -46, 20]], { mat: "rubber" })],
    spots: { growth: add(TC, [0, 0, 9]), hollow: add(TC, [0, 0, -8]) },
  });
  return f;
}
const skin = (): FieldSpec => {
  const s = interspace({ len: 200, name: ["the cut in the eleventh space, along the old scar", "第11肋间切口（沿原切口瘢痕两端延长）"], space: ["the muscle of the eleventh space", "第11肋间肌"], fat: 11, muscle: 14, size: 286, max: 92, fine: 112, beyond: [{ id: "fat", name: n("the fat behind the peritoneum", "腹膜后脂肪"), solid: rough(ellipsoid([10, -6, -108], [150, 90, 62]), 4, 16, 5), lo: [-150, -100, -112], hi: [160, 90, -34], h: 3.2, moves: 0.4, still: true, layers: [{ kind: "perirenal" }] } as VolSpec] });
  const v = s.volumes[0], old = tube([-62, -40, -18, 4, 26, 48].map((x): V3 => { const y = -0.16 * x + 0.9 * noise3(x / 9, 2, 2); return [x, y, -0.0005 * x * x + 0.6]; }), 2.4), wide: Sdf = (x, y, z) => Math.max(old(x, y, 0) + 0.8 * noise3(x / 4, y / 4, 3), -z - 14);
  v.layers = [{ kind: "scar", in: wide }, ...v.layers]; v.name = n("the skin, fat and muscles of the flank", "腰部皮肤、皮下脂肪及肌层");
  s.props = (s.props ?? []).filter((q) => q.id !== "guard"); s.props.push(laid("tail", ["the drains", "引流管"], "line", 4.4, [[96, -46, -4], [100, -52, 8], [112, -66, 12], [128, -92, 4]], { mat: "rubber" }));
  s.spots = { ...(s.spots ?? {}), scar: [0, 0, 1], pleura: [-46, 14, -40] };
  return s;
};
const lost = (ml: number) => (t: Theatre): void => { t.body.lose(ml); };
op({
  num: 24, field: flankOpen, also: { skin, split },
  steps: {
    incision: [
      { do: "look", in: "skin", spots: ["scar"], s: 1, say: n("The old scar runs in the line of the eleventh space. The cut goes along it and on past both ends, 20 cm in all", "原斜行瘢痕位于第11肋间方向，沿瘢痕向两端延长，切口全长约20 cm") },
      { do: "cut", slit: "wound", to: 4, say: n("Through the skin, along the scar", "沿瘢痕切开皮肤") }, { do: "cut", slit: "wound", tool: "bovie", say: n("Fat, the two oblique muscles and the transversus in front, latissimus and serratus behind", "切开皮下组织、腹外斜肌、腹内斜肌、腹横肌及后方背阔肌、下后锯肌"), then: lost(8) }, { do: "seal" }, { do: "open", slit: "wound", share: 0.7 },
      { do: "hold", at: "pleura", tool: "hand", s: 1.8, of: n("the fold of the pleura: sweep it up off the inside of the twelfth rib with a finger before going deep", "胸膜反折：切开深层前用手指自第12肋内面向上推开") },
      { do: "cut", slit: "space", tool: "bovie", say: n("Open the muscle of the space along the upper edge of the rib below", "沿下位肋骨上缘切开肋间肌") }, { do: "open", slit: "space", first: (t) => { t.field.slit("wound").want = 90; } },
    ],
    exposure: [
      { do: "place", in: "main", prop: "push", tool: "hand", tol: 7, say: n("The spreader is in. Push the peritoneum forward with a moist pack", "置入自动拉钩，以湿纱垫将腹膜推向腹侧") }, { do: "place", prop: "blade", tool: "hand", tol: 7, say: n("Hold it there with a deep blade", "以深部拉钩固定") },
      { do: "cut", slit: "gerota", tool: "scissors", say: n("Open Gerota's fascia with scissors, along the kidney", "剪刀沿肾长轴剪开Gerota筋膜") }, { do: "open", slit: "gerota" },
      { do: "clear", region: "fat", tool: "peanut", share: 0.68, say: n("Push the fat off the upper half of the kidney", "钝性分离肾中上部表面脂肪"), then: lost(6) },
      { do: "look", spots: ["pole", "low"], say: n("The upper pole is uneven, but no tumour shows anywhere on the surface", "肾上极表面不平整，但表面未见肿瘤") },
    ],
    ultrasound: [{ do: "hold", at: "scan", tool: "ultrasound", s: 2.6, of: n("the middle and upper part of the kidney: slide the probe slowly until the dark mass comes in", "肾中上部：缓慢移动探头，直至出现低回声肿块"), reads: { label: n("depth of the dark mass", "低回声肿块距表面深度"), from: 0, to: 14, unit: "mm", digits: 0 } }],
    clamp: [
      { do: "clear", region: "hilum", tool: "peanut", share: 0.5, say: n("Free the renal vessels", "游离肾血管") },
      { do: "clip", tube: "artery", at: [0.5], kind: "clamp", tool: "vessel-clamp", say: n("Clamp the artery first", "先阻断肾动脉"), then: (t) => lay(t, "dogA") }, { do: "clip", tube: "vein", at: [0.5], kind: "clamp", tool: "vessel-clamp", say: n("Then the vein", "再阻断肾静脉"), then: (t) => lay(t, "dogV") },
      { do: "press", label: n("Start the clock", "开始计时"), cue: "click" },
    ],
    excise: [
      { do: "cut", slit: "paren", tool: "scalpel", say: n("Open the kidney along its outer border, over the mass", "于肿块表面沿肾外侧缘切开肾实质"), then: lost(20) }, { do: "open", slit: "paren" },
      { do: "look", in: "split", spots: ["growth"], first: (t) => { for (const q of t.field.tubes.keys()) t.field.trim(q, 0.25, 1); }, say: n("In the upper calyx: soft, pale tissue like fish flesh. Probably a cancer of the renal pelvis", "上盏内见鱼肉样组织，考虑肾盂癌") },
      { do: "eat", region: "cuff", tool: "sc-fine", share: 0.62, say: n("Cut through the wall of the calyx outside the tumour, all the way round. Do not touch the tumour itself", "于肿瘤外侧环形剪开肾盏壁，不触碰瘤体") },
      { do: "take", margin: "mass", tool: "forceps", first: (t) => { t.field.vols.get("tumour")!.spec.critical = false; }, say: n("Lift it out whole, with its calyx, straight into a bag", "将肿瘤连同肾盏完整取出，直接装入标本袋"), then: (t) => { t.toss("shell"); lost(12)(t); } },
    ],
    instil: [
      { do: "wash", at: "hollow", ml: 150, of: n("the hollow, quickly, with warm saline: the clock is running", "残腔（温生理盐水快速冲洗，注意缺血计时）"), then: (t) => pour(t, "soak") },
      { do: "dry", say: n("Suck it dry and go straight to the repair", "吸净液体，随即修补"), then: (t) => t.field.show("soak", false) },
    ],
    repair: [
      { do: "seal", tool: "bipolar", share: 0.6, say: n("Small vessels in the cut face", "处理创面小血管") }, { do: "place", prop: "tube", tool: "forceps", tol: 4, say: n("Leave a drain inside the kidney", "留置肾内引流管一根") },
      { do: "stitch", slit: "pelvis", n: 5, say: n("Close the gap in the calyx with 3-0 barbed suture", "3-0倒刺线缝合肾盏缺损") }, { do: "stitch", slit: "floor", n: 5, say: n("One run along the base, over the vessels", "沿基底连续缝合一层，关闭血管断端") },
      { do: "hold", at: "thread", tool: "needle", s: 1.4, of: n("the end of the suture: draw it up until the edges meet", "缝线尾端：逐步收紧使创缘对合"), then: (t) => { drawTight(t); t.field.show("tube", false); } }, { do: "stitch", slit: "groove", n: 7, say: n("Close the surface of the kidney with 2-0 barbed suture", "2-0倒刺线连续缝合肾表面实质"), then: runOn("groove", "runner") },
      { do: "place", prop: "lock0", tool: "clip", tol: 4 }, { do: "place", prop: "lock1", tool: "clip", tol: 4 },
      { do: "unclamp", in: "main", tube: "vein", first: (t) => { t.field.show("kidney", false); t.field.show("mended"); const s = t.field.slit("paren"); s.sealed = true; lay(t, "sewn", "lk0", "lk6", "inner"); mop(t); }, then: (t) => t.field.show("dogV", false), say: n("Clamps off, the vein first", "松开阻断钳，先松静脉") }, { do: "unclamp", tube: "artery", then: (t) => { t.field.show("dogA", false); lost(24)(t); } },
      { do: "look", spots: ["scan", "vessels"], say: n("The kidney is firm and pink again and the seam stays dry", "肾脏恢复红润、张力良好，缝合处无活动性出血") },
    ],
    closure: [
      { do: "stitch", slit: "gerota", n: 6, say: n("Draw Gerota's fascia over the wound in the kidney, No. 4 silk", "以4号丝线缝合Gerota筋膜，覆盖肾创面"), first: (t) => { t.field.slit("gerota").want = 14; } }, { do: "place", prop: "drain", tool: "forceps", tol: 6, say: n("One drain beside the kidney", "肾窝留置引流管一根") },
      { do: "press", in: "skin", first: (t) => { lay(t, "tail"); t.field.slit("wound").want = 60; t.field.slit("space").want = 8; }, label: n("Table flat, swabs and instruments: count correct", "放平腰桥，纱布器械清点无误"), cue: "tick" },
      { do: "stitch", slit: "space", n: 6, say: n("Close the muscle of the space", "缝合肋间肌") }, { do: "stitch", slit: "wound", n: 10, say: n("Then the muscles, fat and skin, layer by layer", "逐层缝合肌层、皮下及皮肤"), then: lost(6) },
    ],
  },
  hazards: { "pleura-cut": { notes: ["too-deep"] }, piecemeal: { hurts: ["tumour"] } },
  synthetic: [
    "the mass lies about 14 mm deep",
    "artery clamped before vein, vein released first",
    "a quick rinse of the hollow with 150 mL of warm saline; the report soaked it for 5 minutes with gemcitabine here, which is not played because the kidney is clamped and the benefit is unproven",
    "a finger sweep of the pleura before the deep cut",
    "small vessels in the bed touched with bipolar forceps, a run of suture along the base and two locking clips",
    "how the 100 mL of blood loss is shared out over the steps",
    "swab count, and the layers of the closure",
  ],
});
