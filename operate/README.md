# The operative field

A hands-on operation for every SurgeryCraft case: tissue that can really be cut, opened, dissected, drilled, sutured and
stapled with a pointer, blood that runs and pools, and a body that answers. It draws on the lifelike laparoscopic view of
ClinicalCraft's Case 126 (tissue shader, camera chain, noise). Units: millimetres; +z towards the operator, −z down.

- `src/core` — no DOM, no WebGL: signed-distance shapes, sculptable tissue volumes, soft tissue, blood, the body, tubes.
- `src/view` — WebGL2 written here, no npm dependency: tissue, instruments, fluids, X-ray, camera chain.
- `src/fields` — the anatomy of each kind of operation. Made from shapes in code; no patient image or scan is used.
- `src/cases` — for each case, which anatomy it uses and what the hands do at each recorded step. `lean.ts` leans the eye
  over an open wound, so that the layers it was cut through show in its far wall; a view the simulated hand cannot work in
  when it is leaned that far is leaned less, or not at all, in the table there.
- `src/ui` — the page.

All 149 perioperative cases are playable, 1 to 150 but 126, which keeps its own operative field in ClinicalCraft.

## Build and run

Node 22 and Python 3.12, nothing to install.

```sh
python3 tools/book.py          # the recorded cases, from content/ and tools/case-gen, into src/cases/book.json
python3 tools/manifest.py      # page/manifest.json (what is ready, the ratings) and page/review.json (what is supplied)
sh tools/build.sh out          # type-checks, bundles and writes a folder that can be opened as it is
```

Serve `out/` over http (`python3 -m http.server`) and open it; opening the file directly will not load the modules.
`sh tools/pictures.sh` adds the menu pictures, which need the offscreen GL build (`sh offscreen/build.sh`), `xvfb-run`
and Pillow. Those four generated files are not kept in git.

## Check a case

```sh
tsc -p .                       # must be clean
sh tools/hand.sh 61            # a simulated hand plays every goal; must end "ok"
sh tools/all.sh                # every case, four at a time, one line each
sh tools/few.sh 61 0 6 14      # renders after those goals to /tmp/shots/61.jpg, to look at
node --experimental-transform-types --no-warnings tools/compare.ts /tmp/audit   # record beside what the player does
EVERY=5 sh tools/slot.sh xvfb-run -a node --experimental-transform-types --no-warnings tools/removal.ts 24 12 /tmp/shots/r 900 620 6
                               # stills right through one removal, not only at its end
xvfb-run -a node --experimental-transform-types --no-warnings tools/look.ts tools/fatlab.ts /tmp/fat.png
                               # a slab of fat with a bed taken out of it, to judge the look of fat by itself
```

## Reading

- [AUTHORING.md](docs/AUTHORING.md) — how a case is written, the rules of content, the known limits of the engine.
- [PHYSIOLOGY.md](docs/PHYSIOLOGY.md) — every number behind the monitor, with the published source for each, and
  where the model departs from the literature.
- [INTEGRATION.md](docs/INTEGRATION.md) — `host/index.ts`, the way into an operation from the game, and what the two
  sides agree on. ClinicalCraft shows these in a window of its own when it is built with
  `CLINICALCRAFT_HANDS_ON=../SurgeryCraft/operate`.

## Status

Every case was read against its own record (side, level, sizes, order, instruments, implants) and plays end to end by
simulated hand. No clinician has reviewed any of it. What a report does not record and the case supplies for play is
listed case by case in `synthetic`, gathered into `page/review.json` for review, with the sources looked up for it in
`src/cases/notes/cNNN.json`. The ratings in those notes are the author's own, against Case 126 at 10: hand work 8.7,
lifelikeness 8.2, body and physics 7.3 on average. Do not use any of it for training, credentialing or patient care.
