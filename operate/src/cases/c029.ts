/** 29 · A myoepithelioma in the skin of the outer border of the right foot, 3.5 × 3 cm: under local anaesthetic, half its base cut round, the skin lifted off it as a flap, the lump shelled out whole, the flap trimmed and laid back. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { blend, both, cut, ellipsoid, grow, rough, type Sdf } from "../core/sdf.ts";
import { fbm3 } from "../core/noise.ts";
import type { V3 } from "../core/vec.ts";
import { cloth, cuff, faceOf, footSide, look, oval, ringPath, settle, dressing, clean } from "../fields/neck.ts";
import { n, op } from "./book.ts";

const FOOT = footSide(), flat = faceOf(FOOT, 30, -40), X = 12, Y = -13, Z = flat(X, Y), RX = 17.5, RY = 15;
/** The lump stands 5 mm proud; the tumour in it, 30 × 25 × 9 mm; the skin over it, 2.4 mm. */
const LUMP = blend(5, FOOT, ellipsoid([X, Y, Z - 2.5], [RX, RY, 7.6])), top = faceOf(LUMP, 30, -40);
const MASS = rough(ellipsoid([X, Y, Z - 1.7], [RX - 2.3, RY - 2.3, 4.5]), 0.5, 5, 6), BED = grow(MASS, 1.5);
const AX = 20, AY = 17.5, cap: Sdf = both(oval(X, Y, AX, AY), (x, y, z) => Z - 2.4 - 0.10 * Math.hypot(x - X, y - Y) - z);
const line = ringPath(X, Y, AX, AY, top, -2, 182), base = ringPath(X, Y, AX - 0.6, AY - 0.6, flat, 4, 176, 40);
const skin: VolSpec["layers"] = [{ kind: "nk-sole", in: (x, y, z) => Math.max(y + 35 + 3 * fbm3(x / 14, z / 9, 1, 2), -LUMP(x, y, z) - 2) }];

