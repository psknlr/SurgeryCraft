/** 095 · Guided root-end microsurgery on 36: a printed guide leads a 5 mm trephine, the outer disc of bone is saved, the MB and ML root ends are cut, dyed, cleaned and filled, and the disc goes back over bone mineral. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { both, cylinder, ellipsoid, rough, sphere, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import type { V3 } from "../core/vec.ts";
import { behind, closed, flap, grains, guards, hang, jaw, keepShape, kept, meshOf, mouthVols, papillae, ramus, sameIn, seen, shut, splint, teethVol, undye, upright } from "../fields/mouth.ts";
import type { Part } from "../view/instruments.ts";
import { n, op } from "./book.ts";

/** The lost bone round the end of the front root, 8.9 × 6.8 × 5.8 mm, and the middle of the 5 mm window over it. */
const L: V3 = [-2.9, -10.6, 0.2], WIN: V3 = [-3.0, -11.7, 0];
const lost = rough(ellipsoid(L, [3.4, 4.45, 2.9]), 0.3, 2.3, 4);
const make = (lip = true, fine?: number) => jaw({ arch: "lower", at: 36, teeth: [33, 34, 35, 36, 37, 38], fold: 20.5, lip: lip ? 0.8 : 0, hollow: lost, fine });
type J = ReturnType<typeof make>;
const lift = (j: J, base = -17.6) => { const a = j.tooth(34), b = j.tooth(36); return flap(j, { from: a.s - a.half + 0.3, to: b.s + b.half - 0.3, base, sides: [2.0, 1.0], name: ["the rectangular flap, 34 to 36", "34～36矩形黏骨膜瓣"] }); };
/** The nerve in its canal, about 4 mm beyond the root ends. */
const nerveAt = (j: J): V3[] => [-20, -14, -7, 0, 7, 14, 20].map((k): V3 => j.at(j.tooth(36).s + k, -18 + 0.014 * k * k * (k > 0 ? 0.8 : 0.25), -0.6 - 0.03 * k));
const front = (j: J): V3 => { const p = j.face(j.whole, j.tooth(36).s - 3.0, WIN[1]); return p; };
const boil = (j: J): V3 => j.face(j.gum, j.tooth(36).s - 1.6, -6.4);
const discShape = (j: J, p: V3): string => keepShape("095-disc", () => { const f = both((x, y, z) => Math.hypot(x - p[0], y - p[1]) - 2.38, (x, y, z) => Math.max(j.whole(x, y, z) - 0.02, -1.75 - j.whole(x, y, z))); return [{ s: meshOf((x, y, z) => f(x + p[0], y + p[1], z + p[2]), [-3, -3, -3.4], [3, 3, 2], 0.2), m: "boneM" as Part["m"] }]; });
const guide = (j: J, p: V3): string => {
  const ring: Sdf = (x, y, z) => Math.max(Math.hypot(x - p[0], y - p[1]) - 4.2, 2.65 - Math.hypot(x - p[0], y - p[1]), Math.abs(z - p[2] - 3.4) - 2.6);
  const arm = (x: number, y: number, z: number): number => Math.max(Math.abs(x - p[0]) - 4.0 + 0.10 * (y + 6), Math.abs(z - 7.6 - 0.12 * (y - 4)) - 1.1, y - 5, p[1] + 3.6 - y);
  return splint(j, "095-guide", [34, 35, 36, 37], { from: 2.2, more: (x, y, z) => Math.min(ring(x, y, z), Math.max(arm(x, y, z), -(Math.hypot(x - p[0], y - p[1]) - 2.65))), lo: [-26, -18, -9], hi: [20, 14, 15], h: 0.42, mat: "resinClear" });
};

