#!/usr/bin/env bash
# Validate the SurgeryCraft content pack with a ClinicalCraft checkout:
#   1. the generated content up to date (tools/content-gen/build.py --check: the catalog, room templates and facility
#      are what the generator writes, with this ClinicalCraft's built-in catalogs), then `clinicalcraft facilities
#      validate --all` with the pack in contentDirs (schemas, compiled facility, room templates, catalogs, overlaps,
#      levels/connectors/zones, case capability gaps);
#   2. the navigation & zoning test — the theatre teams' posts reachable and clear of the doorways, of the wall devices
#      the learner works and of each other, a full sterile team within reach of OR 7's and OR 5's tables
#      (tools/navcheck.test.ts) —, the operating-room interaction test — the wound during the
#      operation the surgeons' to check (tools/orflow.test.ts) — and the thoracoscopy test — the thoracic theatre's
#      rules on a patient in OR 5, the whole sequence on the training station in the simulation OR, the faculty by the
#      controls of their positions (tools/thoracoscopy.test.ts; docs/THORACOSCOPY.md) — on ClinicalCraft's world model;
#   3. the project skills (.clinicalcraft/skills) and "pass me …" in an embodied session (tools/skills.test.ts);
#   4. every equipment type has a model, and every model (content/assets/models) is checked against its catalog
#      reference: `clinicalcraft assets inspect --type` (licence, use status, pinned hash, size against the footprint,
#      and the training station's layers against the looks of its steps; docs/MODELS.md); the training station's model
#      was built round the body the world draws on its table (tools/figure-fit.mts --check: the measurements on file
#      are the pinned figure kit's);
#   5. Case 126 (content/cases/cmcr-1654623): case.json and evidence.json up to date (tools/case-gen/build_case_1654623.py
#      --check), `cases validate --strict`, `cases verify` (reference path, utterance corpus),
#      the anatomy asset (tools/blender/verify_anatomy_1654623.py), the case's fidelity, safety and variant scenarios
#      (tools/case126.test.ts; docs/CASE_126.md) and, embodied in OR 7, the operating-site check and the WHO board
#      as a view of the case record, holds, the way into the operation, navigation, carts, roles and teaching corrections
#      (tools/case126-theatre.test.ts), the release acceptance run end to end (tools/case126-acceptance.test.ts), and the
#      care team working on its own — the
#      two-nurse needle-holder handoff and its perturbations, save/restore mid-handoff (tools/case126-team.test.ts) —
#      and one count record by swab identity that the field, the board, the RF wand, the Sign Out, the team and the
#      score agree on, a reload before the operation and the headless autopilot (tools/case126-count.test.ts) — and
#      investigations beyond the published case: no historical ECG, a new one ordered, fetched by the circulating
#      nurse, recorded, reported (simulated) and reviewed by the anaesthetist (tools/case126-studies.test.ts) — and the
#      first release scenario: the ECG before induction, the assistant surgeon taking the neck grasper with its
#      traction, a save and resume midway, the traction falling when the assistant leaves the table
#      (tools/case126-release.test.ts) — and staff working on their own: the ECG's work and the responsible
#      anaesthetist answering a hypotension alarm on the staff's own clock (tools/case126-staff.test.ts) — and the
#      final acceptance scenario in one session, from the pre-operative ECG to the conversion (tools/case126-final.test.ts)
#      — and every character's own role: positions, role cards, model-driven team members (tools/case126-characters.test.ts)
#      — and the learner's places in the care team: the first assistant, the second assistant (three surgeons) and the
#      scrub nurse while the stand-in surgeon operates, the places offered and refused, each place's rubric items
#      crediting the place's own part (tools/case126-seats.test.ts);
#   6. the operative benchmark suite of Case 126 (content/operative/case126-v1): generated files up to date
#      (tools/operative/build_suite_case126.py --check), then `clinicalcraft bench operative` with the reference and
#      scripted-llm agents, both at 100 % with no hidden-state leak.
#   7. the team benchmark of Case 126 (`clinicalcraft bench team`): every team scenario passes against its `expect`;
#      then by place (`--seat`): the first assistant's and the scrub nurse's with the needle holder, the second
#      assistant's with three surgeons and a correct count — each at 100 % with the operation closed.
#   8. the perioperative SOP cases (dataset items 061–150 but 126; docs/SOP.md): generated files up to date
#      (tools/case-gen/sop/build_sop_cases.py --check), `cases validate --strict` and `cases verify` of every one, and
#      the collection test (tools/sop-cases.test.ts): the protocol, the route through the hospital and the grounding
#      labels of every case, and every case run in the world on the headless autopilot to 100 % with safety clear
#      and the safety outcome passed.
#   0. first, the regression list (tools/regressions.tsv): every fixed interaction failure keeps its test.
# CI (.github/workflows/integration.yml) runs this against the ClinicalCraft revision pinned in tools/clinicalcraft.rev.
# Usage: tools/check.sh [path/to/ClinicalCraft]   (default: ../ClinicalCraft next to this repository)
# Nothing is left behind in the ClinicalCraft checkout.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
PACK="$(cd "$HERE/../content" && pwd)"
CC="$(cd "${1:-$HERE/../../ClinicalCraft}" && pwd)"
TEST="$CC/packages/world/src/zz-surgerycraft-nav.test.ts"
FLOW="$CC/packages/world/src/zz-surgerycraft-orflow.test.ts"
VATS="$CC/packages/world/src/zz-surgerycraft-thoracoscopy.test.ts"
SKILLS="$CC/packages/agent/src/zz-surgerycraft-skills.test.ts"
SOPCASES="$CC/packages/agent/src/zz-surgerycraft-sop-cases.test.ts"
SOPSAFETY="$CC/packages/core/src/zz-surgerycraft-sop-safety.test.ts"
CASE126="$CC/packages/core/src/zz-surgerycraft-case126.test.ts"
THEATRE="$CC/packages/agent/src/zz-surgerycraft-case126-theatre.test.ts"
TEAM="$CC/packages/agent/src/zz-surgerycraft-case126-team.test.ts"
COUNTREC="$CC/packages/agent/src/zz-surgerycraft-case126-count.test.ts"
ACCEPT="$CC/packages/agent/src/zz-surgerycraft-case126-acceptance.test.ts"
STUDIES="$CC/packages/agent/src/zz-surgerycraft-case126-studies.test.ts"
RELEASE="$CC/packages/agent/src/zz-surgerycraft-case126-release.test.ts"
STAFF="$CC/packages/agent/src/zz-surgerycraft-case126-staff.test.ts"
FINAL="$CC/packages/agent/src/zz-surgerycraft-case126-final.test.ts"
CHARS="$CC/packages/agent/src/zz-surgerycraft-case126-characters.test.ts"
SEATS="$CC/packages/agent/src/zz-surgerycraft-case126-seats.test.ts"
ROOT="$(cd "$HERE/.." && pwd)"
SETTINGS_HOME="$(mktemp -d)"
trap 'rm -rf "$SETTINGS_HOME"; rm -f "$TEST" "$FLOW" "$VATS" "$SKILLS" "$CASE126" "$THEATRE" "$TEAM" "$COUNTREC" "$ACCEPT" "$STUDIES" "$RELEASE" "$STAFF" "$FINAL" "$CHARS" "$SEATS" "$SOPCASES" "$SOPSAFETY"' EXIT
printf '{"contentDirs": ["%s"]}\n' "$PACK" > "$SETTINGS_HOME/settings.json"

