/** 031 · Left ventricular assist device for heart failure after chemotherapy, with tricuspid annuloplasty and removal of the left atrial appendage, on a beating heart. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import type { V3 } from "../core/vec.ts";
import { cleanCut, apexUp, ATRIOTOMY, breast, bypassGear, cannulate, closeGoals, facing, flank, leftEar, LV, openChest, openGoals, remove, rightAtrium, seat, taken, TV, weanGoals } from "../fields/heart.ts";
import { n, op } from "./book.ts";

const HOLE = facing([-15, 54, -33], [-0.32, 0, 0.95]), T = facing([TV.c[0], TV.c[1], TV.c[2] + 1.5], [0, 0, 1]), D = 1.12;
const GRAFT: V3[] = [[56, -80, -58], [22, -84, -40], [-20, -76, -28], [-48, -48, -23], [-52, -14, -21], [-47, 18, -18], [-33, 40, -14], [-20, 51, -20], [-15.5, 54, -32]];

function chest(): FieldSpec {
  const f = openChest({ closed: true, lv: 1.16, rv: 1.1, ra: 1.12, pa: 14.5 });
  const bite: PropSpec = { id: "bite", name: n("the side-biting clamp on the aorta", "主动脉侧壁钳"), model: "cross-clamp", at: [-15, 52, -39], dir: [-0.75, -0.1, 0.65], up: [0.65, 0, 0.75], size: 24, args: { gap: 3, way: 1 } };
  f.props!.push(...bypassGear(), bite, taken(bite, [-26, 20, 34]), { id: "graft", name: n("the outflow graft, round the right side of the heart", "流出道人工血管（绕经心脏右侧）"), model: "graft-tube", at: [-15.5, 54, -32], up: [0, 1, 0], size: 6.4, args: { along: GRAFT.map((p): V3 => [p[0] + 15.5, p[1] - 54, p[2] + 32]) } });
  f.slits!.push(ATRIOTOMY, { id: "aortotomy", name: n("the side of the ascending aorta, inside the clamp", "升主动脉侧壁（钳内）"), path: [HOLE.at([0, -7, 2]), HOLE.at([0, 0, 2]), HOLE.at([0, 7, 2])], out: HOLE.z, depth: 3.4, max: 6, in: ["aorta"], spring: 0.8 }, seat("join", "aorta", HOLE, 8.2, n("the join of graft and aorta", "人工血管与主动脉吻合口"), { ry: 9.4, z: 2 }));
  return f;
}
function atrium(): FieldSpec {
  const f = rightAtrium({ gap: 2.2, dilate: D });
  f.slits = [seat("ring-line", "room", T, TV.r[0] * D + 2.4, n("the tricuspid annulus, sparing the part by the conduction tissue", "三尖瓣环（避开传导束区域）"), { ry: TV.r[1] * D + 2.4, z: 2, from: -0.45, to: 3.35 })];
  f.props!.push({ id: "ring", name: n("the annuloplasty ring", "三尖瓣成形环"), model: "tricuspid-ring", at: T.at([0, 0, 0.6]), up: [0, 1, 0], size: TV.r[0] * D * 2 + 2, args: { ry: TV.r[1] * D * 2 + 2 } });
  return f;
}
const rpm = n("pump speed", "血泵转速");

op({
  num: 31, field: chest, also: { skin: breast, apex: () => apexUp(), atrium, ear: () => leftEar(), flank },
  steps: {
    sternotomy: openGoals(),
    cpb: cannulate(),
    apex: [
      { do: "look", in: "apex", spots: ["lad", "apex"], say: n("Heart lifted on packs and still beating. Find the apex, away from the anterior descending artery", "心脏垫高，保持跳动。找到心尖，避开前降支") },
      { do: "hold", at: "apex", tool: "hand", s: 2.2, of: n("the apex: press with a finger, and see on echo that the dimple points at the mitral valve and away from the septum", "用手指按压心尖，食管超声确认凹陷正对二尖瓣并远离室间隔"), reads: { label: n("Off the line to the mitral valve", "偏离二尖瓣轴线"), from: 25, to: 4, unit: "°" } },
      { do: "stitch", slit: "cuff-line", n: 10, say: n("Place pledgeted stitches in a circle, deep into the muscle", "环心尖一周置带垫片褥式缝线，深达心肌") },
      { do: "place", prop: "ring", tol: 3, say: n("Slide the sewing ring down its stitches and tie it", "沿缝线推下缝合环并打结"), then: (t) => { t.field.slit("cuff-line").stitches.length = 0; t.field.epoch++; } },
      { do: "sep", margin: "core", tool: "coring-knife", share: 0.85, say: n("Turn the coring knife through the wall, straight down the line to the mitral valve", "打孔刀垂直旋入心壁，方向对准二尖瓣") },
      { do: "take", margin: "core", say: n("Take the core out and look at it", "取出心肌芯并检查") },
      { do: "eat", region: "crowd", tool: "scissors", share: 0.6, say: n("Trim the muscle ribs that crowd the inflow", "剪除阻挡流入道的肌小梁") },
      { do: "look", spots: ["cavity"], s: 0.9, say: n("Look into the ventricle: no thrombus left", "查看心腔：无残余血栓") },
    ],
    pump: [
      { do: "place", prop: "pump", tol: 3, say: n("Lower the inflow into the ventricle and lock the pump to its ring", "将流入管放入左心室，与缝合环锁紧") },
      { do: "hold", at: LV.at([0, 0, 26]), tool: "hand", s: 1.6, of: n("the lock: pull gently on the pump to test it", "锁扣：轻拉血泵确认锁定牢固") },
      { do: "look", spots: [LV.at([0, 0, 26])], s: 1, say: n("On echo the inflow points at the mitral valve, clear of the septum", "食管超声确认流入管正对二尖瓣，远离室间隔") },
    ],
    outflow: [
      { do: "place", in: "main", prop: "bite", tol: 4 },
      { do: "cut", slit: "aortotomy", tool: "microblade", say: n("Open the aorta inside the clamp, just enough for the graft", "在侧壁钳内切开主动脉，大小与人工血管相当"), then: cleanCut("aortotomy") },
      { do: "place", prop: "graft", tol: 4, say: n("Lead the graft round the right side of the heart, without a twist or kink, cut to length, up to the aorta", "人工血管绕经心脏右侧，裁至合适长度，无扭曲、无打折，引至主动脉") },
      { do: "stitch", slit: "join", n: 10, say: n("Sew the end of the graft to the side of the aorta", "人工血管与主动脉端侧连续缝合") },
      remove("bite", [-15, 52, -39], n("Take the side clamp off slowly and look for leaks", "缓慢松开侧壁钳，检查吻合口有无渗漏")),
    ],
    tricuspid: [
      { do: "place", prop: "tape-svc", tol: 4 }, { do: "place", prop: "tape-ivc", tol: 4 },
      { do: "cut", slit: "atriotomy", say: n("Open the right atrium", "切开右心房"), then: cleanCut("atriotomy") },
      { do: "stitch", in: "atrium", slit: "ring-line", n: 9, say: n("Place stitches round the tricuspid annulus, leaving out the part near the conduction tissue", "沿三尖瓣环置缝线，避开传导束区域") },
      { do: "place", prop: "ring", tol: 3.4 },
      { do: "wash", at: "valve", ml: 150, of: n("saline into the right ventricle: the leaflets meet", "向右心室注水：瓣叶对合良好") },
      { do: "stitch", in: "main", slit: "atriotomy", n: 8, say: n("Close the right atrium", "缝合右心房切口") },
    ],
    laa: [
      { do: "place", in: "ear", prop: "bulldog", tol: 3 },
      { do: "sep", margin: "ear", tool: "scissors", share: 0.85, say: n("Cut the appendage off along its neck, just beyond the clamp", "沿阻断钳远侧剪除左心耳") },
      { do: "take", margin: "ear" },
      { do: "stitch", slit: "base", n: 7, say: n("Close the base with a running stitch, then over again as a second layer", "基底连续缝合，再加固缝合第二层") },
      { do: "look", spots: ["neck"], s: 0.9, say: n("Clamp off: dry, and no pouch left", "松钳检查：无渗血，无残留盲袋"), first: (t) => t.field.show("bulldog", false) },
    ],
    wean: [
      { do: "hold", in: "main", at: [-33, 40, -8], tool: "suction", s: 2.6, of: n("the vent needle in the top of the graft, until no bubbles are seen on echo", "人工血管最高点排气针：直到超声未见气泡"), reads: { label: n("Air seen on echo", "超声所见气泡"), from: 100, to: 0, unit: "%" } },
      { do: "dial", label: n("pump speed to start with", "血泵起始转速"), unit: "rpm", min: 2000, max: 9000, step: 200, start: 2000, ok: [3000, 4000], on: (t) => void t.body.add({ id: "lvad", svr: 1.04, co: 1.03, on: 5, last: Infinity, off: 5 }) },
      { do: "dial", label: n("inhaled nitric oxide for the right heart", "吸入一氧化氮（支持右心）"), unit: "ppm", min: 0, max: 80, step: 5, start: 0, ok: [10, 40] },
      { do: "look", spots: [[34, -26, -30], [6, -24, -27], [-2, 34, -36]], s: 0.8, say: n("On echo follow the septum, the size and squeeze of the right ventricle, and the aortic valve", "超声观察室间隔位置、右心室大小与收缩、主动脉瓣开放") },
      { ...weanGoals()[1], label: n("bypass flow, brought down step by step", "体外循环流量，逐步下调") } as never,
      { do: "dial", label: rpm, unit: "rpm", min: 2000, max: 9000, step: 100, start: 3600, ok: [4800, 6000], on: (t, v) => void t.body.add({ id: "lvad", svr: 1.06, co: v > 7000 ? 0.7 : 1.1, on: 5, last: Infinity, off: 5 }) },
      { do: "look", spots: [[20, -10, -28]], s: 0.9, say: n("The septum lies in the middle, and the right ventricle does not swell", "室间隔居中，右心室无扩张") },
    ],
    driveline: [
      { do: "cut", in: "flank", slit: "inner" }, { do: "cut", slit: "exit", say: n("Make the small exit cut, just wide enough for the line", "做出口小切口，仅容驱动缆通过") },
      { do: "drill", at: "inner", to: "exit", r: 3.2, vol: "skin", tool: "tunneller", of: n("the tunnel between the cuts, under the fat and on the muscle", "两切口间的隧道：位于皮下脂肪深面、肌肉表面") },
      { do: "thread", prop: "driveline", route: "driveline", to: 1, tool: "catheter", say: n("Draw the driveline through until all of its velour lies under the skin", "牵引驱动缆通过隧道，直至绒布段全部位于皮下") },
      { do: "stitch", slit: "exit", n: 2, say: n("Anchor the line at the exit so that no pull reaches it", "在出口处固定缝合驱动缆，防止牵拉") },
      { do: "stitch", slit: "inner", n: 3 },
      { do: "place", prop: "controller", tol: 5, say: n("Plug the driveline into the controller and its power", "将驱动缆与控制器及电源连接") },
    ],
    closure: [...weanGoals({ root: false }).slice(1).map((g, i) => (i === 0 ? { ...g, in: "main" } : g)), ...closeGoals()],
  },
  hazards: { "fluid-load": {}, "max-speed": { notes: ["setting"] } },
  synthetic: [
    "the record names only the three procedures: every technical detail of this operation is a teaching design",
    "a magnetically levitated centrifugal pump that sits on the apex, with a core of about 21 mm",
    "number of stitches at the sewing ring, the graft, the tricuspid annulus and the skin",
    "the side clamp on the aorta, and the graft led round the right side of the heart",
    "purse strings, cannula sites, caval tapes and pump flow 2.2 to 2.6 L/min/m²",
    "ACT of 480 s or more before cannulation",
    "a ring for the tricuspid repair",
    "a clamp at the neck of the appendage, scissors, and a running stitch in two layers",
    "starting speed 3000 to 4000 rpm and working speed 4800 to 6000 rpm",
    "inhaled nitric oxide 10 to 40 ppm",
    "protamine 0.8 to 1.2 mg per 100 U of heparin",
    "two cuts for the driveline and the line of its tunnel",
    "air let out through a needle in the top of the graft",
    "two drains, pacing wires, sternal wires and layered closure",
    "sizes and shape of the enlarged heart",
  ],
});
