#!/bin/sh
# Compiles the operations into a folder that can be opened or published as it is: sh tools/build.sh [out]
# The menu pictures (page/p*.jpg) come from tools/pictures.sh; the page works without them.
cd "$(dirname "$0")/.." && out="${1:-${TMPDIR:-/tmp}/operate-page}" && mkdir -p "$out" && js="$(mktemp -d)" &&
tsc -p . --noEmit false --rootDir src --outDir "$js" --module commonjs --rewriteRelativeImportExtensions &&
python3 tools/bundle.py "$js" "$out" && cp page/index.html page/page.css page/theatre.css page/manifest.json page/review.json src/cases/book.json "$out/"
cp page/pictures.json page/p*.jpg "$out/" 2>/dev/null || echo "no menu pictures yet (tools/pictures.sh makes them)"
ls -la "$out"
