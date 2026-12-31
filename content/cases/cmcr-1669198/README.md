# cmcr-1669198: On peritoneal dialysis for just over a month, chest tightness and breathlessness for five days · 35-year-old woman (SOP case, dataset item 001)

腹膜透析一个多月，胸闷气促5天

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | general-surgery / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 001 (`dataset/001_1669198_腹腔镜膈肌修补术联合自动化腹膜透析成功治疗腹膜透析相关胸腹瘘1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a dialysis-related pleuroperitoneal leak from negative ultrafiltration, a one-sided effusion, the pleural glucose and scintigraphy
2. Explain the case for a laparoscopic repair — a single-lumen tube, a view of the peritoneum — and locating the defect with dye through the chest drain
3. Plan for capnothorax when laparoscopy meets a pleuroperitoneal communication: an open drain, limited pressure and close monitoring
4. Take the operation through the WHO checklist and the laparoscopic SOP and plan the low-volume tidal dialysis that follows
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 35-year-old woman admitted on 22 May 2025. On home peritoneal dialysis for kidney failure for just over a month; five days of chest tightness and breathlessness, worse on exertion, with swollen legs. Since admission her dialysis has been paused and a right chest drain placed; the surgical team is asked to see her. Chief complaint: Regular peritoneal dialysis for just over a month; chest tightness and breathlessness for five days.

**History (as the patient gives it).**
- `hpi` — In my fourth week of dialysis my chest got tighter and tighter and I got more and more breathless — a few steps and I'm puffing, I can't do anything. These last five days it's been really bad. Both legs have swollen up more than before too.
- `dialysis` — Two weeks after the tube went in I started doing my own exchanges at home. Three bags a day, each 2000 millilitres of the 1.5% glucose fluid; in the daytime each bag stays in for four hours, and the last one stays in overnight for eight to ten hours.
- `drainage` — For the first two weeks I got an extra hundred or two hundred millilitres out each day. Then in the third week it went wrong — the overnight bag drained out less than I'd put in, and once it was 1440 millilitres short.
- `urine` — When I started dialysis I still passed seven or eight hundred millilitres a day, and now it's still over five hundred.
- `peritonitis` — No tummy pain, no fever, and the fluid comes out clear.
- `pmh` — Twelve years ago I had foamy urine and blood in it under the microscope; a kidney biopsy said IgA nephropathy. Despite years of treatment my kidneys got worse every year, and six months ago they reached end stage. Four months ago they found high blood pressure — up to 180 over 110 at its worst. No diabetes, no heart disease, and I've never injured my chest or tummy.
- `psh` — About three weeks before I came in they put the dialysis tube in under a local anaesthetic; no other operations.
- `medications` — For my blood pressure I take amlodipine and metoprolol. Since I came in the doctors have added furosemide, 40 milligrams twice a day.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nothing in particular runs in my family.
- `social` — Nothing out of the ordinary in how I live.

**Examination.**
- `chest` Inspect, percuss and auscultate the chest: The right hemithorax is full with reduced movement; stony dull to percussion below the 5th intercostal space with absent breath sounds; breath sounds reduced on the left.
- `heart` Examine the heart and percuss its borders: The cardiac border is displaced to the left.
- `abdomen` Examine the abdomen (shifting dullness and the catheter exit site): The abdomen is mildly distended with shifting dullness; the peritoneal dialysis catheter exit site has healed well.
- `legs` Check both legs for oedema: Moderate pitting oedema of both legs.

**Records (available from the start).**
- `labs` Blood tests on the day of admission (useful): Haemoglobin 92 g/L, red cell count 3.38 × 10¹²/L, albumin 32.9 g/L, urea 15.1 mmol/L, creatinine 949 μmol/L; B-type natriuretic peptide 174.0 pg/mL, C-reactive protein 3.68 mg/L, procalcitonin 0.446 ng/mL.
- `chest-ct` Unenhanced chest CT (report) (essential): Large right pleural effusion (about 2000 mL) with the right lung completely collapsed into a band; small left effusion (about 200 mL); small pericardial effusion; moderate ascites.
- `pleural-fluid` Pleural fluid analysis and cytology (essential): Colourless and clear; white cells 60 × 10⁶/L (polymorphs 75%, mononuclear 25%); total protein 3.3 g/L; glucose 6.45 mmol/L (blood glucose at the same time 5.2 mmol/L); lactate dehydrogenase 12 IU/L; adenosine deaminase 0.5 IU/L. A transudate by Light's criteria. Cytology negative.
- `scintigraphy` ⁹⁹ᵐTc-DTPA peritoneal–thoracic scintigraphy (report) (essential): 2000 mL of 1.5% dialysate containing 10 mCi of ⁹⁹ᵐTc-DTPA instilled through the dialysis catheter. Immediate images: even activity in the abdomen; at 7 minutes activity begins to collect in the right chest; at 30 minutes the right chest is nearly as active as the abdomen; at the 2-hour delayed image the right chest shows diffuse intense uptake; no activity in the left chest at any time.

**Diagnosis.** Peritoneal dialysis-related right pleuroperitoneal leak (a diaphragmatic defect giving a direct pleuroperitoneal communication); chronic kidney disease stage 5 on peritoneal dialysis; IgA nephropathy; renal anaemia; grade 3 hypertension.

**Operation.** Laparoscopic repair of the right diaphragmatic defect (located with methylene blue through the chest drain, closed with running 2-0 PDS) — the right hemidiaphragm (transabdominal approach).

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
| 9 | Theatre: checks and anaesthesia | Supine with the table tilted 30° to the left | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with the table tilted 30° to the left (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Umbilical cut-down for the 10 mm camera port and CO₂ pneumoperitoneum at 12–14 mmHg | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Place the other four ports under direct vision (five-port technique) | WHO Time Out before incision (valid) and Umbilical cut-down for the 10 mm camera port and CO₂ pneumoperitoneum at 12–14 mmHg (valid) | checklist procedure |
| 15 | The operation | Explore the abdomen and retract the liver to show the right hemidiaphragm | WHO Time Out before incision (valid) and Place the other four ports under direct vision (five-port technique) (valid) | checklist procedure |
| 16 | The operation | Inject 20 mL of 0.5% methylene blue through the chest drain to find the defect | WHO Time Out before incision (valid) and Explore the abdomen and retract the liver to show the right hemidiaphragm (valid) and decision `find-defect` answered | checklist procedure |
| 17 | The operation | Close the defect with running 2-0 PDS (5 mm between stitches, 10 mm bites) | WHO Time Out before incision (valid) and Inject 20 mL of 0.5% methylene blue through the chest drain to find the defect (valid) | checklist procedure |
| 18 | The operation | Leak test: saline over the repair with a sustained inflation to 30 cmH₂O | WHO Time Out before incision (valid) and Close the defect with running 2-0 PDS (5 mm between stitches, 10 mm bites) (valid) | checklist procedure |
| 19 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Leak test: saline over the repair with a sustained inflation to 30 cmH₂O (valid) | checklist other |
| 20 | The operation | Release the pneumoperitoneum, remove the ports and close the port sites (chest drain left in) | WHO Time Out before incision (valid) and Leak test: saline over the repair with a sustained inflation to 30 cmH₂O (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 21 | The operation | WHO Sign Out before the patient leaves theatre | Release the pneumoperitoneum, remove the ports and close the port sites (chest drain left in) (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 22 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 23 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `ports`, `explore`, `dye`, `repair`, `leak-test`, `closure`; the closing count comes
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

- `clamp-chest-drain` Clamp the chest drain while the abdomen is insufflated — [Interpretation] The defect joins the abdomen to the right pleural space, so insufflated CO₂ keeps passing into the right chest; with the drain clamped it cannot escape and a tension capnothorax can build, with hypoxia, rising airway pressure and hypotension. The drain should stay open on its underwater seal while the abdomen is insufflated. [Report] It says only that methylene blue went in through the chest drain, not how the drain was managed during surgery.

## Decisions and their keys

- **`diagnosis`** — What is the most likely cause of the large right effusion? **Key:** Dialysate leaking through a diaphragmatic defect
- **`plan`** — She wants to stay on peritoneal dialysis. What is the best next step? **Key:** Repair the defect laparoscopically, then restart dialysis at low volumes
- **`risk`** — Beyond the routine, what in this laparoscopy most needs its own plan? **Key:** CO₂ will reach the right chest: keep the drain open and watch closely
- **`find-defect`** — From below, the right hemidiaphragm looks smooth with no visible hole. How do you find the defect? **Key:** Methylene blue down the chest drain to see where it seeps
- **`postop`** — In the first days after the operation, what are the priorities? (Select all that apply) **Key:** Restart dialysis as low-volume tidal automated PD, building up slowly / Watch the chest drain output, breathing and saturation for re-accumulation / Early mobilisation with good analgesia
- **`evidence`** — What does this one case show? **Key:** In one patient this approach worked, with no recurrence at 3 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** On day 12 after admission, under general anaesthesia with a routine single-lumen tracheal tube. Supine, tilted 30° to the left. Five ports: umbilical 10 mm (laparoscope), 12 mm in the midclavicular line at the level of the umbilicus (main working port), 5 mm below the xiphoid (assisting), 5 mm below the right costal margin in the anterior axillary line (traction), 5 mm right of the xiphoid (liver retraction). CO₂ pneumoperitoneum at 12–14 mmHg; exploration: dialysis catheter in its normal position, peritoneum smooth. 20 mL of 0.5% methylene blue through the chest drain seeped from the central tendon of the right hemidiaphragm at 9 o'clock (oesophageal hiatus at 12 o'clock); defect 5 × 2 cm. Closed with running 2-0 PDS absorbable suture, 5 mm between stitches, 10 mm bites. Saline test and a Valsalva by the anaesthetist (airway pressure 30 cmH₂O): no leak. 65 min, blood loss about 20 mL.
- **Post-operative course and follow-up (as reported).** Before surgery: dialysis was stopped on admission and a chest drain placed, draining 1500 mL slowly at first and then 300–500 mL a day, 2800 mL in all; with urine over 500 mL a day and no severe hyperkalaemia or acidosis no haemodialysis bridge was used; salt and fluid restriction, a high-quality low-protein diet and furosemide 40 mg twice daily. After surgery she was up on day 1; the chest drain came out on day 3 and tidal APD started the same day: 1.5% glucose dialysate, 800 mL fills, 1-hour dwells, 8 overnight cycles over 9 hours, a dry day, tidal volume 50% (400 mL). Day 7: 1000 mL fills, 7 cycles; day 10: 1200 mL, 6 cycles; day 14: back to CAPD (1.5% glucose 2000 mL three times a day, with a 2000 mL overnight dwell of 7.5% icodextrin). Ultrafiltration was about 200 mL a day at first, rising to 400 mL on APD and settling at 500–600 mL a day on CAPD, with residual urine 300–400 mL a day. At 1 month the chest CT showed both effusions fully resolved and the repair site unremarkable. At 3 months she had no chest tightness or breathlessness, a stable weight, BP 125/75 mmHg and no oedema; the chest film showed no recurrence, and her SF-36 score had risen from 45 to 78.

## What the report does not say

- Allergies and fasting time are not recorded in the report.
- Potassium, blood gases, coagulation, ECG, echocardiography, antibiotic prophylaxis, VTE prophylaxis, the first-port technique and how the chest drain was handled during surgery are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 001 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the laparoscopic abdominal surgery module). The simulation starts after admission, with dialysis already paused and a chest drain in, at the surgical pre-operative evaluation; the vital signs are those recorded on admission (the monitor baseline). The general anaesthetic with a single-lumen tube, the position and the insufflation pressure are as reported. Antibiotic prophylaxis (cefazolin 2 g at 47 kg), an open first-port entry, keeping the chest drain open during insufflation, fascial closure of the port sites, VTE prophylaxis and the pre-induction potassium check are teaching design. 'No abdominal pain or fever, clear effluent' and 'negative pleural cytology' come from the report's differential diagnosis; 'personal and family history unremarkable' is used as written. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The side of the 12 mm main port ('midclavicular line at the level of the umbilicus') is not stated; the simulation gives no side.
- To verify: Several citations in the discussion do not appear to support what they are cited for (e.g. [13], Pannu et al. JAMA 2008, a review of renal replacement therapy in acute renal failure, is cited for 'APD lowers intra-abdominal pressure by 30–40%'; [11] and [12] likewise); the simulation uses none of the discussion's statistics.
- Source inconsistency: The timeline does not fit: the catheter went in 23 days before admission and CAPD began in the second week, so she had dialysed for little more than two weeks at most; yet the complaint says 'over a month' of dialysis, with the negative balance in 'week 3' and breathlessness in 'week 4'. The simulation keeps the report's wording.
- DOI: the source prints `10.3760/cma.cmcr20251226-05963`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 卢娟, 丘美兰, 陈婉珍, 张雪花, 梁玉枫. 腹腔镜膈肌修补术联合自动化腹膜透析成功治疗腹膜透析相关胸腹瘘1例. 中国临床案例成果数据库. 2026;8.
2. Hashimoto T, Osaki T, Oka S, Fujikawa T. Thoracoscopic and laparoscopic approach for pleuroperitoneal communication under peritoneal dialysis: a report of four cases. Surg Case Rep. 2023;9(1):55.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1669198/case.json --strict
npm run cc -- cases verify cmcr-1669198
npm run cc -- exec --case cmcr-1669198 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/001.json`; edit the brief, not this file.
