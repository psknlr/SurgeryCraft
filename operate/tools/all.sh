#!/bin/sh
# Every case played by the simulated hand, four at a time: sh tools/all.sh [num…]  → one line each, and what went wrong
cd "$(dirname "$0")/.."; [ $# -gt 0 ] || set -- $(ls src/cases | sed -n 's/^c0*\([0-9]*\)\.ts$/\1/p' | sort -n)
printf '%s\n' "$@" | xargs -P 4 -I N sh -c 'timeout 170 node --experimental-transform-types --no-warnings tools/hand.ts N 2>&1 | grep -E "^==|!|rror" | head -6'
