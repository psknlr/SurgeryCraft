# cmcr-1668564: Sudden right-sided weakness and slurred speech for one hour · 61-year-old man (SOP case, dataset item 004)

突发右侧肢体无力、言语不利1小时

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | neurosurgery, radiology / zh-CN + en |
| SOP module | `endovascular` — Endovascular intervention (血管腔内介入); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 004 (`dataset/004_1668564_颈动脉串联病变急诊取栓及支架成形术1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a carotid tandem lesion from the acute deficit, CT, MRI and DSA, and tell it from cardioembolism, isolated ICA occlusion and dissection
2. Explain why thrombectomy follows bridging alteplase without waiting for a response, and the distal-first order
3. Take the procedure through the WHO checklist and the endovascular SOP: bleeding risk and antithrombotics after alteplase, the filter before the stenosis, readiness for the carotid sinus response, device counts
4. Set the priorities after an emergency carotid stent: blood pressure control, bridging antithrombotics, neurological and bleeding surveillance
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 61-year-old man admitted from the emergency department. Sudden right-sided weakness and slurred speech one hour ago; a head CT and intravenous treatment were given in the emergency department, with little improvement. His family are with him. Chief complaint: Right-sided weakness and slurred speech for one hour.

**History (as the companion gives it).**
- `hpi` — Just an hour ago, out of nowhere, his right arm and leg suddenly went weak and his speech went slurred. We brought him straight in.
- `associated` — He never passed out — he's been awake the whole time. He didn't complain of a headache or dizziness, and he hasn't been sick or vomited.
- `ed-treatment` — They did a CT of his brain first and said there was no bleeding, then put up a drip to dissolve the clot. Since it finished he doesn't really seem much better.
- `pmh` — Whether he has high blood pressure, diabetes, or heart or stroke trouble — we can't say; we've never heard him mention any. He's never had any infectious disease.
- `psh` — He's never had an operation or a serious injury, and never had a transfusion.
- `medications` — I couldn't tell you what he takes — I don't remember the names. *(unrecorded: the companion cannot say)*
- `allergies` — No allergies to medicines or to food.
- `fasting` — When he last ate or drank — I don't remember exactly. *(unrecorded: the companion cannot say)*
- `family` — I don't really know about illness in the family. *(unrecorded: the companion cannot say)*
- `social` — Smoking and drinking... I couldn't say for him. *(unrecorded: the companion cannot say)*

**Examination.**
- `mental-speech` Conscious level, speech and responsiveness: Alert; speech impaired and slurred; slow to respond.
- `cranial-nerves` Face and tongue: Right nasolabial fold flattened; does not cooperate with tongue protrusion.
- `motor` Limb power, tone and pathological reflexes: Right arm and leg power grade 2, left limbs grade 5; tone normal; no pathological reflexes elicited.
- `nihss` NIHSS score: NIHSS 16.

**Records (available from the start).**
- `ed-record` Emergency department record: intravenous thrombolysis (useful): Emergency head CT showed no haemorrhage; acute ischaemic stroke was considered and intravenous alteplase 0.9 mg/kg (72 mg in total) was given; little improvement afterwards. (The start and end times of the infusion and the glucose and platelet count before it are not recorded.)
- `ct` Emergency head CT (report) (essential): No haemorrhage and no obvious abnormality.
- `mri` Brain MRI (DWI) and MR angiography (report) (essential): Diffusion-weighted imaging: acute infarction in the left frontal, parietal and temporal lobes. MR angiography: the left internal carotid artery and its branches are not seen.
- `perfusion` MR perfusion imaging (report) (useful): Extensive hypoperfusion of the left cerebral hemisphere. Core and hypoperfusion volumes are not reported (the hospital's imaging system could not calculate them).
- `dsa` Emergency cerebral angiogram (DSA) report (essential): Severe stenosis (subtotal occlusion) at the origin of the left internal carotid artery, with occlusion of the M1 segment of the left middle cerebral artery downstream.

**Diagnosis.** Acute large-territory ischaemic stroke of the left hemisphere (NIHSS 16, after intravenous thrombolysis) from a carotid tandem lesion: severe stenosis (subtotal occlusion) at the left internal carotid origin with occlusion of the M1 segment of the left middle cerebral artery.

**Operation.** Emergency mechanical thrombectomy of the left middle cerebral artery (stent retriever, SWIM technique) and balloon angioplasty with stenting of the left internal carotid origin under an embolic protection filter (femoral access, general anaesthesia) — the left middle cerebral artery (M1) and the left internal carotid origin (femoral access).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified fasting time as unknown and record the precautions | asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 8 | Theatre: checks and anaesthesia | Supine with the head steadied in a head rest | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with the head steadied in a head rest (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) | checklist consult |
| 11 | The operation | Puncture the femoral artery and place an 8F sheath | WHO Time Out before incision (valid) | checklist procedure |
| 12 | The operation | Advance the 8F long sheath over a hydrophilic wire to the distal left common carotid | WHO Time Out before incision (valid) and Puncture the femoral artery and place an 8F sheath (valid) | checklist procedure |
| 13 | The operation | Pre-dilate the left internal carotid origin with a 2.0 × 15 mm balloon | WHO Time Out before incision (valid) and Advance the 8F long sheath over a hydrophilic wire to the distal left common carotid (valid) | checklist procedure |
| 14 | The operation | Take the 5F intracranial support catheter to the terminal ICA and confirm the M1 occlusion | WHO Time Out before incision (valid) and Pre-dilate the left internal carotid origin with a 2.0 × 15 mm balloon (valid) | checklist procedure |
| 15 | The operation | Under roadmap, take the microcatheter into M2 and deploy a 6.0 × 30 mm stent retriever | WHO Time Out before incision (valid) and Take the 5F intracranial support catheter to the terminal ICA and confirm the M1 occlusion (valid) | checklist procedure |
| 16 | The operation | Retrieve the clot by the SWIM technique and repeat the angiogram | WHO Time Out before incision (valid) and Under roadmap, take the microcatheter into M2 and deploy a 6.0 × 30 mm stent retriever (valid) | checklist procedure |
| 17 | The operation | Reassess the carotid origin and deploy a SpiderFX 6.0 mm filter beyond the stenosis | WHO Time Out before incision (valid) and Retrieve the clot by the SWIM technique and repeat the angiogram (valid) and decision `carotid-plan` answered | checklist procedure |
| 18 | The operation | Dilate with a 5.0 × 30 mm balloon over the filter wire, implant an 8–6 × 40 mm carotid stent and retrieve the filter | WHO Time Out before incision (valid) and Reassess the carotid origin and deploy a SpiderFX 6.0 mm filter beyond the stenosis (valid) | checklist procedure |
| 19 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Dilate with a 5.0 × 30 mm balloon over the filter wire, implant an 8–6 × 40 mm carotid stent and retrieve the filter (valid) | checklist other |
| 20 | The operation | Final angiogram, sheath removal and access-site haemostasis | WHO Time Out before incision (valid) and Dilate with a 5.0 × 30 mm balloon over the filter wire, implant an 8–6 × 40 mm carotid stent and retrieve the filter (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 21 | The operation | WHO Sign Out before the patient leaves theatre | Final angiogram, sheath removal and access-site haemostasis (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 22 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 23 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `femoral-access`, `long-sheath`, `predilate`, `intermediate`, `retriever`, `thrombectomy`, `protection`, `stenting`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** contrast allergy and renal function checked, anticoagulation plan, catheters, stents or embolic material on site, lead protection.
- **Time Out:** access and target vessel, device sizes, heparin and ACT monitoring plan confirmed; radiation protection on.
- **Sign Out:** final angiographic result, fluoroscopy time and dose, contrast volume recorded; access haemostasis and distal perfusion checked.
- **Counted items:** guidewires, sheaths and the long sheath, intermediate and microcatheters, the stent retriever and filter delivery systems, balloon and stent delivery systems, sharps and swabs
- **Teaching point:** Endovascular SOP: contrast allergy and renal function checked beforehand; wires and catheters moved under fluoroscopy and every device in and out counted; completion angiography with dose and contrast volume recorded before the end.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `wait-for-lysis` Wait an hour to see whether the alteplase works before deciding on endovascular treatment — [Guideline] AHA/ASA 2019 (since replaced by the 2026 edition): in a patient who qualifies for thrombectomy, the endovascular procedure is not put off after intravenous alteplase to watch for a response. [Interpretation] An occluded internal carotid or M1 trunk is not often opened by intravenous alteplase, and salvageable brain is lost during the wait.
- `stent-without-filter` Dilate and stent the carotid origin without an embolic protection filter — [Report] The 5.0 mm balloon and the stent went in only after a SpiderFX filter had been opened beyond the stenosis; the authors call cerebral protection a key safety measure. [Interpretation] A 5.0 mm balloon and a stent press on the plaque and may release debris into the middle cerebral artery just reopened; where a filter can be placed, it goes in before the dilatation.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Acute stroke from a left ICA origin near-occlusion with a left M1 occlusion
- **`plan`** — Little has changed after alteplase. What next? **Key:** Endovascular treatment now: open the MCA, then treat the carotid origin
- **`risk`** — Beyond the routine, what most needs its own plan before this procedure? **Key:** Just after alteplase: stent antithrombotics, BP targets, access haemostasis
- **`carotid-plan`** — The MCA is open, but the carotid origin is still severely narrowed with slow flow beyond it. What next? **Key:** A filter beyond the stenosis first, then balloon and stent
- **`postop`** — In the first 24 hours after the procedure, what are the priorities? (Select all that apply) **Key:** Hold the blood pressure to the team's target, neither too high nor too low / Stent antithrombotics to the team's plan, once a repeat CT is reviewed for bleeding / Regular neurological checks, with the repeat CT in mind for bleeding
- **`evidence`** — What does this one case show? **Key:** Distal-first with acute stenting can work in a selected patient

## The reported course (opened in the review phase)

- **Operation record (as reported).** With his family's consent, the procedure was done as an emergency under general anaesthesia. An 8F femoral sheath; an 8F long sheath over a hydrophilic wire to the distal left common carotid; pre-dilatation of the left ICA origin with a small 2.0 × 15 mm balloon; a 5F intracranial support catheter (Tonbridge) to the terminal ICA, with angiography confirming the M1 occlusion; under roadmap a microcatheter into M2 and a 6.0 × 30 mm stent retriever (Tonbridge) deployed; the clot removed by the SWIM technique and the MCA fully recanalised. At the ICA origin, slow flow beyond the severe stenosis; a SpiderFX 6.0 mm filter (Covidien) placed, a 5.0 × 30 mm balloon (Tonbridge) passed over its wire, and an Abbott 8–6 × 40 mm carotid stent implanted — well expanded and apposed — and the filter retrieved. Final angiogram: free flow through the left ICA territory, TICI 3. A post-procedure head CT showed the infarct with a little contrast extravasation.
- **Post-operative course and follow-up (as reported).** Afterwards tirofiban 0.1 μg/kg/min was infused as a bridge, followed by aspirin 100 mg and clopidogrel 75 mg once daily and rosuvastatin 20 mg at night, with strict blood pressure control. He remained stable, his speech and right-sided power steadily improving; by day 1 the deficit had resolved completely, NIHSS falling from 16 to 0. There was no stent thrombosis, hyperperfusion or symptomatic intracranial haemorrhage. Echocardiography, ambulatory ECG, blood chemistry and thyroid function then showed nothing significant. He was told to attend clinic regularly to monitor stent patency.

## What the report does not say

- The past history records only that no hypertension, diabetes or cardiovascular disease was reported; medicines, fasting time, family history and smoking or alcohol are not recorded.
- Weight is not recorded (alteplase 0.9 mg/kg totalling 72 mg implies about 80 kg — derived, not recorded); pre-procedure blood tests and ECG are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 004 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the endovascular intervention module). The report records general anaesthesia and the full endovascular sequence; the history is given by the family (the report says consent came from his family). The position, access side and closure, intra-procedural heparin and antiplatelets, blood pressure target values, VTE prophylaxis and the reason prophylactic antibiotics do not apply are teaching design based on the guidance. The DSA is listed among the pre-operative investigations in the report and is a readable report before the procedure in the simulation. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Checked against the page images: the stent is an Abbott 8–6 × 40 mm carotid stent (the text layer reads '86×40mm'); the filter a Covidien SpiderFX 6.0 mm; the retriever 6.0 × 30 mm, the dilatation balloon 5.0 × 30 mm and the pre-dilatation balloon 2.0 × 15 mm. Weight is not recorded; 72 mg at 0.9 mg/kg implies about 80 kg, not used as a weight in the simulation.
- To verify: The brand of the 2.0 mm pre-dilatation balloon is kept in the Chinese text only (its English brand name is uncertain).
- Source inconsistency: The DSA result reads 'severe stenosis at the origin of the left ICA' under investigations but 'subtotal occlusion' in the abstract and diagnostic basis; the imaging paragraph keeps an editor's note asking for core and hypoperfusion volumes (the hospital's system could not calculate them); the captions of figures 8 ('vessel reopened') and 9 ('the retrieved thrombus') do not match the order the text cites them in; pathological signs are 'not elicited' in the abstract and 'negative' in the text.
- DOI: the source prints `10.3760/cma.cmcr20251202-05558`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 司增顺, 刁建炜, 李成君. 颈动脉串联病变急诊取栓及支架成形术1例. 中国临床案例成果数据库. 2026;8.
2. 中国卒中学会，中国卒中学会神经介入分会，中华预防医学会卒中预防与控制专业委员会介入学组. 急性缺血性卒中血管内治疗中国指南2023. 中国卒中杂志. 2023;18(6):684-711.
3. Powers WJ, Rabinstein AA, Ackerson T, Adeoye OM, Bambakidis NC, Becker K, et al. Guidelines for the Early Management of Patients With Acute Ischemic Stroke: 2019 Update to the 2018 Guidelines for the Early Management of Acute Ischemic Stroke: A Guideline for Healthcare Professionals From the American Heart Association/American Stroke Association. Stroke. 2019;50(12):e344-e418.
4. Prabhakaran S, Gonzalez NR, Zachrison KS, Adeoye O, Alexandrov AW, Ansari SA, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2026;57(8):e316-e436.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
11. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ACR Manual on Contrast Media (2025 edition or later; online manual, updated continuously); 急性缺血性卒中血管内治疗中国指南2023（中国卒中学会）; AHA/ASA 2019 Update to the 2018 Guidelines for the Early Management of Acute Ischemic Stroke; AHA/ASA 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke (replaces the 2019 update; society summary and part of the text read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1668564/case.json --strict
npm run cc -- cases verify cmcr-1668564
npm run cc -- exec --case cmcr-1668564 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/004.json`; edit the brief, not this file.
