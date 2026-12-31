# cmcr-1658259: Breathless and tight-chested on exertion for five years, then a sudden collapse · 54-year-old man (SOP case, dataset item 038)

活动后胸闷、气促5年，突发意识障碍

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | cardiology / zh-CN + en |
| SOP module | `cardiac-device` — Cardiac implantable electronic device procedures (心脏植入型电子器械手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 038 (`dataset/038_1658259_植入心脏收缩调节器联合埋藏式心脏转复除颤器治疗慢性心力衰竭合并心室颤动一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise narrow-QRS HFrEF that relapses despite optimised drugs, and what surviving VF means, from the history, echo and ECGs
2. Explain the indications for a secondary-prevention ICD and for CCM, and why CRT does not fit
3. Take the bilateral implant through the WHO checklist and the device SOP: defibrillation pads, prophylaxis before incision, lead spacing, each lead tested and the combined test
4. Set the post-implant priorities: both pockets and pneumothorax, CCM output tolerance, continued drugs and charging education
5. Tell one patient's improvement apart from evidence of efficacy

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 54-year-old man with five years of chest tightness and breathlessness on exertion, still recurring on long-term medicines; admitted after a sudden loss of consciousness that needed one shock. Chief complaint: Chest tightness and breathlessness on exertion for five years; a sudden loss of consciousness, defibrillated once.

**History (as the patient gives it).**
- `hpi` — Five years now — any exertion and my chest goes tight and I can't get my breath. Five years ago they found it was dilated cardiomyopathy and said my heart function was grade three. I've taken my tablets all along, but it keeps coming back — the heart failure has flared up several times.
- `collapse` — I just suddenly went out cold — I don't remember anything after that. My family say it took one shock to bring me round. Whether my heart was racing beforehand, I can't remember.
- `home-readings` — My pulse is usually 55 to 60 and my blood pressure 90 to 100 over 50 to 60. The doctors say it's too low to put the tablets up any further.
- `pmh` — Dilated cardiomyopathy, diagnosed five years ago — heart function grade three.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I used to take furosemide 20 mg, spironolactone 20 mg, metoprolol succinate 47.5 mg and losartan 50 mg, each once a day. From January 2022 the losartan was stopped and changed to sacubitril–valsartan 50 mg twice a day, and dapagliflozin 10 mg once a day was added. Because my blood pressure is low the doses have never been put up.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general-neck` General appearance and jugular veins: Alert, neck supple; jugular veins filled.
- `chest` Auscultate the lungs: Coarse breath sounds in both lungs with a few crackles.
- `heart` Auscultate the heart: Heart rate 103/min, irregular, soft heart sounds, no obvious murmur.
- `abdomen-legs` Abdomen and legs for oedema: Abdomen flat and soft; no obvious oedema of the legs.

**Records (available from the start).**
- `ecg` Admission 12-lead ECG (report) (essential): Sinus tachycardia with narrow QRS complexes; T-wave changes in some leads.
- `holter` 24-hour ambulatory ECG (report) (essential): 11,089 ventricular ectopics and 22 runs of non-sustained ventricular tachycardia, the longest lasting 10 s.
- `echo` Transthoracic echocardiogram (report) (essential): Left atrium 39 mm, left ventricle 80 mm, right atrium 35 mm, right ventricle 28 mm; ejection fraction 0.25.
- `labs` Admission blood tests (essential): B-type natriuretic peptide (BNP) 408 pg/mL (reference 0–100 pg/mL); troponin, blood count, electrolytes, liver and renal function, glucose and lipids without significant abnormality (values not reported).
- `cxr` Pre-operative chest X-ray (report) (useful): The cardiac silhouette is enlarged.

**Diagnosis.** Dilated cardiomyopathy with chronic heart failure with reduced ejection fraction (NYHA III, EF 0.25, narrow QRS), still relapsing on optimised medical therapy; survived ventricular fibrillation after one shock; frequent ventricular ectopics and non-sustained VT.

**Operation.** Left-sided implantable cardioverter-defibrillator (ICD) for secondary prevention and right-sided cardiac contractility modulation (CCM) device implantation — both infraclavicular regions: the ICD on the left, the CCM device on the right.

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
| 9 | Theatre: checks and anaesthesia | Supine, arms at the sides, both sides of the chest exposed | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, arms at the sides, both sides of the chest exposed (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Infiltrate local anaesthetic over both infraclavicular incisions | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Puncture the left subclavian vein, place a wire and sheath, and form the left pocket | WHO Time Out before incision (valid) and Infiltrate local anaesthetic over both infraclavicular incisions (valid) | checklist procedure |
| 15 | The operation | Place the 6935 (65 cm) defibrillation lead at the low right ventricular septum, test and fix it | WHO Time Out before incision (valid) and Puncture the left subclavian vein, place a wire and sheath, and form the left pocket (valid) | checklist procedure |
| 16 | The operation | Puncture the right subclavian vein, place a wire and sheath, and form the right pocket | WHO Time Out before incision (valid) and Place the 6935 (65 cm) defibrillation lead at the low right ventricular septum, test and fix it (valid) | checklist procedure |
| 17 | The operation | Place two 5076 (58 cm) leads at the mid and high right ventricular septum, test and fix them | WHO Time Out before incision (valid) and Puncture the right subclavian vein, place a wire and sheath, and form the right pocket (valid) | checklist procedure |
| 18 | The operation | Connect both generators, set the CCM output to 7.5 V and run the combined test | WHO Time Out before incision (valid) and Place two 5076 (58 cm) leads at the mid and high right ventricular septum, test and fix them (valid) and decision `interaction-check` answered | checklist monitoring |
| 19 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Connect both generators, set the CCM output to 7.5 V and run the combined test (valid) | checklist other |
| 20 | The operation | Place the ICD in the left pocket and the CCM device in the right, irrigate, secure haemostasis and close in layers | WHO Time Out before incision (valid) and Connect both generators, set the CCM output to 7.5 V and run the combined test (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 21 | The operation | WHO Sign Out before the patient leaves theatre | Place the ICD in the left pocket and the CCM device in the right, irrigate, secure haemostasis and close in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 22 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 23 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `local-infiltration`, `left-access`, `icd-lead`, `right-access`, `ccm-leads`, `connect-test`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** external defibrillation/pacing pads on and connected; programmer, catheters and device models on site; lead aprons on when fluoroscopy is planned.
- **Time Out:** device model, route and image guidance (fluoroscopy or echocardiography) confirmed, anticoagulant and antiplatelet status stated, prophylactic antibiotic given; radiation protection on when fluoroscopy is used.
- **Sign Out:** pacing threshold, sensing and impedance recorded with the device programming, and the fluoroscopy time and dose when fluoroscopy was used; post-procedure ECG monitoring and access-site checks.
- **Counted items:** guidewires, peel-away sheaths, stylets, needles, sharps, swabs and instruments (each side's field counted)
- **Teaching point:** Device implantation SOP: external defibrillation/pacing pads on before starting; prophylactic antibiotic before the incision (recommended by ESC 2021); threshold, sensing and impedance tested after implantation and recorded before leaving.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `leads-bunched` Fix the CCM leads right next to the ICD lead to save time — [Interpretation] With the CCM electrodes too close to the ICD's sensing electrode, CCM pulses can be oversensed or double counted by the ICD, causing inappropriate shocks or disturbing VF detection. [Report] Here the CCM leads were kept more than 2 cm apart and more than 3 cm from the ICD lead, with a combined test after connection.
- `induce-vf-awake` Induce VF to test the ICD without anaesthetic sedation or an external defibrillator ready — [Interpretation] Inducing VF can kill, and a heart with an EF of 0.25 tolerates it badly; defibrillation testing is no longer routine for a left-sided transvenous ICD, and if done it needs the anaesthetist's sedation and an external defibrillator connected and charged.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Dilated cardiomyopathy, narrow-QRS HFrEF, survived VF
- **`plan`** — Still relapsing on optimised drugs and with VF behind him — what does the team choose? **Key:** An ICD for secondary prevention, with CCM for the heart failure
- **`risk`** — Beyond the routine, what in this procedure most needs its own plan? **Key:** Defibrillation pads on throughout; cautious sedation and fluids
- **`interaction-check`** — The CCM leads are in. Once connected, what must be confirmed before closing? **Key:** With CCM on, the ICD shows no oversensing or double counting
- **`postop`** — In the first days after the implant, what are the priorities? (Select all that apply) **Key:** Chest film for both lungs and the leads; scan the heart if the pressure falls / Interrogate the devices and set the CCM output to what he tolerates / Continue his heart failure drugs and teach him the weekly CCM charge
- **`evidence`** — Six months on his EF is 0.44 and he has had no shocks — what does that show? **Key:** A real improvement, but one case cannot credit it to CCM

## The reported course (opened in the review phase)

- **Operation record (as reported).** By standard implant technique the ICD went on the left and the CCM device on the right. The left subclavian vein was punctured, a wire and sheath placed and the dilator removed; a 6935 (65 cm) lead was taken to the low right ventricular septum and the wire and peel-away sheath removed; testing: R wave > 10 mV, threshold 0.9 V, impedance 1,120 Ω at 0.42 ms; fixed, retest unchanged. The right subclavian vein was punctured and two 5076 (58 cm) leads taken to the mid and high septum; testing: > 10 mV, 0.9 V, 720 Ω at 0.42 ms, and > 10 mV, 0.7 V, 710 Ω at 0.42 ms; fixed, retests unchanged. (From the discussion: the CCM leads were more than 2 cm apart and more than 3 cm from the ICD lead; after connection the CCM output was set to 7.5 V and a combined test showed all three leads working without interference. The anaesthetic, prophylaxis and pocket handling are not recorded.)
- **Post-operative course and follow-up (as reported).** The next day the CCM voltage was adjusted to what he could tolerate. Echocardiography: EF 0.31 on day 3; at 3 months LA 35 mm, LV 67 mm, RA 30 mm, RV 27 mm, EF 0.42; at 6 months LA 35 mm, LV 64 mm, RA 31 mm, RV 26 mm, EF 0.44. Over six months his heart failure symptoms improved markedly and he could manage ordinary activity; interrogation showed no ICD shocks, and the chest film showed a clearly smaller heart; no tricuspid regurgitation was found at six months, and there was no further VT or VF.

## What the report does not say

- Allergies, fasting time, previous operations, family history and smoking or alcohol are not recorded in the report.
- Height and weight, the circumstances of the VF episode, coronary assessment and the ICD and CCM generator models are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 038 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cardiac implantable electronic device procedures module). The report records the lead models, sites and test values but not the anaesthetic, prophylaxis, pocket handling or closure: local anaesthesia, cefazolin, the pocket and closure steps are teaching design based on the guidance; the lead spacing, the 7.5 V CCM output and the combined test come from the discussion. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Numbers checked against the page images (the OCR garbles drug names and 'heart failure'): leads 6935 (65 cm) and 5076 (58 cm); 1,120/720/710 Ω, 0.9/0.9/0.7 V at 0.42 ms; BNP 408 pg/mL; 11,089 ectopics, 22 runs of VT, the longest 10 s.
- To verify: The ESC 2021 heart failure guideline's position on CCM (a device under evaluation; NYHA III to IV, ejection fraction 25 to 45%, QRS under 130 ms) is taken from an open-access review that reports it, because the guideline text could not be opened; for the 2026 edition only the PubMed record was checked.
- Source inconsistency: Pre-operative LVEF was about 25%, according to the echocardiographic findings in the main text. The abstract and the treatment-decision paragraph give 24%, and the M-mode Teichholz measurement shown in figure 2A is 30.6%; the discrepancies are kept in the source annotations. Figure 2's later M-mode values are 37.0, 41.6 and 47.4%, which also differ from the text's 0.31, 0.42 and 0.44; the text gives the left ventricle as 80 mm, figure 2 an end-diastolic diameter of 7.81 cm. The simulation uses 0.25 throughout, and the difference between 0.24 and 0.25 does not affect scoring. The examination records an irregular rhythm while the ECG shows sinus tachycardia.
- DOI: the source prints `10.13333/j.cnki.cjcpe.2024.04.011`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 刘井春, 王志富, 王福军. 植入心脏收缩调节器联合埋藏式心脏转复除颤器治疗慢性心力衰竭合并心室颤动一例. 中国心脏起搏与心电生理杂志. 2024;38(4):287-289.
2. McDonagh TA, Metra M, Adamo M, Gardner RS, Baumbach A, Böhm M, et al. 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure. Eur Heart J. 2021;42(36):3599-3726.
3. Køber L, Adamo M, Ruwald AC, Tomasoni D, Anderson LJ, Andersson C, et al. 2026 ESC Guidelines for the management of heart failure. Eur Heart J. 2026;47(38):5346-5457.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Glikson M, Nielsen JC, Kronborg MB, Michowitz Y, Auricchio A, Barbash IM, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427-3520.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure; 2026 ESC Guidelines for the management of heart failure (record confirmed, full text not read); 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death.

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658259/case.json --strict
npm run cc -- cases verify cmcr-1658259
npm run cc -- exec --case cmcr-1658259 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/038.json`; edit the brief, not this file.
