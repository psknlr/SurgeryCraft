/** 094 · A gum growth over 46 taken off whole, and the gap covered in two layers: a connective tissue graft from the palate under a flap moved over from in front. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { box, ellipsoid, rough, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import type { V3 } from "../core/vec.ts";
import { behind, closed, film, flap, guards, hang, jaw, laid, mouthVols, palate, papillae, seen, shut, teethVol, undye, upright, type Flap } from "../fields/mouth.ts";
import { n, op } from "./book.ts";

const make = () => jaw({ arch: "lower", at: 46, teeth: [48, 47, 46, 45, 44, 43], fold: 17.5, lip: 0.8, loss: (s) => -1.2 * Math.exp(-(((s + 34.3) / 4.4) ** 4)) });
type J = ReturnType<typeof make>;
const smin = (a: number, b: number, k: number): number => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
/** The growth: about 12 × 9 mm, its foot reaching past the edge of the firm gum. */
const lump = (j: J): { f: Sdf; c: V3 } => { const c = j.face(j.gum, j.tooth(46).s, -2.6), a = ellipsoid([c[0], c[1], c[2] + 0.2], [6.0, 4.5, 3.6]); return { c, f: (x, y, z) => a(x, y, z) + 0.55 * fbm3(x / 3.2, y / 3.2, z / 3.2, 2) + 0.12 * fbm3(x / 0.9, y / 0.9, z / 0.9, 2) }; };
const side = (j: J): Flap => { const a = j.tooth(46), b = j.tooth(44); return flap(j, { from: a.s + a.half - 1.2, to: b.s + b.half - 0.6, base: -12.4, sides: [0.6, 1.8], name: ["the flap from in front of 46", "46近中侧向瓣"] }); };
/** Where its edges lie once it has been moved back over 46 and up. */
const moved = (j: J): Flap => { const a = j.tooth(46), b = j.tooth(45); return flap(j, { id: "after", from: a.s - a.half + 0.2, to: b.s - 1.0, base: -12, sides: [1.0, 2.4] }); };

