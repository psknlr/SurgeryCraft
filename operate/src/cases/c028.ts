/** 028 · Vertebroplasty of L3 through both pedicles, under local anaesthetic, on the C-arm: a turned spine with a double spinous process. */
import type { FieldSpec, PropSpec, SlitSpec, VolSpec } from "../core/field.ts";
import { blend, box, ellipsoid, rough, type Sdf } from "../core/sdf.ts";
import { add, mad, type V3 } from "../core/vec.ts";
import { addTool } from "../core/tools.ts";
import { back, column, screen, upright } from "../fields/spine.ts";
import { n, op } from "./book.ts";

addTool("cement-pusher", "inflator", "Cement pusher", "骨水泥推杆");
addTool("pin-driver", "wire-driver", "Guide pin", "导针");
addTool("hand-reamer", "awl", "Hand reamer", "手动铰刀");

// L3 with two spinous processes, L3 to L5 already one bone, the L4 pedicles small; the spine is turned a little to one side
const C = column(["L2", "L3", "L4", "L5"], "L3", { scale: 0.93, own: { L3: { split: 13, st: 2.7, sp: [0, -9, 27] }, L4: { pw: 7.5, ph: 9 } } });
const v = C.v.L3, by = -v.h * 0.17, back0 = -v.cd / 2 + 0.6, TURN = 0.13, TOP = 47;
/** One side's track: skin, bone, middle of the pedicle, back wall of the body, front third. */
const track = (k: -1 | 1): { dir: V3; skin: V3; entry: V3; mid: V3; wall: V3; third: V3; front: V3 } => {
  const lean = 0.27, drop = 0.19, l = Math.hypot(lean, drop, 1), dir: V3 = [(k * lean) / l, drop / l, 1 / l], px = v.cw / 2 + v.pw / 2 + 0.4, at = (z: number): V3 => [k * (px + lean * (z + v.cd * 0.12)), 0.4 + drop * (z + v.cd * 0.12), z];
  return { dir, skin: at(TOP - 2), entry: at(v.cd * 0.42 + 3.4), mid: at(-1.5), wall: at(back0), third: at(back0 - v.d * 0.24), front: at(back0 - v.d * 0.7) };
};
const RT = track(1), LF = track(-1), len = (a: V3, b: V3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const both2 = <T,>(f: (k: "R" | "L", t: typeof RT) => T): T[] => [f("R", RT), f("L", LF)];
const side = (k: "R" | "L"): [string, string] => (k === "R" ? ["right", "右侧"] : ["left", "左侧"]);

function skin(): FieldSpec {
  const w = back({ top: TOP, fat: 15, len: 40, w: 114, h: 78, floor: 8, slot: 0, roof: 8.5, h0: 1.25, dome: 13 });
  const slits: SlitSpec[] = both2((k, t): SlitSpec => ({ id: `nick${k}`, name: n(`the ${side(k)[0]} skin nick, 5 mm`, `${side(k)[1]}皮肤小切口（5 mm）`), path: [-1, 0, 1].map((q): V3 => [t.skin[0], t.skin[1] + q * 2.7, w.skin(t.skin[0], t.skin[1] + q * 2.7)]), out: [0, 0, 1], depth: 9, max: 1.7, in: ["wall"], spring: 0.5 }));
  return {
    ...upright(96, TOP - 6, 0.08), volumes: [{ ...w.volume, name: n("the skin and fat over L3", "L3后方皮肤与皮下组织") }], slits,
    props: both2((k, t): PropSpec => ({ id: `pad${k}`, name: n(`the dressing on the ${side(k)[0]} side`, `${side(k)[1]}敷料`), model: "sponge", at: [t.skin[0], t.skin[1], TOP - 0.6], up: [0, 1, 0], size: 26, args: { h: 22, t: 2, mat: "white", seed: t.skin[0] } })),
    spots: { inR: [RT.skin[0], RT.skin[1], TOP - 1], inL: [LF.skin[0], LF.skin[1], TOP - 1], facetR: [RT.skin[0] - 8, RT.skin[1] - 6, TOP - 1], facetL: [LF.skin[0] + 8, LF.skin[1] - 6, TOP - 1] },
    lo: [-70, -55, 4], hi: [70, 55, 56], drape: { shape: "slot", w: 111, h: 75, z: TOP - 6 }, breathes: [0, 0, 0.4],
  };
}
/** Both screens show the same spine and the same instruments, each at its own stage. */
function arm(view: "ap" | "lat"): FieldSpec {
  const fused = [1, 2].map((i): Sdf => { const a = C.v[C.ids[i]], c = C.at[C.ids[i]], y = c[1] - a.h * 0.67 - a.disc / 2, z0 = -a.cd / 2 - a.d / 2 + 1; return rough((x, yy, z) => Math.max((Math.hypot(x / (a.w / 2 - 0.6), (z - z0) / (a.d / 2 - 0.6)) - 1) * a.d * 0.5, Math.abs(yy - y) - a.disc / 2 - 5.5), 0.7, 5, i); }), crush: Sdf = (x, y, z) => y - (by + v.h / 2 - 2.6 - 3.4 * Math.exp(-(((x - 2) / 13) ** 2) - ((z + v.cd / 2 + v.d * 0.62) / 11) ** 2));
  // the squashed upper endplate, taken off the bone as a sliver
  const old = C.bones.L3, body = box([0, by + v.h / 2, back0 - v.d / 2], [v.w / 2 + 3, 7, v.d / 2 + 2]);
  const bones = { ...C.bones, L3: ((x, y, z) => { const d = old(x, y, z); return body(x, y, z) < 0.5 ? Math.max(d, crush(x, y, z)) : d; }) as Sdf, L4: blend(3, C.bones.L4, ...fused) };
  const cavity = (k: "R" | "L", t: typeof RT): VolSpec => ({ id: `cave${k}`, solid: rough(ellipsoid(mad(t.third, t.dir, -5.5), [4.4, 4.2, 8]), 0.6, 3, 4), lo: add(t.third, [-9, -8, -17]), hi: add(t.third, [9, 8, 6]), h: 0.9, moves: 0, xray: true, hidden: true, layers: [{ kind: "marrow" }], mu: -0.030 });
  const s = screen({ ...C, bones }, view, { size: 128, at: view === "ap" ? [0, -4, 0] : [0, -4, -14], h: 1.35, more: both2(cavity) });
  const needle = (id: string, k: "R" | "L", t: typeof RT, from: V3, to: V3, model: string, size: number, name: [string, string], args: PropSpec["args"] = {}): PropSpec => ({ id: `${id}${k}`, name: n(`the ${side(k)[0]} ${name[0]}`, `${side(k)[1]}${name[1]}`), model, at: to, dir: t.dir, up: [0, 1, 0], size, args: { sink: len(from, to), ...args } });
  const cam = view === "ap" ? { ...s.camera, at: [620 * Math.sin(TURN), -4, 620 * Math.cos(TURN)] as V3 } : s.camera;
  const cloud = (id: string, at: V3, size: number, seed: number, shape: V3, name: [string, string]): PropSpec => ({ id, name: n(...name), model: "cement-cloud", at, up: [0, 1, 0], size, args: { seed, shape } });
  return {
    ...s, camera: cam,
    props: [
      ...both2((k, t) => needle("bone", k, t, t.entry, t.mid, "bone-needle", 1.5, ["puncture needle", "穿刺针"])),
      ...both2((k, t) => needle("wall", k, t, t.mid, t.wall, "bone-needle", 1.5, ["puncture needle", "穿刺针"])),
      ...both2((k, t) => needle("pin", k, t, t.wall, t.front, "bone-needle", 0.7, ["guide pin", "导针"], { length: 150 })),
      ...both2((k, t) => needle("tube", k, t, t.entry, t.third, "bone-needle", 2.1, ["working cannula", "工作套管"], { open: true, length: 92 })),
      ...both2((k, t) => needle("ream", k, t, t.third, mad(t.third, t.dir, -11), "bone-needle", 1.7, ["reamer", "铰刀"], { length: 128 })),
      cloud("cemR1", mad(RT.third, RT.dir, -5), 7.6, 1, [1, 0.85, 1.15], ["cement in the right half", "右侧骨水泥"]), cloud("cemL1", mad(LF.third, LF.dir, -5), 7.4, 4, [1, 0.8, 1.2], ["cement in the left half", "左侧骨水泥"]),
      cloud("cemR2", mad(RT.third, RT.dir, -9), 10.4, 7, [1.0, 0.92, 1.1], ["the rest on the right", "右侧其余骨水泥"]), cloud("cemL2", mad(LF.third, LF.dir, -9), 10.2, 9, [1.0, 0.9, 1.1], ["the rest on the left", "左侧其余骨水泥"]),
      { id: "leak", name: n("cement running into L4", "渗入L4的骨水泥"), model: "cement-cloud", at: [7, by - v.h / 2 - v.disc * 0.55, back0 - v.d * 0.55], up: [0, 1, 0], size: 4.6, args: { seed: 3, shape: [0.8, 1.9, 0.8] } },
    ],
    spots: { medR: [v.cw / 2 - 1, 0, 0], medL: [-v.cw / 2 + 1, 0, 0], tipR: RT.wall, tipL: LF.wall, canal: [0, by + 3, back0 + 5], L4: [6, by - v.h / 2 - v.disc * 0.7, back0 - v.d * 0.55], gripR: mad(RT.entry, RT.dir, 22), gripL: mad(LF.entry, LF.dir, 22), mass: [0, by, back0 - v.d * 0.5] },
  };
}
const shows = (t: { field: { show: (id: string, on?: boolean) => void } }, ids: string[], on = true): void => ids.forEach((i) => t.field.show(i, on));
/** Something put in on one screen is there on the other. */
const seen = (t: { field: { show: (id: string, on?: boolean) => void; props: Map<string, { phase: number; goalPhase: number }> } }, ids: string[], phase = 1): void => { shows(t, ids); for (const i of ids) { const p = t.field.props.get(i)!; p.phase = p.goalPhase = phase; } };
op({
  num: 28, field: skin, also: { ap: () => arm("ap"), lat: () => arm("lat") },
  steps: {
    infiltration: [{ do: "inject", spots: ["inR", "facetR", "inL", "facetL"], ml: 16, of: n("the skin at each entry point and the tissue round the L3 joints (0.75% lidocaine). She is awake: tell her what you do", "两侧进针点皮肤及L3关节突周围（0.75%利多卡因）。患者清醒，请先告知") }],
    incisions: [{ do: "cut", slit: "nickR" }, { do: "cut", slit: "nickL" }],
    "pedicle-needles": [
      { do: "drill", in: "ap", at: RT.entry, to: RT.mid, r: 1.5, prop: "boneR", tool: "cannula", say: n("View from behind. Start in the upper outer part of the right pedicle ring, line up the dot, and stop at the middle of the pedicle", "正位：从右侧椎弓根环外上象限进针，圆点居中，到椎弓根中部停止") },
      { do: "drill", at: LF.entry, to: LF.mid, r: 1.5, prop: "boneL", tool: "cannula", say: n("The same on the left. The spine is turned, so correct the direction as you go", "左侧同法。脊柱旋转，边进边校正方向") },
      { do: "drill", in: "lat", at: RT.mid, to: RT.wall, r: 1.5, prop: "wallR", tool: "cannula", ok: 1.12, say: n("View from the side: go on to the back wall of the body and stop", "侧位：继续进针至椎体后缘即停"), then: (t) => shows(t, ["boneR"], false), first: (t) => { seen(t, ["boneR", "boneL"]); } },
      { do: "drill", at: LF.mid, to: LF.wall, r: 1.5, prop: "wallL", tool: "cannula", ok: 1.12, then: (t) => shows(t, ["boneL"], false) },
      { do: "look", in: "ap", spots: ["medR", "medL"], say: n("Back to the view from behind: both tips still lie outside the inner wall of the pedicle. The canal is safe", "回到正位：两侧针尖仍在椎弓根内侧壁外侧，未进入椎管"), first: (t) => { shows(t, ["boneR", "boneL"], false); seen(t, ["wallR", "wallL"]); } },
    ],
    "guide-pin": [
      { do: "drill", in: "lat", at: RT.wall, to: RT.front, r: 0.8, prop: "pinR", tool: "pin-driver" }, { do: "drill", at: LF.wall, to: LF.front, r: 0.8, prop: "pinL", tool: "pin-driver", then: (t) => shows(t, ["wallR", "wallL"], false) },
    ],
    cannula: [
      { do: "drill", at: RT.entry, to: RT.third, r: 2.1, prop: "tubeR", tool: "cannula", say: n("Slide the right working cannula over its pin, into the back third of the body", "将右侧工作套管沿导针送入椎体后1/3") },
      { do: "drill", at: LF.entry, to: LF.third, r: 2.1, prop: "tubeL", tool: "cannula", say: n("Then the left one", "再放左侧"), then: (t) => shows(t, ["pinR", "pinL"], false) },
    ],
    ream: [
      { do: "drill", at: RT.third, to: mad(RT.third, RT.dir, -11), r: 2, prop: "reamR", tool: "hand-reamer", then: (t) => { shows(t, ["reamR"], false); t.field.show("caveR"); }, of: n("a cavity on the right", "右侧空腔") },
      { do: "drill", at: LF.third, to: mad(LF.third, LF.dir, -11), r: 2, prop: "reamL", tool: "hand-reamer", then: (t) => { shows(t, ["reamL"], false); t.field.show("caveL"); }, of: n("a cavity on the left", "左侧空腔") },
    ],
    cement: [
      { do: "inflate", prop: "cemR1", tool: "cement-pusher", label: n("Cement, right side", "右侧骨水泥"), unit: "mL", ok: [1, 1.3], max: 3, s: 5, first: (t) => t.field.show("cemR1"), say: n("Press in the first 1 mL on the right, slowly, with a check picture every 0.5 mL. Let go in the green", "右侧缓慢推注第1 mL，每0.5 mL透视一次，到绿色区松手"), then: (t) => t.body.cement() },
      { do: "inflate", prop: "cemL1", tool: "cement-pusher", label: n("Cement, left side", "左侧骨水泥"), unit: "mL", ok: [1, 1.3], max: 3, s: 5, first: (t) => t.field.show("cemL1"), say: n("The same on the left. Watch the back wall and L4", "左侧同法，注意观察椎体后缘和L4"), then: (t) => seen(t, ["leak"]) },
      { do: "look", spots: ["canal", "L4"], say: n("Check picture. The canal is clear, but cement is running into L4", "复查图像：椎管内无渗漏，但骨水泥正渗入L4") },
      { do: "hold", at: "gripR", tool: "grasper", s: 2, of: n("the plunger: stop injecting and draw it back 0.5 to 1 cm", "推杆：停止推注，回撤0.5～1 cm"), reads: { label: n("Drawn back", "回撤距离"), from: 0, to: 0.8, unit: "cm", digits: 1 } },
      { do: "look", spots: ["L4", "canal"], say: n("Wait for the cement to thicken, then a new picture. The leak is no bigger and the canal is still clear: now you may go on", "等骨水泥变稠后再次透视：渗漏没有扩大，椎管内仍无骨水泥，方可继续") },
      { do: "inflate", prop: "cemR2", tool: "cement-pusher", label: n("Cement, right side", "右侧骨水泥"), unit: "mL", ok: [1.4, 1.7], max: 4, s: 6, first: (t) => t.field.show("cemR2"), say: n("Go on slowly on the right, another 1.5 mL, drawing back as it fills", "右侧继续缓慢推注1.5 mL，边注边退") },
      { do: "inflate", prop: "cemL2", tool: "cement-pusher", label: n("Cement, left side", "左侧骨水泥"), unit: "mL", ok: [1.4, 1.7], max: 4, s: 6, first: (t) => t.field.show("cemL2"), say: n("And 1.5 mL on the left: 2.5 mL a side, 5 mL in all", "左侧再注1.5 mL：每侧2.5 mL，共5 mL") },
    ],
    "remove-cannulas": [
      { do: "look", in: "ap", spots: ["medR", "medL", "mass"], first: (t) => { shows(t, ["wallR", "wallL"], false); seen(t, ["tubeR", "tubeL", "cemR1", "cemL1", "cemR2", "cemL2", "leak"]); }, say: n("Look from behind: the cement fills both halves of L3 and none lies in the canal", "正位复查：骨水泥充填L3左右两半，椎管内无骨水泥") },
      { do: "hold", in: "lat", at: "gripR", tool: "grasper", s: 1.6, of: n("the right cannula: turn it and draw it out", "右侧套管：旋转并退出"), then: (t) => shows(t, ["tubeR"], false) }, { do: "hold", at: "gripL", tool: "grasper", s: 1.6, of: n("the left cannula: turn it and draw it out", "左侧套管：旋转并退出"), then: (t) => shows(t, ["tubeL"], false) },
    ],
    closure: [
      { do: "hold", in: "main", at: "inR", tool: "swab", s: 2, of: n("the right wound, with light pressure", "右侧伤口，轻压止血") }, { do: "hold", at: "inL", tool: "swab", s: 2, of: n("the left wound, with light pressure", "左侧伤口，轻压止血"), then: (t) => { for (const s of t.field.slits) s.sealed = true; } },
      { do: "place", prop: "padR", tol: 5 }, { do: "place", prop: "padL", tol: 5 },
    ],
  },
  hazards: { "fast-cement": { notes: ["overpressure"] }, "medial-breach": { notes: ["plunge"] } },
  synthetic: ["volume of lidocaine (16 mL)", "how far each needle leans inward (15°) and the turn of the spine on the screen (7°)", "sizes of the vertebrae and shape of the crushed endplate", "size of the needles, cannulas and the reamed cavity", "split of each 2.5 mL into 1 mL, a pause for the leak, and 1.5 mL", "the two sides filled in turn: the record fills both at once", "one check picture shown for the recorded one every 0.5 mL", "a wait and a second check picture before the injection goes on"],
});
