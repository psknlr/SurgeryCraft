"""One picture of each case for the menu: picks a frame per case and tiles them into sheets.

Frames come from tools/film.ts (see tools/pictures.sh), as FRAMES/tNUM/KKK.png with a `log` beside them.
Writes page/pNN.jpg (4 by 4 cases each) and page/pictures.json, which says where each case sits and
which step its picture shows. Needs Pillow.  Usage: python3 tools/sheets.py [FRAMES]
"""
import glob
import json
import os
import re
import sys

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
PAGE = os.path.join(HERE, "..", "page")
FRAMES = sys.argv[1] if len(sys.argv) > 1 else "/tmp/operate-frames"
W, H, COLS, ROWS = 480, 320, 4, 4


def worth(im):
    """How much there is to see: detail, with blood welcome and bare skin or drape discounted."""
    px = list(im.resize((48, 32)).convert("RGB").get_flattened_data())
    n = len(px)
    red = sum(1 for r, g, b in px if r > 1.6 * g + 10 and r > 60) / n
    grey = sum(1 for r, g, b in px if abs(r - g) < 14 and abs(g - b) < 20) / n
    plain = sum(1 for r, g, b in px if r > 165 and 95 < g < 185 and 60 < b < 150 and r - b > 50) / n
    plain += sum(1 for r, g, b in px if b > r + 25 and g > r + 20) / n
    return (1 + 0.8 * min(red, 0.5) - (0.35 if grey > 0.8 else 0)) * (0.3 if plain > 0.86 else 1)


def main():
    nums = sorted(int(re.search(r"t(\d+)$", d.rstrip("/"))[1]) for d in glob.glob(f"{FRAMES}/t*/"))
    if not nums:
        raise SystemExit(f"no frames in {FRAMES}: render them with tools/pictures.sh")
    pick = {}
    for n in nums:
        log = {}
        for line in open(f"{FRAMES}/t{n}/log"):
            if re.match(r"\d+ ", line):
                k, rest = line.split(" ", 1)
                log[int(k)] = rest.strip()
        best = None
        for f in sorted(glob.glob(f"{FRAMES}/t{n}/*.png")):
            im = Image.open(f).convert("RGB").resize((W, H), Image.LANCZOS)
            small = f"{FRAMES}/t{n}/{os.path.basename(f)[:-4]}.jpg"
            im.save(small, quality=80)
            w = os.path.getsize(small) * worth(im)
            if best is None or w > best[0]:
                best = (w, int(os.path.basename(f)[:-4]), small)
        pick[n] = {"k": best[1], "step": log.get(best[1], "").split(":")[0], "file": best[2]}
    for i in range(0, len(nums), COLS * ROWS):
        sheet = Image.new("RGB", (W * COLS, H * ROWS), (4, 18, 20))
        for q, n in enumerate(nums[i : i + COLS * ROWS]):
            sheet.paste(Image.open(pick[n]["file"]), (W * (q % COLS), H * (q // COLS)))
            pick[n]["at"] = [i // (COLS * ROWS), q % COLS, q // COLS]
        sheet.save(f"{PAGE}/p{i // (COLS * ROWS)}.jpg", quality=80, optimize=True)
    out = {n: {"at": p["at"], "step": p["step"]} for n, p in pick.items()}
    json.dump(out, open(f"{PAGE}/pictures.json", "w"), separators=(",", ":"))
    kb = sum(os.path.getsize(f) for f in glob.glob(f"{PAGE}/p*.jpg")) // 1024
    print(len(nums), "cases,", kb, "KB of sheets")


main()
