/** 132 · A cemento-ossifying fibroma under the milk canine 83: tooth out, window low in the outer plate, tumour shelled out, and 43 moved from behind the arch into the gap with growth-factor gel round its root. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import { ellipsoid, rough, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import type { V3 } from "../core/vec.ts";
import { behind, bench, closed, flap, flat, guards, hang, inHand, jaw, kept, luxate, mouthVols, papillae, seen, shut, teethVol, toothProp, upright } from "../fields/mouth.ts";
import { n, op } from "./book.ts";

/** The tumour, 18 × 15 × 13 mm, in its ring of dense bone. */
const C: V3 = [0.4, -15.2, 0.4], mass = rough(ellipsoid(C, [9, 7.5, 6.5]), 0.4, 3.2, 6);
const make = () => jaw({ arch: "lower", at: 43, teeth: [45, 44, 43, 42, 41, 31], as: { 43: "l3" }, stand: { 43: { v: -0.4 } }, fold: 23, lip: 0.8, hollow: mass, bulge: (x, y, z) => mass(x, y, z) - 1.35 });
/** 43 behind the arch and turned; and where it is to stand. */
const astray = () => jaw({ arch: "lower", at: 43, teeth: [43], stand: { 43: { w: -7.4, u: 0.6, turn: -32, v: 0.6, tip: 4 } }, lip: 0 });
const home = () => jaw({ arch: "lower", at: 43, teeth: [45, 44, 43, 42, 41, 31], stand: { 43: { v: -0.2, w: -0.2 } }, fold: 23, lip: 0.8, bulge: (x, y, z) => mass(x, y, z) - 0.8 });
const lift = (j: ReturnType<typeof make>) => { const a = j.tooth(44), b = j.tooth(42); return flap(j, { from: a.s - a.half + 0.3, to: b.s + b.half - 0.2, base: -20.5, sag: 0.3, sides: [null, 2.2], name: ["the triangular flap, 42 to 44", "42～44三角形黏骨膜瓣"] }); };
const WIN: V3 = [0.4, -13.6, 0];
const win: Sdf = (x, y) => { const a = Math.abs(x - WIN[0]) - 6.6, b = Math.abs(y - WIN[1]) - 4.6, h = Math.max(3.2 - Math.abs(a - b), 0) / 3.2; return Math.max(a, b) + h * h * 0.8; };

