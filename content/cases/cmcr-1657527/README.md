# cmcr-1657527: Over twenty years of breathlessness on exertion, worse for a month · 53-year-old woman (SOP case, dataset item 053)

反复活动后气促二十余年，加重1个月

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 45 minutes |
| Specialty / languages | cardiology / zh-CN + en |
| SOP module | `endovascular` — Endovascular intervention (血管腔内介入); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 053 (`dataset/053_1657527_危重肺动脉高压右心衰竭患者D-shant心房分流器植入1例报道及文献复习.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Confirm idiopathic PAH from catheter and echo findings and recognise high-risk right heart failure
2. Explain the palliative role of an atrial shunt when triple therapy fails and transplant is unavailable
3. Plan awake local anaesthesia and uninterrupted targeted therapy for a patient in right heart failure
4. Size the shunt opening by SpO₂ on air, the interatrial gradient and symptoms
5. Plan oxygen, drugs and follow-up after shunt implantation

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 53-year-old woman admitted on 28 November 2021 with over twenty years of breathlessness on exertion, worse for a month; previous fainting, and long-term medication since a diagnosis made elsewhere in 2014. On admission she could not complete a six-minute walk test. Chief complaint: Recurrent breathlessness on exertion for over twenty years, worse for one month.

**History (as the patient gives it).**
- `hpi` — I've been breathless whenever I exert myself for over twenty years. Since February this year it's worse — the slightest effort and I'm short of breath, I wake at night gasping, and my legs keep swelling. This month it's got worse again; when I came in I couldn't even manage the six-minute walk.
- `syncope` — Yes, I have fainted before. I can't remember exactly how often or when.
- `pmh` — In October 2014 I had a right heart catheter, an acute vasodilator test and a pulmonary angiogram at another hospital, and was diagnosed with severe idiopathic pulmonary arterial hypertension.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — Before, I took beraprost, tadalafil and ambrisentan on and off. In April this year treprostinil was added — triple targeted therapy, they called it — but I've still got worse.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `rhc-2014` Outside right heart catheterisation, vasodilator test and pulmonary angiogram (October 2014) (essential): Pulmonary artery pressure 114/53/75 mmHg, wedge pressure 16/17/11 mmHg, cardiac output 4.27 L/min, total pulmonary resistance 14.99 Wood units, pulmonary artery saturation 61 %; no stenosis or occlusion on the pulmonary angiogram. Diagnosis: severe idiopathic PAH. The vasodilator test result is not stated. NT-proBNP later reached 5905 pg/ml.
- `echo` Admission echocardiogram (essential): Enlarged right atrium and ventricle; TAPSE about 12 mm, estimated RV ejection fraction 34 %, RV fractional area change 30 %, smoke-like echo in the right heart; pulmonary artery 46 mm; severe tricuspid regurgitation (peak 5.5 m/s, gradient 120 mmHg), estimated PA systolic pressure 137 mmHg. LV end-diastolic diameter 37 mm, LV ejection fraction 69 %; LA 34 mm and RA 76 mm long-axis; a small pericardial effusion; IVC 30 mm.
- `labs` NT-proBNP and pulse oximetry (admission) (useful): NT-proBNP 6386 pg/ml (6386.9 in Table 2); pulse oximetry 90 % on room air; non-invasive cardiac index 3.2 L/(min·m²).
- `assessment` Admission assessment and treatment discussion (essential): WHO functional class IV since February 2021; treprostinil added in April 2021 as triple targeted therapy. She could not complete a six-minute walk on admission. Severe idiopathic PAH, WHO FC IV, high-risk group; heart failure still worsening on triple therapy, no prospect of lung transplantation in the short term, and an indication for an atrial shunt device.

**Diagnosis.** Severe, high-risk idiopathic pulmonary arterial hypertension with right heart failure, WHO functional class IV, still progressing on triple targeted therapy.

**Operation.** Right heart catheterisation, balloon atrial septostomy and D-Shant atrial shunt implantation under local anaesthesia — the fossa ovalis of the atrial septum (right femoral vein access).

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
| 8 | Theatre: checks and anaesthesia | Supine | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Local infiltration over the right groin | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Pass a 6F MPA2 catheter from the right femoral vein to the pulmonary artery and measure right-heart pressures and saturations | WHO Time Out before incision (valid) and Local infiltration over the right groin (valid) | checklist procedure |
| 14 | The operation | Puncture the atrial septum once echo confirms the fossa ovalis | WHO Time Out before incision (valid) and Pass a 6F MPA2 catheter from the right femoral vein to the pulmonary artery and measure right-heart pressures and saturations (valid) | checklist procedure |
| 15 | The operation | Give heparin, place a 260 cm stiff wire in the left atrium, pass the 10F delivery sheath across and pull it back to the right atrium to watch | WHO Time Out before incision (valid) and Puncture the atrial septum once echo confirms the fossa ovalis (valid) | checklist procedure |
| 16 | The operation | Dilate the septum with a 6 mm × 4 cm high-pressure peripheral balloon for 30 seconds | WHO Time Out before incision (valid) and Give heparin, place a 260 cm stiff wire in the left atrium, pass the 10F delivery sheath across and pull it back to the right atrium to watch (valid) | checklist procedure |
| 17 | The operation | Implant and release the D-Shant atrial shunt | WHO Time Out before incision (valid) and Dilate the septum with a 6 mm × 4 cm high-pressure peripheral balloon for 30 seconds (valid) and decision `shunt-size` answered | checklist procedure |
| 18 | The operation | Repeat the haemodynamics and confirm the shunt on echo after release | WHO Time Out before incision (valid) and Implant and release the D-Shant atrial shunt (valid) | checklist procedure |
| 19 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Repeat the haemodynamics and confirm the shunt on echo after release (valid) | checklist other |
| 20 | The operation | Withdraw the delivery system, compress the right groin and apply a pressure bandage | WHO Time Out before incision (valid) and Repeat the haemodynamics and confirm the shunt on echo after release (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 21 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the delivery system, compress the right groin and apply a pressure bandage (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 22 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 23 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `local-anaesthesia`, `rhc`, `transseptal`, `sheath-test`, `bas`, `implant`, `post-measure`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** contrast allergy and renal function checked, anticoagulation plan, catheters, stents or embolic material on site, lead protection.
- **Time Out:** access and target vessel, device sizes, heparin and ACT monitoring plan confirmed; radiation protection on.
- **Sign Out:** final angiographic result, fluoroscopy time and dose, contrast volume recorded; access haemostasis and distal perfusion checked.
- **Counted items:** wires, catheters, the transseptal needle and sheaths, the balloon, the shunt and its delivery system (counted in and out)
- **Teaching point:** Endovascular SOP: contrast allergy and renal function checked beforehand; wires and catheters moved under fluoroscopy and every device in and out counted; completion angiography with dose and contrast volume recorded before the end.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `deep-sedation` Give a large sedative bolus to keep her still — [Interpretation] In severe PAH with right heart failure, sedation-induced hypotension and hypoventilation (CO₂ retention raising pulmonary resistance) can tip the right ventricle into sudden failure and collapse; and she needs to stay awake to report tightness or dizziness. [Report] The procedure was done under local anaesthesia, and her symptoms helped to set the size of the shunt.
- `blind-puncture` Puncture the septum without echo confirming the fossa ovalis — [Report] The authors warn that in these patients the huge right atrium and rotated heart make tamponade a risk of septal puncture, and that ECMO and surgical back-up should be ready; here the right atrium measured 76 mm, and transthoracic echo confirmed the fossa ovalis before the puncture. [Interpretation] A blind needle can enter the aortic root or the back wall of the atrium, which can be fatal in right heart failure; see the tip tent the fossa before advancing, and look at the pericardium straight after.

## Decisions and their keys

- **`diagnosis`** — What is her main problem now? **Key:** Idiopathic PAH with right heart failure
- **`plan`** — She is still worsening on triple therapy. What next? **Key:** A restrictive atrial shunt on top of the drugs
- **`risk`** — For this shunt implantation, what most needs its own plan beforehand? **Key:** Awake under local; widen while watching SpO₂
- **`shunt-size`** — After ballooning, SpO₂ on air dipped to 83 % and has steadied, the jet is about 4 mm, and she has no tightness or dizziness. Which opening? **Key:** Cautiously choose the 4 mm opening
- **`postop`** — What are the post-procedure priorities? (Select all that apply) **Key:** Continuous oxygen; watch SpO₂ and symptoms / Continue triple therapy; repeat NT-proBNP and echo / Watch the groin puncture and the leg
- **`evidence`** — What does this one case show? **Key:** One case: the shunt eased symptoms, raised output

## The reported course (opened in the review phase)

- **Operation record (as reported).** 30 November 2021, local anaesthesia. A 6F MPA2 catheter via the right femoral vein to the pulmonary artery for pressures and saturations. An 8.5F transseptal sheath and needle went up to the SVC, pointed left and posterior, drawn back to the drop, and after echo confirmed the fossa ovalis the septum was punctured. A pre-shaped 260 cm stiff wire into the LA; the 10F (4.3 mm OD) delivery sheath in the LA then pulled back to the RA — SpO₂ 85 %, no symptoms. A 6 mm × 4 cm high-pressure balloon across the septum for 30 seconds: a 4 mm jet, SpO₂ on air down to 83 % then steady. A 4 mm-opening shunt (WKASD 16-4 mm) was chosen cautiously and set across the septum; push-pull stable, 4 mm flow on echo and contrast, gradient 4 mmHg, SpO₂ above 85 %, no symptoms — released. The right groin was compressed and bandaged. Before and after: cardiac output 4.2 and 4.9 L/min, PA 122/74/84 and 132/67/88 mmHg, PVR 1840 and 1513 dyn·s·cm⁻⁵, SpO₂ 90 % and 86 %.
- **Post-operative course and follow-up (as reported).** That night she slept flat without paroxysmal nocturnal dyspnoea; her chest tightness, breathlessness and pounding heartbeat were much better and her appetite improved; she walked 40 m the next day. On oxygen (FiO₂ 33 %) SpO₂ was 86–88 %, on air 80–85 %. Table 2: next day WHO IV, NT-proBNP 9380 pg/ml, SpO₂ 84 %, CI 3.7; at one week up and walking, WHO III–IV, 6MWD 40 m, NT-proBNP 4639, SpO₂ 86 %, CI 3.8; at 22 months walking 10 m, sleeping flat, WHO III–IV, NT-proBNP 5320, SpO₂ 82 %, CI 3.7, no oedema, still on triple therapy. Table 3 at 22 months: LV ejection fraction 85 %, RA 94 mm, TAPSE 12 mm, RV ejection fraction 32 %, estimated PA systolic pressure 140 mmHg, a moderate pericardial effusion, IVC 34 mm.

## What the report does not say

- Weight, height, temperature, respiratory rate and examination findings are not recorded.
- Allergies, surgical, family and social history, anticoagulant use and fasting time are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 053 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the endovascular intervention module). The module was changed from the suggested structural-heart to endovascular: that module's valve sizing, rapid-pacing test, paravalvular leak check and valve-disease guidelines apply only to transcatheter valve procedures, whereas this is a transseptal shunt under local; the endovascular module's contrast and renal checks, access and device sizes, heparin, fluoroscopy dose and access haemostasis fit. Antibiotic prophylaxis, position, sedation strategy, the anticoagulation check and VTE prophylaxis are teaching design based on the guidance; access, puncture, balloon, device and the sizing process are as reported. The baseline vital signs are Table 1's pre-implant values. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The drug is printed as '他达那非'; treated as tadalafil (他达拉非).
- To verify: OCR checks: admission and procedure dates read 28 and 30 November 2021 on the page image; author names checked against the image.
- To verify: Table 3 gives an LV transverse diameter of 68 mm, larger than the RV's; kept as printed.
- Source inconsistency: The 2014 wedge pressure '16/17/11 mmHg' lists its values in an odd order.
- Source inconsistency: The discussion suggests the shunt may prolong survival, yet at 22 months the six-minute walk was 10 m, the estimated PA systolic pressure 140 mmHg and the pericardial effusion had grown to moderate.
- Source inconsistency: The discussion first gives the limit for septostomy as a mean right atrial pressure above 20 mmHg with SpO₂ below 80 %, then as above 20 mmHg with SpO₂ below 85 %; the authors also suggest the device may 'break this contraindication'.
- DOI: `10.3969/j.issn.1004-8812.2024.08.010` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 肖书娜, 高文洁, 尚小珂, 张长东, 钟禹成, 智莹, 等. 危重肺动脉高压右心衰竭患者D-shant心房分流器植入1例报道及文献复习. 中国介入心脏病学杂志. 2024;32(8):472-477. doi:10.3969/j.issn.1004-8812.2024.08.010
2. Humbert M, Kovacs G, Hoeper MM, Badagliacca R, Berger RMF, Brida M, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension. Eur Heart J. 2022;43(38):3618-3731.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ACR Manual on Contrast Media (2025 edition or later; online manual, updated continuously); 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension (the recommendation tables were read, not the whole document).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657527/case.json --strict
npm run cc -- cases verify cmcr-1657527
npm run cc -- exec --case cmcr-1657527 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/053.json`; edit the brief, not this file.
