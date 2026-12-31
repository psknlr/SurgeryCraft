# cmcr-1655794: Breathlessness on exertion for six months, worse for twenty days · 63-year-old woman (SOP case, dataset item 089)

活动后气促6个月，加重20天

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm, bypass on standby); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 55 minutes |
| Specialty / languages | cardiology, cardiac-surgery / zh-CN + en |
| SOP module | `structural-heart` — Transcatheter structural heart intervention (经导管结构性心脏病介入); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 089 (`dataset/089_1655794_重度主动脉瓣反流伴假性狭窄患者经导管主动脉瓣置换术1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Use catheter pressures and the TOE to recognise the 'pseudostenosis' of severe aortic regurgitation
2. Judge the anchoring and coaxiality risks of TAVR for regurgitation from the CT measurements and choose a recapturable system
3. Take TAVR through the WHO checklist and the structural heart SOP in order — pacing test, release under rapid pacing, recapture when the depth is wrong
4. Set the early priorities after TAVR: conduction, access and limb perfusion, early extubation
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 63-year-old woman admitted on 31 March 2023. Six months of breathlessness on exertion with swollen legs; worse for twenty days — she cannot lie flat at night and has to sit up to breathe. Chief complaint: Breathlessness on exertion for six months, recurring and worse for twenty days.

**History (as the patient gives it).**
- `hpi` — Six months ago, for no reason I know of, I started getting out of breath whenever I did anything; both legs swelled, and I had a cough with phlegm.
- `orthopnoea` — These last twenty days it's come back worse — I'm very short of breath, I can't lie down at night, I have to sit up to breathe, and my legs are swollen.
- `negatives` — No palpitations, no chest pain, no headache and no dizziness.
- `pmh` — My blood pressure has been high for five years — it's been as high as 185 over 110, and it's never been well controlled.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I've taken both Western and Tibetan medicines for my blood pressure, but not regularly, and I can't remember exactly what they are.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `echo` Transthoracic echocardiogram (pre-operative report) (essential): Aortic valve velocity 3.1 m/s, mean gradient 21 mmHg; LVEF 32 %. Degenerative aortic valve with moderate stenosis and severe regurgitation; severe mitral and severe tricuspid regurgitation; reduced left ventricular systolic and diastolic function.
- `toe` Transoesophageal echocardiogram (report) (essential): Tricuspid aortic valve that opens well but fails to coapt; the forward flow velocity is increased.
- `cath` Left heart catheterisation and coronary angiogram (report) (essential): No significant pressure gradient from the left ventricular outflow tract to the ascending aorta; no coronary stenosis.
- `ct` CT assessment of the aortic root and access (report) (essential): Mean annular diameter about 24.3 mm; mean LVOT diameter about 27.3 mm; large sinuses of Valsalva, sinotubular junction about 22.6 mm high and 35.6 mm wide; left coronary ostium about 11.8 mm and right about 14.2 mm above the annulus; dilated ascending aorta; aortic angulation about 71°; a little calcification; a somewhat large left ventricle. Gently curving arch; tortuous thoracic and abdominal aorta without significant calcified plaque or narrowing; tortuous iliofemoral arteries on both sides without significant narrowing.
- `labs` Pre-operative laboratory tests (useful): Liver and renal function, full blood count and thyroid function essentially normal (the report gives no values).

**Diagnosis.** Severe aortic regurgitation (tricuspid degenerative valve, little calcium), with the 'moderate stenosis' derived from echo velocity a pseudostenosis; severe mitral and tricuspid regurgitation; reduced left ventricular function (LVEF 32 %), NYHA class IV; poorly controlled hypertension.

**Operation.** Transcatheter aortic valve replacement under general anaesthesia with intubation (VenusA-Pro recapturable delivery system, L29 valve) — the aortic valve (transfemoral access).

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
| 8 | Theatre: checks and anaesthesia | Supine with both groins exposed | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with both groins exposed (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Access: femoral large-bore sheath, contralateral pigtail, transvenous pacing lead, systemic heparin | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Aortic root angiogram | WHO Time Out before incision (valid) and Access: femoral large-bore sheath, contralateral pigtail, transvenous pacing lead, systemic heparin (valid) | checklist procedure |
| 14 | The operation | Test the temporary pacing: confirm capture and the fall in pressure with rapid pacing | WHO Time Out before incision (valid) and Aortic root angiogram (valid) | checklist procedure |
| 15 | The operation | Advance the VenusA-Pro delivery system over the arch and across the valve, adjusting coaxiality with a snare | WHO Time Out before incision (valid) and Test the temporary pacing: confirm capture and the fall in pressure with rapid pacing (valid) | checklist procedure |
| 16 | The operation | In the left–right cusp-overlap view, under rapid pacing, begin releasing the L29 valve slightly high; angiogram at two-thirds | WHO Time Out before incision (valid) and Advance the VenusA-Pro delivery system over the arch and across the valve, adjusting coaxiality with a snare (valid) | checklist procedure |
| 17 | The operation | Recapture and reposition; a high release 'jumps the sinus', so recapture again | WHO Time Out before incision (valid) and In the left–right cusp-overlap view, under rapid pacing, begin releasing the L29 valve slightly high; angiogram at two-thirds (valid) and decision `depth` answered | checklist procedure |
| 18 | The operation | Third positioning; full release under rapid pacing | WHO Time Out before incision (valid) and Recapture and reposition; a high release 'jumps the sinus', so recapture again (valid) | checklist procedure |
| 19 | The operation | Assess the valve by angiography and echo — position, function, paravalvular leak — and check the coronaries and conduction | WHO Time Out before incision (valid) and Third positioning; full release under rapid pacing (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Assess the valve by angiography and echo — position, function, paravalvular leak — and check the coronaries and conduction (valid) | checklist other |
| 21 | The operation | Withdraw the system, close the femoral puncture and check the leg's circulation | WHO Time Out before incision (valid) and Assess the valve by angiography and echo — position, function, paravalvular leak — and check the coronaries and conduction (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the system, close the femoral puncture and check the leg's circulation (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `root-angiogram`, `pacing-test`, `cross`, `first-release`, `recapture`, `final-release`, `assessment`, `closure`; the closing count comes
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

- `release-without-pacing` Release the valve on the beating heart without rapid pacing — [Interpretation] With regurgitation, little calcium and an outflow tract wider than the annulus, anchoring is already poor: without rapid pacing a vigorous beat and the regurgitant jet can push the half-released valve into the ventricle or out into the aorta (migration, embolisation). Test capture first and release during rapid pacing with the pulse pressure gone. [Report] Rapid pacing is described for the first release only; the authors rate the risk of slipping as fairly high.
- `commit-despite-depth` Complete the release although the depth at two-thirds is wrong — [Interpretation] Once fully released the valve cannot be recaptured: at the wrong depth on a poorly anchoring regurgitant annulus it may migrate, leak around its edge or compress the conduction system. A recapturable system exists for exactly this moment — recapture and reposition. [Report] Here the angiogram at two-thirds release showed the wrong depth, and the valve was recaptured twice before it was fully released.

## Decisions and their keys

- **`diagnosis`** — What exactly is wrong with her aortic valve? **Key:** Severe regurgitation; the high velocity is from stroke volume — a pseudostenosis
- **`plan`** — After the multidisciplinary discussions, which treatment does she have? **Key:** Heart-team transfemoral TAVR with a recapturable self-expanding valve
- **`risk`** — Beyond the routine, which technical risk of this TAVR most needs its own plan? **Key:** Poor anchoring: little calcium and an outflow tract wider than the annulus
- **`depth`** — At two-thirds release the angiogram shows the depth is slightly off. What now? **Key:** Recapture the valve and reposition before releasing again
- **`postop`** — In the first 24 hours in intensive care after TAVR, what are the priorities? (Select all that apply) **Key:** Continuous ECG, watching for new heart block / Check the femoral puncture and the leg's circulation / Extubate early once she is awake and stable
- **`evidence`** — What does this one case show? **Key:** Recapturable TAVR worked short term in one selected patient with severe regurgitation

## The reported course (opened in the review phase)

- **Operation record (as reported).** After several multidisciplinary meetings and discussion with the patient and family, TAVR was done under general anaesthesia with intubation. The root angiogram showed marked regurgitation filling the whole ventricle, with reasonable leaflet movement. The VenusA-Pro delivery system crossed the arch smoothly and the valve with slight snare traction to adjust its axis. In the left–right cusp-overlap view, under rapid pacing from a temporary pacemaker, the L29 valve was released slightly higher than standard, with traction at the right moments. At two-thirds release the implant depth was slightly unsatisfactory and the valve was recaptured once; repositioned and released high, it jumped the sinus and was recaptured again; at the third positioning it was fully released in a good position. Angiography showed essentially no paravalvular leak, and contrast echo showed the valve working well with no paravalvular leak and no gradient.
- **Post-operative course and follow-up (as reported).** Observed and supported in intensive care with stable vital signs; extubated about two hours after the procedure once awake; symptoms much improved. Echo at one week: forward aortic velocity 2.0 m/s, the prosthesis working well with no significant paravalvular leak; the mitral valve opening freely with mild regurgitation. She recovered well and went home with much better cardiac function.

## What the report does not say

- Allergies, fasting time, family history and smoking or alcohol are not recorded; no examination finding or vital sign is recorded.
- The access and its closure, heparin and ACT, fluoroscopy time, contrast volume, conduction and antibiotic prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 089 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the transcatheter structural heart intervention module). The report records no examination or vital signs, so the simulation has no examination items. The access and its closure, heparin, the pacing test, the coronary and conduction checks after release, the position and prophylaxis are teaching design based on the structural heart SOP and the guidance; 'the delivery system crossed the arch' implies a retrograde transfemoral route. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: '跳窦' ('jumping the sinus') is read as the valve springing upwards out of position on a high release; the access is not stated as transfemoral in so many words — please check.
- Source inconsistency: The conflict-of-interest statement names the valve 'Venus Apro®' while the text says 'VenusA-Pro®'; the simulation uses the text's spelling.
- DOI: `10.3969/j.issn.1007-9688.2024.02.17` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 普布扎西, 格桑卓玛, 尼玛多吉, 普布央金, 次仁罗布, 田静茹, 等. 重度主动脉瓣反流伴假性狭窄患者经导管主动脉瓣置换术1例——西藏自治区首例. 岭南心血管病杂志. 2024;30(2):219-221. doi:10.3969/j.issn.1007-9688.2024.02.17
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
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655794/case.json --strict
npm run cc -- cases verify cmcr-1655794
npm run cc -- exec --case cmcr-1655794 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/089.json`; edit the brief, not this file.