function field(): FieldSpec {
  const j = make(), F = side(j), G = moved(j), t = j.tooth(46), L = lump(j), c = L.c;
  const vols = mouthVols(j, { w: 50, y: [-24, 12], own: [46], boneMore: [{ kind: "ctg", in: () => 9 }] }), gum = vols.find((v): v is VolSpec => v.id === "gum")!, g0 = gum.solid;
  const base: Sdf = (x, y, z) => Math.hypot((x - c[0]) / 7.0, (y - c[1]) / 5.4) * 5.4 - 5.4;
  gum.solid = (x, y, z) => Math.max(smin(g0(x, y, z), L.f(x, y, z), 1.6), 0.05 - t.solid(x, y, z), 0.02 - j.whole(x, y, z));
  gum.layers = [{ kind: "epulis", in: (x, y, z) => L.f(x, y, z) - 0.4 }, ...gum.layers];
  const bone = vols.find((v): v is VolSpec => v.id === "bone")!, b0 = bone.solid, cy = j.at(t.s, j.crest(t.s) - 1.6, 0)[1];
  const ledge: Sdf = (x, y, z) => Math.max(j.whole(x, y, z) - 0.55 - 0.75 * noise3(x / 1.1, y / 1.1, z / 1.1), Math.hypot((x - c[0]) / 5.4, (y - cy) / 1.5) * 1.5 - 1.5, 0.08 - t.solid(x, y, z), 2 - z);
  bone.solid = (x, y, z) => Math.min(b0(x, y, z), ledge(x, y, z));
  const cover: Sdf = (x, y) => Math.max(Math.abs(x - c[0]) - 7.5, Math.abs(y - c[1] + 1.6) - 2.6), lay = laid((x, y, z) => Math.min(j.whole(x, y, z), t.solid(x, y, z)), cover, 1.1);
  const across = (v: number): V3[] => [-7, -3.5, 0, 3.5, 7].map((k) => j.face((x, y, z) => Math.min(j.whole(x, y, z), t.solid(x, y, z)) - 1.0, t.s + k, v));
  return {
    ...seen(46, [2.5, -3.4, 0], 6),
    volumes: [
      ...vols, closed({ ...gum, solid: g0, layers: gum.layers.slice(1) }, [G]), teethVol("t46", [t], 0.27, { tones: false }), behind(j),
      film(j, (x, y, z) => Math.max(base(x, y, z) - 1.4, y - j.at(t.s, 0.6, 0)[1]), [c[0] - 9, c[1] - 7.4, 0], [c[0] + 9, c[1] + 6, 9], 0.27),
    ],
    slits: [
      F.slit,
      { id: "split", name: n("the split-thickness cut below 46", "46根方半厚切口"), path: [-6, -3, 0, 3, 6].map((k) => j.face(j.gum, t.s + k, -10.8 - 0.03 * k * k)), out: [0, 0, 1], depth: 1.0, max: 3, spring: 0.7, in: ["gum"], thread: "vicryl" },
      { id: "anchor", name: n("the graft, to its bed", "移植物与受植床"), path: across(j.at(t.s, 0, 0)[1] + c[1] - 1.2), out: [0, 0, 1], depth: 1, max: 0.4, in: ["bone"], thread: "vicryl" },
      papillae(j, "pap", [t.s - t.half, t.s + t.half, j.tooth(45).s + 3], { thread: "vicryl" }), upright(j, G, 0, { thread: "vicryl" }), upright(j, G, 1, { thread: "vicryl" }),
      { id: "apical", name: n("the lining below the flap, to take the pull off it", "瓣根方黏膜（分散张力）"), path: [-6, -2, 2, 6].map((k) => j.face(j.gum, t.s + k, -12.6)), out: [0, 0, 1], depth: 1, max: 0.4, in: ["closed"], thread: "silk" },
    ],
    margins: [F.margin, { id: "epulis", in: "gum", region: (x, y, z) => Math.max(base(x, y, z), 0.5 - z), width: 0.45, lo: [c[0] - 7.6, c[1] - 6, 0.6], hi: [c[0] + 7.6, c[1] + 6, c[2] + 6], name: n("the growth on the gum of 46", "46颊侧牙龈肿物") }],
    regions: {
      film: { in: "film", region: base, lo: [c[0] - 7, c[1] - 5.4, 0.4], hi: [c[0] + 7, c[1] + 5.4, 9], name: n("the bone and the root of 46 in the gap", "缺损区骨面与46根面") },
      ledge: { in: "bone", region: (x, y, z) => Math.max(ledge(x, y, z) - 0.3, 0.12 - j.whole(x, y, z)), lo: [c[0] - 5.6, c[1] - 6, 1.5], hi: [c[0] + 5.6, c[1] + 4, 8.5], name: n("the rough edge of the bone", "不规则牙槽骨缘") },
      ctg: { in: "bone", region: lay, lo: [c[0] - 8, c[1] - 5, 0], hi: [c[0] + 8, c[1] + 2, 10], name: n("the graft bed over the root of 46", "46根面受植区") },
    },
    props: guards(-16.6, { up: false, at: [2, -16.6, 7.6] }),
    spots: { f1: j.face(j.gum, t.s - 7, -13), f2: j.face(j.gum, t.s + 2, -13.5), f3: j.face(j.gum, t.s + 12, -12.5), test: j.face(j.gum, t.s + 12, -3), root: [c[0], j.at(t.s, -0.4, 0)[1], t.at[2] + 5], root2: [c[0] - 2.4, j.at(t.s, -0.8, 0)[1], t.at[2] + 5], low: j.face(j.gum, t.s, -8) },
    lo: [-28, -26, -14], hi: [32, 14, 16],
  };
}
/** The right side of the palate, where the graft comes from. */
const P0 = (): ReturnType<typeof palate> => palate({ teeth: [13, 14, 15, 16, 17], mid: [-20, -17] });
function donor(): FieldSpec {
  const p = P0(), sA = p.J.tooth(16).s, sB = p.J.tooth(14).s, m = (sA + sB) / 2 + 0.6, W = -8.6;
  const inside = (over: number): Sdf => (X, Y, Z) => { const q = p.to(X, Y, Z), [s, w] = p.J.arch(q[0], q[2]); return Math.max(Math.abs(s - m) - 7.5 - over, Math.abs(w - W) - 2.5 - over, -p.surf(X, Y, Z) - 1.55 - over * 0.2); };
  const g = inside(0), hole = inside(0.1), lo: V3 = [-19, -17, -20], hi: V3 = [20, 19, 6], c = p.at(m, W), ring: V3[] = [];
  for (let i = 0; i <= 15; i++) for (const w of [-2.5, 2.5]) ring.push(p.at(m - 7.5 + i, W + w, -0.4));
  for (let i = 1; i < 5; i++) for (const s of [-7.5, 7.5]) ring.push(p.at(m + s, W - 2.5 + i, -0.4));
  for (let i = 0; i < 15; i++) for (let k = 0; k < 5; k++) ring.push(p.at(m - 7 + i, W - 2 + k, -2.0));
  const art = [-24, -18, -12, -6, 0, 6].map((k) => p.at(sA + 6 + k + 18 - 8, -14.2 + 0.06 * k, -3.4));
  return {
    ...seen(40, [1.6, 0, -4], 0),
    volumes: [...p.teeth([13, 14, 15, 16, 17]), { id: "roof", name: n("the lining of the palate", "腭黏膜"), solid: p.gum, lo, hi, h: 0.34, moves: 0.25, layers: p.gumLayers }, { id: "bone", solid: p.bone, lo: [lo[0], lo[1], -24], hi, h: 0.6, moves: 0, still: true, layers: [{ kind: "jawbone" }] }],
    tubes: [{ id: "gpa", name: n("the greater palatine artery", "腭大动脉"), kind: "artery", pts: art, r: 0.8, flow: "artery", critical: true, moves: 0.2 }],
    slits: [{ id: "cross", name: n("the sponge over the donor site", "供区明胶海绵"), path: [-7, -3.5, 0, 3.5, 7].map((k) => p.at(m + k, W, 0.3)), out: [0, 0, 1], depth: 1, max: 5, in: ["roof"], thread: "silk" }],
    margins: [{ id: "strip", in: "roof", region: g, along: ring, width: 0.4, lo: [c[0] - 9, c[1] - 9, c[2] - 6], hi: [c[0] + 9, c[1] + 9, c[2] + 6], name: n("the strip of palate, 15 × 5 mm", "腭侧15×5 mm组织条") }],
    regions: { sponge: { in: "roof", region: (X, Y, Z) => Math.max(hole(X, Y, Z) - 0.1, p.surf(X, Y, Z) - 0.5), lo: [c[0] - 9, c[1] - 9, c[2] - 6], hi: [c[0] + 9, c[1] + 9, c[2] + 6], name: n("the donor site, under a gelatin sponge", "供区（覆盖明胶海绵）") } },
    spots: { d1: p.at(m - 5, W - 0.5), d2: p.at(m + 5, W - 0.5), test: p.at(m, W), foramen: p.at(sA - 9, -14), mid: c },
    lo, hi,
  };
}
/** The strip on the tray: its skin side is trimmed off. */
function tray(): FieldSpec {
  const f: Sdf = (x, y, z) => box([0, 0, 1.4 + 0.25 * Math.sin(x * 0.4)], [7.5, 2.5, 0.8], 0.5)(x, y, z) + 0.12 * fbm3(x / 1.4, y / 1.4, z / 1.4, 2), top = (x: number, z: number): number => z - 1.66 - 0.25 * Math.sin(x * 0.4);
  return {
    ...seen(24, [0, 0, 0], -22),
    volumes: [
      { id: "wet", solid: (x, y, z) => (z - 0.35 * fbm3(x / 5, y / 5, 1, 2) + 0.05 * Math.sin(x * 5.2) * Math.sin(y * 5.2)) * 0.9, lo: [-19, -14, -2.5], hi: [19, 14, 1], h: 0.22, moves: 0, still: true, layers: [{ kind: "gauzeWet" }] },
      { id: "graft", name: n("the graft", "移植物"), solid: f, lo: [-8.6, -3.6, -0.2], hi: [8.6, 3.6, 3.4], h: 0.15, moves: 0.3, layers: [{ kind: "palatal", in: (x, _y, z) => -top(x, z) }, { kind: "ctg" }] },
    ],
    regions: { skin: { in: "graft", region: (x, _y, z) => -top(x, z), lo: [-8, -3.2, 1.3], hi: [8, 3.2, 3], name: n("the surface layer of the graft", "移植物表面上皮层") } },
    spots: { a: [-7, 0, 2], b: [7, 0, 2], mid: [0, 0, 2] }, lo: [-14, -10, -3], hi: [14, 10, 8],
  };
}
const F0 = (): Flap => side(make());
op({
  num: 94, field, also: { donor, tray },
  steps: {
    "local-anaesthesia": [
      { do: "inject", tool: "dental-syringe", spots: ["f1", "f2", "f3"], ml: 1.7, swell: 0.45, of: n("4% articaine at 43 to 47, cheek and tongue sides: aspirate, then inject slowly", "43～47颊侧及舌侧4%阿替卡因浸润：先回抽，再缓慢推注") },
      { do: "inject", in: "donor", tool: "dental-syringe", spots: ["d1", "d2"], ml: 0.8, swell: 0.5, of: n("4% articaine at 14 to 17, cheek and palate sides", "14～17颊侧及腭侧4%阿替卡因浸润") },
      { do: "hold", at: "test", s: 1.4, of: n("the palate: is it numb?", "腭侧：是否已麻木"), reads: { label: n("Numb", "麻醉起效"), from: 0, to: 100, unit: "%" } },
      { do: "hold", in: "main", at: "test", s: 1.2, of: n("the gum round 46: is it numb?", "46区牙龈：是否已麻木"), reads: { label: n("Numb", "麻醉起效"), from: 0, to: 100, unit: "%" } },
    ],
    excision: [
      { do: "sep", in: "main", margin: "epulis", tool: "microblade", share: 0.75, say: n("Cut round the growth and under it, down to the bone, and leave none of its foot", "沿肿物基底周围及深面切开至骨面，完整切除不留残蒂") },
      { do: "take", margin: "epulis", say: n("Take the growth off whole", "完整取下肿物") },
      { do: "press", label: n("Label the growth and send it for histology", "标本贴签，送病理检查"), cue: "click" }, { do: "seal" },
    ],
    flap: [
      { do: "clear", region: "film", tool: "jaw-elevator", share: 0.75, say: n("Raise the full thickness of the edges and curette the bed clean, until bone and the root of 46 show", "全厚翻瓣并搔刮肉芽组织，显露骨面及46根面") },
      { do: "eat", region: "ledge", tool: "bur-round", share: 0.55, say: n("Smooth the rough edge of the bone", "修整牙槽骨外形") },
    ],
    release: [{ do: "cut", slit: "split", tool: "microblade", say: n("Below 46 split the lining only, not down to bone, so that the flap can come up without pull", "46根方仅作半厚切开（不达骨面），使瓣可无张力冠向移动") }],
    "lateral-flap": [
      { do: "cut", slit: "flap-cut", tool: "microblade", say: n("Outline a flap in the firm gum in front of 46", "于46近中健康角化龈处设计侧向瓣并切开") },
      { do: "sep", margin: "flap", tool: "jaw-elevator", share: 0.8 }, { do: "flap", margin: "flap", turn: 2.4, first: (t) => hang(t, F0()), say: n("Turn it down to clear the bed for the graft", "翻开瓣，显露受植区") },
    ],
    "root-conditioning": [
      { do: "hold", at: "root", tool: "scaler", s: 2.2, of: n("the bare root of 46, stroke by stroke with the hand curette", "46裸露根面（手工刮治）") },
      { do: "inject", spots: ["root", "root2"], tool: "dye", ml: 0.3, tint: 1, swell: 0.62, say: n("Lay 17% EDTA gel on the root", "根面涂布17% EDTA凝胶") },
      { do: "hold", at: "root", tool: "hand", s: 2.4, say: n("Leave it for 2 minutes", "静置2 min"), reads: { label: n("EDTA on the root", "EDTA作用时间"), from: 0, to: 120, unit: "s" } },
      { do: "wash", at: "root", ml: 100, then: undye, of: n("the gel, with saline", "凝胶（生理盐水冲洗）") },
    ],
    harvest: [
      { do: "look", in: "donor", spots: ["foramen", "mid"], s: 0.8, say: n("The artery comes forward from its hole at the back. Stay in front of it, near the teeth", "腭大动脉自后方腭大孔前行。取材应避开该处，靠近牙列") },
      { do: "sep", margin: "strip", tool: "microblade", share: 0.8, say: n("Cut a strip 15 × 5 mm, about 1.5 mm deep, no deeper", "切取15×5 mm组织条，深约1.5 mm，勿过深") }, { do: "take", margin: "strip" }, { do: "hold", at: "mid", tool: "swab", s: 2, of: n("the donor site, under pressure", "供区压迫止血") },
      { do: "eat", in: "tray", region: "skin", tool: "de-epith", share: 0.65, say: n("On wet gauze: shave the surface layer off, to leave connective tissue 1 mm thick", "湿纱布上去除上皮层，保留约1 mm厚结缔组织") },
      { do: "look", spots: ["a", "b"], s: 0.7, say: n("Measure it: 15 × 5 × 1 mm", "测量：15 mm×5 mm×1 mm") },
    ],
    "graft-fix": [
      { do: "pack", in: "main", region: "ctg", layer: 0, tool: "sheet-forceps", say: n("Lay the graft over the root of 46 and the bone round it", "将结缔组织移植物覆盖于46根面及周围骨面") },
      { do: "stitch", slit: "anchor", n: 4, say: n("Anchor the graft with 5-0 absorbable stitches", "5-0可吸收线固定移植物") },
    ],
    "flap-suture": [
      { do: "flap", margin: "flap", turn: 0.001, then: (t) => { shut(t, F0()); t.field.show("film", false); const s = t.field.slit("anchor"); s.stitches.length = 0; t.field.epoch++; }, say: n("Move the flap back over 46 and up to the crown, so that it covers the graft", "将瓣向远中侧向移位并冠向复位，完全覆盖移植物") },
      { do: "stitch", slit: "pap", n: 3, say: n("5-0 absorbable stitches at the papillae", "5-0可吸收线缝合龈乳头") }, { do: "stitch", slit: "after-a", n: 2 }, { do: "stitch", slit: "after-b", n: 3 },
      { do: "stitch", slit: "apical", n: 3, say: n("4-0 non-absorbable single stitches below, to break the pull", "根方4-0不可吸收线间断缝合，分散张力") },
    ],
    "donor-closure": [
      { do: "pack", in: "donor", region: "sponge", layer: 4, tool: "sheet-forceps", say: n("Fill the donor site with a gelatin sponge", "供区覆盖明胶海绵") },
      { do: "stitch", slit: "cross", n: 4, say: n("Hold it in with 4-0 non-absorbable stitches across", "4-0不可吸收线跨越缝合固定") }, { do: "hold", at: "mid", tool: "swab", s: 2, of: n("saline gauze on the palate, pressed lightly", "盐水纱布轻压供区") },
    ],
  },
  hazards: { "deep-harvest": { hurts: ["gpa"], notes: ["too-deep"] } },
  synthetic: [
    "volumes of articaine (1.7 mL and 0.8 mL)", "100 mL of saline to rinse off the gel", "exact outline of the flap and of the split-thickness cut", "the strip cut about 1.5 mm deep before its surface is shaved off", "place of the greater palatine artery", "scaling and the 2 minutes of EDTA shortened for play (the read-out shows 120 s)", "how many stitches of each kind", "the injections are shown on the cheek side below and the palate side above only",
  ],
});
void rough;
void (null as unknown as Theatre);
