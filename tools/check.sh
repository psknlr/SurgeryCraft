#!/usr/bin/env bash
# Validate the SurgeryCraft content pack with a ClinicalCraft checkout:
#   1. `clinicalcraft facilities validate --all` with the pack in contentDirs (schemas, compiled facility,
#      room templates, catalogs, overlaps, levels/connectors/zones, case capability gaps);
#   2. the navigation & zoning test (tools/navcheck.test.ts), the operating-room interaction test
#      (tools/orflow.test.ts) and the thoracoscopy test — the thoracic theatre's rules on a patient in OR 5, the whole
#      sequence on the training station in the simulation OR (tools/thoracoscopy.test.ts; docs/THORACOSCOPY.md) — on
#      ClinicalCraft's world model;
#   3. the project skills (.clinicalcraft/skills) and "pass me …" in an embodied session (tools/skills.test.ts);
#   4. every equipment type has a model, and every model (content/assets/models) is checked against its catalog
#      reference: `clinicalcraft assets inspect --type` (licence, use status, pinned hash, size against the footprint,
#      and the training station's layers against the looks of its steps; docs/MODELS.md); the training station's model
#      was built round the body the world draws on its table (tools/figure-fit.mts --check: the measurements on file
#      are the pinned figure kit's);
#   5. Case 126 (content/cases/cmcr-1654623): `cases validate --strict`, `cases verify` (reference path, utterance corpus),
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
#      — and from the operating table to the recovery bed (the 2026-11-12 audit): speech that follows waking and
#      extubation, never a checklist step or a room; the handover given at a recovery bed, in person, to the recovery
#      nurse; an awake and an intubated transfer through an agent's tools and the learner's own actions
#      (tools/case126-recovery.test.ts) — and the operative site verified before the Sign In (2.7.0, the audit's team
#      assessment): the mark against the plan, a discrepancy detected, the induction held, the evidence verified, the
#      site marked or the list corrected, the hold released on the record — in observer mode and with the learner as
#      the surgeon (tools/case126-site.test.ts) — and the thoracoscopy station's release scenario, a loss of view then
#      an empty stapler, through the player's and an agent's interface (tools/thoracoscopy-release.test.ts);
#   6. the operative benchmark suite of Case 126 (content/operative/case126-v1): generated files up to date
#      (tools/operative/build_suite_case126.py --check), then `clinicalcraft bench operative` with the reference and
#      scripted-llm agents, both at 100 % with no hidden-state leak.
#   7. the team benchmark of Case 126 (`clinicalcraft bench team`): every team scenario passes against its `expect`.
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
RECOVERY="$CC/packages/agent/src/zz-surgerycraft-case126-recovery.test.ts"
SITE="$CC/packages/agent/src/zz-surgerycraft-case126-site.test.ts"
VATSREL="$CC/packages/agent/src/zz-surgerycraft-thoracoscopy-release.test.ts"
VATSSCN="$CC/packages/agent/src/zz-surgerycraft-thoracoscopy-scenarios.test.ts"
ROOT="$(cd "$HERE/.." && pwd)"
SETTINGS_HOME="$(mktemp -d)"
trap 'rm -rf "$SETTINGS_HOME"; rm -f "$TEST" "$FLOW" "$VATS" "$SKILLS" "$CASE126" "$THEATRE" "$TEAM" "$COUNTREC" "$ACCEPT" "$STUDIES" "$RELEASE" "$STAFF" "$FINAL" "$CHARS" "$RECOVERY" "$SITE" "$VATSREL" "$VATSSCN"' EXIT
printf '{"contentDirs": ["%s"]}\n' "$PACK" > "$SETTINGS_HOME/settings.json"

echo "== regression list (tools/regressions.tsv): every listed test present"
python3 -I "$HERE/check-regressions.py"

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

echo "== Case 126: validate, verify, anatomy, fidelity and safety scenarios"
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
# from the operating table to the recovery bed (the 2026-11-12 audit): speech follows waking and extubation; the
# handover at a recovery bed, in person; the release scenario, awake and intubated (tools/case126-recovery.test.ts)
cp "$HERE/case126-recovery.test.ts" "$RECOVERY"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-case126-recovery.test.ts")
# the operative site before the Sign In (2.7.0; ClinicalCraft docs/TEAM.md §4.5): the mark against the plan, and a
# discrepancy seen through by the team — who detected, who paused, who verified, what justified resuming
# (tools/case126-site.test.ts)
cp "$HERE/case126-site.test.ts" "$SITE"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-case126-site.test.ts")
# the thoracoscopy station's release scenario through the player's and an agent's interface (tools/thoracoscopy-release.test.ts)
cp "$HERE/thoracoscopy-release.test.ts" "$VATSREL"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-thoracoscopy-release.test.ts")
# when the drill goes wrong (the audit's next assessments): a run's hidden scenario — a leak test with two outcomes, a
# bleed with the team's response, each member's own step asked of them and marked — through the player's and an
# agent's interface (tools/thoracoscopy-scenarios.test.ts)
cp "$HERE/thoracoscopy-scenarios.test.ts" "$VATSSCN"
(cd "$CC" && SURGERYCRAFT_ROOT="$ROOT" npx vitest run "packages/agent/src/zz-surgerycraft-thoracoscopy-scenarios.test.ts")

echo "== Case 126: operative benchmark suite (reference and scripted-llm must be 100 %)"
python3 "$HERE/operative/build_suite_case126.py" --check
OUT="$(mktemp -d)"
trap 'rm -rf "$SETTINGS_HOME" "$OUT"; rm -f "$TEST" "$FLOW" "$VATS" "$SKILLS" "$CASE126" "$THEATRE" "$TEAM" "$COUNTREC" "$ACCEPT" "$STUDIES" "$RELEASE" "$STAFF" "$FINAL" "$CHARS" "$RECOVERY" "$SITE" "$VATSREL" "$VATSSCN"' EXIT
for agent in reference scripted-llm; do
  (cd "$CC" && CLINICALCRAFT_HOME="$SETTINGS_HOME" npm run -s cc -- bench operative --suite case126-v1 --agent "$agent" --seeds 1-8 --out "$OUT/$agent" --lang en 2>/dev/null)
done

echo "== Case 126: team benchmark (every team scenario must pass)"
(cd "$CC" && CLINICALCRAFT_HOME="$SETTINGS_HOME" npm run -s cc -- bench team --case cmcr-1654623 --out "$OUT/team" --lang en)
