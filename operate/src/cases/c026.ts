/** 026 · Right sinus floor lifted through a side window; the lining tears for more than 20 mm and is replaced by a collagen pouch stitched in place, filled with her own bone, bovine mineral and blood. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { ellipsoid, rough, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import type { V3 } from "../core/vec.ts";
import { behind, closed, flap, grains, guards, hang, jaw, kept, laid, meal, mouthVols, reverse, reversed, scoring, seen, shut, upright } from "../fields/mouth.ts";
import { n, op } from "./book.ts";

const GONE = [13, 14, 15, 16, 17], TEETH = [11, 12, 18];
const base = (lip: boolean, hollow?: Sdf) => jaw({ arch: "upper", at: 15, teeth: TEETH, gone: GONE, fold: 21, lip: lip ? 0.8 : 0, hollow, loss: (s) => -0.4 * Math.exp(-(((s + 31) / 10) ** 2)) });
const smax = (a: number, b: number, k: number): number => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k * 0.25; };
const J0 = base(true);
/** The sinus: its outer wall about 1.3 mm thick, 1 mm of bone left under its floor. */
const room: Sdf = (x, y, z) => { const [s] = J0.arch(x, z); return smax(smax(J0.whole(x, y, z) + 1.35, J0.crest(s) * -1 + 1.0 - y, 2.6), Math.abs(s + 32) - 15 + 0.03 * (y - 10) ** 2 * 0.3, 3); };
const make = () => base(true, room);
type J = ReturnType<typeof make>;
const TURN = 2.45, W: V3 = [0, 7.6, 5];
const lift = (j: J) => flap(j, { from: -43.6, to: -16.4, base: -17.6, sides: [1.6, 2.4], name: ["the flap over the side wall of the sinus", "上颌窦外侧壁黏骨膜瓣"] });
const win: Sdf = (x, y) => smax(Math.abs(x - W[0]) - 7.2, Math.abs(y - W[1]) - 4.4, 3.4) + 0.12 * Math.sin(x * 1.1);
/** How far a place lies in from the bone, and the lifted roof of the lining: high at the back, coming down to the bone all round. */
const roofAt = (x: number, z: number): number => 12.6 - 0.035 * x * x - 0.66 * Math.max(0, 4 - z) + 0.7 * fbm3(x / 4, z / 4, 3, 2);
const tear: Sdf = (x, _y, z) => (Math.hypot((x - 2.2) / 1.55, (z + 1.2) / 0.62) - 5.2 + 1.3 * Math.sin(Math.atan2(z + 1.2, x - 2.2) * 3 + 0.7) + 0.7 * Math.sin(Math.atan2(z + 1.2, x - 2.2) * 7)) * 0.8;
/** The pouch: a bag open towards the window. */
const bag: Sdf = (x, y, z) => { const r = room(x, y, z) + 0.45, top = y - 12.0 + 0.12 * Math.max(0, 3 - z); return smax(smax(r, top, 2.4), Math.abs(x) - 11, 3) + 0.25 * noise3(x / 2.2, y / 2.2, z / 2.2); };

