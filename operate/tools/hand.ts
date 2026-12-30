/** Operates a case with a simulated hand, through the same pointer rays a person makes: node … tools/hand.ts <num…> [trace=1]. Every goal has to be met by what the hand does. */
import fs from "node:fs";
import { caseOf, opsList, setBook } from "../src/cases/book.ts";
import { Theatre, type Input } from "../src/core/theatre.ts";
import { TOOLS } from "../src/core/tools.ts";
import { add, cross, dist, dot, lerp3, mad, mul, norm, sub, type V3 } from "../src/core/vec.ts";
const args = process.argv.slice(2), nums = args.filter((a) => /^\d+$/.test(a)).map(Number), trace = args.includes("trace=1");
setBook(JSON.parse(fs.readFileSync(new URL("../src/cases/book.json", import.meta.url), "utf8")));
for (const n of nums) await import(`../src/cases/c${String(n).padStart(3, "0")}.ts`);

for (const num of nums) {
  const T0 = Date.now(), t = new Theatre(caseOf(opsList().find((o) => o.num === num)!)), dt = 1 / 30;
  const built = Date.now() - T0;
  let f = t.field, U = 1, cam = f.spec.camera, fwd: V3 = [0, 0, -1], right: V3 = [1, 0, 0], up: V3 = [0, 1, 0], fov = 34, span = 100, goals = 0, p: V3 = cam.target;
  const enter = (): void => {
    f = t.field;
    U = f.unit;
    cam = f.spec.camera;
    fwd = norm(sub(cam.target, cam.at));
    right = norm(cross(fwd, cam.up ?? [0, 1, 0]));
    up = cross(right, fwd);
    fov = cam.fov ?? (f.spec.view === "scope" || f.spec.view === "lumen" ? 58 : 34);
    span = 2 * dist(cam.at, cam.target) * Math.tan((fov * Math.PI) / 360);
    p = cam.target;
  };
  enter();
  const flat = (q: V3): [number, number] => { const r = sub(q, cam.at), z = dot(r, fwd), k = 2 * Math.tan((fov * Math.PI) / 360) * z; return [dot(r, right) / k, -dot(r, up) / k]; };
  const tick = (to: V3, d: boolean): void => {
    const a = flat(p), b = flat(to);
    p = to;
    const i: Input = { from: cam.at, dir: norm(sub(to, cam.at)), right, up, down: d, on: true, dx: b[0] - a[0], dy: b[1] - a[1], span };
    t.tick(dt, i);
    t.cues.length = 0;
  };
  const move = (to: V3, d: boolean, speed = 90 * U): void => { const from = p, k = Math.max(1, Math.ceil(dist(from, to) / (speed * dt))); for (let i = 1; i <= k; i++) tick(lerp3(from, to, i / k), d); };
  const wait = (s: number, d = false): void => { for (let i = 0; i < s * 30; i++) tick(p, d); };
  const now = (q: V3, vol: string | null = null): V3 => (vol ? f.now(q, vol) : add(q, f.shift(q)));
  const lost: string[] = [], hard: string[] = [];
  let bodyAt = t.body.map;
  void bodyAt;
  while (!t.over) {
    if (t.field !== f) enter();
    const g = t.goal!, key = `${t.stepAt}/${t.goalAt}`, t0 = t.t, name = `${t.step!.id}#${t.goalAt} ${g.do}`, w0 = Date.now();
    const same = (): boolean => !t.over && `${t.stepAt}/${t.goalAt}` === key && t.t - t0 < 75 && Date.now() - w0 < 60000;
    goals++;
    try {
      while (same()) {
        switch (g.do) {
          case "cut": {
            const s = f.slit(g.slit);
            move(now(s.curve.at(0.01)), false, 300 * U);
            for (let i = 1; i <= 40 && same(); i++) move(add(s.curve.at(i / 40), mul(s.across(0.5), 0)), true, 40 * U);
            tick(p, false);
            tick(p, false);
            break;
          }
          case "open": case "reduce": case "flap": {
            const m = t.marks()[0];
            const a = now(m.at), b = m.to ?? add(a, mul(right, 60 * U));
            move(a, false, 400 * U);
            move(b, true, 60 * U);
            if (g.do === "open") move(add(b, mul(norm(sub(b, a)), 20 * U)), true, 60 * U);
            tick(p, false);
            break;
          }
          case "clear": case "eat": {
            const r = f.spec.regions![g.region], v = f.vols.get(r.in)!.vol, pts: V3[] = [], st = 2 * U;
            for (let x = r.lo[0]; x <= r.hi[0]; x += st) for (let y = r.lo[1]; y <= r.hi[1]; y += st) for (let z = r.lo[2]; z <= r.hi[2]; z += st) if (r.region(x, y, z) < 0 && v.at(x, y, z) < 0) pts.push([x, y, z]);
            if (!pts.length) { hard.push(`${name}: nothing in the region`); throw new Error("empty"); }
            // stroke over what is seen first
            pts.sort((a, b) => dot(sub(a, b), fwd) + 0.12 * (dot(sub(a, b), up)));
            for (let i = 0; i < pts.length && same(); i += Math.max(1, Math.floor(pts.length / 260))) if (v.at(...pts[i]) < 0) { move(now(pts[i], r.in), true, 60 * U); }
            tick(p, false);
            break;
          }
          case "sep": case "saw": {
            const m = f.margins.get(g.margin)!;
            const left = m.points.filter((_, i) => !m.done[i]);
            left.sort((a, b) => dot(sub(a, b), fwd));
            if (!left.length) { wait(0.2); break; }
            for (let i = 0; i < left.length && same(); i += Math.max(1, Math.floor(left.length / 160))) move(now(left[i], m.vol), true, 80 * U);
            tick(p, false);
            break;
          }
          case "take": {
            const q = t.pieceOf(g.margin, g.part), a = add(q.centre, q.move);
            move(a, false, 400 * U);
            move(add(a, add(mul(right, 30 * U), mul(up, 12 * U))), true, 60 * U);
            tick(p, false);
            wait(0.1);
            break;
          }
          case "place": {
            const q = f.props.get(g.prop)!, goal = q.spec.at;
            if (t.tool.work === "strike") { move(goal, false, 400 * U); tick(goal, true); wait(0.08); tick(goal, false); wait(0.15); break; }
            move(q.at, false, 400 * U);
            move(goal, true, 70 * U);
            wait(0.2, true);
            tick(p, false);
            wait(0.1);
            break;
          }
          case "strike": move(f.props.get(g.prop)!.spec.at, false, 400 * U); tick(p, true); wait(0.08); tick(p, false); wait(0.15); break;
          case "drill": {
            const a = t.placeOf(g.at);
            move(now(a), false, 300 * U);
            tick(p, true);
            // bring the dot to the middle, then hold
            for (let i = 0; i < 400 && same(); i++) {
              const e = t.aim ?? { x: 0, y: 0 }, gg = t.gauge;
              if (gg && gg.value >= gg.ok[0]) break;
              const q = add(p, add(mul(right, -e.x * 1.4 * (span / 100)), mul(up, e.y * 1.4 * (span / 100))));
              tick(q, true);
            }
            tick(p, false);
            wait(0.1);
            break;
          }
          case "stitch": {
            const s = f.slit(g.slit), k = g.n ?? t.stitchCount(s);
            for (let i = 0; i < k && same(); i++) {
              const u = (i + 0.5) / k, c = s.curve.at(u), a = s.across(u), w = s.read(s.gape, u) / 2 + 3.5 * U;
              move(add(c, mul(a, -w)), false, 300 * U);
              move(add(c, mul(a, w)), true, 90 * U);
              tick(p, false);
            }
            wait(0.3);
            break;
          }
          case "clip": { const tb = f.tubes.get(g.tube)!; for (const u of g.at) { move(f.tubeNow(tb, u), false, 300 * U); wait(0.7, true); tick(p, false); } break; }
          case "divide": move(f.tubeNow(f.tubes.get(g.tube)!, g.at), false, 300 * U); wait(0.6, true); tick(p, false); break;
          case "staple": move(f.tubeNow(f.tubes.get(g.tube)!, g.at), false, 300 * U); wait(2.2, true); tick(p, false); wait(0.1); break;
          case "unclamp": { const tb = f.tubes.get(g.tube)!, c = tb.closures.find((x) => x.kind === "clamp"); move(f.tubeNow(tb, c?.u ?? 0.5), false, 300 * U); tick(p, true); tick(p, false); break; }
          case "inject": for (const s of g.spots) { if (!same()) break; move(now(t.placeOf(s)), false, 300 * U); wait(1.3, true); tick(p, false); } break;
          case "wash": move(now(t.placeOf(g.at ?? cam.target)), false, 300 * U); for (let i = 0; i < 110 && same(); i++) tick(add(now(t.placeOf(g.at ?? cam.target)), mul(right, Math.sin(i * 0.2) * 12 * U)), true); tick(p, false); break;
          case "dry": for (let i = 0; i < 170 && same(); i++) tick(add(cam.target, mul(right, Math.sin(i * 0.15) * 20 * U)), true); tick(p, false); break;
          case "seal": { const s = f.blood.sources.find((x) => x.open > 0.12 && ["ooze", "artery", "vein"].includes(x.kind)); if (!s) { wait(0.1); break; } move(s.at, false, 300 * U); if (s.kind === "artery" && s.size > 4 * U * U) t.tool = TOOLS.clip; wait(1.6, true); tick(p, false); break; }
          case "hold": move(now(t.placeOf(g.at)), false, 300 * U); wait(g.s + 0.4, true); tick(p, false); break;
          case "look": for (const s of g.spots) { if (!same()) break; move(now(t.placeOf(s)), false, 300 * U); wait((g.s ?? 0.55) + 0.2); } break;
          case "dial": wait(0.3); t.dial((g.ok[0] + g.ok[1]) / 2 === g.ok[0] ? g.ok[0] : Math.round((g.ok[0] + g.ok[1]) / 2 / g.step) * g.step, true); break;
          case "bend": move(cam.target, false, 300 * U); for (let i = 0; i < 50; i++) tick(add(p, mul(up, -span * 0.02)), true); for (let i = 0; i < 100; i++) tick(add(p, mul(up, span * 0.02)), true); tick(p, false); wait(0.1); break;
          case "press": case "note": wait(0.3); t.press(); break;
          case "thread": {
            const q = f.props.get(g.prop)!, route = q.spec.args?.along as V3[] | undefined;
            const c = route?.[0] ?? q.spec.at; move(c, false, 300 * U);
            for (let i = 0; i < 700 && same(); i++) { const gg = t.gauge; if (gg && gg.label.en.startsWith("Adv") && gg.value >= gg.ok[0]) break; tick(add(c, mul(right, Math.sin(i * 0.5) * 8 * U)), true); }
            tick(c, false);
            break;
          }
          case "inflate": move(cam.target, false, 300 * U); for (let i = 0; i < 400 && same(); i++) { const gg = t.gauge; if (gg && gg.value >= gg.ok[0] + 0.3 * (gg.ok[1] - gg.ok[0])) break; tick(p, true); } tick(p, false); break;
          case "deploy": {
            for (let i = 0; i < 200 && same(); i++) { const q = f.props.get(g.prop)!, off = sub(q.at, q.spec.at); if (Math.hypot(...off) < 1.2 * U) break; const e = mul(off, -0.12); tick(add(p, e), false); }
            wait((g.s ?? 2) + 0.4, true); tick(p, false); break;
          }
          case "pack": { const r = f.spec.regions![g.region]; move(now(mul(add(r.lo, r.hi), 0.5)), false, 300 * U); wait(2.7, true); tick(p, false); break; }
        }
      }
    } catch (e) {
      hard.push(`${name}: ${(e as Error).message}`);
    }
    const took = t.t - t0;
    if (trace) console.log(name.padEnd(34), t.usual(g).id.padEnd(14), `${took.toFixed(1)} s`, `${Date.now() - w0} ms`, `lost ${t.lost.toFixed(0)}`, `MAP ${t.body.map.toFixed(0)}`);
    if (!t.over && `${t.stepAt}/${t.goalAt}` === key) {
      hard.push(`${name}: not met after ${took.toFixed(0)} s, ${Math.round(t.progress() * 100)}%`);
      t.finish();
    } else if (took > 45) hard.push(`${name}: slow, ${took.toFixed(0)} s`);
    p = cam.target;
  }
  for (const x of t.tally.values()) if (x.bad) lost.push(x.text.en + (x.n > 1 ? ` x${x.n}` : ""));
  for (const [k, F] of t.fields) for (const m of F.margins.values()) if (!m.points.length) hard.push(`${k}: the border ${m.id} has nothing to follow`);
  console.log(`== ${num} ${hard.length ? "PROBLEMS" : "ok"}: ${goals} goals, ${(t.t / 60).toFixed(1)} min of play, lost ${t.body.bled.toFixed(0)} mL, MAP ${t.body.map.toFixed(0)}, HR ${t.body.hr.toFixed(0)}, built ${built} ms, ran ${((Date.now() - T0) / 1000).toFixed(0)} s`);
  for (const h of hard) console.log("   !", h);
  for (const h of lost) console.log("   -", h);
}
void mad;
process.exit(0);
