/** What every case adds to its record, as JSON. */
import fs from "node:fs";
import { opsList, setBook } from "../src/cases/book.ts";
setBook(JSON.parse(fs.readFileSync(new URL("../src/cases/book.json", import.meta.url), "utf8")));
for (const f of fs.readdirSync(new URL("../src/cases/", import.meta.url))) if (/^c\d+\.ts$/.test(f)) await import(`../src/cases/${f}`);
console.log(JSON.stringify(Object.fromEntries(opsList().map((o) => [o.num, o.synthetic]))));
