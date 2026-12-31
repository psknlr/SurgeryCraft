# cmcr-1657500: A year of recurrent heart failure, now with fluid in the abdomen · 74-year-old woman (SOP case, dataset item 056)

反复心力衰竭1年并出现腹腔积液

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm, bypass on standby); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | cardiology, cardiac-surgery / zh-CN + en |
| SOP module | `structural-heart` — Transcatheter structural heart intervention (经导管结构性心脏病介入); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 056 (`dataset/056_1657500_经导管穿刺房间隔行二尖瓣瓣中瓣置换治疗二尖瓣生物瓣膜衰败1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a failed mitral bioprosthesis from the history, murmur and echo
2. Justify a transseptal valve-in-valve from surgical risk, the patient's wishes and the CT assessment
3. Explain the role of CT-simulated neo-LVOT before a mitral valve-in-valve
4. Release the valve under rapid pacing using the old ring as the landmark
5. Plan post-procedure monitoring, pacing, anticoagulation and imaging follow-up

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 74-year-old woman admitted on 2 August 2022 with a year of recurrent heart failure, now with fluid in the abdomen; heart surgery 19 years ago and a coronary intervention 8 years ago. Blood pressure 111/76 mmHg on admission. Chief complaint: Recurrent heart failure for one year, now with ascites.

**History (as the patient gives it).**
- `hpi` — For a year now my heart failure keeps flaring up, and now there's fluid collecting in my belly.
- `wishes` — I don't want my chest opened again. If it can be done the minimally invasive way, I'd much rather that.
- `pmh` — I have emphysema, diabetes and hepatitis B — all reasonably well controlled with treatment.
- `psh` — Nineteen years ago I had heart surgery: my mitral and aortic valves were replaced with tissue valves and the tricuspid valve was repaired. Eight years ago I had a coronary intervention.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — No inherited diseases in the family.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General appearance: Looks chronically ill.
- `lungs` Auscultation of the lungs: Scattered wheezes over both lungs.
- `heart` Auscultation of the heart: A grade 3/6 blowing murmur at the apex and at the left sternal edge in the 3rd and 4th intercostal spaces; the rhythm is irregularly irregular.

**Records (available from the start).**
- `echo` Admission echocardiogram (essential): Severe stenosis of the mitral prosthesis with moderate to severe regurgitation; severe tricuspid regurgitation; LA anteroposterior diameter 62 mm, LV end-diastolic diameter 48 mm, LV ejection fraction 65 %.
- `ecg` ECG (useful): Atrial fibrillation.
- `labs` Bilirubin and NT-proBNP (useful): Total bilirubin 38.63 μmol/L (reference 3–22), direct bilirubin 24.06 μmol/L (0–8), NT-proBNP 2747 μg/L (reference below 125 μg/L; unit as printed).
- `ct` Pre-operative cardiac CT with 3D reconstruction (essential): 3D reconstruction of the heart, simulating the mitral annular plane: predicted neo-LVOT area 406 mm² (Figure 1A, C–D); Figure 1C labels the valve-to-septum distance as 7.6 mm.
- `valve-team` Heart valve team assessment (essential): Marked heart failure needing another valve replacement; EuroSCORE II predicts a redo-sternotomy mortality of 11.2 %; she strongly prefers a minimally invasive procedure. Her existing valve is an Edwards Perimount 27; the valve app gives a true internal diameter of 25 mm and a height of 18 mm. The heart valve team of the Affiliated Hospital of Qingdao University judged her suitable for a transcatheter procedure and, following the 2020 ACC/AHA valvular guideline, chose transcatheter mitral valve-in-valve replacement (ViV-TMVR) by the femoral vein and transseptal route, with an Edwards SAPIEN 3 26 valve.

**Diagnosis.** Degeneration of the mitral bioprosthesis (severe stenosis with moderate to severe regurgitation), severe tricuspid regurgitation, atrial fibrillation and heart failure with ascites; 19 years after mitral and aortic bioprosthetic replacement and tricuspid repair, and 8 years after PCI.

**Operation.** Transseptal transcatheter mitral valve-in-valve replacement from the femoral vein under general anaesthesia (Edwards SAPIEN 3 26 inside a Perimount 27 bioprosthesis) — the mitral bioprosthesis (right femoral vein, transseptal access).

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
| 8 | Theatre: checks and anaesthesia | General anaesthesia with tracheal intubation | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 9 | Theatre: checks and anaesthesia | Supine | General anaesthesia with tracheal intubation | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and General anaesthesia with tracheal intubation and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Place a temporary pacing wire via the right internal jugular vein | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Puncture the left femoral artery and place a 6F sheath | WHO Time Out before incision (valid) and Place a temporary pacing wire via the right internal jugular vein (valid) | checklist procedure |
| 15 | The operation | From the right femoral vein, puncture the atrial septum under fluoroscopy and 3D TOE | WHO Time Out before incision (valid) and Puncture the left femoral artery and place a 6F sheath (valid) | checklist procedure |
| 16 | The operation | Give heparin, park a wire in the left upper pulmonary vein and dilate the septal puncture stepwise with peripheral balloons | WHO Time Out before incision (valid) and From the right femoral vein, puncture the atrial septum under fluoroscopy and 3D TOE (valid) | checklist procedure |
| 17 | The operation | Steer a super-stiff wire across the prosthesis to the LV apex and set up the delivery rail | WHO Time Out before incision (valid) and Give heparin, park a wire in the left upper pulmonary vein and dilate the septal puncture stepwise with peripheral balloons (valid) | checklist procedure |
| 18 | The operation | Advance the SAPIEN 3 26, confirm its orientation and set the working angle from CT and DSA | WHO Time Out before incision (valid) and Steer a super-stiff wire across the prosthesis to the LV apex and set up the delivery rail (valid) | checklist procedure |
| 19 | The operation | Release the valve stepwise under rapid pacing at 180/min | WHO Time Out before incision (valid) and Advance the SAPIEN 3 26, confirm its orientation and set the working angle from CT and DSA (valid) and decision `release` answered | checklist procedure |
| 20 | The operation | Immediate TOE of the valve, paravalvular leak and LV outflow tract | WHO Time Out before incision (valid) and Release the valve stepwise under rapid pacing at 180/min (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Immediate TOE of the valve, paravalvular leak and LV outflow tract (valid) | checklist other |
| 22 | The operation | Withdraw the delivery system and sheaths and go to intensive care with the temporary pacing wire in place | WHO Time Out before incision (valid) and Immediate TOE of the valve, paravalvular leak and LV outflow tract (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the delivery system and sheaths and go to intensive care with the temporary pacing wire in place (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `pacing`, `arterial-sheath`, `transseptal`, `septostomy`, `rail`, `advance`, `deploy`, `assess`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** heart team decision documented; defibrillation pads and temporary pacing ready; bypass or ECMO on standby as the heart team planned (or its absence stated); blood cross-matched; TOE if planned.
- **Time Out:** valve size against the CT measurements, access and alternative access, rapid-pacing test plan confirmed; the bail-out plan (open surgery or mechanical support, as the hospital can offer) agreed and staffed.
- **Sign Out:** valve position and function (gradient, paravalvular leak), access haemostasis and limb perfusion, conduction disturbance recorded; post-procedure monitoring planned.
- **Counted items:** wires (the pre-shaped super-stiff wire included), the transseptal needle and sheath, the peripheral balloons, the steerable sheath, the temporary pacing wire and the valve delivery system (counted in and out)
- **Teaching point:** Transcatheter valve SOP: the heart team decides first; where rapid pacing is planned, a test confirms capture before the valve is deployed; valve function, paravalvular leak, coronaries and conduction are assessed straight after deployment; limb perfusion is checked after access closure.
- **Colleagues correct:** No need to test rapid pacing before deploying the valve.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `no-pacing-release` Release the valve without rapid pacing — [Interpretation] In the mitral position each ventricular beat pushes on the valve; inflating without rapid pacing can drive it into the left atrium or ventricle, where it migrates or embolises. Test that pacing captures and the pressure falls, then release stepwise. [Report] Here it was released stepwise under rapid pacing at 180/min.
- `blind-septal` Puncture the septum on fluoroscopy alone, without waiting for TOE — [Report] The authors note that a poor puncture site can injure the aorta or the back wall of the left atrium and cause tamponade, and that it affects how the sheath lines up with the mitral valve; 3D TOE guided this one. [Interpretation] With a 62 mm left atrium and a heart changed by earlier valve surgery, fluoroscopy alone is easily misled. Puncture once echo has confirmed the site and height and ruled out a clot in the left atrium, and look at the pericardium straight after.

## Decisions and their keys

- **`diagnosis`** — What is the main cause of her recurrent heart failure? **Key:** A failed mitral bioprosthesis: stenosis and leak
- **`plan`** — How should the failed mitral bioprosthesis be treated? **Key:** Transseptal mitral valve-in-valve
- **`risk`** — Before a mitral valve-in-valve, which risk most needs its own assessment? **Key:** The new valve obstructing LV outflow
- **`release`** — The SAPIEN 3 26 is inside the old Perimount 27 and its orientation confirmed. How should it be released? **Key:** Stepwise under rapid pacing, using the old ring
- **`postop`** — What are the post-procedure priorities? (Select all that apply) **Key:** Intensive care with the pacing wire; extubate when ready / AF plus a new valve: plan anticoagulation / Repeat echo or CT: gradient, leak and LVOT
- **`evidence`** — What does this one case show? **Key:** One case: valve-in-valve worked at 4 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** General anaesthesia; a temporary pacing wire through the right internal jugular vein. A 6F sheath in the left femoral artery; the right femoral vein punctured and the septum crossed under fluoroscopy and 3D TOE (Figure 2A); a wire parked in the left upper pulmonary vein as a rail and the septal puncture dilated stepwise with peripheral balloons (Figure 2B); a steerable sheath guided a pre-shaped super-stiff wire across the old valve to the LV apex, forming a rail from the right femoral vein through both atria to the left ventricle. The loaded Edwards SAPIEN 3 26 was advanced, its orientation confirmed, the working angle set from the pre-operative 3D CT and intra-procedural DSA, and it was released stepwise under rapid pacing at 180/min (Figure 2C–D). Immediate TOE: well placed, no obvious central regurgitation, trace paravalvular leak, no LV outflow obstruction, gradient 10 mmHg. The system was withdrawn with stable vital signs and she went to intensive care with the temporary pacing wire.
- **Post-operative course and follow-up (as reported).** Extubated at 17 hours and out of intensive care on day 3. Post-procedure 3D CT: good valve function, no LV outflow obstruction (Figure 1B). Echo at 4 months: normally functioning mitral prosthesis, mean gradient 4 mmHg, slight central regurgitation, no clear paravalvular leak, LV end-diastolic diameter 44 mm, LV ejection fraction 58 %, heart function much improved.

## What the report does not say

- Weight, height, heart rate, temperature, respiratory rate and oxygen saturation are not recorded.
- Medications, allergies, social history, renal function and fasting time are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 056 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the transcatheter structural heart intervention module). Antibiotic prophylaxis, anaesthetic details, position and VTE prophylaxis are teaching design based on the guidance; access, pacing, transseptal puncture and dilation, valve sizes, release and the immediate assessment are as reported. Imaging is given as step text (the theatre has no C-arm). Anticoagulation is not recorded, so it appears as an item to check, not a drug. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: NT-proBNP is printed as '2 747 μg/L (reference below 125 μg/L)'; kept with the printed unit, which is probably ng/L (pg/ml).
- To verify: The valve is printed as 'Edward Sapien 3'; treated as the Edwards SAPIEN 3.
- To verify: The purpose of the 6F left femoral arterial sheath, and how the septal opening and femoral vessels were dealt with, are not stated.
- To verify: The 7.6 mm valve-to-septum distance is read from the Figure 1C label, not the text.
- To verify: Severe tricuspid regurgitation and ascites before the procedure; the report does not say how the tricuspid valve was managed or how the ascites resolved.
- To verify: The immediate gradient of 10 mmHg is not labelled mean or peak; at 4 months the mean was 4 mmHg, so the two cannot be compared directly.
- Source inconsistency: The abstract says there were no complications; the immediate TOE recorded a trace paravalvular leak (none clearly seen at 4 months).
- DOI: `10.3969/j.issn.1004-8812.2024.05.010` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 高政, 刘伟丽, 屈占军, 赵庆哲, 江磊. 经导管穿刺房间隔行二尖瓣瓣中瓣置换治疗二尖瓣生物瓣膜衰败1例. 中国介入心脏病学杂志. 2024;32(5):288-290. doi:10.3969/j.issn.1004-8812.2024.05.010
2. Praz F, Borger MA, Lanz J, Marin-Cuartas M, Abreu A, Adamo M, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J. 2025;46(44):4635-4736.
3. Van Gelder IC, Rienstra M, Bunting KV, Casado-Arroyo R, Caso V, Crijns HJGM, et al. 2024 ESC Guidelines for the management of atrial fibrillation developed in collaboration with the European Association for Cardio-Thoracic Surgery (EACTS). Eur Heart J. 2024;45(36):3314-3414.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Otto CM, Nishimura RA, Bonow RO, Carabello BA, Erwin JP 3rd, Gentile F, et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation. 2021;143(5):e72-e227.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2025 ESC/EACTS Guidelines for the management of valvular heart disease; 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease; 2025 ESC/EACTS Guidelines for the management of valvular heart disease (the tables of new and revised recommendations were read, not the whole document); 2024 ESC Guidelines for the management of atrial fibrillation (citation confirmed; the American College of Cardiology's published summary was read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657500/case.json --strict
npm run cc -- cases verify cmcr-1657500
npm run cc -- exec --case cmcr-1657500 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/056.json`; edit the brief, not this file.