function field(): FieldSpec {
  const j = make(), F = lift(j), t = j.tooth(36), p = front(j), b = boil(j), s = [34, 35, 36].map((k) => j.tooth(k)), core: Sdf = (x, y) => Math.hypot(x - p[0], y - p[1]) - 2.5;
  const vols = mouthVols(j, { w: 50, y: [-25, 12], own: [36], boneMore: [{ kind: "boneGraft", in: () => 9 }, { kind: "jawSpongy", in: (x, y, z) => lost(x, y, z) - 0.6 }] }).map((v): VolSpec => v.id !== "gum" ? v : { ...v, solid: (x, y, z) => { const d = v.solid(x, y, z), q = Math.hypot(x - b[0], y - b[1], z - b[2]) - 0.9, h = Math.max(1.2 - Math.abs(d - q), 0) / 1.2; return Math.min(d, q) - h * h * 0.3; }, layers: [{ kind: "granuloma", in: sphere(b, 1.05) }, ...v.layers] });
  return {
    ...seen(46, [-3, -5.2, 0], 5),
    volumes: [
      ...vols, closed(vols.find((v) => v.id === "gum")!, [F]), teethVol("t36", [t], 0.27, { more: [{ kind: "porcelain", in: (_x, y) => 2.6 - y }], fill: () => "gutta" }), behind(j),
      { id: "gran", name: n("the granulation tissue in the window", "骨窗内肉芽组织"), solid: (x, y, z) => Math.max(lost(x, y, z) + 0.05, 0.05 - t.solid(x, y, z)), lo: [-7, -15.6, -3.4], hi: [1.2, -5.6, 3.8], h: 0.3, moves: 0.2, layers: [{ kind: "granuloma" }] },
    ],
    tubes: [{ id: "ian", name: n("the inferior alveolar nerve", "下牙槽神经"), kind: "nerve", pts: nerveAt(j), r: 1.25, critical: true, moves: 0 }],
    slits: [F.slit, upright(j, F, 0), papillae(j, "pap", [s[0].s - s[0].half + 0.3, s[1].s - s[1].half, s[2].s - s[2].half, s[2].s + s[2].half - 0.4]), upright(j, F, 1)],
    margins: [F.margin, { id: "disc", in: "bone", region: (x, y, z) => Math.max(core(x, y, z), 0.9 - z + 0 * y), width: 0.4, lo: [p[0] - 3, p[1] - 3, 1.2], hi: [p[0] + 3, p[1] + 3, p[2] + 1.2], name: n("the 5 mm disc of outer bone", "5 mm颊侧皮质骨片") }],
    regions: { graft: { in: "bone", region: (x, y, z) => Math.max(Math.min(lost(x, y, z) + 0.05, Math.max(core(x, y, z) + 0.1, -z)), j.whole(x, y, z) + 2.0, 0.1 - t.solid(x, y, z)), lo: [-7, -15.6, -3.4], hi: [1.2, -5.6, 4.4], name: n("the crypt, filled with Bio-Oss", "骨腔（填入Bio-Oss）") } },
    props: [
      ...guards(-19.6, { up: false, at: [-3, -19.4, 8] }),
      { id: "guide", name: n("the printed surgical guide", "3D打印手术导板"), model: "mouth:shape", at: [0, 0, 0], up: [0, 1, 0], args: { of: guide(j, p) } },
      { id: "disc0", name: n("the saved disc of bone", "保存的皮质骨片"), model: "mouth:shape", at: p, up: [0, 1, 0], args: { of: discShape(j, p), sink: 2 } },
    ],
    spots: { apex: p, seat1: [-14, 6, 6], seat2: [8, 5.5, 6], ring: [p[0], p[1] + 3.6, p[2] + 5], boil: b, crest: j.face(j.gum, t.s - 1, -10) },
    lo: [-30, -26, -14], hi: [26, 14, 18],
  };
}
/** Through the microscope, from below the root ends. */
function micro(): FieldSpec {
  const j = make(false, 0.3), F = lift(j, -20.5), t = j.tooth(36), p = front(j), lo: V3 = [-13, -23, -5.5], hi: V3 = [8, -1, 10];
  const hole: Sdf = (x, y, z) => Math.max(Math.hypot(x - p[0], y - p[1]) - 2.5, 0.6 - z);
  const v = mouthVols(j, { w: 12, y: [-21, -1], own: [36], boneH: 0.21, gumH: 0.34, deep: 14, boneMore: [{ kind: "jawSpongy", in: (x, y, z) => Math.min(lost(x, y, z) - 0.55, Math.max(Math.hypot(x - p[0], y - p[1]) - 3.2, j.whole(x, y, z) + 1.7)) }] });
  for (const q of v) if (!q.id.startsWith("T")) (q.lo = lo), (q.hi = hi);
  const gum = v.find((q) => q.id === "gum")!, g0 = gum.solid, bone = v.find((q) => q.id === "bone")!, b0 = bone.solid;
  gum.solid = (x, y, z) => Math.max(g0(x, y, z), -F.margin.region(x, y, z));
  bone.solid = (x, y, z) => Math.max(b0(x, y, z), -hole(x, y, z));
  const r = t.shape.kind.roots[0], tip = t.out(r.u + (r.du ?? 0) * 0.9, -r.len, 0), level = tip[1] + 3;
  const on = (w: number): V3 => { const a = t.out(r.u + (r.du ?? 0) * 0.6 + (r.bow ?? 0) * 0.65, -r.len + 3, w); return [a[0], level, a[2]]; }, up = (w: number): V3 => t.out(r.u + (r.du ?? 0) * 0.35 + (r.bow ?? 0) * 0.98, -r.len + 6, w);
  const MB = on(1.35), ML = on(-1.35), mb = up(1.6), ml = up(-1.6);
  const bore = (a: V3, c: V3): Sdf => (x, y, z) => { const k = Math.min(1, Math.max(0, (y - level) / (c[1] - a[1]))); return Math.max(Math.hypot(x - a[0] - (c[0] - a[0]) * k, z - a[2] - (c[2] - a[2]) * k) - 0.58, level - y, y - level - 3); };
  const slot = (a: V3, c: V3, en: string, zh: string) => ({ in: "root", region: bore(a, c), lo: [a[0] - 1.4, level - 0.05, a[2] - 1.2] as V3, hi: [a[0] + 1.4, level + 3, a[2] + 1.2] as V3, name: n(en, zh) });
  return {
    ...seen(19, [-3.0, -10.4, 0.8], -34, { view: "micro" }),
    volumes: [
      ...v,
      { id: "root", name: n("the roots of 36", "36牙根"), solid: t.solid, lo: [-6.2, tip[1] - 0.8, -4.8], hi: [5.6, -1, 4.8], h: 0.17, moves: 0, layers: [{ kind: "gutta", in: (x, y, z) => { const [u, , w] = t.into(x, y, z); return Math.max(t.canal(x, y, z) - 0.1, u < 0 && w < 0 ? 9 : -9); } }, { kind: "canalOpen", in: t.canal }, { kind: "root", to: 0.3 }, { kind: "dentin" }, { kind: "bioceramic" }] },
      { id: "gran", name: n("the granulation tissue", "肉芽组织"), solid: (x, y, z) => Math.max(Math.min(lost(x, y, z) + 0.05, Math.max(hole(x, y, z) + 0.1, z - 4.6)), 0.05 - t.solid(x, y, z), j.whole(x, y, z) + 0.6), lo: [-7, -15.8, -3.4], hi: [1.2, -5.6, 6.4], h: 0.22, moves: 0.2, layers: [{ kind: "granuloma" }, { kind: "boneGraft" }] },
    ],
    tubes: [{ id: "ian", name: n("the inferior alveolar nerve", "下牙槽神经"), kind: "nerve", pts: nerveAt(j).slice(1, 6), r: 1.25, critical: true, moves: 0 }],
    regions: {
      edge: { in: "bone", region: (x, y, z) => Math.max(Math.hypot((x - p[0]) / 1.05, y - p[1] - 0.3) - 3.7 + 0.25 * Math.sin(x * 2 + y * 1.3), 0.7 - z), lo: [p[0] - 4, p[1] - 3.6, 0.7], hi: [p[0] + 4, p[1] + 4.2, 8], name: n("the edges of the window", "骨窗边缘") },
      gran: { in: "gran", region: (x, y, z) => Math.min(lost(x, y, z), hole(x, y, z)) - 0.4, lo: [-7, -15.6, -3.2], hi: [1.2, -5.8, 6.2], name: n("the granulation tissue over the MB and ML root ends", "近中颊根与近中舌根根尖周肉芽组织") },
      slotMB: slot(MB, mb, "the MB root end", "近中颊根倒预备腔"), slotML: slot(ML, ml, "the ML root end", "近中舌根倒预备腔"),
      graft: { in: "gran", region: kept((x, y, z) => { const q = Math.min(lost(x, y, z) + 0.05, Math.max(Math.hypot(x - p[0], y - p[1]) - 3.4, 0.5 - z)); return q > 0.6 ? q : Math.max(q, j.whole(x, y, z) + 2.0 + 0.7 * grains(x, y, z), 0.1 - t.solid(x, y, z) > 0 ? 1 : -9); }), lo: [-7, -15.6, -3.2], hi: [1.2, -5.8, 6.2], name: n("the crypt, filled with Bio-Oss", "骨腔（填入Bio-Oss）") },
    },
    margins: [{ id: "apex", in: "root", region: (x, y) => Math.max(y - level, x - 0.2), plane: { at: [MB[0], level, 0], n: [0, 1, 0] }, width: 0.3, lo: [-6, level - 0.6, -4.8], hi: [0, level + 0.6, 4.8], name: n("the ends of the MB and ML roots, 3 mm", "近中颊根、近中舌根根尖3 mm") }],
    spots: { MB, ML, mb, ml, mid: [MB[0], level, 0], back: [-3, -12.6, -2], side: [-5.2, -11, 0.4], low: [-2.6, -14.2, 0.2], bleed: [-4.6, -12.4, 1] },
    lo, hi,
  };
}
const leave = (t: Theatre): void => { t.field.show("gran", false); const J1 = make(), q = t.field.spec.regions!.graft; t.field.vols.get("bone")!.vol.add(q.region, q.lo, q.hi, 0); t.field.shapes++; void J1; };
op({
  num: 95, field, also: { micro, block: () => ramus(1) },
  steps: {
    "nerve-block": [
      { do: "look", in: "block", spots: ["fold", "notch"], s: 0.8, say: n("Left side, confirmed again. Find the fold of the raphe and the hollow in front of the ramus", "再次核对左侧。确认翼下颌皱襞与下颌升支前方凹陷") },
      { do: "drill", at: "entry", to: "bone", r: 0.35, vol: "wall", tool: "cannula", ok: 1.06, say: n("Pass the needle to the bone above the nerve's way in, and stop when it is felt", "进针至下颌孔上方骨面，触及骨面即停") },
      { do: "hold", at: "entry", tool: "dental-syringe", s: 1.4, say: n("Draw back: no blood", "回抽无血"), reads: { label: n("Aspirated blood", "回抽血液"), from: 0, to: 0, unit: "mL" } },
      { do: "inject", spots: ["entry"], tool: "dental-syringe", ml: 1.7, swell: 0.6, of: n("4% articaine with adrenaline, slowly", "4%阿替卡因肾上腺素，缓慢推注") },
    ],
    flap: [
      { do: "hold", in: "main", at: "boil", s: 1.4, of: n("the gum at 36, with the lower lip and chin numb", "36处牙龈（下唇及颏部已麻木）"), reads: { label: n("Numb", "麻醉起效"), from: 0, to: 100, unit: "%" } },
      { do: "cut", slit: "flap-cut", tool: "microblade", say: n("Cut round the necks of 34 to 36, with an upright cut at each end. Keep the front one short: the mental nerve comes out below the premolars", "34～36龈沟内切口加两端纵行切口，形成矩形瓣；近中切口要短，颏神经自前磨牙根方穿出") },
      { do: "sep", margin: "flap", tool: "jaw-elevator", share: 0.8, say: n("Free the flap from the bone with the elevator", "骨膜剥离器贴骨面翻瓣") },
      { do: "flap", margin: "flap", turn: 2.4, first: (t) => hang(t, lift(make())), say: n("Turn the flap down: the outer plate over the root end of 36 is whole", "向下翻瓣：36根尖区颊侧骨板完整") }, { do: "seal" },
    ],
    guide: [
      { do: "place", prop: "guide", say: n("Seat the printed guide over the teeth", "将3D打印导板就位于牙列") },
      { do: "look", spots: ["seat1", "seat2", "ring"], s: 0.7, say: n("Check that it sits fully at both ends and does not rock", "检查两端完全就位、稳定无翘动") },
    ],
    trephine: [
      { do: "saw", margin: "disc", tool: "trephine", share: 0.8, say: n("Trephine through the ring of the guide, under saline: a 5 mm window", "经导板导环，在生理盐水冷却下环钻开窗，直径5 mm") },
      { do: "take", margin: "disc", first: (t) => t.field.show("guide", false), say: n("Lift the disc of bone out whole and put it in saline", "完整取出颊侧皮质骨片，置于生理盐水中保存") },
    ],
    curettage: [
      { do: "eat", in: "micro", region: "edge", tool: "bur-round", share: 0.75 }, { do: "eat", region: "gran", tool: "micro-curette", share: 0.82 },
      { do: "wash", at: "back", ml: 40 }, { do: "dry" }, { do: "seal" },
    ],
    resection: [{ do: "saw", margin: "apex", tool: "bur-fissure", say: n("Cut 3 mm off the MB and ML root ends with the contra-angle handpiece", "用仰角高速手机切除近中颊根、近中舌根根尖3 mm") }, { do: "take", margin: "apex" }, { do: "wash", at: "mid", ml: 20 }, { do: "dry" }],
    staining: [
      { do: "inject", spots: ["MB", "ML"], tool: "dye", ml: 0.1, tint: 1, swell: 0.7, say: n("Paint the cut surfaces with methylene blue", "亚甲蓝涂布截根面") }, { do: "wash", at: "mid", ml: 20, then: undye }, { do: "dry" },
      { do: "look", spots: ["MB", "ML"], s: 1, say: n("No crack. Gutta-percha shows at the MB root end, none at the ML", "未见裂纹。近中颊根可见牙胶，近中舌根未见牙胶") },
    ],
    retroprep: [{ do: "drill", at: "MB", to: "mb", r: 0.55, vol: "root", tool: "ultratip", of: n("the MB root end, 3 mm along the canal", "近中颊根，沿根管倒预备3 mm") }, { do: "drill", at: "ML", to: "ml", r: 0.55, vol: "root", tool: "ultratip", of: n("the ML root end, 3 mm along the canal", "近中舌根，沿根管倒预备3 mm") }],
    retrofill: [{ do: "pack", region: "slotMB", layer: 4, tool: "micro-packer", say: n("Fill the MB root end with iRoot BP Plus to 3 mm", "iRoot BP Plus充填近中颊根倒预备腔3 mm") }, { do: "pack", region: "slotML", layer: 4, tool: "micro-packer", say: n("Fill the ML root end with iRoot BP Plus to 3 mm", "iRoot BP Plus充填近中舌根倒预备腔3 mm") }],
    graft: [
      { do: "look", spots: ["back", "side", "low"], s: 0.9, say: n("Look into every corner of the crypt: no cotton pellet and no filler left, and the count is right", "逐一检查骨腔各壁：无棉球及充填材料残留，清点无误") },
      { do: "hold", at: "back", tool: "micro-curette", s: 1.6, of: n("the walls of the crypt, scratched until they bleed", "轻刮骨腔壁，使骨腔充满血液"), then: (t) => t.field.blood.open("bed", [-3.6, -12.6, -1.8], "ooze", 0.25) },
      { do: "pack", region: "graft", layer: 1 },
      { do: "place", in: "main", prop: "disc0", tool: "forceps", first: leave, say: n("Set the saved disc of bone back over the graft", "将保存的皮质骨片复位覆盖") },
    ],
    closure: [
      { do: "wash", at: "apex", ml: 40 },
      { do: "flap", margin: "flap", turn: 0.001, then: (t) => { shut(t, lift(make())); t.field.show("disc0", false); }, say: n("Trim the flap and lay it back", "修整并复位黏骨膜瓣") },
      { do: "stitch", slit: "pap", n: 4 }, { do: "stitch", slit: "flap-a", n: 3 }, { do: "stitch", slit: "flap-b", n: 2 },
    ],
  },
  hazards: { "off-guide": { hurts: ["ian"], notes: ["plunge", "outside"] } },
  synthetic: [
    "place and depth of the needle for the nerve block, and 1.7 mL of anaesthetic", "how far the upright cuts run", "the mental nerve, which is named but not drawn", "design of the printed guide", "course of the nerve about 4 mm below the crypt", "thickness of the outer plate (about 2 mm)", "edges of the window widened a little for sight", "amount of saline", "number and kind of stitches",
  ],
});
void cylinder;
