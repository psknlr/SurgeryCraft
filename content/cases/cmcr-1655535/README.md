# cmcr-1655535: Breathlessness for over two months, worse for a day · 71-year-old woman (SOP case, dataset item 093)

喘气2个多月，加重1天

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm, bypass on standby); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 55 minutes |
| Specialty / languages | cardiology / zh-CN + en |
| SOP module | `structural-heart` — Transcatheter structural heart intervention (经导管结构性心脏病介入); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 093 (`dataset/093_1655535_一站式经导管主动脉瓣置换术联合经皮冠状动脉介入术治疗主动脉瓣反流一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise heart failure from severe aortic regurgitation on the signs, echo and natriuretic peptide, and tell it from stenosis, a COPD exacerbation and infarction
2. Judge the anchoring risk and access of TAVR for pure regurgitation from the CT, and understand it as a heart-team decision beyond the guideline indications
3. Take a one-stop PCI and TAVR through the WHO checklist and the structural heart SOP — coronaries under local first, then general anaesthesia and release under rapid pacing
4. Decide which coronary lesions need treating, and set the post-operative priorities: conduction, antiplatelets and access
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 71-year-old woman admitted on 21 March 2021. Over two months of breathlessness, worse on exertion and much worse since yesterday; restless, heart rate 121/min. Chief complaint: Breathlessness for over two months, worse for a day.

**History (as the patient gives it).**
- `hpi` — Over two months ago it just started, for no reason — worse whenever I move. Sometimes I cough and bring up phlegm, and I feel light-headed.
- `acute` — Since yesterday the breathing has been much worse than before, so I came to your hospital.
- `negatives` — My chest isn't really tight, and it doesn't hurt. No sickness, no vomiting, no blood when I cough, no sweats at night.
- `treatment` — Two weeks ago I went to another hospital. They treated an infection, gave me things for the cough and the phlegm and something for the circulation — it didn't help much.
- `pmh` — The other hospital did a CT of my heart arteries and said I have coronary heart disease. I also have COPD, a cancer in the lung, shrinking of the brain, a stroke, and high cholesterol. No high blood pressure, no diabetes.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General appearance and mental state: Restless and agitated.
- `neck-veins` Look at the neck veins: The neck veins are not distended.
- `lungs` Auscultate both lungs: Coarse breath sounds with crackles throughout both lungs.
- `heart` Inspect the precordium, percuss the heart border and auscultate the heart: No precordial bulge; the heart border is enlarged to the left; heart rate 121/min, irregular; a grade 4/6 diastolic murmur in the first and second aortic areas.
- `abdomen` Examine the abdomen: Soft flat abdomen, no tenderness or rebound; liver and spleen not palpable.
- `legs` Check the legs for oedema: No oedema of the legs.

**Records (available from the start).**
- `labs` Cardiac markers and natriuretic peptide (on admission) (essential): High-sensitivity troponin I 2.243 ng/mL, NT-proBNP 14,372.00 pg/mL (the report gives no reference ranges; renal function and other tests are not recorded).
- `ecg` ECG (on admission) (useful): Sinus rhythm; left ventricular high voltage with ST-T changes.
- `echo` Transthoracic echocardiogram (pre-operative) (essential): Aortic valve incompetence with severe regurgitation, regurgitant volume 74 mL; ascending aorta 33 mm; mean pulmonary artery pressure 20 mmHg; left atrium 38 mm, left ventricular end-diastolic diameter 56 mm, right atrium 31 mm, right ventricle 21 mm; LVEF 45 %.
- `ct` Multislice CT angiogram of the aorta (TAVR assessment) (essential): Tricuspid aortic valve; annulus mean diameter 24.9 mm, perimeter 78.7 mm; no valve calcification; left ventricular outflow tract (4 mm below the valve) mean 26.0 mm, perimeter 84.1 mm; ascending aorta mean 35.9 mm, perimeter 112.7 mm; sinuses of Valsalva 32.6 × 33.6 × 35.1 mm; sinotubular junction mean 31.3 mm, perimeter 98.4 mm; left coronary ostium 12.2 mm and right 16.7 mm above the annulus; no significant tortuosity or calcification of the thoracoabdominal aorta or femoral arteries; narrowest left femoral artery 7.8 mm, right 8.0 mm.
- `ccta` Coronary CT angiogram (another hospital) (useful): Suggests coronary heart disease (the sites and degree of stenosis are not recorded).
- `sts` Surgical risk (STS score) and heart team assessment (essential): STS score 8.48 % — high surgical risk; after careful assessment a one-stop TAVR with PCI was planned. Clinical diagnosis: valvular heart disease with severe aortic regurgitation, NYHA class IV; coronary heart disease; hyperlipidaemia.

**Diagnosis.** Valvular heart disease: severe aortic regurgitation (pure, non-calcified), NYHA class IV; coronary heart disease; hyperlipidaemia.

**Operation.** One-stop procedure: coronary angiography and LAD stenting (PCI) via the right radial artery under local anaesthesia, then transfemoral aortic valve replacement under general anaesthesia (TAVR, 29 mm Venus-A) — the LAD and the aortic valve (right radial, both femoral arteries, left subclavian vein).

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
| 8 | Theatre: checks and anaesthesia | Supine, right arm out on a radial board, both groins exposed | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, right arm out on a radial board, both groins exposed (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Local infiltration at the right wrist, right radial artery access and heparin | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Multi-view coronary angiography | WHO Time Out before incision (valid) and Local infiltration at the right wrist, right radial artery access and heparin (valid) | checklist procedure |
| 14 | The operation | Place two stents in the LAD lesions | WHO Time Out before incision (valid) and Multi-view coronary angiography (valid) and decision `pci-scope` answered | checklist procedure |
| 15 | The operation | Into the TAVR phase: induce general anaesthesia and secure the airway | WHO Time Out before incision (valid) and Place two stents in the LAD lesions (valid) | checklist procedure |
| 16 | The operation | Temporary pacing lead via the left subclavian vein, rapid pacing tested | WHO Time Out before incision (valid) and Into the TAVR phase: induce general anaesthesia and secure the airway (valid) | checklist procedure |
| 17 | The operation | Femoral access: right for the delivery system, left auxiliary | WHO Time Out before incision (valid) and Temporary pacing lead via the left subclavian vein, rapid pacing tested (valid) | checklist procedure |
| 18 | The operation | Aortic root angiogram with a pigtail in the non-coronary sinus | WHO Time Out before incision (valid) and Femoral access: right for the delivery system, left auxiliary (valid) | checklist procedure |
| 19 | The operation | Cross with the 29 mm Venus-A delivery system to annulus level and position by angiography | WHO Time Out before incision (valid) and Aortic root angiogram with a pigtail in the non-coronary sinus (valid) | checklist procedure |
| 20 | The operation | Adjust the position and release the valve under rapid pacing at 180/min | WHO Time Out before incision (valid) and Cross with the 29 mm Venus-A delivery system to annulus level and position by angiography (valid) | checklist procedure |
| 21 | The operation | Check angiogram: valve position, regurgitation and paravalvular leak | WHO Time Out before incision (valid) and Adjust the position and release the valve under rapid pacing at 180/min (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Check angiogram: valve position, regurgitation and paravalvular leak (valid) | checklist other |
| 23 | The operation | Withdraw the devices, close the femoral arteries, compress the radial site, check the distal circulation | WHO Time Out before incision (valid) and Check angiogram: valve position, regurgitation and paravalvular leak (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the devices, close the femoral arteries, compress the radial site, check the distal circulation (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `radial-access`, `coronary-angio`, `lad-stent`, `induction`, `temp-pacer`, `femoral-access`, `root-angiogram`, `valve-position`, `deploy`, `assessment`, `closure`; the closing count comes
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

- `release-unpaced` Release the valve on the beating heart without rapid pacing — [Interpretation] Pure regurgitation, no leaflet calcium and an outflow tract (26.0 mm) wider than the annulus (24.9 mm): the valve anchors almost by radial force alone; without rapid pacing a vigorous beat and the regurgitant jet can push the half-released valve out of place, even embolising it into the aorta or ventricle. Test capture and the fall in pressure first, then release. [Report] Here the valve was released with pacing at 180/min.
- `release-unchecked` Release the valve at an estimated depth without checking its position on angiography — [Interpretation] Without calcium the annulus is nearly invisible on fluoroscopy; released without an angiographic check, a valve too high may migrate or leak around its edge, and one too low compresses the conduction system and the anterior mitral leaflet. [Report] Here the position was set on angiography before the release.

## Decisions and their keys

- **`diagnosis`** — What is the main cause of her breathlessness? **Key:** Severe aortic regurgitation in heart failure (NYHA IV), with coronary disease
- **`plan`** — After the heart team discussion, which treatment does she have? **Key:** One-stop transfemoral TAVR with angiography and PCI as needed
- **`risk`** — Beyond the routine, which technical risk of this TAVR most needs its own plan? **Key:** Poor anchoring: no leaflet calcium, an outflow tract wider than the annulus
- **`pci-scope`** — The angiogram is in. What do you do about the coronary lesions? **Key:** Treat the LAD now; leave the 30 % lesions
- **`postop`** — In the first days after the procedure, what are the priorities? (Select all that apply) **Key:** Continuous ECG, watching for conduction block / Antiplatelet therapy for the new stents as the team prescribes, weighed against bleeding risk / Check the access sites and limb pulses, and repeat the echo for the valve and any leak
- **`evidence`** — What does this one case show? **Key:** One-stop transfemoral TAVR with PCI worked in one high-risk patient, good at six months

## The reported course (opened in the review phase)

- **Operation record (as reported).** Under local anaesthesia via the right radial artery, multi-view angiography: no significant left main stenosis; LAD 80 % proximal and 50 % proximal-mid; circumflex 30 % mid; right coronary 30 % proximal-mid. Two stents were placed in the LAD (2.75 × 24.00 mm and 3.00 × 19.00 mm); the check angiogram showed good placement, no residual stenosis and TIMI 3 flow. TAVR then followed under general anaesthesia: a temporary pacemaker via the left subclavian vein, the right femoral artery for the delivery system and the left femoral artery as the auxiliary route. A curved pigtail via the left femoral artery to the base of the non-coronary sinus showed severe aortic regurgitation. A 29 mm Venus-A valve was chosen from the CT; the delivery system crossed the valve to annulus level, the position was set on angiography and, paced at 180/min, the valve was adjusted and released accurately; the check angiogram showed it well fixed with no regurgitation or paravalvular leak.
- **Pathology report (as reported).** No pathology specimen (transcatheter procedure).
- **Post-operative course and follow-up (as reported).** Stable vital signs after the procedure. ECG at 2 hours: sinus rhythm with complete left bundle branch block. Echo on day 2: no regurgitation, no significant paravalvular leak or high-velocity forward jet; ascending aorta 33 mm, mean pulmonary artery pressure 18 mmHg, left atrium 32 mm, left ventricular end-diastolic diameter 46 mm, right atrium 32 mm, right ventricle 22 mm, LVEF 52 %. Holter on day 8: the complete left bundle branch block had gone, with no high-grade AV block or pauses. She recovered well, went home and was seen regularly in clinic without complaints. Echo in September 2021: no regurgitation, no significant leak or high-velocity jet; ascending aorta 30 mm, mean pulmonary artery pressure 18 mmHg, left atrium 35 mm, left ventricle 44 mm, right atrium 32 mm, right ventricle 18 mm, LVEF 56 %.

## What the report does not say

- Previous operations, medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- Renal function, the type and treatment of the lung cancer, anticoagulation and ACT, access closure and the antiplatelet regimen are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 093 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the transcatheter structural heart intervention module). The coronary part was done under local and the TAVR under general anaesthesia; the SOP frame has one anaesthetic step, so local is the mode and the induction of general anaesthesia is a step of the procedure (step 4). The rapid-pacing test, femoral puncture and closure, heparin and ACT, the temporary pacing lead, the position and the prophylaxis are teaching design based on the guidance. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The scanned numbers (troponin 2.243 ng/mL, NT-proBNP 14,372.00 pg/mL, each echo and CT measurement, the stent sizes, pacing at 180/min, the follow-up echoes) were checked against the page images; OCR misreadings of 瓣, 狭窄 and 窦 were corrected from the images.
- Source inconsistency: The admission examination records a heart rate of 121 and an 'irregular rhythm', while the admission ECG reads sinus rhythm; the simulation quotes each as recorded.
- DOI: `10.3969/j.issn.1001-9057.2024.02.014` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 陈祥洲, 胡正, 陈静. 一站式经导管主动脉瓣置换术联合经皮冠状动脉介入术治疗主动脉瓣反流一例. 临床内科杂志. 2024;41(2):119-120. doi:10.3969/j.issn.1001-9057.2024.02.014
2. Praz F, Borger MA, Lanz J, Marin-Cuartas M, Abreu A, Adamo M, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J. 2025;46(44):4635-4736.
3. Ten Berg J, Sibbing D, Rocca B, Van Belle E, Chevalier B, Collet JP, et al. Management of antithrombotic therapy in patients undergoing transcatheter aortic valve implantation: a consensus document of the ESC Working Group on Thrombosis and the European Association of Percutaneous Cardiovascular Interventions (EAPCI), in collaboration with the ESC Council on Valvular Heart Disease. Eur Heart J. 2021;42(23):2265-2269.
4. Lawton JS, Tamis-Holland JE, Bangalore S, Bates ER, Beckie TM, Bischoff JM, et al. 2021 ACC/AHA/SCAI Guideline for Coronary Artery Revascularization. Circulation. 2022;145(3):e18-e114.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
11. Otto CM, Nishimura RA, Bonow RO, Carabello BA, Erwin JP 3rd, Gentile F, et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation. 2021;143(5):e72-e227.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2025 ESC/EACTS Guidelines for the management of valvular heart disease; 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease; 2025 ESC/EACTS Guidelines for the management of valvular heart disease (the tables of new and revised recommendations were read, not the whole document); ESC Working Group on Thrombosis and EAPCI consensus document: Management of antithrombotic therapy in patients undergoing transcatheter aortic valve implantation (2021; the abstract and the American College of Cardiology's published summary were read); 2021 ACC/AHA/SCAI Guideline for Coronary Artery Revascularization (citation confirmed; the recommendations used here were read in the guideline's slide set).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655535/case.json --strict
npm run cc -- cases verify cmcr-1655535
npm run cc -- exec --case cmcr-1655535 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/093.json`; edit the brief, not this file.
