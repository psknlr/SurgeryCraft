# Writing an operation

The bar is ClinicalCraft's Case 126: every recorded step done by hand, tissue that looks and yields like tissue, a body that answers. One operation is one file, `src/cases/cNNN.ts`, calling `op({...})`; anatomy shared by a group goes in one file of its own, `src/fields/<group>.ts`.

## Look at these first (they are the pattern; copy their shape, not their numbers)

| kind of view | case | shared anatomy |
|---|---|---|
| open, limb joint, bone, implants, joint that bends | `c061.ts` | `knee.ts`, `pocket.ts` (`bed`: skin, fat, fascia, muscle with a wound; `over`: camera; `pouch`) |
| open belly: skin first, then the depth inside a ring retractor, then skin again | `c047.ts` | `belly.ts` (`belly`, `rim`, `skinOf`), `parts.ts` (`bowel`, `colon`, `loops`, `web`, `fatty`, `cavity`) |
| keyhole | `c121.ts` | `ports.ts` (`wall`, `enter(count)`, `leave(count)`), `parts.ts` |
| X-ray screen, with a skin field for the pocket or puncture | `c037.ts` | `fluoro.ts` (`chest`, `spine`, `ribs`, `heart`, `vessel`, `along`), `pocket.ts` |
| inside a tube, down a flexible or rigid scope | `c006.ts` | `lumen.ts` (`hollow`, `polyp`, `down`) |
| operating microscope | `c084.ts` | `eye.ts` |
| back: vertebrae, dura, roots, screws, microscope or tube | `c049.ts`, `c002.ts` | `spine.ts` |
| keyhole abdomen and pelvis, many organs | `c040.ts`, `c108.ts` | `lap.ts` (read its header) |
| catheters, valves, dye that washes out, groin and wrist punctures, echo | `c034.ts`, `c064.ts` | `cath.ts` |
| open chest, heart, bypass | `c086.ts`, `c017.ts` | `heart.ts` |
| open belly, liver, pancreas, great vessels, bladder, womb | `c122.ts`, `c141.ts`, `c019.ts` | `organs.ts` |
| robotic and more keyhole | `c033.ts`, `c070.ts` | `lap2.ts` |
| arteries and veins by catheter, `dsa` subtraction | `c004.ts`, `c105.ts` | `angio.ts` |
| mouth, teeth, jaw | `c132.ts`, `c012.ts` | `mouth.ts` |
| scalp, skull, dura, brain, ear | `c149.ts`, `c144.ts`, `c046.ts` | `skull.ts` |
| stimulators, front of the spine | `c109.ts`, `c043.ts` | `neuro.ts` |
| hip, knee, shoulder | `c025.ts`, `c062.ts`, `c136.ts` | `joints.ts` |

The later cases are richer than the first ones: match those. Reuse what fits by importing it; never copy a file.

Then read `src/core/goals.ts` (every kind of hand work), `src/core/tools.ts` (instruments), the tissue names in `src/core/tissue.ts`, the `*Spec` types in `src/core/field.ts`, the shapes in `src/core/sdf.ts`, and the `case "…"` names in `src/view/props.ts` (implants and devices). `python3 tools/steps.py NUM…` prints a case's recorded steps and hazards.

## Rules of content

- Every recorded step gets at least one goal done by hand on tissue, vessel, bone or implant. `press`, `dial` and `look` only where that is what the surgeon really does (a read-back, a setting, an exploration). Typical: 12 to 30 goals. Never a step that is only `press`, unless the record's step is only a decision.
- The recorded facts are kept: side, level, sizes, order, findings, implant, blood loss, unusual anatomy, what the record says did not happen. Read the `told` text of every step closely and the source case in `../content/cases/` where you need more.
- What the record does not give and you supply goes in `synthetic: [...]` in plain words, one entry each, for clinicians to review. Base it on published technique and look the numbers up (PubMed or a web search on the operation in general terms); name what you used in the notes file (`basis`).
- Hazards: map each recorded hazard that can really happen here to structures (`hurts: ["id"]`, of volumes or tubes marked `critical`) or to notes (`notes: ["setting"]`; codes: forced, malposition, off-axis, outside, over-retract, overpressure, pain, plunge, setting, slanted, stray, too-deep, too-far, uneven-bite).
- The body: bleeding, breathing and beat are automatic. Use `t.body` for what the operation does to it: `gas(mmHg)`, `cement()`, `pressor(k,s)`, `bypass(on)`, `tourniquet`, `rhythm`, `block` (local anaesthetic; for `mode: local` inject first or it hurts), `add({id, hr?, svr?, co?, spo2?, etco2?, on, last, off})`, `end(id)`, `give(ml, blood?)`.
- Text: plain English and natural Chinese, both, for every name and `say`. No dashes as punctuation.
- Copyright and privacy: anatomy is made from scratch in code. No figures, images or passages from papers.

