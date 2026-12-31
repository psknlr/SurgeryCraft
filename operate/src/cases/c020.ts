/** 20 · A leak through the left diaphragm in peritoneal dialysis: found by dye in near-infrared light, sewn, and covered. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, mad, norm, type V3 } from "../core/vec.ts";
import { ellipsoid, grow, rough, sphere, type Sdf } from "../core/sdf.ts";
import { blend, both, cut, drainOut, fbm3, fold, goIn, goOut, interspace, laid, land, lay, lungSkin, mop, noise3, oneLung, pipe, rind, scope, slope, tube, twoLungs, wave } from "../fields/thorax.ts";
import { n, op } from "./book.ts";

/**
 * Looking down at the left diaphragm from the sixth space. The patient lies on the right side: the side wall of the chest is up the picture,
 * the heart below, the breastbone to the right and the spine to the left. +z towards the scope (the head).
 */
const EYE: V3 = [6, 26, 88], TO: V3 = [0, -2, -28];
const C: V3 = [-2, 0, -96], R: V3 = [92, 78, 76];
const e0 = ellipsoid(C, R);
/** Bundles of muscle run in from the ribs to the tendon. */
const spoke = (x: number, y: number): number => Math.atan2(y - C[1], (x - C[0]) * 0.9);
const TENDON: Sdf = (x, y, z) => { void z; const a = spoke(x, y), q = Math.hypot((x - C[0]) / 1.16, y - C[1] - 2), r = 39 + 6 * Math.cos(2 * a + 0.5) + 4.5 * Math.cos(3 * a - 1.2); return q - r - 5 * noise3(a * 7, 3, 1) - 2.2 * noise3(a * 19, q * 0.03, 5) - 1.6 * noise3(x / 5, y / 5, 9); };
const DOME: Sdf = (x, y, z) => { const d = e0(x, y, z); if (Math.abs(d) > 14) return d; const a = spoke(x, y), q = Math.hypot(x - C[0], y - C[1]), t = Math.min(1, Math.max(0, (q - 34) / 16)); return (d + t * (0.75 * noise3(a * 26, q * 0.02, 2) + 0.4 * noise3(a * 60, q * 0.03, 7)) + 1.6 * fbm3(x / 34, y / 34, 2, 2) + 0.35 * noise3(x / 7, y / 7, z / 7)) * 0.95; };
const on = (x: number, y: number): V3 => land(DOME, [x, y, 40], [0, 0, -1]);
/** One o'clock and eight o'clock on the tendon, 5 cm apart. */
const ONE = on(12.5, 21), EIGHT = on(-22, -14.5);

