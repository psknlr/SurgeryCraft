# cmcr-1656623: Recurrent palpitations, sweating and fatigue for 12 months · 67-year-old woman (SOP case, dataset item 076)

反复心慌、多汗、乏力12个月

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | hepatobiliary-surgery, general-surgery / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 076 (`dataset/076_1656623_荧光腹腔镜下切除胰岛素瘤1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise organic hypoglycaemia from fasting or morning attacks, relief with food and a low glucose, rather than calling it psychiatric
2. State the biochemical proof an insulinoma diagnosis needs and identify what this record lacks
3. Plan perioperative glucose care for an insulinoma: dextrose while fasting and scheduled checks under anaesthesia
4. Take the operation through the WHO checklist and the laparoscopy SOP, confirming removal with a second fluorescence check and glucose
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 67-year-old woman admitted electively. For 12 months she has had recurring mornings of palpitations, sweating and weakness, and is in a daze during them. Chief complaint: Recurrent palpitations, sweating and fatigue for 12 months.

**History (as the patient gives it).**
- `hpi` — It's been about a year, on and off. Mostly when I get up in the morning — my heart races, I sweat, I've no strength and I'm in a daze, and I'm listless all day.
- `meals` — When I'm hungry I get dizzy, and once I've had a meal it settles.
- `pmh` — I was seen at another hospital and they said it was a mental problem. Other illnesses — I couldn't list them for you.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General inspection: breathing, height and weight: Breathing calm; height 160 cm, weight 85 kg (a BMI of about 33 kg/m² calculated from them).
- `abdomen` Examine the abdomen: Abdomen soft; no positive signs.

**Records (available from the start).**
- `ct` Contrast-enhanced abdominal CT (report) (essential): A nodular lesion in the head–neck region of the pancreas, 1.0 cm × 1.1 cm, with a locally irregular margin and marked enhancement.
- `labs` Fasting blood chemistry (essential): Fasting glucose 3.12 mmol/L, potassium 3.83 mmol/L, sodium 142 mmol/L, calcium 2.00 mmol/L.

**Diagnosis.** Insulinoma of the pancreatic head–neck region (a 1.0 cm × 1.1 cm markedly enhancing nodule on CT): recurrent morning and fasting neuroglycopenic and adrenergic symptoms relieved by food, fasting glucose 3.12 mmol/L; previously labelled a psychiatric disorder elsewhere.

**Operation.** Laparoscopic excision of a pancreatic insulinoma guided by indocyanine green (ICG) fluorescence — the lesion in the pancreatic head–neck region.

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
| 8 | Theatre: checks and anaesthesia | Supine with head-up tilt | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with head-up tilt (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Establish pneumoperitoneum and place the ports under vision | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Expose the pancreas and find the tumour | WHO Time Out before incision (valid) and Establish pneumoperitoneum and place the ports under vision (valid) | checklist procedure |
| 14 | The operation | Give ICG 8.0 mg as a rapid IV push and locate the tumour in fluorescence mode | WHO Time Out before incision (valid) and Expose the pancreas and find the tumour (valid) | checklist procedure |
| 15 | The operation | Mark the tumour's boundary under fluorescence guidance | WHO Time Out before incision (valid) and Give ICG 8.0 mg as a rapid IV push and locate the tumour in fluorescence mode (valid) | checklist procedure |
| 16 | The operation | Excise the tumour along the mark and bag it | WHO Time Out before incision (valid) and Mark the tumour's boundary under fluorescence guidance (valid) | checklist procedure |
| 17 | The operation | Inject ICG again and check the remaining pancreas | WHO Time Out before incision (valid) and Excise the tumour along the mark and bag it (valid) and decision `completeness` answered | checklist procedure |
| 18 | The operation | Check haemostasis on the pancreas and retrieve the specimen through a port | WHO Time Out before incision (valid) and Inject ICG again and check the remaining pancreas (valid) | checklist procedure |
| 19 | The operation | Label and send the specimen (read back aloud) | Check haemostasis on the pancreas and retrieve the specimen through a port (valid) | checklist other |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Check haemostasis on the pancreas and retrieve the specimen through a port (valid) | checklist other |
| 21 | The operation | Release the pneumoperitoneum, close the ports and recheck the glucose | WHO Time Out before incision (valid) and Check haemostasis on the pancreas and retrieve the specimen through a port (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Release the pneumoperitoneum, close the ports and recheck the glucose (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `exposure`, `icg`, `mark`, `excise`, `icg-recheck`, `retrieval`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** laparoscopy tower, insufflator, CO₂ supply and energy platform checked; open conversion set on standby.
- **Time Out:** site and side, imaging displayed, insufflation pressure limit, critical steps and when the team would convert to open.
- **Sign Out:** pneumoperitoneum released, port sites checked and fascia closed, specimen retrieved and labelled, counts; for a liver resection the total inflow occlusion (Pringle) time recorded; watch for bleeding, bowel function and shoulder-tip pain.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Laparoscopy SOP: the first entry is made by the technique the team knows and the abdomen is inspected for injury straight away; every further port goes in under direct vision; the lowest insufflation pressure that allows the operation; when the anatomy is unclear the team stops, calls for help or converts — conversion is not failure.
- **Colleagues correct:** Secondary ports can be inserted without looking.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `deep-energy-dissection` Dig deep into the pancreatic neck with an energy device before the main duct is located — [Interpretation] The main pancreatic duct runs through the neck: cutting or burning blindly in depth can divide or scorch it and cause a pancreatic fistula. Dissect close to the tumour along its boundary, measure the distance to the main duct with intra-operative ultrasound first, and change the operation or convert if it is too close. [Guideline] ENETS 2023 suggests enucleation for tumours under about 2 to 3 cm that lie at least 3 mm from the main duct. [Report] The distance is not recorded.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Fasting hypoglycaemia from a pancreatic insulinoma
- **`plan`** — Which treatment do you plan for her? **Key:** Prove it with insulin and C-peptide, then excise it locally by laparoscopy
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Hypoglycaemia while fasting and anaesthetised: dextrose and scheduled checks
- **`completeness`** — The tumour is out. Before you finish the resection, how do you check that the functioning tumour has gone? **Key:** Ultrasound of the whole pancreas, plus ICG and glucose
- **`postop`** — In the first days after the operation, what are the priorities? (Select all that apply) **Key:** Scheduled glucose checks for rebound highs or persisting lows / Watch for pancreatic leak or bleeding: pain, pulse, drain / Early mobilisation and VTE prophylaxis as planned
- **`evidence`** — What does this one case show? **Key:** In one patient, fluorescence-guided excision worked, short term

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 24 November 2021, fluorescence laparoscopic excision of the insulinoma. The tumour lay in the neck of the pancreas, 1.5 cm × 1.0 cm and firm; point-of-care glucose 2.6 mmol/L. Once the pancreas was fully exposed, ICG 8.0 mg was given as a rapid IV push: after 30 s the tumour in the neck turned dark green first, then the whole pancreas, omentum and liver fluoresced. The pancreatic tissue was marked and the tumour excised (the removed tissue still fluoresced); a second ICG injection showed no fluorescence in the remaining pancreas. Glucose at the end: 4.3 mmol/L.
- **Pathology report (as reported).** Consistent with a neuroendocrine tumour, considered an islet cell tumour. Gross: 1.2 cm × 1.0 cm × 0.5 cm. Immunohistochemistry: Syn 3+, PR +/−, β-catenin membranous +, SOX-11 −, TFE3 −, CgA −, CK −, AACT −; Ki-67 staining unsatisfactory.
- **Post-operative course and follow-up (as reported).** Post-operative anti-infective and supportive treatment; no hypoglycaemic symptoms; discharged on day 8 with a normal fasting glucose. No recurrence at the 6-month review; at 10 months' follow-up (24 September 2022) she was well, on no insulin, with no clear abnormality of fasting glucose.

## What the report does not say

- Previous operations, medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- Vital signs, serum insulin and C-peptide, the anaesthetic, antibiotics, position, drain and blood loss are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 076 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the laparoscopic abdominal surgery module). The anaesthetic, position, antibiotic prophylaxis, access and ports, exposure, haemostasis and closure are teaching design based on the guidance; the intra-operative glucose values, ICG dose and the fluorescence findings are the report's. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The report says only that the pancreatic tissue was marked and the tumour excised, not whether it was an enucleation or a local excision with a rim of pancreas; the simulation calls it a local excision.
- Source inconsistency: The tumour's size differs in three places: 1.0 × 1.1 cm on CT, 1.5 × 1.0 cm at operation and 1.2 × 1.0 × 0.5 cm in the gross specimen (figure legend); CT places it in the head–neck, the operation in the neck. The simulation gives each as the report does.
- DOI: none printed in the source.

## References

1. 尹宏祥, 杨柳生, 盛明辉, 孙艳军. 荧光腹腔镜下切除胰岛素瘤1例. 武警医学. 2024;35(9):795-796,805.
2. Hofland J, Falconi M, Christ E, Castaño JP, Faggiano A, Lamarca A, et al. European Neuroendocrine Tumor Society 2023 guidance paper for functioning pancreatic neuroendocrine tumour syndromes. J Neuroendocrinol. 2023;35(8):e13318.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002); Endocrine Society Clinical Practice Guideline: Evaluation and Management of Adult Hypoglycemic Disorders (2009); ENETS 2023 guidance paper for functioning pancreatic neuroendocrine tumour syndromes.

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1656623/case.json --strict
npm run cc -- cases verify cmcr-1656623
npm run cc -- exec --case cmcr-1656623 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/076.json`; edit the brief, not this file.
