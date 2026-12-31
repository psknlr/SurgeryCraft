/** 102 · Right shoulder through the arthroscope: a chalk-white gouty deposit at the root of the biceps shaved out, the rent it came from probed, emptied and shrunk shut. */
import type { FieldSpec, PropSpec, SlitSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { blend, both, capsule, cut, ellipsoid, grow, move, rough, sphere, union, type Sdf } from "../core/sdf.ts";
import { add, mad, mul, norm, sub, type V3 } from "../core/vec.ts";
import { acromion, at, baked, bled, camera, clavicle, coracoid, fronds, glenoid, headCap, humerusHead, inScope, lay, limbTube, lined, onto, sewn, sheetAt, skinOf, sleeveAt, way, type Frame, type Limb } from "../fields/limb.ts";
import { n, op } from "./book.ts";

/* ---------- outside: from above and behind, the front of the shoulder up the picture ---------- */
const T: Frame = { o: [6, -2, -50], e: [[1, 0, 0], [0, 0, 1], [0, 1, 0]] };
const body: Sdf = blend(24, ellipsoid([13, -18, 0], [40, 68, 49]), limbTube([[16, -20, 0], [22, -150, 0]], 42), limbTube([[-190, -26, -4], [-110, -26, -2], [-44, -30, 0], [-20, -34, 0]], (u) => 100 - 46 * u), limbTube([[-170, 88, -16], [-100, 52, -14], [-34, 36, -12], [8, 36, -14]], (u) => 40 - 27 * u), limbTube([[-96, 38, 24], [-50, 44, 4], [-4, 44, -12]], 6.4), ellipsoid([22, 40, -20], [15, 9, 22]), ellipsoid([-28, 22, 34], [12, 10, 9]));
const skinT = baked(lay(T, body), [-124, -112, -150], [80, 112, 50], 2.2), PORT = (q: V3): V3 => onto(lay(T, body), at(T, q), way(T, norm(sub([-4, 6, 0], q))), 90);
const POST = PORT([20, 24, -90]), ANT = PORT([-2, 30, 90]), limb: Limb = { solid: skinT, lo: [-112, -104, -120], hi: [72, 104, 24], h: 2.25, fat: 6, deep: [{ kind: "capsule", t: 7, only: (x, y, z) => Math.hypot(x - ANT[0], y - ANT[1], z - ANT[2]) - 17 }],  /* the front portal goes through the rotator interval, not through a muscle belly */ c: [0, 0], long: 10, wide: 8, floor: () => -60 };
const S = skinOf(limb), portal = (id: string, p: V3, name: [string, string]): SlitSpec => { const e = norm([p[0] - T.o[0] + 4, p[1] - T.o[1], (p[2] - T.o[2]) * 0.9]); return { id, name: n(...name), path: [-3.6, 0, 3.6].map((k) => onto(skinT, add(mad(p, [1, 0, 0], k), mul(e, 7)), mul(e, -1), 24)), out: e, depth: 5.5, max: 4.6, in: ["skin"], spring: 0.4, thread: "nylon" }; };
const P1 = portal("post", POST, ["the posterior portal", "后方入路切口"]), P2 = portal("ant", ANT, ["the anterior working portal", "前方工作入路切口"]), top = (l: number, f: number): V3 => onto(skinT, at(T, [l, 90, f]), [0, 0, -1]);
function ports(): FieldSpec {
  const ink = (id: string, pts: [number, number][]): PropSpec => ({ id, model: "limb-ink", at: [0, 0, 0], size: 0.7, args: { along: pts.map(([l, f]) => mad(top(l, f), [0, 0, 1], 0.25)), out: [0, 0, 1] }, shown: true });
  const scope = (id: string, s: SlitSpec, p: V3, name: [string, string], cannula: boolean): PropSpec => { const o = norm(add(s.out as V3, [0, 0, 0.12])); return { id, name: n(...name), model: "limb-scope", at: mad(p, o, -20), dir: o, up: [1, 0, 0], size: cannula ? 7.4 : 6, args: { length: cannula ? 72 : 88, cannula } }; };
  return {
    ...camera(196, { target: [-12, -6, -30], tilt: 0.52 }), volumes: [S.shut], slits: [P1, P2],
    props: [sheetAt(-150, 330), sleeveAt("chest", [-84, -4, -52], [-1, 0, 0.10], 126, { length: 120, r1: 140 }), sleeveAt("arm", [26, 0, -108], [0.10, 0, -1], 47, { length: 60, r1: 46 }, [0, 1, 0]),
      ink("i1", [[-26, -47], [-4, -46], [16, -44], [32, -34], [38, -18], [34, 0], [22, 5]]), ink("i2", [[-62, 16], [-44, 4], [-24, -3], [2, -6]]), ink("i3", [[-34, 33], [-28, 39], [-22, 34], [-28, 29], [-34, 33]]),
      scope("scope", P1, POST, ["the arthroscope in its sheath", "关节镜与镜鞘"], false), scope("cann", P2, ANT, ["the working cannula", "工作套管"], true), scope("scope2", P1, POST, ["the arthroscope, turned up under the acromion", "关节镜（转向肩峰下间隙）"], false)],
    spots: { post: POST, ant: ANT, corner: top(30, -34), wound: top(12, -20) }, lo: [-114, -106, -152], hi: [76, 106, 48], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}

/* ---------- inside: from the back, head end up; the socket on the left, the head of the humerus on the right ---------- */
const J: Frame = { o: [0, 0, 0], e: [[1, 0, 0], [0, 1, 0], [0, 0, -1]] }, inn = (s: Sdf): Sdf => lay(J, s), pt = (q: V3): V3 => at(J, q), OFF: V3 = [7, -4, 1];
const head = move(humerusHead, OFF), cap = move(headCap, OFF), tuber: V3 = [-26, 19.4, -2];
const room: Sdf = blend(7, sphere(OFF, 28.4), ellipsoid([-25, 2, 1], [11, 25, 19]), ellipsoid([-20, 25, 0], [15, 9.5, 14]), capsule([-14, 8, -8], [-13, 10, -60], 15, 30)), RUP: V3 = norm([0.10, 1, 0.62]), RENT: V3 = onto((x, y, z) => -room(x, y, z), [-20.5, 27, -1], RUP);
const labrum = limbTube(Array.from({ length: 25 }, (_, i): V3 => { const a = (i / 24) * 2 * Math.PI; return [-25.4 + 0.9 * Math.abs(Math.sin(a)), 18.6 * Math.cos(a), -3 + 12.6 * Math.sin(a)]; }), 2, 26), biceps = limbTube([tuber, [-20, 24.6, 1], [-8, 28, 8], [6, 27, 17], [20, 20, 24]], (u) => 3.6 - 0.9 * u, 18);
const anchor = rough(blend(2.6, cut(labrum, grow(glenoid, -0.4)), biceps, ellipsoid(tuber, [3.4, 3, 6])), 0.3, 2.2, 5);
const heap = rough(blend(1, ...([[0, 0, 0, 1.8], [1.6, 0.6, 1.4, 1.3], [-1.4, 0.3, 1.5, 1.2], [0.6, 0.4, -1.7, 1.3], [-0.9, 1.2, -0.7, 1.2], [1.9, -0.2, -0.6, 1]] as number[][]).map(([x, y, z, r]) => sphere(add([-22.4, 24.6, -4.2], [x, y, z]), r))), 0.35, 0.8, 4);
const seeds = (k: number, f: (i: number) => V3, r: number, sd: number): Sdf => { const R = (i: number): number => { const s = Math.sin(i * 78.2 + sd) * 43758.5; return s - Math.floor(s); }; return rough(union(...Array.from({ length: k }, (_, i) => ellipsoid(f(i), [r * (0.5 + 0.9 * R(i)), r * (0.35 + 0.5 * R(i + 0.3)), r * (0.5 + 0.9 * R(i + 0.6))]))), 0.25, 0.7, sd); };
const H = (i: number): number => { const s = Math.sin(i * 127.1 + 4) * 43758.5453; return s - Math.floor(s); };
const fleckAt = (i: number): V3 => {
  if (i < 26) { const a = -0.5 + 1.9 * H(i), b = -0.9 + 1.5 * H(i + 0.4); return onto(head, add(OFF, mul([-Math.cos(a) * Math.cos(b), Math.sin(a), Math.sin(b)], 40)), mul([-Math.cos(a) * Math.cos(b), Math.sin(a), Math.sin(b)], -1)); }
  if (i < 40) return onto(glenoid, [-10, -12 + 26 * H(i), -11 + 16 * H(i + 0.5)], [-1, 0, 0]);
  const a = 0.5 + 2.2 * H(i), b = -0.6 + 1.7 * H(i + 0.5), d: V3 = [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)]; return onto((x, y, z) => -room(x, y, z), [-10, 12, 2], d, 60);
};
/** A lining with a round gap left for a finer piece. */
const holed = (v: VolSpec, c: V3, r: number): VolSpec => ({ ...v, solid: (x, y, z) => Math.max(v.solid(x, y, z), r - Math.hypot(x - c[0], y - c[1], z - c[2])) });
function inside(): FieldSpec {
  const bones = grow(union(head, glenoid), 0.15), near = (r: number): Sdf => sphere(RENT, r);
  const slot = rough(limbTube([mad(RENT, [1, 0.25, -0.1], -1.7), mad(RENT, [0, 0.2, 0], 0.2), mad(RENT, [1, 0.1, -0.1], 1.7)], (u) => 0.35 + 0.55 * Math.sin(Math.PI * u), 8), 0.2, 0.9, 3), up: V3 = RUP, throat = union(slot, capsule(mad(RENT, up, 0.6), mad(RENT, up, 3.4), 1, 2.6));
  const frill = cut(union(fronds([[-34, 12, 10], [-31, 24, 8], [-22, 32, 4], [-8, 34, 4], [8, 30, 6]], 1.7, 110, [0.35, -0.8, -0.2], 3), fronds([[-30, 20, -12], [-20, 31, -12], [-4, 33, -12], [12, 29, -10]], 1.6, 90, [0.2, -0.9, -0.1], 6), fronds([[-33, -8, 14], [-28, -18, 12], [-16, -26, 8]], 1.6, 60, [0.3, 0.8, -0.3], 9)), union(bones, grow(anchor, 0.2), near(10.5)));
  const gush = rough(blend(0.8, ...Array.from({ length: 34 }, (_, i): Sdf => { const u = i / 33, r = 0.7 + 1.5 * H(i + 0.2); return sphere([RENT[0] + (H(i) - 0.5) * 3.5 * (1 + 2.4 * u) + 1.6 * u, RENT[1] + 0.4 - 8 * u - H(i + 0.5), RENT[2] - 0.8 + (H(i + 0.7) - 0.5) * 3 - 4 * u], r * (1.1 - 0.5 * u)); })), 0.45, 0.9, 7);
  const sub0 = rough(blend(4, limbTube([[-44, 2, 20], [-22, 4, 25], [2, 2, 28], [20, -2, 26]], 6), limbTube([[-44, -10, 18], [-20, -10, 24], [6, -10, 28]], 7), limbTube([[-27, 13, 10], [-16, 2, 21], [-2, -12, 28]], 1.8)), 0.4, 4, 4), box1 = (c: V3, r: number): { lo: V3; hi: V3 } => { const q = pt(c); return { lo: [q[0] - r, q[1] - r, q[2] - r], hi: [q[0] + r, q[1] + r, q[2] + r] }; };
  const wall = lined(inn(room), [-46, -38, -36], [44, 46, 36], 1.0), ballR = sphere(pt(RENT), 9.2);
  const patch = (id: string, hid: boolean): VolSpec => ({ id, name: n("the lining of the superior recess", "上隐窝滑膜"), solid: hid ? both(rough(wall.solid, 0.3, 1.4, 8), ballR) : cut(both(wall.solid, ballR), inn(throat)), ...box1(RENT, 10), h: 0.36, moves: 0.4, still: hid, hidden: hid, layers: [...(hid ? [{ kind: "limb-shrunk", in: inn(rough(near(4.2), 0.9, 2, 3)) }] : []), { kind: "limb-lining" }] });
  const chalk = (id: string, s: Sdf, nm: [string, string], lo: V3, hi: V3, h: number, hidden = false): VolSpec => ({ id, name: n(...nm), solid: inn(s), lo, hi, h, moves: 0.2, loose: true, hidden, layers: [{ kind: "limb-chalk" }] });
  const flecks = both(seeds(74, fleckAt, 1.15, 2), (x, y, z) => 7 - Math.hypot(x - RENT[0], y - RENT[1], z - RENT[2])), hp = pt([-22.4, 24.6, -4.2]);
  return {
    ...inScope(34, [-15, 9, 35], [-17.5, 18, 2], { fov: 66 }),
    volumes: [
      holed(wall, pt(RENT), 8.2), patch("roof", false), patch("roof2", true),
      { id: "head", name: n("the head of the humerus", "肱骨头"), solid: inn(head), lo: [-20, -40, -30], hi: [40, 26, 28], h: 0.85, moves: 0, still: true, layers: [{ kind: "limb-gristle", in: inn(cap) }, { kind: "limb-lining" }] },
      { id: "sock", name: n("the socket", "肩胛盂"), solid: inn(glenoid), lo: [-46, -24, -14], hi: [-20, 24, 20], h: 0.6, moves: 0, still: true, layers: [{ kind: "limb-gristle", in: inn((x, y, z) => Math.hypot(x - 2.4, y, z) - 30.4) }, { kind: "limb-lining" }] },
      { id: "anchor", name: n("the labrum and the root of the biceps tendon", "上盂唇与肱二头肌长头腱止点"), solid: inn(anchor), lo: [-34, -24, -28], hi: [22, 33, 17], h: 0.7, moves: 0.2, still: true, layers: [{ kind: "limb-lining", in: inn(rough((x, y, z) => Math.hypot(x + 24, y - 23, z + 1) - 5.4, 2, 3, 6)) }, { kind: "limb-pale" }] },
      { id: "subs", name: n("the subscapularis tendon", "肩胛下肌腱"), solid: inn(cut(sub0, bones)), lo: [-44, -20, -36], hi: [24, 16, -6], h: 0.8, moves: 0.1, still: true, fibre: [1, 0, 0], layers: [{ kind: "limb-pale" }] },
      { id: "frill", name: n("the red, swollen lining", "充血滑膜"), solid: inn(frill), lo: [-40, -32, -18], hi: [12, 38, 18], h: 0.7, moves: 0.7, still: true, layers: [{ kind: "limb-fronds" }] },
      chalk("heap", heap, ["the heap of white chalk", "石灰粉样沉积物"], add(hp, [-5.5, -5, -5.5]), add(hp, [5.5, 5, 5.5]), 0.28), chalk("flecks", flecks, ["the white flecks on lining and gristle", "滑膜与软骨表面白色沉积"], [-40, -24, -24], [22, 38, 18], 0.72),
      chalk("gush", cut(gush, grow(union(anchor, bones), 0.1)), ["the white matter from the rent", "裂口溢出的石灰粉样物"], add(pt(RENT), [-12, -16, -11]), add(pt(RENT), [13, 3, 12]), 0.42, true)],
    regions: {
      heap: { in: "heap", region: () => -1, lo: add(hp, [-5.5, -5, -5.5]), hi: add(hp, [5.5, 5, 5.5]), name: n("the superior recess and the root of the biceps", "上隐窝与肱二头肌长头腱止点") }, flecks: { in: "flecks", region: () => -1, lo: [-40, -24, -24], hi: [22, 38, 18], name: n("lining and gristle, free of white flecks", "清除滑膜与软骨表面白色沉积") },
      gush: { in: "gush", region: () => -1, lo: add(pt(RENT), [-12, -16, -11]), hi: add(pt(RENT), [13, 3, 12]), name: n("all the white matter that came out of the rent", "清除裂口溢出的全部石灰粉样物") },
    },
    spots: { rent: pt(RENT), heapAt: hp, root: pt(add(tuber, [2.2, 3.4, -4])), lab: pt([-24, 17, -8]), socket: pt([-25.6, 4, -4]), headAt: pt(onto(head, [-20, 20, -14], norm(sub(OFF, [-20, 20, -14])))), sub: pt([-14, 4, 21]), cuff: pt([4, 28, 0]), bleed: pt([-30, 22, -8]), pool: pt([-14, 8, 0]) },
    lo: [-48, -42, -38], hi: [46, 48, 40],
  };
}
/* ---------- under the acromion ---------- */
function bursa(): FieldSpec {
  const cuff = rough(blend(9, move(sphere([0, 0, 0], 30), [4, -9, 0]), ellipsoid([-34, 10, -4], [24, 13, 16])), 0.4, 6, 4), roof = rough(blend(6, acromion, ellipsoid([4, 41, -12], [13, 5.5, 14])), 0.5, 5, 6), cal = rough(limbTube([[-30, 28, 34], [-10, 32, 24], [14, 34.5, 4]], (u) => 2.6 + 1.6 * u), 0.3, 2.4, 3);
  const gap: Sdf = blend(5, ellipsoid([6, 28, -4], [30, 10, 32]), ellipsoid([26, 20, 4], [17, 15, 22]), capsule([8, 26.6, -26], [8, 26.4, -60], 8.4, 17)), up = lay(J, gap), film = fronds([[36, 30, 8], [42, 20, 4], [40, 10, 6]], 1.8, 50, [-0.9, 0.1, -0.3], 4);
  return {
    ...inScope(36, [7, 26, 39], [9.5, 27.6, 0], { fov: 72 }),
    volumes: [
      { id: "strands", name: n("bursal strands", "滑囊皱襞"), solid: inn(film), lo: [28, 2, -18], hi: [48, 36, 6], h: 0.6, moves: 0.6, still: true, layers: [{ kind: "limb-bursa" }] },
      lined(up, [-38, -8, -42], [50, 52, 40], 1.0, { id: "bursa", name: ["the lining of the bursa", "滑囊壁"], kind: "limb-bursa" }),
      { id: "cuff", name: n("the top of the rotator cuff", "肩袖滑囊面"), solid: inn(cuff), lo: [-38, -8, -36], hi: [38, 26, 36], h: 0.85, moves: 0.1, still: true, fibre: [1, 0.2, 0], layers: [{ kind: "limb-pale" }] },
      { id: "roof", name: n("the underside of the acromion", "肩峰下表面"), solid: inn(roof), lo: [-12, 25, -22], hi: [46, 50, 40], h: 0.8, moves: 0, still: true, layers: [{ kind: "limb-pale" }] },
      { id: "cal", name: n("the ligament from coracoid to acromion", "喙肩韧带"), solid: inn(cal), lo: [-34, 24, -40], hi: [22, 42, 4], h: 0.6, moves: 0.1, still: true, fibre: [0.8, 0.1, 0.5], layers: [{ kind: "limb-pale" }] }],
    spots: { roofA: pt([18, 34, -16]), calA: pt([-6, 31, 20]), cuffA: pt([6, 21.4, -4]), side: pt([36, 20, 2]), mid: pt([6, 28, -6]) }, lo: [-40, -10, -44], hi: [52, 54, 48],
  };
}
op({
  num: 102, field: ports, also: { inside, bursa },
  steps: {
    "diagnostic-survey": [
      { do: "hold", at: "corner", tool: "probe", s: 1, of: n("the back corner of the acromion: the way in lies about 2 cm below it and a little inwards", "肩峰后外侧角：后方入路位于其下约2 cm、稍内侧") },
      { do: "cut", slit: "post", say: n("Posterior portal: a stab through the skin only", "后方入路：仅切开皮肤") }, { do: "hold", at: "post", tool: "limb-spreader", s: 0.9, of: n("the posterior portal: spread the muscle down to the capsule", "后方入路：钝性分开肌肉至关节囊") }, { do: "place", prop: "scope", tool: "holder", tol: 4 },
      { do: "hold", at: "post", tool: "syringe", s: 1.6, of: n("the joint: draw off its fluid before any water runs in, for crystals, Gram stain and culture", "关节腔：注水前先抽取关节液，送结晶镜检、革兰染色与培养") },
      { do: "dial", label: n("water pressure", "灌注压力"), unit: "mmHg", min: 20, max: 120, step: 5, start: 90, ok: [40, 60] },
      { do: "cut", slit: "ant", say: n("Working portal in front, skin only", "前方工作入路：仅切开皮肤") }, { do: "place", prop: "cann", tool: "holder", tol: 4 },
      { do: "look", in: "inside", spots: ["headAt", "socket", "sub", "root", "heapAt"], s: 0.6, say: n("Go round the joint: red, swollen lining everywhere, white chalk lying on it and on the gristle", "全面探查：滑膜广泛充血，滑膜与软骨表面散在石灰粉样沉积") },
    ],
    "superior-recess": [{ do: "clear", region: "heap", tool: "limb-fineshaver", share: 0.8, say: n("Shave away the white heap, 5 mm by 5 mm, at the root of the biceps", "刨除肱二头肌长头腱止点处约0.5 cm×0.5 cm白色沉积物") }],
    "probe-rent": [
      { do: "look", spots: ["rent"], s: 0.8, say: n("A rent of about 3 mm shows above the root of the biceps", "清理后可见止点上方约0.3 cm裂口") },
      { do: "hold", at: "rent", tool: "limb-hookprobe", s: 1.8, of: n("the rent: run the hook along it", "裂口：探钩沿裂口探查"), reads: { label: n("Length", "长度"), from: 0, to: 3, unit: "mm" }, then: (t) => { t.field.show("gush"); t.cue("suck"); } },
    ],
    "clear-deposit": [
      { do: "clear", region: "gush", tool: "limb-fineshaver", share: 0.8 }, { do: "wash", at: "pool", ml: 2000 }, { do: "clear", region: "flecks", tool: "shaver", share: 0.62 }, { do: "wash", at: "rent", ml: 2000 },
      { do: "press", label: n("Hand off the specimen: white matter dry or in pure alcohol for crystals, the rest for histology and culture", "交接标本：石灰粉样物干燥或置于无水乙醇送查结晶，其余送病理与培养"), cue: "click" },
    ],
    "rf-tighten": [
      { do: "hold", at: "rent", tool: "limb-rfpoint", s: 2.4, cue: "zap", of: n("the edges of the rent: short touches, the wand always moving in flowing water", "裂口边缘：短促点触，持续灌注下移动射频刀头"), reads: { label: n("Rent", "裂口"), from: 3, to: 0, unit: "mm", digits: 1 }, then: (t) => { t.field.show("roof", false); t.field.show("roof2"); bled(t, 1, "bleed"); } },
      { do: "seal", tool: "rf-wand" },
    ],
    "check-labrum": [
      { do: "hold", at: "root", tool: "limb-hookprobe", s: 2, of: n("the labrum at the root of the biceps: lift it", "肱二头肌长头腱止点处盂唇：钩拉检查"), reads: { label: n("Lifts by", "松动度"), from: 0, to: 1, unit: "mm", digits: 1 } },
      { do: "look", spots: ["lab", "socket", "sub", "cuff"], s: 0.6, say: n("Firm: nothing to anchor. The rest of the joint is sound", "盂唇稳定，无需锚钉修复；其余结构未见异常") },
    ],
    subacromial: [
      { do: "place", in: "main", prop: "scope2", tool: "holder", tol: 4, first: (t) => t.field.show("scope", false), say: n("Draw the scope back and turn it up under the acromion, through the same portal", "退镜，经同一入路转向肩峰下间隙") },
      { do: "look", in: "bursa", spots: ["roofA", "calA", "cuffA", "side"], s: 0.6, say: n("Under the acromion: roof, ligament, cuff and the outer bursa. No white crystals here", "肩峰下间隙：肩峰下表面、喙肩韧带、肩袖滑囊面及三角肌下滑囊，未见白色结晶沉积") },
      { do: "hold", at: "cuffA", tool: "limb-hookprobe", s: 1.4, of: n("the top of the cuff: firm", "肩袖滑囊面：探查完整") },
    ],
    closure: [
      { do: "wash", in: "inside", at: "pool", ml: 3000 }, { do: "dry", say: n("Suck the joint empty before the scope comes out", "退镜前吸净关节腔液体") },
      { do: "stitch", in: "main", slit: "post", n: 1, first: (t) => { for (const k of ["scope", "scope2", "cann"]) t.field.show(k, false); }, then: sewn(limb, "post") }, { do: "stitch", slit: "ant", n: 1, then: sewn(limb, "ant") },
      { do: "hold", at: "wound", tool: "swab", s: 1.4, of: n("the dressings, then feel the shoulder and neck for swelling", "敷料包扎，并触诊肩颈部有无肿胀") },
    ],
  },
  hazards: { "anchor-repair-on-mri": {}, "pump-pressure-up": { notes: ["setting"] } },
  synthetic: ["drawing off the joint fluid before the water, and how the specimen is divided", "both portals and where they lie: the report does not record them", "water pressure and wash volumes", "size and place of the scattered white flecks", "how much white matter comes out of the rent, and its shape", "how far the labrum gives on the probe", "a stitch in each portal", "the joint is drawn slightly opened by water and by the weight of the arm", "the subacromial space seen through the same back portal"],
});
void cut; void both; void coracoid; void clavicle; type _G = Goal; void (0 as unknown as _G);
