#!/usr/bin/env bash
# Reproduce every number of the paper (docs/paper/): the computational experiments on Case 126
# (tools/experiments/paper-experiments.mts) and the pack's own benchmarks, against a ClinicalCraft checkout at the
# revision pinned in tools/clinicalcraft.rev.
#   tools/experiments/run.sh [path/to/ClinicalCraft]   (default: ../ClinicalCraft next to this repository)
# Writes docs/paper/data/: experiments.json, operative-{reference,scripted-llm}.json, team.json, versions.json.
# Nothing is left behind in the ClinicalCraft checkout.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
PACK="$ROOT/content"
CC="$(cd "${1:-$ROOT/../ClinicalCraft}" && pwd)"
DATA="$ROOT/docs/paper/data"
mkdir -p "$DATA"
PIN="$(grep -v '^#' "$ROOT/tools/clinicalcraft.rev" | head -1 | tr -d '[:space:]')"
ENGINE_REV="$(git -C "$CC" rev-parse HEAD)"
PACK_REV="$(git -C "$ROOT" rev-parse HEAD)"
if [ "$ENGINE_REV" != "$PIN" ]; then
  echo "warning: ClinicalCraft is at $ENGINE_REV, the pack pins $PIN" >&2
fi
SETTINGS_HOME="$(mktemp -d)"
HARNESS="$CC/zz-surgerycraft-paper.mts"
OUT="$(mktemp -d)"
trap 'rm -rf "$SETTINGS_HOME" "$OUT"; rm -f "$HARNESS"' EXIT
printf '{"contentDirs": ["%s"]}\n' "$PACK" > "$SETTINGS_HOME/settings.json"

echo "== computational experiments (engine $ENGINE_REV, pack $PACK_REV)"
cp "$HERE/paper-experiments.mts" "$HARNESS"
(cd "$CC" && SURGERYCRAFT_CONTENT="$PACK" ENGINE_REV="$ENGINE_REV" PACK_REV="$PACK_REV" \
  npx tsx --conditions=source "$HARNESS" "$DATA/experiments.json")
rm -f "$HARNESS"   # out of the checkout before the benchmarks, whose reports record whether it is clean

echo "== operative benchmark (reference and scripted-llm, seeds 1-8)"
for agent in reference scripted-llm; do
  (cd "$CC" && CLINICALCRAFT_HOME="$SETTINGS_HOME" npm run -s cc -- bench operative --suite case126-v1 --agent "$agent" \
    --seeds 1-8 --out "$OUT/$agent" --lang en > "$OUT/$agent.log" 2>&1) || { cat "$OUT/$agent.log"; exit 1; }
  cp "$OUT/$agent/operative-report.json" "$DATA/operative-$agent.json"
  tail -3 "$OUT/$agent.log"
done

echo "== team benchmark (Case 126)"
(cd "$CC" && CLINICALCRAFT_HOME="$SETTINGS_HOME" npm run -s cc -- bench team --case cmcr-1654623 --out "$OUT/team" --lang en)
cp "$OUT/team/team-report.json" "$DATA/team.json"

python3 -I - "$DATA/versions.json" "$ENGINE_REV" "$PIN" "$PACK_REV" "$(node --version)" <<'EOF'
import json, sys, platform, datetime
out, engine, pin, pack, node = sys.argv[1:6]
json.dump({"engine": engine, "enginePinned": pin, "pack": pack, "node": node, "platform": platform.platform(),
           "generated": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")}, open(out, "w"), indent=2)
EOF
echo "wrote $DATA"
