# cmcr-1665191: On-and-off upper abdominal pain for a month · 61-year-old woman (SOP case, dataset item 009)

间断上腹痛1个月

| Case card | Value |
|---|---|
| Setting / facility | An integrated theatre with an endoscopy stack; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | gastroenterology / zh-CN + en |
| SOP module | `gi-endoscopy` — Therapeutic GI endoscopy (ESD/EMR) (消化内镜治疗（ESD/EMR）); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 009 (`dataset/009_1665191_浆膜下注射辅助内镜切除胃固有肌层肿瘤1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a gastric submucosal tumour of the muscularis propria from gastroscopy and EUS, and explain why images alone do not separate a GIST from a leiomyoma
2. Choose endoscopic resection or surveillance for a muscularis propria tumour of 2 cm or less by the consensus, with a perforation plan
3. Take the procedure through the WHO checklist and the endoscopic SOP — CO₂, mark, lift, incise, dissect, close the bed and orient the specimen
4. Set the priorities after a deep endoscopic resection — delayed perforation and bleeding, and a staged return to eating
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 61-year-old woman admitted under gastroenterology. A month of intermittent dull pain and bloating below the breastbone; a gastroscopy and endoscopic ultrasound have been done and she is admitted for further management. Chief complaint: Intermittent abdominal pain for one month.

**History (as the patient gives it).**
- `hpi` — It started a month ago, mostly here under my breastbone — a dull ache that comes and goes, it doesn't spread anywhere, and my tummy feels bloated.
- `upper-gi` — None of those: no acid, no heartburn, no sickness or vomiting, no fever, and my skin and eyes aren't yellow.
- `pmh` — I had TB of the lungs as a child, and it was cured. A year ago another hospital found womb-lining cancer. No high blood pressure, heart disease or diabetes.
- `psh` — A year ago another hospital took out my womb for the cancer; afterwards I had chemotherapy 5 times and radiotherapy over 20 times — I can't tell you the details.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — I'm not allergic to any medicines.
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — No inherited or congenital illness in the family, and no infectious disease.
- `social` — I don't smoke or drink. I'm married and my husband is well. I was born in Xi'an.

**Examination.**
- `general` General appearance: Alert and in good spirits.
- `chest` Auscultate the lungs: Breath sounds clear in both lungs; no crackles or wheezes.
- `heart` Auscultate the heart: Heart rate 78/min, regular; no murmurs in any valve area.
- `abdomen` Palpate and auscultate the abdomen: Soft, non-tender abdomen; bowel sounds 4/min.
- `legs` Check the legs for oedema: No oedema of the legs.

**Records (available from the start).**
- `bloods` Admission blood and laboratory tests (useful): Blood count, urine and stool tests, coagulation, infection screen, thyroid function, liver function and electrolytes all normal (the report gives no values).
- `gastroscopy` Gastroscopy report (essential): A submucosal bulge on the posterior side of the gastric fundus, about 1.5 cm across, smooth-surfaced and mobile when touched. Endoscopic diagnosis: fundal submucosal lesion (GIST? EUS advised).
- `eus` Endoscopic ultrasound (EUS) report (essential): Fundal submucosal lesion, hypoechoic, thought to arise from the muscularis propria — GIST?
- `ct` Upper abdominal CT (report) (essential): Calcified foci in the medial segment of the left lobe and the anterior segment of the right lobe of the liver; a pseudolesion beside the falciform ligament; chronic cholecystitis; spleen and pancreas unremarkable.
- `breath-test` ¹³C urea breath test (useful): Negative.
- `chest-xray` Chest radiograph (report) (useful): Changes in both lower zones, thought to be inflammatory.

**Diagnosis.** A submucosal tumour on the posterior side of the gastric fundus (about 1.5 cm), arising from the muscularis propria on EUS; a gastrointestinal stromal tumour was suspected before resection.

**Operation.** Endoscopic resection of the fundal muscularis propria tumour under general anaesthesia: endoscopic subserosal dissection assisted by needle-less subserosal injection, with clip closure — the submucosal tumour on the posterior side of the gastric fundus (about 1.5 cm, from the muscularis propria).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified fasting time as unknown and record the precautions | asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 8 | Theatre: checks and anaesthesia | Left lateral position | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Left lateral position (valid) | checklist consult |
| 10 | The operation | Mark around the lesion under CO₂ insufflation | WHO Time Out before incision (valid) | checklist procedure |
| 11 | The operation | Submucosal injection of methylene blue in saline 0.3 cm outside the marks | WHO Time Out before incision (valid) and Mark around the lesion under CO₂ insufflation (valid) | checklist procedure |
| 12 | The operation | Incise the mucosa outside the marks with the DUAL knife and open the submucosa fully | WHO Time Out before incision (valid) and Submucosal injection of methylene blue in saline 0.3 cm outside the marks (valid) | checklist procedure |
| 13 | The operation | Clip-and-floss traction on the anal side of the lesion | WHO Time Out before incision (valid) and Incise the mucosa outside the marks with the DUAL knife and open the submucosa fully (valid) | checklist procedure |
| 14 | The operation | Divide the muscularis propria layer by layer to expose the tumour | WHO Time Out before incision (valid) and Clip-and-floss traction on the anal side of the lesion (valid) | checklist procedure |
| 15 | The operation | Needle-less injection: sheath against the serosa, pressurised injection to open a subserosal space | WHO Time Out before incision (valid) and Divide the muscularis propria layer by layer to expose the tumour (valid) and decision `serosa-plan` answered | checklist procedure |
| 16 | The operation | Dissect the subserosal layer with the DUAL knife, remove the tumour en bloc and retrieve it | WHO Time Out before incision (valid) and Needle-less injection: sheath against the serosa, pressurised injection to open a subserosal space (valid) | checklist procedure |
| 17 | The operation | Label and send the specimen (read back aloud) | Dissect the subserosal layer with the DUAL knife, remove the tumour en bloc and retrieve it (valid) | checklist other |
| 18 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Dissect the subserosal layer with the DUAL knife, remove the tumour en bloc and retrieve it (valid) | checklist other |
| 19 | The operation | Inspect the bed and close it with clips | WHO Time Out before incision (valid) and Dissect the subserosal layer with the DUAL knife, remove the tumour en bloc and retrieve it (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 20 | The operation | WHO Sign Out before the patient leaves theatre | Inspect the bed and close it with clips (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 21 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 22 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `marking`, `lift`, `incision`, `traction`, `mp-incision`, `subserosal-injection`, `dissection`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** endoscope, CO₂ insufflation, electrosurgical unit and haemostasis tools (clips, coagulation forceps) checked; the antithrombotic plan verified: what was stopped and when, what is deliberately continued, and when it restarts.
- **Time Out:** lesion site and extent, marking plan, perforation and bleeding plan (clips, surgical back-up) confirmed.
- **Sign Out:** resection bed inspected and treated, specimen pinned flat with orientation marked; fasting, bleeding and perforation watch afterwards.
- **Counted items:** endoscopic accessories (injection needle, DUAL knife, clips, dental floss, retrieval net), swabs and instruments
- **Teaching point:** ESD SOP: CO₂ insufflation; mark, then lift, incise and dissect; after en-bloc resection the bed is inspected and visible vessels treated; the specimen is pinned flat with its orientation for pathology.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `needle-into-serosa` Push the exposed injection needle into the subserosa to inject — [Report] The subserosa is usually under 0.5 mm thick; the depth of an ordinary injection needle is hard to control, and it easily goes through the serosa and forces a change of operation. [Interpretation] Keep a needle tip away from bare serosa: retract it into its sheath and inject with the sheath pressed against the serosa. If it does perforate, close the hole with clips, or go to a full-thickness resection and close that.
- `ignore-distension` Keep insufflating and dissecting while the abdomen grows tense — [Interpretation] A tense abdomen with rising airway pressure should be taken as a perforation with pneumoperitoneum until shown otherwise; more gas can build a tension pneumoperitoneum that impairs ventilation and circulation. Stop insufflating, decompress with a needle if needed, close the defect and get a surgical opinion. [Guideline] The ESGE Technical Review (2023) advises CO₂ rather than air for ESD, and closing an immediate perforation with clips as soon as possible, ideally once a good plane for further dissection is secured.

## Decisions and their keys

- **`diagnosis`** — What is this fundal bulge most likely to be? **Key:** A muscularis propria tumour, most likely a GIST
- **`plan`** — The team decides to remove this lesion of about 1.5 cm. How? **Key:** Endoscopic en-bloc resection, full thickness if needed
- **`risk`** — Beyond the routine, what in this muscularis propria resection most needs its own plan? **Key:** A perforation plan: intubated GA, CO₂, clips, surgical help
- **`serosa-plan`** — The tumour is exposed and hard against the serosa; one more cut may perforate. What did the operator do next in this case? **Key:** Needle kept sheathed, pressure injection against the serosa
- **`postop`** — In the first two or three days, what are the priorities? (Select all that apply) **Key:** Nil by mouth with acid suppression; fluids at about 48 hours if well / Watch for pain, fever and peritonism — delayed perforation / Watch for haematemesis, melaena and the haemoglobin
- **`evidence`** — With the histology in hand, what does this case show? **Key:** In one case, the injection allowed full removal with serosa kept

## The reported course (opened in the review phase)

- **Operation record (as reported).** Under intubated general anaesthesia with CO₂ insufflation. Circumferential marking; submucosal injection of methylene blue in saline 0.3 cm outside the marks; the mucosa cut with the DUAL knife along the outer edge of the marks and the submucosa opened; one clip with dental floss pulled on the anal side while the muscularis propria was divided step by step. The exposed tumour lay hard against the serosa, so that a careless cut would perforate and force an EFTR; the operator switched to a needle-less injection — needle retracted inside its sheath, sheath against the serosa, the assistant injecting the mixture under pressure — which thickened the serosa and opened a new space, and the subserosal layer round the tumour was dissected with the DUAL knife, keeping its fibrous capsule intact. A thin, gauze-like layer of serosa remained in the bed, which was closed with clips. Specimen about 2.6 × 3.0 cm.
- **Pathology report (as reported).** Leiomyoma of the gastric fundus, greatest diameter about 1.2 cm, in the muscularis propria; oral, anal, left, right and deep margins clear. Immunohistochemistry: CD117 negative; CD34 positive in endothelium, negative in tumour cells; desmin positive; DOG-1 negative; h-caldesmon positive; S100 negative; SDHB positive (retained); SMA positive; AE1/AE3 negative; Ki-67 index 1%.
- **Post-operative course and follow-up (as reported).** She recovered well, started fluids at 48 hours and had no pain, fever, haematemesis or melaena; she was discharged well, with no procedure-related complication. No longer-term follow-up is reported.

## What the report does not say

- Her medicines (including antithrombotics), fasting time, temperature, respiratory rate and saturation are not recorded.
- The position, anaesthetic drugs, number of clips, duration, perioperative antibiotics and VTE prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 009 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the therapeutic GI endoscopy (ESD/EMR) module). The simulated procedure is the reported endoscopic subserosal dissection (ESSD). The steps come from the discussion and the legend of Figure 1 (marking, injection, incision, floss traction, division of the muscularis propria, needle-less subserosal injection, dissection, clip closure). The position, no antibiotic prophylaxis and VTE management are teaching design; the anaesthetic (intubated GA with CO₂) is as reported. The report records 'no known drug allergy' but not her medicines or fasting time. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The cited consensus (Chin J Dig Endosc 2023;40(4):253-263) is entered from the report's reference [7]; its DOI is not added and needs the maintainer's check.
- To verify: The citation line gives the DOI as 10.3760/cma.j.cmcr20260105-00050 (with 'j.'), the DOI field on the first page as 10.3760/cma.cmcr20260105-00050; the simulation uses the DOI field.
- Source inconsistency: The pathology text places the tumour 'in the muscularis propria', while the legend of Figure 2A says the lesion 'arises from the lamina propria of the mucosa'.
- Source inconsistency: Endoscopy estimated about 1.5 cm; histology measured the tumour at about 1.2 cm (the specimen with its surrounding tissue was about 2.6 × 3.0 cm).
- DOI: the source prints `10.3760/cma.cmcr20260105-00050`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 常真, 李彬龙, 张敏, 张晓利, 林涛. 浆膜下注射辅助内镜切除胃固有肌层肿瘤1例. 中国临床案例成果数据库. 2026;8.
2. 中华医学会消化内镜学分会外科学组，中华医学会消化内镜学分会经自然腔道内镜手术学组，中国医师协会内镜医师分会消化内镜专业委员会，等. 中国消化道黏膜下肿瘤内镜诊治专家共识（2023版）. 中华消化内镜杂志. 2023;40(4):253-263.
3. Libânio D, Pimentel-Nunes P, Bastiaansen B, Bisschops R, Bourke MJ, Deprez PH, et al. Endoscopic submucosal dissection techniques and technology: European Society of Gastrointestinal Endoscopy (ESGE) Technical Review. Endoscopy. 2023;55(4):361-389.
4. Deprez PH, Moons LMG, O'Toole D, Gincul R, Seicean A, Pimentel-Nunes P, et al. Endoscopic management of subepithelial lesions including neuroendocrine neoplasms: European Society of Gastrointestinal Endoscopy (ESGE) Guideline. Endoscopy. 2022;54(4):412-429.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
11. Pimentel-Nunes P, Libânio D, Bastiaansen BAJ, Bhandari P, Bisschops R, Bourke MJ, et al. Endoscopic submucosal dissection for superficial gastrointestinal lesions: European Society of Gastrointestinal Endoscopy (ESGE) Guideline - Update 2022. Endoscopy. 2022;54(6):591-622.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ESGE Guideline: Endoscopic submucosal dissection for superficial gastrointestinal lesions (2022 update); BSG/ESGE guideline on endoscopy in patients on antiplatelet or anticoagulant therapy (2021 update); 中国消化道黏膜下肿瘤内镜诊治专家共识（2023版）; ESGE Technical Review: Endoscopic submucosal dissection techniques and technology (2023); ESGE Guideline: Endoscopic management of subepithelial lesions including neuroendocrine neoplasms (2022).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1665191/case.json --strict
npm run cc -- cases verify cmcr-1665191
npm run cc -- exec --case cmcr-1665191 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/009.json`; edit the brief, not this file.
