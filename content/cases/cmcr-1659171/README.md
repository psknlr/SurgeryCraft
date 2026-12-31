# cmcr-1659171: Two weeks of chest tightness and cough with a right pleural effusion · 41-year-old man (SOP case, dataset item 022)

胸闷、咳嗽2周，右侧胸腔积液

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | general-surgery, hepatobiliary-surgery / zh-CN + en |
| SOP module | `open-abdominal` — Open abdominal and hepatopancreatobiliary surgery (开放腹部与肝胆胰手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 022 (`dataset/022_1659171_胰体尾切除+脾脏切除术治疗胰腺胸膜瘘1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a pancreaticopleural fistula from chronic pancreatitis using pleural amylase and lipase and imaging
2. Set out the stepwise treatment of a pancreaticopleural fistula: drainage and pancreatic rest, a somatostatin analogue, endoscopic duct treatment, resection
3. Prepare for a possible splenectomy: consent and vaccination against encapsulated bacteria
4. Take a distal pancreatectomy with splenectomy through the WHO checklist and open-abdominal SOP: artery before vein, a secured and drained stump, the count before closure
5. Plan post-operative monitoring: drain amylase (ISGPS 2016), glucose and asplenia advice

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 41-year-old man with two weeks of chest tightness and cough with a little white sputum, no fever or chest pain. A chest film elsewhere showed a moderate right pleural effusion; admitted as 'pleural effusion of uncertain nature'. Small effusions on both sides six years ago. T 36.3 °C, P 82/min, RR 19/min, BP 122/77 mmHg, random glucose 9.8 mmol/L. Chief complaint: Chest tightness and cough for two weeks.

**History (as the patient gives it).**
- `hpi` — Two weeks ago, for no reason, my chest started to feel tight and I began coughing up a bit of white phlegm. No fever, no chest pain, no night sweats, no palpitations. The Chinese medicine hospital X-rayed my chest, said there was a moderate amount of fluid on the right, and sent me here.
- `earlier-admissions` — Six months ago, for no reason, I had pain in my left lower tummy and in my back on both sides; my bowels and water were normal. At the district hospital they found gallstones, an inflamed gallbladder and stones in the pancreatic duct, and said there was something on my liver and pancreas that a bigger hospital should check. Two days after I went home I had a fever and went back: a chest CT showed pneumonia in both lungs, fluid round the heart and on both lungs, a slightly big liver and a big spleen. The TB blood test was negative and the flu test positive. Eight days of antibiotics and I was better and went home.
- `systems` — This time no dizziness or headache, no sickness or vomiting, no tummy pain or diarrhoea. Eating and sleeping so-so, bowels and water normal, and my weight hasn't really changed.
- `vaccines` — I honestly can't remember which vaccines I've had.
- `pmh` — Six years ago I had a little fluid on both lungs — I don't know the details. Back pain for half a year. Never had TB. Six months ago another hospital found my syphilis antibody test positive. No hepatitis, high blood pressure or heart disease.
- `psh` — No operations, no injuries, no transfusions.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — No allergies to medicines or food.
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — No inherited or infectious illness in the family.
- `social` — I'm from here and keep regular habits. I drank heavily for many years and smoked too, but I've given both up. Married; my wife and children are well.

**Examination.**
- `general` General appearance and skin: Alert, a little tired, walked into the ward, moving freely and cooperative; no jaundice, bruising, palmar erythema or spider naevi; no enlarged superficial lymph nodes; no leg oedema.
- `chest` Chest and lung examination: Chest symmetrical, sternum not tender; breath sounds reduced at the right base, no crackles or wheeze elsewhere.
- `heart` Heart examination: No precordial bulge or thrill, heart not enlarged; rate 82/min, regular, no murmurs.
- `abdomen` Abdominal examination: No tenderness or rebound, no mass; liver and spleen not palpable; Murphy's sign negative, no tenderness on percussion over the liver or kidneys; no shifting dullness; bowel sounds 3–5/min.

**Records (available from the start).**
- `cxr` Chest radiograph (other hospital) (useful): Moderate right pleural effusion.
- `ct-chest` Chest CT (plain and contrast) (essential): 4 January, plain: right pleural effusion with local collapse of the right lung; right lung inflammation; an old lesion in the left upper lobe; thickening of the lower oesophageal wall; Schmorl's nodes at T10 and T11. 19 January, plain (after right pleural drainage): the right effusion much smaller with a little new air, the right lung largely re-expanded; the inflammation resolved; the oesophageal thickening unchanged with a low-density area to its right, thought to be fluid; a small pericardial effusion; enlarged liver and calcification in the pancreas. 21 January, contrast with multiplanar and 3D vascular reconstruction: the right effusion larger again, the air gone, the local collapse unchanged; the low-density area right of the lower oesophagus possibly a lower oesophageal tract, a loculated effusion to be excluded, with possible involvement of the pancreas and the fat right of the pericardium; small mediastinal and axillary nodes; a small pericardial effusion; enlarged liver and pancreatic calcification.
- `ct-abdomen` Upper abdominal CT (essential): 4 January, plain: a mass in the body of the pancreas. 25 January: changes in and around the pancreatic body and tail and in the right chest, in keeping with chronic pancreatitis and a pancreatic–right pleural fistula; a little ascites; biliary system unremarkable.
- `mri` Upper abdominal MRI with MRCP (useful): Shows a tract between the pancreas and the pleura (the date and the formal report are not printed).
- `pleural-fluid` Pleural fluid analysis (biochemistry, cytology, amylase and lipase) (essential): 8 January: the right fluid is an exudate; liquid-based cytology shows lymphocytes and mesothelial cells. 12 January: fluid-to-serum protein ratio above 0.5 and a high fluid LDH (values not printed). 22 January, cell block: many eosinophils. Repeated after octreotide was started: lipase 11 671 U/L and amylase 4101 U/L — fluid of pancreatic origin likely. No reference ranges printed.
- `gi-studies` Contrast swallow and gastroscopy (useful): Contrast study normal; gastroscopy: superficial gastritis.
- `parasites` Parasite tests (useful): A seven-item parasite panel and stool tests for parasites are negative.
- `bloods` Blood tests (useful): Random glucose on admission 9.8 mmol/L. 12 January: CRP and procalcitonin negative. After octreotide was started on 29 January he had a high fever for about 3 days with no other complaint: blood eosinophils raised, CRP and procalcitonin about normal (values not printed); the team put the fever down to pancreatic enzymes irritating the pleura. The blood count, serum amylase and lipase, liver and renal function, lipids and clotting are not reported.

**Diagnosis.** Pancreaticopleural fistula (pancreas to right pleura) with chronic pancreatitis, pseudocyst formation and calcification, a small pericardial effusion and hyperlipidaemia.

**Operation.** Laparotomy through an upper midline incision under general anaesthesia, with distal (body and tail) pancreatectomy and splenectomy — the pancreatic body and tail (fistula in the mid-pancreas) and the spleen.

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
| 12 | The operation | Upper midline incision skirting the umbilicus, about 20 cm, entering in layers | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Explore the abdomen; free the omentum from the liver | WHO Time Out before incision (valid) and Upper midline incision skirting the umbilicus, about 20 cm, entering in layers (valid) | checklist procedure |
| 14 | The operation | Separate the back of the stomach from the pancreas and find the fistula | WHO Time Out before incision (valid) and Explore the abdomen; free the omentum from the liver (valid) | checklist procedure |
| 15 | The operation | Expose the front of the pancreas, dissect out the superior mesenteric vein, free the ligaments, clear the nodes and tie and divide the arteries | WHO Time Out before incision (valid) and Separate the back of the stomach from the pancreas and find the fistula (valid) and decision `resection` answered | checklist procedure |
| 16 | The operation | Divide the pancreas about 2 cm to the right of the fistula, deal with the splenic vein and remove the spleen with the body and tail | WHO Time Out before incision (valid) and Expose the front of the pancreas, dissect out the superior mesenteric vein, free the ligaments, clear the nodes and tie and divide the arteries (valid) | checklist procedure |
| 17 | The operation | Label and send the specimen (read back aloud) | Divide the pancreas about 2 cm to the right of the fistula, deal with the splenic vein and remove the spleen with the body and tail (valid) | checklist other |
| 18 | The operation | Saline washout, a soak in distilled water, suction and a check for bleeding | WHO Time Out before incision (valid) and Divide the pancreas about 2 cm to the right of the fistula, deal with the splenic vein and remove the spleen with the body and tail (valid) | checklist procedure |
| 19 | The operation | One grooved drain to the pancreatic stump and two rubber drains to the splenic bed | WHO Time Out before incision (valid) and Saline washout, a soak in distilled water, suction and a check for bleeding (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and One grooved drain to the pancreatic stump and two rubber drains to the splenic bed (valid) | checklist other |
| 21 | The operation | Count, then close in layers | WHO Time Out before incision (valid) and One grooved drain to the pancreatic stump and two rubber drains to the splenic bed (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Count, then close in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `explore`, `lesser-sac`, `expose`, `transect`, `washout`, `drains`, `closure`; the closing count comes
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

- `vein-first` Tie the splenic vein while the splenic artery is still open — [Interpretation] If the splenic vein is tied while the artery still feeds the spleen, the spleen engorges and can split and bleed, worse when it is large and stuck. Control the splenic artery first, then the vein. [Report] The note records dealing with the splenic vein and tying the arteries concerned, but names neither the arteries nor their order.
- `open-stump` Head for closure without securing the pancreatic stump and duct — [Interpretation] With the stump and duct left open, pancreatic juice keeps leaking into the abdomen, causing collections and infection and, at worst, eroding an artery with major bleeding. Close the stump with a stapler or sutures, tie the duct when it is seen, and drain beside it. [Report] How the stump was closed is not recorded.

## Decisions and their keys

- **`diagnosis`** — What best explains his recurring right pleural effusion? **Key:** Pancreaticopleural fistula from pancreatitis
- **`plan`** — The pancreaticopleural fistula is confirmed. What should the first treatment be? **Key:** Chest drainage, gut rest and octreotide
- **`risk`** — Resection of the pancreatic body and tail is planned, quite possibly with the spleen, and his vaccine history is unknown. Beyond the routine, what most needs its own plan before surgery? **Key:** Consent for splenectomy and vaccinate first
- **`resection`** — There is a 2 cm opening in the mid-pancreas with its tract running upward, and the large spleen is densely stuck to the tail. What now? **Key:** Body and tail with the spleen, en bloc
- **`postop`** — In the first few days after surgery, what are the priorities? (Select all that apply) **Key:** Drains: volume, colour, amylase; leak or bleed / Glucose checks for new diabetes / Asplenia advice, fever plan, vaccines
- **`evidence`** — With the histology and follow-up in hand, which conclusion does this report support? **Key:** Benign disease; later course unknown

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 8 February, under general anaesthesia, a distal pancreatectomy with splenectomy. Supine, routine prep and drapes, an upper midline incision about 20 cm long skirting the umbilicus, entered in layers. No free fluid or ascites and the organs normal; a few omental adhesions to the liver, after whose division the text reads 'liver abnormal' (as printed). Gallbladder not inflamed and without stones; common bile duct normal. Separating the back of the stomach from the pancreas released dark green fluid and showed an opening about 2 cm across in the mid-pancreas, its tract running upward. The spleen was large and densely adherent to the tail, so a distal pancreatectomy with splenectomy was chosen. The front of the pancreas was exposed, the superior mesenteric vein and other vessels dissected out, the ligaments and tissues freed, nodes cleared and the arteries concerned tied and divided. The pancreas was divided about 2 cm to the right of the opening and, after the splenic vein was dealt with, the spleen and the body and tail were removed as one block and the raw area made dry. Saline washout, a distilled-water soak and suction; no active bleeding. A grooved drain to the pancreatic stump and two rubber drains to the splenic bed, through separate stabs and secured. After a correct count the abdomen was closed. Uneventful; blood loss about 200 mL, 3 units of red cells and 400 mL of plasma transfused; specimen sent. He woke and returned to the ward with stable vital signs.
- **Pathology report (as reported).** (24 February) Pancreatic body and tail: atrophic parenchyma, interstitial fibrosis with chronic inflammatory cells, dilated ducts holding proteinaceous material with multifocal calcification, and a pseudocyst or fistula; reactive peripancreatic nodes. Spleen: focal haemorrhage within the parenchyma.
- **Post-operative course and follow-up (as reported).** Afterwards he had 'anti-inflammatory' treatment, acid suppression and nutritional support. On 26 February he was well, with no nausea, vomiting, abdominal pain or bloating, normal bowels and urine, and drains working. Blood count: eosinophils 10.9%, neutrophils 1.77 × 10⁹/L, red cells 3.40 × 10¹²/L, haemoglobin 107 g/L, haematocrit 34.1%, MCV 100.3 fL, MCHC 314.0 g/L, RDW 57.9 fL and 15.8%, platelets 417 × 10⁹/L, MPV 11.8 fL, plateletcrit 0.490%, PDW 14.1 fL (no reference ranges printed). He was discharged, told to rest, eat a light diet, protect the drains, attend for dressings and suture removal and come for regular checks. After discharge he could not be contacted and was lost to follow-up.

## What the report does not say

- His weight, height, oxygen saturation and fasting time are not recorded (only a BMI of 26.1 kg/m²).
- The anaesthetic drugs, prophylactic antibiotic, duration and stump closure are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 022 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the open abdominal and hepatopancreatobiliary surgery module). The simulated operation is the reported distal pancreatectomy with splenectomy through an upper midline incision; the order and numbers are from the report. The report decided on splenectomy during the operation; here a possible splenectomy is in the consent and the choice is an intra-operative decision. Vaccination, the prophylactic antibiotic, the anaesthetic detail, the stump reminder, drain amylase monitoring and VTE prophylaxis are teaching design. The pancreatic fistula definition cites the ISGPS 2016 update, which the report does not cite. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The page header reads 'CHINESE MEDICAL CASE REPOSITORY 2025, 7' while the citation line gives '2026 (2026-01-16)'; entered as 2025, volume 7 from the header. The English title says 'pancreatic tail resection' where the Chinese says body and tail.
- To verify: The operative note's 'liver abnormal after separation' follows 'organs normal' and may be a slip for 'no abnormality'; left as printed in the record and omitted from the step.
- To verify: The discussion says upper abdominal MRI with MRCP directly showed the pancreas-to-pleura tract, but the investigations give no MRI result or date.
- To verify: When the right chest was drained, and whether a drain remained at operation, are not stated (only the 19 January CT's 'after right pleural drainage').
- To verify: The 8 January cytology text gives lymphocytes and mesothelial cells; the Figure 2 legend gives many histiocytes with few mesothelial cells and lymphocytes.
- Source inconsistency: The abstract and discussion call the blood count 'basically normal / back to normal', yet before discharge haemoglobin was 107 g/L, eosinophils 10.9%, platelets 417 × 10⁹/L and MCV 100.3 fL (no ranges printed).
- Source inconsistency: The district hospital diagnosed gallstones and cholecystitis; at operation the gallbladder was not inflamed and held no stones.
- Source inconsistency: The text dates the upper abdominal CT 25 January; the Figure 6 legend says 27 January.
- Source inconsistency: The discussion says the fistula was handled well 'with no recurrence or infection', yet he was lost to follow-up after discharge.
- Source inconsistency: The abstract calls the bleeding minimal (about 200 mL), yet 3 units of red cells and 400 mL of plasma were transfused without a stated indication.
- Source inconsistency: The Chinese history records long-term heavy drinking and smoking, both given up; the English abstract says he denies long-term heavy drinking or smoking. The Chinese text is followed here.
- Source inconsistency: The CT of 25 January reports a little ascites; the operative note says there was none.
- DOI: the source prints `10.3760/cma.cmcr20251113-05275`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 戴帆琦. 胰体尾切除+脾脏切除术治疗胰腺胸膜瘘1例. 中国临床案例成果数据库. 2025;7.
2. Bassi C, Marchegiani G, Dervenis C, et al. The 2016 update of the International Study Group (ISGPS) definition and grading of postoperative pancreatic fistula: 11 years after. Surgery. 2017;161(3):584-591.
3. Carson JL, Stanworth SJ, Guyatt G, Valentine S, Dennis J, Bakhtary S, et al. Red blood cell transfusion: 2023 AABB international guidelines. JAMA. 2023;330(19):1892-1902.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Melloul E, Lassen K, Roulin D, Grass F, Perinel J, Adham M, et al. Guidelines for perioperative care for pancreatoduodenectomy: Enhanced Recovery After Surgery (ERAS) recommendations 2019. World J Surg. 2020;44(7):2056-2084.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society guidelines for perioperative care for pancreatoduodenectomy (2019); International Study Group of Pancreatic Surgery (ISGPS): 2016 update of the definition and grading of postoperative pancreatic fistula (2017); AABB International Guidelines: Red blood cell transfusion (2023); Australian Immunisation Handbook: vaccination for people with asplenia and hyposplenia.

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1659171/case.json --strict
npm run cc -- cases verify cmcr-1659171
npm run cc -- exec --case cmcr-1659171 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/022.json`; edit the brief, not this file.
