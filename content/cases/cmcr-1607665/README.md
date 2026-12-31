# cmcr-1607665: Chest tightness and breathlessness for nearly six months after a heart procedure · 28-year-old man (SOP case, dataset item 150)

心脏介入术后胸闷、气短近半年

| Case card | Value |
|---|---|
| Setting / facility | The ultra-clean cardiac theatre (cardiac and transplant); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | cardiac-surgery, cardiology / zh-CN + en |
| SOP module | `cardiac-cpb` — Cardiac surgery on cardiopulmonary bypass (体外循环心脏手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 150 (`dataset/150_1607665_室间隔缺损修补术治疗封堵器脱落的干下型室间隔缺损1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Distinguish a subarterial from a perimembranous VSD on echo (clock position on the great-artery short axis, muscle or none between the defect and the pulmonary valve)
2. Explain why subarterial defects are unsuited to catheter closure and when a dislodged device needs surgical rescue
3. Take the operation through the bypass SOP: bypass only with the ACT on target, myocardial protection, de-airing before release, TOE after weaning
4. Choose and justify transpulmonary patch repair of a subarterial defect that protects the aortic valve
5. Plan post-operative assessment and long-term follow-up (residual shunt, valve leaks, conduction, NT-proBNP)

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 28-year-old man transferred to cardiac surgery. In June a local hospital closed a ventricular septal defect by catheter; he has had chest tightness and breathlessness for nearly six months since, and at a check in November the murmur was back. Chief complaint: Chest tightness and breathlessness for nearly six months after catheter closure of a ventricular septal defect.

**History (as the patient gives it).**
- `hpi` — In June the local hospital found a hole in the wall between the chambers of my heart, and they closed it with a catheter — no open operation. But since then I've had a tight chest and been short of breath, and it was still the same in November. The doctor heard the murmur again, they redid the heart scan and said something had gone wrong with the closure device, so they sent me here.
- `murmur` — At the November check the doctor said he could hear the murmur again; whether it had gone just after the closure, I don't remember.
- `pmh` — I had an overactive thyroid in 2022 and it was cured with tablets. No high blood pressure and no diabetes.
- `psh` — In June I had the heart closure at the local hospital, done through a catheter without opening me up. No other operations.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — There are no inherited illnesses in my family.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `precordium` Percuss and auscultate the heart: Cardiac dullness enlarged to both sides, regular rhythm, a grade III blowing systolic murmur at the left sternal edge in the third and fourth intercostal spaces.

**Records (available from the start).**
- `echo` Admission transthoracic echocardiogram (report) (essential): 2D: echo dropout of the septum immediately below the pulmonary valve, about 13 mm on the left ventricular side with a right-sided shunt orifice of about 4.3 mm, partly covered by the right coronary sinus (short-axis view of the great arteries); a bright occluder echo at the right ventricular apex; widened aortic sinuses, with the right coronary cusp prolapsing about 3.6 mm beyond the annular line in diastole. Doppler: left-to-right shunt at ventricular level, Vmax 524 cm/s, peak gradient 111 mmHg, with mild aortic regurgitation.
- `cxr` Chest X-ray (essential): Increased pulmonary blood flow in both lungs, cardiothoracic ratio 0.40, a round dense opacity within the right ventricle.
- `ecg` ECG (useful): Sinus rhythm, essentially normal; an Rsr′ pattern in V1.
- `labs` Admission blood tests (useful): Neutrophil fraction 0.85 (reference 0.400–0.750), haemoglobin 121 g/L (130–175 g/L), interleukin-6 6.68 pg/ml (≤ 5.4 pg/ml); CRP, clotting, infection markers, liver and kidney function, lipids and glucose normal, tumour markers negative, NT-proBNP normal.
- `referral` Outside procedure and referral record (useful): June 2024, local hospital: diagnosed 'perimembranous ventricular septal defect' and closed by transcatheter device. November 2024: persistent chest tightness and breathlessness with a murmur; echocardiography repeated and transfer to cardiac surgery here.

**Diagnosis.** Congenital ventricular septal defect of the doubly committed subarterial type, with the closure device dislodged to the right ventricular apex; aortic valve (right coronary cusp) prolapse, aneurysmal dilatation of the aortic sinus and mild aortic regurgitation.

**Operation.** Patch repair of the ventricular septal defect, removal of the occluder from the right ventricle and tricuspid annuloplasty, on cardiopulmonary bypass — the heart (the septal defect beneath the pulmonary valve, the occluder at the right ventricular apex, the tricuspid valve).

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
| 8 | Theatre: checks and anaesthesia | Supine | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Median sternotomy; open and sling the pericardium | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Heparinise and, once the ACT is on target, cannulate and go on bypass | WHO Time Out before incision (valid) and Median sternotomy; open and sling the pericardium (valid) | checklist procedure |
| 14 | The operation | Cross-clamp the ascending aorta and give cardioplegia | WHO Time Out before incision (valid) and Heparinise and, once the ACT is on target, cannulate and go on bypass (valid) | checklist procedure |
| 15 | The operation | Open the right atrium, vent the left heart through a small incision at the fossa ovalis and inspect the defect | WHO Time Out before incision (valid) and Cross-clamp the ascending aorta and give cardioplegia (valid) | checklist procedure |
| 16 | The operation | Open the main pulmonary artery and close the defect with a pericardial patch and 5-0 polypropylene | WHO Time Out before incision (valid) and Open the right atrium, vent the left heart through a small incision at the fossa ovalis and inspect the defect (valid) and decision `repair-approach` answered | checklist procedure |
| 17 | The operation | Explore the right ventricle and free and remove the occluder from its apex | WHO Time Out before incision (valid) and Open the main pulmonary artery and close the defect with a pericardial patch and 5-0 polypropylene (valid) | checklist procedure |
| 18 | The operation | Label and send the specimen (read back aloud) | Explore the right ventricle and free and remove the occluder from its apex (valid) | checklist other |
| 19 | The operation | Close the atrial septal incision and de-air | WHO Time Out before incision (valid) and Explore the right ventricle and free and remove the occluder from its apex (valid) | checklist procedure |
| 20 | The operation | Saline-test the tricuspid valve and do a suture annuloplasty at the anteroposterior commissure | WHO Time Out before incision (valid) and Close the atrial septal incision and de-air (valid) | checklist procedure |
| 21 | The operation | Release the cross-clamp, let the heart restart and assess by TOE | WHO Time Out before incision (valid) and Saline-test the tricuspid valve and do a suture annuloplasty at the anteroposterior commissure (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Release the cross-clamp, let the heart restart and assess by TOE (valid) | checklist other |
| 23 | The operation | Wean from bypass, reverse heparin, place drains and pacing wires and close | WHO Time Out before incision (valid) and Release the cross-clamp, let the heart restart and assess by TOE (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Wean from bypass, reverse heparin, place drains and pacing wires and close (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `sternotomy`, `cpb`, `arrest`, `atriotomy`, `pa-repair`, `occluder`, `septum-deair`, `tricuspid`, `release`, `closure`; the closing count comes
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

- `yank-occluder` Wrench the adherent occluder out of the apex by force — [Report] The occluder was stuck and fused to the endocardium at the right ventricular apex and came out after careful dissection. [Interpretation] Forcing it out can tear or perforate the ventricle and damage the tricuspid chords and papillary muscles; free it along the adhesions under vision, lift it only when it is loose, then check that the apex and the chords are whole.
- `cannulate-before-act` Cannulate and go on bypass without waiting for the ACT — [Interpretation] Going on bypass before the ACT reaches target risks clot in the circuit and oxygenator, which is life-threatening; measure the ACT and reach the unit's target before cannulating and starting bypass. [Simulation] The report says only that bypass was established; the heparin and the ACT check are teaching design.

## Decisions and their keys

- **`diagnosis`** — Why have his symptoms persisted and his murmur returned after the closure? **Key:** A subarterial defect, with the device fallen to the RV apex and cusp prolapse
- **`plan`** — How should he be treated? **Key:** On bypass: remove the device, patch the defect and deal with the valves
- **`risk`** — In preparing for the operation, what most needs planning in this case? **Key:** Cusp prolapse with a mild leak: TOE during surgery, sutures kept off the cusp
- **`repair-approach`** — The defect is subarterial and about 10 mm. How will you expose and close it? **Key:** Through the main pulmonary artery, with a pericardial patch, sparing the cusps
- **`postop`** — In intensive care and before discharge, what are the priorities? (Select all that apply) **Key:** Repeat the echo for residual shunt, aortic and tricuspid leaks and LV function / Continuous ECG monitoring with the temporary pacing wires ready / Chart the drains, watch for bleeding and tamponade, extubate early and do breathing exercises
- **`evidence`** — Looking back over the whole course, what does this case show best? **Key:** Echo typing decides the treatment; a subarterial defect called perimembranous can end in dislodgement

## The reported course (opened in the review phase)

- **Operation record (as reported).** Under general anaesthesia cardiopulmonary bypass was established; the right atrium was opened and a left heart vent placed through a small incision in the atrial septum at the fossa ovalis; a doubly committed subarterial VSD of about 10 mm was found. The main pulmonary artery was opened and the defect closed with a pericardial patch cut to size and 5-0 polypropylene. In the right ventricle the occluder lay at the apex, stuck and fused to the endocardium; it was carefully freed and removed (about 1 cm across). The atrial septal incision was closed and the heart de-aired; saline testing showed mild tricuspid regurgitation, treated with a partial segmental suture annuloplasty at the anterior–posterior commissure; the ascending aorta was released and the heart restarted spontaneously. Intra-operative TOE showed the occluder at the right ventricular apex and the left-to-right shunt through the subarterial defect. He returned to intensive care with stable vital signs.
- **Post-operative course and follow-up (as reported).** His symptoms eased markedly and the murmur disappeared. Echo at 15 days: intact septum, a bright annuloplasty echo at the tricuspid valve, normal left ventricular systolic function; no residual ventricular shunt and no significant aortic or tricuspid regurgitation; nothing abnormal at the right ventricular apex. Chest X-ray: increased pulmonary blood flow, supine cardiothoracic ratio about 0.52, right lower lung exudate, no abnormal density in the right ventricle. ECG: sinus tachycardia, incomplete right bundle branch block. Bloods: neutrophil fraction 0.768, haemoglobin 128 g/L, IL-6 9.35 pg/ml, NT-proBNP 1316 pg/ml (reference < 125 pg/ml), the rest normal. The authors judge the short-term result good; the long-term result awaits further follow-up.

## What the report does not say

- Medicines, allergies, fasting time, smoking and alcohol, and weight are not recorded.
- The approach, cannulation, myocardial protection, bypass and clamp times, patch material and the intra-operative TOE findings are not recorded.
- The type, size and access route of the device used elsewhere are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 150 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cardiac surgery on cardiopulmonary bypass module). The referral record gives only the outside diagnosis ('perimembranous VSD'), the closure and the November echo, not the outside echo's conclusion (subarterial defect, dislodged device), so the learner works it out from the admission echo and X-ray. The report does not record the approach, cannulation, myocardial protection, weaning or closure; those steps (median sternotomy, the heparin dose and ACT target before cannulation and bypass, cross-clamp and cardioplegia, weaning, protamine and closure) are standard practice as teaching design and say so in their text; the position and antibiotic prophylaxis are teaching design too. No site marking (a median sternotomy for a single organ). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Text-layer PDF (no page images): the values (13 mm, 4.3 mm, 3.6 mm, Vmax 524 cm/s, PGmax 111 mmHg, CTR 0.40 and 0.52, 0.85, 121 g/L, 6.68 pg/ml, about 10 mm, 5-0, about 1 cm, and afterwards 0.768, 128 g/L, 9.35 pg/ml, NT-proBNP 1316 pg/ml) come from the text layer and could not be checked against page images.
- To verify: The issue is given as 1 from the PDF metadata ('2025, issue 01'); the authors are the nine on the byline (the suggested citation reads 'Liu Qing, Ou Xumei, Hu Yun, et al.', leaving out the corresponding author Kang Nan).
- Source inconsistency: The examination finds cardiac dullness enlarged on both sides while the X-ray gives a cardiothoracic ratio of 0.40; afterwards the supine ratio is about 0.52.
- Source inconsistency: The operation describes a partial segmental suture annuloplasty (no ring), yet the post-operative echo reports 'a bright annuloplasty ring echo' at the tricuspid valve.
- Source inconsistency: Defect size: about 13 mm on the left side by echo, about 10 mm at operation.
- DOI: the source prints `10.3760/cma.j.cmcr20250919-04486`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 刘青, 康楠, 欧续梅, 胡运, 姚璐, 白炜, 等. 室间隔缺损修补术治疗封堵器脱落的干下型室间隔缺损1例. 中国临床案例成果数据库. 2025;7(1).
2. 国家卫生健康委员会国家结构性心脏病介入质量控制中心，国家心血管病中心结构性心脏病介入质量控制中心，中华医学会心血管病学分会先心病经皮介入治疗指南工作组，等. 常见先天性心脏病经皮介入治疗指南（2021版）. 中华医学杂志. 2021;101(38):3054-3076.
3. Gurvitz M, Krieger EV, Fuller S, Davis LL, Kittleson MM, Aboulhosn JA, et al. 2025 ACC/AHA/HRS/ISACHD/SCAI Guideline for the Management of Adults With Congenital Heart Disease: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. J Am Coll Cardiol. 2026;87(7):822-976.
4. Wahba A, Kunst G, De Somer F, Kildahl HA, Milne B, Kjellberg G, et al. 2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery. Br J Anaesth. 2025;134(4):917-1008.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery; 2020 ESC Guidelines for the management of adult congenital heart disease; 常见先天性心脏病经皮介入治疗指南（2021版）; 2025 ACC/AHA/HRS/ISACHD/SCAI Guideline for the Management of Adults With Congenital Heart Disease (abstract read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1607665/case.json --strict
npm run cc -- cases verify cmcr-1607665
npm run cc -- exec --case cmcr-1607665 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/150.json`; edit the brief, not this file.
