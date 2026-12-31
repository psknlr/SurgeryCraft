# cmcr-1666594: Chest tightness and breathlessness on exertion · 62-year-old woman (SOP case, dataset item 006)

活动后胸闷、气短

| Case card | Value |
|---|---|
| Setting / facility | An integrated theatre with a bronchoscopy stack; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | respiratory-medicine, thoracic-surgery / zh-CN + en |
| SOP module | `airway-endoscopy` — Interventional airway endoscopy (气道内镜介入); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 006 (`dataset/006_1666594_经支气管镜切除左主支气管乳头状瘤1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Judge the nature of an intraluminal central-airway tumour from bronchoscopy, biopsy and contrast CT, and state the limits of a small biopsy
2. Choose bronchoscopic resection for a single, stalked, probably benign main-bronchus tumour and say when surgery is needed instead
3. Bring the inspired oxygen to 30 % or less before an energy device is used in a shared airway, and plan for bleeding from a friable tumour
4. Take the procedure through the WHO checklist and the airway-intervention SOP — site and ventilation, specimen to frozen section and paraffin, counts
5. Plan the post-operative watch and long-term surveillance, and explain how a frozen section differs from the final histology

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 62-year-old woman admitted electively. A chest CT for right-sided chest pain in January showed a nodule in the left main bronchus; with no cough or wheeze at the time she did not have a bronchoscopy. Since February she has felt slightly tight-chested and short of breath on exertion and wants it sorted out. Chief complaint: A left main bronchial nodule found over a month ago; chest tightness and breathlessness on exertion.

**History (as the patient gives it).**
- `hpi` — In January I had pain on the right side of my chest and came here. They did a chest CT and said there was a nodule of just over a centimetre in my left main airway, and told me to have a bronchoscopy. The chest pain turned out to be shingles. I had no cough, no phlegm, no tightness or wheeze then, so I didn't have the bronchoscopy.
- `exertion` — Since February, whenever I do anything I feel a bit tight in the chest and short of breath, a little wheezy; I've a slight cough too, not much.
- `pmh` — I had shingles a little over a month ago and still have the nerve pain from it. I also have gallstones — never treated. I haven't had any injuries.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I take gabapentin capsules for the nerve pain the shingles left. I can't remember the dose.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — There's nothing hereditary in my family.
- `social` — People around me have always smoked — I've been breathing second-hand smoke for years.

**Examination.**
- `chest-inspection` Inspect the chest and breathing: No chest deformity, intercostal spaces normal, breasts symmetrical and unremarkable; breathing comfortably.
- `chest-percussion` Percuss the chest: Resonant to percussion on both sides.
- `chest-auscultation` Auscultate the lungs: Breath sounds clear on both sides; no wheezes or crackles.

**Records (available from the start).**
- `ct-jan` Chest CT report (January 2024, at the chest-pain visit) (useful): A nodular high-density shadow in the left main bronchus, about 1.2 cm across; bronchoscopy advised.
- `ct-chest` Chest CT report (17 February 2024) (essential): A nodular high-density shadow in the left main bronchus; increased lucency of the lingula and left lower lobe with thickening of the adjacent bronchial walls — possible small-airway inflammation; scattered strands in both lungs and calcified foci in the right upper and lower lobes.
- `bronchoscopy` Flexible bronchoscopy report (20 February 2024) (essential): Vocal cords move symmetrically; trachea patent with a normal, mobile membranous wall; carina sharp. A roughly round mass blocks the distal left main bronchus and the scope can hardly pass it; 5 biopsies and brushings taken there for acid-fast and Gram staining and histology — the tissue is friable and bleeds easily. The left upper and lower lobe bronchi and all the right-sided bronchi are patent, with no new growth or narrowing.
- `biopsy` Bronchoscopic biopsy histology (first bronchoscopy) (essential): (Left main bronchial lesion) papillary hyperplasia of the squamous epithelium of the mucosa.
- `contrast-ct` Contrast-enhanced chest CT report (21 February 2024) (essential): Nodular high-density shadow in the left main bronchus; with the enhancement, most likely a new growth.
- `echo` Echocardiogram report (useful): EF 63 %, FS 34 %; aortic sclerosis; reduced left ventricular diastolic function with normal systolic function; trace tricuspid regurgitation on colour flow.
- `bloods` Pre-operative blood tests (useful): Full blood count, CRP, coagulation panel, infection screen (four tests), CEA, liver and kidney function and glucose: recorded in the report as 'negative' (nothing abnormal), without values.

**Diagnosis.** A new growth in the distal left main bronchus (roughly round, about 1.2 cm, blocking the lumen, friable and bleeding easily), with squamous papillary hyperplasia on the first biopsy — most likely benign (a bronchial papilloma); post-herpetic neuralgia; gallstones.

**Operation.** Flexible bronchoscopic resection of the left main bronchial tumour under general anaesthesia through a laryngeal mask (snare on the argon high-frequency electrosurgical unit, retrieval with a foreign-body basket) — the distal left main bronchus.

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | General anaesthesia with a laryngeal mask airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 8 | Theatre: checks and anaesthesia | Supine, head and neck neutral | General anaesthesia with a laryngeal mask airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and General anaesthesia with a laryngeal mask airway and Supine, head and neck neutral (valid) | checklist consult |
| 10 | The operation | Pass the flexible bronchoscope through the laryngeal mask | WHO Time Out before incision (valid) | checklist procedure |
| 11 | The operation | Inspect the distal left main bronchial tumour and its stalk | WHO Time Out before incision (valid) and Pass the flexible bronchoscope through the laryngeal mask (valid) | checklist procedure |
| 12 | The operation | Pass the snare through the working channel and loop it round the tumour | WHO Time Out before incision (valid) and Inspect the distal left main bronchial tumour and its stalk (valid) | checklist procedure |
| 13 | The operation | Snare on the argon high-frequency unit: tighten, coagulate and cut in turn until the tumour is off | WHO Time Out before incision (valid) and Pass the snare through the working channel and loop it round the tumour (valid) and decision `fire-safety` answered | checklist procedure |
| 14 | The operation | Retrieve the resected tumour with a foreign-body basket | WHO Time Out before incision (valid) and Snare on the argon high-frequency unit: tighten, coagulate and cut in turn until the tumour is off (valid) | checklist procedure |
| 15 | The operation | Label and send the specimen (read back aloud) | Retrieve the resected tumour with a foreign-body basket (valid) | checklist other |
| 16 | The operation | Inspect the resection bed and the lumen beyond, and confirm there is no bleeding | WHO Time Out before incision (valid) and Retrieve the resected tumour with a foreign-body basket (valid) | checklist procedure |
| 17 | The operation | Send a frozen section and wait for the result | WHO Time Out before incision (valid) and Inspect the resection bed and the lumen beyond, and confirm there is no bleeding (valid) | checklist other |
| 18 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Send a frozen section and wait for the result (valid) | checklist other |
| 19 | The operation | Withdraw the scope and finish; the anaesthetist removes the laryngeal mask and wakes her | WHO Time Out before incision (valid) and Send a frozen section and wait for the result (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 20 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the scope and finish; the anaesthetist removes the laryngeal mask and wakes her (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 21 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 22 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `scope-in`, `inspect`, `snare`, `resection`, `retrieval`, `wound-check`, `frozen`, `finish`; the closing count comes
before `finish`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** shared-airway plan (anaesthetist and operator), rigid and flexible bronchoscopes, suction, haemostatic drugs and tools; airway fire risk assessed.
- **Time Out:** lesion site (tracheal or bronchial segment), ventilation mode, inspired oxygen and energy-device rules (fire prevention), bleeding and airway-obstruction plans confirmed.
- **Sign Out:** airway patency and bleeding checked, specimens, ventilation; airway watch and oximetry afterwards.
- **Counted items:** bronchoscope accessories (snare, foreign-body basket), syringes, swabs and instruments
- **Teaching point:** Airway intervention SOP: the shared airway is planned beforehand; with diathermy, laser or argon the inspired oxygen is reduced to the lowest tolerated (usually ≤ 30 %) to lower the risk of airway fire, and the anaesthetist and operator agree before each use; if there is a fire, the tube comes out, all airway gases stop and saline goes in at once; bleeding has a plan (suction, cold saline, haemostasis, isolation).
- **Colleagues correct:** High inspired oxygen is safer during airway diathermy.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `energise-high-oxygen` Switch on the argon high-frequency current with the inspired oxygen still high — [Interpretation] Oxygen-rich gas, an energy device and fuel (the laryngeal mask, the scope, the tissue) in the same airway can ignite and burn the airway, even fatally. [Guideline] ASA fire advisory (2013): bring the delivered oxygen down to the minimum that avoids hypoxia and wait a few minutes before using an ignition source. [Simulation] This case uses 30 % as the ceiling; it is a common figure, and the advisory itself gives no number.
- `forceps-avulsion` Tear the tumour out piece by piece with biopsy forceps — [Report] The tissue was friable and bled easily at the first biopsy. [Interpretation] Tearing at it repeatedly in the left main bronchus without coagulation can flood the airway and spill into the other lung, bleeding that is hard to control through the scope, and it leaves no intact specimen. Snare it, coagulate and cut in turn, and retrieve it whole in a basket.

## Decisions and their keys

- **`diagnosis`** — After the bronchoscopy, the biopsy and the contrast CT, what is the left main bronchial lesion most likely to be? **Key:** A probably benign intraluminal tumour, most likely a papilloma
- **`plan`** — After the multidisciplinary discussion, which treatment is chosen? **Key:** Bronchoscopic snare resection under GA, removed whole for histology
- **`risk`** — Beyond the routine, what in this procedure most needs its own plan? **Key:** A friable tumour that bleeds: a bleeding plan in a shared airway
- **`fire-safety`** — The snare is round the tumour and connected to the argon high-frequency unit. What must happen before the current goes on? **Key:** Ask the anaesthetist to bring the FiO2 to 30 % or less, then activate
- **`postop`** — Early after the procedure and after discharge, what are the priorities? (Select all that apply) **Key:** Watch for haemoptysis and watch the breathing and oxygen saturation / Chase the paraffin histology and immunohistochemistry / Regular chest CT and bronchoscopy for recurrence and malignant change
- **`evidence`** — What does this one case show? **Key:** One case: a stalked tumour snared through the scope, no recurrence at 14 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 1 March 2024, after a multidisciplinary discussion and a full talk with the family, and because of the bleeding risk, the bronchoscope was passed through a laryngeal mask under general anaesthesia: a spherical new growth sat in the distal left main bronchus. A snare on the argon high-frequency unit was tightened with coagulation and cut in turn, advancing slowly until the tumour was completely off, and a foreign-body basket retrieved it. Frozen section: squamous papilloma with stromal fibrous proliferation, to be settled on paraffin with extra sampling. The team waited for the frozen result; the bed did not bleed.
- **Pathology report (as reported).** Frozen section: squamous papilloma with stromal fibrous proliferation. Paraffin histology (1 March 2024, left lung): squamous papillary hyperplasia with stromal fibrous proliferation and infiltrating epithelioid tumour cells; mucoepidermoid carcinoma not excluded, immunohistochemistry advised (13 antibodies including CK5/6 — the results are not given). Final diagnosis: bronchial papilloma.
- **Post-operative course and follow-up (as reported).** Afterwards her slight cough, exertional chest tightness and wheeze settled, with no fever or haemoptysis. CT at 10 days: the left main bronchial shadow smaller and closely attached to the wall. CT at one year (May 2025): no clear nodule in the left main bronchus, no recurrence. At 14 months she was well with no recurrence and stays under follow-up.

## What the report does not say

- Allergies, previous operations, fasting time, her own smoking and drinking, height and weight and vital signs are not recorded in the report.
- The anaesthetic drugs, ventilation settings, inspired oxygen, energy settings, procedure time and blood loss are not recorded; the immunohistochemistry results are not given.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 006 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the interventional airway endoscopy module). The anaesthetic drugs and ventilation, lowering the inspired oxygen before activation, the position, the bleeding plan and VTE prophylaxis are teaching design based on the guidance; no antibiotic prophylaxis (an airway endoscopic procedure). The steps, frozen and paraffin histology and follow-up are as reported. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The pre-operative 'slight cough and wheeze' come from the outcome sentence ('her slight cough, exertional chest tightness and wheeze settled'); the history itself records only mild exertional chest tightness and breathlessness.
- To verify: 'Long-term second-hand smoke' comes from the authors' discussion of the cause; whether she herself smokes or drinks is not recorded.
- To verify: '氩气高频电' is rendered as the 'argon high-frequency electrosurgical unit'; the equipment and whether argon plasma coagulation was also used are not stated.
- Source inconsistency: The discussion says the nodule was found 'at a health check', while the case section says it was found on a CT for right-sided chest pain (shingles); the simulation follows the case section.
- Source inconsistency: The paraffin report says 'infiltrating epithelioid tumour cells, mucoepidermoid carcinoma not excluded, immunohistochemistry advised', no immunohistochemistry result is given, yet the final diagnosis is bronchial papilloma; the abstract calls the May 2025 CT 'improved' while the text says no clear nodule at one year.
- DOI: the source prints `10.3760/cma.cmcr20251012-04770`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 周桂智, 杨艳丽, 洪超煜, 王艳. 经支气管镜切除左主支气管乳头状瘤1例. 中国临床案例成果数据库. 2026;8.
2. Mahmood K, Frazer-Green L, Gonzalez AV, Shofer SL, Argento AC, Welsby I, et al. Management of central airway obstruction: an American College of Chest Physicians clinical practice guideline. Chest. 2025;167(1):283-295.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Apfelbaum JL, Caplan RA, Barker SJ, Connis RT, Cowles C, Ehrenwerth J, et al. Practice advisory for the prevention and management of operating room fires: an updated report by the American Society of Anesthesiologists Task Force on Operating Room Fires. Anesthesiology. 2013;118(2):271-290.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ASA Practice Advisory for the Prevention and Management of Operating Room Fires (2013); British Thoracic Society guideline for diagnostic flexible bronchoscopy in adults (2013); American College of Chest Physicians clinical practice guideline on the management of central airway obstruction (2025).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1666594/case.json --strict
npm run cc -- cases verify cmcr-1666594
npm run cc -- exec --case cmcr-1666594 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/006.json`; edit the brief, not this file.
