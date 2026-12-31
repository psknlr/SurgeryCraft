# cmcr-1657144: Recurrent palpitations and tiredness for two months · 85-year-old woman (SOP case, dataset item 064)

反复心悸、乏力2个月

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | cardiology / zh-CN + en |
| SOP module | `cardiac-device` — Cardiac implantable electronic device procedures (心脏植入型电子器械手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 064 (`dataset/064_1657144_应用圈套器辅助成功植入无导线起搏器1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise persistent AF with third-degree AV block on the Holter and state the indication for permanent pacing
2. Choose a pacing strategy in the light of valve surgery, anticoagulation, thrombocytopenia and glucose
3. Take the procedure through the WHO checklist and the device implantation SOP — external pads, prophylaxis, contact confirmed before release, tug test and parameters recorded
4. Set the watch-points after leadless implantation: access-site bleeding, pericardial effusion and the device check
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 85-year-old woman who came here for further treatment after tests at another hospital. Two months of recurrent palpitations and weakness; she has had heart valve surgery and takes long-term warfarin. Chief complaint: Recurrent palpitations and tiredness for two months.

**History (as the patient gives it).**
- `hpi` — For two months my heart has been fluttering on and off, and I've no strength in me — it keeps coming back.
- `outside-holter` — On the 23rd of June it came on again, and the other hospital put a heart monitor on me for a day. The doctor said my heart was too slow, something about a block, and that I needed a pacemaker — so I came here.
- `pmh` — I've had atrial fibrillation for more than forty years. High blood pressure too, for many years — it's never been well controlled.
- `psh` — Seven years ago my heart valves were narrowed and I had them replaced — a tissue valve for the mitral, and an artificial tricuspid valve as well.
- `medications` — I've taken warfarin for years, to thin the blood. The other tablets I can't name.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `holter` 24-hour Holter ECG report (another hospital, 23 June 2023) (essential): Chronic atrial fibrillation with third-degree atrioventricular block; maximum heart rate 72/min, minimum 35/min, mean 45/min. Permanent pacemaker recommended.
- `preop-labs` Pre-operative blood tests (essential): Platelets 62 × 10⁹/L, haemoglobin 99 g/L, INR 1.64, PT 18.7 s, BNP 123 ng/L; CK-MB, hs-troponin I and myoglobin normal; glucose 6.44 mmol/L, glycated albumin 24.6%.
- `echo` Echocardiogram report (essential): Mitral and tricuspid prostheses open normally; tricuspid paravalvular leak (severe regurgitation); central tricuspid regurgitation (moderate to severe); mild aortic regurgitation; both atria enlarged (left atrium 73 × 70 × 90 mm, right atrium 67 × 82 mm); both ventricles at the upper limit of normal size; mild pulmonary hypertension; LVEF 64%.

**Diagnosis.** Third-degree atrioventricular block with persistent atrial fibrillation (over 40 years); after mitral bioprosthetic and tricuspid prosthetic valve replacement (severe tricuspid paravalvular regurgitation), with markedly enlarged atria; long-term warfarin and thrombocytopenia.

**Operation.** Leadless ventricular pacemaker implantation (Micra, Medtronic MC1VR01) via the right femoral vein — the right ventricular septum (right femoral venous access).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 8 | Theatre: checks and anaesthesia | Supine, both groins exposed | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, both groins exposed (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Infiltrate local anaesthetic at the right groin | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Right femoral venous access; right atrial and ventricular angiography to define the septum | WHO Time Out before incision (valid) and Infiltrate local anaesthetic at the right groin (valid) | checklist procedure |
| 14 | The operation | Advance the Micra delivery system across the tricuspid valve into the right ventricle | WHO Time Out before incision (valid) and Right femoral venous access; right atrial and ventricular angiography to define the septum (valid) | checklist procedure |
| 15 | The operation | Snare the distal delivery system for support and steer it to the mid-septum | WHO Time Out before incision (valid) and Advance the Micra delivery system across the tricuspid valve into the right ventricle (valid) | checklist procedure |
| 16 | The operation | Confirm stable septal contact by contrast in two views and form the 'gooseneck' | WHO Time Out before incision (valid) and Snare the distal delivery system for support and steer it to the mid-septum (valid) | checklist procedure |
| 17 | The operation | Release the Micra under RAO fluoroscopy | WHO Time Out before incision (valid) and Confirm stable septal contact by contrast in two views and form the 'gooseneck' (valid) and decision `release-criteria` answered | checklist procedure |
| 18 | The operation | Test the initial parameters and perform the tug test | WHO Time Out before incision (valid) and Release the Micra under RAO fluoroscopy (valid) | checklist procedure |
| 19 | The operation | Exclude contrast staining and pericardial effusion; retest the final parameters | WHO Time Out before incision (valid) and Test the initial parameters and perform the tug test (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Exclude contrast staining and pericardial effusion; retest the final parameters (valid) | checklist other |
| 21 | The operation | Withdraw the delivery system and sheath and secure haemostasis at the right femoral vein | WHO Time Out before incision (valid) and Exclude contrast staining and pericardial effusion; retest the final parameters (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the delivery system and sheath and secure haemostasis at the right femoral vein (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `local-infiltration`, `access-angiography`, `deliver`, `snare-support`, `position-check`, `release`, `tug-test`, `effusion-check`, `closure`; the closing count comes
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

- `release-unconfirmed` Release the Micra without contrast confirmation of septal contact in two views — [Interpretation] Released without a stable, perpendicular contact, the tines may not hold — the device can dislodge and embolise — or may catch in thin wall and perforate it; release only after contrast in two views confirms contact and adequate pressure.
- `force-apex` Push the delivery system hard into the right ventricular apex to get contact — [Interpretation] The apex is thin, and forceful pressure in an elderly woman can perforate it and cause tamponade; the Micra target is the septum, and when contact is hard to achieve the answer is support from an aid such as a snare, not more force.

## Decisions and their keys

- **`diagnosis`** — What most likely explains her palpitations and tiredness? **Key:** Persistent AF with third-degree AV block
- **`plan`** — Which pacing strategy? **Key:** A leadless ventricular pacemaker via the femoral vein
- **`risk`** — Beyond the routine, what in this procedure most needs its own plan? **Key:** A huge right atrium may leave the system unsupported — have a snare and a plan
- **`release-criteria`** — Before the Micra is released, what must be confirmed? **Key:** Stable septal contact with adequate pressure on contrast in two views
- **`postop`** — Early after the procedure, what are the priorities? (Select all that apply) **Key:** ECG monitoring and a device check the next day / Watch the right femoral puncture for bleeding and haematoma / Watch for pericardial effusion and tamponade (blood pressure, symptoms, echo if needed)
- **`evidence`** — What does this one case show? **Key:** With a huge right atrium a snare can help complete the implant

## The reported course (opened in the review phase)

- **Operation record (as reported).** An angiographic catheter was passed from the right femoral vein for right atrial and ventricular angiography and the septum located in LAO and RAO. Under RAO 30° fluoroscopy the Micra delivery system (Medtronic MC1VR01) was taken across the tricuspid valve, but with such a large right atrium repeated rotation and deflection could not make its tip sit stably on the septum, so release criteria were not met. A snare (Huayi Shengjie basket wire, 15 mm inner diameter) then captured the distal system and pulled it back on the atrial side for support; adjusting the snare and tip curve, the system reached the mid-septum. Contrast in RAO 30° and LAO 40° spread up and down the septum with stable tip contact; after a moderate gooseneck the device was released under RAO fluoroscopy. Initial values: R wave 9.2 mV, impedance 720 Ω, threshold 0.625 V at 0.24 ms; the tug test showed three tines firmly fixed. No contrast staining or pericardial effusion; final values impedance 680 Ω, R wave 9 mV, threshold 0.5 V at 0.4 ms.
- **Post-operative course and follow-up (as reported).** On day 1 the device check showed impedance 840 Ω, R wave 10.2 mV and threshold 0.5 V at 0.24 ms. She was stable and comfortable and the right femoral puncture healed well. At 1 and 3 months after discharge the parameters were good and there were no complications.

## What the report does not say

- Allergies, fasting time, family history and smoking or alcohol are not recorded; medicines other than warfarin are not recorded.
- The physical examination and admission vital signs are not recorded.
- The anaesthetic, prophylaxis, heparin, sheath size and puncture closure are not recorded.
- The type of the tricuspid prosthesis (tissue or mechanical) is not stated in the report.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 064 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cardiac implantable electronic device procedures module). The anaesthetic (local), the position, antibiotic prophylaxis and the closure of the femoral venous puncture (a subcutaneous figure-of-eight suture with compression) are teaching design based on the guidance; the monitor's baseline heart rate of 45/min is taken from the Holter mean and labelled simulated. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR numbers were checked one by one against the page images: snare inner diameter 15 mm (OCR read 13 mm), R wave 9.2 mV, impedance 720/680/840 Ω, thresholds 0.625/0.5 V, platelets 62 × 10⁹/L.
- Source inconsistency: The text gives RAO 30° and LAO 40° for the confirming angiograms, while the figure legends say LAO 45°; the simulation follows the text.
- Source inconsistency: The history reads 'mitral bioprosthetic replacement + percutaneous tricuspid prosthetic replacement'; a percutaneous tricuspid replacement alongside a surgical mitral one is unusual and is not explained further — the simulation records it as stated.
- DOI: `10.3969/j.issn.1007-5062.2024.10.14` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 吴悠, 李海威, 孙卫平, 杭霏, 王泽峰. 应用圈套器辅助成功植入无导线起搏器1例. 心肺血管病杂志. 2024;43(10):1095-1096. doi:10.3969/j.issn.1007-5062.2024.10.14
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. Glikson M, Nielsen JC, Kronborg MB, Michowitz Y, Auricchio A, Barbash IM, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427-3520.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657144/case.json --strict
npm run cc -- cases verify cmcr-1657144
npm run cc -- exec --case cmcr-1657144 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/064.json`; edit the brief, not this file.
