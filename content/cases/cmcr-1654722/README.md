# cmcr-1654722: Palpitations and breathlessness on exertion for a month · 48-year-old man (SOP case, dataset item 112)

活动后心慌、气促一个月

| Case card | Value |
|---|---|
| Setting / facility | The ultra-clean cardiac theatre (cardiac and transplant); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | cardiac-surgery / zh-CN + en |
| SOP module | `cardiac-cpb` — Cardiac surgery on cardiopulmonary bypass (体外循环心脏手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 112 (`dataset/112_1654722_胸腔镜辅助下右前外侧小切口主动脉瓣置换术1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise symptomatic severe aortic regurgitation from the diastolic murmur, peripheral signs and echo and state the indication for surgery
2. Decide from the CT reconstruction and the selection criteria whether a patient suits a right anterolateral minithoracotomy AVR
3. Take the operation through the WHO checklist and the bypass SOP — cannulation after a target ACT, myocardial protection, de-airing before release with TOE, counts
4. Set the early priorities after cardiac surgery on bypass: bleeding and drains, rhythm and pacing, anticoagulation for the prosthesis
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 48-year-old man admitted on 7 November 2022. Palpitations and breathlessness on exertion for the past month. Chief complaint: Palpitations and breathlessness on exertion for one month.

**History (as the patient gives it).**
- `hpi` — It began about a month ago — whenever I work or walk a bit fast my heart races and I can't catch my breath.
- `function` — Sitting still I feel nothing; it's only when I do more that it comes on. I can't do as much as I used to.
- `pmh` — I have high blood pressure — the doctors said grade 2.
- `psh` — I've never had an operation on my chest.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `precordium` Percuss and auscultate the heart: borders, rate, rhythm, murmurs: Enlarged cardiac borders; heart rate 75/min, regular; a diastolic murmur at the left sternal edge, second intercostal space.
- `peripheral-signs` Look for peripheral signs of aortic regurgitation and feel the peripheral pulses: Peripheral signs of aortic regurgitation positive; no pulse deficit, no cord-like radial artery, no diminished arterial pulses, no pulsus paradoxus.

**Records (available from the start).**
- `echo` Pre-operative echocardiogram (report) (essential): Moderate aortic stenosis with severe aortic regurgitation; mild mitral regurgitation; left atrium 38 mm, left ventricle 73 mm, ejection fraction 51 %.
- `cta` CT of the heart, great vessels and coronary arteries with 3D reconstruction (report) (essential): Aortic annulus 28 mm, sinuses 40 mm, ascending aorta 38 mm; at the level of the pulmonary artery bifurcation about 75 % of the aorta lies to the right of the sternum, about 39.5 mm from the chest wall (the plane of the third intercostal space).

**Diagnosis.** Moderate aortic stenosis with severe aortic regurgitation (regurgitation-predominant, dilated left ventricle), mild mitral regurgitation, NYHA class II; hypertension grade 2 (very high risk).

**Operation.** Thoracoscope-assisted aortic valve replacement through a right anterolateral third-intercostal minithoracotomy (femoral cardiopulmonary bypass) — the right third intercostal space (aortic valve), with right femoral cannulation.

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
| 9 | Theatre: checks and anaesthesia | Supine with the right chest and back raised about 30° | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with the right chest and back raised about 30° (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Expose the right femoral artery and vein for cannulation | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | On one-lung ventilation, enter the chest through a transverse incision of about 5.0 cm in the right third intercostal space | WHO Time Out before incision (valid) and Expose the right femoral artery and vein for cannulation (valid) | checklist procedure |
| 15 | The operation | Open and sling the pericardium to expose the ascending aorta and root | WHO Time Out before incision (valid) and On one-lung ventilation, enter the chest through a transverse incision of about 5.0 cm in the right third intercostal space (valid) | checklist procedure |
| 16 | The operation | Heparinise, cannulate the femoral artery and vein for bypass and vent the left heart through the right superior pulmonary vein | WHO Time Out before incision (valid) and Open and sling the pericardium to expose the ascending aorta and root (valid) and decision `act-check` answered | checklist procedure |
| 17 | The operation | Cross-clamp the ascending aorta and give cold del Nido cardioplegia into the root, then directly into the coronary ostia | WHO Time Out before incision (valid) and Heparinise, cannulate the femoral artery and vein for bypass and vent the left heart through the right superior pulmonary vein (valid) | checklist procedure |
| 18 | The operation | Excise the diseased aortic valve and irrigate with saline | WHO Time Out before incision (valid) and Cross-clamp the ascending aorta and give cold del Nido cardioplegia into the root, then directly into the coronary ostia (valid) | checklist procedure |
| 19 | The operation | Label and send the specimen (read back aloud) | Excise the diseased aortic valve and irrigate with saline (valid) | checklist other |
| 20 | The operation | Place pledgeted interrupted mattress sutures in the annulus, seat the prosthetic aortic valve with thoracoscopic assistance and check it | WHO Time Out before incision (valid) and Excise the diseased aortic valve and irrigate with saline (valid) | checklist procedure |
| 21 | The operation | Close the aortotomy, confirm it is dry and sew temporary pacing wires to the right ventricular epicardium | WHO Time Out before incision (valid) and Place pledgeted interrupted mattress sutures in the annulus, seat the prosthetic aortic valve with thoracoscopic assistance and check it (valid) | checklist procedure |
| 22 | The operation | Rewarm, de-air the aortic root, release the cross-clamp and assess by TOE | WHO Time Out before incision (valid) and Close the aortotomy, confirm it is dry and sew temporary pacing wires to the right ventricular epicardium (valid) and decision `before-release` answered | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Rewarm, de-air the aortic root, release the cross-clamp and assess by TOE (valid) | checklist other |
| 24 | The operation | Wean, give protamine and repair the femoral vessels; partly close the pericardium with a window to the lower right atrium, place a right chest drain and close | WHO Time Out before incision (valid) and Rewarm, de-air the aortic root, release the cross-clamp and assess by TOE (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Wean, give protamine and repair the femoral vessels; partly close the pericardium with a window to the lower right atrium, place a right chest drain and close (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `femoral-exposure`, `thoracotomy`, `pericardiotomy`, `cpb`, `arrest`, `valve-excision`, `valve-implant`, `aortotomy`, `deair-release`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** heart-lung machine and perfusionist ready, TOE, blood and cell salvage; external defibrillation pads.
- **Time Out:** procedure and prosthetic material (valve or patch), heparinisation and ACT target, cannulation and myocardial protection plan confirmed.
- **Sign Out:** repair or valve checked by TOE, heparin reversed with protamine, drains and pacing wires, counts; handover to intensive care.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Bypass SOP: cannulation and bypass only after heparin with a confirmed ACT; myocardial protection confirmed before cross-clamping; thorough de-airing before release; TOE assessment after weaning, then protamine, with cardiotomy suction off as soon as it starts and the team watching for a reaction.
- **Colleagues correct:** Once heparin is given you can cannulate without waiting for the ACT.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `cannulate-before-act` Cannulate and go on bypass without waiting for the ACT — [Interpretation] Going on bypass before the ACT reaches target risks clot in the circuit and oxygenator, which is life-threatening; measure the ACT and reach the unit's target before cannulating and starting bypass. [Simulation] The report says only 'systemic heparinisation'; the ACT check is teaching design.
- `release-without-deair` Release the cross-clamp before the heart and root are de-aired — [Report] The clamp came off only after rewarming and root venting, with TOE guiding the de-airing. [Interpretation] Air left in the left heart and root goes to the coronary arteries and the brain: ischaemia, a heart that will not recover, or stroke. With the limited view of a minithoracotomy and no hand on the heart, root venting and TOE confirmation matter even more.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Moderate aortic stenosis with severe regurgitation and a dilated left ventricle
- **`plan`** — Which operation do you plan for him? **Key:** Thoracoscope-assisted AVR through a right third-interspace minithoracotomy
- **`risk`** — Beyond the routine, what does this minimally invasive operation most need planned in advance? **Key:** Femoral cannulation, lung isolation and a plan to convert
- **`act-check`** — After heparin and before femoral cannulation and bypass, what must be confirmed? **Key:** The ACT has reached the unit's target
- **`before-release`** — Before the cross-clamp comes off, what must be done? **Key:** Rewarm, vent the root and confirm with TOE
- **`postop`** — In the first hours in intensive care, what are the priorities? (Select all that apply) **Key:** Chart the chest drain and watch for bleeding and tamponade / Continuous ECG with the temporary pacing wires ready / Once bleeding is controlled, start and monitor anticoagulation for the valve implanted
- **`evidence`** — What does this case show? **Key:** In selected patients the mini-incision AVR was safe with a quick recovery

## The reported course (opened in the review phase)

- **Operation record (as reported).** Smooth induction, double-lumen tube, supine with the right chest and back raised about 30°. A TOE probe placed before the operation showed moderate aortic stenosis with severe regurgitation; external defibrillation pads applied; routine prep and drape; the right femoral artery and vein exposed; with one-lung ventilation the chest was entered through a transverse incision of about 5.0 cm in the right third interspace and the pericardium opened and slung. Systemic heparin, femoral arterial and venous cannulation for bypass, left heart vent through the right superior pulmonary vein; ascending aorta cross-clamped, part of the cold del Nido cardioplegia given into the root, the root opened and cardioplegia given directly into both coronary ostia — a good arrest. The diseased valve was carefully excised, the root irrigated, pledgeted (ventricular side) interrupted mattress sutures placed in the annulus and a prosthetic aortic valve of suitable size implanted with thoracoscopic assistance; it opened and closed well and both coronary ostia were clear. The aortotomy was closed and dry; temporary pacing wires on the right ventricle; rewarming, root de-airing and release of the clamp, with TOE guiding de-airing and showing good ventricular and prosthetic function; the pericardium partly closed with a window to the lower right atrium, and a right chest drain placed. Cross-clamp 86 min, bypass 126 min.
- **Post-operative course and follow-up (as reported).** Extubated at 21 hours; drain output 180 mL in the first 24 hours; back to the ward at 38 hours, walking on day 3 and home on day 6, with all indices recovering well and no palpitations, chest tightness or breathlessness on exertion. The scar was neat and well healed, no pathological murmur at any valve area, rhythm regular and anticoagulation on target. Follow-up echo: normal prosthetic function, no paravalvular leak, a smaller left ventricle than before, other chambers normal, ejection fraction 60 %.

## What the report does not say

- Medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- Blood pressure values, height and weight, the ECG and laboratory results are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 112 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cardiac surgery on cardiopulmonary bypass module). The anaesthetic drugs, antibiotic prophylaxis, the ACT check and target, and how the site is marked are teaching design based on the guidance. The report places the TOE probe and defibrillation pads after positioning; the simulation folds them into the anaesthetic step's text. 'No previous chest surgery' comes from the report's selection criteria for the operation, which he met; the history does not state it separately. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR values (annulus 28 mm, sinuses 40 mm, ascending aorta 38 mm, 75 %, 39.5 mm, LA 38 mm, LV 73 mm, EF 51 %, incision about 5.0 cm, clamp 86 min, bypass 126 min, 21 h, 180 mL, 38 h, day 3, day 6, EF 60 %) were checked against the page images; the second author's name reads 胡馗 on the image.
- Source inconsistency: The source names neither the type nor the size of the prosthesis, yet the follow-up says anticoagulation was on target; the simulation does not infer the type. Figure 2D appears to show a mechanical bileaflet valve, which would fit, but the text never says so.
- Source inconsistency: The text gives about 39.5 mm from the chest wall to the aorta; the measurement on Figure 1B reads 39.66 mm. The case follows the text.
- DOI: none printed in the source.

## References

1. 李正红, 胡馗, 向道康, 向龙, 徐自祥, 陈涛. 胸腔镜辅助下右前外侧小切口主动脉瓣置换术1例. 贵州医药. 2024;48(9):1443-1446.
2. Praz F, Borger MA, Lanz J, Marin-Cuartas M, Abreu A, Adamo M, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J. 2025;46(44):4635-4736.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Wahba A, Kunst G, De Somer F, Kildahl HA, Milne B, Kjellberg G, et al. 2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery. Br J Anaesth. 2025;134(4):917-1008.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery; 2025 ESC/EACTS Guidelines for the management of valvular heart disease (recommendations read in part; replaces 2021); 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease.

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654722/case.json --strict
npm run cc -- cases verify cmcr-1654722
npm run cc -- exec --case cmcr-1654722 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/112.json`; edit the brief, not this file.