echo "== regression list (tools/regressions.tsv): every listed test present"
python3 -I "$HERE/check-regressions.py"

echo "== generated content up to date (tools/content-gen/build.py --check)"
# every content file is generated: a hand edit of the catalog, a room template or the facility fails here
CLINICALCRAFT_DIR="$CC" python3 "$HERE/content-gen/build.py" --check

echo "== facilities validate (ClinicalCraft at $CC)"
(cd "$CC" && CLINICALCRAFT_HOME="$SETTINGS_HOME" npm run -s cc -- facilities validate --all)

echo "== navigation & zoning, operating-room interactions, thoracoscopy"
cp "$HERE/navcheck.test.ts" "$TEST"
cp "$HERE/orflow.test.ts" "$FLOW"
cp "$HERE/thoracoscopy.test.ts" "$VATS"
(cd "$CC" && SURGERYCRAFT_CONTENT="$PACK" npx vitest run "packages/world/src/zz-surgerycraft-nav.test.ts" "packages/world/src/zz-surgerycraft-orflow.test.ts" "packages/world/src/zz-surgerycraft-thoracoscopy.test.ts")

echo "== project skills and the OR team in a session"
cp "$HERE/skills.test.ts" "$SKILLS"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-skills.test.ts")

echo "== the body of the training station as the pinned figure kit draws it (tools/figure-fit.mts --check)"
# the station's model is built round a body the world draws (its `manikin`): the measurements it was built from
# must be what this ClinicalCraft's figures are (docs/THORACOSCOPY.md "The body on the table")
(cd "$CC" && npx tsx --conditions=source "$HERE/figure-fit.mts" "$ROOT" --check)

