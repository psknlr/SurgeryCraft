#!/bin/sh
# Plays a case with a simulated hand: sh tools/hand.sh 61 [trace=1]   (LIM seconds, TAIL lines)
cd "$(dirname "$0")/.." && sh tools/slot.sh timeout ${LIM:-100} node --experimental-transform-types --no-warnings tools/hand.ts "$@" 2>&1 | tail -${TAIL:-60}