function field(): FieldSpec {
  const j = make(), F = lift(j), e = j.tooth(43), k = astray().tooth(43), H = home(), G = lift(H), t = H.tooth(43), L4 = j.tooth(44), L2 = j.tooth(42);
  const short: Sdf = (x, y, z) => Math.max(e.solid(x, y, z), e.neck - 5.6 + 0.8 * Math.sin(x * 2.3) - y); // its root half eaten away
  const vols = mouthVols(j, { w: 50, y: [-28, 13], z: [-13, 15], own: [43], boneMore: [{ kind: "fibrinGel", in: () => 9 }, { kind: "ring", in: (x, y, z) => mass(x, y, z) - 1.0 }] });
  const gum = vols.find((v): v is VolSpec => v.id === "gum")!, bone = vols.find((v): v is VolSpec => v.id === "bone")!, g0 = gum.solid, b0 = bone.solid;
  bone.solid = (x, y, z) => Math.max(b0(x, y, z), 0.2 - k.solid(x, y, z)); gum.solid = (x, y, z) => Math.max(g0(x, y, z), 0.05 - k.solid(x, y, z));
  const mental = j.at(j.tooth(45).s + 2.2, -14.5, 0), mz = j.face(j.whole, j.tooth(45).s + 2.2, -14.5);
  const bed: Sdf = (x, y, z) => Math.max(t.solid(x, y, z) - 0.35, y - j.crest(t.s) - 2);
  return {
    ...seen(50, [0.5, -6.2, 0], 10),
    volumes: [
      ...vols, closed({ ...gum, solid: H.gum }, [G]), behind(j),
      { ...teethVol("T83", [e], 0.24, { name: n("83, the milk canine", "83乳尖牙") }), solid: short },
      teethVol("T43a", [k], 0.26, { name: n("43, behind the arch", "舌侧错位的43") }), teethVol("T43b", [t], 0.26, { name: n("43 in its new place", "移植就位的43"), hidden: true }),
      { id: "mass", name: n("the tumour", "肿物"), solid: (x, y, z) => Math.max(mass(x, y, z) + 0.12, 0.05 - Math.min(short(x, y, z), k.solid(x, y, z)), j.whole(x, y, z) + 1.0), lo: [-9.6, -24, -7.4], hi: [10.4, -6.6, 8], h: 0.3, moves: 0.1, layers: [{ kind: "ossFibroma" }] },
    ],
    tubes: [{ id: "mental", name: n("the mental nerve", "颏神经"), kind: "nerve", pts: [[mental[0], mental[1], mz[2] - 1.5], [mz[0] + 0.2, mz[1] - 0.8, mz[2] + 0.5], [mz[0] + 0.6, mz[1] - 3.4, mz[2] + 0.5], [mz[0] + 1.4, mz[1] - 7, mz[2] + 0.6]], r: 0.75, critical: true, moves: 0.2 }],
    slits: [F.slit, papillae(H, "pap", [L4.s - L4.half + 0.2, L4.s + L4.half, L2.s - L2.half, L2.s + L2.half - 0.1], { thread: "vicryl" }), upright(H, G, 1, { thread: "vicryl" })],
    margins: [
      F.margin, luxate(e, "out83", "T83", j), luxate(k, "out43", "T43a", j),
      { id: "window", in: "bone", region: (x, y, z) => Math.max(win(x, y, z), 1.5 - z), width: 0.45, lo: [WIN[0] - 7.4, WIN[1] - 5.4, 2], hi: [WIN[0] + 7.4, WIN[1] + 5.4, 11], name: n("the side window in the outer plate", "侧壁骨窗") },
    ],
    regions: {
      mass: { in: "mass", region: (x, y, z) => mass(x, y, z) - 0.4, lo: [-9, -23.2, -6.6], hi: [10, -7.4, 7.6], name: n("the tumour, down to its bony wall", "肿物，直至骨壁") },
      wall: { in: "bone", region: (x, y, z) => Math.max(mass(x, y, z) - 0.62, 3.4 - Math.hypot(x - C[0], (y - C[1]) * 0.9) * 0, z - 1.5), lo: [-9.6, -23.4, -7], hi: [10.4, -7, 1.5], name: n("the wall of the cavity", "骨腔壁") },
      bed: { in: "bone", region: bed, lo: [t.lo[0], -18, t.lo[2]], hi: [t.hi[0], 0.6, t.hi[2]], name: n("the new socket, shaped to the replica of 43", "依43模型牙制备的受植牙槽窝") },
      gel: { in: "bone", region: kept((x, y, z) => { const q = mass(x, y, z) + 0.2; return q > 0.6 ? q : Math.max(q, 0.15 - t.solid(x, y, z), z - 6.0, j.whole(x, y, z) + 0.9); }), lo: [-9, -23.2, -6.6], hi: [10, -7.4, 7.2], name: n("the cavity, with CGF", "骨腔（填入CGF）") },
    },
    props: [
      ...guards(-22.6, { up: false, at: [1, -23, 9] }),
      { id: "replica", name: n("the printed replica of 43", "3D打印43模型牙"), model: "mouth:shape", at: t.out(0, 0, 0), dir: [0, 0, 1], up: [0, 1, 0], args: { of: toothProp("132-replica", "L3", 0.26, { side: -1 }) } },
      { id: "tooth", name: n("43, with CGF round its root", "包裹CGF的43"), model: "mouth:shape", at: t.out(0, 0, 0), dir: [0, 0, 1], up: [0, 1, 0], args: { of: toothProp("132-tooth", "L3", 0.24, { side: -1 }) } },
    ],
    spots: { f1: j.face(j.gum, e.s, -12), f2: j.face(j.gum, L4.s, -13), f3: j.face(j.gum, L2.s, -12), test: j.face(j.gum, e.s, -4), crest: j.face(j.whole, e.s, -5.4), top: t.out(0, 0, 0), end: t.out(0.2, -13.4, 0), floor: [C[0], C[1], -4], cusp: t.out(0, 9.4, 1.4), nerve: mz },
    lo: [-28, -30, -14], hi: [30, 15, 18],
  };
}
/** 43 held by its crown while the gel is wrapped round the root. */
function hand(): FieldSpec {
  const H = inHand("L3", 1, -1), at = (f: (u: number, v: number, w: number) => number): Sdf => (x, y, z) => { const q = H.own(x, y, z); return f(q[0], q[1], q[2]); };
  const f = H.spec({ layers: [{ kind: "crown", in: at((u, v, w) => H.S.cej(u, w) - v) }, { kind: "ligament", in: at((u, v, w) => -H.S.solid(u, v, w) - 0.25 + 0.2 * Math.sin(v * 2 + u * 3)) }, { kind: "root" }, { kind: "fibrinGel" }] });
  return { ...f, regions: { wrap: { in: "tooth", region: kept(at((u, v, w) => Math.max(H.S.solid(u, v, w) - 0.85 - 0.18 * Math.sin(v * 1.7 + u * 2), v + 1.0, -v - 16.4))), lo: H.out(-4.6, -1, -4.8).map((q, i) => Math.min(q, H.out(4.6, -16.6, 4.8)[i])) as V3, hi: H.out(-4.6, -1, -4.8).map((q, i) => Math.max(q, H.out(4.6, -16.6, 4.8)[i])) as V3, name: n("the root of 43, in a membrane of CGF", "43牙根（包裹CGF膜）") } }, spots: { root: H.out(0, -8, 3.4) } };
}
const F0 = (): ReturnType<typeof lift> => lift(make());
op({
  num: 132, field, also: { bench, hand },
  steps: {
    "local-anaesthesia": [
      { do: "inject", tool: "sta-wand", spots: ["f1", "f2", "f3"], ml: 3.4, swell: 0.45, of: n("articaine with adrenaline, at the slow even flow of the computer-controlled wand", "阿替卡因肾上腺素（计算机控制匀速缓慢注射）") },
      { do: "hold", at: "test", s: 1.4, of: n("the gum over 83: is it numb?", "83处牙龈：是否已麻木"), reads: { label: n("Numb", "麻醉起效"), from: 0, to: 100, unit: "%" } },
    ],
    "extract-83": [
      { do: "sep", margin: "out83", tool: "periotome", share: 0.75, say: n("Slip the periotome round the neck of 83 and part its ligament. Do not lever on the thin outer plate", "牙周膜刀沿83颈部切断牙周膜，勿在菲薄唇侧骨板上撬动") },
      { do: "take", margin: "out83", tool: "extraction-forceps", say: n("Draw 83 out by its crown", "钳夹牙冠，轻柔拔除83") },
    ],
    flap: [
      { do: "cut", slit: "flap-cut", tool: "microblade", say: n("Cut round the necks from 44 to 42, with one upright cut in front of 42", "自44至42沿龈沟切开，42近中作一纵行切口") }, { do: "sep", margin: "flap", tool: "jaw-elevator", share: 0.8, say: n("Free the flap, watching for the mental nerve below 45", "剥离黏骨膜瓣，注意45下方颏神经") },
      { do: "flap", margin: "flap", turn: 2.3, first: (t) => hang(t, F0()), say: n("Turn the triangle down: the outer plate is swollen", "向下翻开三角瓣，可见唇侧骨板膨隆") }, { do: "seal" },
    ],
    window: [
      { do: "hold", at: "crest", s: 1.4, of: n("the crest: how much of the outer plate is to stay", "牙槽嵴唇侧骨板保留高度"), reads: { label: n("Crest kept", "保留嵴高度"), from: 0, to: 5.5, unit: "mm", digits: 1 } },
      { do: "saw", margin: "window", tool: "piezo", share: 0.85, say: n("Outline the window below that with the fine piezo tip", "于其下方用超声骨刀精细工作尖切开侧壁骨窗") }, { do: "take", margin: "window" },
    ],
    enucleation: [
      { do: "look", spots: ["nerve"], s: 0.8, say: n("Place the mental nerve before going deep", "深入刮治前先确认颏神经位置") },
      { do: "eat", region: "mass", tool: "debrider", share: 0.85, say: n("Shell the tumour out along its edge, under sight, until nothing is left", "直视下沿肿物边缘完整刮除") },
      { do: "eat", region: "wall", tool: "piezo-ball", share: 0.45, say: n("Go over the wall of the cavity with the ball tip", "用球形工作尖打磨骨腔壁表层") }, { do: "wash", at: "floor", ml: 100 }, { do: "dry" }, { do: "seal" },
    ],
    "recipient-site": [
      { do: "drill", at: "top", to: "end", r: 2.1, vol: "bone", tool: "socket-drill", of: n("the new socket, along the line of the guide", "受植牙槽窝（沿导板方向）") },
      { do: "eat", region: "bed", tool: "bur-round", share: 0.75 },
      { do: "place", prop: "replica", say: n("Try the printed replica of 43 in the socket: it seats", "试戴43模型牙，确认完全就位"), then: (t) => t.field.show("replica", false) },
    ],
    "harvest-43": [
      { do: "sep", margin: "out43", tool: "periotome", share: 0.7, say: n("Part the ligament round 43, staying against the bone and off the root", "牙周膜刀紧贴骨壁分离43牙周膜，勿触牙根") },
      { do: "take", margin: "out43", tool: "extraction-forceps", say: n("Draw 43 out whole, held only by its crown", "仅夹持牙冠，完整拔出43") },
    ],
    cgf: [
      { do: "sep", in: "bench", margin: "red", tool: "scissors", share: 0.8, say: n("Cut the red cells off the end of the CGF gel", "剪除CGF凝胶末端的红细胞层") }, { do: "take", margin: "red" }, { do: "place", prop: "press", hits: 3, say: n("Press the gel into a membrane", "将凝胶压制成膜"), then: flat },
      { do: "pack", in: "hand", region: "wrap", layer: 3, tool: "sheet-forceps", say: n("Holding the crown only, wrap the membrane round the root", "仅持牙冠，将CGF膜包裹于牙根") },
      { do: "pack", in: "main", region: "gel", layer: 0, say: n("Fill the cavity with CGF", "骨腔内填入CGF") },
    ],
    transplant: [
      { do: "place", prop: "tooth", say: n("Seat 43 in its new socket at once, held by the crown", "持牙冠，立即将43植入受植窝"), then: (t) => { t.field.show("tooth", false); t.field.show("T43b"); } },
      { do: "look", spots: ["cusp", "test"], s: 0.8, say: n("Seen from the front it stands level in the arch and seats fully", "唇面观：43完全就位，与邻牙协调") },
    ],
    closure: [
      { do: "flap", margin: "flap", turn: 0.001, then: (t) => shut(t, F0()), say: n("Lay the flap back edge to edge", "黏骨膜瓣复位，创缘对位") },
      { do: "stitch", slit: "pap", n: 4, say: n("5-0 absorbable stitches, drawing a tight cuff of gum round 43", "5-0可吸收线缝合，使43颈部牙龈袖口紧密封闭") }, { do: "stitch", slit: "flap-b", n: 3 },
      { do: "hold", at: "cusp", s: 1.8, of: n("43: press it gently both ways", "43：轻推检查松动度"), reads: { label: n("Movement", "松动度"), from: 0.6, to: 0.2, unit: "mm", digits: 1 } },
      { do: "press", label: n("Close the teeth together: nothing touches 43", "咬合检查：43无咬合干扰"), cue: "click" },
    ],
  },
  hazards: { "blind-curettage": { hurts: ["mental"] } },
  synthetic: [
    "places of injection", "how the 18 × 15 × 13 mm of the tumour lie in the jaw", "size of the side window (about 13 × 9 mm)", "place of the mental nerve", "the first pass of the new socket with a drill before it is shaped", "how the CGF gel is parted, pressed and wrapped", "number of stitches", "movement of 0.2 mm taken as good stability",
    "100 mL of saline for washing the cavity",
  ],
});
void (null as unknown as Theatre);