function chest(nir: boolean): FieldSpec {
  const k = (a: string, b: string): string => (nir ? b : a), hollow = ellipsoid([0, 0, -8], [94, 74, 150]);
  const ring = (x: number, y: number, z: number): number => { const q = z + 0.24 * x + 12, m = ((q % 27) + 27) % 27; return 6.2 - Math.abs(m - 13.5); };
  const wall: Sdf = (x, y, z) => { const d = hollow(x, y, z); if (Math.abs(d) > 14) return Math.max(-d, d - 7); const h = d + 2.4 * Math.min(1, Math.max(0, (ring(x, y, z) + 3) / 6)) + 0.9 * fbm3(x / 22, y / 22, z / 22, 2); return Math.max(-h, h - 7); };
  const heart = rough(ellipsoid([26, -92, -12], [64, 52, 58]), 1.6, 26, 3), aorta = tube([[-46, -56, 40], [-50, -54, 0], [-50, -52, -40], [-46, -52, -90]], 11), gullet = tube([[-26, -62, 40], [-27, -58, 0], [-26, -52, -34], [-20, -44, -60]], 8);
  const mid: Sdf = blend(9, heart, aorta, gullet, (x, y, z) => (Math.max(-(y + 66) * 0.9, z - 60) > 0 ? Math.max(y + 66, z - 60) : (y + 66) * 0.95));
  const nerve: V3[] = [[12, -47, 34], [13, -42, 6], [15, -40, -14], [14, -36, -26], [10, -31, -26]], lungs = fold([-52, -28, 26], [40, 20, 15], { spin: 0.5, seed: 5 });
  const spot = (c: V3, r: number): Sdf => (x, y, z) => Math.hypot(x - c[0], y - c[1], (z - c[2]) * 0.6) - r - 1.3 * noise3(x / 2.2, y / 2.2, 3);
  const layers: VolSpec["layers"] = [...(nir ? [{ kind: "thorax-nir-glow", in: both(rind(DOME, 1.8), spot(ONE, 2.4)) }, { kind: "thorax-nir-faint", in: spot(ONE, 4.4) }, { kind: "thorax-nir-faint", in: spot(EIGHT, 2.6) }] : [{ kind: "thorax-sac", in: (x: number, y: number, z: number) => heart(x, y, z) - 2.5 }]), { kind: k("thorax-tendon", "thorax-nir-pale"), in: TENDON }, { kind: k("thorax-midriff", "thorax-nir-dark") }];
  const pads: PropSpec[] = [[[-3, 0], "p1a"], [[3, 0], "p1b"]].map(([d, id]) => { const [dx, dy] = d as [number, number], q = on(ONE[0] + dx, ONE[1] + dy); return { id: id as string, name: n("a pair of felt pledgets", "毛毡垫片"), model: "thorax-pledgets", at: q, dir: slope(DOME, q, 2), up: [0.2, 1, 0] as V3, size: 5, args: { w: 3, gap: 3.4 } }; });
  const q8 = EIGHT, sheetAt = (id: string, c: V3, w: number, h: number, name: [string, string]): PropSpec => ({ id, name: n(...name), model: "thorax-cover", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 1.1, args: { mat: "thorax-glycolic", weave: true, cols: 15, along: Array.from({ length: 15 * 11 }, (_, i): V3 => on(c[0] + ((i % 15) / 14 - 0.5) * w, c[1] + (Math.floor(i / 15) / 10 - 0.5) * h)) } });
  return {
    ...scope(EYE, TO, 128, [0, -0.96, -0.28]),
    volumes: [
      { id: "wall", name: n("the chest wall from inside", "胸壁内面"), solid: wall, lo: [-104, -72, -90], hi: [104, 84, 62], h: 2.9, moves: 0.1, still: true, fibre: [0.5, 0.3, 0.8], layers: [{ kind: k("thorax-rib", "thorax-nir-pale"), in: (x, y, z) => 1.2 * noise3(x / 6, y / 6, z / 4) + 0.4 - ring(x, y, z) }, { kind: k("thorax-between", "thorax-nir-dark") }] },
      { id: "midriff", name: n("the left diaphragm", "左侧膈肌"), solid: (x, y, z) => { const d = DOME(x, y, z); return Math.max(d, -d - 8); }, lo: [-96, -80, -84], hi: [92, 82, -8], h: 2.05, moves: 0.8, critical: true, still: true, fibre: [0.25, 1, 0], layers },
      { id: "middle", name: n("the pericardium and the aorta", "心包与降主动脉"), solid: cut(mid, grow(DOME, 0.4)), lo: [-90, -86, -84], hi: [90, -30, 58], h: 2.6, moves: 0.4, critical: true, still: true, layers: nir ? [{ kind: "thorax-nir-pale", in: (x, y, z) => heart(x, y, z) - 2.6 }, { kind: "thorax-nir-dark" }] : [{ kind: "thorax-arteryveil", in: grow(aorta, 3) }, { kind: "thorax-gullet", in: grow(gullet, 3) }, { kind: "thorax-fat", in: (x, y, z) => Math.max(heart(x, y, z) - 4, 5 - 60 * fbm3(x / 20 + 3, y / 20, z / 20, 2)) }, { kind: "thorax-sac", in: (x, y, z) => heart(x, y, z) - 2.6 }, { kind: "thorax-pleura" }] },
      { id: "lung", name: n("the edge of the left lower lobe", "左肺下叶边缘"), solid: lungs, lo: [-98, -70, -2], hi: [0, 14, 46], h: 2.2, moves: 0.7, critical: true, still: true, layers: nir ? [{ kind: "thorax-nir-pale" }] : lungSkin() },
    ],
    tubes: [
      pipe("phrenic", ["the left phrenic nerve", "左膈神经"], k("thorax-nerve", "thorax-nir-pale"), nerve.map((q) => { const s: Sdf = (x, y, z) => Math.min(mid(x, y, z), DOME(x, y, z)), p = land(s, [q[0], q[1] + 40, q[2] + 26], [0, -40, -26]); return add(p, [0, 0.5, 0.4]); }), 1.4, undefined, { critical: true }),
      ...[[[6, -27], [-4, -8], [-12, 10], [-30, 30], [-36, 44]], [[16, -26], [28, -10], [38, 10], [44, 34]], [[2, -28], [-16, -24], [-36, -22], [-58, -10]], [[20, -27], [38, -24], [54, -12], [68, 2]]].map((q, i) => pipe(`pv${i}`, ["a phrenic vessel on the diaphragm", "膈下（上）血管分支"], k(i % 2 ? "thorax-vein" : "thorax-artery", "thorax-nir-dark"), wave((q as [number, number][]).map(([x, y]) => add(on(x, y), [0, 0, -0.15])), 1.8, i + 2), (u) => 0.8 - 0.4 * u, undefined, { moves: 0.8 })),
    ],
    props: [
      ...pads, { id: "p2", name: n("a pair of felt pledgets", "毛毡垫片"), model: "thorax-pledgets", at: q8, dir: slope(DOME, q8, 2), up: [0.3, 1, 0], size: 5, args: { w: 3, gap: 1.6 } },
      sheetAt("sheet1", [15, 18, 0], 60, 40, ["the first absorbable sheet, 6 × 4 cm", "第一张可吸收膜（6 × 4 cm）"]), sheetAt("sheet2", [-25, -14, 0], 60, 40, ["the second absorbable sheet, 6 × 4 cm", "第二张可吸收膜（6 × 4 cm）"]),
      { id: "puddle", name: n("fluid in the chest", "胸腔积液"), model: "thorax-water", at: [-14, -40, -22], dir: [0.1, 0.75, 0.6], up: [0, 0, 1], size: 104, args: { height: 44 }, shown: !nir },
      laid("seep", ["dye coming through", "渗出的染料"], "seep", 2.6, [ONE, on(13, 15), on(12, 7), on(13, -2)], { out: slope(DOME, ONE, 3), mat: "thorax-dye" }, false),
      laid("drain", ["the chest drain", "胸腔引流管"], "thorax-drain", 4.4, [[-46, -28, 2], [-20, -30, 0], [16, -20, 0], [48, 2, -4], [62, 28, 16], [58, 44, 50]]),
    ],
    spots: { one: add(ONE, [0, 0, 1]), eight: add(EIGHT, [0, 0, 1]), s1: on(-30, 22), s2: on(36, 26), s3: on(38, -18), s4: on(-44, -4), s5: on(0, 2), pool: [-20, -42, -30], heart: [28, -40, 4], bleed: on(4, 10) },
    lo: [-94, -74, -80], hi: [94, 76, 50], breathes: [0, 0.2, 0.9], fluid: nir ? undefined : { ml: 30, color: [0.42, 0.40, 0.26] },
  };
}
/** The tendon close to, round one weak place. `gape` how wide the hole stands (mm). */
function near(second: boolean): FieldSpec {
  const face: Sdf = (x, y, z) => (z + 0.0042 * (x * x + y * y) + 0.55 * fbm3(x / 9 + (second ? 5 : 0), y / 9, 1, 2) - 1.1 * Math.exp(-(x * x + y * y) / (second ? 26 : 14))) * 0.96, sheet: Sdf = (x, y, z) => Math.max(face(x, y, z), -face(x, y, z) - 5);
  const at = (x: number, y: number): V3 => land(face, [x, y, 20], [0, 0, -1]), up = [0, 0, 1] as V3, bleb = rough(ellipsoid(add(at(0, 0), [0, 0, 0.4]), [2.3, 2.0, 1.9]), 0.2, 1.4, 3);
  const pad = (id: string, x: number, gap: number, name: [string, string]): PropSpec => ({ id, name: n(...name), model: "thorax-pledgets", at: add(at(x, 0), [0, 0, 0.1]), dir: norm([0.02 * x, 0, 1]), up: [0, 1, 0], size: 5, args: { w: 3, gap } });
  const net = (pts: [number, number][], r: number, id: string, kind: string) => pipe(id, ["a vessel in the tendon", "中心腱内血管"], kind, wave(pts.map(([x, y]) => add(at(x, y), [0, 0, r * 0.2])), 0.7, id.length + pts.length), (u) => r * (1 - 0.4 * u), undefined, { moves: 0.8 });
  return {
    ...scope([-4, -22, 34], [0, 0, -1], 44, [0, -0.85, -0.5]),
    volumes: [
      { id: "tendon", name: n("the central tendon", "膈肌中心腱"), solid: sheet, lo: [-52, -44, -17], hi: [52, 50, 4], h: 0.7, moves: 0.7, critical: true, still: true, fibre: [1, 0.35, 0], layers: [{ kind: "thorax-midriff", in: (x, y) => 21 - 0.9 * y - 0.25 * x + 5 * noise3(x / 5, 1, y / 14) }, { kind: "thorax-tendon", to: 2.6 }, { kind: "thorax-gullet" }] },
      ...(second ? [] : [{ id: "bleb", name: n("the bleb over the hole", "缺损处小泡样膨出"), solid: bleb, lo: [-4, -4, -3], hi: [4, 4, 5], h: 0.28, moves: 0.7, still: true, layers: [{ kind: "thinCyst" }] } as VolSpec]),
    ],
    tubes: [net([[-26, 10], [-14, 8], [-6, 11], [4, 16], [10, 26]], 0.6, "v1", "thorax-vein"), net([[24, -16], [14, -9], [9, -12], [-4, -13], [-16, -20]], 0.5, "v22", "thorax-artery"), net([[14, -9], [15, 2], [22, 9]], 0.35, "v333", "thorax-artery")],
    slits: [{ id: "leak", name: second ? n("the weak place at eight o'clock", "8点处薄弱点") : n("the hole at one o'clock, about 3 mm", "1点处缺损（约3 mm）"), path: [-1, -0.5, 0, 0.5, 1].map((k) => at(k * (second ? 2.0 : 2.5), 0)), out: up, depth: second ? 1.2 : 2.4, max: second ? 0.7 : 2.6, in: ["tendon"], open: true, thread: "prolene" }],
    props: second ? [pad("pads", 0, 1.8, ["one pair of felt pledgets, 5 × 3 mm", "一对毛毡垫片（5 × 3 mm）"])] : [laid("barb", ["the barbed stitch", "倒刺缝线"], "running", 1.5, [-1, -0.5, 0, 0.5, 1].map((k) => at(k * 5, 0)), { out: up, n: 7, gauge: 0.13 }), pad("padA", -3.4, 4.4, ["the first pair of felt pledgets, 5 × 3 mm", "第一对毛毡垫片（5 × 3 mm）"]), pad("padB", 3.4, 4.4, ["the second pair of felt pledgets, 5 × 3 mm", "第二对毛毡垫片（5 × 3 mm）"])],
    spots: { hole: add(at(0, 0), [0, 0, 1.4]), left: add(at(-3.4, 0), [0, 0, 1.2]), right: add(at(3.4, 0), [0, 0, 1.2]) },
    lo: [-32, -28, -8], hi: [32, 28, 10], breathes: [0, 0.1, 0.5],
  };
}
const skin = (): FieldSpec => interspace({ left: true, len: 40, name: ["the cut in the sixth space, 4 cm", "第六肋间切口（约4.0 cm）"], space: ["the sixth space, along the upper edge of the seventh rib", "第六肋间（沿第七肋上缘）"], props: [{ ...drainOut([-14, -2.2, 0.4], 4.4, [-0.7, -0.9, 0.1]) }], spots: { drain: [-14, -2.2, 0.4] } });
const sweep: Goal["do"] = "look"; void sweep; void sphere; void mad;
const swept = (t: Theatre): void => mop(t);

