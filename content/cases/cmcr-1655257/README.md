# cmcr-1655257: Unsteady standing and walking for two months after a fall · 35-month-old boy (SOP case, dataset item 100)

摔倒后站立行走不稳两个月

| Case card | Value |
|---|---|
| Setting / facility | An ultra-clean theatre with a C-arm (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | orthopedics, pediatrics / zh-CN + en |
| SOP module | `spine` — Spine surgery (脊柱手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 100 (`dataset/100_1655257_手术治疗幼儿寰枢椎脱位1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise an atlantoaxial dislocation with cord compression in a toddler from the parent's history, the neck and neurological examination and the imaging
2. Explain why posterior C1–C2 reduction, fusion and fixation follows the halo traction
3. Plan the airway and the prone turn for a child with an unstable upper cervical spine, leaving the halo and traction undisturbed
4. Take the operation through the WHO checklist and the spine SOP — level confirmation, screws placed from the imaging, counts and post-operative limb neurology
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** Boy of 35 months, with his parent. Since a fall while playing two months ago he has become steadily less steady standing and walking, and for a month he has not stood on his own; on the ward he has been in head-ring traction for a week. Chief complaint: Unsteady standing and walking for two months after a fall; unable to stand unaided for one month.

**History (as the companion gives it).**
- `hpi` — Two months ago he fell over while playing and landed on the back of his head. He could just about stand up afterwards, but since then he's got less and less steady standing and walking, and he keeps falling.
- `standing` — For the past month he hasn't been able to get up on his own at all — he just sits slumped.
- `pmh` — He was diagnosed with Down syndrome right after he was born. The doctors also said he has a heart defect he was born with — a patent ductus arteriosus.
- `psh` — On 27 October he had the head ring put on here under a general anaesthetic. He was on 1 kg of traction to begin with, then 2 kg after three days — it's been a week now.
- `medications` — I couldn't tell you what my child takes — I don't remember the names. *(unrecorded: the companion cannot say)*
- `allergies` — Whether my child is allergic to any medicine — I honestly couldn't say. *(unrecorded: the companion cannot say)*
- `fasting` — When my child last ate or drank — I don't remember exactly. *(unrecorded: the companion cannot say)*
- `family` — I don't really know about illness in the family. *(unrecorded: the companion cannot say)*

**Examination.**
- `neck` Examine the neck: curve, movement and tenderness: The cervical lordosis is slightly straightened; extension and right lateral flexion are markedly limited; marked paraspinal muscle tenderness.
- `power` Test the power of all four limbs: Power grade 4 in all four limbs; biceps and triceps grade 4-.
- `sensation` Test sensation in both arms: Skin sensation is symmetrical in both arms.
- `provocation` Brachial plexus tension test and head compression test: Brachial plexus tension test positive on the left and negative on the right; head compression test negative.
- `reflexes` Test the reflexes and pathological signs: Brachioradialis (radial periosteal) reflex present; Hoffmann's sign negative on both sides; knee jerks normal on both sides.
- `circulation` Check the circulation of both hands and the radial pulses: Good peripheral circulation in both arms; the radial pulses are palpable.

**Records (available from the start).**
- `cspine-xray` Cervical spine radiograph on admission (report) (essential): Atlantoaxial dislocation; the cervical lordosis is straightened.
- `cspine-ct` Cervical spine CT on admission (report) (essential): The pedicles of C2 are extremely small (hypoplastic); the spinal canal is narrowed.
- `cspine-mri` Cervical spine MRI on admission (report) (essential): The spinal cord is compressed at the level of the atlantoaxial dislocation, with a local high T2 signal (oedema).
- `traction-xray` Cervical radiograph after one week of halo traction (report) (essential): The atlantoaxial joint is partly reduced; the odontoid process is not united with the body of C2.
- `traction-ct` Cervical CT with 3D reconstruction after one week of halo traction (report) (useful): The atlantoaxial joint is partly reduced.
- `cta` CT angiogram of the craniocervical junction (report) (essential): No significant narrowing or compression of the vertebral artery lumens.

**Diagnosis.** Os odontoideum of C2 with a reducible atlantoaxial dislocation, the cord compressed and oedematous at that level; Down syndrome; congenital heart malformation (patent ductus arteriosus).

**Operation.** Posterior atlantoaxial reduction, bone-graft fusion and pedicle screw fixation (under 3D exoscope magnification) — the posterior atlantoaxial segment (C1–C2).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Mark the operative site (by the operating surgeon, with the patient awake and involved) | Informed consent: operation, site, risks, alternatives and anaesthesia (valid) | checklist procedure |
| 3 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 4 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 5 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | other |
| 6 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Mark the operative site (by the operating surgeon, with the patient awake and involved) (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 7 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 8 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 9 | Theatre: checks and anaesthesia | Prone, the halo ring fixed to the table's head frame, traction kept on, the neck neutral | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Prone, the halo ring fixed to the table's head frame, traction kept on, the neck neutral (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Posterior midline incision and exposure of the C1 posterior arch and C2 under the 3D exoscope | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Insert the C1 pedicle screws | WHO Time Out before incision (valid) and Posterior midline incision and exposure of the C1 posterior arch and C2 under the 3D exoscope (valid) | checklist procedure |
| 15 | The operation | Insert the C2 pedicle screws as planned from the CT and CTA | WHO Time Out before incision (valid) and Insert the C1 pedicle screws (valid) and decision `c2-trajectory` answered | checklist procedure |
| 16 | The operation | Seat the rods, reduce C1 on C2 and lock the construct | WHO Time Out before incision (valid) and Insert the C2 pedicle screws as planned from the CT and CTA (valid) | checklist procedure |
| 17 | The operation | Confirm the reduction and screw positions on imaging | WHO Time Out before incision (valid) and Seat the rods, reduce C1 on C2 and lock the construct (valid) | checklist procedure |
| 18 | The operation | Decorticate the C1 arch and C2 laminae and lay the bone graft | WHO Time Out before incision (valid) and Confirm the reduction and screw positions on imaging (valid) | checklist procedure |
| 19 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Decorticate the C1 arch and C2 laminae and lay the bone graft (valid) | checklist other |
| 20 | The operation | Irrigate, secure haemostasis and close in layers | WHO Time Out before incision (valid) and Decorticate the C1 arch and C2 laminae and lay the bone graft (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 21 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate, secure haemostasis and close in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 22 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 23 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `exposure`, `c1-screws`, `c2-screws`, `reduction`, `imaging-check`, `graft`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** prone or head-fixation equipment and padding, neuromonitoring if planned (with an anaesthetic compatible with it), fluoroscopy and instrumentation ready; expected blood loss and cross-matched blood discussed.
- **Time Out:** level and side: imaging displayed, the level localised by fluoroscopy before incision ('sign, mark and X-ray'); neuromonitoring baselines obtained where used; in the prone position the eyes free of pressure and the head level with or above the heart, and recorded.
- **Sign Out:** the operated level matches the record and implant position is confirmed by fluoroscopy; limb neurology checked as soon as the patient wakes.
- **Counted items:** swabs, cottonoids (patties), needles, sharps and instruments
- **Teaching point:** Spine SOP: the wrong level is spine surgery's typical wrong-site error — the level is confirmed by fluoroscopy before the incision and again before decompression or instrumentation; prone positioning protects the eyes, face and abdomen (no pressure on the globes, the head level with or above the heart, and blood pressure and haemoglobin kept up in long, bloody operations against perioperative visual loss); neurology is assessed as soon as possible after the operation.
- **Colleagues correct:** The spinal level can be found by palpation alone, without imaging.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `free-hand-c2` Drive the C2 screws free-hand on the usual adult entry point and angle — [Report] The CT shows extremely small C2 pedicles. [Interpretation] Copying the adult entry point and angle and screwing in without probing the track can breach the pedicle into the vertebral artery or the cord. Plan entry and angle from the CT and CTA, open the track step by step under magnification, probe its walls before the screw goes in, and check on imaging. If bright blood wells up from one track, treat it as a vertebral artery injury, press on it, and do not risk a screw on the other side.
- `flex-for-intubation` Release the halo traction and move the neck to intubate the usual way — [Report] The atlantoaxial joint is dislocated, the cord compressed and oedematous at that level, and halo traction has reduced it only partly. [Interpretation] Releasing the traction and flexing or extending the neck can worsen the dislocation and the compression: quadriplegia or respiratory arrest. Keep the halo and traction on, intubate with the neck neutral by videolaryngoscope or fibreoptic scope, and have one person hold the ring for the turn.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Atlantoaxial dislocation (os odontoideum) with cord compression
- **`plan`** — After a week of halo traction, which operation comes next? **Key:** Posterior C1–C2 reduction, bone-graft fusion and screw fixation
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Intubation and the prone turn with the halo and traction left on
- **`c2-trajectory`** — Before the C2 screws go in, what does the surgeon most need to do? **Key:** Set entry and angle from the CT and CTA, then open and probe each track
- **`postop`** — In the first hours after the operation, what are the priorities? (Select all that apply) **Key:** Check movement and power in all four limbs on waking and at set times / Watch his airway and breathing closely / Protect the neck in the planned custom collar and begin rehabilitation
- **`evidence`** — What does this one case show? **Key:** Traction then posterior C1–C2 screw fixation worked early on for him

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 27 October 2022 a halo fixator was applied under general anaesthesia, with continuous 1 kg traction increased to 2 kg after 3 days. After a week of traction the X-ray showed partial atlantoaxial reduction with the odontoid not united to C2, the 3D CT partial reduction, and the craniocervical CTA no significant narrowing or compression of the vertebral arteries. On 3 November 2022, after a multidisciplinary consultation, a posterior atlantoaxial reduction, bone-graft fusion and internal fixation was performed under general anaesthesia with the 3D 'eagle-eye' exoscope magnification system: two ø3.5 mm × 26 mm and two ø3.5 mm × 22 mm short-tail polyaxial pedicle screws fixed C1 and C2.
- **Post-operative course and follow-up (as reported).** Post-operative cervical X-ray, 3D CT and MRI showed good atlantoaxial reduction, a much wider canal, the cord no longer compressed and ideal screw positions. Power recovered to grade 5 on both sides and he began rehabilitation in a custom collar. The report gives no length of follow-up.

## What the report does not say

- Allergies, medicines, fasting time and family history are not recorded in the report.
- Weight, the airway technique, the position, antibiotic prophylaxis, intra-operative imaging, blood loss and the length of follow-up are not recorded.
- When the halo was removed, the echocardiogram and pulmonary artery pressure, and when he was extubated or left intensive care are not recorded in the report.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 100 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the spine surgery module). The simulation starts at the second operation, after a week of halo traction; the halo application is told by the parent as a previous operation. The report does not say which parent was present or how well the child speaks, so 'a parent' answers and the child does not. The airway technique, position, neuromonitoring, prophylaxis, intra-operative imaging check and VTE assessment are teaching design on the guidance; the vital signs are simulated for a child of 35 months. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source's 'two ø3.5 × 26 mm and two ø3.5 × 22 mm … respectively fixing the atlas and axis' may mean 26 mm in C1 and 22 mm in C2, but it does not say so; the simulation does not assign lengths by level.
- DOI: `10.3969/j.issn.1008-0287.2024.02.048` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 熊自立, 秦础强, 尹德龙, 杨展翔, 吴增晖, 范震波. 手术治疗幼儿寰枢椎脱位1例. 临床骨科杂志. 2024;27(2):302. doi:10.3969/j.issn.1008-0287.2024.02.048
2. Calderwood MS, Anderson DJ, Bratzler DW, et al. Strategies to prevent surgical site infections in acute-care hospitals: 2022 Update. Infect Control Hosp Epidemiol. 2023;44(5):695-720.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).
9. American Society of Anesthesiologists Task Force on Perioperative Visual Loss, North American Neuro-Ophthalmology Society, Society for Neuroscience in Anesthesiology and Critical Care. Practice advisory for perioperative visual loss associated with spine surgery 2019. Anesthesiology. 2019;130(1):12-30.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); NASS 'Sign, Mark & X-ray' (SMaX) checklist for wrong-site spine surgery prevention; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ASA Practice Advisory for Perioperative Visual Loss Associated with Spine Surgery (2019).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655257/case.json --strict
npm run cc -- cases verify cmcr-1655257
npm run cc -- exec --case cmcr-1655257 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/100.json`; edit the brief, not this file.