echo "== equipment models against their catalog references"
# every equipment type of the pack is drawn as a model (docs/MODELS.md): a new type gets one before it ships
python3 -I -c 'import json, pathlib, sys
pack = pathlib.Path(sys.argv[1])
types = json.loads((pack / "catalogs" / "surgerycraft-or.json").read_text(encoding="utf-8"))["equipment"]
missing = [e["id"] for e in types if not e.get("model") or not (pack / "assets" / e["model"]["uri"]).is_file()]
if missing:
    sys.exit("equipment types without a model (tools/blender/build.py, then tools/content-gen/build.py): " + ", ".join(missing))
print("every one of the %d equipment types has a model" % len(types))' "$PACK"
for glb in "$PACK"/assets/models/*.glb; do
  id="$(basename "$glb" .glb)"
  (cd "$CC" && CLINICALCRAFT_HOME="$SETTINGS_HOME" npm run -s cc -- assets inspect "$glb" --type "$id" --lang en --json) \
    | python3 -c 'import json, sys
r = json.load(sys.stdin)
print("%s: %d triangles, %d B" % (r["type"], r["counts"]["triangles"], r["bytes"]))
for i in r["issues"]:
    if i["severity"] != "info":
        print("    %s %s: %s" % (i["severity"], i["code"], i["message"]))'
done

echo "== Case 126: generated files up to date, validate, verify, anatomy, fidelity and safety scenarios"
python3 "$HERE/case-gen/build_case_1654623.py" --check
(cd "$CC" && CLINICALCRAFT_HOME="$SETTINGS_HOME" npm run -s cc -- cases validate "$PACK/cases/cmcr-1654623/case.json" --strict)
(cd "$CC" && CLINICALCRAFT_HOME="$SETTINGS_HOME" npm run -s cc -- cases verify cmcr-1654623)
python3 "$HERE/blender/verify_anatomy_1654623.py"
cp "$HERE/case126.test.ts" "$CASE126"
(cd "$CC" && SURGERYCRAFT_CONTENT="$PACK" npx vitest run "packages/core/src/zz-surgerycraft-case126.test.ts")
# in OR 7, embodied: the operation only at the table (re-checked after an approval wait), the WHO board = the record
cp "$HERE/case126-theatre.test.ts" "$THEATRE"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-case126-theatre.test.ts")
# release acceptance, end to end in OR 7: history → monitor → hold → Sign In → release → induction → reload → the board's
# Time Out → the field → counts → the board's Sign Out → recovery handover; record, board and score agree
cp "$HERE/case126-acceptance.test.ts" "$ACCEPT"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-case126-acceptance.test.ts")
# the care team of OR 7 on its own (ClinicalCraft docs/TEAM.md): request → read-back → find → hand over → verify
cp "$HERE/case126-team.test.ts" "$TEAM"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-case126-team.test.ts")
# one count record by swab identity: the field, the board, the RF wand, the Sign Out, the team and the score agree;
# the scenario survives a reload before the operation; the headless autopilot works it (tools/case126-count.test.ts)
cp "$HERE/case126-count.test.ts" "$COUNTREC"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-case126-count.test.ts")
# investigations beyond the published case (ClinicalCraft docs/STUDIES.md): retrieve vs order, the nurse fetches the
# mobile ECG machine, the simulated report, the anaesthetist's review, save/reload/language (tools/case126-studies.test.ts)
cp "$HERE/case126-studies.test.ts" "$STUDIES"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-case126-studies.test.ts")
# the first release scenario (the engineering recommendations): ECG before induction, the assistant's traction, a
# save and resume midway, the window closing when the assistant leaves the table (tools/case126-release.test.ts)
cp "$HERE/case126-release.test.ts" "$RELEASE"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-case126-release.test.ts")
# staff working on their own (ClinicalCraft docs/TEAM.md §5): the ECG's work and an alarm answered on the staff's own
# clock (`staff_step`), with no act of the learner in between; role states that agree after a reload
# (tools/case126-staff.test.ts)
cp "$HERE/case126-staff.test.ts" "$STAFF"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-case126-staff.test.ts")
# the final acceptance scenario, one session: pre-operative ECG → anaesthesia relief → traction loss → playback
# integrity (a refused cholangiogram and six rapid steps, each a frame of the one operative playback) → save and
# resume → conversion (tools/case126-final.test.ts)
cp "$HERE/case126-final.test.ts" "$FINAL"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-case126-final.test.ts")
# every character has a role of its own (ClinicalCraft docs/CHARACTERS.md): each member of staff's position and role
# card; with `characters.engine: "llm"` the nurses' moves decided by their models, grounded (tools/case126-characters.test.ts)
cp "$HERE/case126-characters.test.ts" "$CHARS"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-case126-characters.test.ts")
# the learner's places in the care team (ClinicalCraft docs/TEAM.md §1): the first assistant, the second assistant
# (three surgeons) and the scrub nurse while the stand-in surgeon operates; the places offered and refused; each
# place's rubric items crediting the place's own part (tools/case126-seats.test.ts)
cp "$HERE/case126-seats.test.ts" "$SEATS"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-case126-seats.test.ts")

echo "== Case 126: operative benchmark suite (reference and scripted-llm must be 100 %)"
python3 "$HERE/operative/build_suite_case126.py" --check
OUT="$(mktemp -d)"
trap 'rm -rf "$SETTINGS_HOME" "$OUT"; rm -f "$TEST" "$FLOW" "$VATS" "$SKILLS" "$CASE126" "$THEATRE" "$TEAM" "$COUNTREC" "$ACCEPT" "$STUDIES" "$RELEASE" "$STAFF" "$FINAL" "$CHARS" "$SEATS" "$SOPCASES" "$SOPSAFETY"' EXIT
for agent in reference scripted-llm; do
  (cd "$CC" && CLINICALCRAFT_HOME="$SETTINGS_HOME" npm run -s cc -- bench operative --suite case126-v1 --agent "$agent" --seeds 1-8 --out "$OUT/$agent" --lang en 2>/dev/null)
done

echo "== Case 126: team benchmark (every team scenario must pass)"
(cd "$CC" && CLINICALCRAFT_HOME="$SETTINGS_HOME" npm run -s cc -- bench team --case cmcr-1654623 --out "$OUT/team" --lang en)

echo "== Case 126: team benchmark by place (each run at 100 % with the operation closed)"
# seat:line-up:scenario — the place's own policy plays it while the stand-in surgeon operates
for run in "first-assistant::needle-holder" "scrub-nurse::needle-holder" "second-assistant:three-surgeons:count-correct"; do
  IFS=: read -r seat lineup scenario <<< "$run"
  (cd "$CC" && CLINICALCRAFT_HOME="$SETTINGS_HOME" npm run -s cc -- bench team --case cmcr-1654623 --seat "$seat" ${lineup:+--lineup "$lineup"} --scenario "$scenario" --out "$OUT/seat-$seat" --lang en)
  python3 -I - "$OUT/seat-$seat/team-report.json" <<'PY'
import json, sys
report = json.load(open(sys.argv[1], encoding="utf-8"))
runs = report["runs"]
closed = [r for r in runs if r["operation"]["closed"]]
print(f"{report['seat']}: {report['passed']} of {report['total']} passed, the operation closed in {len(closed)}")
sys.exit(0 if runs and not report["skipped"] and report["passed"] == report["total"] == len(closed) == len(runs) else 1)
PY
done

echo "== SOP cases (dataset items 061–150): generated, validated, verified, the protocol and the world"
python3 "$HERE/case-gen/sop/build_sop_cases.py" --check
mapfile -t SOP_IDS < <(python3 -I -c 'import json, pathlib, sys
for f in sorted(pathlib.Path(sys.argv[1]).glob("*/case.json")):
    c = json.loads(f.read_text(encoding="utf-8"))
    if (c.get("extensions") or {}).get("collection") == "surgerycraft-sop":
        print(c["id"])' "$PACK/cases")
echo "${#SOP_IDS[@]} SOP cases"
SOP_FILES=()
for id in "${SOP_IDS[@]}"; do SOP_FILES+=("$PACK/cases/$id/case.json"); done
(cd "$CC" && CLINICALCRAFT_HOME="$SETTINGS_HOME" npm run -s cc -- cases validate --strict --quiet "${SOP_FILES[@]}")
(cd "$CC" && CLINICALCRAFT_HOME="$SETTINGS_HOME" npm run -s cc -- cases verify --quiet "${SOP_IDS[@]}")
cp "$HERE/sop-cases.test.ts" "$SOPCASES"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-sop-cases.test.ts")

# Adverse paths and retry behavior; F02 remains explicitly TODO pending policy review.
cp "$HERE/sop-safety.test.ts" "$SOPSAFETY"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/core/src/zz-surgerycraft-sop-safety.test.ts")
