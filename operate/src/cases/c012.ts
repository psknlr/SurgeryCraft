/** 012 · A big cyst behind 37 running up into the ramus round the crown of a strayed 35: a small flap, three teeth and a bridge out, then the lining, the tooth and the sharp bone dealt with through the endoscope, with the nerve in the floor. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { ellipsoid, rough, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { norm, type V3 } from "../core/vec.ts";
import { behind, closed, flap, guards, hang, jaw, luxate, mouthVols, papillae, seen, shut, teethVol, toothShape, upright } from "../fields/mouth.ts";
import { n, op } from "./book.ts";

const smin = (a: number, b: number, k: number): number => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
/** The cyst as it lies in the jaw: from under 37 back into the ramus. */
const sac = rough(ellipsoid([12, -11.5, 0], [15, 8.6, 5.6]), 0.4, 4, 2);
const make = () => jaw({ arch: "lower", at: 37, teeth: [33, 34, 37, 38], gone: [35, 36], fold: 18, lip: 0.8, hollow: sac, bulge: (x, y, z) => sac(x, y, z) - 1.2 });
/** The ridge when the teeth are out. */
const bare = () => jaw({ arch: "lower", at: 37, teeth: [33], gone: [34, 35, 36, 37, 38], fold: 18, lip: 0.8, bulge: (x, y, z) => sac(x, y, z) - 0.9 });
type J = ReturnType<typeof make>;
const lift = (j: J, sA: number, sB: number) => flap(j, { from: sA, to: sB, base: -14.6, sides: [2.2, 1.2], name: ["the small flap at 37 and 38", "37、38区小切口黏骨膜瓣"] });
const ends = (j: J): [number, number] => { const a = j.tooth(37), b = j.tooth(38); return [a.s - a.half - 1.4, b.s + b.half - 0.4]; };

function field(): FieldSpec {
  const j = make(), H = bare(), [sA, sB] = ends(j), F = lift(j, sA, sB), G = lift(H, sA, sB), B = jaw({ arch: "lower", at: 37, teeth: [34, 35, 36, 37], lip: 0 });
  const t34 = j.tooth(34), t37 = j.tooth(37), t38 = j.tooth(38), p5 = B.tooth(35), p6 = B.tooth(36), s0 = t34.s + t34.half, s1 = t37.s - t37.half;
  const vols = mouthVols(j, { w: 56, y: [-24, 11], z: [-10, 15], own: [34, 37, 38] }), gum = vols.find((v): v is VolSpec => v.id === "gum")!;
  const link: Sdf = (x, y, z) => { const [s, w] = j.arch(x, z); return Math.max(Math.hypot((y - 3.9) / 1.15, w - 0.2) - 1.9, s0 - 0.7 - s, s - s1 - 0.7); };
  const bridge: Sdf = (x, y, z) => { const a = p5.least(x, z) < 5 ? p5.solid(x, y, z) : 5, b = p6.least(x, z) < 5 ? p6.solid(x, y, z) : 5; return Math.max(smin(Math.max(smin(a, b, 0.7), 0.9 - y), link(x, y, z), 0.8), 0.06 - j.gum(x, y, z), 0.06 - Math.min(t34.solid(x, y, z), t37.solid(x, y, z))); };
  const cutAt = (s: number): V3[] => { const o: V3[] = []; for (let v = 1.7; v <= 6.4; v += 0.8) for (let w = -1.7; w <= 2.3; w += 0.8) o.push(j.at(s, v, w)); return o; };
  const crowned = { tones: false, more: [{ kind: "porcelain" as const, in: ((_x, y) => 0.7 - y) as Sdf }] };
  return {
    ...seen(60, [-7.5, -2.5, 0], 27),
    volumes: [
      ...vols, closed({ ...gum, solid: (x, y, z) => Math.max(H.gum(x, y, z), 0.05 - t34.solid(x, y, z)) }, [G]), behind(j),
      { ...teethVol("T34", [t34], 0.26, crowned), name: n("34, under the bridge", "34（桥基牙）") }, { ...teethVol("T37", [t37], 0.28, crowned), name: n("37, under the bridge", "37（桥基牙）") }, teethVol("T38", [t38], 0.28, { tones: false }),
      { id: "bridge", name: n("the bridge from 34 to 37", "34～37固定桥"), solid: bridge, lo: [p5.lo[0] - 3, 0.2, Math.min(p5.lo[2], p6.lo[2])], hi: [p6.hi[0] + 2, 9.4, Math.max(p5.hi[2], p6.hi[2])], h: 0.26, moves: 0, layers: [{ kind: "crownPit", in: (x, y, z) => { const f = (t: typeof p6): number => { const q = t.into(x, y, z); return t.shape.pit ? t.shape.pit(q[0], q[1], q[2]) : 9; }; return p6.least(x, z) < 1 ? f(p6) : 9; } }, { kind: "porcelain" }] },
      { id: "sac", name: n("the cyst", "囊肿"), solid: (x, y, z) => Math.max(sac(x, y, z) + 0.3, -1.6 - sac(x, y, z), 0.2 - Math.min(t37.solid(x, y, z), t38.solid(x, y, z))), lo: [-4, -21, -6], hi: [28, -2, 6], h: 0.42, moves: 0.2, layers: [{ kind: "retention" }] },
    ],
    slits: [F.slit, papillae(H, "pap", [sA + 1.5, (sA + sB) / 2 - 3, (sA + sB) / 2 + 3.6, sB - 1], { thread: "vicryl", low: 1.6 }), upright(H, G, 0, { thread: "vicryl" }), upright(H, G, 1, { thread: "vicryl" })],
    margins: [
      F.margin, { id: "pontic", in: "bridge", region: () => -9, along: [...cutAt(s0 + 0.25), ...cutAt(s1 - 0.25)], width: 0.3, lo: [p5.lo[0] - 3, 0.2, -8], hi: [p6.hi[0] + 2, 9.4, 8], name: n("the bridge, at both ends", "桥体两端连接处") },
      luxate(t34, "out34", "T34", j), luxate(t37, "out37", "T37", j), luxate(t38, "out38", "T38", j),
    ],
    regions: {},
    props: guards(-18.4, { up: false, x: 33, at: [2, -18.6, 9] }),
    spots: { swell: j.face(j.gum, t38.s - 3, -9), s37: t37.out(0, -5, 0), s38: t38.out(0, -5, 0) },
    lo: [-36, -26, -14], hi: [24, 14, 18],
  };
}