op({
  num: 20, field: () => chest(false), also: { skin, nir: () => chest(true), near: () => near(false), far: () => near(true) },
  steps: {
    incision: [
      ...goIn({ inn: "skin", cut: n("Left lung down. Cut 4 cm over the sixth space, between the front and middle axillary lines", "左肺萎陷。左腋前线与腋中线之间第六肋间切开约4.0 cm"), space: n("Go through the muscle between the ribs along the upper edge of the seventh rib", "沿第七肋上缘切开肋间肌") }),
      { do: "look", in: "main", spots: ["heart"], first: (t) => oneLung(t, 3), say: n("Thoracoscope in, looking down: heart below, diaphragm in the middle", "置入荧光胸腔镜向下观察：下方为心包，中央为膈肌") },
    ],
    "white-light": [
      { do: "look", spots: ["s1", "s2", "s3", "s4", "s5"], s: 0.6, say: n("White light: go over the whole diaphragm. No hole is seen", "白光下逐区检查膈肌：未见明显缺损") },
      { do: "dry", say: n("Suck out the fluid", "吸净胸腔积液"), then: (t) => { t.field.show("puddle", false); swept(t); } },
    ],
    fluorescence: [
      { do: "dial", in: "nir", label: n("pressure of the padded support on the abdomen", "腹部衬垫加压"), unit: "mmHg", min: 0, max: 40, step: 1, start: 4, ok: [10, 15] },
      { do: "look", spots: ["s4", "s1", "s5", "one"], s: 0.8, say: n("Near-infrared light: search again until something shines green", "近红外荧光：再次逐区搜索，寻找绿色荧光"), then: (t) => { t.field.show("seep"); t.field.props.get("seep")!.goalPhase = 1; } },
      { do: "hold", at: "one", tool: "thorax-hold", s: 1.6, of: n("the bleb at one o'clock on the tendon: dye runs out of it", "中心腱1点处小泡样缺损：可见染料外渗"), reads: { label: n("Across", "直径"), from: 0, to: 3, unit: "mm" } },
    ],
    suture: [
      { do: "hold", in: "near", at: "hole", tool: "thorax-hold", s: 1.4, of: n("the bleb: lift it a little, so that the bites stay in the tendon", "小泡处：轻轻提起，保证仅缝合膈肌浅层"), then: (t) => t.field.show("bleb", false) },
      { do: "stitch", slit: "leak", n: 5, say: n("Run a 3-0 barbed stitch across the hole. Shallow bites, diaphragm only", "3-0可吸收倒刺线连续缝合缺损，仅浅层进针"), then: (t) => { const s = t.field.slit("leak"); s.sealed = true; s.stitches.length = 0; lay(t, "barb"); t.field.epoch++; } },
    ],
    pledgets: [
      { do: "place", prop: "padA", tool: "grasper", tol: 4 }, { do: "hold", at: "left", tool: "needle", s: 1.8, of: n("the first pair: interrupted stitch through both, and tie", "第一对垫片：间断缝合贯穿两侧并打结") },
      { do: "place", prop: "padB", tool: "grasper", tol: 4 }, { do: "hold", at: "right", tool: "needle", s: 1.8, of: n("the second pair: the repair lies between felt on both sides", "第二对垫片：修补处夹于两侧毛毡之间，呈“三明治”状") },
    ],
    "second-search": [
      { do: "look", in: "nir", spots: ["s2", "s3", "s5", "eight"], s: 0.9, first: (t) => { t.field.show("seep", false); lay(t, "p1a", "p1b"); }, say: n("Keep searching the whole diaphragm in near-infrared light", "继续在近红外荧光下检查全部膈肌") },
      { do: "hold", at: "eight", tool: "thorax-hold", s: 1.6, of: n("a second faint spot at eight o'clock, 5 cm from the first", "中心腱8点处第二个可疑薄弱点，距第一处约5 cm"), reads: { label: n("From the first", "距第一处"), from: 0, to: 50, unit: "mm" } },
    ],
    "second-repair": [
      { do: "place", in: "far", prop: "pads", tool: "grasper", tol: 4 },
      { do: "stitch", slit: "leak", n: 2, say: n("Close the weak place directly between the two pads", "于两垫片之间直接缝合薄弱处") },
      { do: "look", in: "nir", spots: ["one", "s4", "eight", "s3"], s: 0.7, first: (t) => lay(t, "p2"), say: n("Search once more: nothing else shines", "再次检查：未见其他缺损或薄弱点") },
    ],
    cover: [
      { do: "wash", in: "main", at: "s5", ml: 500, of: n("the diaphragm with saline", "膈肌表面（生理盐水）"), first: (t) => lay(t, "p1a", "p1b", "p2"), then: swept },
      { do: "place", prop: "sheet1", tool: "grasper", tol: 6, say: n("Lay the first 6 × 4 cm sheet over the repair at one o'clock", "将第一张6 × 4 cm可吸收膜覆盖于1点修补处") },
      { do: "place", prop: "sheet2", tool: "grasper", tol: 6, say: n("Lay the second over the repair at eight o'clock", "将第二张可吸收膜覆盖于8点修补处") },
    ],
    closure: [
      { do: "place", prop: "drain", tool: "grasper", tol: 6 },
      { do: "hold", in: "skin", at: "drain", tool: "needle", s: 1.8, of: n("the drain, brought out through the cut: tie it in and connect the water seal before the lung comes up", "引流管经切口引出：缝扎固定，先接水封瓶，再膨肺"), first: (t) => lay(t, "drain-out") },
      { do: "dial", label: n("airway pressure held to bring the lung up", "膨肺时维持的气道压"), unit: "cmH₂O", min: 0, max: 45, step: 1, start: 5, ok: [15, 25], then: twoLungs },
      ...goOut({ inn: "skin", ribs: 3, skin: 4 }),
      { do: "press", label: n("Open the clamp of the dialysis catheter and let all the dialysate run out", "打开腹膜透析导管夹，放尽腹腔透析液"), cue: "ratchet" },
    ],
  },
  hazards: { "deep-bites": { hurts: ["midriff", "tendon"] }, "nsaid-analgesia": {} },
  synthetic: [
    "pressure of the abdominal support, 10 to 15 mmHg (kept low for her kidneys)", "a fall of 3 points of saturation on one lung",
    "five bites of the barbed stitch, and the size of the bites", "path and size of the drain, brought out through the same cut", "500 mL of saline for the wash", "airway pressure of 15 to 25 cmH2O to bring up the lung, number of closing stitches",
    "how bright the dye shows at each place, and the look of the grey picture", "shape of the diaphragm, its tendon and vessels, the pericardium and the chest wall",
  ],
});
