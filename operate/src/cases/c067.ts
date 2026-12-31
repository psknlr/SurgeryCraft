/** 067 · Root-end microsurgery on 12, a tooth with a deep enamel fold (type III dens invaginatus): rectangular flap, window at the defect, 3 mm of root taken, dye, main canal and fold both cleaned and filled from the root end, collagen membrane over the bone. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { ellipsoid, rough, union, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import type { V3 } from "../core/vec.ts";
import { behind, closed, flap, guards, hang, jaw, laid, mouthVols, papillae, sameIn, seen, shut, teethVol, undye, upright } from "../fields/mouth.ts";
import { n, op } from "./book.ts";

/** The two places where bone is lost: at the root end, and on the lip side of the mid-root. */
const APEX: V3 = [-0.4, 12.6, -0.6], SIDE: V3 = [1.2, 6.4, 3.6];
const crypt = rough(ellipsoid(APEX, [4.2, 3.7, 3.5]), 0.35, 2.2, 5), mid = rough(ellipsoid(SIDE, [2.0, 2.3, 2.6]), 0.35, 1.8, 8), lost = union(crypt, mid);
const thin: Sdf = (x, y, z) => crypt(x, y, z) - 1.1;
const make = (lip = true, fine?: number) => jaw({ arch: "upper", at: 12, teeth: [15, 14, 13, 12, 11, 21, 22, 23], as: { 12: "U2i" }, fold: 19.5, lip: lip ? 0.75 : 0, hollow: lost, fine });
type J = ReturnType<typeof make>;
const FROM = -15.3, TO = -0.1;
const lift = (j: J, base = -15.2) => flap(j, { from: FROM, to: TO, base, sides: [1.6, 1.6], name: ["the rectangular flap, 11 to 13", "11～13矩形黏骨膜瓣"] });
const BEADS: V3[] = [[1.0, 7.2, 5.0], [1.9, 6.0, 4.7], [0.5, 5.6, 5.0], [1.5, 6.6, 5.5]];
const beads: Sdf = (x, y, z) => { let d = 9; for (let i = 0; i < 4; i++) d = Math.min(d, Math.hypot(x - BEADS[i][0], y - BEADS[i][1], z - BEADS[i][2]) - 0.75 + 0.12 * Math.sin(x * 5 + i)); return d; };

