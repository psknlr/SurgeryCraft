/** 096 · Guided tissue regeneration with root-end surgery on 16: flap from 15 to 17, both cheek-side roots bare to their ends, 3 mm off each, MTA, bone mineral with CGF, a barrier and a CGF membrane, flap advanced over them. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { ellipsoid, rough, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import type { V3 } from "../core/vec.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { behind, bench, closed, flap, flat, grains, guards, hang, jaw, kept, laid, mouthVols, papillae, reverse, reversed, sameIn, scoring, seen, shut, teethVol, undye, upright } from "../fields/mouth.ts";
import { n, op } from "./book.ts";

const smax = (a: number, b: number, k: number): number => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k * 0.25; };
/** Bone lost over both cheek-side roots and through the furcations, up to the root ends. */
const gone: Sdf = (x, y, z) => smax(smax(Math.abs(x + 0.7) - 6.0 + 0.045 * Math.max(0, y - 4) ** 2 * (x > 0 ? 0.6 : 1.4), Math.abs(y - 4.4) - 6.9, 5), -z - 0.9, 1.5) + 1.0 * fbm3(x / 3.2, y / 3.2, z / 3.2, 2);
const sinus = ellipsoid([0, 18.4, -2], [11, 4.6, 6]), lost: Sdf = (x, y, z) => Math.min(gone(x, y, z), sinus(x, y, z));
const make = (o: { lip?: boolean; fine?: number; up?: number } = {}) => jaw({ arch: "upper", at: 16, teeth: [13, 14, 15, 16, 17, 18], fold: 19.5, lip: o.lip === false ? 0 : 0.8, hollow: lost, fine: o.fine, shrink: (s) => (o.up ?? 1.6) * Math.exp(-(((s + 38) / 11) ** 4)) });
type J = ReturnType<typeof make>;
const TURN = 2.45;
const lift = (j: J, base = -15.6) => { const a = j.tooth(17), b = j.tooth(15); return flap(j, { from: a.s - a.half + 0.4, to: b.s + b.half - 0.2, base, sides: [1.2, 2.2], name: ["the flap, 15 to 17", "15～17黏骨膜瓣"] }); };
const gran: Sdf = (x, y, z) => gone(x, y, z) + 0.1;

