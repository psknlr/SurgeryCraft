# cmcr-1658243: Two months of dizziness and tiredness · 82-year-old woman (SOP case, dataset item 039)

头晕、乏力2个月

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | cardiology / zh-CN + en |
| SOP module | `cardiac-device` — Cardiac implantable electronic device procedures (心脏植入型电子器械手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 039 (`dataset/039_1658243_经胸超声心动图引导下心脏起搏器植入术一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise complete AV block after pacemaker battery depletion from the ECG, the Holter and the device check
2. Explain why a leadless pacemaker suits a patient with dementia and a history of lead failure
3. Plan consent, anaesthesia and delirium prevention for an elderly patient with dementia who cannot cooperate
4. Name the echo checks that replace fluoroscopy: the wire-measured distance, the double-track sign, septal contact and the gooseneck

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 82-year-old woman with two months of dizziness and tiredness; she had a pacemaker fitted six years ago. She has dementia and cannot describe her illness herself, so her family member, who is with her, gives the history. Chief complaint: Dizziness and tiredness for two months.

**History (as the companion gives it).**
- `hpi` — For the past two months she keeps saying she's dizzy and has no strength. She can't tell us much more than that herself, so we brought her in.
- `psh` — Six years ago the doctors said she had third-degree heart block and fitted a dual-chamber pacemaker. Afterwards they found a wire had come out of place, so a month later she had another operation to put the wire back. Four months after that second operation the pacemaker check showed the threshold on the ventricle wire had gone up, and they said the battery had about three and a half years left. The doctors thought the wire trouble was probably to do with her dementia — she couldn't cooperate before and after the operations.
- `pmh` — She has dementia — we can't say exactly how many years now. Anything else, we couldn't tell you.
- `medications` — I couldn't tell you what she takes — I don't remember the names. *(unrecorded: the companion cannot say)*
- `allergies` — Whether she is allergic to any medicine — I honestly couldn't say. *(unrecorded: the companion cannot say)*
- `fasting` — When she last ate or drank — I don't remember exactly. *(unrecorded: the companion cannot say)*
- `family` — I don't really know about illness in the family. *(unrecorded: the companion cannot say)*
- `social` — Smoking and drinking... I couldn't say for her. *(unrecorded: the companion cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `ecg` Admission ECG (report) (essential): Third-degree AV block. (The rate and other details are not reported.)
- `holter` Holter monitor (report) (essential): Third-degree AV block. (The mean rate and any pauses are not reported.)
- `programming` Pacemaker interrogation (report) (essential): This admission: the pacemaker's battery is depleted. Earlier record: four months after the second operation (lead repositioning) the check showed a raised ventricular threshold, with an estimated 3.5 years of battery left at that time.

**Diagnosis.** Third-degree AV block; after dual-chamber pacemaker implantation, with pacemaker malfunction and a depleted battery (earlier lead dislodgement and repositioning, put down to dementia and inability to cooperate around the operations); dementia.

**Operation.** Leadless pacemaker (Micra AV) implantation via the right femoral vein under transthoracic echocardiographic guidance — the right ventricular septum (right femoral venous access).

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
| 8 | Theatre: checks and anaesthesia | Supine, right groin exposed, chest left clear for the echo probe | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, right groin exposed, chest left clear for the echo probe (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Puncture the right femoral vein under ultrasound and place an 11F sheath | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Give heparin 4000 units | WHO Time Out before incision (valid) and Puncture the right femoral vein under ultrasound and place an 11F sheath (valid) | checklist procedure |
| 14 | The operation | Predilate the track with an 18F sheath | WHO Time Out before incision (valid) and Give heparin 4000 units (valid) | checklist procedure |
| 15 | The operation | Measure the distance from the puncture to the mid right atrium with the ultrasound wire under transthoracic echo | WHO Time Out before incision (valid) and Predilate the track with an 18F sheath (valid) | checklist procedure |
| 16 | The operation | Advance the delivery sheath by that distance to the mid right atrium | WHO Time Out before incision (valid) and Measure the distance from the puncture to the mid right atrium with the ultrasound wire under transthoracic echo (valid) | checklist procedure |
| 17 | The operation | Pass the Micra delivery system, deflect it across the tricuspid valve and advance it to the septum | WHO Time Out before incision (valid) and Advance the delivery sheath by that distance to the mid right atrium (valid) | checklist procedure |
| 18 | The operation | Confirm on echo that the cup sits on the septum and the system forms a 'gooseneck' | WHO Time Out before incision (valid) and Pass the Micra delivery system, deflect it across the tricuspid valve and advance it to the septum (valid) and decision `release-check` answered | checklist monitoring |
| 19 | The operation | Release the Micra AV | WHO Time Out before incision (valid) and Confirm on echo that the cup sits on the septum and the system forms a 'gooseneck' (valid) | checklist procedure |
| 20 | The operation | Tug test and pacing measurements | WHO Time Out before incision (valid) and Release the Micra AV (valid) | checklist monitoring |
| 21 | The operation | Cut the tether, complete the release and withdraw the delivery system and sheath | WHO Time Out before incision (valid) and Tug test and pacing measurements (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Cut the tether, complete the release and withdraw the delivery system and sheath (valid) | checklist other |
| 23 | The operation | Remove the sheath, suture the puncture and apply a pressure dressing | WHO Time Out before incision (valid) and Cut the tether, complete the release and withdraw the delivery system and sheath (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Remove the sheath, suture the puncture and apply a pressure dressing (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `heparin`, `predilate`, `measure`, `sheath-ra`, `deliver`, `contact`, `release`, `tug-test`, `tether`, `closure`; the closing count comes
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

- `sheath-blind` Keep pushing the delivery sheath when its tip cannot be seen on echo — [Interpretation] There is no X-ray here: the wire-measured distance and the 'double-track' tip on echo are the only way to know where the large-bore sheath is. Pushed on blind, it can tear the right atrium or enter another vessel, causing tamponade or major bleeding. Stop at the measured distance and see the tip in the mid right atrium on echo; if it cannot be seen, stop, and convert to fluoroscopy if needed.
- `release-unconfirmed` Release the pacemaker before echo confirms contact and the gooseneck — [Interpretation] Released without stable contact on the septum, the tines may not hold — the device can dislodge and embolise — or may catch thin wall and perforate it into tamponade. Without fluoroscopy, contact and the gooseneck on transthoracic echo are the evidence that must be seen before release.

## Decisions and their keys

- **`diagnosis`** — What most likely explains her dizziness and tiredness? **Key:** Complete heart block with a flat pacemaker battery
- **`plan`** — She needs pacing restored. Which approach? **Key:** A leadless pacemaker placed via the femoral vein
- **`risk`** — She has dementia and cannot cooperate, and her pacemaker battery is flat. What most needs settling before theatre? **Key:** Consent with her family; GA by an anaesthetist
- **`release-check`** — The delivery system is across the tricuspid valve at the septum. With no X-ray, what confirms the position before release? **Key:** Echo shows the cup on the septum and a gooseneck
- **`postop`** — In her first days back on the ward, what are the priorities? (Select all that apply) **Key:** Watch the right groin for bleeding or haematoma / Repeat echo for effusion, and a device check / Family at her side, few sedatives, watch for delirium
- **`evidence`** — Implanted under ultrasound alone, with a normal device check and no complications in hospital. What does this case show? **Key:** Feasible in her; safety needs many more cases

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 7 August 2024 a leadless pacemaker was implanted through the right femoral vein under transthoracic echocardiographic guidance alone: ultrasound-guided femoral puncture, an 11F sheath, heparin 4000 U and predilation with an 18F sheath; the dedicated ultrasound wire (PANNA wire) measured the distance from the puncture to the mid right atrium and the delivery sheath was advanced by that distance ('double-track sign'); the Micra delivery system was deflected across the tricuspid valve to the septum and, once echo confirmed contact and the 'gooseneck', the Micra AV was released onto the high right ventricular septum; the tug test showed good fixation, threshold 0.5 V at 0.24 ms, impedance 1000 Ω; the tether was cut, the system and sheath withdrawn, the wound sutured under a pressure dressing, and she returned to the ward after waking. No X-ray or contrast was used.
- **Post-operative course and follow-up (as reported).** The post-operative device check was normal and there were no complications in hospital. Follow-up after discharge is not reported.

## What the report does not say

- Vital signs, examination, blood tests, pre-operative echo, weight, medicines, allergies, anticoagulant or antiplatelet use and fasting time are not recorded in the report.
- The anaesthetic is not recorded; the report says only that she returned to the ward after waking.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 039 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cardiac implantable electronic device procedures module). She has dementia, so her family member gives the history. The anaesthetic (general), the position, cefazolin prophylaxis, the plan to convert to fluoroscopy, pericardiocentesis readiness and delirium prevention are teaching design; the monitor's heart rate of 40/min is simulated (the report records no vital signs; the value fits an escape rhythm in complete AV block without pacing). The report's 'femoral puncture, 11F sheath, heparin' is split into a sheath step and a heparin step. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The text is embedded in the PDF, and the numbers (11F, 4000 U, 18F, 0.5 V/0.24 ms, 1000 Ω) are as printed; the side comes from the legend of figure 1A ('right femoral puncture'), while the text says only 'femoral vein'.
- To verify: Anaesthetic: the report says only that she returned to the ward after waking, which could mean general anaesthesia or deep sedation — please verify.
- To verify: The abstract calls this the 'first' leadless pacemaker implanted under echocardiographic guidance alone; that cannot be checked from the report itself, so the simulation attributes it to the authors.
- Source inconsistency: The discussion says the dual-chamber system 'dislodged twice', but the text records only the first dislodgement, repositioned a month later, and then only 'a raised ventricular threshold on the check four months after the second operation', with no further operation recorded; in the simulation the family member tells it as the text does.
- DOI: `10.3969/j.issn.1000-3614.2024.10.012` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 张道良, 刘俊, 江勇, 欧阳文斌, 赵广智, 潘湘斌. 经胸超声心动图引导下心脏起搏器植入术一例. 中国循环杂志. 2024;39(10):1025-1027. doi:10.3969/j.issn.1000-3614.2024.10.012
2. Crossley GH, Piccini JP, Longacre C, Higuera L, Stromberg K, El-Chami MF. Leadless versus transvenous single-chamber ventricular pacemakers: 3-year follow-up of the Micra CED study. J Cardiovasc Electrophysiol. 2023;34(4):1015-1023.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Glikson M, Nielsen JC, Kronborg MB, Michowitz Y, Auricchio A, Barbash IM, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427-3520.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); Clinical practice guidelines for antimicrobial prophylaxis in surgery (ASHP/IDSA/SIS/SHEA 2013).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658243/case.json --strict
npm run cc -- cases verify cmcr-1658243
npm run cc -- exec --case cmcr-1658243 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/039.json`; edit the brief, not this file.
