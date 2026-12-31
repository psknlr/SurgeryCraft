# cmcr-1652531: An abnormal ECG found a month ago · 32-year-old man (SOP case, dataset item 135)

发现心电图异常一个月

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | cardiology / zh-CN + en |
| SOP module | `cardiac-device` — Cardiac implantable electronic device procedures (心脏植入型电子器械手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 135 (`dataset/135_1652531_无症状Brugada综合征患者植入心律转复除颤器1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose Brugada syndrome from the ECG pattern, the family history and the exclusion tests, and tell it from infarction, phenocopy and early repolarisation
2. Explain the case for and limits of an ICD in an asymptomatic Brugada patient and take part in a shared decision
3. Take the implant through the WHO checklist and the device SOP: defibrillation pads, no provoking drugs, prophylaxis before incision, lead testing and recording
4. Set the priorities after an ICD implant: pocket, pneumothorax and lead position, interrogation, trigger education and family screening
5. Tell 'no events at follow-up' apart from 'proof the treatment worked'

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 32-year-old man admitted from clinic. An abnormal ECG was found at family screening a month ago; he has no symptoms. Chief complaint: Abnormal ECG found one month ago.

**History (as the patient gives it).**
- `hpi` — A month ago my brother was diagnosed with Brugada syndrome — he'd fainted — and the doctors asked the rest of the family to be checked. I had an ECG in clinic and they said there was ST elevation in V1 to V3.
- `symptoms` — No, nothing like that. No chest tightness, no pain, no palpitations, never blacked out or fainted, never had that feeling I was about to die. I work and exercise just as I always have.
- `general` — Energy, appetite and sleep are all fine, bowels and bladder normal, and my weight hasn't changed.
- `pmh` — I've always been healthy — no high blood pressure, diabetes or heart disease, never had hepatitis or TB. Never had a transfusion.
- `psh` — I've never had an operation or any serious injury.
- `medications` — I haven't taken any heart-rhythm drugs or anything special recently.
- `allergies` — No allergies to medicines or food.
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — My father and one of my uncles both died suddenly. My brother has been diagnosed with Brugada syndrome and has fainted. My mother is well. I'm married with a son, and my wife and son are both healthy. No other inherited illness in the family.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general-exam` General appearance and jugular veins: Alert and well; jugular veins not distended.
- `heart` Inspect, palpate, percuss and auscultate the heart: No precordial bulge, no heave, cardiac borders not enlarged; heart rate 68/min, regular, no pathological murmur at any valve area.
- `lungs-legs` Auscultate the lungs and check the legs for oedema: Clear breath sounds in both lungs, no wheeze or crackles; no pitting oedema of the legs.

**Records (available from the start).**
- `ecg` 12-lead ECG (report) (essential): Coved ST elevation with T-wave inversion in V1–V3 — a typical type 1 Brugada pattern.
- `holter` Ambulatory (Holter) ECG (report) (essential): Persistent ST elevation with T-wave inversion in V1–V3 — a persistent type 1 Brugada pattern.
- `labs` Admission blood tests (essential): Blood count: white cells 5.69 × 10⁹/L, platelets 171 × 10⁹/L (red cell count printed as 5.56 × 10⁹/L). Cardiac enzymes: CK 85 IU/L, CK-MB 16.6 U/L; serial enzymes and troponin normal. Potassium 4.07 mmol/L, sodium 141.2, chloride 107.2, calcium 2.32 mmol/L, creatinine 49 µmol/L, urea 6.83 mmol/L. D-dimer 0.2 µg/mL. Liver function, urine and stool tests normal.
- `echo` Echocardiogram (report) (useful): Chamber sizes normal; trivial mitral and tricuspid regurgitation; reduced left ventricular diastolic function with normal systolic function; no obvious right ventricular abnormality.
- `coronary-cta` Coronary CT angiogram (report) (essential): Right-dominant coronary circulation; no significant stenosis or anomaly.
- `cxr` Chest X-ray (report) (useful): Chest X-ray normal.

**Diagnosis.** Brugada syndrome (asymptomatic; spontaneous persistent type 1 pattern on resting and ambulatory ECG; brother diagnosed with syncope, father and an uncle died suddenly); acute coronary syndrome, structural heart disease and a Brugada phenocopy excluded.

**Operation.** Transvenous implantable cardioverter-defibrillator (ICD) implantation (primary prevention) — the left infraclavicular chest (side not recorded; the usual left side).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Mark the operative site (by the operating surgeon, with the patient awake and involved) | Informed consent: operation, site, risks, alternatives and anaesthesia (valid) | checklist procedure |
| 3 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 4 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 5 | Theatre: checks and anaesthesia | Manage the unverified fasting time as unknown and record the precautions | asked `fasting` | other |
| 6 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Mark the operative site (by the operating surgeon, with the patient awake and involved) (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 7 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 8 | Theatre: checks and anaesthesia | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Supine, left arm abducted, left chest exposed | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, left arm abducted, left chest exposed (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Infiltrate local anaesthetic over the left infraclavicular incision | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Incise and form a pocket on the pectoral fascia | WHO Time Out before incision (valid) and Infiltrate local anaesthetic over the left infraclavicular incision (valid) | checklist procedure |
| 15 | The operation | Gain venous access through the axillary or cephalic vein and place a peel-away sheath | WHO Time Out before incision (valid) and Incise and form a pocket on the pectoral fascia (valid) | checklist procedure |
| 16 | The operation | Advance the defibrillation lead to the right ventricle under fluoroscopy and fix it | WHO Time Out before incision (valid) and Gain venous access through the axillary or cephalic vein and place a peel-away sheath (valid) | checklist procedure |
| 17 | The operation | Test R-wave sensing, pacing threshold and impedance | WHO Time Out before incision (valid) and Advance the defibrillation lead to the right ventricle under fluoroscopy and fix it (valid) | checklist monitoring |
| 18 | The operation | Anchor the lead sleeve, connect the generator and place it in the pocket | WHO Time Out before incision (valid) and Test R-wave sensing, pacing threshold and impedance (valid) and decision `lead-check` answered | checklist procedure |
| 19 | The operation | Programme the ICD: detection zones and therapies, and confirm pacing and sensing | WHO Time Out before incision (valid) and Anchor the lead sleeve, connect the generator and place it in the pocket (valid) | checklist monitoring |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Programme the ICD: detection zones and therapies, and confirm pacing and sensing (valid) | checklist other |
| 21 | The operation | Irrigate the pocket, secure haemostasis, close in layers and dress | WHO Time Out before incision (valid) and Programme the ICD: detection zones and therapies, and confirm pacing and sensing (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate the pocket, secure haemostasis, close in layers and dress (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `local-infiltration`, `pocket`, `venous-access`, `lead-placement`, `lead-testing`, `connect`, `programming`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** external defibrillation/pacing pads on and connected; programmer, catheters and device models on site; lead aprons on when fluoroscopy is planned.
- **Time Out:** device model, route and image guidance (fluoroscopy or echocardiography) confirmed, anticoagulant and antiplatelet status stated, prophylactic antibiotic given; radiation protection on when fluoroscopy is used.
- **Sign Out:** pacing threshold, sensing and impedance recorded with the device programming, and the fluoroscopy time and dose when fluoroscopy was used; post-procedure ECG monitoring and access-site checks.
- **Counted items:** guidewires, peel-away sheaths, stylets, needles, sharps, swabs and instruments
- **Teaching point:** Device implantation SOP: external defibrillation/pacing pads on before starting; prophylactic antibiotic before the incision (recommended by ESC 2021); threshold, sensing and impedance tested after implantation and recorded before leaving.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `sodium-blocker-challenge` Give him an ajmaline or flecainide challenge to 'confirm' the diagnosis — [Report] The resting and ambulatory ECGs both show a spontaneous type 1 pattern. [Guideline] ESC 2022 does not recommend a sodium-channel blocker test in a patient who already has a type 1 pattern. [Interpretation] The diagnosis stands; the test adds nothing and can provoke ventricular arrhythmia.
- `induce-vf-unprepared` Induce VF to test the ICD without anaesthetic sedation or an external defibrillator ready — [Interpretation] Inducing VF can kill: an awake patient would feel the shock, and if the ICD fails an external shock is needed at once. Defibrillation testing is no longer routine for a left-sided transvenous ICD; if it is done, the anaesthetist sedates and an external defibrillator is connected and charged.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Brugada syndrome (spontaneous type 1 ECG, family history of sudden death)
- **`plan`** — For this asymptomatic man, what does the team agree with him? **Key:** An ICD for primary prevention after shared decision-making, plus trigger avoidance
- **`risk`** — Beyond the routine, what matters most around the procedure for this Brugada patient? **Key:** Defibrillation pads on throughout, no provoking drugs, fever treated promptly
- **`lead-check`** — Before the lead is connected to the generator, what must be confirmed? **Key:** Sensing, threshold and impedance satisfactory and the lead stable
- **`postop`** — In the first days after the implant, what are the priorities? (Select all that apply) **Key:** Watch the pocket for haematoma, oozing and infection / Chest film, a device check, and a heart scan if the pressure falls / Teach him to avoid triggers and offer screening to first-degree relatives such as his son
- **`evidence`** — Two years without events — what does that show? **Key:** The device works and has caused no harm, but it does not prove the ICD saved him

## The reported course (opened in the review phase)

- **Operation record (as reported).** After discussion by the cardiology team and with the patient and family, and given high-risk features despite the lack of symptoms — a spontaneous type 1 ECG and a family history of sudden cardiac death — an ICD was implanted for primary prevention once contraindications were excluded. The procedure went smoothly with no complications during or after it, and he returned to the ward. (The report does not record the anaesthetic, the side, the device type, the lead measurements or whether defibrillation testing was done.)
- **Post-operative course and follow-up (as reported).** He recovered well, the wound healed and he went home as planned. Two years on, at regular device-clinic follow-up, interrogation shows the ICD working with stable pacing and sensing parameters and no recorded VT, VF or other malignant arrhythmia; he has had no syncope or blackouts and no shocks.

## What the report does not say

- Fasting time and smoking or alcohol are not recorded in the report.
- Height and weight, electrophysiological study and genetic test results are not recorded.
- All operative detail (anaesthetic, side, device type, lead and programming values) is not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 135 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cardiac implantable electronic device procedures module). The report says only that an ICD was implanted uneventfully, with no operative detail: the anaesthetic, the side (the usual left), the steps, lead testing and programming and the prophylaxis are written from standard transvenous ICD technique as teaching design (the brief's 'the report's own steps' cannot be met; each step says so). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The device type (single- or dual-chamber or subcutaneous) is not recorded; the simulation assumes a transvenous single defibrillation lead — check against the original operation note if available.
- To verify: The report says the implant follows guideline recommendations; ESC 2022 only says it may be considered without symptoms when programmed stimulation induces VF (checked through a review, not the full guideline), and none is recorded here. A clinical expert should confirm that the feedback words the alternatives fairly.
- To verify: The local anaesthetic is not recorded; the Brugada drug list names bupivacaine and procaine as drugs to avoid. An anaesthetist should confirm the local alternative and its total dose.
- Source inconsistency: The abstract says coronary angiography showed no stenosis while the text says coronary CT angiography did, and figure 3's caption says angiography; the 'symptoms and signs' section says the ECG was found at a check-up while the history says family screening; the red cell count is printed in ×10⁹/L (presumably ×10¹²/L); the English affiliation says Department of Endocrinology while the Chinese says cardiology; the discussion calls the 32-year-old 'middle-aged'.
- DOI: the source prints `10.3760/cma.cmcr20251029-05016`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 左钰虹, 丁家望. 无症状Brugada综合征患者植入心律转复除颤器1例. 中国临床案例成果数据库. 2026;8(1).
2. Nademanee K, Wilde AA, Ackerman MJ, et al. Contemporary Perspectives on J-Wave Syndromes: An Expert Consensus Statement. J Arrhythm. 2026;42:e70284.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Glikson M, Nielsen JC, Kronborg MB, Michowitz Y, Auricchio A, Barbash IM, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427-3520.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death; 2017 AHA/ACC/HRS Guideline for Management of Patients With Ventricular Arrhythmias and the Prevention of Sudden Cardiac Death; APHRS expert consensus statement on J-wave syndromes (2026).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1652531/case.json --strict
npm run cc -- cases verify cmcr-1652531
npm run cc -- exec --case cmcr-1652531 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/135.json`; edit the brief, not this file.