function field(): FieldSpec {
  const at = (x: number, y: number, up = 0): V3 => [X + x, Y + y, top(X + x, Y + y) + up];
  const extra: Sdf = (x, y, z) => { const o = oval(X, Y, AX, AY)(x, y, z), w = oval(X, Y - 1, AX + 5, AY + 6.5)(x, y, z) + 0.8 * fbm3(x / 6, y / 6, 2, 2); const k = Math.min(1, Math.max(0, (o + 11) / 10)); return Math.max(FOOT(x, y, z) - 2.2 * k * k * (3 - 2 * k) - 0.35 * k * fbm3(x / 5, y / 5, 1, 2), w, -o - 11, Y + 1 - 3 * k - y); };
  const seam: Sdf = (x, y, z) => Math.max(Math.abs(oval(X, Y, AX, AY)(x, y, z)) - 0.45, Y - 1 - y, -FOOT(x, y, z) - 1.2);
  const lo: V3 = [-62, -52, -34], hi: V3 = [112, 54, 11];
  return {
    ...look(100, 112, [X + 1, Y + 7, -4], 0.12),
    volumes: [
      { id: "foot", name: n("the skin over the lump", "肿物表面皮肤"), solid: cut(LUMP, both(BED, (x, y, z) => Math.max(MASS(x, y, z) + 0.15, 0) > 0 && z > Z - 1.7 ? MASS(x, y, z) - 0.15 : BED(x, y, z))), lo, hi, h: 0.95, layers: [...skin, { kind: "nk-dome", in: both(oval(X, Y, RX - 1, RY - 1), (x, y, z) => -LUMP(x, y, z) - 1.2) }, { kind: "nk-skin", in: (x, y, z) => -LUMP(x, y, z) - 1.4 }, { kind: "nk-dermis", in: (x, y, z) => BED(x, y, z) - 0.9 }, { kind: "nk-fat" }] },
      { id: "laid", name: n("the skin laid back", "复位后的皮瓣"), hidden: true, solid: (x, y, z) => Math.min(FOOT(x, y, z), extra(x, y, z)), lo, hi, h: 0.95, layers: [...skin, { kind: "clot", in: seam }, { kind: "nk-skin", to: 1.7 }, { kind: "nk-dermis", to: 3.2 }, { kind: "nk-fat" }] },
      { id: "film", name: n("the loose layer round the tumour", "肿瘤周围疏松层"), solid: cut(both(BED, (_x, _y, z) => z - Z + 1.4), grow(MASS, 0.05)), lo: [X - 20, Y - 18, Z - 11], hi: [X + 20, Y + 18, Z + 1], h: 0.55, loose: true, layers: [{ kind: "nk-film" }] },
      { id: "mass", name: n("the tumour", "肿瘤"), solid: MASS, lo: [X - 18, Y - 15, Z - 8], hi: [X + 18, Y + 15, Z + 5], h: 0.6, layers: [{ kind: "nk-fleshy" }] },
          ],
    tubes: [{ id: "feeder", name: n("the small vessel feeding the tumour", "肿瘤滋养小血管"), kind: "artery", pts: [[X + 22, Y + 1, Z - 9], [X + 12, Y + 2, Z - 7.6], [X + 5, Y + 2, Z - 6.6], [X + 2, Y + 1, Z - 5]], r: 0.7, flow: "artery", moves: 1 }],
    slits: [
      { id: "arc", name: n("half round the base of the lump, 6 cm", "沿肿物基底半周，长约6 cm"), path: line, out: [0, 0.18, 1], depth: 4.6, max: 4, in: ["foot"], thread: "nylon", spring: 0.5 },
      { id: "edge", name: n("the edge of the flap", "皮瓣边缘"), path: ringPath(X, Y, AX, AY, flat, 1, 179), out: [0, 0.15, 1], depth: 2.6, max: 2.4, in: ["laid"], open: true, thread: "nylon" },
    ],
    regions: { film: { in: "film", region: () => -1, lo: [X - 17.5, Y - 15, Z - 8.6], hi: [X + 17.5, Y + 15, Z - 1], name: n("the loose layer round the tumour", "肿瘤周围疏松层") } },
    margins: [
      { id: "flap", in: "foot", region: cap, lo: [X - 21, Y - 19, Z - 6], hi: [X + 21, Y + 19, Z + 6], width: 0.7, name: n("the skin flap", "皮瓣"), along: Array.from({ length: 7 }, (_, j) => Array.from({ length: 9 }, (_, i): V3 | null => { const u = (i / 8) * 2 - 1, y = Y + 14 - (j / 6) * 25, x = X + u * 15.5; return MASS(x, y, Z - 1.7) < 0.4 ? [x, y, faceOf(MASS, 20, -20)(x, y) + 0.5] : null; }).filter((q): q is V3 => !!q)).flat() },
      { id: "whole", in: "mass", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], width: 0.5, name: n("the tumour", "肿瘤"), along: ringPath(X, Y, RX - 2.2, RY - 2.2, () => Z - 1.4, 0, 345, 26) },
      { id: "excess", in: "laid", region: (x, y, z) => Math.max(-oval(X, Y, AX, AY)(x, y, z), -FOOT(x, y, z) - 0.25, Y - 2 - y, oval(X, Y, AX + 8, AY + 9)(x, y, z)), lo: [X - 30, Y - 3, Z - 14], hi: [X + 30, Y + 28, Z + 6], width: 1, name: n("the spare rim of the flap", "皮瓣多余边缘"), along: base.map((p): V3 => [X + (p[0] - X) * 1.05, Y + (p[1] - Y) * 1.05, p[2] + 1.6]) },
    ],
    props: [cloth(-48, 460, 360), cuff(FOOT, (x, y) => x + 40 + 0.22 * y, [-122, -68, -60], [-26, 100, 20], 2.4), dressing("dress", ["a sterile dressing", "无菌敷料"], flat, [X, Y + 5], 60, 46, { turn: -0.1 })],
    spots: { a1: at(-24, 2), a2: at(-13, 19), a3: at(10, 20), a4: at(24, 3), a5: at(10, -20), a6: at(-13, -20), test: at(0, 0), bed: [X, Y, Z - 5], hinge: at(0, -18), bleed: [X + 4, Y + 3, Z - 6] },
    lo: [-40, -48, -30], hi: [66, 34, 14], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0],
  };
}
const hang = (t: Theatre): void => { t.pieceOf("flap").hinge = { at: [X, Y - 14.5, Z + 0.2], along: [1, 0, 0], up: [0, 0, 1], length: 5 }; };
op({
  num: 29, field, start: clean,
  steps: {
    infiltration: [
      { do: "inject", spots: ["a1", "a2", "a3", "a4", "a5", "a6"], ml: 6, swell: 0.55, of: n("1% lidocaine round the base of the lump, drawing back each time", "1%利多卡因，环绕肿物基底逐点浸润，注射前回抽") },
      { do: "hold", at: "test", s: 1.5, of: n("a pin on the lump: he feels touch, no pain", "针尖轻触肿物：有触觉，无痛觉"), reads: { label: n("Numb", "麻醉起效"), from: 0, to: 100, unit: "%" } },
    ],
    incision: [
      { do: "cut", slit: "arc", say: n("Cut round half the base, 6 cm, on the side of the instep. Leave the half towards the sole uncut: the flap lives on it", "沿肿物基底足背侧半周切开，长约6 cm；足底侧半周不切，作为皮瓣蒂部") },
      { do: "seal", tool: "bipolar" },
    ],
    boundary: [
      { do: "sep", margin: "flap", tool: "scissors", share: 0.62, say: n("Find the edge of the tumour and part the skin from it within the dermis. Neither hole the flap nor cut the tumour", "找到肿瘤边界，在真皮内将皮肤与肿瘤分离，勿穿破皮瓣，勿切入肿瘤") },
      { do: "flap", margin: "flap", turn: 2.35, first: hang, say: n("Turn the flap back on its base: a solid, grey-white lump", "以蒂部为轴翻开皮瓣，见灰白色实性肿物") },
    ],
    enucleation: [
      { do: "clear", region: "film", tool: "dissector", share: 0.4, say: n("Work round the tumour in the loose layer beside it", "沿肿瘤周围疏松层钝性分离") },
      { do: "sep", margin: "whole", tool: "scissors", share: 0.7, say: n("Snip what holds it underneath, all the way round", "环形剪断其基底部牵连组织") },
      { do: "take", margin: "whole", tool: "forceps", say: n("Lift the tumour out whole", "完整取出肿瘤"), then: (t) => { t.field.show("film", false); t.field.trim("feeder", 0.7, 1); t.field.breach("feeder", 0.68, 0.35); } },
    ],
    "flap-trim": [
      { do: "look", spots: ["bed", "hinge"], s: 0.8, say: n("Look at the bed and at the underside of the flap: nothing left behind, no hole", "检查创面与皮瓣内面：无残留，皮瓣无破损") }, { do: "seal", tool: "bipolar" }, { do: "wash", at: "bed", ml: 40 },
      { do: "flap", margin: "flap", turn: 0.001, then: (t) => settle(t, "flap", ["foot"], ["laid"]), say: n("Lay the flap back over the gap: it is now too big", "皮瓣复位覆盖创面，可见皮瓣有余") },
      { do: "sep", margin: "excess", tool: "scissors", share: 0.75, say: n("Trim the spare rim to the size of the defect", "按缺损大小修剪多余皮缘") }, { do: "take", margin: "excess", tool: "forceps" },
    ],
    closure: [
      { do: "stitch", slit: "edge", n: 9, say: n("Stitch the edge of the flap to the edge of the wound", "皮瓣边缘与创缘对位缝合") },
      { do: "place", prop: "dress", tool: "forceps", tol: 6, then: (t) => { t.field.slit("edge").stitches.length = 0; t.field.epoch++; }, say: n("Cover it with a light pressure dressing", "无菌敷料覆盖，轻度加压") },
    ],
  },
  hazards: { "full-circumference-cut": { notes: ["stray"] } },
  synthetic: [
    "drug and volume of the local anaesthetic (6 mL of 1% lidocaine is well under 4.5 mg/kg), its six places and the pin test",
    "where along the outer border the lump lies",
    "that the cut half is on the side of the instep and the pedicle towards the sole",
    "thickness of the skin kept over the tumour (about 2.4 mm in the model) and of the tumour (9 mm, most of it below the level of the skin)",
    "the small vessel under the tumour and its sealing with bipolar",
    "how much of the flap is spare and trimmed (about 6 mm)",
    "40 mL of saline to wash the bed, nine stitches and the size of the dressing",
  ],
});
