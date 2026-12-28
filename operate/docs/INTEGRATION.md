# Running these operations inside the game

The perioperative cases already run in ClinicalCraft: each one is a protocol whose steps the engine records as the
learner works through the hospital. This module adds the operation itself to those same cases, so that a step the
engine now records as a decision can instead be done with the hands, on tissue, and reported back.

Nothing here is wired into the engine yet. This page says what the two sides have to agree on, and what the page in
`page/` already does, so that the engine side can be written against something that works.

## What matches what

- **A case** is the dataset number, 1 to 150. `src/cases/cNNN.ts` is the operation for case `NNN`. Case 126 keeps its
  own operative field in ClinicalCraft and has no file here.
- **A step** is one of the recorded operative steps of that case. The step ids here are the ids in the briefs
  (`tools/case-gen/sop/briefs/*.json`), so they are the ids the engine already uses. They match by construction:
  `src/cases/book.json` is generated from those briefs by `tools/book.py`, and a case whose step ids drifted would
  fail to build.
- **A goal** is one thing the hands do inside a step: a cut, a clip, a stitch, a reading. Goals are this module's own.
  The engine does not need to know them.

## The contract

The host creates a `Theatre` for a case, shows it in a canvas, and listens:

```ts
const t = new Theatre(caseOf(op));   // src/core/theatre.ts, op from src/cases/cNNN.ts
t.onStep = (id) => host.send({ type: "intervene", interventionId: id });
```

`onStep` fires once, when every goal of that step has been met, with the recorded step's id. The host treats it as
the learner having carried out that intervention, exactly as it would treat the decision it records today. Nothing
else crosses the boundary: the field, the blood and the body stay on this side, and the engine's record stays on its.

Three more things the host may want to read, all on the `Theatre`:

- `t.tally` — what went well and what went wrong, by name, for the debrief.
- `t.body.bled` — blood lost in millilitres, visible and scripted together.
- `t.over` — every step done.

A host that wants to drive the other way (the engine advances the case, the operation follows) can call `t.finish()`
to complete the current step without the hands.

## Loading a case

Case modules register their anatomy, instruments and implants by name when they are imported. The names are shared
across groups of operations, so two cases can register the same name for different things. The page therefore clears
the registries and re-imports the case's modules each time a case is opened (`scCase` in `tools/bundle.py`; the
registries and their `resetTissues` and `resetTools` in `src/core`, `resetProps` in `src/view/props.ts`). An engine that loads cases as ES
modules has to do the same, or the names have to be made unique per file first. This is the one thing that will bite
whoever wires it up.

## What the engine does not have to do

- No npm dependency: the renderer is WebGL2 written here, and the simulation is plain TypeScript.
- No assets: every anatomy is built from shapes in code. No patient image, scan or figure from a paper is used.
- No change to Case 126, whose operative field and tests stay as they are.

## What is still open

- A clinician has reviewed none of it. Every case lists what it supplies where the report is silent
  (`synthetic` in the case file, gathered into `page/review.json`), and each is rated against Case 126 in
  `src/cases/notes/cNNN.json`. Those ratings are the author's own.
- The ratings average 8.7 for hand work, 8.2 for lifelikeness and 7.3 for body and physics, against Case 126 at 10.
- Performance is measured only in a headless browser here. Frame rate on ordinary hardware is unmeasured.
