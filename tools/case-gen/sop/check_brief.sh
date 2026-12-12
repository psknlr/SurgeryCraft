#!/usr/bin/env bash
# Check SOP cases built from their briefs, against a ClinicalCraft checkout (the pinned revision: tools/clinicalcraft.rev):
#   1. generate content/cases/cmcr-<articleId>/ from tools/case-gen/sop/briefs/<nnn>.json;
#   2. `cases validate --strict` (schema, integrity, content-standard lints);
#   3. `cases verify` (the reference path completes every objective at 100 %, the utterance corpus);
#   4. the case in the 3D hospital: `exec --embodied --autopilot` in the IMPF Surgery Hospital — the patient goes from
#      the pre-operative holding bay to OR 7 and on to the PACU, the WHO board and the count board are worked, and the
#      run must finish at 100 % with a clear safety verdict and the safety outcome passed.
# Usage: tools/case-gen/sop/check_brief.sh [-C path/to/ClinicalCraft] 061 062 …   (no numbers: every brief)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../../.." && pwd)"
CC="$ROOT/../ClinicalCraft"
if [ "${1:-}" = "-C" ]; then CC="$2"; shift 2; fi
CC="$(cd "$CC" && pwd)"
NUMS=("$@")
if [ ${#NUMS[@]} -eq 0 ]; then
  mapfile -t NUMS < <(ls "$HERE/briefs" | sed -n 's/^\([0-9][0-9][0-9]\)\.json$/\1/p')
fi
HOME_DIR="$(mktemp -d)"
trap 'rm -rf "$HOME_DIR"' EXIT
printf '{"contentDirs": ["%s"]}\n' "$ROOT/content" > "$HOME_DIR/settings.json"
export CLINICALCRAFT_HOME="$HOME_DIR"
fail=0
for n in "${NUMS[@]}"; do
  python3 "$HERE/build_sop_cases.py" "$n" >/dev/null
  id="cmcr-$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["articleId"])' "$HERE/briefs/$n.json")"
  file="$ROOT/content/cases/$id/case.json"
  echo "== $n $id"
  if ! (cd "$CC" && npm run -s cc -- cases validate "$file" --strict); then fail=1; continue; fi
  if ! (cd "$CC" && npm run -s cc -- cases verify "$id"); then fail=1; continue; fi
  out="$(cd "$CC" && timeout 300 npm run -s cc -- exec --case "$id" --embodied --autopilot --approval bypass --provider offline \
    --output-format json --facility impf-surgery-hospital 2>&1 || true)"
  if ! printf '%s' "$out" | python3 -c '
import json, sys
text = sys.stdin.read()
try:
    d = json.loads(text[text.index("{"):])
except Exception:
    print("   in-world run: no result —", text[-400:]); sys.exit(1)
r = d.get("assessment", {}).get("report", {})
pct = r.get("score", {}).get("percent"); verdict = r.get("safety", {}).get("verdict"); passed = r.get("safety", {}).get("passed")
missed = [x["id"] for x in r.get("rubric", []) if x.get("met") is False]
done = d.get("completed")
print(f"   in-world run: {pct} %, safety {verdict}, passed {passed}, completed {done}" + (f", missed {missed}" if missed else ""))
sys.exit(0 if d.get("completed") and pct == 100 and verdict in ("clear", None) and passed is True else 1)
'; then fail=1; fi
done
exit $fail
