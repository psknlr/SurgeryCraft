# cmcr-1658737: A 33-year-old man: breathless on exertion again and again since his chemotherapy · 33-year-old man (SOP case, dataset item 031)

33岁男性：化疗结束后活动后气短反复发作

| Case card | Value |
|---|---|
| Setting / facility | The ultra-clean cardiac theatre (cardiac and transplant); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 60 minutes |
| Specialty / languages | cardiac-surgery, cardiology / zh-CN + en |
| SOP module | `cardiac-cpb` — Cardiac surgery on cardiopulmonary bypass (体外循环心脏手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 031 (`dataset/031_1658737_化疗后终末期心力衰竭接受左心室辅助装置植入术1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Weigh chemotherapy cardiomyopathy from the treatment history, echo, MRI and biopsy, and state the limits of that diagnosis
2. Explain the LVAD indications and the bearing of a cancer history using the Chinese LVAD consensus and the 2023 ISHLT guideline
3. Take an LVAD implant through the WHO checklist and the bypass SOP: right heart assessment and support, heparin and ACT, speed set on TOE
4. Plan anticoagulation, right heart and driveline care after an LVAD, and recognise late right failure and infection

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 33-year-old man who had five cycles of chemotherapy for Hodgkin lymphoma in 2018; since August that year breathless on exertion with chest and back pain, diagnosed with pleural effusion and heart failure, still relapsing on regular medicines, now admitted to the adult surgical centre. Chief complaint: Breathlessness on exertion with chest and back pain for seven months after chemotherapy, with repeated bouts of heart failure.

**History (as the patient gives it).**
- `hpi` — It began in August 2018 — any exertion and I'd get short of breath, with pain in my chest and back. The hospital said it was fluid around the lung and heart failure. I've been on tablets ever since, but the heart failure keeps flaring up. In November I came to Fuwai, and the scan showed a big heart with both sides pumping poorly.
- `chemo` — Hodgkin lymphoma was diagnosed at another hospital in February 2018, and chemo started on 27 February — the BEACOPP regimen, with etoposide, epirubicin, cyclophosphamide, bleomycin, vincristine and prednisone — five cycles in all, and I coped with it reasonably. After the fourth cycle a PET-CT said partial response. When the fifth was done the heart scan showed my heart was already enlarged, with an ejection fraction of 39 %; I had no chest tightness or breathlessness then, but the doctors stopped the chemo.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — Spironolactone 20 mg once a day, torasemide 40 mg once a day, and a beta-blocker 25 mg twice a day — they couldn't get it up to the target dose. The other neurohormonal-blocking drugs I couldn't tolerate, so I couldn't keep taking them.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `echo-post-chemo` Echocardiogram after chemotherapy (4 July 2018) (useful): Left atrium 43 mm, left ventricle 63 mm, right ventricle 23 mm, LVEF 39 %; all chambers enlarged. (No echocardiogram before chemotherapy, so no baseline.)
- `echo` Echocardiogram at Fuwai (November 2018) (essential): Left atrium 47 mm, left ventricle 64 mm, right atrium 53 × 49 mm, right ventricle 29 mm; TAPSE 10–12 mm; LVEF 21–29 %; reduced systolic function of both ventricles.
- `biomarkers` Heart failure and myocardial injury markers (November 2018) (essential): NT-proBNP 10,712.8 pg/mL; cardiac troponin I 0.069 ng/mL (reference ranges not reported).
- `mri` Cardiac MRI (13 February 2019) (essential): All four chambers enlarged, markedly reduced function of both ventricles, focal myocardial fibrosis.
- `biopsy` Right ventricular septal endomyocardial biopsy (15 March 2019) (essential): Interstitial myocardial fibrosis; no lymphoma involvement.
- `petct` PET-CT after four cycles of chemotherapy (useful): Response assessment: partial response.

**Diagnosis.** Dilated cardiomyopathy, most likely chemotherapy-induced (BEACOPP, including the anthracycline epirubicin); end-stage heart failure with reduced ejection fraction (LVEF 21–29 %), relapsing and intolerant of drug treatment; reduced right ventricular systolic function (TAPSE 10–12 mm); Hodgkin lymphoma in partial response after chemotherapy, with no lymphoma on myocardial biopsy.

**Operation.** Left ventricular assist device (LVAD) implantation, tricuspid annuloplasty and left atrial appendage excision — the heart (left ventricular apex, ascending aorta, tricuspid valve, left atrial appendage).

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
| 12 | The operation | Median sternotomy and pericardiotomy | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Heparinise, cannulate once the ACT is confirmed, and go on bypass | WHO Time Out before incision (valid) and Median sternotomy and pericardiotomy (valid) | checklist procedure |
| 14 | The operation | Locate the apex on TOE, sew the sewing ring and core the apex | WHO Time Out before incision (valid) and Heparinise, cannulate once the ACT is confirmed, and go on bypass (valid) | checklist procedure |
| 15 | The operation | Seat and secure the LVAD pump and inflow cannula | WHO Time Out before incision (valid) and Locate the apex on TOE, sew the sewing ring and core the apex (valid) | checklist procedure |
| 16 | The operation | Anastomose the outflow graft end-to-side to the ascending aorta | WHO Time Out before incision (valid) and Seat and secure the LVAD pump and inflow cannula (valid) | checklist procedure |
| 17 | The operation | Tricuspid annuloplasty | WHO Time Out before incision (valid) and Anastomose the outflow graft end-to-side to the ascending aorta (valid) | checklist procedure |
| 18 | The operation | Excise the left atrial appendage and close its base | WHO Time Out before incision (valid) and Tricuspid annuloplasty (valid) | checklist procedure |
| 19 | The operation | De-air, start the LVAD, set the speed on TOE and wean from bypass | WHO Time Out before incision (valid) and Excise the left atrial appendage and close its base (valid) and decision `speed-plan` answered | checklist procedure |
| 20 | The operation | Tunnel the driveline and connect the controller | WHO Time Out before incision (valid) and De-air, start the LVAD, set the speed on TOE and wean from bypass (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Tunnel the driveline and connect the controller (valid) | checklist other |
| 22 | The operation | Protamine, haemostasis, drains and chest closure | WHO Time Out before incision (valid) and Tunnel the driveline and connect the controller (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Protamine, haemostasis, drains and chest closure (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `sternotomy`, `cpb`, `apex`, `pump`, `outflow`, `tricuspid`, `laa`, `wean`, `driveline`, `closure`; the closing count comes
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

- `fluid-load` Pour in fluid whenever the pump flow drops, to 'fill the pump' — [Report] The authors credit matched volume, vasoactive drugs and LVAD speed for the absence of significant right heart failure around surgery. [Interpretation] TAPSE 10–12 mm points to little right ventricular reserve: the LVAD raises venous return, and too much fluid dilates the right ventricle and shifts the septum left, lowering pump flow further and tipping into right heart failure. Find the cause on TOE first (right heart failure, tamponade, suction or true low volume), then give small, targeted fluid and support the right heart.
- `max-speed` Turn the LVAD straight to maximum speed for maximum unloading — [Interpretation] Too high a speed empties the left ventricle and pulls the septum left, distorting the right ventricle and worsening tricuspid regurgitation; suction, ventricular arrhythmias and acute right heart failure can follow. Step the speed up under TOE, aiming for a central septum and a right ventricle that is not distending. [Simulation] The report gives neither the device nor its speed; this scene is teaching design.

## Decisions and their keys

- **`diagnosis`** — What most likely underlies his heart failure? **Key:** Anthracycline-related dilated cardiomyopathy of both ventricles
- **`plan`** — He cannot tolerate the drugs, keeps relapsing, and the lymphoma is in partial response. What does the team choose? **Key:** A durable LVAD, with the tricuspid valve and appendage dealt with too
- **`risk`** — Beyond the routine, what in this LVAD implant most needs its own plan? **Key:** Right heart failure: inotropes, inhaled NO and RV support ready
- **`speed-plan`** — About to start the LVAD and come off bypass. How is the speed set? **Key:** Start low and step up on TOE, keeping the septum central
- **`postop`** — After the LVAD, in intensive care and before discharge, what are the priorities? (Select all that apply) **Key:** Once bleeding has settled, anticoagulate to the device protocol with checks / Watch the right heart; restrict fluid, diurese with potassium, match speed and volume / Sterile driveline exit care and anchoring; teach him the signs of infection
- **`evidence`** — Looking back over his four years after the implant, what does this case best show? **Key:** A steady right heart around surgery does not rule out late failure

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 21 March 2019: LVAD implantation, tricuspid annuloplasty and left atrial appendage excision. The report records neither the approach, bypass, device model, speed nor findings; the discussion says that with volume, vasoactive drugs and LVAD speed matched around the operation, there was no significant right heart failure.
- **Post-operative course and follow-up (as reported).** After surgery he had anticoagulation, diuretics with potassium, rate control, remodelling therapy and glucose-lowering treatment, and was discharged on 18 April 2019 with regular follow-up. From November 2019 he developed generalised oedema; echo showed an enlarged, poorly contracting right ventricle (34–39 mm, TAPSE 7–9 mm) with more tricuspid regurgitation (mild-to-moderate to moderate), needing long-term fluid restriction and oral diuretics. In January 2023 a pleural effusion appeared with NT-proBNP rising from 1,464 to 10,712.8 pg/mL; Staphylococcus aureus infection and right heart dysfunction were diagnosed and improved with antimicrobials and heart failure treatment. In August 2023 he had septic shock with a rapidly enlarging abscess around the chest wound and NT-proBNP from 4,782 to 19,566 pg/mL — Streptococcus anginosus bacteraemia, wound infection and right heart dysfunction; with local debridement and dressings, antimicrobials and heart failure treatment he improved and was discharged in September 2023.

## What the report does not say

- Vital signs, examination, weight, allergies, fasting time, previous operations, family history and social history are not recorded in the report.
- Coronary assessment, the ECG and the QRS duration are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 031 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cardiac surgery on cardiopulmonary bypass module). The case is set at the assessment before the March 2019 LVAD: history, tests and diagnosis come from the report. The report records nothing of the operation: anaesthesia, bypass, each step, prophylaxis and speed setting are teaching design from usual LVAD practice and the guidance, labelled at every step; tricuspid annuloplasty needs bypass, so the case uses the bypass module. Vital signs and examination are not recorded, and monitor values are simulated. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The beta-blocker is given only as '25 mg twice daily' without a name (possibly metoprolol); the case leaves it unnamed.
- To verify: 'Seven months' in the chief complaint is this case's reckoning from onset in August 2018 to admission in March 2019.
- Source inconsistency: NT-proBNP 10,712.8 pg/mL appears both in November 2018 and in January 2023 (1,464 → 10,712.8 pg/mL) with identical values, probably a duplicated entry. The report says he had no chest tightness, breathlessness or palpitations when chemotherapy stopped, with symptoms beginning in August — consistent, but the timing is worth noting.
- DOI: `10.13455/j.cnki.cjcor.113494-20231110-0168` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 张晓倩, 王现强, 陈伊, 陈晨, 邹亮. 化疗后终末期心力衰竭接受左心室辅助装置植入术1例. 中国肿瘤临床与康复. 2024;31(1):59-63. doi:10.13455/j.cnki.cjcor.113494-20231110-0168
2. Saeed D, Feldman D, Banayosy AE, Birks E, Blume E, Cowger J, et al. The 2023 International Society for Heart and Lung Transplantation Guidelines for Mechanical Circulatory Support: a 10-year update. J Heart Lung Transplant. 2023;42(7):e1-e222.
3. 中国心室辅助装置专家共识委员会. 中国左心室辅助装置候选者术前评估与管理专家共识（2023年）. 中国循环杂志. 2023;38(8):799-814.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Wahba A, Kunst G, De Somer F, Kildahl HA, Milne B, Kjellberg G, et al. 2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery. Br J Anaesth. 2025;134(4):917-1008.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery; The 2023 ISHLT Guidelines for Mechanical Circulatory Support; 中国左心室辅助装置候选者术前评估与管理专家共识（2023年）; Clinical practice guidelines for antimicrobial prophylaxis in surgery (ASHP/IDSA/SIS/SHEA 2013).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658737/case.json --strict
npm run cc -- cases verify cmcr-1658737
npm run cc -- exec --case cmcr-1658737 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/031.json`; edit the brief, not this file.