function field(): FieldSpec {
  const j = make(), F = lift(j);
  const vols = mouthVols(j, { w: 50, y: [-12, 27], z: [-9, 15], boneMore: [{ kind: "collagen", in: () => 9 }, { kind: "collagen", in: () => 9 }] }), gum = vols.find((v): v is VolSpec => v.id === "gum")!;
  const edge = (y: number, k = 1): V3[] => [-6, -3, 0, 3, 6].map((x) => { const p = j.face(j.whole, j.arch(x, W[2])[0], -(y + 0.02 * k * x * x), 16); return [x, p[1], p[2]]; });
  const cover: Sdf = (x, y) => smax(Math.abs(x) - 10, Math.abs(y - 8.2) - 6.4, 2), wide: Sdf = (x, y) => smax(Math.abs(x + 0.3) - 11.2, Math.abs(y - 8.6) - 7.2, 2);
  return {
    ...seen(48, [0, 5.4, 0], -4),
    volumes: [
      ...vols, closed(gum, [F]), reverse(j, F, TURN), behind(j),
      { id: "lining", name: n("the lining of the sinus", "上颌窦黏膜"), solid: (x, y, z) => { const r = room(x, y, z); return Math.max(r + 0.04, -r - 0.95); }, lo: [-11, 0, -1], hi: [11, 15.6, 9.4], h: 0.34, moves: 0.2, layers: [{ kind: "sinusLining" }] },
      { id: "raised", name: n("the lifted lining, torn", "已提升并穿孔的窦膜"), solid: (x, y, z) => { const r = room(x, y, z), d = y - roofAt(x, z); return Math.max(Math.abs(d) * 0.85 - 0.5, r + 0.1, -tear(x, y, z)); }, lo: [-13, 2, -11], hi: [13, 15, 9.4], h: 0.38, moves: 0.25, hidden: true, loose: true, layers: [{ kind: "sinusLining" }] },
      { id: "pouch", name: n("the collagen pouch", "胶原膜囊袋"), solid: (x, y, z) => { const b = bag(x, y, z); return Math.max(b, -b - 0.85, -Math.max(win(x, y, z) - 0.2, 0.4 - z)); }, lo: [-13, -0.5, -12], hi: [13, 15, 7], h: 0.36, moves: 0.1, hidden: true, layers: [{ kind: "collagen" }] },
      { id: "fill", name: n("the graft in the pouch", "囊袋内移植物"), solid: ellipsoid([0, 4, -9], [0.8, 0.8, 0.8]), lo: [-12, 0, -11], hi: [12, 14, 8], h: 0.36, moves: 0, hidden: true, layers: [{ kind: "boneGraft" }] },
    ],
    slits: [
      F.slit, scoring(j, F, TURN),
      { id: "rim", name: n("the pouch, to the edge of the window", "囊袋与骨窗上缘"), path: edge(W[1] + 4.3, -1), out: [0, 0, 1], depth: 1, max: 0.4, in: ["bone"], thread: "vicryl" },
      { id: "crest", name: n("the cut along the ridge", "牙槽嵴切口"), path: [-42.6, -37, -31, -25, -19, -17.2].map((s) => j.face(j.gum, s, j.edge(s) - 1.5)), out: F.out, depth: 1.5, max: 0.4, in: ["closed"], thread: "nylon" }, upright(j, F, 0, { thread: "nylon" }), upright(j, F, 1, { thread: "nylon" }),
    ],
    margins: [
      F.margin,
      { id: "window", in: "bone", region: (x, y, z) => Math.max(win(x, y, z), 1.2 - z), width: 0.5, lo: [-8.6, 2.2, 1.6], hi: [8.6, 13, 9.4], name: n("the bony window", "骨窗") },
      { id: "sheet", in: "lining", region: (x, y, z) => Math.max(win(x, y, z) - 0.5, 0.2 - z), width: 0.3, lo: [-9, 1.8, 0.4], hi: [9, 13.4, 8.6], name: n("the lining behind the window", "骨窗深面的窦膜") },
    ],
    regions: {
      rag: { in: "raised", region: (x, y, z) => Math.max(Math.abs(tear(x, y, z)) - 1.1, -z - 1.5), lo: [-8, 6, -1.5], hi: [12, 14, 6], name: n("the ragged edge of the tear", "穿孔边缘窦膜") },
      low: { in: "fill", region: kept((x, y, z) => Math.max(bag(x, y, z) + 0.55, y - 6.4 + 0.4 * grains(x, y, z), z - 4.4)), lo: [-11.4, 0.4, -10], hi: [11.4, 7, 5], name: n("the floor of the pouch", "囊袋底部") },
      high: { in: "fill", region: kept((x, y, z) => Math.max(bag(x, y, z) + 0.55, 5.8 - y, Math.min(z - 5.0, 9) + 0.5 * grains(x, y, z), j.whole(x, y, z) + 0.4)), lo: [-11.4, 5.8, -10], hi: [11.4, 13.4, 7], name: n("the rest of the pouch, up to the window", "囊袋其余空间，直至骨窗") },
      over: { in: "bone", region: laid((x, y, z) => Math.min(j.whole(x, y, z), 9), cover, 0.55), lo: [-10.8, 1, 0], hi: [10.8, 15.4, 11], name: n("the window, under the outer part of the pouch", "骨窗（覆盖囊袋外侧部分）") },
      twice: { in: "bone", region: laid((x, y, z) => j.whole(x, y, z), wide, 0.75, 0.45), lo: [-12, 0.6, 0], hi: [12, 16.6, 12], name: n("the window, under a double layer of collagen", "骨窗（覆盖双层胶原膜）") },
    },
    props: guards(20.6),
    spots: { f1: j.face(j.gum, -38, -15), f2: j.face(j.gum, -29, -16), f3: j.face(j.gum, -20, -15), pal: j.face(j.gum, -30, j.edge(-30) - 1), test: j.face(j.gum, -30, -5), hole: [2.4, 9, -1], corner: [5.8, 4.4, 5.4], back: [-3, 9, -2], mid: [0, 8, 4] },
    lo: [-28, -14, -14], hi: [28, 28, 16],
  };
}
const F0 = (): ReturnType<typeof lift> => lift(make());
op({
  num: 26, field, also: { meal: () => meal() },
  steps: {
    "local-anaesthesia": [
      { do: "inject", tool: "dental-syringe", spots: ["f1", "f2", "f3", "pal"], ml: 3.4, swell: 0.45, of: n("local anaesthetic on the cheek and palate sides: aspirate, then inject slowly", "颊、腭侧局部浸润麻醉：先回抽，再缓慢推注") },
      { do: "hold", at: "test", s: 1.4, of: n("the gum of the ridge: is it numb?", "牙槽嵴黏膜：是否已麻木"), reads: { label: n("Numb", "麻醉起效"), from: 0, to: 100, unit: "%" } },
    ],
    flap: [
      { do: "cut", slit: "flap-cut", say: n("Cut along the ridge, with an upright cut at each end", "沿牙槽嵴切开，两端作纵行松弛切口") }, { do: "sep", margin: "flap", tool: "jaw-elevator", share: 0.8, say: n("Free the full thickness from the bone", "贴骨面剥离全厚黏骨膜瓣") },
      { do: "flap", margin: "flap", turn: TURN, first: (t) => hang(t, F0()), say: n("Turn the flap up to show the side wall of the sinus", "向上翻瓣，显露上颌窦外侧壁") }, { do: "seal" },
    ],
    window: [
      { do: "saw", margin: "window", tool: "piezo", share: 0.85, say: n("Outline the window with the piezo tip, through bone but not through the lining", "超声骨刀切割骨窗，切透骨壁而不损伤窦膜") },
      { do: "take", margin: "window", say: n("Lift the bone out and keep it for the graft", "取下骨片，留作植骨") }, { do: "look", spots: ["mid", "corner"], s: 0.8, say: n("The lining is whole: light blue and thin", "窦膜完整，呈浅蓝色、菲薄") },
    ],
    elevate: [
      { do: "sep", margin: "sheet", tool: "sinus-elevator", share: 0.8, say: n("Work the elevator round the window, edge always on bone, to free the lining", "窦膜剥离器紧贴骨面，沿骨窗四周剥离窦膜") },
      { do: "flap", margin: "sheet", turn: -1.15, first: (t) => { const q = t.pieceOf("sheet"); q.hinge = { at: [0, 12.2, 4.4], along: [-1, 0, 0], up: [0, 0, 1], length: 3 }; }, say: n("Lift the lining inwards and up", "将窦膜向内、向上抬起"), then: (t) => { const p = t.pieceOf("sheet"); (p.out = true), (p.fade = 0); t.field.show("lining", false); t.field.show("raised"); t.note("tear", n("Small holes at the front lower corner run together: the lining is torn for more than 20 mm.", "骨窗前下角出现数个小穿孔并相互融合，窦膜穿孔超过20 mm。"), false); } },
      { do: "look", spots: ["corner", "hole"], s: 1, say: n("At the front lower corner small holes have run into one ragged tear, more than 20 mm across", "前下交角处数个小穿孔已融合为不规则大穿孔，直径超过20 mm") },
    ],
    pouch: [
      { do: "clear", region: "rag", tool: "sinus-elevator", share: 0.24, say: n("Free the lining gently round the tear", "轻柔剥离穿孔周围窦膜") },
      { do: "hold", at: "back", tool: "sheet-hold", s: 2, say: n("Fold the collagen membrane inwards through the window, into a pouch", "将可吸收胶原膜经骨窗向内折叠成囊袋状"), then: (t) => t.field.show("pouch") },
      { do: "stitch", slit: "rim", n: 4, say: n("Fix the pouch to the edge of the window with stitches, not tacks", "用缝线（非膜钉）将囊袋固定于骨窗边缘") },
    ],
    graft: [
      { do: "strike", in: "meal", prop: "crusher", hits: 4, say: n("Crush the bone from the window into particles", "将骨窗骨片粉碎成颗粒"), then: (t) => { t.field.show("chip", false); t.field.show("crusher", false); t.field.show("crumbs"); } },
      { do: "dial", label: n("bovine bone mineral added", "加入脱蛋白牛骨基质（DBBM）"), unit: "g", min: 0, max: 5, step: 0.5, start: 0, ok: [2.5, 2.5] },
      { do: "pack", region: "mix", layer: 1, tool: "packer", say: n("Mix bone, mineral and her blood", "将自体骨、DBBM与患者血液混匀") },
      { do: "pack", in: "main", region: "low", layer: 0, first: (t) => t.field.show("fill"), say: n("Pack the mixture into the pouch, floor first", "将混合物先填入囊袋底部") }, { do: "pack", region: "high", layer: 0 },
    ],
    "cover-window": [
      { do: "pack", region: "over", layer: 0, tool: "sheet-forceps", say: n("Fold the outer part of the pouch down over the window", "将囊袋外侧部分向外翻折覆盖骨窗") },
      { do: "pack", region: "twice", layer: 1, tool: "sheet-forceps", say: n("Lay a double layer of collagen membrane over that", "再覆盖双层胶原膜") },
    ],
    closure: [
      { do: "cut", slit: "score", tool: "microblade", first: (t) => reversed(t, F0()), say: n("Score the periosteum on the underside of the flap, so that it stretches", "切断瓣基底部骨膜减张") },
      { do: "flap", margin: "flap", turn: 0.001, first: (t) => reversed(t, F0(), false), then: (t) => shut(t, F0()), say: n("Lay the flap back: it meets without pull", "复位黏骨膜瓣，创缘无张力对合") },
      { do: "stitch", slit: "crest", n: 7 }, { do: "stitch", slit: "flap-a", n: 3 }, { do: "stitch", slit: "flap-b", n: 3 },
    ],
  },
  hazards: {},
  synthetic: [
    "local anaesthetic: volume (3.4 mL) and places of injection", "a cut along the ridge with two upright cuts (the design is not recorded)", "size and place of the window (about 14 × 9 mm)", "outline of the tear", "scoring of the periosteum to release the flap", "how the window bone is crushed and mixed", "number and kind of stitches",
  ],
});
void rough; void (null as unknown as Theatre);
