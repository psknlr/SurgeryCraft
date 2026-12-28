/** Plays a case once and pictures it after each wanted goal: node … tools/film.ts <num> <outdir> <w> <h> <goal…> */
import fs from "node:fs";
import { makeContext } from "../offscreen/context.mjs";
import { caseOf, opsList, setBook } from "../src/cases/book.ts";
import { Theatre } from "../src/core/theatre.ts";
import { Stage } from "../src/view/stage.ts";
const [num, dir, W, H, ...ks] = process.argv.slice(2), want = new Set(ks.map(Number)), last = Math.max(...want);
setBook(JSON.parse(fs.readFileSync(new URL("../src/cases/book.json", import.meta.url), "utf8")));
await import(`../src/cases/c${num.padStart(3, "0")}.ts`);
const gl = makeContext(+W, +H), t = new Theatre(caseOf(opsList().find((o) => o.num === +num)!)), s = new Stage(gl as unknown as WebGL2RenderingContext);
s.resize(+W, +H);
s.open(t);
const go = (k: number, d = 1 / 20): void => { for (let i = 0; i < k; i++) { const r = s.ray(0.6, 0.62); t.tick(d, { from: r.from, dir: r.dir, right: s.cam.right, up: s.cam.up, down: false, on: true, dx: 0, dy: 0, span: 100 }); s.step(d); } };
let k = 0;
const shot = (): void => { go(26); for (let i = 0; i < 50; i++) s.step(0.005); s.draw(); gl.still(`${dir}/${String(k).padStart(3, "0")}.png`); };
s.step(0.01);
go(2);
if (want.has(0)) shot();
while (!t.over && k < last) {
  k++;
  const l = `${t.step!.id}: ${t.goal!.do} [${t.tool.id}]`;
  t.finish();
  go(want.has(k) ? 0 : 3, 0.12);
  if (want.has(k)) { shot(); console.log(k, l); }
}
process.exit(0);
