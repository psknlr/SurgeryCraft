/** 074 · A stiff, irradiated bladder full of clot: washed out, the growth bulging by its neck resected in pieces, the bed sealed, the chips washed out, and a three-way catheter left on irrigation. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import { blend, both, cut, ellipsoid, grow, rough, type Sdf } from "../core/sdf.ts";
import { seeded } from "../core/noise.ts";
import { add, norm, type V3 } from "../core/vec.ts";
import { fly, foley, go, groins, patchy, standAt, vesica, within } from "../fields/scopes.ts";
import { laid } from "../fields/lap.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { n, op } from "./book.ts";

function bladder(): FieldSpec {
  const v = vesica(), eye = within(60, [0, 0, 8], [0, 0, -34], 80), seat = v.wall([0.10, 0.83, 0.52]), S = add(seat, [0, 1.5, 0]);
  const lump = both(rough(blend(6, ellipsoid(add(S, [-2, -1, -1]), [15, 10.5, 12]), ellipsoid(add(S, [9, -1, -7]), [10, 9, 9]), ellipsoid(add(S, [-10, -3, 5]), [8, 7, 7]), ellipsoid(add(S, [2, -5, 5]), [7, 6, 6])), 1.6, 5, 3), v.inside);
  const C1 = both(rough(blend(7, ellipsoid([-8, -14, -82], [19, 13, 14]), ellipsoid([14, -17, -96], [18, 12, 16]), ellipsoid([-14, -10, -104], [14, 12, 12])), 2.6, 8, 4), grow(v.inside, -0.2)), C2 = cut(both(rough(blend(7, ellipsoid([4, 2, -78], [15, 12, 9]), ellipsoid([-12, 9, -84], [11, 9, 9]), ellipsoid([15, 8, -90], [10, 9, 10])), 2.6, 7, 9), grow(v.inside, -0.2)), grow(lump, 1));
  const rnd = seeded(7), chips: Sdf[] = Array.from({ length: 26 }, (_, i): Sdf => { const x = (rnd() - 0.5) * 34, z = -76 - rnd() * 32, q = v.wall([x, -40, z + 92], 1.4), w = (rnd() - 0.5) * 1.2, a = 2.6 + 1.6 * rnd(); return ellipsoid(add(q, [0, 0.5 + (i % 4) * 0.8, 0]), [a, 1.1, 1.8 + Math.abs(w)]); }), bits = both(rough((x, y, z) => Math.min(...chips.map((f) => f(x, y, z))), 0.5, 2, 6), v.inside);
  const part = (id: string, k: Sdf, name: [string, string]) => ({ [id]: { in: "lump", region: k, lo: add(S, [-22, -18, -20]), hi: add(S, [22, 12, 18]), name: n(...name) } });
  return {
    ...eye,
    volumes: [
      { id: "wall", name: n("the wall of the bladder", "膀胱壁"), solid: v.solid, lo: [-44, -40, -132], hi: [44, 38, 10], h: 1.0, moves: 0.6, critical: true, layers: v.layers },
      { id: "lump", name: n("the secondary tumour", "膀胱继发肿瘤"), solid: lump, lo: add(S, [-24, -18, -22]), hi: add(S, [24, 12, 20]), h: 0.62, layers: [{ kind: "sc-clotdark", in: patchy(7, -0.16, 2) }, { kind: "sc-node" }] },
      { id: "clot", name: n("the clot", "血凝块"), solid: C1, lo: [-36, -36, -124], hi: [38, 8, -62], h: 1.05, layers: [{ kind: "sc-clotdark" }] }, { id: "clot2", name: n("the clot in front", "前方血凝块"), solid: C2, lo: [-28, -16, -106], hi: [30, 24, -64], h: 0.95, layers: [{ kind: "sc-clotdark" }] },
      { id: "chips", name: n("the resected chips", "切除组织碎块"), solid: bits, lo: [-30, -40, -116], hi: [30, -8, -68], h: 0.62, hidden: true, layers: [{ kind: "sc-chip" }] },
    ],
    regions: {
      clot2: { in: "clot2", region: () => -9, lo: [-28, -16, -106], hi: [30, 24, -64], name: n("the clot in front", "前方血凝块") }, clot: { in: "clot", region: () => -9, lo: [-36, -36, -124], hi: [38, 8, -62], name: n("the clot on the floor of the bladder", "膀胱底部血凝块") },
      ...part("top", (_x, y) => y - (S[1] - 5.5), ["the part that bulges into the bladder", "突入腔内的瘤体"]), ...part("rest", (_x, y) => S[1] - 5.5 - y, ["what is left, down to its base", "剩余瘤体，切至基底"]),
      chips: { in: "chips", region: () => -9, lo: [-30, -40, -116], hi: [30, -8, -68], name: n("the chips", "切除组织碎块") },
    },
    props: [fly(eye.camera, [[0, 0, 8], [0, 0.6, -3], [0, 0.4, -26], [0, -1, -40], [0, -3, -57], [0, -15, -68]], { aim: [[0, 0, -9], [0, -5.5, -27], [0, 0, -60], [0, -3, -104], [0, -12, -122], [3, 42, -106]], name: ["the resectoscope", "电切镜"] }), ...[1, -1].map((k): PropSpec => { const q = v.wall([0.40 * k, -0.80, 0.30], 1); return { id: k > 0 ? "jetL" : "jetR", name: n("urine from the orifice", "输尿管口喷尿"), model: "sc-jet", at: q, dir: norm([-k * 0.55, 0.75, -0.3]), size: 7 }; })],
    spots: { veru: [0, -4, -14], fossa: [6, 5, -36], neck: [0, 7, -52], lesion: add(S, [0, -9, 0]), orificeL: v.wall([0.40, -0.80, 0.30]), orificeR: v.wall([-0.40, -0.80, 0.30]), dome: v.wall([0, 0.3, -1]), back: v.wall([0, -0.4, -1]), rightWall: v.wall([-1, 0, -0.3]), leftWall: v.wall([1, 0, -0.3]), bed: v.wall([0.1, 0.83, 0.52]) },
    breathes: [0.1, 0.4, 0.4], lo: [-42, -38, -130], hi: [42, 36, 10],
  };
}
const outside = (): FieldSpec => groins({ size: 140, see: 178, target: [0, 12, 10], props: [foley(3, 3.5), laid("bag", ["the irrigation line", "冲洗管路"], "line", 2.2, [[77, 18, 4], [84, 6, 7], [88, -12, 6], [84, -34, 5], [70, -60, 6], [66, -90, 6]], { mat: "clear" })] });
const wash = (say: ReturnType<typeof n>, then?: (t: Theatre) => void): Goal => ({ do: "wash", at: "back", ml: 300, tool: "irrigator", say, then });
op({
  num: 74, field: bladder, also: { outside },
  steps: {
    cystoscopy: [
      { do: "dial", label: n("height of the saline above the bladder", "冲洗盐水距膀胱高度"), unit: "cm", min: 20, max: 120, step: 5, start: 100, ok: [40, 60], on: (t, v) => t.body.add({ id: "fill", hr: v > 70 ? 1.06 : 1, svr: v > 70 ? 1.06 : 1, on: 20, last: Infinity, off: 20 }) },
      go("scope", n("Hold to pass the resectoscope up the urethra under vision, saline running", "持续灌注下直视推进电切镜，沿尿道上行"), { to: 0.26 }),
      { do: "look", spots: ["veru"], tool: "sc-eye", say: n("The verumontanum: the landmark for the sphincter just below it", "精阜：其远侧即尿道外括约肌") },
      go("scope", n("On through the prostatic fossa, resected years ago", "继续通过既往电切后的前列腺窝"), { from: 0.26, to: 0.5 }), { do: "look", spots: ["fossa"], tool: "sc-eye", say: n("A wide, smooth fossa, nothing growing in it", "前列腺窝宽敞光滑，未见新生物") },
      go("scope", n("To the neck of the bladder. Dark clot hides everything beyond", "至膀胱颈：腔内充满暗红色血块，遮挡视野"), { from: 0.5, to: 0.62 }),
    ],
    "clot-evacuation": [
      { do: "clear", region: "clot2", tool: "sc-ellik", share: 0.7, say: n("Squeeze and let go, again and again: draw the clot in front out through the sheath", "反复挤压、放松Ellik，经镜鞘吸出前方血块") }, wash(n("Fill again, not too full: this bladder is stiff", "再次注水，勿过度充盈：该膀胱顺应性差")),
      { do: "clear", region: "clot", tool: "sc-ellik", share: 0.7, say: n("Now the clot lying on the floor", "再吸出沉积于膀胱底部的血块") }, wash(n("Once more, until the returns are clear", "再次冲洗，直至回流液清亮"), (t) => { t.body.lose(20); }),
    ],
    inspection: [
      go("scope", n("Into the bladder", "进入膀胱"), { from: 0.62, to: 0.8 }),
      { do: "look", spots: ["rightWall", "back", "leftWall"], tool: "sc-eye", say: n("Go round wall by wall: pale and thin after radiation, with fine new vessels", "依次观察各壁：放疗后黏膜苍白，可见细小扩张血管") },
      { do: "look", spots: ["orificeR", "orificeL"], tool: "sc-eye", s: 0.9, first: (t) => { t.field.show("jetL"); t.field.show("jetR"); }, say: n("Find both ureteric orifices on the floor and mark where they are. Keep clear of them", "于三角区辨认双侧输尿管口并记住位置，操作时远离"), then: (t) => { t.field.show("jetL", false); t.field.show("jetR", false); } },
      go("scope", n("Come close and look up, to the front wall by the neck", "靠近并上仰镜头，观察前下壁近膀胱颈处"), { from: 0.8 }),
      { do: "look", spots: ["lesion"], tool: "sc-eye", s: 1, say: n("The growth bulges in here, with clot and bleeding points on it", "肿瘤由此突入腔内，表面有血块及出血点") },
    ],
    resection: [
      { do: "eat", region: "top", tool: "sc-loop", share: 0.62, say: n("Draw the loop towards you in strips: take down what bulges", "电切环由远及近分条切除突入腔内的瘤体"), then: (t) => { t.body.lose(25); } }, { do: "seal", tool: "sc-ball", say: n("Stop what bleeds before going on, so that you can see", "先止血，保持视野清晰") },
      { do: "eat", region: "rest", tool: "sc-loop", share: 0.55, say: n("Let the gas bubble out from under the front wall, then go on down to its base, and no deeper: not through the wall", "先放出前壁下方积聚的气泡，再继续切至基底，切勿全层切穿"), then: (t) => { t.field.show("chips"); t.body.lose(30); } },
    ],
    haemostasis: [
      { do: "seal", tool: "sc-ball", say: n("Coagulate each bleeding point on the bed", "逐一电凝创面出血点") },
      { do: "dial", label: n("saline lowered, to see what it was holding back", "降低灌注高度，观察有无隐匿出血"), unit: "cm", min: 10, max: 120, step: 5, start: 50, ok: [15, 30] }, { do: "look", spots: ["bed"], s: 1.8, tool: "sc-eye", say: n("Bladder half empty, flow turned down: no active bleeding from the bed", "膀胱部分排空、低流量下观察：创面无活动性出血") },
    ],
    chips: [{ do: "clear", region: "chips", tool: "sc-ellik", share: 0.62, first: (t) => standAt(t, "scope", 0.74), say: n("Wash out every chip and strain them off for the nurse", "吸净所有切除组织碎块，滤出后交巡回护士送检") }],
    "final-check": [
      { do: "look", spots: ["orificeR", "orificeL"], s: 0.9, tool: "sc-eye", first: (t) => { t.field.show("jetL"); t.field.show("jetR"); standAt(t, "scope", 0.8); }, say: n("Both orifices whole, and urine spurts from each", "双侧输尿管口完整，均可见喷尿"), then: (t) => { t.field.show("jetL", false); t.field.show("jetR", false); } },
      { do: "look", spots: ["bed", "back"], tool: "sc-eye", first: (t) => standAt(t, "scope", 1), say: n("The bed is whole: no fat, no hole. No clot or chips left, returns clear", "创面完整，未见脂肪及穿孔；无残留血块或碎块，回流液清亮") },
    ],
    catheter: [
      { do: "place", in: "outside", prop: "foley", tol: 5, say: n("Scope out. Pass the three-way catheter up into the bladder", "退镜，置入三腔导尿管至膀胱") }, { do: "inflate", prop: "foley", tool: "sc-inflate", label: n("water in the balloon", "气囊注水量"), unit: "mL", ok: [25, 32], max: 50, s: 2.8 },
      { do: "place", prop: "bag", tool: "hand", tol: 6, say: n("Join the saline line to its third limb and open it", "将冲洗管连接第三腔并开放") }, { do: "hold", at: "limb", tool: "hand", s: 2, of: n("the outflow: light pink and running freely. In and out are written down", "引流液：淡红、通畅，记录出入量"), reads: { label: n("returned of what went in", "回流占注入量"), from: 60, to: 100, unit: "%", digits: 0 } },
    ],
  },
  hazards: { "blind-resection": { hurts: ["wall"] }, overdistend: { notes: ["setting"] } },
  synthetic: [
    "saline 40 to 60 cm above the bladder, lowered to 15 to 30 cm for the last look",
    "how much clot there is and where it lies; two rounds with the evacuator and two refills",
    "the look of the urethra, prostatic fossa and irradiated bladder wall",
    "size of the growth (about 3 cm across) and that it is taken in two stages, to its base and no deeper",
    "a stop to seal bleeding between the two stages",
    "blood loss of about 75 mL",
    "30 mL in the catheter's balloon; the size of the catheter is not given",
  ],
});
