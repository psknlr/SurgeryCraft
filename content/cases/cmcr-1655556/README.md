# cmcr-1655556: Chest tightness, breathlessness and weight loss for a month; acute breathing difficulty for two hours · 57-year-old woman (SOP case, dataset item 092)

胸闷、气促伴消瘦1个月，呼吸困难2小时

| Case card | Value |
|---|---|
| Setting / facility | The thoracic theatre (thoracoscopy); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | thoracic-surgery / zh-CN + en |
| SOP module | `thoracic` — Thoracic surgery (thoracoscopic or open) (胸外科手术（胸腔镜/开胸）); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 092 (`dataset/092_1655556_手术治疗巨大胸腔孤立性纤维瘤1例并文献复习.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a giant pleural tumour compressing the airway, and its paraneoplastic hypoglycaemia, from the signs, CT, blood gas and glucose
2. Explain why excision, and not another weaning trial, was chosen when weaning failed
3. Take the operation through the WHO checklist and the thoracic SOP — the intubated airway checked, the lateral turn, unseen pedicle vessels exposed before they are divided
4. Set the post-operative priorities: re-expansion oedema, weaning, glucose and the drain
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 57-year-old woman, a chemical factory worker. A month of chest tightness, breathlessness and weight loss; brought in urgently by her family after two hours of breathing difficulty. Intubated and ventilated since admission; now alert, but cannot be weaned. Chief complaint: Chest tightness, breathlessness and weight loss for a month; breathing difficulty for two hours.

**History (as the companion gives it).**
- `hpi` — A month ago, for no reason we could see, her chest got tight and she got short of breath — worse when she did anything, easing slowly when she rested. We didn't think much of it and she didn't see anyone.
- `acute` — About two hours before we got here she suddenly couldn't breathe, so we rushed her in.
- `weight` — She's lost weight — about 4 kg in a month.
- `pmh` — What illnesses she has had before — I couldn't list them; it would be in the notes. *(unrecorded: the companion cannot say)*
- `psh` — Whether she has had other operations — I can't say for certain. *(unrecorded: the companion cannot say)*
- `medications` — I couldn't tell you what she takes — I don't remember the names. *(unrecorded: the companion cannot say)*
- `allergies` — Whether she is allergic to any medicine — I honestly couldn't say. *(unrecorded: the companion cannot say)*
- `fasting` — When she last ate or drank — I don't remember exactly. *(unrecorded: the companion cannot say)*
- `family` — I don't really know about illness in the family. *(unrecorded: the companion cannot say)*
- `social` — She works in a chemical factory. Whether she smokes or drinks — I couldn't say for sure.

**Examination.**
- `general` General state: consciousness and lip colour (on admission): On admission she was apathetic, with cyanosed lips.
- `percussion` Inspect and percuss the chest: Symmetrical chest; the right lower zone is stony dull to percussion.
- `lung-auscultation` Auscultate both lungs: Reduced breath sounds in the right upper zone and none in the right lower zone; coarse breath sounds on the left with scattered crackles.

**Records (available from the start).**
- `abg` Arterial blood gas (on admission) (essential): pH 7.446, PaO2 70.2 mmHg, PaCO2 68.0 mmHg, actual base excess 18.6 mmol/L, actual bicarbonate 46.70 mmol/L, lactate 1.6 mmol/L (the report does not state the inspired oxygen).
- `glucose` Blood glucose (with liver and renal tests, on admission) (essential): Glucose 1.12 mmol/L (the report gives no other liver or renal results).
- `ct` Contrast-enhanced chest CT (report) (essential): A giant mass filling the right hemithorax, with fairly smooth, regular margins and heterogeneous density (21–49 HU) containing multiple mixed high- and low-density spots and patches; progressive mild-to-moderate heterogeneous enhancement. The mediastinum is pushed to the left and the trachea compressed.
- `icu-course` Course since admission (intensive care record) (essential): Admission diagnoses: giant right intrathoracic mass of unknown nature; type II respiratory failure; hypoglycaemia of unknown cause. Intubated and ventilated at once; with treatment of the respiratory failure, glucose and fluids she became alert, but weaning trials failed and she could not be extubated — put down to compression of the trachea by the mass. After discussion, emergency surgery was planned.

**Diagnosis.** A giant right intrathoracic mass (pathology: solitary fibrous tumour, 23.5 × 19.0 cm) compressing the right lung, right main bronchus and trachea and pushing the mediastinum left; type II respiratory failure with failure to wean; hypoglycaemia (tumour-related — Doege–Potter syndrome likely).

**Operation.** Right thoracotomy and excision of a giant intrathoracic mass under general anaesthesia — the right hemithorax.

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
| 9 | Theatre: checks and anaesthesia | Left lateral decubitus (right side up) | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Left lateral decubitus (right side up) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Right thoracotomy through the 7th intercostal space | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Explore the tumour: size, consistency, capsule, pedicle and any spread | WHO Time Out before incision (valid) and Right thoracotomy through the 7th intercostal space (valid) | checklist procedure |
| 15 | The operation | Divide the diaphragmatic pedicle with the ultrasonic scalpel, taking the invaded part of the diaphragm | WHO Time Out before incision (valid) and Explore the tumour: size, consistency, capsule, pedicle and any spread (valid) | checklist procedure |
| 16 | The operation | A 4 cm auxiliary incision in the 9th interspace, right posterior axillary line, to define the posterior mediastinal pedicle vessels | WHO Time Out before incision (valid) and Divide the diaphragmatic pedicle with the ultrasonic scalpel, taking the invaded part of the diaphragm (valid) and decision `pedicle-plan` answered | checklist procedure |
| 17 | The operation | Divide the posterior mediastinal pedicle with a linear cutting stapler and deliver the tumour whole | WHO Time Out before incision (valid) and A 4 cm auxiliary incision in the 9th interspace, right posterior axillary line, to define the posterior mediastinal pedicle vessels (valid) | checklist procedure |
| 18 | The operation | Label and send the specimen (read back aloud) | Divide the posterior mediastinal pedicle with a linear cutting stapler and deliver the tumour whole (valid) | checklist other |
| 19 | The operation | Reconstruct the diaphragm: release the crus and close with everting horizontal mattress sutures to relieve tension | WHO Time Out before incision (valid) and Divide the posterior mediastinal pedicle with a linear cutting stapler and deliver the tumour whole (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Reconstruct the diaphragm: release the crus and close with everting horizontal mattress sutures to relieve tension (valid) | checklist other |
| 21 | The operation | Haemostasis, chest drain, re-inflate the lung and test for air leak, close the chest | WHO Time Out before incision (valid) and Reconstruct the diaphragm: release the crus and close with everting horizontal mattress sutures to relieve tension (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Haemostasis, chest drain, re-inflate the lung and test for air leak, close the chest (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `thoracotomy`, `explore`, `diaphragm-pedicle`, `aux-incision`, `pedicle-staple`, `diaphragm-repair`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** ventilation plan (for one-lung ventilation, a double-lumen tube or bronchial blocker) and fibreoptic bronchoscope ready; expected blood loss and blood; positioning aids.
- **Time Out:** side and lobe or segment, imaging displayed; with one-lung ventilation, tube position rechecked by bronchoscope after the turn, and lung isolation confirmed before the first port or the pleura is opened.
- **Sign Out:** chest drain primed and connected, re-expansion and air-leak test, specimens; post-operative analgesia and chest physiotherapy planned.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Thoracic SOP: with one-lung ventilation, the double-lumen tube is confirmed by bronchoscope before and after the turn, and lung isolation is confirmed and that lung no longer ventilated before the pleura is opened under control; the drain primed and connected before re-expansion; early mobilisation and breathing exercises afterwards (ERAS lung surgery).
- **Colleagues correct:** The first port can go in before the lung is down.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `blind-pedicle` Cut blindly through the posterior mediastinal pedicle with the ultrasonic scalpel without seeing its vessels — [Report] The tumour could not be turned and the vessels in the posterior pedicle were unknown; the authors warn that bleeding would narrow the view and working space further and be hard to stop. [Interpretation] The pedicle of a giant solitary fibrous tumour often carries large feeders, and once cut blindly a retracted vessel is very hard to reach. Define the vessels first through an auxiliary incision or with thoracoscopic help, then staple or ligate them.
- `force-mass` Force the giant tumour over and lever it out to reach the pedicle — [Report] The tumour was about 23 × 19 cm, hard, broadly attached to the diaphragm and posterior mediastinum, and could not be turned. [Interpretation] Forcing it over tears the pedicle vessels and the diaphragm and can suddenly compress the heart and great vessels, with hypotension or even arrest. Divide the visible pedicle step by step and deal with the unseen part through an auxiliary incision; if the pressure falls, let go at once so that the tumour drops back.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** A giant right pleural tumour compressing the airway, with tumour hypoglycaemia
- **`plan`** — What do you do next? **Key:** Urgent right thoracotomy to remove the tumour whole and free the airway
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Unseen pedicle vessels: blood ready and a plan to control bleeding
- **`pedicle-plan`** — The tumour will not turn and the vessels in the posterior mediastinal pedicle cannot be seen. How do you deal with it? **Key:** Add a small incision to see the vessels, then staple
- **`postop`** — In the first 48 hours after the operation, what are the priorities? (Select all that apply) **Key:** Watch for re-expansion oedema and assess for extubation / Keep checking glucose to see whether the hypoglycaemia has gone with the tumour / Watch the chest drain for blood and air leak
- **`evidence`** — What does this one case show? **Key:** Excision ended compression and hypoglycaemia; no recurrence at 2 years, follow-up continues

## The reported course (opened in the review phase)

- **Operation record (as reported).** Emergency right thoracotomy under general anaesthesia through the 7th interspace: a hard mass about 23 × 19 cm with an intact capsule and a broad pedicle to the posterior mediastinal pleura and diaphragm, markedly compressing the right lung and bronchus; no spread on the visceral pleura or pericardium. The diaphragmatic pedicle was divided continuously with the ultrasonic scalpel; because the mass was too big to turn and the posterior pedicle vessels were unknown, a 4 cm auxiliary incision was made in the 9th interspace at the right posterior axillary line, the vessels defined and the pedicle divided with a disposable linear cutting stapler, and the mass removed completely. The discussion adds that the dome of the diaphragm was locally invaded: part of it was resected and reconstructed, the crural muscle released and the repair closed with continuous horizontal everting interrupted mattress sutures to relieve tension and prevent a hernia. She returned to the ward intubated.
- **Pathology report (as reported).** (Right pleural cavity) solitary fibrous tumour, about 23.5 × 19.0 cm. Spindle cells in fascicles or interlacing bundles with mitoses, stromal fibrosis and collagen degeneration with inflammatory cells. Immunohistochemistry: vimentin +, CD99 +, Bcl-2 +, CD34 +, CK −, LCA −, S-100 −, SMA (vessels +), desmin −, ALK −, calponin weakly +, Ki-67 about 15 %.
- **Post-operative course and follow-up (as reported).** Extubated and off the ventilator on day 2. Bedside chest film on day 5: the effusion absorbed and the lung well re-expanded. Followed for two years: no recurrence on chest CT, glucose in the normal range and no further hypoglycaemia.

## What the report does not say

- Past history, medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- Vital signs, insulin and C-peptide, lung isolation, the position, blood loss and transfusion, drainage and closure and antibiotic prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 092 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the thoracic surgery (thoracoscopic or open) module). She was intubated on arrival, so a relative gives the history; the report says only 'family', and making him her husband is teaching design. The diaphragmatic invasion and its partial resection and reconstruction come from the report's discussion. Lung isolation, the position, prophylaxis, drainage and closure are teaching design based on the guidance. The report says only that she was admitted to the department and returned 'to the ward' intubated; placing her in intensive care before and after the operation is teaching design. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The scanned numbers (each blood gas value, glucose 1.12 mmol/L, 23 × 19 cm, 7th and 9th interspaces, the 4 cm incision, Ki-67 about 15 %) were checked against the page images; OCR misreadings of 膈肌 (diaphragm) were corrected from the images.
- Source inconsistency: The operative finding and the specimen legend give 23 × 19 cm, the pathology report 23.5 × 19.0 cm; the simulation quotes each where it appears.
- Source inconsistency: The text says the tumour's capsule was intact, while the discussion says the dome of the diaphragm was locally invaded and partly resected; both are quoted, and the margin status is not given.
- DOI: `10.3969/j.issn.1009-6663.2024.07.030` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 蔡伟斌, 易云峰, 陈检明, 钟京. 手术治疗巨大胸腔孤立性纤维瘤1例并文献复习. 临床肺科杂志. 2024;29(7):1130-1131,1134. doi:10.3969/j.issn.1009-6663.2024.07.030
2. Demicco EG, Griffin AM, Gladdy RA, Dickson BC, Ferguson PC, Swallow CJ, et al. Comparison of published risk models for prediction of outcome in patients with extrameningeal solitary fibrous tumour. Histopathology. 2019;75(5):723-737.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Batchelor TJP, Rasburn NJ, Abdelnour-Berchtold E, Brunelli A, Cerfolio RJ, Gonzalez M, et al. Guidelines for enhanced recovery after lung surgery: recommendations of the Enhanced Recovery After Surgery (ERAS) Society and the European Society of Thoracic Surgeons (ESTS). Eur J Cardiothorac Surg. 2019;55(1):91-115.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society/ESTS guidelines for enhanced recovery after lung surgery (2019).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655556/case.json --strict
npm run cc -- cases verify cmcr-1655556
npm run cc -- exec --case cmcr-1655556 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/092.json`; edit the brief, not this file.
