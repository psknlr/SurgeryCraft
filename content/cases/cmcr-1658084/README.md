# cmcr-1658084: Upper abdominal discomfort · 58-year-old man (SOP case, dataset item 040)

上腹部不适

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | general-surgery, oncology / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 040 (`dataset/040_1658084_新辅助化疗及手术治疗胃癌合并慢性淋巴细胞白血病1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise synchronous gastric cancer and chronic lymphocytic leukaemia, and explain how CLL complicates reading the nodal stage
2. Explain, by the iwCLL criteria, the management of CLL without an indication for treatment and why the gastric cancer comes first
3. Take a distal gastrectomy after neoadjuvant chemotherapy through the WHO checklist and the laparoscopic SOP — counts rechecked, tumour located before division, Billroth II with Braun
4. Set the post-operative priorities: infection surveillance, anastomosis and stump, adjuvant treatment by histology and haematology follow-up
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 58-year-old man admitted electively. Upper abdominal discomfort; referred after a gastroscopy elsewhere, he has completed five cycles of chemotherapy here and is admitted for an operation. Already under follow-up for a blood disorder. Chief complaint: Upper abdominal discomfort.

**History (as the patient gives it).**
- `hpi` — It started around autumn 2021 — discomfort in the upper belly for three months — and on 22 December I had a gastroscopy at Jilin University First Hospital. They said there was an ulcer-like lesion in the antrum and took a biopsy, then sent me here.
- `pmh` — On 9 September 2021 Jilin University First Hospital diagnosed chronic lymphocytic leukaemia — the small B-cell lymphoma kind, they said. There was no indication to treat it, so it's just been watched.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — Five cycles of chemo here — oxaliplatin through a drip, with capecitabine tablets. I've never had any treatment for the leukaemia.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `abdomen` Abdominal examination: Tender below the xiphoid, without rebound or guarding.
- `nodes` Examine the superficial lymph nodes: No enlarged nodes palpable in either side of the neck, the supraclavicular fossae, axillae or groins.
- `general` General condition, skin and sclerae: Alert and in good spirits; no jaundice of skin or sclerae; heart, lungs, limbs and nervous system unremarkable.

**Records (available from the start).**
- `cll-record` Chronic lymphocytic leukaemia diagnosis (9 September 2021, elsewhere) (essential): Jilin University First Hospital diagnosed chronic lymphocytic leukaemia (small B-cell lymphoma); no indication for treatment, so none was given (the basis of the diagnosis and the stage are not recorded).
- `gastroscopy` Gastroscopy and biopsy (22 December 2021, elsewhere) (essential): An ulcerated lesion of the antrum; chronic gastritis, focally atrophic. Histology: adenocarcinoma, with small foci of atypical lymphoid proliferation in the stroma.
- `bloods` Blood count and tumour markers (first admission) (essential): White cells 24.30 × 10⁹/L, neutrophils 11.5 %, lymphocytes 84.1 %, monocytes 1.1 %, lymphocytes 20.42 × 10⁹/L; CA72-4 10.14 (unit not given), other tumour markers normal. The blood count after chemotherapy is not recorded.
- `ct-baseline` Contrast abdominal CT (5 January 2022, before chemotherapy) (essential): Antral changes, most likely gastric cancer; multiple nodes of varying size around the stomach, in the lesser sac, at the hepatic hilum and beside the aorta, the largest about 1.0 cm in long axis; splenomegaly.
- `chemo-record` Neoadjuvant chemotherapy record (useful): Oxaliplatin with capecitabine for five cycles (doses, the date of the last cycle and side effects are not recorded).
- `ct-restaging` Contrast abdominal CT (1 June 2022, after chemotherapy) (essential): Less thickening of the antral wall; some of the nodes around the stomach, in the lesser sac, at the hepatic hilum and beside the aorta smaller.

**Diagnosis.** Ulcerated adenocarcinoma of the gastric antrum (on biopsy); the presenting CT showed multiple nodes around the stomach, in the lesser sac, at the hepatic hilum and beside the aorta (largest about 1.0 cm) and splenomegaly, and the multidisciplinary team judged it locally advanced; after five cycles of neoadjuvant oxaliplatin and capecitabine the antral thickening and some nodes are smaller. With chronic lymphocytic leukaemia (small B-cell lymphoma), without an indication for treatment.

**Operation.** Laparoscopic radical distal gastrectomy with Billroth II gastrojejunostomy and a jejunojejunal Braun anastomosis — the gastric antrum (near the lesser curve).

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
| 8 | Theatre: checks and anaesthesia | Supine with the legs apart and head-up tilt | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with the legs apart and head-up tilt (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Establish the pneumoperitoneum and place the ports under vision | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Laparoscopic exploration | WHO Time Out before incision (valid) and Establish the pneumoperitoneum and place the ports under vision (valid) | checklist procedure |
| 14 | The operation | Divide the gastrocolic ligament, take the right gastroepiploic vessels, clear the greater-curve and infrapyloric nodes | WHO Time Out before incision (valid) and Laparoscopic exploration (valid) | checklist procedure |
| 15 | The operation | Take the right gastric vessels and divide the duodenum | WHO Time Out before incision (valid) and Divide the gastrocolic ligament, take the right gastroepiploic vessels, clear the greater-curve and infrapyloric nodes (valid) | checklist procedure |
| 16 | The operation | Take the left gastric vessels and clear the lesser-curve and left gastric nodes | WHO Time Out before incision (valid) and Take the right gastric vessels and divide the duodenum (valid) | checklist procedure |
| 17 | The operation | Divide the stomach once the tumour is located | WHO Time Out before incision (valid) and Take the left gastric vessels and clear the lesser-curve and left gastric nodes (valid) | checklist procedure |
| 18 | The operation | Billroth II gastrojejunostomy | WHO Time Out before incision (valid) and Divide the stomach once the tumour is located (valid) | checklist procedure |
| 19 | The operation | Jejunojejunal Braun anastomosis | WHO Time Out before incision (valid) and Billroth II gastrojejunostomy (valid) and decision `braun-purpose` answered | checklist procedure |
| 20 | The operation | Remove the specimen and check the anastomoses and haemostasis | WHO Time Out before incision (valid) and Jejunojejunal Braun anastomosis (valid) | checklist procedure |
| 21 | The operation | Label and send the specimen (read back aloud) | Remove the specimen and check the anastomoses and haemostasis (valid) | checklist other |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Remove the specimen and check the anastomoses and haemostasis (valid) | checklist other |
| 23 | The operation | Release the pneumoperitoneum and close the incision and port sites | WHO Time Out before incision (valid) and Remove the specimen and check the anastomoses and haemostasis (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Release the pneumoperitoneum and close the incision and port sites (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `ports`, `explore`, `greater-curve`, `duodenum`, `lesser-curve`, `gastric-transection`, `gastrojejunostomy`, `braun`, `extraction`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** laparoscopy tower, insufflator, CO₂ supply and energy platform checked; open conversion set on standby.
- **Time Out:** site and side, imaging displayed, insufflation pressure limit, critical steps and when the team would convert to open.
- **Sign Out:** pneumoperitoneum released, port sites checked and fascia closed, specimen retrieved and labelled, counts; for a liver resection the total inflow occlusion (Pringle) time recorded; watch for bleeding, bowel function and shoulder-tip pain.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Laparoscopy SOP: the first entry is made by the technique the team knows and the abdomen is inspected for injury straight away; every further port goes in under direct vision; the lowest insufflation pressure that allows the operation; when the anatomy is unclear the team stops, calls for help or converts — conversion is not failure.
- **Colleagues correct:** Secondary ports can be inserted without looking.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `blind-transection` Divide the stomach without locating the tumour and its margin — [Report] The tumour measured only 2.0 × 1.0 × 0.2 cm in the end and both ends were clear; how it was located is not recorded. [Interpretation] After neoadjuvant chemotherapy a tumour may be small and hard to see or feel laparoscopically; dividing without locating it risks a positive margin or an excessive resection. Confirm its position first, by intra-operative gastroscopy, a pre-operative mark or palpation through a small incision.

## Decisions and their keys

- **`diagnosis`** — Before chemotherapy, which diagnosis and staging assessment fits best? **Key:** Antral adenocarcinoma, locally advanced, alongside untreated chronic lymphocytic leukaemia
- **`plan`** — After five cycles of chemotherapy, what is the next step? **Key:** Laparoscopic radical distal gastrectomy, CLL watched, adjuvant chemotherapy by histology
- **`risk`** — Given his blood disorder and the chemotherapy, what matters most before surgery? **Key:** Recheck counts and clotting after chemo, weigh infection risk, leave the CLL alone
- **`braun-purpose`** — The Billroth II gastrojejunostomy is done and a jejunojejunal Braun anastomosis is planned. What is it mainly for? **Key:** Divert bile from the remnant and decompress the afferent limb
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** Watch temperature, the blood count and signs of infection — infection can be atypical in CLL / Watch drains and the abdomen for duodenal stump or anastomotic leak / Adjuvant chemotherapy by histology through the team, CLL followed by haematology
- **`evidence`** — What does this one case show? **Key:** In this one patient, treating the stomach first and watching the CLL ended without recurrence

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 20 July 2022, under general anaesthesia, a laparoscopic radical gastrectomy: a gastric mass in the antrum near the lesser curve and no clear metastasis in the abdomen; laparoscopic radical distal gastrectomy with Billroth II gastrojejunostomy and a jejunojejunal Braun anastomosis, without incident. The report does not record the extent of the lymphadenectomy, the anastomotic technique, the operating time or blood loss.
- **Pathology report (as reported).** (Distal stomach) gastric glands partly adenomatous with high-grade intraepithelial neoplasia, becoming a well-differentiated adenocarcinoma; Lauren intestinal type; 2.0 × 1.0 × 0.2 cm, focally into the submucosa; no definite lymphovascular or perineural involvement; both ends and the greater omentum free; nodes negative (greater curve 0/6, lesser curve 0/25); stage recorded as 'clinical TNM T1N0Mx'. Immunohistochemistry: MLH1 +, MSH6 +, PMS2 +, HER2 −, Ki-67 70 %, Claudin-18.2 −, P53 10 %. Gene testing after surgery: ERBB2 and IDH1 mutations.
- **Post-operative course and follow-up (as reported).** He was discharged uneventfully and had five more cycles of oxaliplatin and capecitabine; at the last review the tumour markers had fallen to normal and chest and abdominal CT showed no recurrence or metastasis (the length of follow-up is not reported).

## What the report does not say

- Allergies, fasting time, social and family history are not recorded in the report.
- Weight, the post-chemotherapy blood count and clotting, and the operative details are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 040 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the laparoscopic abdominal surgery module). He is presented at the post-chemotherapy admission for surgery, with the vital signs and examination from his first admission. The position, insufflation settings, the order of the lymphadenectomy, extraction and closure, cefazolin, the VTE assessment, the pre-operative recheck of counts and tumour localisation are teaching design on the guidance; the core of the operation (findings, distal gastrectomy, Billroth II, Braun) follows the text. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is a scan with OCR errors, checked against the page image: Ki-67 70 % (OCR '709%5+'), stage T1N0Mx, histology 'becoming a well-differentiated adenocarcinoma', white cells 24.30 × 10⁹/L, lymphocytes 20.42 × 10⁹/L and the 1.0 cm node match the page; the third author, garbled by the OCR, is Shu Zhenbo on the page.
- To verify: CA72-4 is printed as 10.14 with no unit.
- Source inconsistency: The pathological stage after neoadjuvant chemotherapy is printed as 'clinical TNM T1N0Mx', conventionally ypT1N0; the simulation repeats it with that noted.
- DOI: `10.3969/j.issn.1009-9905.2024.09.021` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 刘光帅, 裴论清, 舒振波, 李忠民. 新辅助化疗及手术治疗胃癌合并慢性淋巴细胞白血病1例. 中国现代普通外科进展. 2024;27(9):755-756. doi:10.3969/j.issn.1009-9905.2024.09.021
2. Hallek M, Cheson BD, Catovsky D, Caligaris-Cappio F, Dighiero G, Döhner H, et al. iwCLL guidelines for diagnosis, indications for treatment, response assessment, and supportive management of CLL. Blood. 2018;131(25):2745-2760.
3. Eichhorst B, Ghia P, Bosch F, Clifford R, Gregor M, Guieze R, et al. EHA Guidelines on management of chronic lymphocytic leukemia and Richter transformation. Hemasphere. 2026;10(6):e70403.
4. Al-Batran SE, Bencivenga M, Crosby T, Dinis-Ribeiro M, Huguet F, Lordick F, et al. Gastric and oesophageal cancer: ESMO Clinical Practice Guideline for diagnosis, treatment and follow-up. Ann Oncol. 2026;37(12):1585-1602.
5. Smisim M, Alwahibi M, Aljamlan NF, Shaheen RS, Hamdan M, Khalaf DM, et al. A Systematic Review and Meta-Analysis: Does Braun Anastomosis Improve Billroth II Reconstruction After Distal Gastrectomy? Cureus. 2026;18(1):e100856.
6. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
7. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
8. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
9. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
10. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
11. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
12. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002); iwCLL guidelines for diagnosis, indications for treatment, response assessment and supportive management of CLL (2018); EHA Guidelines on management of chronic lymphocytic leukemia and Richter transformation (2026); ESMO Clinical Practice Guideline: Gastric and oesophageal cancer (2026).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658084/case.json --strict
npm run cc -- cases verify cmcr-1658084
npm run cc -- exec --case cmcr-1658084 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/040.json`; edit the brief, not this file.
