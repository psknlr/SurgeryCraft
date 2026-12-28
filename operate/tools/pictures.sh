#!/bin/sh
# Four moments of every case, rendered and tiled into the sheets the menu shows.
# Usage: sh tools/pictures.sh [case numbers]   (default: every case that has a file)
# Frames land in $FRAMES (default /tmp/operate-frames); the sheets and page/pictures.json are written by tools/sheets.py.
# Needs the offscreen GL build (sh offscreen/build.sh), xvfb-run and Pillow. About 4 s a case, four at a time.
set -e
HERE="$(cd "$(dirname "$0")/.." && pwd)"
FRAMES="${FRAMES:-/tmp/operate-frames}"
NODE="node --experimental-transform-types --no-warnings"
cd "$HERE"
mkdir -p "$FRAMES"

# Each case: its goal count, then the four goals to stop at.
$NODE tools/goals.ts "$@" | awk '{ n = $2; printf "%s", $1; for (f = 28; f <= 66; f += 12) { k = int(n * f / 100 + 0.5); printf " %d", k < 1 ? 1 : k } print "" }' > "$FRAMES/keys.txt"

cat > "$FRAMES/one.sh" <<'EOF'
n=$1; shift; d="$FRAMES/t$n"; mkdir -p "$d"; rm -f "$d"/*
cd "$HERE" && timeout 300 xvfb-run -a node --experimental-transform-types --no-warnings tools/film.ts "$n" "$d" 720 480 "$@" > "$d/log" 2> "$d/err"
EOF
HERE="$HERE" FRAMES="$FRAMES" xargs -P 4 -L 1 sh "$FRAMES/one.sh" < "$FRAMES/keys.txt"
python3 tools/sheets.py "$FRAMES"
