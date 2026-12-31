# cmcr-1654672: Recurrent upper abdominal pain and bloating for more than nine months · 66-year-old man (SOP case, dataset item 119)

反复上腹胀痛9个月余

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 55 minutes |
| Specialty / languages | hepatobiliary-surgery, general-surgery, oncology / zh-CN + en |
| SOP module | `open-abdominal` — Open abdominal and hepatopancreatobiliary surgery (开放腹部与肝胆胰手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 119 (`dataset/119_1654672_全胰切除术治疗主胰管型胰腺导管内乳头状黏液性肿瘤合并多灶性癌变一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise the high-risk features of a malignant main-duct IPMN from duct diameter, mural nodules, enhancing solid components and tumour markers
2. Explain why total pancreatectomy is chosen when disease involves the whole gland, and what it costs the patient
3. Take the operation through the WHO checklist and the open abdominal SOP — blood and invasive monitoring, a test clamp on the gastroduodenal artery, glucose management once the pancreas is out, margins marked and counts
4. Plan glucose control, nutrition and enzyme replacement after total pancreatectomy
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 66-year-old man admitted electively. Upper abdominal pain and bloating on and off for more than nine months and about 10 kg of weight loss recently; a stomach operation fifty years ago. Chief complaint: Recurrent upper abdominal pain and bloating for more than nine months.

**History (as the patient gives it).**
- `hpi` — More than nine months. The top of my belly aches and feels bloated — it comes and goes, over and over.
- `weight` — I've lost weight lately — about 10 kilos.
- `pmh` — Ten years ago I had an attack of acute pancreatitis. Since then they've called it chronic pancreatitis — treating it with medicine hasn't worked well.
- `psh` — Fifty years ago they took away most of my stomach because of an ulcer.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General state and vital signs: Vital signs stable on admission (the report gives no values).
- `jaundice` Inspect the skin and sclerae for jaundice: No jaundice of the skin or sclerae.
- `abdomen` Inspect and palpate the abdomen: Abdomen flat and soft, no tenderness or rebound, no palpable mass.

**Records (available from the start).**
- `labs` Admission blood tests (blood count, biochemistry and tumour markers) (essential): Blood count and the biochemistry panel within their reference ranges; CEA 27.56 ng/mL (reference 0.00–5.00 ng/mL), CA 125 42.58 U/mL (reference 0.00–35.00 U/mL).
- `ct` Abdominal CT, plain and contrast-enhanced (report) (essential): Stones in the proximal main pancreatic duct with marked dilatation; atrophy of the pancreatic parenchyma; cystic-solid lesions in the pancreatic neck and tail, ill defined, mildly enhancing after contrast.
- `mri` Upper abdominal contrast MRI with MRCP (report) (essential): A cystic-solid nodule in the pancreatic tail, 3.4 × 2.8 cm, containing multiple cystic and tubular foci of long T1 and long T2 signal; the main and branch pancreatic ducts are markedly dilated, with mural nodules.
- `eus` Endoscopic ultrasound (report) (essential): Main pancreatic duct 1.2–1.9 cm in diameter.

**Diagnosis.** Main-duct intraductal papillary mucinous neoplasm (IPMN) involving almost the whole pancreatic duct, with multifocal malignant change; chronic pancreatitis with main-duct stones; previous Billroth II subtotal gastrectomy.

**Operation.** Total pancreatectomy (en bloc with the duodenum, part of the small bowel, part of the colon, the gallbladder, the common bile duct, the spleen and the surrounding lymph nodes) with Roux-en-Y hepaticojejunostomy — the whole pancreas (upper abdomen).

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
| 10 | Theatre: checks and anaesthesia | Cefazolin plus metronidazole (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin plus metronidazole (prophylaxis) | checklist consult |
| 12 | The operation | Laparotomy and exploration | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Remove the gallbladder and divide the common bile duct | WHO Time Out before incision (valid) and Laparotomy and exploration (valid) | checklist procedure |
| 14 | The operation | Mobilise the duodenum and divide the involved small bowel and colon | WHO Time Out before incision (valid) and Remove the gallbladder and divide the common bile duct (valid) and decision `gda-check` answered | checklist procedure |
| 15 | The operation | Mobilise the spleen with the pancreatic body and tail | WHO Time Out before incision (valid) and Mobilise the duodenum and divide the involved small bowel and colon (valid) | checklist procedure |
| 16 | The operation | Remove the whole pancreas en bloc with the surrounding lymph nodes | WHO Time Out before incision (valid) and Mobilise the spleen with the pancreatic body and tail (valid) | checklist procedure |
| 17 | The operation | Open the specimen along the pancreatic duct and inspect the lesions | WHO Time Out before incision (valid) and Remove the whole pancreas en bloc with the surrounding lymph nodes (valid) | checklist procedure |
| 18 | The operation | Label and send the specimen (read back aloud) | Open the specimen along the pancreatic duct and inspect the lesions (valid) | checklist other |
| 19 | The operation | Roux-en-Y hepaticojejunostomy | WHO Time Out before incision (valid) and Open the specimen along the pancreatic duct and inspect the lesions (valid) and decision `glucose-plan` answered | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Roux-en-Y hepaticojejunostomy (valid) | checklist other |
| 21 | The operation | Haemostasis, check the anastomoses and close the abdomen | WHO Time Out before incision (valid) and Roux-en-Y hepaticojejunostomy (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Haemostasis, check the anastomoses and close the abdomen (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `exploration`, `biliary`, `bowel`, `spleen-tail`, `pancreatectomy`, `specimen-check`, `hepaticojejunostomy`, `closure`; the closing count comes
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

- `gda-without-test-clamp` Tie the gastroduodenal artery without a test clamp first — [Interpretation] If the coeliac axis is narrowed or compressed, the liver's arterial supply may depend on retrograde flow through the gastroduodenal artery; tying it untested can leave the liver and the hepaticojejunostomy ischaemic, even to liver failure. Test-clamp it with an atraumatic clamp, confirm the proper hepatic artery still pulses (with Doppler if in doubt), then divide it. [Report] Neither the state of the coeliac axis nor a test clamp is recorded.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Main-duct IPMN with multifocal malignant change
- **`plan`** — Which management do you choose for him? **Key:** Total pancreatectomy after a multidisciplinary review
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Glucose control and enzyme replacement after the pancreas is gone
- **`gda-check`** — Before the gastroduodenal artery is divided, what comes first? **Key:** Test-clamp it and feel for the hepatic artery pulse
- **`glucose-plan`** — The whole pancreas is out. What must the anaesthetic team do now? **Key:** Frequent glucose checks with an insulin and glucose infusion
- **`postop`** — In the early post-operative period, what are the priorities? (Select all that apply) **Key:** ICU: watch for bleeding, low glucose and poor liver perfusion / Insulin by pump, with deliberately relaxed glucose targets / Nutrition support, with a full dose of enzymes at each meal
- **`evidence`** — What does this one case show? **Key:** He came through safely, but it is not shown to cure the cancer

## The reported course (opened in the review phase)

- **Operation record (as reported).** After a multidisciplinary review and preparation, on 12 April 2021 a total pancreatectomy was done under general anaesthesia, removing the duodenum and part of the small bowel, part of the colon, the gallbladder, the common bile duct, the whole pancreas, the spleen and the surrounding lymph nodes, with a Roux-en-Y hepaticojejunostomy to restore continuity. At operation the pancreas held multiple masses, most prominent in the neck and tail; opened along the duct, the duct was markedly dilated, and in the tail a grey-white, slightly firm mass invaded the peripancreatic fat.
- **Pathology report (as reported).** Main-duct IPMN with focal high-grade intraepithelial neoplasia and multifocal carcinoma — moderately to poorly differentiated pancreatic ductal adenocarcinoma invading the muscularis propria of the duodenal wall and the peripancreatic fibrous tissue. Immunohistochemistry: tumour cells CK7+, CK19+, MLH1+, PMS2+, MSH2+, MSH6+.
- **Post-operative course and follow-up (as reported).** He went to the ICU and the multidisciplinary team guided his recovery: albumin, measures against bowel-wall oedema, anti-infective treatment, sedation and analgesia, glucose monitoring with an insulin pump, nebulised mucolytics, acid suppression and fluids; oral, enteral and parenteral nutrition with enteric-coated pancreatin 450 mg three times a day, and correction of anaemia, hypoalbuminaemia and fluid, electrolyte and acid–base disturbance. Once eating he had continuous subcutaneous insulin by pump (basal rate 0.2 U/h, total basal 8.4 U/day, 3 U before meals), with relaxed targets: fasting below 10.0 mmol/L, 2 hours after meals below 13.9 mmol/L. He recovered well with acceptable glucose swings and no complications and was discharged wearing a flash glucose monitor, on fluids then a normal diet with enzymes and more than 1500 kcal a day. At 22 months in clinic his glucose was well controlled and he had no symptoms, but CT showed multiple low-density liver lesions suspicious for metastases; he declined biopsy and further treatment for personal reasons and was then lost to follow-up.

## What the report does not say

- Medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- The approach and incision, operating time, blood loss, transfusion, drains, antibiotic prophylaxis and VTE prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 119 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the open abdominal and hepatopancreatobiliary surgery module). The report does not state the approach; its discussion says surgeons mostly choose conventional (open) total pancreatectomy, so the simulation is an open operation under the open abdominal module. The order of the steps, the gastroduodenal test clamp, intra-operative glucose care, the anaesthetic details, the position and antibiotic prophylaxis are teaching design based on the guidance. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The author line does not render in the PDF (missing font); it was extracted with pdfminer (黄英姿, 邓刚, 吴小颖, 汤地) — check it against the journal's web page.
- Source inconsistency: The insulin pump's 'basal rate 0.2 U/h' does not match its 'total basal 8.4 U/day' (0.2 U/h × 24 h = 4.8 U); the simulation quotes both as printed and draws nothing from them.
- DOI: `10.11952/j.issn.1007-1954.2024.12.009` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 黄英姿, 邓刚, 吴小颖, 汤地. 全胰切除术治疗主胰管型胰腺导管内乳头状黏液性肿瘤合并多灶性癌变一例. 肝胆胰外科杂志. 2024;36(12):749-751. doi:10.11952/j.issn.1007-1954.2024.12.009
2. Tanaka M, Fernández-Del Castillo C, Kamisawa T, Jang JY, Levy P, Ohtsuka T, et al. Revisions of international consensus Fukuoka guidelines for the management of IPMN of the pancreas. Pancreatology. 2017;17(5):738-753.
3. Ohtsuka T, Fernandez-Del Castillo C, Furukawa T, Hijioka S, Jang JY, Lennon AM, et al. International evidence-based Kyoto guidelines for the management of intraductal papillary mucinous neoplasm of the pancreas. Pancreatology. 2024;24(2):255-270.
4. Whitcomb DC, Buchner AM, Forsmark CE. AGA clinical practice update on the epidemiology, evaluation, and management of exocrine pancreatic insufficiency: expert review. Gastroenterology. 2023;165(5):1292-1301.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
11. Melloul E, Lassen K, Roulin D, Grass F, Perinel J, Adham M, et al. Guidelines for perioperative care for pancreatoduodenectomy: Enhanced Recovery After Surgery (ERAS) recommendations 2019. World J Surg. 2020;44(7):2056-2084.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society guidelines for perioperative care for pancreatoduodenectomy (2019); International evidence-based Kyoto guidelines for the management of IPMN of the pancreas (2024); AGA Clinical Practice Update on exocrine pancreatic insufficiency (2023).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654672/case.json --strict
npm run cc -- cases verify cmcr-1654672
npm run cc -- exec --case cmcr-1654672 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/119.json`; edit the brief, not this file.
