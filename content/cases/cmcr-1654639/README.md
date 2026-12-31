# cmcr-1654639: Abdominal pain and weight loss — readmitted three months on · 57-year-old man (SOP case, dataset item 122)

腹痛伴消瘦，三个月后再次入院

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 55 minutes |
| Specialty / languages | hepatobiliary-surgery, general-surgery, oncology / zh-CN + en |
| SOP module | `open-abdominal` — Open abdominal and hepatopancreatobiliary surgery (开放腹部与肝胆胰手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 122 (`dataset/122_1654639_一例FOLFIRINOX方案转化治疗后胰腺癌进展患者的手术治疗与疗效评估.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Judge response and progression of pancreatic cancer after neoadjuvant chemotherapy from imaging, tumour markers and pathology
2. Explain why progression with arterial encasement calls for a multidisciplinary decision, and why surgery here is contested
3. Take a pancreatoduodenectomy through the WHO checklist and the open abdominal SOP — blood and vascular control, the venous plane, a gastroduodenal test clamp, frozen-section margins and counts
4. Set the early post-operative watch and the adjuvant plan after pancreatoduodenectomy
5. Read a single case report's conclusions critically

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 57-year-old man readmitted electively. Seen three months ago with two weeks of abdominal pain and weight loss; since then investigated here and given three courses of treatment; admitted now to decide the next step. Chief complaint: Abdominal pain and weight loss for two weeks (first seen three months ago).

**History (as the patient gives it).**
- `hpi` — I came in mid-September: my tummy had hurt for a fortnight and I'd clearly lost weight. They took blood, did a CT and an endoscope with an ultrasound that took a needle sample.
- `treatment` — Three rounds of chemo — on 1 October, 2 November and 23 November, several drugs each time. Now I'm back for the check-up and to see what's next.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `markers-sep` Tumour markers at first presentation (17 September 2021) (essential): CEA 23.39 μg/L, CA 19-9 227.30 kU/L (reference: CEA 0.00–5.00 μg/L, CA 19-9 0.00–37.00 kU/L, from the report's Figure 6).
- `ct-initial` Pancreatic contrast CT at presentation, September 2021 (report) (essential): A tumour of the pancreatic head with duct dilatation; the body and tail swollen with surrounding exudate and fluid. Figure legend: the head and neck tumour involves the common hepatic, proper hepatic and left gastric arteries with 180–270° encasement.
- `eus-fna` EUS-guided fine-needle aspiration biopsy (pathology) (essential): Areas of moderate to severe dysplasia (high-grade intraepithelial neoplasia); a pancreatic malignancy is considered.
- `chemo-record` Neoadjuvant chemotherapy record (FOLFIRINOX, three cycles) (useful): Assessed on imaging as borderline resectable; three cycles of neoadjuvant FOLFIRINOX on 1 October, 2 November and 23 November 2021: oxaliplatin 100 mg d1, irinotecan 240 mg d1, fluorouracil 4.25 g d1, with calcium folinate 0.7 g, atropine 0.25 mg, tropisetron 2 mg, thalidomide one tablet twice daily and methylprednisolone sodium succinate 20 mg once daily.
- `markers-dec` Tumour markers on readmission (December 2021) (essential): CEA 44.86 μg/L, CA 19-9 104.80 kU/L.
- `ct-restaging` Restaging pancreatic contrast CT after chemotherapy, December 2021 (report) (essential): Tumour progression compared with the previous scan. Figure legend: less peripancreatic exudate; the pancreas atrophic and stiff; the common hepatic, proper hepatic, gastroduodenal and left gastric arteries encased through 360°, the coeliac trunk partly encased; the tumour larger than three months before.

**Diagnosis.** A malignant tumour of the pancreatic head and neck (high-grade intraepithelial neoplasia on EUS-FNA, pancreatic cancer considered), borderline resectable at presentation; local progression after three cycles of neoadjuvant FOLFIRINOX — the common hepatic, proper hepatic, gastroduodenal and left gastric arteries encased through 360°, the coeliac trunk partly encased, CEA up to 44.86 μg/L.

**Operation.** Radical pancreatoduodenectomy (further pancreatic resection after a positive frozen-section margin), with pancreaticojejunostomy and end-to-side hepaticojejunostomy — the pancreatic head and neck (upper abdomen).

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
| 12 | The operation | Laparotomy and exploration | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Divide the intra-abdominal adhesions | WHO Time Out before incision (valid) and Laparotomy and exploration (valid) | checklist procedure |
| 14 | The operation | Dissect the hepatoduodenal ligament, clear the nodal tissue and expose the proper and common hepatic, gastroduodenal and right gastric arteries | WHO Time Out before incision (valid) and Divide the intra-abdominal adhesions (valid) | checklist procedure |
| 15 | The operation | Ligate and divide the bile duct and cystic artery, remove the gallbladder, prepare the common hepatic duct | WHO Time Out before incision (valid) and Dissect the hepatoduodenal ligament, clear the nodal tissue and expose the proper and common hepatic, gastroduodenal and right gastric arteries (valid) | checklist procedure |
| 16 | The operation | Kocher manoeuvre to expose the back of the pancreatic head | WHO Time Out before incision (valid) and Ligate and divide the bile duct and cystic artery, remove the gallbladder, prepare the common hepatic duct (valid) | checklist procedure |
| 17 | The operation | Divide the pancreatic neck, resect the proximal pancreas and send the margin for frozen section | WHO Time Out before incision (valid) and Kocher manoeuvre to expose the back of the pancreatic head (valid) | checklist procedure |
| 18 | The operation | Resect the stomach (extent not stated) and remove the pancreatoduodenectomy specimen | WHO Time Out before incision (valid) and Divide the pancreatic neck, resect the proximal pancreas and send the margin for frozen section (valid) | checklist procedure |
| 19 | The operation | Positive frozen-section margin: resect more pancreas, leaving about 3 cm | WHO Time Out before incision (valid) and Resect the stomach (extent not stated) and remove the pancreatoduodenectomy specimen (valid) and decision `margin-plan` answered | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Positive frozen-section margin: resect more pancreas, leaving about 3 cm (valid) | checklist other |
| 21 | The operation | Pancreaticojejunostomy | WHO Time Out before incision (valid) and Positive frozen-section margin: resect more pancreas, leaving about 3 cm (valid) | checklist procedure |
| 22 | The operation | End-to-side hepaticojejunostomy | WHO Time Out before incision (valid) and Pancreaticojejunostomy (valid) | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and End-to-side hepaticojejunostomy (valid) | checklist other |
| 24 | The operation | Check haemostasis and the anastomoses, close the abdomen | WHO Time Out before incision (valid) and End-to-side hepaticojejunostomy (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Check haemostasis and the anastomoses, close the abdomen (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `exploration`, `adhesiolysis`, `hepatoduodenal`, `biliary`, `kocher`, `neck`, `gastrectomy`, `margin`, `pancreaticojejunostomy`, `hepaticojejunostomy`, `closure`; the closing count comes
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

- `neck-before-pv-plane` Divide the pancreatic neck before the portal–superior mesenteric vein plane is confirmed — [Report] The tumour was densely stuck to the left side of the portal vein and the splenic vein origin. [Interpretation] Dividing the neck before the venous plane behind it is confirmed can tear the portal or superior mesenteric vein, with bleeding that is hard to control. Expose the SMV below the neck and the portal vein above, tunnel under vision with proximal and distal control ready, then divide; if it will not open, stop and rethink, do not force it.
- `gda-untested` Tie the gastroduodenal artery without a test clamp first — [Report] The restaging CT shows the common hepatic artery encased through 360° and the coeliac trunk partly encased. [Interpretation] The liver may depend on retrograde flow through the gastroduodenal artery; tying it untested can leave the liver and the hepaticojejunostomy ischaemic. Test-clamp it and confirm the proper hepatic artery still pulses before dividing it.

## Decisions and their keys

- **`diagnosis`** — After three cycles, where does his disease stand? **Key:** Pancreatic head cancer that progressed locally on FOLFIRINOX
- **`plan`** — He has progressed on chemotherapy. How is the next step decided? **Key:** MDT review: change the chemotherapy first, operate only selectively
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Major bleeding and a positive margin: blood, vascular control, frozen section
- **`margin-plan`** — Frozen section reports the pancreatic margin positive. What now? **Key:** Resect more towards the tail, keeping a working remnant
- **`postop`** — In the early post-operative period, what are the priorities? (Select all that apply) **Key:** Watch for pancreatic fistula, haemorrhage and delayed gastric emptying / Recheck the markers and plan adjuvant therapy as a team / Follow nutrition, albumin, glucose and renal function
- **`evidence`** — What does this one case show? **Key:** The markers fell after surgery, but he died of renal failure six months on

## The reported course (opened in the review phase)

- **Operation record (as reported).** Readmitted on 1 December 2021 with CEA 44.86 μg/L and CA 19-9 104.80 kU/L and a CT showing progression; after multidisciplinary review a radical pancreatoduodenectomy was done on 6 December 2021. The tumour was densely stuck to the left side of the portal vein and the splenic vein origin; tissue around the left hepatoduodenal ligament, the common hepatic and splenic arteries, the coeliac trunk and the SMA root was hard, with many enlarged nodes. Adhesions were divided; the hepatoduodenal ligament was dissected and cleared, exposing the proper and common hepatic, gastroduodenal and right gastric arteries; the bile duct and cystic artery were ligated and divided, the gallbladder removed and the common hepatic duct prepared; a Kocher manoeuvre exposed the back of the head and the proximal pancreas was resected; the stomach was then resected and a pancreaticojejunostomy and end-to-side hepaticojejunostomy made. When frozen section showed a positive margin more pancreas was removed, leaving about 3 cm, so the two anastomoses lay far apart. There was no active bleeding.
- **Pathology report (as reported).** Moderately differentiated pancreatic ductal adenocarcinoma, focally poorly to moderately differentiated, with necrosis. Immunohistochemistry: CK+, CK7+, CK19+, MUC1+, MUC5AC focally +, MUC6 focally +, MUC2 (result blank in the source), CK20 (result blank in the source), Ki-67 30%, p53 focally +. CES2: not expressed in the tumour or the adjacent pancreas.
- **Post-operative course and follow-up (as reported).** CEA was 13.2 μg/L on day 2 and both markers kept falling on regular checks (the report's Figure 6: CEA 13.2 → 6.56 → 5.42 → 5.35 μg/L, CA 19-9 32.9 → 15.1 → 11 kU/L), the CA 19-9 to normal. His hypoalbuminaemia never corrected; nephrology diagnosed membranous nephropathy and treated the proteinuria with cyclophosphamide, so post-operative IV chemotherapy was abandoned. Drug-sensitivity testing on a patient-derived tumour-like cell cluster model favoured gemcitabine with erlotinib (46% kill rate), but it could not be given. From 19 January 2022 he took oral S-1 60 mg twice daily, four weeks on and two off. He died of renal failure on 27 June 2022.

## What the report does not say

- Past medical and surgical history, medicines, allergies, fasting time, family history and smoking or alcohol are not recorded; nor are the admission examination or vital signs.
- The anaesthetic, incision, operating time, blood loss, transfusion, drains, antibiotic prophylaxis and VTE prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 122 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the open abdominal and hepatopancreatobiliary surgery module). The report does not state the approach; the operation is modelled as an open pancreatoduodenectomy under the open abdominal module. To avoid giving the diagnosis away the complaint reads 'abdominal pain and weight loss (first seen three months ago)'. The anaesthetic, position, antibiotic prophylaxis, confirming the venous plane before dividing the neck and the gastroduodenal test clamp are teaching design based on the guidance. The report has no physical examination, so every examination is answered as unrecorded. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The post-operative marker values were checked against the data labels of the report's Figure 6 (its post-operative dates fit the text: 8 December is day 2); the author list was extracted with pdfminer (王也, 章佳晨, 刘凌, 徐孙兵, 贾长库) — check it against the journal's web page.
- Source inconsistency: The case section calls the tumour borderline resectable at presentation, the discussion calls it unresectable on pre-operative imaging; the abstract speaks of three months of chemotherapy, though the three cycles ran from 1 October to 23 November.
- Source inconsistency: Figure 6's date axis (2021/06/21, 2021/07/01…) does not match the first presentation date in the text (17 September 2021); the simulation quotes only the post-operative values, not their dates.
- Source inconsistency: The authors describe a good prognosis with promising long-term survival, yet he died of renal failure about six months later; the MUC2 and CK20 results are blank in the source; Figure 3's legend labels the GDA as 'common hepatic artery' and the SMA as 'upper abdominal aorta'.
- DOI: `10.11952/j.issn.1007-1954.2024.05.008` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 王也, 章佳晨, 刘凌, 徐孙兵, 贾长库. 一例FOLFIRINOX方案转化治疗后胰腺癌进展患者的手术治疗与疗效评估. 肝胆胰外科杂志. 2024;36(5):297-301. doi:10.11952/j.issn.1007-1954.2024.05.008
2. Bassi C, Marchegiani G, Dervenis C, et al. The 2016 update of the International Study Group (ISGPS) definition and grading of postoperative pancreatic fistula: 11 years after. Surgery. 2017;161(3):584-591.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Melloul E, Lassen K, Roulin D, Grass F, Perinel J, Adham M, et al. Guidelines for perioperative care for pancreatoduodenectomy: Enhanced Recovery After Surgery (ERAS) recommendations 2019. World J Surg. 2020;44(7):2056-2084.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society guidelines for perioperative care for pancreatoduodenectomy (2019); NCCN Clinical Practice Guidelines in Oncology: Pancreatic Adenocarcinoma (version 2.2025); International Study Group of Pancreatic Surgery (ISGPS): 2016 update of the definition and grading of postoperative pancreatic fistula (2017).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654639/case.json --strict
npm run cc -- cases verify cmcr-1654639
npm run cc -- exec --case cmcr-1654639 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/122.json`; edit the brief, not this file.
