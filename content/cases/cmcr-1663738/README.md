# cmcr-1663738: A week of right upper abdominal pain · 42-year-old man (SOP case, dataset item 013)

右上腹胀痛1周

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | hepatobiliary-surgery / zh-CN + en |
| SOP module | `open-abdominal` — Open abdominal and hepatopancreatobiliary surgery (开放腹部与肝胆胰手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 013 (`dataset/013_1663738_外科手术治疗原发性肝淋巴瘤1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Judge a liver mass from imaging and biopsy, and explain the limits of a small biopsy
2. Choose the extent of a liver resection from the 3D remnant volume
3. Take a liver resection through the WHO checklist and open SOP: extent, bleeding plan, a no-rupture rule and timely conversion
4. Set the priorities after a major liver resection and refer on once the histology is known
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 42-year-old man with a week of intermittent right upper abdominal pain. Ultrasound, contrast CT and MRI elsewhere show a liver mass; admitted under hepatobiliary surgery from clinic. Chief complaint: Intermittent upper abdominal distending pain for one week.

**History (as the patient gives it).**
- `hpi` — It came on a week ago for no reason — a bloated ache in the right upper tummy that comes and goes. No sickness or vomiting.
- `systemic` — No fever or shivering, and my skin and eyes aren't yellow. I feel all right in myself, I'm eating and sleeping fine, my bowels and water are normal, and my weight hasn't changed.
- `pmh` — I've always been healthy — never had hepatitis, TB or anything infectious, and never had a blood transfusion.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — No drug allergies and no food allergies.
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — No inherited illness in the family.
- `social` — I was born here and have always lived here; never been anywhere with endemic disease. I don't smoke or drink.

**Examination.**
- `nodes` Palpate the superficial lymph nodes: No enlarged superficial lymph nodes; no jaundice of the skin or sclerae.
- `abdomen` Inspect, palpate, percuss and auscultate the abdomen: Flat abdomen, no dilated abdominal wall veins, no visible bowel loops or peristalsis; tender in the right upper quadrant without rebound or guarding; Murphy's sign negative; liver and spleen not palpable; no shifting dullness; bowel sounds 4/min, no bruit.

**Records (available from the start).**
- `bloods` Pre-operative laboratory tests (useful): Blood count, liver and renal function, tumour markers and infection screen unremarkable (the report gives no values and does not list which markers).
- `mri` Abdominal MRI report (essential): A cystic lesion in the right lobe, about 12.0 × 10.5 × 1.9 cm, fairly well defined, with uneven signal and septa; high signal on DWI and low on ADC inside the cyst — possibly an intrahepatic biliary cystadenoma; contrast imaging advised. Several small liver cysts; a little ascites.
- `ct` Contrast CT of the upper abdomen with 3D reconstruction (report) (essential): An 11.6 × 7.6 cm lobulated mass in the right lobe, fairly well defined with septa; mostly non-enhancing, with mild rim and septal enhancement; nearby bile ducts slightly dilated. An enlarged hilar node, 2.5 × 2.0 cm, mildly enhancing. Probably malignant. 3D reconstruction: confined to segments V, VI and VIII of the right liver; the remnant would be about 36% after a right hepatectomy and about 54% if segment VII is kept; no intrahepatic or distant spread.
- `ceus` Contrast-enhanced liver ultrasound report (essential): A 10.6 × 8.0 cm hypoechoic area in the right lobe, poorly defined and uneven, with no flow on colour Doppler. After 2.0 mL of sulphur hexafluoride into a forearm vein it began to fill at 8 s, peaked at 12 s and began to wash out at 20 s — fast in, fast out: a malignant liver lesion.
- `biopsy` Ultrasound-guided liver biopsy histology (essential): A small strip of malignant tumour; the architecture and stains favour a malignant mesenchymal tumour, with only vimentin positive and Ki-67 about 90% — undifferentiated sarcoma not excluded; molecular testing at a higher centre advised. IHC: CKpan−, vimentin+, SMA−, desmin−, P16−, Syn−, CD56−, CgA−, CK7−, CK19−, Hep−, glypican-3−, S-100−, CD34 vessels+, ERG−, Ki-67 about 90%, SMARCA4+, INI-1+.

**Diagnosis.** A large malignant tumour (over 10 cm) in segments V, VI and VIII of the right liver; the biopsy favours a malignant mesenchymal tumour, possibly an undifferentiated sarcoma, type not established; an enlarged hilar node.

**Operation.** Laparoscopic exploration under general anaesthesia, converted to open resection of liver segments V, VI and VIII with the tumour, cholecystectomy and abdominal lymphadenectomy (stations 12, 13 and 16) — the tumour in segments V, VI and VIII of the right liver (segment VII kept).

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
| 8 | Theatre: checks and anaesthesia | Supine | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Establish pneumoperitoneum and explore laparoscopically | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Convert to an open operation | WHO Time Out before incision (valid) and Establish pneumoperitoneum and explore laparoscopically (valid) and decision `conversion` answered | checklist procedure |
| 14 | The operation | Free the diaphragmatic adhesions and mobilise the right liver | WHO Time Out before incision (valid) and Convert to an open operation (valid) | checklist procedure |
| 15 | The operation | Remove the gallbladder | WHO Time Out before incision (valid) and Free the diaphragmatic adhesions and mobilise the right liver (valid) | checklist procedure |
| 16 | The operation | Transect the liver: remove segments V, VI and VIII with the tumour, keeping segment VII | WHO Time Out before incision (valid) and Remove the gallbladder (valid) | checklist procedure |
| 17 | The operation | Abdominal lymphadenectomy (stations 12, 13 and 16) | WHO Time Out before incision (valid) and Transect the liver: remove segments V, VI and VIII with the tumour, keeping segment VII (valid) | checklist procedure |
| 18 | The operation | Label and send the specimen (read back aloud) | Abdominal lymphadenectomy (stations 12, 13 and 16) (valid) | checklist other |
| 19 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Abdominal lymphadenectomy (stations 12, 13 and 16) (valid) | checklist other |
| 20 | The operation | Check the cut surface for bleeding and bile leak, drain and close | WHO Time Out before incision (valid) and Abdominal lymphadenectomy (stations 12, 13 and 16) (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 21 | The operation | WHO Sign Out before the patient leaves theatre | Check the cut surface for bleeding and bile leak, drain and close (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 22 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 23 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `laparoscopy`, `convert`, `mobilise`, `cholecystectomy`, `transection`, `lymphadenectomy`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** expected blood loss and blood, cell salvage, invasive monitoring; ERAS measures (glucose, warming, fluids) in place.
- **Time Out:** procedure and extent of resection, imaging displayed, key vessels and anastomotic plan, bleeding plan confirmed.
- **Sign Out:** haemostasis and anastomoses checked, drain positions, specimens (with margins marked), counts; for a liver resection the total inflow occlusion time recorded; post-operative analgesia, nutrition and early mobilisation planned (ERAS).
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Open abdominal SOP (ERAS): nutrition and anaemia assessed beforehand; warming, goal-directed fluids and glucose control during the operation; haemostasis, anastomoses and counts checked before closure; early feeding and mobilisation afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `aspirate-cyst` Needle-aspirate the cystic part of the tumour to shrink it — [Interpretation] The biopsy has shown malignancy: aspirating or puncturing it can spill tumour cells into the peritoneum and may bleed. Keep it intact and remove it whole; if there is no room laparoscopically, convert. [Report] Lowering the risk of rupture and seeding was the team's own reason for converting.
- `tear-capsule` Grasp and pull on the tumour where it bulges through the capsule — [Report] The tumour is exophytic and bulges through the liver capsule in places. [Interpretation] A tumour like this tears easily, and rupture can cause heavy bleeding and seeding. Support normal liver or lift with a pack; never grasp or pull on the tumour.

## Decisions and their keys

- **`diagnosis`** — Before surgery, what is the fairest judgement of this liver mass? **Key:** A malignant right-lobe tumour of uncertain type
- **`plan`** — A single malignant tumour over 10 cm with no spread on imaging, and a biopsy that shows malignancy without typing it. What is the safest way forward? **Key:** Add lymphoid stains, take it to the MDT, and resect if still untyped
- **`risk`** — Before this major liver resection, what most needs its own check? **Key:** The liver remnant, from the 3D volumetry
- **`conversion`** — Laparoscopy shows a huge exophytic tumour bulging through the capsule and stuck to the diaphragm. What next? **Key:** Convert to open to avoid rupture and seeding
- **`postop`** — In the first few days after surgery, what are the priorities? (Select all that apply) **Key:** Liver tests, bilirubin and INR for liver failure / Watch the drain for blood or bile / Haematology review once histology is back
- **`evidence`** — With the final histology, what does this case show? **Key:** In one case, resection corrected the biopsy

## The reported course (opened in the review phase)

- **Operation record (as reported).** Laparoscopic exploration under general anaesthesia: a huge exophytic right-lobe tumour bulging through the capsule in places, lightly adherent to the diaphragm; the left liver normal; no ascites or deposits in the lower abdomen or pelvis. Because the tumour was huge and exophytic and hard to handle laparoscopically, and to reduce the risk of rupture and peritoneal seeding, the operation was converted to an open resection of segments V, VI and VIII with the tumour and an abdominal lymphadenectomy (the abstract also lists a cholecystectomy); it went smoothly. On the 3D plan a right hepatectomy would have left about 36% and keeping segment VII about 54%. The incision, inflow occlusion, transection technique, blood loss and duration are not recorded.
- **Pathology report (as reported).** Segments V, VI and VIII with tumour: a poorly differentiated malignant tumour, favouring a lymphoproliferative lesion; the liver capsule involved; the resection surface clear; chronic cholecystitis with one reactive node at the gallbladder neck; 2 of 4 nodes from stations 12, 13 and 16 involved. IHC: non-Hodgkin lymphoma, diffuse large B-cell lymphoma (non-germinal-centre B-cell type); CD20+, CD3−, Pax-5+, EBER−, Bcl-2+ (about 80%), C-myc−, CD10−, Bcl-6−, CD30−, CD5−, MUM-1+ (about 10%).
- **Post-operative course and follow-up (as reported).** He recovered well, with a blood count and liver and renal tests essentially normal; contrast CT showed no collection and good perfusion of the remnant; he was discharged. Haematology diagnosed non-Hodgkin lymphoma (DLBCL, non-GCB) and advised further treatment under them. Later treatment and follow-up are not reported.

## What the report does not say

- Vital signs, weight, medicines and fasting time are not recorded.
- The incision, inflow occlusion, blood loss, duration, antibiotics and VTE prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 013 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the open abdominal and hepatopancreatobiliary surgery module). The simulated operation is the reported laparoscopic exploration converted to open resection of segments V, VI and VIII. The operative record is brief: the findings, the reason for conversion, the extent and the node stations are from the report; mobilisation, transection technique, inflow occlusion and closure are teaching design and labelled in the steps. The cholecystectomy appears in the abstract and the histology but not in the text's operation name. Position, antibiotic, VTE and anaesthetic monitoring are teaching design. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The MRI size '12.0 × 10.5 × 1.9 cm' has an implausibly small third dimension, possibly a typing error.
- Source inconsistency: The IHC lists Bcl-6 negative; the discussion writes 'CD10−, Bcl-6+, MUM1+'.
- Source inconsistency: The abstract gives 'laparoscopic exploration + resection of V, VI, VIII + cholecystectomy'; the text gives 'converted to open … + abdominal lymphadenectomy' without the cholecystectomy.
- Source inconsistency: The discussion speaks of 'no extrahepatic involvement', an 'R0 resection' and 'stage IE', yet 2 of 4 nodes at stations 12, 13 and 16 were involved and the capsule was invaded.
- Source inconsistency: The MRI calls it a 'cystic lesion'; the contrast ultrasound calls it 'solid'.
- DOI: the source prints `10.3760/cma.cmcr20251219-05820`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 段昌虎, 李守博, 赵李飞, 吴林, 杨帆, 何桥, 等. 外科手术治疗原发性肝淋巴瘤1例. 中国临床案例成果数据库. 2026;8.
2. Primavesi F, Maglione M, Cipriani F, Denecke T, Oberkofler CE, Starlinger P, et al. E-AHPBA-ESSO-ESSR Innsbruck consensus guidelines for preoperative liver function assessment before hepatectomy. Br J Surg. 2023;110(10):1331-1347.
3. Joliat GR, Kobayashi K, Hasegawa K, Thomson JE, Padbury R, Scott M, et al. Guidelines for perioperative care for liver surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations 2022. World J Surg. 2023;47(1):11-34.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society guidelines for perioperative care in liver surgery (2022); E-AHPBA–ESSO–ESSR Innsbruck consensus guidelines for preoperative liver function assessment before hepatectomy (2023).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1663738/case.json --strict
npm run cc -- cases verify cmcr-1663738
npm run cc -- exec --case cmcr-1663738 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/013.json`; edit the brief, not this file.
