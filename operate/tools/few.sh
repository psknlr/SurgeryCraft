#!/bin/sh
# Pictures after the given goals (0 = the start), in one run: sh tools/few.sh 61 0 4 9 20  → /tmp/shots/61.jpg   (W, H size; T tiling)
cd "$(dirname "$0")/.."; n=$1; shift; d=/tmp/shots/$n; mkdir -p $d; rm -f $d/*.png
sh tools/slot.sh timeout 170 xvfb-run -a node --experimental-transform-types --no-warnings tools/film.ts $n $d ${W:-760} ${H:-520} "$@" 2>&1 | head -40
montage $d/*.png -tile ${T:-2x} -geometry +4+4 -quality 88 /tmp/shots/$n.jpg && echo /tmp/shots/$n.jpg
