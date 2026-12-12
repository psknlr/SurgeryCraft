# cmcr-1654552: Painful, difficult swallowing for six months, worse for two · 51-year-old man (SOP case, dataset item 127)

吞咽痛、吞咽困难半年，加重2个月

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | otolaryngology, oncology / zh-CN + en |
| SOP module | `head-neck` — Thyroid, parathyroid and laryngotracheal surgery (甲状腺、甲状旁腺与喉气管手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-10. **Not clinician-reviewed.** |
| Source | Dataset item 127 (`dataset/127_1654552_…`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose supraglottic laryngeal cancer with pulmonary TB whose activity is not excluded, from the biopsy, laryngoscopy, laryngeal and chest CT and sputum results
2. Weigh larynx-preserving surgery, total laryngectomy and chemoradiotherapy, and state the grounds for this patient's choice
3. Put TB airborne precautions and a difficult-airway plan into the Sign In and the Time Out
4. Open the trachea without an airway fire or aerosol escape: oxygen down, cold knife, cuff up and filter on at once
5. Set the early post-operative priorities: anti-TB treatment, tracheostomy care and tube feeding

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 51-year-old man admitted electively. Six months of painful swallowing and food sticking, with a hoarse voice, worse over the last two months; he had a laryngeal biopsy elsewhere and has come for surgery. Chief complaint: Painful and difficult swallowing for six months, worse for two months.

**History (as the patient gives it).**
- `hpi` — Six months ago, for no reason I know of, swallowing started to hurt; then food went down worse and worse and my voice went hoarse. Our local hospital gave me something for the inflammation and painkillers — no change. These two months it's been worse; they took a piece from my throat for testing there and said it was cancer of the voice box, so I was sent here for the operation.
- `constitutional` — No fevers, and no sweats at night. I don't have a tickly cough, and I've never seen blood in my phlegm.
- `ward-symptoms` — Since I came in the throat has hurt more and more — it gets in the way of eating — and at night lying down I feel stifled, worse than before.
- `wishes` — I want the operation, the sooner the better. The doctors told me and my family that the TB in my lungs could spread or flare up after an operation, and that radiotherapy and chemotherapy were an option instead; we talked it over, we accept the risk, and I still want the operation.
- `pmh` — I had TB of the lungs. A year ago I was treated at our local TB hospital — anti-TB drips, then rifampicin tablets and something to protect the liver — and I was cured, so I went home.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` Blood pressure, temperature and body mass index: Blood pressure 147/85 mmHg, temperature 36.5 °C, body mass index 27 kg/m².

**Records (available from the start).**
- `biopsy` Laryngeal biopsy from the referring hospital (report) (essential): Laryngeal biopsy at the local hospital: laryngeal carcinoma.
- `laryngoscopy` Videolaryngostroboscopy (report) (essential): A cauliflower-like mass on the lingual surface of the epiglottis, involving the right aryepiglottic fold and the medial wall of the piriform sinus; both vocal cords move normally.
- `larynx-ct` Contrast-enhanced CT of the larynx (report) (essential): A mass at the right side of the epiglottis and the aryepiglottic fold, probably malignant; metastatic nodes in the upper jugular chain on both sides, the largest on the right, about 1.4 cm across.
- `chest-ct` Chest CT (3 June 2022, report) (essential): (1) Multiple nodules and fibrous strands in both lungs, with a cavitating nodule in the right lower lobe — pulmonary tuberculosis first considered; (2) local bronchiectasis with infection in the right lower lobe; (3) an enlarged left thyroid lobe of uneven density.
- `sputum-1` First sputum test for tuberculosis (concentration smear and mycobacterial PCR) (essential): The respiratory physicians advised repeated sputum concentration and PCR. First sample, 6 June 2022: mycobacterial PCR negative; concentrated smear: no acid-fast bacilli seen.
- `sputum-2` Second sputum test for tuberculosis (essential): Second sample collected on the morning of 9 June 2022, the day of the operation; the result is not back yet.
- `pft` Pulmonary function tests (report) (useful): All pulmonary function indices are normal.

**Diagnosis.** Supraglottic laryngeal cancer (cT2N1M0; right side of the lingual epiglottis, involving the right aryepiglottic fold and the medial wall of the piriform sinus) with pulmonary tuberculosis (cavitating right lower lobe nodule; first sputum negative, second pending — activity not excluded).

**Operation.** Horizontal (supraglottic) partial laryngectomy with laryngeal reconstruction, bilateral level II–III neck dissection and tracheostomy — the larynx (supraglottis, tumour on the right of the epiglottis) and both sides of the neck.

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | checklist other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA) and asked `allergies` and asked `fasting` and Manage the unverified allergy status and fasting time as unknown and record the precautions (valid) | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 8 | Theatre: checks and anaesthesia | Supine, shoulder roll, neck extended on a head ring | Induce general anaesthesia and secure the airway (valid) | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, shoulder roll, neck extended on a head ring (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Ampicillin–sulbactam (prophylaxis) | in phase `theatre` and asked `allergies` and Insert a peripheral IV cannula (valid) and Manage the unverified allergy status and fasting time as unknown and record the precautions (valid) | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway (valid) and Skin preparation and draping (valid) and Ampicillin–sulbactam (prophylaxis) (valid) | checklist consult |
| 12 | The operation | Tracheostomy: cuffed tube through the stoma and ventilation | WHO Time Out before incision (valid) and decision `airway-opening` answered | checklist procedure |
| 13 | The operation | Apron neck incision and subplatysmal flaps | WHO Time Out before incision (valid) and Tracheostomy: cuffed tube through the stoma and ventilation (valid) | checklist procedure |
| 14 | The operation | Right level II–III neck dissection | WHO Time Out before incision (valid) and Apron neck incision and subplatysmal flaps (valid) | checklist procedure |
| 15 | The operation | Left level II–III neck dissection | WHO Time Out before incision (valid) and Right level II–III neck dissection (valid) | checklist procedure |
| 16 | The operation | Expose the laryngeal framework: divide the infrahyoid muscles and raise the outer thyroid perichondrium | WHO Time Out before incision (valid) and Left level II–III neck dissection (valid) | checklist procedure |
| 17 | The operation | Enter the pharynx away from the tumour and assess its extent under vision | WHO Time Out before incision (valid) and Expose the laryngeal framework: divide the infrahyoid muscles and raise the outer thyroid perichondrium (valid) | checklist procedure |
| 18 | The operation | Horizontal supraglottic resection en bloc under vision, sparing the vocal cords | WHO Time Out before incision (valid) and Enter the pharynx away from the tumour and assess its extent under vision (valid) | checklist procedure |
| 19 | The operation | Label and send the specimen (read back aloud) | Horizontal supraglottic resection en bloc under vision, sparing the vocal cords (valid) | checklist other |
| 20 | The operation | Laryngeal reconstruction: nasogastric tube, thyroid cartilage drawn up to the tongue base to close the pharynx | WHO Time Out before incision (valid) and Horizontal supraglottic resection en bloc under vision, sparing the vocal cords (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Laryngeal reconstruction: nasogastric tube, thyroid cartilage drawn up to the tongue base to close the pharynx (valid) | checklist other |
| 22 | The operation | Irrigate, haemostasis, drains, layered closure and secure the tracheostomy tube | WHO Time Out before incision (valid) and Laryngeal reconstruction: nasogastric tube, thyroid cartilage drawn up to the tongue base to close the pharynx (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate, haemostasis, drains, layered closure and secure the tracheostomy tube (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `tracheostomy`, `flaps`, `right-neck`, `left-neck`, `larynx-exposure`, `pharyngotomy`, `resection`, `reconstruction`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** difficult and shared airway plan, recurrent laryngeal nerve monitoring if planned, airway fire risk, spare tubes and tracheostomy set.
- **Time Out:** side and extent, imaging displayed, nerve monitoring baseline, ventilation mode and energy-device rules confirmed.
- **Sign Out:** nerve monitoring signal, haemostasis (Valsalva test), drains and airway (tube kept or not), specimens; breathing and hypocalcaemia watch afterwards.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Head and neck SOP: the airway plan first; the recurrent laryngeal nerve exposed, protected and monitored (vagus and RLN baselines first); oxygen lowered and diathermy avoided when the airway is opened (fire); breathing and calcium watched afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `no-airborne-precautions` Call the TB cured on one negative sputum and run the theatre without airborne precautions — A cavitating right lower lobe nodule with one negative sputum shows only that one test found nothing — active TB is not excluded, and opening the trachea, suctioning and ventilation make aerosols. The team wears N95/FFP2 respirators, the circuit is filtered with closed suction, a negative-pressure theatre or the last slot is used, and the second sputum is followed up.
- `diathermy-trachea` Open the trachea with diathermy under high oxygen — Diathermy sparking into an airway full of oxygen can set it alight and cause severe burns. The oxygen is turned down and diathermy put away; the trachea is opened with a cold knife.

## Decisions and their keys

- **`diagnosis`** — On the evidence so far, what is the best diagnosis? **Key:** Supraglottic cancer (cT2N1M0); TB activity not excluded
- **`plan`** — He wants surgery and knows the TB risk. Which treatment do you plan? **Key:** Supraglottic partial laryngectomy, bilateral II–III dissection, tracheostomy
- **`risk`** — Beyond the routine, what does this operation need its own preparation for? (Select all that apply) **Key:** TB not excluded: airborne precautions and the second sputum followed up / Supraglottic mass: a difficult-airway plan with the tracheostomy set ready
- **`airway-opening`** — The trachea is about to be opened. In this patient, what happens before and as it is opened? **Key:** Oxygen down, cold knife, cuff up at once and the filter on
- **`postop`** — What are the early post-operative priorities? (Select all that apply) **Key:** TB specialist review and intensive-phase anti-TB treatment / Tracheostomy care: humidified nebulisation, inner cannula changed and cleaned / High-energy tube feeds, small and often, avoiding reflux onto the repair
- **`evidence`** — What does this one case show? **Key:** Unconverted sputum is no absolute bar, but one negative test proves nothing

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 9 June 2022, after the second sputum sample had been taken that morning and before its result, he had a horizontal partial laryngectomy with laryngeal reconstruction, bilateral level II–III neck dissection and a tracheostomy under general anaesthesia. The tumour measured 4.5 cm × 2.0 cm × 1.6 cm, on the right of the epiglottis, extending down onto the aryepiglottic fold and the medial wall of the piriform sinus, sparing the pre-epiglottic space; right levels II and III held clearly enlarged nodes. (The report does not describe the individual steps.)
- **Pathology report (as reported).** Exophytic moderately to well differentiated squamous cell carcinoma of the larynx, without definite lymphovascular or perineural invasion; dysplastic squamous epithelium growing in nests with intercellular bridges and keratin pearls. The nodes (left 2, left 3, right 2, right 3) show no metastasis and no nodal tuberculosis (0/8, 0/5, 0/5, 0/5). Post-operative diagnosis: supraglottic laryngeal cancer pT2N0M0.
- **Post-operative course and follow-up (as reported).** On 10 June 2022 (day 1) the second sputum came back TB-PCR positive. He had piperacillin–tazobactam 2.5 g IV twice daily; the TB hospital judged the TB definite but relatively stable, and an intensive phase was given through the feeding tube: isoniazid 0.3 g daily, rifampicin 0.6 g daily, pyrazinamide 0.75 g twice daily, ethambutol 0.75 g daily and moxifloxacin 0.4 g daily. He had fever for two days, never above 38.5 °C, normal by day 3; no pharyngeal fistula and no TB toxic symptoms. Sputum on 10 and 12 June was TB-PCR positive both times. The airway was nebulised with 0.45% saline every 2 hours for 15–20 minutes; on day 5 a metal tracheostomy tube was fitted, its inner cannula changed every 8 hours and boiled; he had high-energy blended tube feeds, small and often, and walked at the bedside. Sutures out at 7 days; discharged on 20 June 2022, continuing anti-TB drugs by tube. The feeding tube came out at two weeks; laryngoscopy at 2 months showed no recurrence; the tracheostomy tube came out at 3 months and he ate well by mouth; at 9 months a white pseudomembrane at the anterior commissure was put down to a suture reaction; at 19 months (26 January 2024) he had no hoarseness, no choking on food, no breathing or swallowing difficulty, the sutures had come away, both cords moved well and there was no recurrence. He took oral anti-TB tablets for six months after discharge and then stopped on his own; no cough or fever; no repeat chest CT. A TB hospital review was advised.

## What the report does not say

- Allergies, medicines, fasting time, family history and smoking or alcohol are not recorded in the report.
- The anaesthetic and airway technique, antibiotic prophylaxis, the details of the steps, drains and blood loss are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 127 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, the Universal Protocol and the thyroid, parathyroid and laryngotracheal surgery module). The timing of the tracheostomy, how each step is done, the position, the airway technique, antibiotic prophylaxis and the theatre TB precautions are teaching design on the guidance; the report lists only the operations and the findings. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The PDF has a text layer; the numbers (tumour 4.5 × 2.0 × 1.6 cm, node 1.4 cm, 0/8 and 0/5, the anti-TB doses) were checked against it. Piperacillin–tazobactam '2.5 g twice daily' is copied as printed — an unusual dose; check the PDF page.
- Source inconsistency: The laryngeal CT describes nodal metastases on both sides of the upper jugular chain, yet the clinical stage is given as cT2N1M0 (bilateral nodes would usually be N2c); the simulation copies the stage as printed.
- Source inconsistency: The report gives discharge on 20 June 2022 as 'day 10', but the operation was on 9 June (day 11); the simulation gives only the date.
- DOI: `10.11724/jdmu.2024.01.16` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 雷宇, 冯亚. 1例活动性肺结核伴发喉癌的手术治疗. 大连医科大学学报. 2024;46(1):90-93. doi:10.11724/jdmu.2024.01.16
2. Jensen PA, Lambert LA, Iademarco MF, Ridzon R; CDC. Guidelines for preventing the transmission of Mycobacterium tuberculosis in health-care settings, 2005. MMWR Recomm Rep. 2005;54(RR-17):1-141.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. Universal Protocol for Preventing Wrong Site, Wrong Procedure, and Wrong Person Surgery. Oakbrook Terrace (IL): The Joint Commission.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (updated 2019).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Randolph GW, Dralle H; International Intraoperative Monitoring Study Group. Electrophysiologic recurrent laryngeal nerve monitoring during thyroid and parathyroid surgery: international standards guideline statement. Laryngoscope. 2011;121 Suppl 1:S1-16.
10. Haugen BR, Alexander EK, Bible KC, Doherty GM, Mandel SJ, Nikiforov YE, et al. 2015 American Thyroid Association Management Guidelines for Adult Patients with Thyroid Nodules and Differentiated Thyroid Cancer. Thyroid. 2016;26(1):1-133.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission Universal Protocol for preventing wrong site, wrong procedure and wrong person surgery; ASA Standards for Basic Anesthetic Monitoring (2020 amendment); ASA Practice Guidelines for Preoperative Fasting (2023); ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, updated 2019); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items; ASA Practice Guidelines for Postanesthetic Care (2013); International Neural Monitoring Study Group guidelines on intraoperative neural monitoring in thyroid and parathyroid surgery (2011); 2015 American Thyroid Association Management Guidelines for Adult Patients with Thyroid Nodules and Differentiated Thyroid Cancer; ASA Practice Advisory for the Prevention and Management of Operating Room Fires (2013); CDC Guidelines for Preventing the Transmission of Mycobacterium tuberculosis in Health-Care Settings (2005).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654552/case.json --strict
npm run cc -- cases verify cmcr-1654552
npm run cc -- exec --case cmcr-1654552 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/127.json`; edit the brief, not this file.
