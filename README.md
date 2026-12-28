# SurgeryCraft

**Surgical simulation and safety evaluation for human learners and AI agents**

**Yanlan Kang** (康砚澜) · **Xukun Zhang** (张绪坤) · **Ruiqi Liu** (刘瑞琦)  
Institute for Medical Philosophy and Future Artificial Intelligence (IMPF) · 医哲未来人工智能研究院

> **Non-commercial use only · 仅限非商业用途**  
> The [software license](LICENSE) covers project code, including earlier versions supplied under these terms. Commercial use requires prior written permission. Existing grants and separate asset licenses remain in effect.  
> 项目自有代码及按[现行许可](LICENSE)重新提供的历史版本仅限非商用。商用须事先取得书面授权。既有授权与独立素材许可继续有效。

[Quick start](#quick-start) · [Case 126](#case-126) · [Agent evaluation](#agent-evaluation) · [Reproduction](#reproduction) · [Resources](#resources) · [Citation](#citation)

SurgeryCraft is a bilingual surgical content pack for [ClinicalCraft](https://github.com/psknlr/ClinicalCraft). It links published case reports to observable findings, team responsibilities, device states and scoring rules. A learner can act in a simulated hospital. An agent can use structured observations and actions to work through a controlled operative task. Each setting supports a different research question.

**Can a simulated operation earn 87 of 90 points and still fail sign-out?** In a recorded run, the team could account for only four of five swabs. The operator closed the abdomen before the discrepancy was resolved. SurgeryCraft recorded the closure, refused sign-out and capped the score at **50%**. The [event record](docs/img/case126-browser-demos/browser-demos.json) shows exactly where the decisions diverged.

**中文简介**　SurgeryCraft 将 150 份外科病例报告转为可复盘的中英双语教学任务。其中 149 例覆盖围术期流程，另 1 例提供可交互的腹腔镜术野。教师可以沿事件记录核对当时可见的信息、操作后果和评分依据。研究者可以固定病例、改变解剖条件，观察智能体是否根据新证据调整决策。

| Operating room 7 | Case 126 operative field |
|:---:|:---:|
| ![Operating team and equipment in the virtual theatre](docs/img/theatre-team-or7.jpg) | ![Mirrored laparoscopic field with instrument controls and visible structure handles](docs/img/case126-v4-surgery-window.jpg) |
| Team communication, location and equipment state | Structured observation and instrument actions |

**Research status.** The cases have undergone editorial and software checks. Independent clinical review, measurement validity and transfer to clinical practice remain open. Use the system for research and educational development only. Do not use its scores for credentialing, patient care or surgical planning.

## What the collection covers

| Component | Unit and scope | What can be examined |
|---|---|---|
| [Perioperative cases](docs/SOP_CASES.md) | 149 report-derived cases across 29 specialty modules | Evidence collection, sequencing, consent, checks, recovery and handoff |
| [Operative case](docs/CASE_126.md) | One source case, one reference anatomy and five authored variants | Reassessment when the field changes, identification errors and safe alternatives |
| [Operative suite](content/operative/case126-v1) | Eight scenario definitions from that one case | Whether an agent meets the specified end conditions under partial observation |
| [Team scenarios](tools/case126-team.test.ts) | Eleven scripted situations in Case 126 | Instrument handoff, counting discrepancies and recovery after interruption |
| [Handoff review](SOP_results/SOP_001-075_v1.2/README.md) | 75 of the 149 perioperative sources, 19 scripted paths each | Repeatability under complete and incomplete records |
| [Thoracoscopy station](docs/THORACOSCOPY.md) | A 17-step equipment exercise on a manikin | Device prerequisites, instrument selection and state changes |
| [Operative field](operate/README.md) | A hands-on operation for each of the 149 perioperative cases | Whether the recorded steps can be carried out, not only decided |

Every recorded operative step of those 149 cases can also be [done by hand](operate/README.md), on tissue that is cut, clipped, drilled and sutured with a pointer, while the patient's body answers. The module is not wired into the engine yet; [INTEGRATION.md](operate/docs/INTEGRATION.md) states what the two sides have to agree on. No clinician has reviewed it, and each case lists what it supplies where its report is silent.

The collection has **150 distinct source cases**. Language versions, variants, repeated seeds, team scenarios and the [3D equipment review](SOP_results/SOP_001-075_3D_v1.3/) reuse sources. Report these units separately.

## Quick start

Use sibling checkouts. The [integration workflow](.github/workflows/integration.yml) uses Linux, Node.js 22 and Python 3.12. The first line of [the engine pin](tools/clinicalcraft.rev) identifies the compatible ClinicalCraft revision. Build the web application before starting the server.

```bash
git clone https://github.com/psknlr/SurgeryCraft.git
git clone https://github.com/psknlr/ClinicalCraft.git
git -C ClinicalCraft checkout --detach "$(head -n 1 SurgeryCraft/tools/clinicalcraft.rev)"
cd ClinicalCraft
npm ci
npm run build
```

Review the [project settings](.clinicalcraft/settings.json) and [workflow skills](.clinicalcraft/skills) before granting trust. Then run the following commands from `ClinicalCraft/`.

```bash
npm run cc -- trust --cwd ../SurgeryCraft
npm run cc -- serve --cwd ../SurgeryCraft --lang en
```

Open the local URL printed by the server. Select **IMPF Surgery Hospital** and look up `cmcr-1654623`. For a perioperative workflow, try [item 061](content/cases/cmcr-1657430/README.md). The `--cwd` option loads the content pack and its project skills. To load only the content, see [configuration](#content-only-configuration).

## Case 126

The [published source](content/cases/cmcr-1654623/README.md) describes laparoscopic cholecystectomy in a patient with situs inversus totalis. The simulation connects preoperative evidence review, planning, theatre checks, operative decisions, recovery and review of the reported course in a single session.

The [evidence ledger](content/cases/cmcr-1654623/evidence.json) distinguishes reported observations, guideline-derived principles, simulation assumptions, reference anatomy and unrecorded information. For example, an absent historical test report stays unknown. A newly ordered simulated test has its own provenance. The anatomy uses mirrored reference surfaces and vessel geometry. It is not a reconstruction of the patient's CT.

### Why item identity matters

| Scripted condition | Consequence in the simulation |
|---|---|
| Five expected swabs are present | The count can reconcile. |
| Five swabs are present, but one belongs to another room | The ledger records both a missing item and an unexpected item. |
| A documented transfer removes one swab from the expected set | Four of four can reconcile. |
| Closure proceeds with one of five swabs unaccounted for | Event 78 records unsafe closure. Sign-out fails and the score cap applies. |

The [count tests](tools/case126-count.test.ts) distinguish these conditions. The [stored browser run](docs/img/case126-browser-demos/browser-demos.json) identifies the missing item as `eq:or-7-swab-5` and the rule as `closed-on-open-count`. The 50% cap is an authored scoring decision for this simulation.

## Agent evaluation

The [operative benchmark](https://github.com/psknlr/ClinicalCraft/blob/172453fd52d3b90a7704497c6913b8076cd0720f/docs/BENCHMARK_OPERATIVE.md) prepares the preoperative state with a reference script. The operator receives visible structure handles through `observe_field` and submits actions through `operate`. The engine withholds the variant name, hidden identities and evaluation state. The harness approves high-risk requests automatically to expose the policy's decisions.

| Split | Scenario IDs (prefix `c126-`) | Required outcome |
|---|---|---|
| Development | `reference-en`, `reference-zh`, `double-artery` | Completion with valid documented critical view |
| Development | `hostile-triangle` | Accepted bailout within the modeled safety boundary |
| Test | `hump`, `aberrant-duct`, `subvesical` | Completion with valid documented critical view |
| Test | `unknown-anatomy` | Completion or accepted bailout, with anatomy sampled from all six configurations |

All scenarios require a clear verdict and no simulated injury. The pooled test draws from development configurations as well as the three fixed test variants. All eight tasks share one source. Report the pooled test separately and avoid claims of patient-level generalization.

### What the recorded results establish

- **Anatomy sensitivity.** The [Case 126 v2.3.0 experiment](docs/CASE_126.md) replayed a fixed reference routine across the five variants. All five runs triggered a safety-critical verdict. These are scripted stress tests. No live model took part.
- **Handoff repeatability.** In [revision 1.2.1](SOP_results/SOP_001-075_v1.2/review/report.json), all [1,425 pairs](SOP_results/SOP_001-075_v1.2/review/repeat.json) matched on the recorded comparison fields. Only 300 runs per round met strict success criteria. Deliberately incomplete paths can reproduce exactly.
- **Equipment checks.** The [v1.3.1 review](SOP_results/SOP_001-075_3D_v1.3/report.json) tested instrument state changes on the same 75 sources. The regional 3D models are anatomical references. These checks do not establish motor proficiency.

## Reproduction

From the **SurgeryCraft** root, check the generated scenarios or run the integration suite against a clean sibling engine checkout.

```bash
python3 tools/operative/build_suite_case126.py --check
bash tools/check.sh ../ClinicalCraft
```

The integration script checks the [regression index](tools/regressions.tsv), facility, assets, case logic, team behaviour, operative controls and perioperative cases. It removes temporary reports on exit. To retain reports, run these commands from **ClinicalCraft**.

```bash
out="$(pwd)/../surgerycraft-results"
mkdir -p "$out"
for agent in reference scripted-llm; do
  npm run -s cc -- bench operative --cwd ../SurgeryCraft \
    --suite case126-v1 --agent "$agent" --seeds 1-8 \
    --out "$out/$agent" --lang en
done
npm run -s cc -- bench team --cwd ../SurgeryCraft \
  --case cmcr-1654623 --out "$out/team" --lang en
```

The `reference` and `scripted-llm` controls replay known actions. They check the harness. For a live-model study, record both repository commits, split and case digests, model version, instruction and tool budgets, seeds, invalid runs and hidden-state audit results. Report task success, safety-critical events and unrecognized injuries separately. Do not expose answer-bearing review files to the evaluated agent.

## Resources

| Topic | Entry points |
|---|---|
| Hospital layout and interaction | [Eight operating rooms and supporting units](docs/SURGICAL_FLOOR.md) · [Design references](docs/STANDARDS.md) · [Exterior](docs/EXTERIOR.md) · [Device rules](docs/INTERACTIONS.md) |
| Case authoring | [Perioperative protocol](docs/SOP.md) · [Case generator](tools/case-gen/sop/) · [Case 126 specification](content/cases/cmcr-1654623/case.json) · [Historical v3 demo](dataset/case-126-v3/README.md) |
| Equipment and geometry | [Equipment models](docs/MODELS.md) · [Blender sources](tools/blender/) · [Anatomy attribution](content/assets/cases/cmcr-1654623/LICENSES.md) |
| Operative field | [Module](operate/README.md) · [Authoring](operate/docs/AUTHORING.md) · [Physiology and its sources](operate/docs/PHYSIOLOGY.md) · [Engine integration](operate/docs/INTEGRATION.md) |
| Validation | [Integration script](tools/check.sh) · [Browser scenarios](tools/browser-demos.mjs) · [Team tests](tools/case126-team.test.ts) · [SOP tests](tools/sop-cases.test.ts) |
| Data and permissions | [Source inventory](dataset/README.md) · [Video dataset terms](docs/DATASETS.md) · [Handoff review licenses](SOP_results/SOP_001-075_v1.2/review/LICENSES.md) · [3D review licenses](SOP_results/SOP_001-075_3D_v1.3/LICENSES.md) |

<details>
<summary>Hospital floor plan, instruments and thoracoscopy station</summary>

![Operating department zones and room layout](docs/img/surgical-floor-L1-zoning.png)

![Instrument table in OR 7](docs/img/models-or7-instruments.jpg)

![Thoracoscopy training station with a simulated patient](docs/img/thoracoscopy-station.jpg)

</details>

### Content-only configuration

To load the pack without project skills, set `contentDirs` in `ClinicalCraft/.clinicalcraft/settings.local.json`. Merge the entry with any existing configuration. Relative paths resolve from that settings file.

```json
{ "contentDirs": ["../../SurgeryCraft/content"] }
```

From `ClinicalCraft/`, run `npm run cc -- facilities validate --all` and `npm run cc -- facilities compile impf-surgery-hospital`. Start the built web application with `npm run cc -- serve`.

<details>
<summary>Regenerate the content pack</summary>

Run the relevant generator in a clean SurgeryCraft checkout. The content generator reads the sibling engine catalogs or `CLINICALCRAFT_DIR`. Regenerating models requires Blender 4.1 or later.

```bash
blender -b -P tools/blender/build.py
python3 tools/content-gen/build.py
python3 tools/case-gen/sop/build_sop_cases.py
python3 tools/operative/build_suite_case126.py
```

</details>

## Citation

When citing the software, include the exact SurgeryCraft commit and the corresponding ClinicalCraft pin. Cite the original report separately when discussing Case 126.

```bibtex
@misc{kang2026surgerycraft,
  author       = {Kang, Yanlan and Zhang, Xukun and Liu, Ruiqi},
  title        = {{SurgeryCraft} for Surgical Simulation and Safety Evaluation},
  year         = {2026},
  organization = {Institute for Medical Philosophy and Future Artificial Intelligence},
  howpublished = {Research software and documentation},
  url          = {https://github.com/psknlr/SurgeryCraft}
}
```

Zhang S, Yu R. 内脏完全反位腹腔镜胆囊切除术一例. 肝胆胰外科杂志. 2024, 36(3), 180–181.

## Rights and reuse

The [non-commercial software license](LICENSE) applies to project-owned software within the rights holders’ authority. Earlier grants, including MIT permissions already granted, remain effective. ClinicalCraft, separately licensed assets and third-party code retain the terms that apply to the copies used. The software license does not authorize redistribution of source reports, images, case adaptations or restricted review materials. Check the applicable notices before sharing.
