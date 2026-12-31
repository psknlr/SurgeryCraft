# cmcr-1658313: Two years of dizzy spells and blackouts, and another collapse eight hours ago · 61-year-old woman (SOP case, dataset item 037)

反复头晕、黑矇2年，8小时前再次晕倒

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | cardiology / zh-CN + en |
| SOP module | `cardiac-device` — Cardiac implantable electronic device procedures (心脏植入型电子器械手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 037 (`dataset/037_1658313_真性CLBBB植入起搏器1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise paroxysmal complete AV block on top of LBBB from the syncope history and two ECGs
2. Explain the HV interval in bundle branch block with syncope and set the pacing indication by the ESC 2021 and ACC/AHA/HRS 2018 guidelines
3. Take a pacemaker implant through the WHO checklist and the device SOP: beta-blocker stopped, pacing backup, prophylaxis before incision, gentle valve crossing
4. State the limits of atropine when the block is within or below the His bundle

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 61-year-old woman with two years of recurrent dizziness, blackouts and faints, investigated repeatedly at another hospital; eight hours ago palpitations and dizziness, then about five minutes of unconsciousness with spontaneous recovery; brought in by ambulance. Chief complaint: Episodes of dizziness and blackouts for two years.

**History (as the patient gives it).**
- `hpi` — Two days ago my heart was racing and I had a pricking pain over my heart. Eight hours ago, out of nowhere, my heart raced, I went dizzy, everything went black and I was out — about five minutes, then I came round by myself. No fitting, I didn't wet myself or bite my tongue, and I had no chest tightness or pain at the time.
- `previous` — Two years ago I was lying flat when I suddenly went dizzy, everything went black and my heart raced — I was white as a sheet, eyes shut, pouring with sweat, and then I didn't respond; about two minutes later I came round by myself. My blood pressure was 160/110. The ECG in casualty showed complete left bundle branch block, and they treated the symptoms. I've fainted several more times since and been admitted to the local hospital each time — heart scan, 24-hour tape, heart enzymes, thyroid, BNP, head CT, EEG, coronary angiogram, tilt-table test, the lot — and all they found was a lacunar stroke and hardening of the heart arteries.
- `pmh` — High blood pressure for seven years — up to 170 at its worst. High cholesterol for many years. No diabetes.
- `psh` — My gallbladder came out more than ten years ago, and I had an operation for a thymoma over five years ago.
- `medications` — Betaloc ZOK — metoprolol succinate — 23.75 mg a day for my blood pressure, and an antiplatelet tablet whose name I can't remember; and rosuvastatin regularly for the cholesterol.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general-neck` General appearance and neck veins: Alert and well in herself; neck veins not distended.
- `chest` Auscultate the lungs: Clear breath sounds in both lungs, no obvious wheeze or crackles.
- `heart` Feel the pulse and auscultate the heart: Pulse 38/min; heart rate 38/min, regular, no pathological murmur or pericardial rub in any valve area.
- `legs` Legs for oedema: No pitting oedema of the legs.

**Records (available from the start).**
- `ecg-old` Emergency ECG from two years ago (report) (essential): Sinus rhythm, complete left bundle branch block.
- `ecg` Admission ECG (report) (essential): Third-degree AV block, rate 37/min. (The caption of figure 2 reads 'sinus rhythm, complete left bundle branch block', unlike the text.)
- `labs` Admission blood tests (useful): White cells 10.5 × 10^9/L, neutrophils 8.29 × 10^9/L, lymphocytes 0.63 × 10^9/L, haemoglobin 131 g/L, platelets 203 × 10^9/L; liver and renal function, electrolytes, clotting and D-dimer without significant abnormality (values not reported).
- `ep-study` Intracardiac electrophysiology study (report) (essential): Emergency intracardiac electrophysiology study after admission: markedly prolonged HV interval of 102 ms.

**Diagnosis.** Recurrent syncope, most likely attributable to paroxysmal complete atrioventricular block (suspected arrhythmic syncope consistent with Stokes–Adams attacks; clinical interpretation), with pre-existing complete left bundle branch block; the markedly prolonged HV interval of 102 ms strongly suggests His–Purkinje conduction disease; grade 3 hypertension (very high risk); dyslipidaemia.

**Operation.** Permanent transvenous pacemaker implantation — the left infraclavicular region (side not recorded; teaching design).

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
| 8 | Theatre: checks and anaesthesia | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Supine with the left upper chest exposed | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with the left upper chest exposed (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Infiltrate local anaesthetic over the left infraclavicular incision | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Incise and form a pocket on the pectoral fascia | WHO Time Out before incision (valid) and Infiltrate local anaesthetic over the left infraclavicular incision (valid) | checklist procedure |
| 15 | The operation | Gain venous access via the axillary vein or cephalic cut-down and place wires and peel-away sheaths | WHO Time Out before incision (valid) and Incise and form a pocket on the pectoral fascia (valid) | checklist procedure |
| 16 | The operation | Cross the tricuspid valve, fix the ventricular lead on the septum and test it | WHO Time Out before incision (valid) and Gain venous access via the axillary vein or cephalic cut-down and place wires and peel-away sheaths (valid) and decision `rv-crossing` answered | checklist procedure |
| 17 | The operation | Fix the atrial lead in the right atrial appendage and test it | WHO Time Out before incision (valid) and Cross the tricuspid valve, fix the ventricular lead on the septum and test it (valid) | checklist procedure |
| 18 | The operation | Connect the generator and confirm pacing and sensing | WHO Time Out before incision (valid) and Fix the atrial lead in the right atrial appendage and test it (valid) | checklist monitoring |
| 19 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Connect the generator and confirm pacing and sensing (valid) | checklist other |
| 20 | The operation | Irrigate the pocket, secure haemostasis, seat the pacemaker and close in layers | WHO Time Out before incision (valid) and Connect the generator and confirm pacing and sensing (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 21 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate the pocket, secure haemostasis, seat the pacemaker and close in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 22 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 23 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `local-infiltration`, `pocket`, `access`, `rv-lead`, `ra-lead`, `connect`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** external defibrillation/pacing pads on and connected; programmer, catheters and device models on site; lead aprons on when fluoroscopy is planned.
- **Time Out:** device model, route and image guidance (fluoroscopy or echocardiography) confirmed, anticoagulant and antiplatelet status stated, prophylactic antibiotic given; radiation protection on when fluoroscopy is used.
- **Sign Out:** pacing threshold, sensing and impedance recorded with the device programming, and the fluoroscopy time and dose when fluoroscopy was used; post-procedure ECG monitoring and access-site checks.
- **Counted items:** guidewires, sheaths, balloon or stent delivery systems, sharps and swabs
- **Teaching point:** Device implantation SOP: external defibrillation/pacing pads on before starting; prophylactic antibiotic before the incision (recommended by ESC 2021); threshold, sensing and impedance tested after implantation and recorded before leaving.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `no-pacing-backup` Pass the lead into the right ventricle with no pacing backup — [Interpretation] She has complete left bundle branch block and paroxysmal complete AV block: a lead or wire bumping the right bundle can cause ventricular standstill. Transcutaneous or temporary pacing must be ready before entering the right ventricle.
- `atropine-reliance` Rely on repeated atropine when the rate falls to 30/min — [Interpretation] An HV interval of 102 ms strongly suggests His–Purkinje conduction disease. Atropine may have limited efficacy when the block lies within or below the His bundle (it acts mainly on the AV node), and by speeding the atrial rate it may even worsen it. In haemodynamically unstable bradycardia, repeated atropine should not delay pacing support: pace at once, transcutaneously or with a temporary wire, with isoprenaline as a bridge if needed.

## Decisions and their keys

- **`diagnosis`** — What most likely explains her recurrent syncope? **Key:** Paroxysmal complete heart block on top of LBBB
- **`plan`** — The EP study shows an HV interval of 102 ms. What does the team do? **Key:** A permanent pacemaker for likely His–Purkinje disease
- **`risk`** — While she waits for the implant and before theatre, what most needs preparing? **Key:** Stop metoprolol, monitor continuously, pacing pads ready
- **`rv-crossing`** — The lead is about to cross the tricuspid valve into the right ventricle. What matters most now? **Key:** Confirm pacing backup is ready, and handle gently
- **`postop`** — After the pacemaker, what are the priorities? (Select all that apply) **Key:** Chest film for pneumothorax and leads; scan the heart if the pressure falls / Check the device before discharge and explain the follow-up / With pacing in place, plan her blood pressure treatment again
- **`evidence`** — What does this case teach about patients with complete left bundle branch block and syncope? **Key:** Measure HV early; pace if it is clearly prolonged

## The reported course (opened in the review phase)

- **Operation record (as reported).** After admission an emergency electrophysiology study showed a markedly prolonged HV interval of 102 ms, followed by implantation of a permanent pacemaker. The report records neither the device type, lead positions, values, anaesthetic nor operative detail.
- **Post-operative course and follow-up (as reported).** Her symptoms resolved and she was discharged; at follow-up she had had no further syncope.

## What the report does not say

- Allergies, fasting time, family history, social history and weight are not recorded in the report.
- The pacemaker type, side and settings are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 037 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cardiac implantable electronic device procedures module). The report says only that a pacemaker was implanted after the electrophysiology study, with no operative detail: local anaesthesia, the side, dual-chamber pacing, lead positions, cefazolin and every operative step are teaching design based on the ESC 2021 pacing guideline and usual practice, each labelled. The EP study is presented as a pre-operative report. 'Consistent with Stokes–Adams attacks' and His–Purkinje disease (supported by the ESC 2021 and ACC/AHA/HRS 2018 guidelines) and the limited effect of atropine (supported by ACC/AHA/HRS 2018) are clinical interpretations, not the report's diagnoses; its initial diagnoses were loss of consciousness of unknown cause and third-degree AV block. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Author names, the HV of 102 ms and metoprolol succinate 23.75 mg were checked against the page image (the OCR misreads them). The Strauss reference is printed as 2010 in the report; the citation used here is Am J Cardiol 2011;107(6):927-934 — please verify.
- To verify: The ACC/AHA/HRS 2018 recommendations on pacing and atropine were checked in the executive summary published by HRS. For ESC 2021 only the body text was read, which treats an HV of 70 ms or more as positive for pacing; its recommendation table and anything on atropine could not be read.
- Source inconsistency: The text gives the admission ECG as complete AV block at 37/min, but figure 2's caption reads 'sinus rhythm, complete left bundle branch block'. The highest blood pressure, '170/150 mmHg', is probably a typo, so in conversation she only says 170. The history says 'no cerebrovascular disease', yet the other hospital diagnosed lacunar infarction.
- DOI: `10.3969/j.issn.1674-4055.2024.07.28` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 刘德蕊, 吕树志, 王晓东, 李学斌. 真性CLBBB植入起搏器1例. 中国循证心血管医学杂志. 2024;16(7):875,885. doi:10.3969/j.issn.1674-4055.2024.07.28
2. Strauss DG, Selvester RH, Wagner GS. Defining left bundle branch block in the era of cardiac resynchronization therapy. Am J Cardiol. 2011;107(6):927-934.
3. Glikson M, Nielsen JC, Kronborg MB, Michowitz Y, Auricchio A, Barbash IM, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427-3520.
4. Kusumoto FM, Schoenfeld MH, Barrett C, Edgerton JR, Ellenbogen KA, Gold MR, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. Circulation. 2019;140(8):e382-e482.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay; Clinical practice guidelines for antimicrobial prophylaxis in surgery (ASHP/IDSA/SIS/SHEA 2013).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658313/case.json --strict
npm run cc -- cases verify cmcr-1658313
npm run cc -- exec --case cmcr-1658313 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/037.json`; edit the brief, not this file.