function field(): FieldSpec {
  const j = make(), F = lift(j), t = j.tooth(12), boil = j.face(j.gum, t.s + 1.0, -8.2);
  const vols = mouthVols(j, { w: 50, z: [-14, 15], y: [-12, 27], own: [12], boneMore: [{ kind: "collagen", in: () => 9 }, { kind: "jawSpongy", in: (x, y, z) => Math.max(lost(x, y, z) - 0.5, z - 3) }, { kind: "jawThin", in: thin }] }).map((v): VolSpec => v.id !== "gum" ? v : { ...v, solid: (x, y, z) => { const d = v.solid(x, y, z), b = Math.hypot(x - boil[0], y - boil[1], z - boil[2]) - 0.95, h = Math.max(1.3 - Math.abs(d - b), 0) / 1.3; return Math.min(d, b) - h * h * 0.32; }, layers: [{ kind: "granuloma", in: (x, y, z) => Math.hypot(x - boil[0], y - boil[1], z - boil[2]) - 1.1 }, ...v.layers] });
  return {
    ...seen(48, [0, 5, 0], -4),
    volumes: [
      ...vols, closed(vols.find((v) => v.id === "gum")!, [F]), teethVol("t12", [t], 0.24, { more: [{ kind: "porcelain", in: (x, y, z) => t.neck + 0.5 + y }], fill: () => "gutta" }), behind(j),
      { id: "side", name: n("granulation tissue and extruded filler at the mid-root", "根中部肉芽组织及溢出的充填材料"), solid: (x, y, z) => Math.max(Math.min(mid(x, y, z) + 0.15, beads(x, y, z)), 0.05 - t.solid(x, y, z), Math.min(j.bone(x, y, z), lost(x, y, z) + 9 * Math.max(0, z - 5)) - 0.5), hidden: true, lo: [-1.6, 3.2, 0], hi: [4.4, 9.6, 7.2], h: 0.22, moves: 0.2, layers: [{ kind: "bioceramic", in: beads }, { kind: "granuloma" }] },
    ],
    slits: [F.slit, upright(j, F, 0), papillae(j, "pap", [-14.9, -8.5, -0.1]), upright(j, F, 1)],
    margins: [F.margin],
    regions: { sheet: { in: "bone", region: laid(j.whole, (x, y) => Math.hypot((x - 0.3) / 6.2, (y - 9.6) / 6.6) * 6.2 - 6.2, 0.55), lo: [-6.6, 2.6, 1.5], hi: [7.2, 16.8, 8], name: n("the bone defect, under a collagen membrane", "骨缺损（覆盖胶原膜）") } },
    props: guards(19.2),
    spots: { f1: j.face(j.gum, t.s, -14.5), f2: j.face(j.gum, t.s - 7, -13.5), f3: j.face(j.gum, t.s + 6.5, -14), test: j.face(j.gum, t.s - 3, -5), boil, side: [1.2, 6.4, 6], tip: [-0.4, 12.4, 5] },
    lo: [-32, -14, -14], hi: [32, 28, 16],
  };
}
/** Through the microscope, from above the root end. */
function micro(): FieldSpec {
  const j = make(false, 0.3), F = lift(j, -18.6), t = j.tooth(12), lo: V3 = [-10.5, 2, -6.5], hi: V3 = [10.5, 21.5, 8], tip = t.out(0, -13, 0), level = tip[1] - 3;
  const v = mouthVols(j, { w: 13, y: [2, 21.5], own: [12], boneH: 0.19, gumH: 0.3, boneMore: [{ kind: "jawSpongy", in: (x, y, z) => Math.max(lost(x, y, z) - 0.6, z - 2.8) }, { kind: "jawThin", in: thin }] });
  for (const q of v) if (!q.id.startsWith("T")) (q.lo = lo), (q.hi = hi);
  const gum = v.find((q) => q.id === "gum")!, g0 = gum.solid;
  gum.solid = (x, y, z) => Math.max(g0(x, y, z), -F.margin.region(x, y, z));
  // the fold: a wide crooked slot beside the canal, lined with enamel, its old filling thin
  const slot: Sdf = (x, y, z) => { const [u, q, w] = t.into(x, y, z), a = 0.12 * Math.sin(q * 1.3) + 0.1 * Math.sin(w * 4 + 1); return (Math.hypot((u + 0.95 + a) / 0.72, (w - 0.35) / 1.25) - 1 - 0.14 * Math.sin(Math.atan2(w - 0.35, u + 0.95) * 3 + 0.6)) * 0.72; };
  const main: Sdf = (x, y, z) => { const [u, , w] = t.into(x, y, z); return Math.hypot(u - 0.95, w + 0.45) - 0.36; };
  const at = (u: number, w: number, v0: number): V3 => t.out(u, v0, w), on = (u: number, w: number): V3 => { const a = at(u, w, -10); return [a[0], level, a[2]]; };
  const cm = on(0.95, -0.45), ci = on(-0.95, 0.35), dm = at(0.95, -0.45, -7), di = at(-0.95, 0.35, -7), h = 0.13;
  const old: Sdf = (x, y, z) => Math.sin(x * 5.1 + y * 2) + Math.sin(z * 6.3 + y * 3.1) + 0.35;
  return {
    ...seen(16.5, [0, 11.2, 0.6], 35, { view: "micro" }),
    volumes: [
      ...v,
      { id: "root", name: n("the root of 12", "12牙根"), solid: (x, y, z) => Math.max(t.solid(x, y, z), -Math.max(slot(x, y, z) + 0.2, level - 1.4 - y)), lo: [-4.6, 2, -5.2], hi: [4.6, tip[1] + 0.8, 5.4], h, moves: 0, layers: [{ kind: "gutta", in: main }, { kind: "bioceramic", in: (x, y, z) => Math.max(slot(x, y, z), old(x, y, z) * 0.3) }, { kind: "canalOpen", in: slot }, { kind: "crownEdge", in: (x, y, z) => slot(x, y, z) - 0.24 }, { kind: "root", to: 0.3 }, { kind: "dentin" }, { kind: "bioceramic" }] },
      { id: "lesion", name: n("the granulation tissue", "肉芽组织"), solid: (x, y, z) => Math.max(lost(x, y, z) + 0.05, 0.05 - t.solid(x, y, z)), lo: [-5, 3.4, -4.6], hi: [4.4, 17, 6.6], h: 0.21, moves: 0.2, layers: [{ kind: "bioceramic", in: beads }, { kind: "granuloma" }] },
    ],
    regions: {
      window: { in: "bone", region: (x, y, z) => Math.max(thin(x, y, z) - 0.2, 0.9 - z, Math.hypot(x - APEX[0], y - APEX[1] - 0.4) - 3.7, level - 1.1 - y), lo: [-4.3, level - 1.1, 0.9], hi: [3.5, 17, 7.6], name: n("a window in the bone over the root end", "根尖区骨窗") },
      lesion: { in: "lesion", region: (x, y, z) => lost(x, y, z) - 0.4, lo: [-5, 3.4, -4.6], hi: [4.4, 17, 6.6], name: n("the granulation tissue at the root end and the defect", "根尖区及缺损处肉芽组织") },
      fillMain: { in: "root", region: (x, y, z) => { const [u, q, w] = t.into(x, y, z); return Math.max(Math.hypot(u - 0.95, w + 0.45) - 0.62, y - level, -7.1 - q); }, lo: [cm[0] - 1.2, level - 3.4, cm[2] - 1.4], hi: [cm[0] + 1.2, level + 0.05, cm[2] + 1.4], name: n("the main canal, from the root end", "主根管（根尖倒充填）") },
      fillFold: { in: "root", region: (x, y, z) => Math.max(slot(x, y, z) - 0.24, y - level, level - 3 - y), lo: [ci[0] - 1.7, level - 3, ci[2] - 1.9], hi: [ci[0] + 1.6, level + 0.05, ci[2] + 1.9], name: n("the enamel fold, from the root end", "牙内陷腔（根尖倒充填）") },
      openFold: { in: "root", region: (x, y, z) => Math.max(slot(x, y, z) - 0.22, level - 3 - y, y - level - 0.3), lo: [ci[0] - 1.7, level - 3, ci[2] - 1.9], hi: [ci[0] + 1.6, level + 0.3, ci[2] + 1.9], name: n("the enamel fold with its sparse old filling", "牙内陷腔及其稀疏的旧充填物") },
    },
    margins: [{ id: "apex", in: "root", region: (_x, y) => level - y, plane: { at: [0, level, 0], n: [0, 1, 0] }, width: 0.3, lo: [-4.4, level - 0.6, -4.6], hi: [4.4, level + 0.6, 4.6], name: n("the end of the root, 3 mm", "根尖3 mm") }],
    spots: { cm, ci, dm, di, face: [0, level, 0], crack: [0, level, 1.8], floor: [0, 14, -2], bleed: [2.4, 13.4, -2.4] },
    lo, hi,
  };
}
const leave = (t: Theatre): void => {
  sameIn(t, "bone", (x, y, z) => Math.max(Math.hypot(x - APEX[0], y - APEX[1] - 0.4) - 3.6 + 0.4 * Math.sin(x * 1.7 + y), 0.6 - z), [-4.6, 8, 0.4], [4, 17, 8]);
  sameIn(t, "t12", (x, y) => 9.9 - y + 0 * x, [-5, 9.4, -6], [5, 15, 6]);
  t.field.show("side", false);
};
op({
  num: 67, field, also: { micro },
  steps: {
    "local-anaesthesia": [
      { do: "inject", tool: "dental-syringe", spots: ["f1", "f2", "f3"], ml: 1.7, swell: 0.45, of: n("articaine over 11 to 13: aspirate, then inject slowly", "11～13区阿替卡因局部浸润：先回抽，再缓慢推注") },
      { do: "hold", at: "test", s: 1.4, of: n("the gum over 12: is it numb?", "12处牙龈：是否已麻木"), reads: { label: n("Numb", "麻醉起效"), from: 0, to: 100, unit: "%" } },
    ],
    flap: [
      { do: "cut", slit: "flap-cut", tool: "microblade", say: n("Cut from the mesial of 13 round the necks to the mesial of 11, with an upright cut at each end", "自13近中沿龈沟切至11近中，两端各作一纵行切口") },
      { do: "sep", margin: "flap", tool: "jaw-elevator", share: 0.8, say: n("Slip the elevator under the periosteum and free the flap from the bone", "骨膜剥离器贴骨面剥离，掀起黏骨膜瓣") },
      { do: "flap", margin: "flap", turn: 2.5, first: (t) => { hang(t, lift(make())); t.field.show("side"); }, say: n("Take the free edge and turn the flap up out of the way", "提起瓣的游离缘，向上翻开") },
      { do: "look", spots: ["side", "tip"], s: 1, say: n("Find the lost bone at the mid-root, with white filler in it, and the thin bone over the root end", "查看根中部骨缺损及溢出的iRoot BP，以及根尖区变薄的骨面") },
    ],
    osteotomy: [{ do: "eat", in: "micro", region: "window", tool: "bur-round", share: 0.8, say: n("Take the thin bone down at the defect until the root end shows", "自缺损处去骨开窗，直至显露根尖") }],
    curettage: [{ do: "eat", region: "lesion", tool: "micro-curette", share: 0.82 }, { do: "wash", at: "floor", ml: 60 }, { do: "dry" }, { do: "seal" }],
    resection: [
      { do: "dial", label: n("angle of the cut off a right angle to the root", "截根面与牙体长轴垂直面的夹角"), unit: "°", min: 0, max: 45, step: 5, start: 30, ok: [0, 10] },
      { do: "saw", margin: "apex", tool: "bur-fissure", say: n("Cut straight across the root, 3 mm from its end, under saline", "生理盐水冷却下，距根尖3 mm处垂直截断牙根") }, { do: "take", margin: "apex", tool: "forceps" },
    ],
    staining: [
      { do: "inject", spots: ["face", "crack"], tool: "dye", ml: 0.1, tint: 1, swell: 0.75, say: n("Paint dye over the cut surface", "染色剂涂布根尖断面") },
      { do: "wash", at: "face", ml: 20, then: undye }, { do: "dry" },
      { do: "look", spots: ["cm", "ci", "crack"], s: 0.9, say: n("Look all round the cut surface: no crack, the main canal, and the large crooked opening of the fold", "仔细检查断面：无明显裂纹，可见主根管及粗大不规则的内陷开口") },
    ],
    retroprep: [
      { do: "drill", at: "cm", to: "dm", r: 0.58, vol: "root", tool: "ultratip", of: n("the main canal, along the root", "主根管（沿牙体长轴）") },
      { do: "drill", at: "ci", to: "di", r: 0.6, vol: "root", tool: "ultratip", of: n("the enamel fold, along the root", "牙内陷腔（沿牙体长轴）"), then: (t) => t.clear("openFold") },
      { do: "wash", at: "face", ml: 20 },
    ],
    retrofill: [{ do: "dry", say: n("Dry the two cavities", "干燥两处倒预备腔") }, { do: "pack", region: "fillMain", layer: 6, tool: "micro-packer" }, { do: "pack", region: "fillFold", layer: 6, tool: "micro-packer" }, { do: "look", spots: ["cm", "ci"], s: 0.7, say: n("Check that both fillings are flush and dense", "确认两处充填致密、与断面平齐") }],
    membrane: [{ do: "pack", in: "main", region: "sheet", layer: 0, tool: "sheet-forceps", first: leave, say: n("Lay the collagen membrane over the bone defect and smooth it down", "将胶原膜平铺于骨缺损表面并压贴") }],
    closure: [
      { do: "flap", margin: "flap", turn: 0.001, say: n("Turn the flap back over the membrane", "将瓣复位，覆盖胶原膜"), then: (t) => shut(t, lift(make())) },
      { do: "stitch", slit: "pap", n: 3, say: n("Stitch the papillae back between the teeth", "缝合龈乳头") }, { do: "stitch", slit: "flap-a", n: 3 }, { do: "stitch", slit: "flap-b", n: 3 },
    ],
  },
  hazards: { "steep-bevel": { notes: ["setting"] } },
  synthetic: [
    "local anaesthetic: volume (1.7 mL) and places of injection", "how far the upright cuts run and how the papillae are lifted", "size of the two bone defects", "a cut within 10° of a right angle asked for (the record's own angle is not given, and its commentary calls the cut steep)", "blue dye (the dye is not recorded)", "3 mm depth of both root-end cavities", "saline for each wash (20 or 60 mL)", "shape of the fold on the cut surface", "number and kind of stitches",
  ],
});
