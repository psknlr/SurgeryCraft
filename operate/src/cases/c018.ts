/** 018 · An upper second premolar lying in the palate with its root in the sinus: flap, a little bone, the tooth cut and lifted out in two, and through its socket a cyst taken from the sinus under the endoscope. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { ellipsoid, rough, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { norm, type V3 } from "../core/vec.ts";
import { closed, hang, palate, seen, shut, toothShape, type Flap, type Palate } from "../fields/mouth.ts";
import { n, op } from "./book.ts";

const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mad3 = (a: V3, d: V3, k: number): V3 => [a[0] + d[0] * k, a[1] + d[1] * k, a[2] + d[2] * k];
const TEETH = [12, 11, 21, 22, 23, 24, 26], MID: [number, number] = [12, -13];
/** 25 where it lies: crown under the palate behind 22 and 23, root going up into the sinus. */
function lying(P: Palate) {
  const S = toothShape("U5"), k = S.kind, sA = P.J.tooth(23).s, sB = P.J.tooth(24).s, top = P.at(sA - 1.8, -9.4, -6.0), end = P.at(sB + 0.6, -7.4, -23), V = norm(sub(top, end)), W = norm(sub([0.35, -0.25, 1], mad3([0, 0, 0], V, dot([0.35, -0.25, 1], V)))), U = cross(V, W), neck = mad3(top, V, -k.H);
  const own = (x: number, y: number, z: number): V3 => { const r: V3 = [x - neck[0], y - neck[1], z - neck[2]]; return [dot(r, U), dot(r, V), dot(r, W)]; }, out = (u: number, v: number, w: number): V3 => mad3(mad3(mad3(neck, U, u), V, v), W, w);
  const solid: Sdf = (x, y, z) => { const q = own(x, y, z); return S.solid(q[0], q[1], q[2]); };
  const lo: V3 = [9e9, 9e9, 9e9], hi: V3 = [-9e9, -9e9, -9e9];
  for (const u of [-1, 1]) for (const v of [-k.R - 0.6, k.H + 0.6]) for (const w of [-1, 1]) { const p = out(u * k.W * 0.56, v, w * k.B * 0.56); for (let i = 0; i < 3; i++) (lo[i] = Math.min(lo[i], p[i])), (hi[i] = Math.max(hi[i], p[i])); }
  return { S, k, own, out, solid, lo, hi, tip: out(0.7, -k.R, 0), V };
}
const roof = (): { P: Palate; T: ReturnType<typeof lying> } => {
  const Q = palate({ teeth: TEETH, mid: MID }), T = lying(Q), c = mad3(T.tip, [0.35, -0.3, -1], 6.2), sinus = rough(ellipsoid(c, [13, 13, 8.4]), 0.5, 4, 3);
  return { P: palate({ teeth: TEETH, mid: MID, hollow: (x, y, z) => Math.min(T.solid(x, y, z) - 0.35, sinus(x, y, z)) }), T };
};
/** The flap: from the necks of 21 to 24 to a line near the midline, where it folds. */
function lift(P: Palate): Flap {
  const J = P.J, a = J.tooth(21), b = J.tooth(24), s0 = a.s - a.half + 0.3, s1 = b.s + b.half + 0.6, A = P.at(s0 + 0.6, -8.6), B = P.at(s1, -14.2), run = norm([B[0] - A[0], B[1] - A[1], 0]);
  let nrm: V3 = [-run[1], run[0], 0]; const far = P.at(b.s, 0); if (dot(nrm, sub(far, A)) < 0) nrm = [-nrm[0], -nrm[1], 0];
  const inside = (X: number, Y: number, Z: number): number => { const q = P.to(X, Y, Z), [s, w] = J.arch(q[0], q[2]); return Math.max(s0 - s, s - s1, w + 1.0, -((X - A[0]) * nrm[0] + (Y - A[1]) * nrm[1])); };
  const edge = (s: number): V3 => { for (let w = -1.2; w > -9; w -= 0.12) { const p = P.at(s, w, 0), q = P.to(p[0], p[1], p[2]); if (J.roots(q[0], q[1], q[2]) > 0.25) return p; } return P.at(s, -4.5); };
  const path: V3[] = []; for (let s = s0; s <= s1; s += 1.1) path.push(edge(s));
  const pts: V3[] = [];
  for (let s = s0 - 1; s <= s1 + 1; s += 1.05) for (let w = -2; w > -17; w -= 1.05) { const p = P.at(s, w, -2.75); if (inside(...p) < -0.1) pts.push(p); }
  for (const s of [s0, s1]) for (let w = -3; w > -14; w -= 0.9) { const p = P.at(s, w, -0.4); if (inside(...p) < 0.6) pts.push(p); }
  const lo: V3 = [9e9, 9e9, 9e9], hi: V3 = [-9e9, -9e9, -9e9]; for (const p of [...pts, ...path]) for (let i = 0; i < 3; i++) (lo[i] = Math.min(lo[i], p[i] - 3.4)), (hi[i] = Math.max(hi[i], p[i] + 3.4));
  const m: V3 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 0], up: V3 = [0, 0, 1], q = P.to(m[0], m[1], 0), [ms, mw] = J.arch(q[0], q[2]), h = P.at(ms, mw, -2.2);
  let along = run; if (dot(cross(up, along), nrm) < 0) along = [-run[0], -run[1], 0];
  return { slit: { id: "flap-cut", name: n("the incision round the palatal necks of 21 to 24", "21～24腭侧龈沟内切口"), path, out: up, depth: 3.2, max: 1.2, in: ["roof"], thread: "silk" }, margin: { id: "flap", in: "roof", region: inside, lo, hi, along: pts, width: 0.5, name: n("the palatal flap", "腭侧黏骨膜瓣") }, hinge: { at: h, along, up, length: 4 }, out: up };
}

