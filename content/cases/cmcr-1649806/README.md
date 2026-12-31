# cmcr-1649806: A mass beside the abdominal aorta, growing for three years · 73-year-old man (SOP case, dataset item 141)

腹主动脉旁占位进行性增大三年

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 60 minutes |
| Specialty / languages | general-surgery, vascular-surgery / zh-CN + en |
| SOP module | `open-abdominal` — Open abdominal and hepatopancreatobiliary surgery (开放腹部与肝胆胰手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 141 (`dataset/141_1649806_腹膜后副神经节瘤联合下腔静脉切除免重建1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a possible retroperitoneal paraganglioma from its site, enhancement, calcification and the patient's hypertension, and explain why a needle biopsy does not exclude it
2. Arrange pre-operative biochemical testing and α-blockade preparation by the Endocrine Society 2014 guideline
3. Put a major-bleeding plan into the WHO checklist: blood and cell salvage, invasive monitoring, control of the great vessels above and below
4. Choose between infrarenal caval ligation and reconstruction from the level and the evidence of collaterals
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 73-year-old man admitted electively. A mass beside the abdominal aorta was found three years ago and has kept growing; high blood pressure and type 2 diabetes; a pre-operative needle biopsy has been done. Chief complaint: A mass beside the abdominal aorta found three years ago and steadily growing.

**History (as the patient gives it).**
- `hpi` — It was found three years ago — a lump next to the big blood vessel in my belly, they said. Each time it's been checked since, it's been a bit bigger.
- `biopsy` — Yes — they put a needle in and took a bit of tissue for testing. What the result means, you'll have to look at the report.
- `pmh` — I've got high blood pressure, and type 2 diabetes.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `legs` Examine both legs for oedema: No oedema of either leg.

**Records (available from the start).**
- `ct-cta` Contrast CT of the abdomen and arterial CTA (report) (essential): In front of the lower abdominal aorta and its bifurcation, a mass about 9 cm × 6 cm with rim calcification and marked arterial-phase enhancement, ill-defined from the inferior vena cava and the right iliac vessels. Figure legends: on contrast CT the tumour lies close against the aorta and in front of both common iliac arteries; on arterial CTA it is ill-defined from the aorta and the IVC, with invasion suspected; 3D vascular reconstruction shows the tumour's feeding vessels.
- `biopsy-path` Pre-operative needle biopsy (pathology report) (essential): Poorly differentiated carcinoma, favouring a urothelial origin.

**Diagnosis.** A retroperitoneal tumour: a mass about 9 cm × 6 cm in front of the lower abdominal aorta and bifurcation, rim-calcified and markedly enhancing in the arterial phase, ill-defined from the IVC and right iliac vessels; the pre-operative biopsy suggested a poorly differentiated carcinoma (favouring urothelial origin). The resected tumour proved to be a retroperitoneal paraganglioma.

**Operation.** Open resection of the retroperitoneal tumour (against the IVC and right iliac vessels, with control, repair or ligation of the great vessels prepared) — the retroperitoneum in front of the lower abdominal aorta and bifurcation (towards the right iliac vessels).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 8 | Theatre: checks and anaesthesia | Supine position | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine position (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Midline laparotomy | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Expose the retroperitoneal tumour and judge its relation to the great vessels | WHO Time Out before incision (valid) and Midline laparotomy (valid) | checklist procedure |
| 14 | The operation | Mobilise the tumour | WHO Time Out before incision (valid) and Expose the retroperitoneal tumour and judge its relation to the great vessels (valid) | checklist procedure |
| 15 | The operation | Resect the tumour once the pressure is stable | WHO Time Out before incision (valid) and Mobilise the tumour (valid) | checklist procedure |
| 16 | The operation | Label and send the specimen (read back aloud) | Resect the tumour once the pressure is stable (valid) | checklist other |
| 17 | The operation | Clamp the abdominal aorta and both iliac vessels | WHO Time Out before incision (valid) and Resect the tumour once the pressure is stable (valid) | checklist procedure |
| 18 | The operation | Suture the tear in the right common iliac artery | WHO Time Out before incision (valid) and Clamp the abdominal aorta and both iliac vessels (valid) | checklist procedure |
| 19 | The operation | Ligate the infrarenal IVC and the right common iliac vein | WHO Time Out before incision (valid) and Suture the tear in the right common iliac artery (valid) and decision `venous-tear` answered | checklist procedure |
| 20 | The operation | Release the clamps and check haemostasis and the legs' circulation | WHO Time Out before incision (valid) and Ligate the infrarenal IVC and the right common iliac vein (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Release the clamps and check haemostasis and the legs' circulation (valid) | checklist other |
| 22 | The operation | Count and close the abdomen | WHO Time Out before incision (valid) and Release the clamps and check haemostasis and the legs' circulation (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Count and close the abdomen (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `laparotomy`, `exposure`, `mobilisation`, `resection`, `clamping`, `artery-repair`, `caval-ligation`, `declamping`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** expected blood loss and blood, cell salvage, invasive monitoring; ERAS measures (glucose, warming, fluids) in place.
- **Time Out:** procedure and extent of resection, imaging displayed, key vessels and anastomotic plan, bleeding plan confirmed.
- **Sign Out:** haemostasis and anastomoses checked, drain positions, specimens (with margins marked), counts; for a liver resection the total inflow occlusion time recorded; post-operative analgesia, nutrition and early mobilisation planned (ERAS).
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Open abdominal SOP (ERAS): nutrition and anaemia assessed beforehand; warming, goal-directed fluids and glucose control during the operation; haemostasis, anastomoses and counts checked before closure; early feeding and mobilisation afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `dissect-through-surge` Keep squeezing and pulling on the tumour with the pressure at 220/120 mmHg — [Report] The pressure rose to 220/120 mmHg while the tumour was being freed; phentolamine was given, and the tumour was resected only once it was stable. [Interpretation] Going on squeezing a tumour that may be releasing catecholamines drives the pressure higher still and can cause a brain haemorrhage, acute heart failure, myocardial ischaemia or arrhythmia. Stop at once and let the anaesthetist control it with a short-acting α-blocker; never give a β-blocker alone before the α-blocker. If it will not settle, consider stopping the operation and coming back prepared.
- `blind-caval-peel` Tear the tumour off the cava and iliac vessels by blunt force without control above and below — [Report] The tumour was fused to the right common iliac artery and vein and the IVC; all three were torn when it came away, with about 4000 mL of blood loss. The authors' advice is gentle handling, with the cardiac side of the IVC clamped before the cava is handled, so that no clot breaks off to the lungs. [Interpretation] Forced off without control above and below, such tears are very hard to stop. Expose and control the great vessels first, then dissect close on the tumour.

## Decisions and their keys

- **`diagnosis`** — The biopsy suggests a poorly differentiated carcinoma, favouring a urothelial origin. How do you read this mass? **Key:** Paraganglioma, not excluded by the biopsy
- **`plan`** — Which operation do you plan? **Key:** Open resection, ready to control, repair or ligate vessels
- **`risk`** — Beyond the routine, what most needs dealing with before this operation? **Key:** Metanephrines, and α-blockade first if raised
- **`venous-tear`** — The right common iliac artery is repaired. The tears in the IVC and right common iliac vein are extensive and hard to repair, and he has bled a lot. What next? **Key:** Ligate the infrarenal IVC and right common iliac vein
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** ICU care: watch for rebleeding, low pressure, urine output and glucose / Prophylactic anticoagulation at about 24 h, once bleeding is excluded / Check both legs for swelling, pain and circulation: DVT
- **`evidence`** — What does this one case show? **Key:** With collaterals in place, infrarenal ligation was tolerated here

## The reported course (opened in the review phase)

- **Operation record (as reported).** Resection of the retroperitoneal tumour. At operation the tumour was densely adherent to the right common iliac artery, the common iliac vein and the IVC. While it was being mobilised his blood pressure rose transiently to 220/120 mmHg and the anaesthetist gave an α-blocker (phentolamine). Once the pressure was stable the tumour was resected, and tears in the right common iliac artery, common iliac vein and IVC were found; the abdominal aorta and both iliac vessels were clamped and the tear in the right common iliac artery sutured. Because the venous tears were extensive and hard to repair, the infrarenal IVC and the right common iliac vein were ligated and the operation ended. Blood loss was about 4000 mL.
- **Pathology report (as reported).** Retroperitoneal paraganglioma: tumour cells in sheets and cords with large nuclei and prominent nucleoli (HE ×100). Immunohistochemistry: Ki-67 > 5 % in places, S-100 positive, CgA positive, NSE positive, vimentin negative; silver stain negative.
- **Post-operative course and follow-up (as reported).** After the operation he developed haemorrhagic shock, acute kidney injury and DVT in both legs; with supportive treatment in intensive care he recovered and went home. He had no serious venous outflow problem, and the leg DVT was treated with anticoagulation and left no serious after-effects. The authors' practice is to start prophylactic anticoagulation about 24 hours after surgery once active bleeding is excluded. At 22 months there was no recurrence.

## What the report does not say

- Catecholamine symptoms, his usual blood pressure and medicines, allergies, fasting time, previous operations, smoking, alcohol and family history are not recorded in the report.
- Vital signs, laboratory results, whether metanephrines were measured, the approach, the anaesthetic, antibiotic prophylaxis, the clamp time and the transfusion are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 141 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the open abdominal and hepatopancreatobiliary surgery module). The report is brief and does not record the approach, anaesthetic, position or antibiotic prophylaxis: a midline laparotomy, general anaesthesia with an arterial line, the supine position and cefazolin (redosed past 1500 mL of blood loss) are teaching design on usual practice and the guidance. The key to the pre-operative risk decision (metanephrines, and α-blockade first for a functioning tumour) follows the Endocrine Society 2014 guideline and is the evaluation and preparation the authors concede was missing; the simulated operation follows the reported course (the pressure reaching 220/120 mmHg during mobilisation). Prophylactic anticoagulation at about 24 hours is the authors' stated practice. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The DOI is printed as '10.3760/cma.j.cn 113855-20250926-00484' with a space; it is entered without the space, following the CMA DOI pattern, pending registration check.
- To verify: The source is a text PDF; its numbers (9 × 6 cm; 220/120 mmHg; about 4000 mL; Ki-67 > 5 % in places; 22 months' follow-up; about 24 hours after surgery; 2 cm below the renal veins) are entered as printed.
- Source inconsistency: The title speaks of caval resection, but the text records only ligation of the infrarenal IVC and right common iliac vein, with no segment removed; the simulation follows the text.
- Source inconsistency: The case section says the tears were found after the tumour was resected, while the discussion says the major bleeding came while it was being dissected; it asks for 'standard anticoagulation' but records no drug, dose or duration.
- DOI: `10.3760/cma.j.cn113855-20250926-00484` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 吴毅, 王超, 李晓刚, 肖萌萌, 罗成华. 腹膜后副神经节瘤联合下腔静脉切除免重建1例. 中华普通外科杂志. 2025;40(12):987. doi:10.3760/cma.j.cn113855-20250926-00484
2. 唐茂盛, 陈小兵, 罗成华, 等. 累及下腔静脉腹膜后肿瘤患者行下腔静脉部分整段切除免重建术式的安全性评估. 第二军医大学学报. 2021;42(6):693-697.
3. Palacios AR, Schmeusser BN, Midenberg E, Patil D, Xie L, Nabavizadeh R, et al. Resection of retroperitoneal tumors with inferior vena cava involvement without caval reconstruction. J Surg Oncol. 2022;126(7):1306-1315.
4. Tanabe A, Katabami T, Hashimoto S, et al. Japan Endocrine Society clinical practice guideline for the diagnosis and management of pheochromocytoma and paraganglioma 2025. Endocr J. 2026;73(1):115-157.
5. So JS, Epstein JI. GATA3 expression in paragangliomas: a pitfall potentially leading to misdiagnosis of urothelial carcinoma. Mod Pathol. 2013;26:1365-1370.
6. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
7. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
8. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
9. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
10. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
11. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); Endocrine Society Clinical Practice Guideline: Pheochromocytoma and Paraganglioma (2014); Japan Endocrine Society: Clinical Practice Guideline for the Diagnosis and Management of Pheochromocytoma and Paraganglioma (2025).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1649806/case.json --strict
npm run cc -- cases verify cmcr-1649806
npm run cc -- exec --case cmcr-1649806 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/141.json`; edit the brief, not this file.
