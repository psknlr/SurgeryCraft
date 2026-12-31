# cmcr-1658421: Ten years of recurrent palpitations and breathlessness, worse for ten days · 82-year-old man (SOP case, dataset item 034)

反复心悸、气短10年，加重10余天

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm, bypass on standby); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | cardiology, cardiac-surgery / zh-CN + en |
| SOP module | `structural-heart` — Transcatheter structural heart intervention (经导管结构性心脏病介入); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 034 (`dataset/034_1658421_经腋动脉入路紧急体外膜肺氧合支持下经导管主动脉瓣置换术1例报道.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise low-flow, low-gradient severe aortic stenosis with reduced ejection fraction
2. Plan wet-primed ECMO and pre-placed sheaths for a TAVR at high risk of collapse
3. Manage a valve migrating during release: park it in the descending aorta and implant a second
4. Understand how a valve in the descending aorta defeats retrograde femoral ECMO, and choose the axillary route
5. Plan monitoring after TAVR for conduction, access sites, limbs and heart failure

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 82-year-old man admitted with ten years of recurrent palpitations and breathlessness, worse for over ten days; on arrival breathing fast and unable to lie flat, blood pressure 100/54 mmHg, heart rate 77/min. Chief complaint: Recurrent palpitations and breathlessness for ten years, worse for over ten days.

**History (as the patient gives it).**
- `hpi` — Palpitations and breathlessness, on and off for ten years. These last ten days it's got much worse — I'm so breathless I can't lie down, and at night I have to sit up.
- `ward-course` — They gave me water tablets and drugs to open the vessels, and it's a bit better — I can lie flat for a little while, but not for long.
- `pmh` — No high blood pressure, and no diabetes.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General appearance and breathing: Breathing fast and unable to lie flat.
- `lungs` Auscultation of the lungs: A few fine crackles at both lung bases.
- `heart` Auscultation of the heart: Regular rhythm; an ejection systolic murmur in the aortic area.

**Records (available from the start).**
- `echo` Transthoracic echocardiogram (essential): A tricuspid aortic valve with markedly thickened, calcified, restricted leaflets — severe stenosis with moderate regurgitation; peak gradient 57 mmHg, mean gradient 34 mmHg, peak velocity 3.8 m/s, aortic valve area about 0.54 mm² (unit as printed); left ventricular ejection fraction 25 %, LV end-diastolic diameter 72 mm.
- `labs` Blood chemistry (useful): Troponin I 0.906 ng/mL, creatinine 126 μmol/L, NT-proBNP 14 274 pg/mL; other chemistry unremarkable.
- `cta` Pre-procedure CT angiogram (TAVR planning) (essential): Annulus mean diameter 26.4 mm, perimeter 83.3 mm; sinus of Valsalva diameters 28.9, 34.4 and 32.4 mm; sinotubular junction mean 32.3 mm; LVOT mean 29.7 mm; left and right coronary ostial heights about 12.6 mm; calcium score 850, calcium volume 406.3 mm³; good peripheral access — iliofemoral arteries without notable tortuosity, calcification or dissection, all over 6 mm (Figure 1A–D).
- `mdt` Multidisciplinary team record (essential): After diuretics, vasodilators and heart failure treatment his symptoms eased slightly and he could lie flat briefly. MDT: severe aortic stenosis is confirmed and valve replacement indicated; the Society of Thoracic Surgeons (STS) score is 14, an extreme surgical risk, so TAVR is an absolute indication and the only treatment option.

**Diagnosis.** Severe aortic stenosis with moderate regurgitation (low-flow, low-gradient, with reduced ejection fraction — 25 %); heart failure, NYHA class IV.

**Operation.** Transfemoral transcatheter aortic valve replacement under general anaesthesia (Venus A 29 mm, ECMO wet-primed on standby) — the aortic valve (right femoral artery main access, right radial artery secondary, left femoral artery and vein for standby ECMO).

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
| 9 | Theatre: checks and anaesthesia | Supine with both groins, the right wrist and the right neck exposed | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with both groins, the right wrist and the right neck exposed (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Ultrasound-guided right femoral artery puncture for the main access, right radial artery for the secondary | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Place sheaths in the left femoral artery and vein, ready for ECMO | WHO Time Out before incision (valid) and Ultrasound-guided right femoral artery puncture for the main access, right radial artery for the secondary (valid) | checklist procedure |
| 15 | The operation | Temporary pacing wire via the right internal jugular vein to the right ventricular apex, and test it | WHO Time Out before incision (valid) and Place sheaths in the left femoral artery and vein, ready for ECMO (valid) | checklist procedure |
| 16 | The operation | Give heparin and confirm the ACT, then cross the valve with a straight wire on an AL1.0 catheter, measure the gradient and place a Lunderquist stiff wire | WHO Time Out before incision (valid) and Temporary pacing wire via the right internal jugular vein to the right ventricular apex, and test it (valid) | checklist procedure |
| 17 | The operation | Balloon the aortic valve with a 20 mm Z-MED II under rapid ventricular pacing at 180/min | WHO Time Out before incision (valid) and Give heparin and confirm the ACT, then cross the valve with a straight wire on an AL1.0 catheter, measure the gradient and place a Lunderquist stiff wire (valid) | checklist procedure |
| 18 | The operation | Advance the 29 mm Venus A valve and release it slowly in the aortic root | WHO Time Out before incision (valid) and Balloon the aortic valve with a 20 mm Z-MED II under rapid ventricular pacing at 180/min (valid) | checklist procedure |
| 19 | The operation | Draw the migrated valve up and release it fully in the thoracic aorta | WHO Time Out before incision (valid) and Advance the 29 mm Venus A valve and release it slowly in the aortic root (valid) and decision `migration` answered | checklist procedure |
| 20 | The operation | Release a second 29 mm Venus A valve | WHO Time Out before incision (valid) and Draw the migrated valve up and release it fully in the thoracic aorta (valid) | checklist procedure |
| 21 | The operation | Start chest compressions at once and give vasoactive drugs | WHO Time Out before incision (valid) and Release a second 29 mm Venus A valve (valid) | checklist procedure |
| 22 | The operation | Cardiac surgeons cut down on the axillary artery and start VA-ECMO | WHO Time Out before incision (valid) and Start chest compressions at once and give vasoactive drugs (valid) and decision `ecmo-route` answered | checklist procedure |
| 23 | The operation | Post-dilate with a 25 mm Z-MED II balloon and re-check by TOE and catheter gradient | WHO Time Out before incision (valid) and Cardiac surgeons cut down on the axillary artery and start VA-ECMO (valid) | checklist procedure |
| 24 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Post-dilate with a 25 mm Z-MED II balloon and re-check by TOE and catheter gradient (valid) | checklist other |
| 25 | The operation | Wean ECMO, remove the sheaths and catheters, repair the vessels and close | WHO Time Out before incision (valid) and Post-dilate with a 25 mm Z-MED II balloon and re-check by TOE and catheter gradient (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 26 | The operation | WHO Sign Out before the patient leaves theatre | Wean ECMO, remove the sheaths and catheters, repair the vessels and close (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 27 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 28 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `ecmo-sheaths`, `pacing`, `cross`, `bav`, `deploy`, `aortic-release`, `second-valve`, `resus`, `axillary-ecmo`, `post-dilation`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** heart team decision documented; defibrillation pads and temporary pacing ready; bypass or ECMO on standby as the heart team planned (or its absence stated); blood cross-matched; TOE if planned.
- **Time Out:** valve size against the CT measurements, access and alternative access, rapid-pacing test plan confirmed; the bail-out plan (open surgery or mechanical support, as the hospital can offer) agreed and staffed.
- **Sign Out:** valve position and function (gradient, paravalvular leak), access haemostasis and limb perfusion, conduction disturbance recorded; post-procedure monitoring planned.
- **Counted items:** guidewires, sheaths, balloon or stent delivery systems, sharps and swabs
- **Teaching point:** Transcatheter valve SOP: the heart team decides first; where rapid pacing is planned, a test confirms capture before the valve is deployed; valve function, paravalvular leak, coronaries and conduction are assessed straight after deployment; limb perfusion is checked after access closure.
- **Colleagues correct:** No need to test rapid pacing before deploying the valve.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `femoral-ecmo` Start ECMO through the left femoral arterial sheath, flowing retrograde — [Report] The authors reason that the first valve, now in the descending aorta, is a one-way valve that lets blood flow only downward: retrograde femoral ECMO flow cannot pass it to reach the coronaries, arch and brain. [Interpretation] With the ventricle barely ejecting, femoral ECMO would leave the heart and brain without blood; the arterial cannula has to go where flow is antegrade, such as the axillary artery.
- `push-back` Force the partly released, migrated valve back down into the annulus — [Report] A migrated valve left in the aortic root may obstruct flow and cover a coronary ostium. [Interpretation] The valve used here cannot be recaptured once partly released; forcing it can injure the aorta or annulus and leave it tilted in the root. Keep the wire in place, draw the valve clear of the root and release it in the descending aorta.

## Decisions and their keys

- **`diagnosis`** — What is the main cause of his heart failure? **Key:** Low-flow, low-gradient severe aortic stenosis
- **`plan`** — Now his heart failure has eased a little, how should his aortic valve be treated? **Key:** Transfemoral TAVR with ECMO on standby
- **`risk`** — For this TAVR, what most needs its own plan beforehand? **Key:** Collapse risk: ECMO primed, sheaths pre-placed
- **`migration`** — During release the valve has migrated above the native valve and cannot be recaptured. What now? **Key:** Park it in the thoracic aorta, then implant a second valve
- **`ecmo-route`** — The second valve is under-expanded and the circulation collapsed; compressions and drugs have bought a moment. Where should the ECMO arterial cannula go? **Key:** Axillary cutdown for antegrade flow
- **`postop`** — What are the post-procedure priorities? (Select all that apply) **Key:** Continuous ECG monitoring for heart block / Check every access site, arm perfusion and neurology / Repeat echo and CT, continue heart failure care
- **`evidence`** — What does this one case show? **Key:** One case: axillary cutdown works when femoral cannot

## The reported course (opened in the review phase)

- **Operation record (as reported).** Day 4 of admission, general anaesthesia, ECMO wet-primed. Ultrasound-guided right femoral main access, right radial secondary access, left femoral artery and vein sheaths for ECMO, and a pacing wire via the right internal jugular to the RV apex, tested well. A straight hydrophilic wire crossed the valve on an AL1.0 catheter; pigtail gradient 43 mmHg; Lunderquist wire in the LV; 20 mm Z-MED II valvuloplasty at 180/min pacing; a 29 mm Venus A released slowly in the root migrated above the valve and was released in the thoracic aorta. A second 29 mm Venus A sat well but under-expanded and the circulation collapsed; compressions and vasoactive drugs bought time while the cardiac surgeons cut down on the axillary artery and started ECMO in about 10 minutes. Once on ECMO the haemodynamics settled and a 25 mm Z-MED II post-dilation followed. TOE: peak 5.6 mmHg, mean about 2.4 mmHg; catheter gradient 3 mmHg; mild paravalvular leak. The ECMO cannulas came out, the femoral artery and vein were sutured, and he woke and returned to the ward.
- **Post-operative course and follow-up (as reported).** No stroke, coronary ischaemia or occlusion, or heart block, and no notable metabolic acidosis, wound infection or arm ischaemia. The CT angiogram showed the valve opening and closing well in a normal position. He went home well on day 5. At 3 months the echo showed an ejection fraction of 56 %, a much smaller left ventricle (end-diastolic diameter 54 mm), and his symptoms had resolved completely.

## What the report does not say

- Medicines, allergies, previous operations, smoking and drinking, family history and fasting time are not recorded.
- Weight, respiratory rate, oxygen saturation and the ECG are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 034 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the transcatheter structural heart intervention module). Antibiotic prophylaxis, anaesthetic details, position and prepared field, heparin and ACT, and VTE prophylaxis are teaching design based on the guidance; access, pacing, valve sizes, the handling of migration and collapse, axillary ECMO and post-dilation are as reported. Imaging is given as step text (the theatre has no C-arm). The vital signs at collapse and on ECMO are simulated. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The aortic valve area is printed as '0.54 mm²', presumably cm²; kept with the printed unit and a note.
- To verify: The side of the axillary artery is not recorded; the closing sentence says the femoral artery and vein were sutured, without describing repair of the axillary cutdown.
- To verify: The 'calcium score 850' carries no method and comes from a contrast CT angiogram; it is unclear whether it is an Agatston score or the density threshold used by the software.
- Source inconsistency: The case section gives STS 14 and an ejection fraction of 25 %; the discussion gives STS 15 and 28 %.
- Source inconsistency: The discussion blames the collapse partly on a relatively long pacing run after the second valve; the case section attributes it to under-expansion and does not mention pacing time.
- DOI: `10.12007/j.issn.0258-4646.2024.08.016` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 梁长彬, 李福杭, 高远, 张海山, 郭亮. 经腋动脉入路紧急体外膜肺氧合支持下经导管主动脉瓣置换术1例报道. 中国医科大学学报. 2024;53(8):763-765. doi:10.12007/j.issn.0258-4646.2024.08.016
2. Praz F, Borger MA, Lanz J, Marin-Cuartas M, Abreu A, Adamo M, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J. 2025;46(44):4635-4736.
3. Ten Berg J, Sibbing D, Rocca B, Van Belle E, Chevalier B, Collet JP, et al. Management of antithrombotic therapy in patients undergoing transcatheter aortic valve implantation: a consensus document of the ESC Working Group on Thrombosis and the European Association of Percutaneous Cardiovascular Interventions (EAPCI), in collaboration with the ESC Council on Valvular Heart Disease. Eur Heart J. 2021;42(23):2265-2269.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Otto CM, Nishimura RA, Bonow RO, Carabello BA, Erwin JP 3rd, Gentile F, et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation. 2021;143(5):e72-e227.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2025 ESC/EACTS Guidelines for the management of valvular heart disease; 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease; 2025 ESC/EACTS Guidelines for the management of valvular heart disease (the tables of new and revised recommendations were read, not the whole document); ESC Working Group on Thrombosis and EAPCI consensus document: Management of antithrombotic therapy in patients undergoing transcatheter aortic valve implantation (2021; the abstract and the American College of Cardiology's published summary were read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658421/case.json --strict
npm run cc -- cases verify cmcr-1658421
npm run cc -- exec --case cmcr-1658421 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/034.json`; edit the brief, not this file.
