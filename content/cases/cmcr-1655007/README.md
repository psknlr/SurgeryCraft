# cmcr-1655007: Sudden chest tightness, breathlessness and coma during treatment for lung cancer · 49-year-old woman (SOP case, dataset item 105)

肺癌术后放化疗中，突发胸闷憋气、昏迷

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 45 minutes |
| Specialty / languages | radiology / zh-CN + en |
| SOP module | `endovascular` — Endovascular intervention (血管腔内介入); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 105 (`dataset/105_1655007_支架植入结合低剂量白蛋白紫杉醇治疗小细胞肺癌合并肺动脉狭窄1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise pulmonary artery stenosis from mediastinal tumour compression on the history and CT, and tell it from pulmonary embolism
2. Explain why emergency endovascular stenting beats surgery or upfront oncological treatment here
3. Take the procedure through the WHO checklist and the endovascular SOP — define the stenosis before stenting and post-dilate in measure
4. Set the post-operative priorities: oxygenation and weaning, reperfusion oedema, follow-up imaging and multidisciplinary care
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 49-year-old woman admitted as an emergency on 10 September 2023. Small-cell lung cancer; chest tightness and breathlessness since 2 September, today suddenly and persistently worse and comatose, saturations below 80 % and as low as 60 %. Intubated during resuscitation and transferred to interventional vascular surgery. Chief complaint: Chest tightness and breathlessness for eight days, suddenly worse with loss of consciousness.

**History (as the companion gives it).**
- `hpi` — From 2 September she said her chest felt tight and she couldn't get her breath; a CT said lymph nodes in the middle of the chest had grown and were pressing on the lung artery. Today it suddenly got worse and didn't ease — she got more and more breathless and then I couldn't wake her, so we rushed to the emergency department.
- `cancer` — Two and a half years ago they found small-cell cancer in the left lung. She had two courses of chemotherapy first (etoposide and lobaplatin), then a keyhole operation under general anaesthetic to take out the lower lobe of the left lung — the pathology was small-cell cancer. Then six more courses of chemotherapy, radiotherapy to the chest and the brain, and after that anlotinib tablets. In April the CT showed it had progressed, so she had three cycles of etoposide, nedaplatin and envafolimab, and her bone marrow was badly suppressed during that — it took treatment to recover.
- `pmh` — Apart from the lung cancer she's always been healthy.
- `psh` — Two and a half years ago she had keyhole surgery under general anaesthetic to remove the lower lobe of her left lung for the cancer — it went smoothly.
- `medications` — I couldn't tell you what she takes — I don't remember the names. *(unrecorded: the companion cannot say)*
- `allergies` — Whether she is allergic to any medicine — I honestly couldn't say. *(unrecorded: the companion cannot say)*
- `fasting` — When she last ate or drank — I don't remember exactly. *(unrecorded: the companion cannot say)*
- `family` — I don't really know about illness in the family. *(unrecorded: the companion cannot say)*
- `social` — Smoking and drinking... I couldn't say for her. *(unrecorded: the companion cannot say)*

**Examination.**
- `general` General state: consciousness and oxygen saturation (emergency record): Comatose on arrival in the emergency department; before intubation the saturation fell below 80 %, to as low as 60 %.

**Records (available from the start).**
- `ct` Chest CT (2 September 2023) (essential): Enlarged mediastinal lymph nodes compressing the pulmonary artery, with severe stenosis of the right pulmonary artery — only 2 mm across; clinical stage TxN3M0.
- `ctpa` Emergency CT pulmonary angiogram with reconstruction (essential): Severe pulmonary artery stenosis.
- `oncology-record` Oncology treatment record (essential): Left lung small-cell carcinoma diagnosed about 2½ years ago (T3N1M0); two courses of neoadjuvant etoposide and lobaplatin, VATS left lower lobectomy under general anaesthesia — pathology small-cell carcinoma; then six courses of etoposide and lobaplatin, chest and cranial radiotherapy and oral anlotinib. CT on 3 April 2023 showed progression: three cycles of etoposide, nedaplatin and envafolimab, with grade IV myelosuppression that recovered with supportive care. (Recent blood counts and coagulation are not recorded.)
- `ed-record` Emergency resuscitation record (useful): 10 September 2023: sudden, persistent, worsening chest tightness and breathlessness; comatose on arrival; saturation below 80 % (normal 95–100 %), lowest 60 %. Resuscitated and intubated, then transferred urgently to the interventional vascular surgery centre.

**Diagnosis.** Severe stenosis (> 95 %) of the right main pulmonary artery from compression by mediastinal nodal metastases of small-cell lung cancer, with acute hypoxaemic respiratory failure and coma (intubated); mild proximal stenosis of the left main pulmonary artery.

**Operation.** Right pulmonary artery stenting via the right femoral vein under general anaesthesia (BD-Venovo 14 × 60 mm) with high-pressure balloon post-dilatation — the right main pulmonary artery (right femoral venous access).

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
| 8 | Theatre: checks and anaesthesia | Supine, both groins prepared and draped | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, both groins prepared and draped (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) | checklist consult |
| 11 | The operation | Puncture the right femoral vein and place an 8F sheath | WHO Time Out before incision (valid) | checklist procedure |
| 12 | The operation | Hydrophilic wire and 5F pigtail to the main pulmonary artery under DSA; pulmonary angiogram | WHO Time Out before incision (valid) and Puncture the right femoral vein and place an 8F sheath (valid) | checklist procedure |
| 13 | The operation | Exchange for a 5F Cobra catheter across the right pulmonary artery stenosis and define its extent | WHO Time Out before incision (valid) and Hydrophilic wire and 5F pigtail to the main pulmonary artery under DSA; pulmonary angiogram (valid) | checklist procedure |
| 14 | The operation | Place a BD-Venovo stent (14 × 60 mm) across the stenosis | WHO Time Out before incision (valid) and Exchange for a 5F Cobra catheter across the right pulmonary artery stenosis and define its extent (valid) | checklist procedure |
| 15 | The operation | Exchange for the 5F pigtail and repeat the angiogram | WHO Time Out before incision (valid) and Place a BD-Venovo stent (14 × 60 mm) across the stenosis (valid) | checklist procedure |
| 16 | The operation | Dilate the mid-stent narrowing with a 12 × 80 mm high-pressure balloon | WHO Time Out before incision (valid) and Exchange for the 5F pigtail and repeat the angiogram (valid) and decision `residual-plan` answered | checklist procedure |
| 17 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Dilate the mid-stent narrowing with a 12 × 80 mm high-pressure balloon (valid) | checklist other |
| 18 | The operation | Remove the wires, catheters and sheath; pressure dressing with gauze and an elastic bandage | WHO Time Out before incision (valid) and Dilate the mid-stent narrowing with a 12 × 80 mm high-pressure balloon (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 19 | The operation | WHO Sign Out before the patient leaves theatre | Remove the wires, catheters and sheath; pressure dressing with gauze and an elastic bandage (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 20 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 21 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `femoral-access`, `pa-angio`, `cross`, `stent`, `check-angio`, `post-dilate`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** contrast allergy and renal function checked, anticoagulation plan, catheters, stents or embolic material on site, lead protection.
- **Time Out:** access and target vessel, device sizes, heparin and ACT monitoring plan confirmed; radiation protection on.
- **Sign Out:** final angiographic result, fluoroscopy time and dose, contrast volume recorded; access haemostasis and distal perfusion checked.
- **Counted items:** guidewires, sheaths, balloon or stent delivery systems, sharps and swabs
- **Teaching point:** Endovascular SOP: contrast allergy and renal function checked beforehand; wires and catheters moved under fluoroscopy and every device in and out counted; completion angiography with dose and contrast volume recorded before the end.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `oversize-balloon` Go up to a bigger balloon at high pressure to abolish the residual stenosis — [Report] After mediastinal radiotherapy and surgery her mediastinum is scarred and the vessel wall poor; the authors stress avoiding reperfusion injury; they stopped at a 30 % residual, and two days later her saturation was 95–100 % on air. [Interpretation] Over-dilatation can tear the pulmonary artery, with bleeding into the chest that is very hard to control, and a sudden flood into the long-compressed right lung can cause oedema.
- `blind-stent` Deploy the stent without first defining the stenosis on angiography — [Interpretation] Without the length and the two ends of the stenosis, the stent may miss part of it, jut into the main pulmonary artery and compromise the left, or cover the upper-lobe branch; in a critically ill patient a redo costs time and safety. [Report] The operators defined the stenosis through the Cobra catheter before they released the stent.

## Decisions and their keys

- **`diagnosis`** — What has caused her acute hypoxaemia and coma? **Key:** Right pulmonary artery compressed by mediastinal nodal metastases
- **`plan`** — How do you relieve the stenosis now? **Key:** Emergency right pulmonary artery stent under general anaesthesia
- **`risk`** — Beyond the routine, what in this procedure most needs its own plan? **Key:** Rupture and reperfusion injury: an irradiated vessel wall
- **`residual-plan`** — After deployment the angiogram shows a 50 % residual narrowing in the middle of the stent. What now? **Key:** Measured high-pressure balloon post-dilatation
- **`postop`** — In the first 48 hours after the procedure, what are the priorities? (Select all that apply) **Key:** Watch saturation and blood gases, and assess for extubation / Watch for reperfusion oedema in the right lung / Repeat the CT pulmonary angiogram and take her to the multidisciplinary team for further cancer treatment
- **`evidence`** — What does this one case show? **Key:** In one patient a stent quickly relieved malignant compression — not a general rule

## The reported course (opened in the review phase)

- **Operation record (as reported).** The same day, under general anaesthesia, percutaneous right pulmonary artery stenting: supine, both groins prepared and draped, the right femoral vein punctured and an 8F sheath (Terumo) placed; under DSA a hydrophilic wire and 5F pigtail went to the main pulmonary artery. The angiogram showed more than 95 % narrowing of the right main pulmonary artery and mild proximal narrowing of the left. A 5F Cobra catheter (Cordis) crossed the right stenosis, its extent was defined and a BD-Venovo stent (14 × 60 mm) deployed; the pigtail angiogram showed a 50 % residual narrowing mid-stent, which a 12 × 80 mm high-pressure balloon (12 atm, 5 s) reduced to 30 %. The wires and catheters were removed and the site dressed with gauze under an elastic pressure bandage.
- **Pathology report (as reported).** No specimen from this procedure. Earlier pathology (left lower lobe): small-cell carcinoma.
- **Post-operative course and follow-up (as reported).** Two days later, lying flat and breathing air, her saturation was 95–100 %, the blood gas showed no respiratory failure or acid–base disturbance, she had no chest tightness or breathlessness and was much brighter; a CT pulmonary angiogram (day 3) showed the stent well placed with good, defect-free filling of the right pulmonary artery. Given several lines of treatment, resistance to anlotinib and to chemo-immunotherapy and a performance status too poor for full-dose chemotherapy, the multidisciplinary team chose low-dose nab-paclitaxel 60 mg/m² (days 1, 4 and 7). She is stable without significant side effects; the discussion records survival beyond six months.

## What the report does not say

- Allergies (including to contrast), current medicines, fasting time, family history and smoking or alcohol are not recorded in the report.
- Renal function, recent counts and coagulation, heparin and ACT, and the post-procedure antithrombotic plan are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 105 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the endovascular intervention module). She is intubated and comatose, so a relative gives the history and consents; the report mentions no family, and making him her husband is teaching design. The report records no antibiotic; the simulation treats percutaneous endovascular stenting as not needing routine prophylaxis (teaching design). Her consciousness and saturation on arrival are used as the examination record; no baseline vital signs are recorded. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The scanned numbers (right pulmonary artery 2 mm, saturation below 80 % and as low as 60 %, the 8F sheath, 5F catheters, the 14 × 60 mm stent, 50 % and 30 % residuals, the 12 × 80 mm balloon at 12 atm for 5 s, 95–100 % afterwards, nab-paclitaxel 60 mg/m²) were checked against the page images. The schedule is printed as 'd1, d4, d7' and quoted as printed.
- Source inconsistency: The text reports a follow-up CT pulmonary angiogram without a date (after the day-2 description), while the Figure 1 legend says 'CT on day 3'; the simulation uses day 3.
- Source inconsistency: The discussion says her survival is now beyond six months, but the stent was placed on 10 September 2023 and the paper received on 20 November 2023, about ten weeks later; the starting point is unclear (it may have been updated in revision).
- Source inconsistency: The text places the stent and then uses the balloon; the legend of Figure 1④ says 'balloon dilatation, stent released', the other way round. The simulation follows the text.
- DOI: `10.3969/j.issn.1008-794X.2024.11.019` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 季硕超, 崔新江, 孙源慧, 王鹏, 于志军. 支架植入结合低剂量白蛋白紫杉醇治疗小细胞肺癌合并肺动脉狭窄1例. 介入放射学杂志. 2024;33(11):1252-1254. doi:10.3969/j.issn.1008-794X.2024.11.019
2. Gupta J, Patel R, Patel N, Wynne D, Ghasemi-Rad M. Pulmonary artery stenting in cancer patients: a single-center experience. Radiol Case Rep. 2024;19(11):5370-5375.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ACR Manual on Contrast Media (2025 edition or later; online manual, updated continuously).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655007/case.json --strict
npm run cc -- cases verify cmcr-1655007
npm run cc -- exec --case cmcr-1655007 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/105.json`; edit the brief, not this file.
