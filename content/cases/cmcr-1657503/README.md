# cmcr-1657503: Over a year of chest tightness, palpitations and chest pain, worse for two weeks · 55-year-old man (SOP case, dataset item 055)

间断胸闷、心悸伴胸痛1年余，加重2周

| Case card | Value |
|---|---|
| Setting / facility | The catheterisation laboratory (angiography C-arm); the hospital could not wet-prime bypass and had no ECMO; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | cardiology, cardiac-surgery / zh-CN + en |
| SOP module | `structural-heart` — Transcatheter structural heart intervention (经导管结构性心脏病介入); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 055 (`dataset/055_1657503_基层医院急诊经导管主动脉瓣置换术治疗主动脉瓣狭窄合并急性心力衰竭休克患者1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise cardiogenic shock from severe aortic stenosis by the murmur, the echo and the signs of shock
2. Choose emergency TAVR by heart-team decision when bypass and transfer are impossible
3. Plan induction and rescue for a patient with a very low ejection fraction and no ECMO fallback
4. Decide from the balloon findings whether to implant the planned valve
5. Plan vasoactive weaning and conduction and access monitoring after TAVR

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 55-year-old man admitted on 1 February 2024 with over a year of intermittent chest tightness and palpitations with chest pain, worse for two weeks; blood pressure 85/60 mmHg on admission. He has worsened since — sitting up to breathe, blood pressure 70–75/50–55 mmHg on a continuous vasopressor infusion, cold clammy skin and little urine. Chief complaint: Intermittent chest tightness and palpitations with chest pain for over a year, worse for two weeks.

**History (as the patient gives it).**
- `hpi` — Chest tightness and palpitations, and chest pain too — on and off for over a year. These last two weeks it's been much worse.
- `worsening` — Worse since I came in — badly out of breath, my chest tight and painful; the moment I lie down I can't breathe, so I sit up. I've hardly passed any water either.
- `pmh` — Nothing much wrong with me before this.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nothing in particular runs in my family.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General appearance, posture and skin: Sitting bolt upright to breathe; cold, clammy skin; pulse oximetry reads low.
- `lungs` Auscultation of the lungs: Scattered crackles over both lungs.
- `heart` Auscultation of the heart: A grade 3/6 systolic murmur in the aortic area.
- `legs` Check the legs for oedema: Mild pitting oedema of both legs.

**Records (available from the start).**
- `ecg` Admission ECG (useful): (1) Sinus rhythm; (2) left atrial overload; (3) left axis deviation, −8°; (4) ST-T changes (Figure 1).
- `ntprobnp` NT-proBNP (useful): NT-proBNP 15 345 pg/ml.
- `echo` Admission echocardiogram (essential): Severe aortic stenosis with mild regurgitation; mild to moderate mitral and tricuspid regurgitation; moderate pulmonary hypertension. LV end-diastolic diameter 62 mm; peak aortic velocity 441 cm/s, peak gradient 78 mmHg; LV ejection fraction 15.8 %; globally very weak LV wall motion (Figure 2). Figure 2 labels: heart rate 104/min, stroke volume 27.0 ml, cardiac output 2.81 L/min, cardiac index 1.61 L/(min·m²).
- `cta` Emergency whole-aorta CT angiogram (essential): Anatomy suitable for TAVR, low risk of coronary obstruction (Figure 3: left and right coronary ostia acceptably placed), access feasible on both sides. The measurements are not given in the text.
- `mdt` Hospital multidisciplinary team record (essential): The cardiac surgeons convened a hospital-wide MDT: he needs emergency surgery, but cannot undergo surgery on bypass now, and the hospital cannot have bypass or ECMO on standby; the provincial centre is more than 6 hours away, so transfer is impossible. Drugs have not helped, and the team agrees conservative care should not continue. Plan: emergency TAVR, with Professor Dong Nianguo's team (cardiovascular surgery, Union Hospital, Tongji Medical College, Huazhong University of Science and Technology) contacted at once to guide it; right-sided main access, pre-dilation with a 24 mm balloon and a MicroPort TAV 30 valve. The family has been spoken to.

**Diagnosis.** Valvular heart disease: calcific severe aortic stenosis with an enlarged heart (LV ejection fraction 15.8 %), in acute heart failure with shock.

**Operation.** Emergency transfemoral transcatheter aortic valve replacement under general anaesthesia with intubation (MicroPort TAV 30, no bypass or ECMO available) — the aortic valve (right femoral artery main access).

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
| 13 | The operation | Pass a pigtail catheter up the femoral artery for an aortic root angiogram | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Establish the femoral artery to left ventricle rail and choose the working projection | WHO Time Out before incision (valid) and Pass a pigtail catheter up the femoral artery for an aortic root angiogram (valid) | checklist procedure |
| 15 | The operation | Pre-dilate the aortic valve with a 24 mm × 40 mm balloon over the super-stiff wire | WHO Time Out before incision (valid) and Establish the femoral artery to left ventricle rail and choose the working projection (valid) | checklist procedure |
| 16 | The operation | Implant the MicroPort TAV 30 valve in the standard position | WHO Time Out before incision (valid) and Pre-dilate the aortic valve with a 24 mm × 40 mm balloon over the super-stiff wire (valid) and decision `proceed` answered | checklist procedure |
| 17 | The operation | Aortic root angiogram to check the valve and coronaries | WHO Time Out before incision (valid) and Implant the MicroPort TAV 30 valve in the standard position (valid) | checklist procedure |
| 18 | The operation | Post-dilate once with the 24 mm × 40 mm balloon and measure the gradient | WHO Time Out before incision (valid) and Aortic root angiogram to check the valve and coronaries (valid) | checklist procedure |
| 19 | The operation | Transthoracic echo of the valve and LV function | WHO Time Out before incision (valid) and Post-dilate once with the 24 mm × 40 mm balloon and measure the gradient (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Transthoracic echo of the valve and LV function (valid) | checklist other |
| 21 | The operation | Withdraw the delivery system and sheaths and secure haemostasis at the femoral access | WHO Time Out before incision (valid) and Transthoracic echo of the valve and LV function (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the delivery system and sheaths and secure haemostasis at the femoral access (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `rail`, `bav`, `deploy`, `root-angio`, `post-dilation`, `tte`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** heart team decision documented; defibrillation pads and temporary pacing ready; bypass or ECMO on standby as the heart team planned (or its absence stated); blood cross-matched; TOE if planned.
- **Time Out:** valve size against the CT measurements, access and alternative access, rapid-pacing test plan confirmed; the bail-out plan (open surgery or mechanical support, as the hospital can offer) agreed and staffed.
- **Sign Out:** valve position and function (gradient, paravalvular leak), access haemostasis and limb perfusion, conduction disturbance recorded; post-procedure monitoring planned.
- **Counted items:** wires (the super-stiff wire included), the pigtail catheter, sheaths, the 24 mm × 40 mm balloon and the valve delivery system (counted in and out)
- **Teaching point:** Transcatheter valve SOP: the heart team decides first; where rapid pacing is planned, a test confirms capture before the valve is deployed; valve function, paravalvular leak, coronaries and conduction are assessed straight after deployment; limb perfusion is checked after access closure.
- **Colleagues correct:** No need to test rapid pacing before deploying the valve.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `bolus-induction` Induce with a usual full dose given as a quick bolus — [Interpretation] Severe aortic stenosis, an ejection fraction of 15.8 % and shock already on vasopressors: the vasodilation and myocardial depression of an induction bolus drop coronary perfusion pressure and can stop the heart. Titrate small doses slowly, keep the vasopressors running, and induce only when the whole team is ready. [Report] The authors expected a risk of cardiac arrest, and the hospital could neither prime bypass nor offer ECMO.
- `fluid-load` Run in a large fluid load to raise the pressure — [Interpretation] Crackles in both lungs, orthopnoea, an ejection fraction of 15.8 % and an LV of 62 mm: a large fluid load worsens pulmonary oedema and hypoxia, and what corrects the low pressure is relieving the valve obstruction; operate soon, on vasopressor support. [Report] No fluid volume is given, only a continuous vasopressor infusion.

## Decisions and their keys

- **`diagnosis`** — What is the main cause of his shock? **Key:** Severe aortic stenosis causing cardiogenic shock
- **`plan`** — He is worsening despite vasopressors. What should be done about the valve? **Key:** Emergency TAVR here, with expert guidance
- **`risk`** — For this emergency TAVR, what most needs its own plan beforehand? **Key:** Induction may arrest him; no ECMO
- **`proceed`** — The 24 mm balloon showed no clear waist, but there was no contrast regurgitation and the coronaries filled normally. Next? **Key:** Implant the planned TAV 30 valve
- **`postop`** — What are the post-procedure priorities? (Select all that apply) **Key:** Wean vasoactive drugs as pressure allows / Monitor for heart block; check the groin and leg / Continue heart failure care; repeat echo and NT-proBNP
- **`evidence`** — What does this one case show? **Key:** One case: urgent TAVR rescued him from shock

## The reported course (opened in the review phase)

- **Operation record (as reported).** In shock at 65/35 mmHg he was rushed to the cath lab and intubated under general anaesthesia. A pigtail catheter went up the femoral artery for a root angiogram, a femoral artery to LV rail was set up and the working projection chosen. A MicroPort 24 mm × 40 mm balloon over the super-stiff wire dilated the valve: no clear waist, but no contrast regurgitation and normal coronary filling (Figure 4A). One MicroPort TAV 30 valve (Shanghai MicroPort) was implanted in the standard position and sat well; the root angiogram showed it opening well with normal coronary filling (Figure 4B). One post-dilation with the 24 mm × 40 mm balloon: good position, very slight regurgitation, gradient 5 mmHg. Transthoracic echo: good valve motion, ejection fraction up to 43.2 % (Figure 5), small paravalvular leak. The pressure recovered at once and, with less vasoactive support, held at about 105/65 mmHg. No bypass or ECMO was available; Professor Dong Nianguo's team from Union Hospital guided the procedure.
- **Post-operative course and follow-up (as reported).** After the procedure he received anti-infective and heart-function treatment and was discharged well on day 12. At discharge NT-proBNP was 4467 pg/ml; the echo showed a normally functioning aortic bioprosthesis with no paravalvular leak, mild mitral and tricuspid regurgitation and an LV ejection fraction of 55 %. At telephone follow-up (timing not stated) he felt better, was reasonably active, and had no chest pain, palpitations or blood in the urine.

## What the report does not say

- Weight, height, temperature, respiratory rate, heart rate and oxygen saturation values are not recorded.
- Allergies, medications, surgical and social history and fasting time are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 055 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the transcatheter structural heart intervention module). Antibiotic prophylaxis, anaesthetic details, position and VTE prophylaxis are teaching design based on the guidance; access, balloon, valve size and assessment are as reported. The module's generic checklist mentions bypass/ECMO standby, which this hospital did not have; the case's own checklist additions say so. The procedure was done in a cath lab (not a hybrid theatre), and the imaging is given as step text (the theatre has no C-arm). The 65/35 mmHg on arrival and the roughly 105/65 mmHg afterwards are reported values. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The valve is printed as 'MicroPort TAV 30 transcatheter valve stent (Shanghai MicroPort)' with no brand name; reference 5 concerns VitaFlow, but the report does not say it is the same device.
- To verify: The heart rates of 104 and 68/min, cardiac output and cardiac index come from the labels on Figures 2 and 5, not the text.
- To verify: The English affiliation gives Lincang People's Hospital's 'Department of Cardiology'; the Chinese gives cardiac surgery.
- Source inconsistency: The admission diagnosis gives NYHA class III, while he had orthopnoea, had to sit up and was in shock on vasopressors — class IV features.
- Source inconsistency: The text gives an LV end-diastolic diameter of 62 mm; Figure 2 labels LVIDd as 5.86 cm.
- Source inconsistency: The abstract says the pressure rose to 105/65 mmHg straight after valve dilation; the text says it held about there once vasoactive drugs were reduced. The discussion attributes a pressure of 75/55 mmHg to the echo, and says the pulmonary hypertension fell to mild, which the results do not record.
- Source inconsistency: The discussion places the procedure 'under general anaesthesia in cardiac surgery', while the text says the cath lab, not a hybrid theatre; the keywords list PCI, but none is recorded.
- DOI: `10.3969/j.issn.1004-8812.2024.05.011` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 郭寰, 李育东, 董念国, 尚小珂, 钟禹成, 张长东, 等. 基层医院急诊经导管主动脉瓣置换术治疗主动脉瓣狭窄合并急性心力衰竭休克患者1例. 中国介入心脏病学杂志. 2024;32(5):291-294. doi:10.3969/j.issn.1004-8812.2024.05.011
2. 中国医师协会心血管内科医师分会结构性心脏病专业委员会. 中国经导管主动脉瓣置换术临床路径专家共识（2021版）. 中国介入心脏病学杂志. 2022;30(1):7-16.
3. Praz F, Borger MA, Lanz J, Marin-Cuartas M, Abreu A, Adamo M, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J. 2025;46(44):4635-4736.
4. Ten Berg J, Sibbing D, Rocca B, Van Belle E, Chevalier B, Collet JP, et al. Management of antithrombotic therapy in patients undergoing transcatheter aortic valve implantation: a consensus document of the ESC Working Group on Thrombosis and the European Association of Percutaneous Cardiovascular Interventions (EAPCI), in collaboration with the ESC Council on Valvular Heart Disease. Eur Heart J. 2021;42(23):2265-2269.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
11. Otto CM, Nishimura RA, Bonow RO, Carabello BA, Erwin JP 3rd, Gentile F, et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation. 2021;143(5):e72-e227.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2025 ESC/EACTS Guidelines for the management of valvular heart disease; 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease; 2025 ESC/EACTS Guidelines for the management of valvular heart disease (the tables of new and revised recommendations were read, not the whole document); ESC Working Group on Thrombosis and EAPCI consensus document: Management of antithrombotic therapy in patients undergoing transcatheter aortic valve implantation (2021; the abstract and the American College of Cardiology's published summary were read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657503/case.json --strict
npm run cc -- cases verify cmcr-1657503
npm run cc -- exec --case cmcr-1657503 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/055.json`; edit the brief, not this file.
