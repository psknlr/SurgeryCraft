/**
 * Stills right through one removal, not only at its end: plays a case up to a goal, then works that goal with the
 * simulated hand and pictures it every few ticks.
 *
 *   node … tools/removal.ts <num> <goal> <outdir> [w] [h] [frames] [tool]
 */
import fs from "node:fs";
import { makeContext } from "../offscreen/context.mjs";
import { caseOf, opsList, setBook } from "../src/cases/book.ts";
import { Theatre, type Input } from "../src/core/theatre.ts";
import { Stage } from "../src/view/stage.ts";
import { cross, dist, dot, lerp3, norm, sub, type V3 } from "../src/core/vec.ts";

const [num, goal, dir, W = "900", H = "620", frames = "8", tool = ""] = process.argv.slice(2);
setBook(JSON.parse(fs.readFileSync(new URL("../src/cases/book.json", import.meta.url), "utf8")));
await import(`../src/cases/c${num.padStart(3, "0")}.ts`);
const gl = makeContext(+W, +H), t = new Theatre(caseOf(opsList().find((o) => o.num === +num)!)), s = new Stage(gl as unknown as WebGL2RenderingContext);
s.resize(+W, +H);
// EYE=0.45 brings the camera that much of the way in towards what it looks at, for a closer view
const eye = +(process.env.EYE ?? 0);
if (eye > 0) {
  const c = t.field.spec.camera;
  c.at = [0, 1, 2].map((k) => c.at[k] + (c.target[k] - c.at[k]) * eye) as [number, number, number];
}
s.open(t);
fs.mkdirSync(dir, { recursive: true });

const idle = (k: number, d = 1 / 20): void => {
  for (let i = 0; i < k; i++) {
    const r = s.ray(0.6, 0.62);
    t.tick(d, { from: r.from, dir: r.dir, right: s.cam.right, up: s.cam.up, down: false, on: true, dx: 0, dy: 0, span: 100 });
    s.step(d);
  }
};
s.step(0.01);
idle(2);
for (let k = 0; k < +goal; k++) {
  if (t.over) break;
  t.finish();
  idle(3, 0.12);
}
const g = t.goal as { do: string; region?: string };
if (g.do !== "clear" && g.do !== "eat") console.log(`goal ${goal} is ${g.do}, not a removal`);
if (tool) t.tool = (await import("../src/core/tools.ts")).TOOLS[tool];

const f = t.field, U = f.unit, cam = f.spec.camera;
const fwd = norm(sub(cam.target, cam.at)), right = norm(cross(fwd, cam.up ?? [0, 1, 0])), up = cross(right, fwd);
const fov = cam.fov ?? (f.spec.view === "scope" || f.spec.view === "lumen" ? 58 : 34);
const span = 2 * dist(cam.at, cam.target) * Math.tan((fov * Math.PI) / 360);
const dt = 1 / 30;
let p: V3 = cam.target, shots = 0, ticks = 0;
const shot = (): void => {
  for (let i = 0; i < 24; i++) s.step(0.005);
  s.draw();
  gl.still(`${dir}/${String(shots).padStart(3, "0")}.png`);
  shots++;
};
const flat = (q: V3): [number, number] => { const r = sub(q, cam.at), z = dot(r, fwd), k = 2 * Math.tan((fov * Math.PI) / 360) * z; return [dot(r, right) / k, -dot(r, up) / k]; };
const every = Math.max(1, +(process.env.EVERY ?? 9));
const tick = (to: V3, d: boolean): void => {
  const a = flat(p), b = flat(to);
  p = to;
  const i: Input = { from: cam.at, dir: norm(sub(to, cam.at)), right, up, down: d, on: true, dx: b[0] - a[0], dy: b[1] - a[1], span };
  t.tick(dt, i);
  s.step(dt);
  t.cues.length = 0;
  if (++ticks % every === 0 && shots < +frames) shot();
};
const move = (to: V3, d: boolean, speed = 60 * U): void => {
  const from = p, k = Math.max(1, Math.ceil(dist(from, to) / (speed * dt)));
  for (let i = 1; i <= k; i++) tick(lerp3(from, to, i / k), d);
};

shot(); // before a hand is laid on it
const r = f.spec.regions![g.region!], v = f.vols.get(r.in)!.vol, pts: V3[] = [], st = 2 * U;
for (let x = r.lo[0]; x <= r.hi[0]; x += st) for (let y = r.lo[1]; y <= r.hi[1]; y += st) for (let z = r.lo[2]; z <= r.hi[2]; z += st) if (r.region(x, y, z) < 0 && v.at(x, y, z) < 0) pts.push([x, y, z]);
pts.sort((a, b) => dot(sub(a, b), fwd) + 0.12 * dot(sub(a, b), up));
for (let i = 0; i < pts.length && shots < +frames; i += Math.max(1, Math.floor(pts.length / 260))) if (v.at(...pts[i]) < 0) move(f.now(pts[i], r.in), true);
while (shots < +frames) shot();
console.log(`${shots} stills, ${ticks} ticks, tool ${t.tool.id}`);
process.exit(0);
