/** Plays a case goal by goal and pictures it after each: node … tools/sheet.ts <num> <outdir> [w=480] [h=340] [from=0] [to=999] [hand=1: with a simulated hand] */
import fs from "node:fs";
import { makeContext } from "../offscreen/context.mjs";
import { caseOf, opsList, setBook } from "../src/cases/book.ts";
import { Theatre } from "../src/core/theatre.ts";
import { Stage } from "../src/view/stage.ts";
const args = process.argv.slice(2), opt = (k: string, d: string): string => args.find((a) => a.startsWith(k + "="))?.slice(k.length + 1) ?? d;
const [num, dir] = args, w = +opt("w", "480"), h = +opt("h", "340"), from = +opt("from", "0"), to = +opt("to", "999");
setBook(JSON.parse(fs.readFileSync(new URL("../src/cases/book.json", import.meta.url), "utf8")));
await import(`../src/cases/c${num.padStart(3, "0")}.ts`);
const c = caseOf(opsList().find((o) => o.num === +num)!);
fs.mkdirSync(dir, { recursive: true });
const gl = makeContext(w, h), t = new Theatre(c), s = new Stage(gl as unknown as WebGL2RenderingContext);
s.resize(w, h);
if (opt("low", "")) s.setQuality("low");
s.open(t);
const go = (k: number): void => {
  for (let i = 0; i < k; i++) {
    const r = s.ray(0.6, 0.55);
    t.tick(1 / 20, { from: r.from, dir: r.dir, right: s.cam.right, up: s.cam.up, down: false, on: true, dx: 0, dy: 0, span: 100 });
    s.step(1 / 20);
  }
};
const list: string[] = [];
let k = 0;
const shot = (label: string): void => {
  s.draw();
  const f = `${dir}/${String(k).padStart(2, "0")}.png`;
  gl.still(f);
  list.push(`${f}\t${label}`);
};
s.step(0.01);
go(4);
if (from === 0) shot("start");
while (!t.over && k < to) {
  k++;
  const label = `${t.step!.id}: ${t.goal!.do} [${t.tool.id}]`, a = Date.now();
  t.finish();
  const ms = Date.now() - a;
  go(24);
  if (ms > 400) console.log(label, ms, "ms");
  if (opt("flex", "") && k === from) (t.field.flexGoal = (+opt("flex", "0") * Math.PI) / 180), go(24);
  if (k >= from && k <= to) shot(label);
}
fs.writeFileSync(`${dir}/list.txt`, list.join("\n"));
console.log(num, k, "goals", "lost", Math.round(t.lost), "mL", [...t.tally.values()].filter((x) => x.bad).map((x) => x.text.en));
process.exit(0);
