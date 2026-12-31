# cmcr-1655940: Palpitations and chest tightness for six months, worse for ten days · 64-year-old man (SOP case, dataset item 086)

心悸伴胸闷半年，加重10天

| Case card | Value |
|---|---|
| Setting / facility | The ultra-clean cardiac theatre (cardiac and transplant); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 60 minutes |
| Specialty / languages | cardiac-surgery / zh-CN + en |
| SOP module | `cardiac-cpb` — Cardiac surgery on cardiopulmonary bypass (体外循环心脏手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 086 (`dataset/086_1655940_肺动脉瓣置换术治疗四叶式肺动脉瓣1例并文献复习.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Combine the murmurs, the echo and the CT to identify multi-valve disease — mitral, tricuspid and a quadricuspid pulmonary valve — with an appendage thrombus
2. State the indication for replacing the pulmonary valve at the same operation and choose its substitute
3. Take the operation through the WHO checklist and the bypass SOP in order — cannulate after a target ACT, protect the thrombus before the clamp, de-air before release, protamine after weaning
4. Set the early priorities after multi-valve surgery: ventilation and circulation, rhythm and pacing, timing of anticoagulation
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 64-year-old man admitted from clinic. Six months of palpitations and chest tightness on exertion, worse for ten days; this past week sudden breathlessness lying flat at night, eased by sitting up. Chief complaint: Palpitations and chest tightness for six months, worse for ten days.

**History (as the patient gives it).**
- `hpi` — It started about six months ago. Whenever I overdo it my heart races and my chest goes tight; if I rest for ten minutes or so it settles by itself. The last ten days it's been worse.
- `orthopnoea` — This past week, lying flat at night, I've suddenly not been able to get my breath; sitting up makes it better.
- `exercise` — Everyday things I can still manage — it's just that when I overdo it my heart races.
- `pmh` — I've had high blood pressure for about twenty years; it's been reasonably well controlled.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `rhythm` Feel the pulse and listen to the heart rhythm: The heart rhythm is irregularly irregular.
- `auscultation` Auscultate the heart over each valve area: A grade 4/6 murmur in both systole and diastole at the mitral area; a grade 3/6 diastolic murmur at the left sternal border in the 2nd–3rd intercostal spaces.
- `oedema` Check both legs for oedema: Mild oedema of both legs.
- `hjr` Test the hepatojugular reflux: Hepatojugular reflux negative.

**Records (available from the start).**
- `echo` Transthoracic echocardiogram (pre-operative report) (essential): Calcified mitral valve with severe stenosis and moderate-to-severe regurgitation; dilated main pulmonary artery; moderate-to-severe pulmonary regurgitation; moderate-to-severe tricuspid regurgitation. Right atrial diameter 46 mm, right ventricular diameter 44 mm.
- `ctpa` CT pulmonary angiogram with 3D reconstruction (report) (essential): The pulmonary trunk is slightly widened, about 4.4 cm. The pulmonary valve is quadricuspid — two larger and two smaller leaflets; the 3D reconstruction shows the widened main pulmonary artery and four pulmonary valve sinuses.
- `cardiac-ct` Multidetector coronary CT, plain and contrast (report) (essential): Left atrial appendage thrombus; calcified mitral valve; enlarged left atrium; widened pulmonary trunk; aortic atherosclerosis.
- `holter` 24-hour Holter ECG (report) (useful): Atrial fibrillation; slowest rate 61/min, fastest 207/min.
- `bnp` B-type natriuretic peptide (BNP) (useful): BNP after admission 2,095.4 pg/mL (the report gives no reference range).

**Diagnosis.** Valvular heart disease: severe mitral stenosis with moderate-to-severe regurgitation, moderate-to-severe tricuspid regurgitation, a quadricuspid pulmonary valve with moderate-to-severe regurgitation and a dilated main pulmonary artery (4.4 cm); atrial fibrillation with left atrial appendage thrombus; hypertension.

**Operation.** Mitral valve replacement, pulmonary valve replacement, tricuspid valve repair and atrial fibrillation ablation on cardiopulmonary bypass under general anaesthesia — the heart (mitral, pulmonary and tricuspid valves).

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
| 8 | Theatre: checks and anaesthesia | Supine position for a median sternotomy | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine position for a median sternotomy (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Median sternotomy; open and suspend the pericardium | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Heparinise; once the ACT reaches target, cannulate the aorta and both venae cavae and go on bypass | WHO Time Out before incision (valid) and Median sternotomy; open and suspend the pericardium (valid) | checklist procedure |
| 14 | The operation | Cross-clamp the aorta, give cardioplegia and snare the cavae | WHO Time Out before incision (valid) and Heparinise; once the ACT reaches target, cannulate the aorta and both venae cavae and go on bypass (valid) | checklist procedure |
| 15 | The operation | Right atrial trans-septal incision; inspect the mitral valve and the left atrial appendage | WHO Time Out before incision (valid) and Cross-clamp the aorta, give cardioplegia and snare the cavae (valid) | checklist procedure |
| 16 | The operation | Surgical ablation of atrial fibrillation; close the left atrial appendage | WHO Time Out before incision (valid) and Right atrial trans-septal incision; inspect the mitral valve and the left atrial appendage (valid) | checklist procedure |
| 17 | The operation | Excise the diseased mitral valve and implant a size 27 Mosaic bioprosthesis | WHO Time Out before incision (valid) and Surgical ablation of atrial fibrillation; close the left atrial appendage (valid) | checklist procedure |
| 18 | The operation | Close the septum and repair the tricuspid valve | WHO Time Out before incision (valid) and Excise the diseased mitral valve and implant a size 27 Mosaic bioprosthesis (valid) | checklist procedure |
| 19 | The operation | Longitudinal pulmonary arteriotomy; inspect and excise the pulmonary valve | WHO Time Out before incision (valid) and Close the septum and repair the tricuspid valve (valid) | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Longitudinal pulmonary arteriotomy; inspect and excise the pulmonary valve (valid) | checklist other |
| 21 | The operation | Implant a size 25 Mosaic porcine bioprosthesis in the pulmonary position and close the arteriotomy | WHO Time Out before incision (valid) and Longitudinal pulmonary arteriotomy; inspect and excise the pulmonary valve (valid) and decision `pv-prosthesis` answered | checklist procedure |
| 22 | The operation | De-air the left heart, release the cross-clamp, restore the beat, wean from bypass and assess by TOE | WHO Time Out before incision (valid) and Implant a size 25 Mosaic porcine bioprosthesis in the pulmonary position and close the arteriotomy (valid) | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and De-air the left heart, release the cross-clamp, restore the beat, wean from bypass and assess by TOE (valid) | checklist other |
| 24 | The operation | Protamine, decannulation and haemostasis; drains and epicardial pacing wires; close the chest | WHO Time Out before incision (valid) and De-air the left heart, release the cross-clamp, restore the beat, wean from bypass and assess by TOE (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Protamine, decannulation and haemostasis; drains and epicardial pacing wires; close the chest (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `sternotomy`, `bypass`, `cross-clamp`, `mitral-exploration`, `ablation`, `mvr`, `tricuspid`, `pa-exploration`, `pvr`, `wean`, `closure`; the closing count comes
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

- `handle-heart` Lift and squeeze the heart to feel the left atrial appendage before the aorta is clamped — [Report] Both the coronary CT and the operation showed thrombus in the left atrial appendage; how it was dealt with is not recorded. [Interpretation] Handling the heart before the cross-clamp can dislodge it and cause a stroke or other systemic embolism. Leave the heart alone until the aorta is clamped and the heart arrested, then remove the thrombus under direct vision through the atrium.
- `skip-deairing` Release the cross-clamp without de-airing the heart — [Interpretation] Replacing the mitral valve opened the left heart: release the clamp without de-airing and air left in the atrium and ventricle is ejected into the coronary and cerebral arteries, causing myocardial ischaemia, ventricular fibrillation or cerebral air embolism. De-air first (head down, lungs inflated, aortic root and left heart vents) and check with TOE. (How the heart was de-aired is not recorded in the report; teaching design.)

## Decisions and their keys

- **`diagnosis`** — What is the most complete pre-operative diagnosis? **Key:** Mitral stenosis and regurgitation, tricuspid and quadricuspid pulmonary regurgitation, AF with appendage thrombus
- **`plan`** — Which operation do you plan for him? **Key:** One operation: mitral and pulmonary valve replacement, tricuspid repair and AF ablation
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** The appendage thrombus: no handling of the heart before the clamp
- **`pv-prosthesis`** — With the four-leaflet valve excised, what goes in the pulmonary position? **Key:** A bioprosthesis: low thrombosis risk, open to later catheter work
- **`postop`** — In the first days in intensive care, what are the priorities? (Select all that apply) **Key:** Watch the circulation and drains for tamponade and low output; wean as the heart allows / Continuous ECG for recurrent AF; pace through the wires for block or bradycardia / Once bleeding settles, the heart team sets oral anticoagulation
- **`evidence`** — What does this one case show? **Key:** One patient: a smaller right heart and a trivial leak after the combined operation

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 28 December 2020, under general anaesthesia on cardiopulmonary bypass: mitral valve replacement, pulmonary valve replacement, tricuspid repair and AF ablation — a size 25 Mosaic (porcine) bioprosthesis in the pulmonary position and a size 27 Mosaic bioprosthesis in the mitral. Through a right atrial trans-septal incision the mitral leaflets were markedly calcified and contracted, stenotic and regurgitant; there was thrombus in the left atrial appendage. Through a longitudinal pulmonary arteriotomy the pulmonary valve was quadricuspid (two large, two small leaflets) with moderate-to-severe regurgitation, consistent with the pre-operative CT angiogram and colour Doppler echo. Intra-operative diagnosis: valvular heart disease (severe mitral stenosis with moderate-to-severe regurgitation, moderate-to-severe tricuspid regurgitation), quadricuspid pulmonary valve, atrial fibrillation, hypertension.
- **Pathology report (as reported).** Mitral valve: fibrous connective tissue hyperplasia with hyaline and myxoid degeneration and focal calcification. Pulmonary valve: fibrous connective tissue hyperplasia with hyaline and mucinous degeneration; the excised valve had four leaflets, two large and two small.
- **Post-operative course and follow-up (as reported).** Eight days of mechanical ventilation in intensive care, then the ward; discharged on post-operative day 16. BNP fell from 2,095.4 to 689.1 pg/mL. Echo on 1 September 2023: right atrium 33 mm and right ventricle 36 mm, smaller than before the operation (46 and 44 mm); trivial pulmonary regurgitation. At two years of follow-up his cardiac function was normal.

## What the report does not say

- Allergies, medicines, fasting time, family history and smoking or alcohol are not recorded in the report.
- The approach, cannulation and myocardial protection, bypass and clamp times, management of the appendage thrombus, the ablation, the tricuspid technique, blood loss and antibiotic prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 086 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cardiac surgery on cardiopulmonary bypass module). The report records only the procedures, the two prosthesis sizes and the operative findings; the approach, heparin and the ACT, cannulation and myocardial protection, the order of the four procedures, de-airing and weaning, protamine and closure, the position and antibiotic prophylaxis are teaching design based on the bypass SOP and the guidance. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Whether the pre-operative CT diagnosed the quadricuspid valve: the text's pre-operative diagnosis omits it, while the Figure 1 legend says the pre-operative CT angiogram showed a quadricuspid valve (two large, two small leaflets) and the Figure 2 legend says the operative findings matched the CT and echo; the simulation follows the legends and puts the four leaflets in the CT report.
- Source inconsistency: The case section diagnoses 'valvular heart disease', while the discussion calls it rheumatic heart disease; the simulation does not put a rheumatic cause in the diagnosis.
- Source inconsistency: The follow-up says 'two years', while the operation was in December 2020 and the echo in September 2023 (about two years and nine months); the simulation keeps the report's wording.
- Source inconsistency: The discussion cites a definition of pulmonary artery aneurysm as a main trunk above 40 mm, then says this 4.4 cm artery is 'not yet aneurysmal'; the indications it lists also include severe valve disease or regurgitation, and why that does not apply is not explained.
- DOI: `10.7655/NYDXBNSN230912` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 王子豪, 谢晖, 周景昕, 唐义虎, 赵萌, 吴延虎. 肺动脉瓣置换术治疗四叶式肺动脉瓣1例并文献复习. 南京医科大学学报（自然科学版）. 2024;44(4):586-589. doi:10.7655/NYDXBNSN230912
2. Stout KK, Daniels CJ, Aboulhosn JA, Bozkurt B, Broberg CS, Colman JM, et al. 2018 AHA/ACC Guideline for the Management of Adults With Congenital Heart Disease. Circulation. 2019;139(14):e698-e800.
3. Praz F, Borger MA, Lanz J, Marin-Cuartas M, Abreu A, Adamo M, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J. 2025;46(44):4635-4736.
4. Gurvitz M, Krieger EV, Fuller S, Davis LL, Kittleson MM, Aboulhosn JA, et al. 2025 ACC/AHA/HRS/ISACHD/SCAI Guideline for the Management of Adults With Congenital Heart Disease: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. J Am Coll Cardiol. 2026;87(7):822-976.
5. Wahba A, Kunst G, De Somer F, Kildahl HA, Milne B, Kjellberg G, et al. 2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery. Br J Anaesth. 2025;134(4):917-1008.
6. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
7. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
8. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
9. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
10. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
11. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery; 2018 AHA/ACC Guideline for the Management of Adults With Congenital Heart Disease (the edition the report relies on; replaced by the 2025 ACC/AHA/HRS/ISACHD/SCAI guideline, abstract read); 2025 ESC/EACTS Guidelines for the management of valvular heart disease (recommendations read in part; replaces 2021).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655940/case.json --strict
npm run cc -- cases verify cmcr-1655940
npm run cc -- exec --case cmcr-1655940 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/086.json`; edit the brief, not this file.
