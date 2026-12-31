# cmcr-1662308: A former extremely preterm girl of nine months: three months of cough, three days of fever, blue lips · 9-month-old girl (SOP case, dataset item 017)

9个月早产女婴：反复咳嗽3个月，发热3天，口唇发青

| Case card | Value |
|---|---|
| Setting / facility | The ultra-clean cardiac theatre (cardiac and transplant); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 60 minutes |
| Specialty / languages | cardiac-surgery, pediatrics / zh-CN + en |
| SOP module | `cardiac-cpb` — Cardiac surgery on cardiopulmonary bypass (体外循环心脏手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 017 (`dataset/017_1662308_手术治疗肺动脉瓣狭窄伴肢端缺血坏死1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise severe valvar and infundibular pulmonary stenosis with tricuspid disease from the history, signs, echo and CT, and distinguish it from tetralogy, pulmonary atresia and supravalvar stenosis
2. Explain why infection is controlled first and repair follows, and why a balloon is not enough here
3. Take an infant through the WHO checklist and the bypass SOP: weight-based drugs and blood, heparin and ACT, and balancing residual stenosis against regurgitation
4. Plan sedation, inotropes and fluids for post-operative low output, and recognise limb ischaemia from an arterial line

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** Girl of nine months, with her parent. Three months of recurrent cough and sputum, choking on feeds and blue lips; worse with fever up to 38.5 °C for three days, referred after a heart scan at the local hospital. Weight 8 kg. Chief complaint: Recurrent cough with sputum for three months, worse with fever for three days.

**History (as the companion gives it).**
- `hpi` — Three months ago, after a cold, she started coughing up phlegm — white and sticky at first, then yellow. She kept choking on her milk and wouldn't feed, her nostrils were flaring and her lips went blue. The local hospital treated her and she got a bit better.
- `recent` — Three days ago it got worse again, with a fever up to 38.5. We cooled her at home and gave her an antibiotic by mouth and a cold medicine — I can't remember exactly what — and nothing helped. We went back to the local hospital, they did a heart scan and said it was pulmonary valve stenosis, and sent us here.
- `birth` — She came early — our first, born here by caesarean at just 24 weeks and 2 days, weighing only 680 grams. The doctors said the placenta and cord were fine and she wasn't short of oxygen in the womb. She's always been smaller and thinner than other babies her age, and slower to develop.
- `pmh` — She's had bronchopneumonia before, and she catches colds very easily.
- `psh` — Whether my child has had other operations — I can't say for certain. *(unrecorded: the companion cannot say)*
- `medications` — Since this got worse we've given her an antibiotic by mouth and a cold medicine at home — I can't remember what exactly.
- `allergies` — Whether my child is allergic to any medicine — I honestly couldn't say. *(unrecorded: the companion cannot say)*
- `fasting` — When my child last ate or drank — I don't remember exactly. *(unrecorded: the companion cannot say)*
- `family` — I don't really know about illness in the family. *(unrecorded: the companion cannot say)*

**Examination.**
- `general` General appearance and colour: Alert and responsive; poorly grown and nourished. Pale, with cyanosed lips. Anterior fontanelle flat; posterior fontanelle still open.
- `neck` Neck veins and hepatojugular reflux: Neck supple; jugular veins distended; hepatojugular reflux positive.
- `chest` Breathing and lung auscultation: Grunting, fast breathing and nasal flaring, pharynx red; coarse breath sounds with crackles over both lungs.
- `heart` Examine the heart: No precordial bulge, apex beat normal, cardiac dullness enlarged to both sides; heart rate 145/min, regular, heart sounds soft, a grade IV/6 systolic murmur over the precordium, no pericardial rub.
- `abdomen` Abdomen, liver and spleen: Abdomen soft and non-tender; bowel sounds reduced; liver 3 cm below the costal margin, spleen not palpable, no shifting dullness.
- `limbs` Hands and feet: warmth, oedema and pulses: Hands and feet slightly cool and clammy with mild oedema; radial and foot pulses fair. Limb strength and tone normal; Moro, grasp and rooting reflexes present, no pathological reflexes elicited.

**Records (available from the start).**
- `abg` Admission arterial blood gas (essential): PaO2 33 mmHg, PaCO2 35 mmHg; pH, lactate and base excess normal (values not reported).
- `echo` Transthoracic echocardiogram (report) (essential): Severe pulmonary valve stenosis: thickened leaflets with fused commissures and restricted opening, peak velocity 539 cm/s, gradient 116 mmHg, post-stenotic dilatation of the main pulmonary artery (20 mm). Moderate tricuspid stenosis with severe regurgitation, tricuspid velocity 143 cm/s; right atrium and ventricle enlarged, right ventricular wall thickened. Patent foramen ovale (3.8 mm) with left-to-right atrial shunting. EF 60 %, pulmonary artery systolic pressure 20 mmHg.
- `cta` Cardiac CT angiogram (report) (essential): Stenosis of the pulmonary valve and the conus (infundibulum); atrial septal defect (9 mm); main pulmonary artery 17 mm, ascending aorta 15 mm; aberrant right subclavian artery.
- `cxr` Chest X-ray (report) (useful): Features of bronchopneumonia in both lungs.
- `ecg` ECG (report) (useful): Sinus tachycardia, 145/min, right axis deviation.
- `labs` Admission blood tests (useful): Haemoglobin 115 g/L; coagulation normal; cardiac markers and liver and renal function normal (values not reported). Mycoplasma pneumoniae antibody and Epstein–Barr virus positive.

**Diagnosis.** Congenital heart disease: severe pulmonary valve stenosis (gradient 116 mmHg) with stenosis of the right ventricular outflow tract (conus); moderate tricuspid stenosis with severe regurgitation; left-to-right atrial shunt (a 3.8 mm patent foramen ovale on echo, a 9 mm atrial septal defect on CT); aberrant right subclavian artery. Bronchopneumonia (Mycoplasma antibody and EBV positive). Born extremely preterm (24+2 weeks, 680 g), with faltering growth.

**Operation.** Pulmonary valve repair, tricuspid valve repair, relief of the right ventricular outflow tract and division of the ligamentum arteriosum, on cardiopulmonary bypass under general anaesthesia — the heart (pulmonary valve, right ventricular outflow tract, tricuspid valve).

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
| 8 | Theatre: checks and anaesthesia | Supine with a small roll under the shoulders | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with a small roll under the shoulders (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Median sternotomy and exposure of the heart | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Ligate the aortopulmonary collateral and divide the ligamentum arteriosum | WHO Time Out before incision (valid) and Median sternotomy and exposure of the heart (valid) | checklist procedure |
| 14 | The operation | Heparinise, cannulate once the ACT is confirmed, and go on bypass | WHO Time Out before incision (valid) and Ligate the aortopulmonary collateral and divide the ligamentum arteriosum (valid) | checklist procedure |
| 15 | The operation | Open the right atrium, outflow tract and pulmonary artery and inspect | WHO Time Out before incision (valid) and Heparinise, cannulate once the ACT is confirmed, and go on bypass (valid) | checklist procedure |
| 16 | The operation | Extend the pulmonary arteriotomy to the high outflow tract and clear the annulus | WHO Time Out before incision (valid) and Open the right atrium, outflow tract and pulmonary artery and inspect (valid) and decision `outflow-plan` answered | checklist procedure |
| 17 | The operation | Patch the pulmonary artery with glutaraldehyde-treated autologous pericardium and size the annulus | WHO Time Out before incision (valid) and Extend the pulmonary arteriotomy to the high outflow tract and clear the annulus (valid) | checklist procedure |
| 18 | The operation | Resect some right ventricular muscle bundles and patch the infundibulum | WHO Time Out before incision (valid) and Patch the pulmonary artery with glutaraldehyde-treated autologous pericardium and size the annulus (valid) | checklist procedure |
| 19 | The operation | Release the papillary muscles, plicate the tricuspid annulus and test with saline | WHO Time Out before incision (valid) and Resect some right ventricular muscle bundles and patch the infundibulum (valid) | checklist procedure |
| 20 | The operation | Close the right atrium, ventilate and come off bypass | WHO Time Out before incision (valid) and Release the papillary muscles, plicate the tricuspid annulus and test with saline (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Close the right atrium, ventilate and come off bypass (valid) | checklist other |
| 22 | The operation | Place mediastinal and both pleural drains and close the chest | WHO Time Out before incision (valid) and Close the right atrium, ventilate and come off bypass (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Place mediastinal and both pleural drains and close the chest (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `sternotomy`, `collateral`, `cpb`, `inspect`, `annulus`, `pa-patch`, `rvot`, `tricuspid`, `wean`, `closure`; the closing count comes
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

- `over-resect` Resect right ventricular muscle widely to make the outflow 'big enough' — [Report] The authors warn that resecting too much muscle injures the heart, and advise against chasing a perfect anatomical result: residual stenosis is balanced against regurgitation. [Interpretation] Her right ventricle is small and thick; with bypass and reperfusion injury added, over-resection makes low output afterwards more likely, and cutting too deep can also reach the septum or a coronary branch.
- `close-pfo` Close the small patent foramen ovale completely while the atrium is open — [Report] The patent foramen was small and was left alone; the authors expect it to ease the load on the right ventricle and help prevent acute right heart failure. [Interpretation] When a small, thick right ventricle faces a heavy load, a small atrial communication lets it off-load, at the price of possible right-to-left shunting and lower saturation; whether to leave it is judged on the right atrial pressure and TOE.

## Decisions and their keys

- **`diagnosis`** — What most likely explains her cyanosis and murmur? **Key:** Severe valvar and infundibular pulmonary stenosis, tricuspid involved
- **`plan`** — She is febrile with bronchopneumonia on the film. How does the team plan her treatment? **Key:** About a week of anti-infective and supportive care, then open repair
- **`risk`** — Before induction, what most needs its own preparation in this child? **Key:** A smooth induction: no crying, tachycardia or dehydration
- **`outflow-plan`** — The annulus takes only an 8 Hegar, the muscular outflow is about 8 mm and the ventricle is small. How is the obstruction relieved? **Key:** Open valve and annulus, resect sparingly, patch the outflow
- **`postop`** — In intensive care her pressure, heart rate and saturation crash whenever she is suctioned, X-rayed or turned. Which measures are right? (Select all that apply) **Key:** Deep sedation and analgesia, deepened before handling; no rush to extubate / Keep inotropic support going and wean it slowly / Even when fluid-responsive, give fluid in small slow amounts; treat effusions
- **`limb`** — Looking back at week four: her right arm is swollen and still, the middle and ring fingertips ischaemic, a lump in the right armpit, no right radial pulse — and a right axillary arterial line in place. What comes first? **Key:** Remove the axillary line now, stop dopamine, warm and vasodilate

## The reported course (opened in the review phase)

- **Operation record (as reported).** After a week of anti-infective treatment: pulmonary valve repair, tricuspid repair, relief of the outflow tract and division and oversewing of the ligamentum arteriosum, under general anaesthesia on bypass. With the tube secure, a median sternotomy exposed the heart; the aortopulmonary collateral was tied and the ligamentum divided; bypass was established. Through the right atrium, outflow tract and pulmonary artery: Ao:PA 1:1.5; a large right atrium and a small, thick right ventricle; severe valvar stenosis with a hypoplastic annulus admitting only an 8 Hegar; muscular outflow narrowing to about 8 mm; no main pulmonary artery stenosis, distal vessels few and small; an aneurysmal patent foramen ovale of about 2 mm; contracted tricuspid chords with moderate stenosis and severe regurgitation; no duct, no anomalous veins; aberrant right subclavian artery, an incomplete vascular ring; a collateral from the back of the ascending aorta to the right pulmonary artery; normal coronaries. The pulmonary artery was opened lengthways between stay sutures, the incision carried to the high outflow tract and the annulus cleared of thickened or calcified tissue and debris; the branches were checked with dilators and the distal incision taken into the narrowed segment, then patched with glutaraldehyde-treated autologous pericardium — a 10 Hegar passed easily and the valve moved normally. Part of the right ventricular muscle was resected and the infundibulum patched, widening the outflow and main pulmonary artery to about 12 mm. The three papillary muscles tethering the tricuspid chords were incised lengthways and the annulus plicated with one stitch; saline testing showed mild regurgitation. The ligamentum was divided and oversewn. The right atrium was closed with a continuous suture, ventilation resumed and bypass stopped; mediastinal and both pleural drains were placed, the chest closed, and she went to the cardiac ICU.
- **Post-operative course and follow-up (as reported).** On arrival in ICU: 37 °C, heart rate 182/min, pressure 90/41 mmHg, liver 3 cm, mild leg oedema; ventilated, on adrenaline, noradrenaline, dopamine and dobutamine, with cefoperazone–sulbactam. Week 1, low output: troponin 4.446 on the day of surgery (unit given as ng/L), PCT 14.7 ng/mL, white cells 18.2 × 10^9/L; copious secretions, pleural and abdominal effusions and spiking fevers; with handling her pressure fell to 42/28 mmHg, heart rate 70/min and SpO2 56 %, needing two bedside resuscitations; deeper sedation, milrinone, meropenem and diuresis steadied her. Week 2, coagulopathy: fever to 39.4 °C, MRSA in the blood culture, platelets down to 37 (units inconsistent in the report), haemoglobin 85 g/L, fibrinogen down to 0.1 g/L; blood products and clotting factors, imipenem and fluconazole with vancomycin added; an hour after the central line was changed her pressure fell to 38/26 mmHg and heart rate to 62/min, needing a third resuscitation; head CT showed bifrontoparietal subdural collections. Week 3, intensified antimicrobials: two days after extubation she was febrile, hypoxic and hypotensive again; femoral and radial puncture sites were bruised and indurated, so a right axillary arterial line was placed under ultrasound; vancomycin MIC 3 μg/mL, changed to linezolid, amikacin, imipenem and fluconazole. Week 4: the right arm was swollen and still, the middle and ring fingertips ischaemic, a 3 × 3 cm right axillary lump, no right radial pulse and poor distal radial flow on Doppler; the axillary line came out at once, dopamine was stopped, the hand warmed and massaged, with aspirin 25 mg, alprostadil and nerve support. Five days later the lump was much smaller, the middle fingertip less blue and the ring finger recovered; her temperature settled and the antimicrobials were tapered. Echo: no atrial shunt, pulmonary valve velocity 107 cm/s and gradient 5 mmHg, moderate tricuspid regurgitation; Doppler of the arm showed good distal flow. She returned to the ward feeding and alert, was discharged once stable and continued medicines at home, recovering well.

## What the report does not say

- Allergies, fasting time, previous operations, family history and immunisations are not recorded in the report.
- Her length, the antibiotic used in the week before surgery and the bypass details are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 017 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cardiac surgery on cardiopulmonary bypass module). The case runs from admission to the planned operation: the steps, findings and numbers come from the report; anaesthesia, positioning, prophylaxis (cefazolin 30 mg/kg) and heparin and ACT are teaching design based on the guidance. Post-operative low output, coagulopathy and limb ischaemia are handled in the recovery and review decisions. Vital signs are the admission set (SpO2 85 % on oxygen, 65 % off); the alarm limits are individualised for a cyanotic infant (SpO2 low alarm 80 %), as teaching design. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The structured SOP record (evidence.json) follows the abstract ('intermittent cough and fever for 3 days'); the body text gives three months of cough with three days of worsening and fever, which this case follows.
- To verify: 'Hegar' is this case's rendering of the report's 'No. 8 / No. 10 probe'; the report does not name the dilator type.
- Source inconsistency: Abstract: 37.8 °C, SpO2 85 % and 'cough and fever for 3 days'; body: 37.1 °C, 65 % off and 85 % on oxygen, three months of symptoms. Atrial communication: a 3.8 mm PFO on echo, a 9 mm ASD on CT and a 2 mm aneurysmal PFO at surgery. Patch: 'glutaraldehyde-treated autologous pericardium' in the operation note but a 'bovine pericardial transannular patch' in the discussion, which also says the valve was preserved. Platelets '37 × 10^12/L' in the text against ×10^9/L in figure 4; 'haemoglobin fell to 8 g/L' is probably a typo; the troponin unit (4.446 ng/L) is doubtful. The ligamentum appears twice in the operation note (divided at the start, divided and oversewn at the end).
- Source inconsistency: The report says her weight lags behind her peers, yet the recorded 8 kg is close to a usual weight for a girl of nine months; it gives a left-to-right atrial shunt alongside marked cyanosis (SpO2 65 % off oxygen) without explaining the mechanism, to which the pneumonia may contribute. The discussion links the fingertip ischaemia to higher doses of adrenaline and noradrenaline, and also to the coagulopathy and the axillary line, without settling it.
- DOI: the source prints `10.3760/cma.cmcr20250507-01841`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 盛开, 安玉琼, 关新强, 张燕春. 手术治疗肺动脉瓣狭窄伴肢端缺血坏死1例. 中国临床案例成果数据库. 2026;8.
2. Blais S, Marelli A, Vanasse A, Dahdah N, Dancea A, Drolet C, et al. Comparison of long-term outcomes of valve-sparing and transannular patch procedures for correction of tetralogy of Fallot. JAMA Netw Open. 2021;4(7):e2118141.
3. Wahba A, Kunst G, De Somer F, Kildahl HA, Milne B, Kjellberg G, et al. 2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery. Br J Anaesth. 2025;134(4):917-1008.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery; Clinical practice guidelines for antimicrobial prophylaxis in surgery (ASHP/IDSA/SIS/SHEA 2013); 2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery (adults only; replaces the 2019 edition).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1662308/case.json --strict
npm run cc -- cases verify cmcr-1662308
npm run cc -- exec --case cmcr-1662308 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/017.json`; edit the brief, not this file.
