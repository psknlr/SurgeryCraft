"""Rewrite the SOP_001-075 package's manifest.json: every file but the manifest, by path parts (case-insensitive),
hashed as the files are stored in the repository. Usage: python3 -I manifest12.py <root> <version>"""
import hashlib, json, os, sys

root, version = sys.argv[1:3]
mp = os.path.join(root, "manifest.json")
man = json.load(open(mp, encoding="utf-8"))
files = []
for dp, dn, fn in os.walk(root):
    for f in fn:
        rel = os.path.relpath(os.path.join(dp, f), root).replace(os.sep, "/")
        if rel == "manifest.json":
            continue
        b = open(os.path.join(dp, f), "rb").read()
        files.append({"path": rel, "sha256": hashlib.sha256(b).hexdigest(), "bytes": len(b)})
files.sort(key=lambda x: [p.lower() for p in x["path"].split("/")])
man["version"] = version
man["files"] = files
with open(mp, "w", encoding="utf-8", newline="") as f:
    f.write(json.dumps(man, ensure_ascii=False, indent=2))
print(len(files), "files")
