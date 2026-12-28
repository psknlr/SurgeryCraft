"""Joins the compiled modules, unminified, into app.js (everything) and cases.js (the anatomy and the cases, brought in when first needed)."""
import os, sys, re
src, out = sys.argv[1], sys.argv[2]
mods = {}
for d, _, fs in os.walk(src):
    for f in fs:
        if f.endswith('.js'):
            p = os.path.join(d, f); mods[os.path.relpath(p, src)[:-3].replace(os.sep, '/')] = open(p).read()
late = {k for k in mods if k.startswith('fields/') or (k.startswith('cases/') and k != 'cases/book')}
wrap = lambda k: f'def({k!r}, function (exports, require) {{\n{mods[k]}\n}});\n'
head = """"use strict";
const defs = {}, made = {};
const def = (name, f) => void (defs[name] = f);
const sc = (name) => {
  if (made[name]) return made[name];
  const at = name.split("/").slice(0, -1);
  defs[name]((made[name] = {}), (to) => {
    const p = at.slice();
    for (const s of to.replace(/\\.(ts|js)$/, "").split("/")) if (s === "..") p.pop(); else if (s !== ".") p.push(s);
    return sc(p.join("/"));
  });
  return made[name];
};
let cases = null;
const scCase = async (num) => {
  await (cases ??= new Promise((ok, no) => { const s = document.createElement("script"); s.src = "cases.js"; s.onload = ok; s.onerror = no; document.head.append(s); }));
  // each case starts from the shared tissues, tools and props, whatever the last one added
  for (const k of Object.keys(made)) if (k.startsWith("fields/") || /^cases\\/c\\d/.test(k)) delete made[k];
  sc("core/tissue").resetTissues(); sc("core/tools").resetTools(); sc("view/props").resetProps();
  sc("cases/c" + String(num).padStart(3, "0"));
};
"""
open(os.path.join(out, 'app.js'), 'w').write(head + ''.join(wrap(k) for k in sorted(mods) if k not in late))
open(os.path.join(out, 'cases.js'), 'w').write(''.join(wrap(k) for k in sorted(late)))