function field(): FieldSpec {
  const j = make(), F = lift(j), t = j.tooth(16), after = make({ up: -0.3 }), FA = lift(after), s = [17, 16, 15].map((k) => j.tooth(k));
  const vols = mouthVols(j, { w: 50, y: [-11, 25], own: [16], boneMore: [{ kind: "collagen", in: () => 9 }, { kind: "boneGraft", in: () => 9 }, { kind: "fibrinGel", in: () => 9 }, { kind: "jawSpongy", in: (x, y, z) => gone(x, y, z) - 0.5 }] }), gum = vols.find((v): v is VolSpec => v.id === "gum")!;
  const over: Sdf = (x, y) => Math.max(Math.abs(x + 0.7) - 8.2, Math.abs(y - 5.4) - 8.0);
  return {
    ...seen(44, [0, 4.6, 0], -3),
    volumes: [
      ...vols, closed({ ...gum, solid: after.gum }, [FA]), reverse(j, F, TURN), teethVol("t16", [t], 0.27, { fill: () => "gutta" }), behind(j),
      { id: "gran", name: n("granulation tissue over the roots of 16", "16根面肉芽组织"), solid: (x, y, z) => Math.max(gran(x, y, z), 0.05 - t.solid(x, y, z), j.whole(x, y, z) - 0.2), lo: [-8, -3.6, -1.4], hi: [6.6, 12.4, 9], h: 0.32, moves: 0.2, layers: [{ kind: "granuloma" }] },
    ],
    slits: [F.slit, scoring(j, F, TURN), papillae(after, "pap", [s[0].s + s[0].half, s[1].s + s[1].half, s[2].s + s[2].half - 0.3], { thread: "vicryl" }), upright(after, FA, 1, { thread: "vicryl" }), upright(after, FA, 0, { thread: "vicryl" })],
    margins: [F.margin],
    regions: {
      sheet1: { in: "bone", region: laid(j.whole, over, 0.5), lo: [-9.6, -3.4, 0], hi: [8.4, 14, 11], name: n("the graft, under the barrier membrane", "植骨区（覆盖屏障膜）") },
      sheet2: { in: "bone", region: laid(j.whole, (x, y, z) => over(x * 0.94 - 0.4, y * 0.95 + 0.3, z), 0.5, 0.45), lo: [-10, -4, 0], hi: [9.4, 14.4, 11.6], name: n("the barrier, under the CGF membrane", "屏障膜表面（覆盖CGF膜）") },
    },
    props: guards(18.9),
    spots: { f1: j.face(j.gum, s[0].s, -13), f2: j.face(j.gum, s[1].s, -14), f3: j.face(j.gum, s[2].s, -14), test: j.face(j.gum, s[1].s, -3), mb: [2.6, 9, 4], db: [-2.8, 8.6, 4], fork: [-0.2, 2.6, 5] },
    lo: [-28, -14, -14], hi: [28, 26, 16],
  };
}
/** Through the microscope: the two cheek-side roots of 16. */
function micro(): FieldSpec {
  const j = make({ lip: false, fine: 0.3 }), F = lift(j, -19), t = j.tooth(16), lo: V3 = [-13, -5, -6.5], hi: V3 = [13, 19, 9.5];
  const v = mouthVols(j, { w: 18, y: [-5, 19], own: [16], boneH: 0.25, gumH: 0.36, boneMore: [{ kind: "sinusLining", in: (x, y, z) => sinus(x, y, z) - 0.25 }, { kind: "jawSpongy", in: (x, y, z) => gone(x, y, z) - 0.6 }] });
  for (const q of v) if (!q.id.startsWith("T")) (q.lo = lo), (q.hi = q.id === "gum" ? [13, 21, 12] : hi);
  const gum = v.find((q) => q.id === "gum")!, g0 = gum.solid;
  gum.solid = (x, y, z) => Math.max(g0(x, y, z), -F.margin.region(x, y, z));
  const scale: Sdf = (x, y, z) => Math.max(t.solid(x, y, z) - 0.5 - 0.35 * noise3(x / 0.8, y / 0.8, z / 0.8), 0.02 - t.solid(x, y, z), 0.12 - fbm3(x / 2.2 + 3, y / 1.8, z / 2.2, 2), Math.abs(y - 1.4) - 3.4, 0.6 - z);
  const end = (k: 0 | 1) => {
    const r = t.shape.kind.roots[k], du = (r.du ?? 0) * 0.85, dw = (r.dw ?? 0) * 0.9, tip = t.out(r.u + du, -r.len, r.w + dw), level = tip[1] - 3, a = t.out(r.u + du * 0.6 + (r.bow ?? 0) * 0.6, -r.len + 3, r.w + dw * 0.8), deep = t.out(r.u + du * 0.35 + (r.bow ?? 0) * 0.95, -r.len + 5.8, r.w + dw * 0.5), face: V3 = [a[0], level, a[2]];
    return { tip, level, face, deep, mb: k === 0 };
  };
  const mb = end(0), db = end(1);
  const plug = (e: typeof mb): Sdf => (x, y, z) => { const k = Math.min(1, Math.max(0, (e.level - y) / (e.face[1] - e.deep[1]))), cx = e.face[0] + (e.deep[0] - e.face[0]) * k, cz = e.face[2] + (e.deep[2] - e.face[2]) * k; return Math.max(Math.hypot(x - cx, Math.max(0, Math.abs(z - cz) - (e.mb ? 1.0 : 0))) - 0.58, y - e.level, e.level - 3 - y); };
  const apex = (id: string, e: typeof mb, en: string, zh: string) => ({ id, in: "root", region: (x: number, y: number) => Math.max(e.level - y, e.mb ? 0.1 - x : x + 0.1), plane: { at: [e.face[0], e.level, e.face[2]] as V3, n: [0, 1, 0] as V3 }, width: 0.3, lo: [e.mb ? 0.2 : -7, e.level - 0.6, -2] as V3, hi: [e.mb ? 6.5 : -0.2, e.level + 0.6, 7.4] as V3, name: n(en, zh) });
  const slotRegion = (e: typeof mb, en: string, zh: string) => ({ in: "root", region: plug(e), lo: [e.face[0] - 1.6, e.level - 3, e.face[2] - 2.4] as V3, hi: [e.face[0] + 1.6, e.level + 0.05, e.face[2] + 2.4] as V3, name: n(en, zh) });
  const fill = kept((x, y, z) => { const q = gone(x, y, z) + 0.05; return q > 0.6 ? q : Math.max(q, j.whole(x, y, z) + 0.2 + grains(x, y, z), t.solid(x, y, z) < 0.1 ? 1 : -9); });
  return {
    ...seen(23, [-0.3, 5.2, 1.5], 30, { view: "micro" }),
    volumes: [
      ...v,
      { id: "root", name: n("the roots of 16", "16牙根"), solid: t.solid, lo: [-6.8, -4.5, -6.6], hi: [6.8, 11, 7.6], h: 0.19, moves: 0, layers: [{ kind: "gutta", in: (x, y, z) => t.canal(x, y, z) - 0.1 }, { kind: "crown", in: t.enamel }, { kind: "root", to: 0.3 }, { kind: "dentin" }, { kind: "mta" }] },
      { id: "tartar", name: n("calculus on the roots", "根面残留牙石"), solid: scale, lo: [-6.8, -2.4, 0.4], hi: [6.8, 5.2, 8], h: 0.18, moves: 0, layers: [{ kind: "tartar" }] },
      { id: "gran", name: n("the granulation tissue", "肉芽组织"), solid: (x, y, z) => Math.max(gran(x, y, z), 0.05 - Math.min(t.solid(x, y, z), scale(x, y, z)), j.whole(x, y, z) - 0.4), lo: [-8, -3.6, -1.6], hi: [6.6, 12.4, 9], h: 0.25, moves: 0.2, layers: [{ kind: "granuloma" }, { kind: "boneGraft" }] },
      { id: "sinus", name: n("the lining of the maxillary sinus", "上颌窦黏膜"), solid: (x, y, z) => sinus(x, y, z) + 0.05, lo: [-12, 13, -9], hi: [12, 19, 5], h: 0.5, moves: 0.3, critical: true, layers: [{ kind: "sinusLining" }] },
    ],
    regions: {
      gran: { in: "gran", region: (x, y, z) => gone(x, y, z) - 0.4, lo: [-7.6, -3.4, -1.4], hi: [6.2, 12, 8.6], name: n("the bare roots of 16 and its furcation", "16裸露牙根及根分叉") },
      tartar: { in: "tartar", region: (_x, _y, z) => 0.5 - z, lo: [-6.6, -2.2, 0.6], hi: [6.6, 5, 7.8], name: n("the calculus left on the roots", "根面残留牙石") },
      slotM: slotRegion(mb, "the root end of the mesiobuccal root", "近颊根断端"), slotD: slotRegion(db, "the root end of the distobuccal root", "远颊根断端"),
      graftTop: { in: "gran", region: (x, y, z) => Math.max(fill(x, y, z), 5.6 - y), lo: [-7.6, 5.6, -1.4], hi: [6.2, 12, 8.6], name: n("the space at the root ends", "根尖区骨缺损") },
      graftFork: { in: "gran", region: (x, y, z) => Math.max(fill(x, y, z), y - 6, -0.6 - y), lo: [-7.6, -0.6, -1.4], hi: [6.2, 6, 8.6], name: n("the furcation and the root surfaces", "根分叉及根面骨缺损") },
    },
    margins: [apex("apexM", mb, "the end of the mesiobuccal root, 3 mm", "近颊根根尖3 mm"), apex("apexD", db, "the end of the distobuccal root, 3 mm", "远颊根根尖3 mm")],
    spots: { fM: mb.face, dM: mb.deep, fD: db.face, dD: db.deep, fork: [-0.2, 3.2, 3], rootM: [2.7, 3.4, 5], rootD: [-2.8, 3.4, 4.6], bleed: [-5.4, 8, 1], wash: [0, 6, 2] },
    lo, hi,
  };
}
const leave = (t: Theatre): void => {
  const J1 = make();
  sameIn(t, "bone", null, [-8, -3.6, -1.6], [6.6, 12.4, 9], { f: (x, y, z) => { const q = gone(x, y, z) + 0.05; return q > 0.6 ? q : Math.max(q, J1.whole(x, y, z) + 0.25 + grains(x, y, z), -0.6 - y, J1.tooth(16).solid(x, y, z) < 0.15 ? 1 : -9); }, layer: 1 });
  t.field.show("gran", false);
};
op({
  num: 96, field, also: { micro, bench },
  steps: {
    "local-anaesthesia": [
      { do: "inject", tool: "dental-syringe", spots: ["f1", "f2", "f3"], ml: 1.7, swell: 0.45, of: n("local anaesthetic at 15 to 17: aspirate, then inject slowly", "15～17区局部麻醉：先回抽，再缓慢推注") },
      { do: "hold", at: "test", s: 1.4, of: n("the gum at 16: is it numb?", "16处牙龈：是否已麻木"), reads: { label: n("Numb", "麻醉起效"), from: 0, to: 100, unit: "%" } },
    ],
    flap: [
      { do: "cut", slit: "flap-cut", tool: "microblade", say: n("Cut round the necks from 17 to 15, with an upright cut at each end", "自17至15沿龈沟切开，两端作纵行松弛切口") },
      { do: "sep", margin: "flap", tool: "jaw-elevator", share: 0.8, say: n("Free the flap from the bone with the elevator", "骨膜剥离器贴骨面翻瓣") },
      { do: "flap", margin: "flap", turn: TURN, first: (t) => hang(t, lift(make())), say: n("Turn the flap up: the cheek side of 16 comes into view", "向上翻开黏骨膜瓣，显露16颊侧及远中骨面") },
    ],
    debridement: [
      { do: "eat", in: "micro", region: "gran", tool: "micro-curette", share: 0.85, say: n("Curette the granulation tissue off the roots and out of the furcation", "刮净根面及根分叉内的肉芽组织") },
      { do: "eat", region: "tartar", tool: "scaler", share: 0.7, say: n("Scale off the calculus left on the roots", "刮除根面残留牙石") },
      { do: "wash", at: "rootM", ml: 40, of: n("the roots, with the glycine air-polisher", "根面（甘氨酸龈下喷砂）") }, { do: "dry" },
      { do: "look", spots: ["fork", "fM", "fD"], s: 0.9, say: n("Bone is lost right through the furcation, and both root ends stand bare", "根分叉贯通性骨缺损，近、远颊根根尖均已暴露") },
    ],
    apicoectomy: [
      { do: "saw", margin: "apexM", tool: "bur-fissure", say: n("Cut 3 mm off the mesiobuccal root, square to its length", "垂直牙长轴切除近颊根根尖3 mm") }, { do: "take", margin: "apexM" },
      { do: "saw", margin: "apexD", tool: "bur-fissure", say: n("Cut 3 mm off the distobuccal root", "切除远颊根根尖3 mm") }, { do: "take", margin: "apexD" }, { do: "wash", at: "wash", ml: 30 }, { do: "dry" }, { do: "seal" },
    ],
    "root-end-fill": [
      { do: "inject", spots: ["fM", "fD"], tool: "dye", ml: 0.1, tint: 1, swell: 0.7, say: n("Paint both cut surfaces with methylene blue", "亚甲蓝涂布两根断面") }, { do: "wash", at: "fM", ml: 20, then: undye }, { do: "dry" },
      { do: "look", spots: ["fM", "fD"], s: 1, say: n("No crack and no side canal on either surface", "两断面均未见裂纹及侧支根管") },
      { do: "drill", at: "fM", to: "dM", r: 0.55, vol: "root", tool: "ultratip", of: n("the mesiobuccal root end, 3 mm deep", "近颊根倒预备3 mm") }, { do: "drill", at: "fD", to: "dD", r: 0.52, vol: "root", tool: "ultratip", of: n("the distobuccal root end, 3 mm deep", "远颊根倒预备3 mm") },
      { do: "pack", region: "slotM", layer: 4, tool: "micro-packer", say: n("Fill the mesiobuccal root end with MTA", "MTA充填近颊根倒预备腔") }, { do: "pack", region: "slotD", layer: 4, tool: "micro-packer", say: n("Fill the distobuccal root end with MTA", "MTA充填远颊根倒预备腔") },
    ],
    "root-conditioning": [
      { do: "inject", spots: ["rootM", "rootD"], tool: "dye", ml: 0.3, tint: 1, swell: 1.1, say: n("Brush the conditioner on to the root surfaces and let it stand", "根面涂布处理剂并静置") }, { do: "wash", at: "rootM", ml: 100, then: undye, of: n("the roots and the field, with saline", "根面及术区（生理盐水）") }, { do: "dry" },
      { do: "cut", in: "main", slit: "score", tool: "microblade", first: (t) => { reversed(t, lift(make())); t.field.show("gran", false); }, say: n("Tidy the flap, and score the periosteum beneath it so that it will stretch to the crowns", "修整瓣，并于瓣基底部切断骨膜减张，使其可冠向推进") },
    ],
    graft: [
      { do: "sep", in: "bench", margin: "red", tool: "scissors", share: 0.8, say: n("Cut the red cells off the end of the CGF gel", "剪除CGF凝胶末端的红细胞层") }, { do: "take", margin: "red" },
      { do: "place", prop: "press", hits: 3, say: n("Press the gel into a CGF membrane", "将凝胶压制成CGF膜"), then: flat },
      { do: "pack", in: "micro", region: "graftTop", layer: 1, say: n("Lay Bio-Oss mixed with liquid CGF at the root ends, without pressing it upwards", "将混合液态CGF的Bio-Oss轻置于根尖区，切勿向上加压") }, { do: "pack", region: "graftFork", layer: 1 },
    ],
    membrane: [
      { do: "pack", in: "main", region: "sheet1", layer: 0, tool: "sheet-forceps", first: leave, say: n("Cover the graft with the barrier membrane", "屏障膜覆盖植骨区") }, { do: "pack", region: "sheet2", layer: 2, tool: "sheet-forceps", say: n("Lay the CGF membrane over it", "其上覆盖CGF膜") },
    ],
    closure: [
      { do: "flap", margin: "flap", turn: 0.001, first: (t) => reversed(t, lift(make()), false), then: (t) => shut(t, lift(make())), say: n("Lay the flap back and draw it towards the crowns until it covers the membranes without pull", "复位并冠向推进黏骨膜瓣，无张力覆盖双层膜") },
      { do: "stitch", slit: "pap", n: 3 }, { do: "stitch", slit: "flap-b", n: 3 }, { do: "stitch", slit: "flap-a", n: 2 },
    ],
  },
  hazards: { "pack-graft-sinus": { hurts: ["sinus"] } },
  synthetic: [
    "local anaesthetic: volume (1.7 mL) and places of injection", "design of the incision", "exact outline of the bone lost", "amount and place of the calculus", "the root conditioner, shown as a blue gel (the agent is not recorded)", "scoring of the periosteum so that the flap can be advanced (how it was released is not recorded)", "how the CGF gel is parted and pressed", "number and kind of stitches", "saline for each wash (20 to 100 mL)",
  ],
});
