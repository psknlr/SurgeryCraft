/** 112 · Aortic valve replacement through a 5 cm cut in the right third space, with a thoracoscope and bypass through the groin. */
import type { FieldSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { V3 } from "../core/vec.ts";
import { cleanCut, arrest, excise, groin, miniChest, offPump, onPump, oozing, openVessel, remove, restart, seat, thirdSpace, unyoke, VALVE, W, yoke } from "../fields/heart.ts";
import { n, op } from "./book.ts";

const A = VALVE.aortic, NEEDLE: V3 = [-10, 41, -36], CLAMP: V3 = [-7, 60, -49];

function root(): FieldSpec {
  const f = openVessel({ kind: "aortic", calcium: 1, thick: 2, gap: 0.9, lumpy: 1.6 }), at = A.at([0, 0, 2.2]);
  f.volumes[0].critical = false;
  f.margins = [excise("cusps", A, [12, 12], n("the diseased aortic leaflets", "病变的主动脉瓣瓣叶"), 1.4)];
  f.regions = { chalk: { in: "cusps", region: A.put((x, y) => 12.3 - Math.hypot(x, y)), lo: [-14, -17, -40], hi: [20, 17, -12], name: n("the ring, clear of calcium", "清除钙化后的瓣环") } };
  f.slits = [seat("valve-line", "room", A, 13.4, n("the aortic ring", "主动脉瓣环"), { z: 1.5 })];
  const size = { id: "sizer", name: n("the sizer", "测瓣器"), model: "sizer", at, dir: A.z, up: A.y, size: 23 };
  f.props!.push(size, { id: "pledgets", name: n("the pledgets, on the ventricular side", "垫片（位于心室侧）"), model: "pledget-row", at: A.at([0, 0, -2.2]), dir: A.z, up: A.y, size: 2.6, args: { n: 12, rx: 11.2, ry: 11.2, up: 26 } }, { id: "valve", name: n("the prosthetic valve", "人工主动脉瓣"), model: "bileaflet", at, dir: A.z, up: A.y, size: 26 });
  return f;
}
/** The sac drawn together again over the aorta, left open below towards the right atrium. */
const partShut: Goal = {
  do: "hold", in: "main", at: W.at([10, 14, -26]), tool: "needle", s: 2.4, of: n("the upper part of the pericardium: a few stitches, leaving a window down to the lower right atrium", "心包上段：间断缝合数针，向下保留通向右心房下部的开窗"),
  then: (t) => {
    const f = t.field, s = f.slit("peri"), L = s.cut.length;
    f.show("funnel", false); f.show("stays", false); f.show("sac"); f.show("phrenic");
    for (let i = 0; i < L; i++) s.cut[i] = i / (L - 1) > 0.52 ? s.spec.depth : 0;
    s.want = 20;
    for (const u of [0.1, 0.26, 0.42]) s.stitches.push({ s: u, bite: 3, skew: 0, age: 1 });
    f.epoch++;
    f.blood.touch();
  },
};

op({
  num: 112, field: miniChest, also: { groin, side: thirdSpace, root },
  steps: {
    "femoral-exposure": [
      { do: "cut", in: "groin", slit: "wound", say: n("Cut along the groin crease over the pulse", "沿腹股沟皱襞搏动处切开") }, { do: "open", slit: "wound" },
      { do: "clear", region: "sheath", tool: "dissector", share: 0.7, say: n("Clear the fat until the artery and, on its inner side, the vein are bare", "分离脂肪，显露股动脉及其内侧的股静脉") },
      { do: "hold", at: "artery", tool: "tie", s: 1.6, of: n("the artery and vein: pass tapes round them", "股动脉与股静脉：套阻断带"), then: (t) => { t.field.show("tape-a"); t.field.show("tape-v"); } },
    ],
    thoracotomy: [
      { do: "cut", in: "side", slit: "wound", say: n("Right lung down. Cut 5 cm across the third space, through skin, fat and pectoral muscle", "右肺萎陷。右第三肋间横切口约5 cm，切开皮肤、皮下和胸大肌"), first: (t) => t.body.add({ id: "one-lung", spo2: -4, etco2: 3, on: 30, last: Infinity, off: 30 }) },
      { do: "open", slit: "wound", share: 0.4, then: (t) => { t.field.slit("wound").want = 16; } },
      { do: "cut", slit: "space", tool: "bovie", say: n("Go through the muscle between the ribs along the upper edge of the fourth rib, away from the vessels under the third", "沿第四肋上缘切开肋间肌，避开第三肋下缘血管") },
      { do: "open", slit: "wound", share: 0.98, first: (t) => { yoke(t, "wound", "space"); t.field.slit("wound").want = 5; }, then: (t) => unyoke(t, "space"), say: n("Spread the space gently: the lung has fallen away", "轻柔撑开肋间，可见右肺已萎陷") },
      { do: "place", prop: "guard", tol: 4 },
    ],
    pericardiotomy: [
      { do: "cut", in: "main", slit: "peri", tool: "bovie", say: n("Open the pericardium lengthwise over the aorta, 3 cm in front of the phrenic nerve", "在膈神经前方约3 cm处，沿主动脉纵行切开心包"), then: cleanCut("peri") },
      { do: "open", slit: "peri", then: (t) => { const s = t.field.slit("peri"); s.want = 0; s.gape.fill(0); s.cut.fill(0); t.field.show("sac", false); t.field.show("phrenic", false); t.field.show("funnel"); } },
      { do: "hold", at: W.at([0, 21, -30]), tool: "needle", s: 1.8, of: n("the edges of the pericardium: sew them up and draw them to the right, which brings the aorta towards you", "心包切缘：悬吊并向右侧牵拉，使主动脉移近切口"), then: (t) => t.field.show("stays") },
      { do: "look", spots: ["aorta", "root"], say: n("See the ascending aorta and its root", "显露升主动脉及根部") },
    ],
    cpb: [
      { do: "dial", label: n("heparin, given IV", "肝素静脉用量"), unit: "U/kg", min: 50, max: 600, step: 10, start: 100, ok: [300, 400] },
      { do: "dial", label: n("ACT you wait for before a cannula goes in", "插管前须达到的ACT"), unit: "s", min: 100, max: 700, step: 10, start: 160, ok: [480, 700] },
      { do: "hold", in: "groin", at: "vein", tool: "wire", s: 2.2, of: n("the vein: a wire goes up it, seen on echo in the lower cava and right atrium", "股静脉：送入导丝，超声确认位于下腔静脉和右心房"), reads: { label: n("Wire in", "导丝深度"), from: 0, to: 45, unit: "cm" } },
      { do: "place", prop: "fem-vein", tol: 3.4 },
      { do: "hold", at: "artery", tool: "wire", s: 2, of: n("the artery: a wire goes up it, seen on echo in the descending aorta", "股动脉：送入导丝，超声确认位于降主动脉"), reads: { label: n("Wire in", "导丝深度"), from: 0, to: 40, unit: "cm" } },
      { do: "place", prop: "fem-art", tol: 3.4 },
      { do: "dial", label: n("pump flow", "体外循环流量"), unit: "L/min/m²", min: 0, max: 3.6, step: 0.2, start: 0, ok: [2.2, 2.6], then: onPump },
      { do: "place", in: "main", prop: "vent", tol: 4 },
    ],
    arrest: [
      { do: "place", prop: "root", tol: 3.4 },
      { do: "place", prop: "clamp", tol: 4, say: n("Set the long clamp across the ascending aorta. Nothing behind it may be caught", "用长柄钳阻断升主动脉，避免夹及后方结构"), then: (t) => { t.field.show("aorta", false); t.field.show("aorta-clamped"); } },
      { do: "hold", at: NEEDLE, tool: "syringe", s: 3, of: n("a first part of the cold del Nido cardioplegia into the root, with the left vent running. The valve leaks: stop if the ventricle swells", "根部先灌注部分冷del Nido停搏液，保持左心引流。瓣膜反流，左心室一膨胀即停"), reads: { label: n("Cardioplegia given", "停搏液用量"), from: 0, to: 300, unit: "mL" }, then: arrest },
      { ...remove("root", NEEDLE, n("Draw the needle out before the aorta is opened", "切开主动脉前拔除灌注针")) },
      { do: "cut", slit: "aortotomy", say: n("Open the aorta above the root", "在根部上方切开主动脉"), then: cleanCut("aortotomy") },
      { do: "hold", in: "root", at: "left", tool: "catheter", s: 2, of: n("the left coronary mouth: the rest of the cardioplegia, straight in", "左冠状动脉开口：直视下灌注其余停搏液"), reads: { label: n("Cardioplegia given", "停搏液用量"), from: 300, to: 700, unit: "mL" } },
      { do: "hold", at: "right", tool: "catheter", s: 1.6, of: n("the right coronary mouth, until the heart is quite still", "右冠状动脉开口：灌注至心脏完全静止"), reads: { label: n("Cardioplegia given", "停搏液用量"), from: 700, to: 1000, unit: "mL" } },
    ],
    "valve-excision": [
      { do: "look", spots: ["cusp1", "cusp2", "cusp3"], say: n("Look at the three diseased leaflets", "查看三个病变瓣叶") },
      { do: "sep", margin: "leaflets", tool: "scissors", share: 0.85, say: n("Cut the leaflets out along the ring", "沿瓣环剪除瓣叶") }, { do: "take", margin: "leaflets" },
      { do: "eat", region: "chalk", tool: "rongeur", share: 0.6, say: n("Nibble what little calcium there is off the ring, piece by piece, losing none into the ventricle", "逐块咬除瓣环上少量钙化，勿使碎屑落入心室") },
      { do: "wash", at: "valve", ml: 500, of: n("saline through the root and ventricle, to carry off debris", "盐水冲洗根部和心室，清除碎屑") },
    ],
    "valve-implant": [
      { do: "place", prop: "sizer", tol: 3, say: n("Try the sizer in the ring", "测量瓣环") },
      { do: "stitch", slit: "valve-line", n: 12, first: (t) => t.field.show("sizer", false), say: n("Place twelve mattress stitches, their pledgets on the ventricular side", "间断褥式缝合12针，垫片置于心室侧"), then: (t) => t.field.show("pledgets") },
      { do: "place", prop: "valve", tol: 3, from: [22, -17, 5], say: n("Slide the valve down its stitches and seat it, watching through the thoracoscope", "沿缝线推送人工瓣落座，胸腔镜辅助观察"), then: (t) => t.field.show("pledgets", false) },
      { do: "hold", at: A.at([0, 0, 4]), tool: "tie", s: 2.6, of: n("the stitches: push down and tie each knot", "缝线：用推结器逐一打结") },
      { do: "look", spots: [A.at([0, 0, 4]), "left", "right"], s: 0.7, say: n("The leaflets open and close, and both coronary mouths are clear", "瓣叶启闭良好，左右冠状动脉开口通畅") },
    ],
    aortotomy: [
      { do: "stitch", in: "main", slit: "aortotomy", n: 7, say: n("Close the aorta in two layers", "双层连续缝合主动脉切口") },
      { do: "look", spots: [[-8, 47, -34]], s: 0.9, say: n("Check that the suture line is dry", "检查缝合口有无渗血") },
      { do: "place", prop: "wires", tol: 4, say: n("Sew the pacing wires to the surface of the right ventricle while the heart is still", "趁心脏停跳，将起搏导线缝于右心室表面") },
    ],
    "deair-release": [
      { do: "dial", label: n("rewarm to", "复温至"), unit: "°C", min: 28, max: 40, step: 0.5, start: 32, ok: [36, 37], on: (t, v) => void (t.body.temp = v) },
      { do: "place", prop: "root", tol: 3.4, say: n("Put the needle back in the root as a vent", "重新置入根部针作为排气口") },
      { do: "hold", at: NEEDLE, tool: "suction", s: 3, of: n("the root vent: head down, lungs inflated, until no bubbles are seen on echo", "根部排气：头低位、膨肺，直到超声未见气泡"), reads: { label: n("Air seen on echo", "超声所见气泡"), from: 100, to: 0, unit: "%" } },
      { ...remove("clamp", CLAMP, n("Take the clamp off with the root still vented, and watch the heart start", "保持根部排气，松开阻断钳，观察心脏复跳"), (t) => { t.field.show("aorta-clamped", false); t.field.show("aorta"); restart(t); }) },
      { do: "look", spots: ["aorta", "epicard"], s: 0.9, say: n("On echo the ventricle squeezes well and the new valve works, with no leak beside it", "超声示心室功能良好，人工瓣功能正常，无瓣周漏") },
    ],
    closure: [
      remove("vent", [-42, 26, -66], n("Take out the left heart vent and tie its stitch", "拔除左心引流管并结扎")), remove("root", NEEDLE, n("Take out the root needle and tie its stitch", "拔除根部针并结扎")),
      { do: "dial", label: n("pump flow, brought down as the heart takes over", "随心脏恢复逐步下调的泵流量"), unit: "%", min: 0, max: 100, step: 5, start: 100, ok: [0, 0], then: (t) => { offPump(t); t.body.end("one-lung"); } },
      { ...remove("fem-vein", [3, -7.8, -18.5], n("Draw out the venous cannula", "拔除股静脉插管")), in: "groin" },
      { do: "dial", label: n("protamine, given slowly, for each 100 U of heparin", "每100 U肝素对应的鱼精蛋白（缓慢静注）"), unit: "mg", min: 0, max: 3, step: 0.1, start: 0, ok: [0.8, 1.2], then: (t) => t.body.add({ id: "protamine", svr: 0.9, on: 10, last: 15, off: 30 }) },
      { ...remove("fem-art", [-3, 7.4, -17.5], n("With the ACT back to baseline, draw out the arterial cannula", "ACT恢复基线后拔除股动脉插管"), (t) => oozing(t, [[-3, 7.4, -15.5], [3, -7.8, -16.5]], 3)) },
      { do: "hold", at: "artery", tool: "needle", s: 1.8, of: n("the artery and vein: sew the openings, without narrowing them", "股动脉、股静脉：缝合修补，避免狭窄"), then: (t) => { for (const s of t.field.blood.sources) if (s.id.startsWith("cut-")) s.open = 0; t.field.show("tape-a", false); t.field.show("tape-v", false); } },
      { do: "hold", at: "foot", tool: "probe", s: 1.4, of: n("the pulse beyond the repair, and at the foot", "修补处远端及足背动脉搏动") },
      { do: "stitch", slit: "wound", n: 6, say: n("Close the groin in layers", "逐层缝合腹股沟切口") },
      partShut,
      { do: "place", prop: "drain", tol: 4 },
      { do: "stitch", in: "side", slit: "space", n: 3, say: n("Draw the ribs together with stitches round them", "肋间缝合拉拢肋骨"), first: (t) => { t.field.show("guard", false); t.field.slit("wound").want = 16; } },
      { do: "stitch", slit: "wound", n: 6, say: n("Close muscle, fat and skin in layers", "逐层缝合肌层、皮下和皮肤") },
    ],
  },
  hazards: { "cannulate-before-act": { notes: ["setting"] }, "release-without-deair": {} },
  synthetic: [
    "heparin 300 to 400 U/kg, ACT of 480 s or more, pump flow 2.2 to 2.6 L/min/m²",
    "length of the groin cut, tapes, wire depths and cannula sizes",
    "an oxygen fall of 4 points on one lung",
    "the soft wound guard, the thoracoscope port and where the clamp enters",
    "distance kept from the phrenic nerve, about 3 cm",
    "300 mL of del Nido solution into the root, then 400 mL and 300 mL into the coronary mouths",
    "a mechanical valve with two leaflets (the record says only an artificial valve), its size, and twelve stitches",
    "amount of calcium nibbled off the ring",
    "rewarming from 32 to between 36 and 37 °C",
    "de-airing through the root needle",
    "protamine 0.8 to 1.2 mg per 100 U of heparin",
    "weaning, repair of the groin vessels, rib stitches, the drain and layered closure",
    "sizes and shape of the chest wall, aorta and root",
  ],
});