## How it fits together

- Units are mm. +z towards the operator, +y to the top of the picture, +x to its right. The body part is modelled in the position seen by the surgeon.
- `size` is the width of the picture at the target. Instruments, brushes and tolerances scale with it (`U = size/100`). So a goal's place must be bigger than about 3 U and structures to be handled thicker than about 1.5 U.
- Volumes: `solid` is a signed distance (negative inside); `lo`/`hi` its box; `h` the voxel edge. Keep each under about 1.2 million voxels and the case under about 4 million; building the field should stay under 3 s. A layer or part thinner than 2 voxels disappears. Thin sheets need at least 2.5 voxels.
- Layers: first match wins; `in` (a shape) or `to` (depth below the original surface). One with neither matches everything, so it goes last. For a layer laid in later (`pack`: cement, graft, clot) put it after that, and use its index. At most 8.
- `still` never yields; `critical` is reported if hurt; `loose` comes away bluntly; `moves` 0 for bone and 1 for soft; `beats` mm; `hidden` until `t.field.show(id)`.
- Tubes are vessels, ducts, nerves, bowel that will be clipped, stapled, divided: `flow` decides what leaks. `u` runs 0 to 1 along the path. `clip` on both sides, then `divide` between; closures must be within about 9 radii of the cut. A big artery opened without a clamp really bleeds.
- Slits are wounds: `path` along the surface (it is snapped on to it), `depth`, `max` how far apart they open, `in` which volumes. `open: true` for one that is there already (a join to be sewn, a chest wound). `cut`, then `open` (hook it apart), at the end `stitch`.
- Margins are cuts round something to be freed: `sep` (soft) or `saw` (bone, with `plane`), then `take`. The region is what comes away. The border must be reachable from the surface: it can only be followed from places already open.
- Regions are tissue to be taken down: `clear` (blunt) or `eat` (burr, curette, shaver, resection loop). What lies in front of the region must be gone first, or be inside the region. Leave no thin sheet between two regions.
- Props are implants, wires, stents, drains: `at` is where they end up; `place` brings it in by hand; `strike` seats; `thread` advances one with `args.along` (use `at: [0,0,0]` for those, the path is absolute); `inflate`, `deploy` for balloons and stents. `phase` runs 0 to 1. `shown: true` if there from the start.
- Joining things (bowel, vessel, tendon): hide the old ends and show a joined volume with an `open: true` slit across it, then `stitch` it, as in 047.
- After a specimen goes out: `t.toss("margin")`, `t.field.trim("tube", a, b)`, `t.field.show(id, false)`.
- More than one view: `also: { skin: () => … }`, and `in: "skin"` or `in: "main"` on the goal where the view changes.
- An open view with a wound to look into is leaned to 30 degrees off the vertical for you (`src/cases/lean.ts`). If the simulated hand then cannot reach something, give that view a smaller lean in the table there.
- `then` and `first` are for consequences, never to do the user's work.
- A thing missing: `addProp(model, (size, args, phase) => ({ parts }))` from `view/props.ts`, `addTissue(kind, like, {...})`, `addTool(id, like, en, zh, {...})`, called at the top of your anatomy file. Give every name you add a prefix of your own file (`thorax-lung`), never one that exists: `grep -rn 'addTissue(\|addProp(\|addTool(' src` shows them. Colours are linear and lit by strong lamps: keep pale tissue under about 0.7, dark metal is c 0.17 to 0.3.