/* ---- through the endoscope: down the socket of 38, the cavity runs back into the ramus ---- */
const room = rough(ellipsoid([0, 0, -15], [17, 13, 15]), 0.8, 8, 9);
const five = (() => {
  const S = toothShape("L5"), N: V3 = [6.4, 4.2, -26.5], V = norm([-0.42, -0.16, 0.9]), d = -0.16 * 1 / Math.hypot(0.42, 0.16, 0.9), W = norm([0 - V[0] * d, 1 - V[1] * d, 0 - V[2] * d]), U: V3 = [V[1] * W[2] - V[2] * W[1], V[2] * W[0] - V[0] * W[2], V[0] * W[1] - V[1] * W[0]];
  const own = (x: number, y: number, z: number): V3 => { const r = [x - N[0], y - N[1], z - N[2]]; return [r[0] * U[0] + r[1] * U[1] + r[2] * U[2], r[0] * V[0] + r[1] * V[1] + r[2] * V[2], r[0] * W[0] + r[1] * W[1] + r[2] * W[2]]; };
  const out = (u: number, v: number, w: number): V3 => [0, 1, 2].map((i) => N[i] + U[i] * u + V[i] * v + W[i] * w) as V3;
  return { S, own, out, solid: ((x, y, z) => { const q = own(x, y, z); return S.solid(q[0], q[1], q[2]); }) as Sdf };
})();
const NERVE: V3[] = [[-22, 1, -20], [-18.4, -2, -20.6], ...[-13.6, -10, -6, 0, 5, 9, 12].map((x): V3 => { const z = -22.5 - 0.12 * x, q = 1 - (x / 17) ** 2 - ((z + 15) / 15) ** 2; return [x, -13 * Math.sqrt(Math.max(0.02, q)) - 0.1, z]; }), [16.5, 0, -22], [20, 3, -21]];
function cavity(): FieldSpec {
  const T = five, k = T.S.kind, tooth = T.solid, v = (x: number, y: number, z: number): number => T.own(x, y, z)[1];
  const cuff: Sdf = (x, y, z) => Math.max(tooth(x, y, z) - 1.5 - 0.5 * noise3(x / 1.5, y / 1.5, z / 1.5), v(x, y, z) - 3.0 - 0.8 * noise3(x / 2, y / 2, 4), -4 - v(x, y, z));
  const gap: Sdf = (x, y, z) => Math.hypot(x / 1.18, y) - 8.0 - 0.8 * fbm3(x / 3.6, y / 3.6, 7, 2) + 0.1 * Math.abs(z + 1.5);
  const teethOf: Sdf = (x, y) => { const a = Math.atan2(y, x), r = Math.hypot(x / 1.18, y); const c = Math.cos(a), s = Math.sin(a); return Math.max(r - 8.8, 7.3 + 2.3 * fbm3(c * 2.6, s * 2.6, 3, 3) + 0.5 * noise3(c * 9, s * 9, 1) - r) * 0.7; }; // sharp points round the opening
  const plate: Sdf = (x, y, z) => { const h = Math.abs(z + 1.6 + 0.4 * fbm3(x / 4, y / 4, 1, 2)); return Math.min(Math.max(h - 2, -gap(x, y, z)), Math.max(h - 0.55, teethOf(x, y, z))); };
  const rows: V3[] = [];
  for (const [z, m] of [[-6, 22], [-11, 22], [-17, 20], [-23, 14]] as const) for (let i = 0; i < m; i++) { const a = ((i + (z % 2) * 0.5) / m) * 2 * Math.PI; let r = 2; while (r < 20 && room(Math.cos(a) * r, Math.sin(a) * r, z) < -1.7) r += 0.1; rows.push([Math.cos(a) * r, Math.sin(a) * r, z]); }
  const neck: V3[] = Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a); let r = 1; while (r < 7 && T.S.solid(c * r, 0.8, s * r) < 0) r += 0.1; return T.out(c * r, 0.8, s * r); }).filter((p) => p[2] > T.out(0, 0.8, 0)[2] - 1.6);
  // what is left on the back wall: a few ragged shreds
  const SHREDS: V3[] = [[-7.5, 5.6, 3.0], [-8.6, -1.6, 2.4], [-1.6, -3.4, 2.6], [-2.6, 7.6, 1.9], [2.2, -0.4, 1.8]];
  const rest: Sdf = (x, y, z) => { const d = room(x, y, z), f = 1.3 * fbm3(x / 1.7, y / 1.7, z / 1.7 + 5, 2); let q = 9; for (const [a, b, r] of SHREDS) q = Math.min(q, Math.hypot(x - a, (y - b) * 1.25) - r - f); return Math.max(q * 0.8, d + 0.05, -1.25 - d + 0.35 * f, z + 14, 1.0 - tooth(x, y, z)); };
  return {
    view: "scope", size: 36, camera: { at: [-1, 3, 27], target: [0.8, -1.4, -14], up: [0, 1, 0], fov: 46 }, down: [0, -0.8, -0.5], drape: { shape: "none", w: 1, h: 1, z: 0 },
    volumes: [
      { id: "wall", name: n("the bony wall of the cavity", "骨腔壁"), solid: (x, y, z) => Math.max(Math.max(Math.min(Math.max(-room(x, y, z), room(x, y, z) - 3.4), Math.max(tooth(x, y, z) - 2.4, -0.4 - room(x, y, z)), cuff(x, y, z)), 0.15 - tooth(x, y, z)), -Math.max(Math.hypot(x / 1.18, y) - 10.8, -8 - z), z + 2.6), lo: [-21.5, -17.5, -41], hi: [21.5, 17.5, -2], h: 0.52, moves: 0, layers: [{ kind: "jawbone" }] },
      { id: "rim", name: n("the edge of the opening", "骨腔开口边缘"), solid: plate, lo: [-23, -20, -5], hi: [23, 22, 2.4], h: 0.38, moves: 0, layers: [{ kind: "jawThin" }] },
      { id: "lining", name: n("the lining of the cyst", "囊肿衬里"), solid: (x, y, z) => { const d = room(x, y, z), q = tooth(x, y, z), a = Math.max(d + 0.35, -1.75 - d - 0.2 * noise3(x / 2, y / 2, z / 2)), b = Math.max(Math.min(cuff(x, y, z) - 0.7, 9), -cuff(x, y, z) + 0.1, d + 0.3); return Math.max(Math.min(a, b), z + 4.6 + 0.5 * Math.sin(Math.atan2(y, x) * 5), 0.12 - q); }, lo: [-17.4, -13.6, -31], hi: [17.4, 13.6, -4], h: 0.44, moves: 0.25, layers: [{ kind: "retention" }] },
      { id: "rests", name: n("shreds of lining left on the wall", "残留囊壁"), solid: rest, lo: [-13, -7.5, -31], hi: [5.5, 11, -15], h: 0.3, moves: 0.1, loose: true, layers: [{ kind: "granuloma" }] },
      { id: "T35", name: n("the strayed 35", "异位的35"), solid: tooth, lo: [-2, -5, -43], hi: [14, 13, -14], h: 0.3, moves: 0, layers: [{ kind: "crown", in: (x, y, z) => { const q = T.own(x, y, z); return T.S.cej(q[0], q[2]) - q[1]; } }, { kind: "root" }] },
    ],
    tubes: [{ id: "ian", name: n("the inferior alveolar nerve", "下牙槽神经"), kind: "nerve", pts: NERVE, r: 1.25, critical: true, moves: 0 }],
    slits: [],
    margins: [
      { id: "lining", in: "lining", region: () => -9, along: rows, width: 0.15, lo: [-17.4, -13.6, -31], hi: [17.4, 13.6, -4], name: n("the lining, off the bone all round", "囊肿衬里与骨壁之间") },
      { id: "out35", in: "T35", region: () => -9, along: neck, width: 0.15, lo: [-2, -5, -43], hi: [14, 13, -14], name: n("35, round its neck", "35牙颈部") },
    ],
    regions: {
      rests: { in: "rests", region: (x, y, z) => rest(x, y, z) - 0.3, lo: [-12.5, -7, -30.5], hi: [5, 10.5, -18], name: n("shreds of lining on the bone", "骨壁残留囊壁") },
      cuff: { in: "wall", region: (x, y, z) => Math.max(cuff(x, y, z) - 0.35, 0.3 - v(x, y, z), 0.05 - tooth(x, y, z)), lo: [-1.5, -4, -30], hi: [13, 12.6, -18], name: n("the bone round the crown of 35", "35牙冠周围骨质") },
      points: { in: "rim", region: (x, y, z) => Math.max(Math.hypot(x / 1.18, y) - 8.7 - 0.2 * Math.sin(Math.atan2(y, x) * 3), -4.4 - z), lo: [-11, -9.6, -4.4], hi: [11, 9.6, 1.4], name: n("the sharp points round the opening", "骨壁锐利菲薄边缘") },
    },
    spots: { crown: T.out(0, k.H, 0), deep: [-7, 2, -27], floor: [-3, -10.4, -20], roof: [-2, 11.4, -16], side: [-15, 0, -14], bed: T.out(0, -2, 0), corner: [13.6, -4, -13], low: [1, -10.2, -20], canal: [NERVE[5][0], NERVE[5][1] + 1.2, NERVE[5][2]] },
    lo: [-24, -20, -44], hi: [24, 24, 8],
  };
}
const F0 = (): ReturnType<typeof lift> => { const j = make(); return lift(j, ...ends(j)); };
op({
  num: 12, field, also: { cavity },
  steps: {
    access: [
      { do: "look", spots: ["swell"], s: 0.8, say: n("The outer side of the jaw is swollen at 37 and 38, and thin", "37、38颊侧骨板膨隆、菲薄") },
      { do: "cut", slit: "flap-cut", tool: "microblade", say: n("A small cut in the lower left molar region, round 37 and 38", "左下磨牙区小切口，绕37、38颈部切开") }, { do: "sep", margin: "flap", tool: "jaw-elevator", share: 0.8, say: n("Raise the flap off the swollen bone", "骨膜剥离器翻起黏骨膜瓣") },
      { do: "flap", margin: "flap", turn: 2.4, first: (t) => hang(t, F0()), say: n("Turn it down: the expanded outer bone shows", "向下翻瓣，显露膨隆的颊侧骨质") }, { do: "seal" },
    ],
    extractions: [
      { do: "saw", margin: "pontic", tool: "bur-fissure", share: 0.8, say: n("Cut the bridge through behind 34 and in front of 37", "于34远中、37近中切断固定桥") }, { do: "take", margin: "pontic", say: n("Lift off the middle of the bridge", "取下桥体") },
      { do: "sep", margin: "out34", tool: "periotome", share: 0.65, say: n("Check the number: 34. Loosen it", "核对牙位34，分离牙周膜") }, { do: "take", margin: "out34", tool: "extraction-forceps", say: n("Take out 34", "拔除34") },
      { do: "sep", margin: "out37", tool: "periotome", share: 0.65, say: n("Check the number: 37. Loosen it gently, for the bone below is thin", "核对牙位37，轻柔松动（其下骨质菲薄）") }, { do: "take", margin: "out37", tool: "extraction-forceps", say: n("Take out 37", "拔除37") },
      { do: "sep", margin: "out38", tool: "periotome", share: 0.65, say: n("Check the number: 38. Loosen it", "核对牙位38，分离牙周膜") }, { do: "take", margin: "out38", tool: "extraction-forceps", say: n("Take out 38: the cyst shows in the socket", "拔除38，牙槽窝内可见囊肿") },
      { do: "press", label: n("Count the teeth: 34, 37 and 38", "清点离体牙：34、37、38"), cue: "click" },
    ],
    "endoscope-exposure": [
      { do: "look", in: "cavity", spots: ["deep", "crown"], s: 0.9, say: n("Pass the endoscope in: a cyst with a clear border to the bone, wrapped round the crown of 35", "置入口腔内镜：囊肿与骨壁界限清楚，包绕35牙冠") },
    ],
    enucleation: [
      { do: "sep", margin: "lining", tool: "sinus-elevator", share: 0.7, say: n("Peel the lining off the bone all round, under sight, and gently over the canal", "内镜直视下沿骨壁剥离囊肿衬里，近下牙槽神经管处轻柔操作") },
      { do: "take", margin: "lining", tool: "forceps", say: n("Draw the lining out", "取出囊肿衬里") },
      { do: "look", spots: ["canal"], s: 0.8, say: n("The nerve lies bare in the floor. Keep off it", "骨腔底可见裸露的下牙槽神经，注意避让") },
      { do: "eat", region: "rests", tool: "micro-curette", share: 0.7, say: n("Curette the last shreds of lining off the wall", "刮除骨壁残留囊壁") }, { do: "press", label: n("Send the lining for histology", "囊壁送病理检查"), cue: "click" },
    ],
    "remove-35": [
      { do: "eat", region: "cuff", tool: "bur-round", share: 0.7, say: n("Take away the bone round the crown of 35 until all of it shows", "去除35牙冠周围骨质，使牙冠完全显露") },
      { do: "sep", margin: "out35", tool: "periotome", share: 0.6, say: n("Loosen 35 a little at a time. Never brace on the thin wall", "分次松动35，切勿以菲薄骨壁为支点撬动") }, { do: "take", margin: "out35", tool: "extraction-forceps", say: n("Bring 35 out along its own length, with control", "沿牙长轴方向控制用力，取出35") },
      { do: "press", label: n("Check 35: whole, with its root", "核对35：牙冠、牙根完整"), cue: "click" },
    ],
    "trim-bone": [{ do: "eat", region: "points", tool: "bur-round", share: 0.75, say: n("Smooth the sharp, thin edges with the handpiece, under water", "动力手机冲水下修整锐利、菲薄骨缘") }],
    closure: [
      { do: "look", spots: ["roof", "side", "low", "corner", "bed"], s: 0.6, say: n("Go round every wall and corner: no lining left, no bleeding at the canal", "内镜环视各骨壁及牙根区角落：无囊壁残留，神经管处无活动性出血") }, { do: "wash", at: "low", ml: 200, of: n("the cavity, with saline", "骨腔（生理盐水）") }, { do: "dry" }, { do: "seal" },
      { do: "flap", in: "main", margin: "flap", turn: 0.001, first: (t) => { t.field.show("sac", false); }, then: (t) => shut(t, F0()), say: n("Lay the flap back", "黏骨膜瓣复位") },
      { do: "stitch", slit: "pap", n: 4, say: n("Stitch the flap along the ridge", "沿牙槽嵴缝合") }, { do: "stitch", slit: "flap-a", n: 2 }, { do: "stitch", slit: "flap-b", n: 2 }, { do: "press", label: n("Take out the throat pack and record it", "取出咽部填塞纱条并记录"), cue: "click" },
    ],
  },
  hazards: { "blind-scrape": { hurts: ["ian"] }, "lever-35": { notes: ["forced", "plunge"] } },
  synthetic: ["outline of the small incision", "how the bridge was taken off (cut at both ends)", "order of the extractions", "size of the cavity and of its opening", "exactly how 35 lies in the ramus", "35 taken out whole, not cut up", "the nerve lying bare in the floor", "200 mL of saline for the wash", "stitches and their number"],
});
void (null as unknown as Theatre);
