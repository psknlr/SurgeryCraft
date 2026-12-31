/** 006 · Bronchoscopic snare resection of a stalked growth in the left main bronchus. */
import type { FieldSpec } from "../core/field.ts";
import { both, cut, ellipsoid, grow, type Sdf } from "../core/sdf.ts";
import type { V3 } from "../core/vec.ts";
import { down, hollow, polyp } from "../fields/lumen.ts";
import { n, op } from "./book.ts";

const HEAD: V3 = [2.4, -1.2, -30], FOOT: V3 = [6.6, -4.4, -31];
/** The windpipe down to its fork, then the left main bronchus: two places the scope stands. */
function trachea(): FieldSpec {
  const way = hollow([{ path: [[0, 0, 14], [0, 0, -30], [0, -0.5, -46]], r: 9.2 }, { path: [[0, -0.5, -42], [9, -1, -58], [21, -2, -80]], r: 6.4 }, { path: [[0, -0.5, -42], [-8, -1, -56], [-15, -2, -80]], r: 7.4 }], { ring: 0.9, gap: 4.6, wall: 3, join: 3 });
  return {
    ...down(20, 40), volumes: [{ id: "wall", name: n("the windpipe", "气管"), solid: way.solid, lo: [-24, -14, -80], hi: [26, 14, 10], h: 0.6, moves: 0.5, still: true, layers: [{ kind: "bronchus", to: 1.6 }, { kind: "meniscus" }] }],
    spots: { cords: [0, 7, -18], carina: [0.5, 0, -52], left: [12, -1, -62] },
    props: [{ id: "scope", name: n("the bronchoscope", "支气管镜"), model: "catheter", at: [0, 0, 0], size: 0.2, args: { along: [[0, -9, 0], [0, -9, 1], [0, -9, 2]] as V3[] } }],
    breathes: [0, 0.35, 0.7], lo: [-24, -14, -80], hi: [26, 14, 10],
  };
}
function bronchus(): FieldSpec {
  const way = hollow([{ path: [[-1, 0, 12], [0, 0, -20], [2, -0.5, -40]], r: (u) => 7.4 - u * 0.8 }, { path: [[2, -0.5, -37], [7, 4, -48], [12, 9, -60]], r: 4.6 }, { path: [[2, -0.5, -37], [1, -5, -50], [-1, -9, -64]], r: 5.0 }], { ring: 0.7, gap: 4.2, wall: 3, join: 2.5, seed: 3 });
  const tumour = both(polyp(HEAD, 4.3, FOOT, 1.35), way.inside), stalk: Sdf = ellipsoid([5.7, -3.7, -30.8], [1.7, 1.7, 1.9]);
  return {
    ...down(15, 28, 78),
    volumes: [
      { id: "wall", name: n("the wall of the bronchus", "支气管壁"), solid: way.solid, lo: [-12, -20, -62], hi: [20, 18, 8], h: 0.42, moves: 0.5, critical: true, layers: [{ kind: "bronchus", to: 1.6 }, { kind: "meniscus" }] },
      { id: "growth", name: n("the growth", "肿物"), solid: tumour, lo: [-4, -8, -37], hi: [9, 5, -23], h: 0.24, layers: [{ kind: "tumour" }] },
    ],
    regions: { bed: { in: "wall", region: (x, y, z) => Math.hypot(x - 6.8, y + 4.6, z + 31) - 1.9, lo: [4, -8, -34], hi: [10, -2, -28], name: n("the stump of the stalk", "残蒂") } },
    margins: [{ id: "stalk", in: "growth", region: cut(grow(tumour, 1), stalk), lo: [3, -7, -34], hi: [8, -1, -27], width: 0.5, name: n("the stalk", "瘤蒂") }],
    props: [
      { id: "loop", name: n("the snare", "圈套器"), model: "snare-loop", at: [4.6, -2.8, -30.4], dir: [-0.72, 0.55, 0.42], up: [0, 0, 1], size: 5.4 },
      { id: "basket", name: n("the basket", "异物网篮"), model: "filter", at: [2.4, -1.2, -25.5], dir: [0, 0, 1], size: 5 },
    ],
    spots: { head: [1.2, 0.4, -26.2], foot: [5.4, -3.4, -27.5], bed: [6.4, -4.2, -30.2], beyond1: [6, 3, -44], beyond2: [1.4, -4, -46], valve: [0, 0, -14] },
    breathes: [0.1, 0.3, 0.6], lo: [-12, -20, -62], hi: [20, 18, 8], basin: () => true,
  };
}
op({
  num: 6, field: trachea, also: { left: bronchus },
  steps: {
    "scope-in": [{ do: "thread", prop: "scope", route: "cords", to: 1, tool: "scope", say: n("Hold to pass the scope down the windpipe to the fork. Ease off when it catches", "按住推进，将气管镜送至隆突，遇阻力即松") }, { do: "look", spots: ["carina", "left"], say: n("Look at the carina and the mouth of the left main bronchus", "观察隆突及左主支气管开口") }],
    inspect: [{ do: "look", in: "left", spots: ["head", "foot", "beyond2"], say: n("Look at the growth, its stalk and the airway beyond", "观察肿物、瘤蒂和远端管腔") }],
    snare: [{ do: "dial", label: n("inspired oxygen before any current", "通电前吸入氧浓度"), unit: "%", min: 21, max: 100, step: 1, start: 60, ok: [21, 30], on: (t, v) => t.body.add({ id: "fio2", spo2: v < 35 ? -1.5 : 0.8, on: 10, last: Infinity, off: 10 }) }, { do: "place", prop: "loop", tool: "holder", say: n("Bring the open snare over the growth and down round its stalk", "将张开的圈套器套过肿物，落到瘤蒂处") }],
    resection: [{ do: "sep", margin: "stalk", tool: "snare", share: 0.8, say: n("Tighten and burn through the stalk in short bursts", "收紧圈套，短促电凝电切，切断瘤蒂"), then: (t) => t.field.show("loop", false) }],
    retrieval: [{ do: "place", prop: "basket", tool: "holder" }, { do: "take", margin: "stalk", tool: "grasper", say: n("Draw the growth out in the basket", "用网篮将肿物取出"), then: (t) => t.field.show("basket", false) }],
    "wound-check": [{ do: "seal", tool: "apc", say: n("If the bed weeps, touch it with argon. The oxygen is still low", "创面渗血时用氩气短促电凝，此时吸入氧浓度仍保持低位") }, { do: "look", spots: ["bed", "beyond1", "beyond2"], say: n("Look at the bed and beyond it: dry, and open", "观察创面与远端：无出血，管腔通畅"), then: (t) => t.body.end("fio2") }],
    frozen: [{ do: "press", label: n("Send it for frozen section", "送冰冻切片") }],
    finish: [{ do: "dry" }, { do: "press", label: n("Withdraw the scope", "退镜，结束操作") }],
  },
  hazards: { "energise-high-oxygen": { notes: ["setting"] } },
  synthetic: ["size of the growth and its stalk", "oxygen limit of 30% (a common ceiling, kept until the last current)", "a touch of argon plasma on the bed if it weeps", "shape of the airway"],
});
