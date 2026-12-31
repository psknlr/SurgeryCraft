# cmcr-1655009: Recurrent chest tightness and breathlessness for six months, worse for a month · 73-year-old man (SOP case, dataset item 104)

反复胸闷气喘半年，加重1个月

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm, bypass on standby); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 55 minutes |
| Specialty / languages | cardiology / zh-CN + en |
| SOP module | `structural-heart` — Transcatheter structural heart intervention (经导管结构性心脏病介入); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 104 (`dataset/104_1655009_经导管主动脉瓣置换术治疗低心排低跨瓣压差重度主动脉瓣狭窄1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise low-flow, low-gradient aortic stenosis and use dobutamine stress echo to tell true from pseudo-severe stenosis
2. Choose an alternative route (transcarotid) from the CT, and plan prophylactic ECMO for a very low ejection fraction
3. Take the operation through the WHO checklist and the structural heart SOP — ECMO first, then pacing, ballooning and release, with regurgitation assessed and treated after release
4. Set the post-operative priorities: ECMO weaning, limb perfusion, neurology and conduction
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 73-year-old man admitted as an emergency on 23 July 2023 with sudden breathlessness. Six months of chest tightness and breathlessness on exertion, and for a month breathlessness at night and swollen legs; a coronary stent elsewhere in June. BP 109/55 mmHg, heart rate 106/min. Chief complaint: Recurrent chest tightness and breathlessness for six months, worse for a month.

**History (as the patient gives it).**
- `hpi` — Six months ago — any effort and my chest went tight and I got breathless, sometimes with chest pain, and I could walk less and less.
- `orthopnoea` — This last month I wake up at night fighting for breath and have to sit up; both legs have swollen too, and it keeps getting worse.
- `acute` — On 23 July I suddenly couldn't breathe, so I came in through the emergency department.
- `pmh` — High blood pressure for more than ten years, diabetes for nine, and a stroke seven years ago that left nothing behind.
- `psh` — In June another hospital did an angiogram of my heart and put in a stent; they tried to open another artery that was blocked, but couldn't.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General state: consciousness and breathing: Alert, breathless.
- `jvp` Look at the neck veins: Distended neck veins.
- `heart` Auscultate the heart: Heart rate 106/min, regular; a grade 3/6 systolic murmur in the aortic area.
- `lungs` Auscultate both lungs: Crackles in both lungs.
- `legs` Check the legs for oedema: Moderate oedema of both legs.

**Records (available from the start).**
- `echo` Transthoracic echocardiogram (on admission) (essential): Enlarged left heart; moderate aortic stenosis with mild regurgitation; mild mitral regurgitation; reduced left ventricular function — ejection fraction 21.64 %, peak aortic velocity 2.72 m/s, mean gradient 30 mmHg.
- `dse` Dobutamine stress echocardiogram (essential): Done once symptoms had settled: at dobutamine 20 μg/kg/min, aortic velocity 3.82 m/s, gradient 58 mmHg, planimetered valve area 0.35 cm² — severe aortic stenosis.
- `labs` Admission blood tests (essential): High-sensitivity troponin I 0.04 ng/L (unit as printed), NT-proBNP 9,124.9 pg/mL, haemoglobin 126 g/L, creatinine 89.1 μmol/L.
- `ecg` ECG (useful): Sinus rhythm, left ventricular high voltage, ST-T abnormalities.
- `chest-ct` Chest CT (useful): Bilateral pleural effusions with compressive atelectasis of the right lung.
- `outside-records` Outside records (June 2023): echo and coronary angiogram (useful): Echo: moderate aortic stenosis with mild regurgitation, reduced left ventricular function. Coronary angiogram: left dominant, no left main stenosis, distal LAD 99 %, circumflex clear, proximal right coronary totally occluded with collaterals from the LAD (Rentrop grade II). One stent in the distal LAD; the right coronary occlusion could not be opened. Still breathless on standard medical therapy afterwards (the drugs are not recorded).
- `ward-course` Ward treatment record (essential): Treated with diuretics, recombinant human BNP and levosimendan, and a right chest drain that removed about 1,500 mL of pale yellow fluid; still repeatedly breathless and sleeping propped up, with NT-proBNP peaking at 28,500 pg/mL. Clinical diagnosis: severe aortic stenosis, NYHA class IV; coronary heart disease after stenting; grade 3 hypertension (very high risk); type 2 diabetes. TAVR planned after consulting the family.
- `cta` Pre-procedure CT angiogram (TAVR assessment) (essential): Bicuspid aortic valve, heavily calcified; annular perimeter 84.6 mm, virtual annulus mean diameter 26.3 mm; LVOT perimeter 98.1 mm; sinotubular junction mean 30.9 mm; left coronary height 14.2 mm, right 19.6 mm; aortic angle about 52°. Multiple ulcerated plaques in the thoracic and abdominal aorta; tortuous iliofemoral arteries on both sides with multiple ulcerated plaques and focal narrowing of both iliac arteries; no significant carotid stenosis.

**Diagnosis.** Low-flow, low-gradient severe aortic stenosis (bicuspid, heavily calcified; ejection fraction 21.64 %; true severe stenosis on dobutamine stress, valve area 0.35 cm²), NYHA class IV; coronary heart disease after stenting; grade 3 hypertension (very high risk); type 2 diabetes.

**Operation.** Transcarotid transcatheter aortic valve replacement via the left common carotid artery with prophylactic VA-ECMO support (26 mm Venus-A Pro) — the aortic valve (left common carotid cutdown; femoral vessels on both sides).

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
| 9 | Theatre: checks and anaesthesia | Supine with a shoulder roll, head turned slightly right, both groins exposed | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with a shoulder roll, head turned slightly right, both groins exposed (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Cannulate the right femoral artery and vein for VA-ECMO at 2.0 L/min | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Temporary pacing via the left femoral vein; pigtail via the left femoral artery to the aortic root | WHO Time Out before incision (valid) and Cannulate the right femoral artery and vein for VA-ECMO at 2.0 L/min (valid) | checklist procedure |
| 15 | The operation | Surgical cutdown on the left common carotid artery for the main access | WHO Time Out before incision (valid) and Temporary pacing via the left femoral vein; pigtail via the left femoral artery to the aortic root (valid) | checklist procedure |
| 16 | The operation | Cross the valve with an AL1.0 catheter and straight wire, then exchange for a Lunderquist extra-stiff wire | WHO Time Out before incision (valid) and Surgical cutdown on the left common carotid artery for the main access (valid) | checklist procedure |
| 17 | The operation | Aortic root angiogram through the pigtail | WHO Time Out before incision (valid) and Cross the valve with an AL1.0 catheter and straight wire, then exchange for a Lunderquist extra-stiff wire (valid) | checklist procedure |
| 18 | The operation | Pre-dilate with a 23 mm Numed non-compliant balloon | WHO Time Out before incision (valid) and Aortic root angiogram through the pigtail (valid) | checklist procedure |
| 19 | The operation | Release the 26 mm Venus-A Pro valve slowly under right ventricular pacing at 180/min | WHO Time Out before incision (valid) and Pre-dilate with a 23 mm Numed non-compliant balloon (valid) | checklist procedure |
| 20 | The operation | Post-dilate with the 23 mm Numed non-compliant balloon and re-check | WHO Time Out before incision (valid) and Release the 26 mm Venus-A Pro valve slowly under right ventricular pacing at 180/min (valid) and decision `regurgitation-plan` answered | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Post-dilate with the 23 mm Numed non-compliant balloon and re-check (valid) | checklist other |
| 22 | The operation | Withdraw the delivery system, repair the left common carotid, close the neck and remove the pigtail | WHO Time Out before incision (valid) and Post-dilate with the 23 mm Numed non-compliant balloon and re-check (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the delivery system, repair the left common carotid, close the neck and remove the pigtail (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `ecmo`, `pacing-pigtail`, `carotid-cutdown`, `cross`, `root-angiogram`, `predilation`, `deploy`, `post-dilation`, `closure`; the closing count comes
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

- `pace-before-ecmo` Start rapid pacing or ballooning before ECMO flow is established — [Interpretation] A heart with an ejection fraction of 21.64 % has almost no reserve: rapid pacing and a balloon occluding the valve drop the output abruptly, and it may not recover. Confirm the ECMO flow and a steady mean pressure before pacing. [Report] The authors used ECMO prophylactically, at 2.0 L/min, to prevent collapse during the procedure.
- `femoral-delivery` Switch to the femoral route and force the large delivery system through the tortuous, ulcerated iliofemoral arteries — [Report] The CT shows tortuous iliofemoral arteries with ulcerated plaques and focal narrowing on both sides, which is why the team went through the carotid; even so a right external iliac thrombosis was found afterwards, which the authors put down to the narrowing and the plaques. [Interpretation] Forcing a large sheath through risks dissection, rupture or embolised plaque; stop at any resistance.

## Decisions and their keys

- **`diagnosis`** — How severe is his aortic stenosis really? **Key:** True severe stenosis with low flow and low gradient
- **`plan`** — Which treatment and access does the heart team choose? **Key:** TAVR through the left common carotid
- **`risk`** — Beyond the routine, which risk of this TAVR most needs its own plan? **Key:** Collapse during pacing and ballooning: prophylactic ECMO
- **`regurgitation-plan`** — After release the angiogram shows an implant depth of 1 mm, a normal left coronary, but moderate regurgitation. What now? **Key:** Post-dilate with the balloon, then re-check
- **`postop`** — In the first days after the procedure, what are the priorities? (Select all that apply) **Key:** Wean ECMO as soon as the circulation is stable / Check the circulation of both legs, with duplex if in doubt / Watch the neurology and the neck wound, with continuous ECG
- **`evidence`** — What does this one case show? **Key:** Short-term benefit in one high-risk patient; the long term is unknown

## The reported course (opened in the review phase)

- **Operation record (as reported).** Transcarotid TAVR with ECMO support. (1) ECMO: MAQUET cannulae via punctures of the right femoral artery and vein, flow 2.0 L/min. (2) Access: a temporary pacemaker via the left femoral vein, a pigtail via the left femoral artery to the aortic root, and surgical exposure of the left common carotid artery. (3) Crossing: an AL1.0 catheter took a straight wire through the stenotic valve into the left ventricle and was exchanged for a Lunderquist extra-stiff wire. (4) Root angiogram: a calcified, poorly mobile valve, its orifice and the coronaries. (5) Pre-dilatation with a 23 mm Numed non-compliant balloon: no obvious waist, normal left coronary filling. (6) Release and post-dilatation: a 26 mm Venus-A Pro valve chosen from the CT, the delivery system placed quickly and the valve released slowly under right ventricular pacing at 180/min; the angiogram showed an implant depth of 1 mm, normal left coronary filling but moderate regurgitation; post-dilatation with the 23 mm Numed balloon left mild regurgitation, with a peak TOE gradient of 10 mmHg. The discussion adds that the post-procedure carotid angiogram showed no bleeding or dissection.
- **Pathology report (as reported).** No pathology specimen (transcatheter procedure).
- **Post-operative course and follow-up (as reported).** No arrhythmia, infarction or stroke; the ECMO cannulae came out on day 3. After weaning the blood gas, red cells, platelets and renal function were normal, but a leg duplex showed a right external iliac artery thrombosis, put down to the iliac stenosis and ulcerated plaques (from the discussion). He recovered well with much better symptoms. Echo on day 10: trivial paravalvular regurgitation, aortic velocity 1.67 m/s, ejection fraction 38 %. NT-proBNP 4,831.6 pg/mL on day 14. Home on day 20.

## What the report does not say

- Medicines (including antiplatelets after the June stent), allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- The anaesthetic, heparin and ACT, ECMO cannula details and the carotid clamping and repair are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 104 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the transcatheter structural heart intervention module). The report does not record the anaesthetic; because it records a carotid cutdown and intra-operative TOE, the simulation uses general anaesthesia (teaching design). The position, prophylaxis, the rapid-pacing test, rapid pacing for the pre-dilatation, heparin and the ACT target, the ECMO cannulation plan (wire checks and leg perfusion), leaving the heparin unreversed while ECMO runs, and the carotid repair and closure are teaching design based on the guidance; the carotid angiogram and the right external iliac thrombosis come from the discussion. Site marking applies to the left neck incision. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The scanned numbers (EF 21.64 %, 2.72 m/s and 30 mmHg, 3.82 m/s, 58 mmHg and 0.35 cm² on stress, NT-proBNP 9,124.9 and 28,500 pg/mL, each CT measurement, ECMO 2.0 L/min, the 23 × 40 mm balloon, the 26 mm valve, pacing at 180/min, the 1 mm depth, the 10 mmHg peak gradient, 1.67 m/s and EF 38 % afterwards, NT-proBNP 4,831.6 pg/mL) were checked against the page images. The troponin unit 'ng/L' for 0.04 is quoted as printed and may be a typesetting error.
- Source inconsistency: The stress 'gradient of 58 mmHg' is not labelled peak or mean (it matches the peak gradient implied by 3.82 m/s); the simulation quotes it as printed.
- Source inconsistency: The resting echo gives 'peak velocity 2.72 m/s, mean gradient 30 mmHg': worked out from the velocity, the peak gradient is itself about 30 mmHg, so the 'mean' in the figure legend is probably a peak; the simulation quotes it and says so in the diagnosis feedback.
- DOI: `10.3969/j.issn.1008-794X.2024.12.021` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 任萍安, 贺艳红, 陈静静, 周召锋, 戴真煜, 董志峰. 经导管主动脉瓣置换术治疗低心排低跨瓣压差重度主动脉瓣狭窄1例. 介入放射学杂志. 2024;33(12):1377-1379. doi:10.3969/j.issn.1008-794X.2024.12.021
2. Praz F, Borger MA, Lanz J, Marin-Cuartas M, Abreu A, Adamo M, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J. 2025;46(44):4635-4736.
3. Ten Berg J, Sibbing D, Rocca B, Van Belle E, Chevalier B, Collet JP, et al. Management of antithrombotic therapy in patients undergoing transcatheter aortic valve implantation: a consensus document of the ESC Working Group on Thrombosis and the European Association of Percutaneous Cardiovascular Interventions (EAPCI), in collaboration with the ESC Council on Valvular Heart Disease. Eur Heart J. 2021;42(23):2265-2269.
4. Lorusso R, Shekar K, MacLaren G, Schmidt M, Pellegrino V, Meyns B, et al. ELSO Interim Guidelines for Venoarterial Extracorporeal Membrane Oxygenation in Adult Cardiac Patients. ASAIO J. 2021;67(8):827-844.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
11. Otto CM, Nishimura RA, Bonow RO, Carabello BA, Erwin JP 3rd, Gentile F, et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation. 2021;143(5):e72-e227.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2025 ESC/EACTS Guidelines for the management of valvular heart disease; 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease; 2025 ESC/EACTS Guidelines for the management of valvular heart disease (the tables of new and revised recommendations were read, not the whole document); ESC Working Group on Thrombosis and EAPCI consensus document: Management of antithrombotic therapy in patients undergoing transcatheter aortic valve implantation (2021; the abstract and the American College of Cardiology's published summary were read); ELSO Interim Guidelines for Venoarterial Extracorporeal Membrane Oxygenation in Adult Cardiac Patients (2021; the passages on limb perfusion, anticoagulation and unloading the ventricle were read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655009/case.json --strict
npm run cc -- cases verify cmcr-1655009
npm run cc -- exec --case cmcr-1655009 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/104.json`; edit the brief, not this file.