function field(): FieldSpec {
  const { P, T } = roof(), F = lift(P), J = P.J, k = T.k, lo: V3 = [-25.6, -19, -24], hi: V3 = [21, 19, 6];
  const rootsAt: Sdf = (X, Y, Z) => { const q = P.to(X, Y, Z); return J.roots(q[0], q[1], q[2]); };
  const gum: VolSpec = { id: "gum", solid: P.gum, lo, hi, h: 0.32, layers: P.gumLayers };
  const roofV: VolSpec = { ...gum, id: "roof", name: n("the lining of the palate", "腭黏膜"), moves: 0.25 };
  const L = (f: (u: number, v: number, w: number) => number): Sdf => (x, y, z) => { const q = T.own(x, y, z); return f(q[0], q[1], q[2]); };
  const ring = (v: number, r: number): V3[] => Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a); let d = 0.6; while (d < 8 && T.S.solid(c * d, v, s * d) < r) d += 0.1; return T.out(c * d, v, s * d); });
  const mids = [21, 22, 23].map((id) => { const t = J.tooth(id); return t.s + t.half; });
  const M = T.out(0, -1.5, 0);
  const swab: Sdf = (x, y, z) => Math.max(T.solid(x, y, z) - 0.6, P.surf(x, y, z) + 3.6, -T.own(x, y, z)[1] - 7.5);
  return {
    ...seen(45, [-1.5, 2.5, -4], 0),
    volumes: [
      ...P.teeth([12, 11, 21, 22, 23, 24, 26]), roofV, closed({ ...roofV }, [F]),
      { id: "bone", name: n("the palatal bone", "腭侧骨板"), solid: P.bone, lo: [lo[0], lo[1], -33], hi: [hi[0], hi[1], 3], h: 0.4, moves: 0, layers: [{ kind: "collagen", in: () => 9 }, { kind: "jawbone", to: 1.1 }, { kind: "jawSpongy" }] },
      { id: "back", solid: rough(ellipsoid(mad3(T.tip, [0.35, -0.3, -1], 6.2), [14.4, 14.4, 9.8]), 0.5, 4, 3), lo: [T.tip[0] - 13, T.tip[1] - 17, T.tip[2] - 18], hi: [T.tip[0] + 18, T.tip[1] + 13, T.tip[2] - 8], h: 0.7, moves: 0.1, still: true, layers: [{ kind: "sinusLining" }] },
      { id: "T25", name: n("25, lying in the palate", "腭侧埋伏的25"), solid: (x, y, z) => Math.max(T.solid(x, y, z), 0.25 - rootsAt(x, y, z)), lo: T.lo, hi: T.hi, h: 0.24, moves: 0, layers: [{ kind: "pulp", in: L((u, v, w) => T.S.canal(u, v, w) + 0.55) }, { kind: "crown", in: L((u, v, w) => T.S.cej(u, w) - v), to: 1.5 }, { kind: "root", to: 0.35 }, { kind: "dentin" }] },
    ],
    slits: [F.slit, { id: "sew", name: n("the papillae behind 21 to 24", "21～24腭侧龈乳头"), path: [J.tooth(21).s - 3, ...mids, J.tooth(24).s + 3].map((s) => P.at(s, -4.6)), out: [0, 0, 1], depth: 1.4, max: 0.4, in: ["closed"], thread: "silk" }],
    margins: [
      F.margin,
      { id: "crown25", in: "T25", region: L((_u, v) => 0.6 - v), width: 0.6, lo: T.lo, hi: T.hi, along: [...ring(0.6, -0.1), ...ring(0.6, -1.5), ...ring(0.6, -2.6)], name: n("the crown of 25", "25牙冠") },
      { id: "root25", in: "T25", region: () => -9, width: 0.2, lo: T.lo, hi: T.hi, along: [...ring(-0.5, 0), ...ring(-1.1, 0)], name: n("the root of 25", "25牙根") },
    ],
    regions: {
      cover: { in: "bone", region: (x, y, z) => { const v = T.own(x, y, z)[1]; return Math.max(T.solid(x, y, z) - 2.4 - 0.3 * noise3(x / 1.4, y / 1.4, 2), -0.6 - v, 2.3 - rootsAt(x, y, z)); }, lo: [T.lo[0] - 2, T.lo[1] - 2, T.lo[2]], hi: [T.hi[0] + 2, T.hi[1] + 2, T.hi[2] + 4], name: n("the thin bone over the crown of 25", "25牙冠表面薄骨") },
      hole: { in: "bone", region: (x, y, z) => Math.max(Math.hypot(x - M[0], y - M[1]) - 4.1 - 0.4 * noise3(x / 2, y / 2, 5), z - M[2], T.tip[2] - 3 - z), lo: [M[0] - 5, M[1] - 5, T.tip[2] - 3], hi: [M[0] + 5, M[1] + 5, M[2]], name: n("the edge of the opening into the sinus", "牙槽窝内上颌窦开口边缘") },
      socket: { in: "bone", region: swab, lo: [T.lo[0] - 1, T.lo[1] - 1, T.lo[2]], hi: [T.hi[0] + 1, T.hi[1] + 1, T.hi[2] + 1], name: n("the socket of 25", "25牙槽窝") },
    },
    spots: { i1: P.at(J.tooth(21).s, -7.5), i2: P.at(J.tooth(23).s, -7.5), i3: P.at(J.tooth(24).s, -9), over: P.at(J.tooth(23).s - 1.6, -9.6), r22: P.at(J.tooth(22).s, -4.8, -3), r23: P.at(J.tooth(23).s, -5.4, -3), r24: P.at(J.tooth(24).s, -5.6, -3), in: T.out(0, 0, 0) },
    lo: [-22, -19, -34], hi,
  };
}
/** Through the socket with the endoscope: the opening in front, the left maxillary sinus beyond. */
function sinus(): FieldSpec {
  const C: V3 = [3.2, -1.2, -20], R0: V3 = [0, 3, -19], room = rough(ellipsoid(R0, [19, 17, 15.5]), 1.0, 9, 5), ost = ellipsoid([-17.5, 12, -20], [5, 2.2, 3.4]);
  const cyst = rough(ellipsoid(C, [7.6, 7.0, 7.4]), 0.25, 6, 7), foot: Sdf = (x, y, z) => Math.hypot(x - 8, y + 7, z + 27) - 6.2;
  const gap: Sdf = (x, y, z) => Math.hypot(x * 0.95, y * 1.05) - 7.2 - 0.9 * fbm3(x / 3.4, y / 3.4, 4, 2) + 0.12 * Math.abs(z + 1.5);
  const plate: Sdf = (x, y, z) => Math.max(Math.abs(z + 1.6 + 0.4 * fbm3(x / 4, y / 4, 1, 2)) - 2.0, -gap(x, y, z));
  const ring = Array.from({ length: 18 }, (_, i): V3 => { const a = (i / 18) * 2 * Math.PI; return [C[0] + 7.3 * Math.cos(a), C[1] + 6.7 * Math.sin(a), C[2] + 0.6]; });
  return {
    view: "scope", size: 34, camera: { at: [-1, -1.5, 25], target: [0.6, 0.6, -12], up: [0, 1, 0], fov: 46 }, down: [0, -0.4, -0.9], drape: { shape: "none", w: 1, h: 1, z: 0 },
    volumes: [
      { id: "wall", name: n("the lining of the sinus", "上颌窦黏膜"), solid: (x, y, z) => Math.max(-room(x, y, z), room(x, y, z) - 3.2, -ost(x, y, z), z + 2.6, -Math.max(Math.hypot(x, y) - 10.6, -9 - z)), lo: [-24, -19, -40], hi: [24, 25, -2], h: 0.62, moves: 0.1, still: true, layers: [{ kind: "antrum" }] },
      { id: "deep", solid: ellipsoid([-22, 13, -20], [3, 5, 6]), lo: [-26, 7, -27], hi: [-18, 19, -13], h: 0.8, moves: 0, still: true, layers: [{ kind: "sinusLining" }] },
      { id: "rim", name: n("the bony edge of the opening", "骨窗边缘"), solid: plate, lo: [-23, -20, -5], hi: [23, 22, 2.4], h: 0.4, moves: 0, layers: [{ kind: "jawThin" }] },
      { id: "cyst", name: n("the cyst", "囊肿"), solid: (x, y, z) => Math.max(Math.min(cyst(x, y, z), foot(x, y, z)), 0.1 - room(x, y, z) * -1 - 0.4), lo: [-8, -15, -33], hi: [16, 11, -7.4], h: 0.42, moves: 0.4, layers: [{ kind: "retention" }] },
    ],
    slits: [],
    margins: [{ id: "cyst", in: "cyst", region: () => -9, along: ring, width: 0.15, lo: [-8, -15, -33], hi: [16, 11, -7.4], name: n("the cyst", "囊肿") }],
    regions: { rim: { in: "rim", region: (x, y, z) => Math.max(Math.hypot(x, y) - 9.4, gap(x, y, z) - 3.4), lo: [-10, -10, -4.6], hi: [10, 10, 1.6], name: n("the edge of the window", "骨窗边缘") } },
    spots: { dome: [C[0], C[1], C[2] + 7.4], bed: [8, -6, -29], roof: [0, 16, -22], side: [-14, 2, -22], low: [2, -11, -18] },
    lo: [-24, -20, -42], hi: [24, 24, 8],
  };
}
const F0 = (): Flap => lift(palate({ teeth: TEETH, mid: MID }));
op({
  num: 18, field, also: { sinus },
  steps: {
    "local-infiltration": [{ do: "inject", tool: "dental-syringe", spots: ["i1", "i2", "i3"], ml: 1.7, swell: 0.55, of: n("articaine with adrenaline under the palate, 21 to 24 and over 25", "21～24腭侧及25表面黏骨膜阿替卡因（含肾上腺素）浸润") }],
    "palatal-flap": [
      { do: "cut", slit: "flap-cut", tool: "microblade", say: n("Cut in the sulcus round the palatal necks from 21 to 24", "沿21～24腭侧龈沟内切开") }, { do: "sep", margin: "flap", tool: "jaw-elevator", share: 0.8, say: n("Lift the thick palatal lining off the bone in one piece", "骨膜剥离器全厚翻起腭侧黏骨膜瓣") },
      { do: "flap", margin: "flap", turn: 2.5, first: (t) => hang(t, F0()), say: n("Fold the flap towards the midline", "将瓣向中线翻开") }, { do: "seal" },
    ],
    "bone-removal": [
      { do: "look", spots: ["r22", "r23", "r24"], s: 0.7, say: n("Place the roots of 22, 23 and 24 before you drill", "去骨前先确认22、23、24牙根位置") },
      { do: "eat", region: "cover", tool: "bur-round", share: 0.75, say: n("Take off only the thin bone over the crown of 25, and keep clear of the roots", "仅磨除覆盖25牙冠的薄骨，避开邻牙牙根") }, { do: "wash", at: "in", ml: 60, of: n("the bone dust off the crown", "牙冠周围骨屑") }, { do: "dry" },
    ],
    "extract-25": [
      { do: "saw", margin: "crown25", tool: "bur-fissure", share: 0.8, say: n("Cut 25 across at its neck", "于牙颈部横断25") }, { do: "take", margin: "crown25", tool: "extraction-forceps", say: n("Lift the crown out", "取出牙冠") },
      { do: "sep", margin: "root25", tool: "periotome", share: 0.55, say: n("Loosen the root. Never push it up: the sinus lies open above it", "松动牙根。切勿向根尖方向施力：其上方即为上颌窦") }, { do: "take", margin: "root25", tool: "extraction-forceps", say: n("Draw the root down and out", "向下牵出牙根") },
      { do: "press", label: n("Count the pieces of 25: crown and root, complete", "核对25残片：牙冠、牙根完整"), cue: "click" },
    ],
    "endoscope-entry": [
      { do: "eat", region: "hole", tool: "bur-round", share: 0.6, say: n("The socket opens into the sinus. Widen the opening a little", "牙槽窝与上颌窦相通，稍扩大骨缺损") },
      { do: "look", in: "sinus", spots: ["dome"], s: 0.9, say: n("Pass the endoscope through: a smooth, round cyst", "经骨窗置入鼻内镜：窦内可见表面光滑的囊肿") },
    ],
    "cyst-removal": [
      { do: "eat", region: "rim", tool: "bur-round", share: 0.65, say: n("Widen the window with the handpiece", "动力手机扩大骨窗") },
      { do: "sep", margin: "cyst", tool: "sinus-elevator", share: 0.75, say: n("Free the cyst from the wall all round", "沿囊肿周缘自窦壁分离") }, { do: "take", margin: "cyst", tool: "forceps", say: n("Grasp the cyst and draw it out whole", "钳夹囊肿，完整取出") },
      { do: "press", label: n("Send the cyst wall for histology", "囊壁送病理检查"), cue: "click" }, { do: "look", spots: ["bed", "side", "roof"], s: 0.7, say: n("Look round: smooth lining, and no wall left behind", "环视窦腔：黏膜光滑，无囊壁残留") },
    ],
    irrigate: [{ do: "wash", at: "low", ml: 200, of: n("the sinus, with saline", "上颌窦（生理盐水）") }, { do: "dry" }, { do: "look", spots: ["bed", "low"], s: 0.7, say: n("No bleeding point is left", "镜下未见活动性出血点") }],
    closure: [
      { do: "pack", in: "main", region: "socket", layer: 0, tool: "sheet-forceps", say: n("Lay a collagen sponge in the socket. Nothing goes in the sinus or the nose", "牙槽窝置入医用胶原海绵，窦腔及鼻腔均不填塞") },
      { do: "flap", margin: "flap", turn: 0.001, then: (t) => shut(t, F0()), say: n("Lay the flap back against the necks", "腭侧瓣复位，贴合牙颈部") },
      { do: "stitch", slit: "sew", n: 5, say: n("Stitch the flap between the teeth", "经牙间隙缝合腭侧瓣") }, { do: "press", label: n("Take out the throat pack and record it", "取出咽部填塞纱条并记录"), cue: "click" },
    ],
  },
  hazards: { "drill-blind": { hurts: ["T22", "T23", "T24"] }, "push-25": { notes: ["forced", "plunge"] } },
  synthetic: ["1.7 mL of articaine", "60 mL of saline while drilling and 200 mL for the sinus", "exactly how 25 lies (crown behind 22 and 23, root into the sinus)", "25 cut into two pieces", "size of the opening (about 10 mm, widened to about 19 mm in the endoscope's view)", "size, place and foot of the cyst", "number of stitches"],
});
void (null as unknown as Theatre); void fbm3;