- Fat: a tissue's `oil` (0 to 1) says how fatty it is, and both the look and the hands read it. Above 0.5 it is drawn as lobules in their septa, each a little dome, and it tears between them rather than cutting: a blunt stroke pulls until it gives and takes a lobule at a time, leaves strands standing, and opens small separate bleeding points; a burn browns it rather than charring it; blood beads on it instead of staining it; and where it meets something else, that border is torn at lobule scale. Set `oil` on anything that is fat (`fat`, `omentum`, `caul`, the kidney's envelope, epidural fat) and leave it at 0 for what only looks like fat (a thrombus, an atheroma, the adrenal, a node). `size` is then the lobule, in millimetres: 3 to 5 under the skin, 5 to 7 in the belly. When a blunt stroke gives, what it takes leaves the bed as a lump of its own that rides out with the instrument and then drops: nothing has to be authored for it, and nothing in a case can be done to it, because a lump is drawn but never picked.
- Layers: give a wound wall the sheets a surgeon really meets, in their real order, and stop at the one the approach stops at. Where the bone lies right under the skin (the shin, the back of the wrist, the top of the shoulder, the front of the ankle) there is no muscle belly to cut: pass `deep` to `skinOf` (`{ kind, t }` shells under the fascia, `near` to keep a shell round the wound alone) and `under` for what fills below. `hipRim` takes `deep` for the sheets below the first muscle, such as a clavipectoral fascia and the tendon under it. A tissue with `pattern: 7` is a thin fascia lying on fat: the lobules under it show through and raise it, and its own strands cross the surface.
- Known limits: at most 8 layers in a volume; only the first four slits of a field are drawn gaping (use another field for more); tubes, slits and freed pieces do not follow a volume's `pose`; `thread` only goes forward; nothing beats while `bypass` is the rhythm; blood lost in a few minutes of play is less than in life, so add what the record gives with `t.body.lose(ml)` in steps at the bloody moments; clear fluid leaking (`csf`) is drawn like thin blood, so keep such leaks short; the drape hides all tissue outside its window.
- `reduce` is judged across the picture: a piece displaced only in depth has nothing to drag. `up` matters for props with a front and a top: give it.
- Notes such as setting or outside now reach hazards mapped with `notes` by themselves.
- Shared goal makers take their own words where a case differs: `closeScalp(n, say, { galea: false })` when the case sews the galea itself, `underWater({ what })` for what lies under the water, `goIn({ spread })` for what the opened space shows, `goOut(n, { staples: true })` for skin closed with the stapler, `weanGoals({ tapes: true })` to let the caval snares go as the atrium is closed rather than at the end. A `hold` with no `reads` now says to hold until it is done, so it fits tying, sewing and holding apart.
- The numbers behind the monitor, and the published sources for each, are in `PHYSIOLOGY.md`. Read it before you change a constant in `src/core/body.ts`, `blood.ts` or `tissue.ts`: every case was tested against the present values.

## Do not

Do not edit `src/core`, `src/view`, `src/ui`, `tools` or another case's file while writing a case: several cases share them, and a change there has to be checked against all of them. If the engine is in the way, work round it for now and write down what was wrong, where, and what you would change.

## Check it (each case, every time)

1. `cd` to `operate`; `npx --no-install tsc -p .` or plain `tsc -p . | grep cNNN` must be clean for your files (others' files may be half written).
2. `sh tools/hand.sh NNN trace=1`: a simulated hand plays every goal with real pointer rays. It must end `ok`: no goal unmet, none slow, blood loss and MAP sensible for the operation, build under 3 s. If a goal is not met, the usual causes: hidden behind something, too deep, too small, the region covered, `share` too high, a tool that does not take that tissue (`takes`).
3. `sh tools/few.sh NNN 0 3 7 12` plays once and renders after those goals (about 10 to 30 s) to `/tmp/shots/NNN.jpg`. Open the picture and look hard, as a surgeon would: is it recognisably that operation, is the scale right, is anything floating, black, flat, metallic, blown white, cut off by the edge, hidden by a tool or drape; does the wound show its layers; can the thing to be worked on be seen? Fix and look again. At least the start, the main exposure, the key act and the result must be looked at. Do not write your own renderer: this one is fast.
4. Write `src/cases/notes/cNNN.json`: `{"num":NNN,"hands":0-10,"look":0-10,"body":0-10,"why":{"en":"…","zh":"…"},"basis":["…"]}`. Case 126 is 10/10/10. Be strict and say where it falls short of AAA in one or two plain sentences. 61 is 9/7.5/7.5; nothing here is above 8.5 for look. `basis`: the published sources you actually looked up for what the record lacks (authors, journal, year, PMID or DOI), and for what.
