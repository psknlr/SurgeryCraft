# cmcr-1654499: A lump at the tailbone for twenty years, with a dragging feeling for three months · 60-year-old woman (SOP case, dataset item 129)

骶尾部包块二十年，坠胀三个月

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | colorectal-surgery / zh-CN + en |
| SOP module | `colorectal` — Colorectal and pelvic floor surgery (结直肠与盆底手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 129 (`dataset/129_1654499_经腹会阴联合入路手术治疗骶前囊肿1例及文献回顾.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a giant presacral cyst from the history, palpation, rectal examination and pelvic MRI, and explain why it is not needled as a routine
2. Choose the approach from where the cyst's upper and lower poles lie on MRI
3. Prepare for major presacral bleeding and handle it in theatre by pressure first, then exposure, then suture
4. Take a two-team combined operation through the WHO checklist and colorectal SOP — ureter protection, specimen, count before closure
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 60-year-old woman admitted electively. She found a small lump at her tailbone twenty years ago; it has grown slowly over two years, and for three months she has had a dragging feeling there and hard stools every two or three days. Known hypertension and diabetes. Chief complaint: A lump at the sacrococcygeal region for 20 years, with a dragging discomfort for 3 months.

**History (as the patient gives it).**
- `hpi` — Twenty years ago I felt a small lump at my tailbone. It didn't hurt or drag, so I didn't think about it. These last two years it has slowly grown, and three months ago my tailbone started to feel heavy and dragging and uncomfortable.
- `bowels` — For the last three months my stools have been hard and difficult to pass — once every two or three days. I haven't seen any blood.
- `red-flags` — It has never burst or leaked pus, and I haven't had fevers or shivers. My back passage doesn't hurt either.
- `pmh` — I've had high blood pressure for ten years — it once went up to 168 over 86 — and the tablets keep it well controlled. Diabetes for two years, also well controlled. No other long-term illness.
- `psh` — I've never had an operation.
- `medications` — For blood pressure, amlodipine besylate — one tablet once a day; for diabetes, metformin modified-release — two tablets twice a day.
- `allergies` — No, I'm not allergic to any medicine.
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nothing in particular runs in my family.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `cardioresp` General condition, heart and lungs: Alert and well, vital signs stable; heart and lungs normal on examination.
- `sacral-mass` Inspect the anus and palpate the sacrococcygeal lump: The anus looks fairly normal; a 6 cm × 4 cm tense, non-tender mass is palpable at the sacrococcygeal region.
- `dre` Digital rectal examination: Fullness posteriorly and on the right inside the anus; no cauliflower-like mass in the anal canal or rectum; no blood on the glove.

**Records (available from the start).**
- `labs` Pre-operative laboratory tests (including blood group and tumour markers) (essential): Blood count, urine and stool tests, ESR, CRP, liver and renal function, electrolytes, coagulation panel, infection screen, blood group (with Rh typing) and tumour markers done. Tumour markers: CEA 7.98 ng/mL, CA125 58.13 ng/mL, CA19-9 84.28 ng/mL; everything else without clear abnormality (values not given).
- `pelvic-mri` Pelvic MRI, plain and contrast-enhanced (report) (essential): A round abnormal signal in the presacral region, iso- to hyperintense on T1 with multiple septa, restricted diffusion and ring enhancement, about 55 × 86 × 64 mm; behind the anal canal a round lesion, short T1 and long T2, with restricted diffusion and no enhancement, about 75 mm across. No pelvic fluid and no enlarged nodes in the pelvis or either groin. Abnormal presacral and perianal signal — possibly an epidermoid cyst. (Added in the discussion: the upper pole lies above S3 and the lower pole reaches the perianal subcutis; the upper part is a high, multilocular, septated cyst behind the rectum and densely adherent to the sacrum and coccyx; the lower part sits behind the anorectum, close to the anorectal ring and pelvic floor muscles, centred to the right.)

**Diagnosis.** A giant presacral cyst in two parts — an upper multilocular, septated cyst behind the rectum, densely adherent to the sacrum and coccyx and rising above S3, and a lower part behind the anorectum close to the anorectal ring and reaching the perianal subcutis (possibly an epidermoid cyst on MRI); grade 2 hypertension; type 2 diabetes.

**Operation.** Complete excision of a presacral cyst through a combined abdominoperineal approach — the presacral space: lower midline laparotomy plus a perineal incision 2 cm from the right anal margin.

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Mark the operative site (by the operating surgeon, with the patient awake and involved) | Informed consent: operation, site, risks, alternatives and anaesthesia (valid) | checklist procedure |
| 3 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 4 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 5 | Theatre: checks and anaesthesia | Manage the unverified fasting time as unknown and record the precautions | asked `fasting` | other |
| 6 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Mark the operative site (by the operating surgeon, with the patient awake and involved) (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 7 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 8 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 9 | Theatre: checks and anaesthesia | Lithotomy, with a sterile urinary catheter | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Povidone-iodine preparation of abdomen and perineum, and draping | Lithotomy, with a sterile urinary catheter (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin with metronidazole (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Povidone-iodine preparation of abdomen and perineum, and draping (valid) and Cefazolin with metronidazole (prophylaxis) | checklist consult |
| 13 | The operation | Lower midline laparotomy (skirting the umbilicus on the left, pubic symphysis to 2 cm above the umbilicus) | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Explore the abdomen and pelvis, place a wound protector and pack the small bowel upwards | WHO Time Out before incision (valid) and Lower midline laparotomy (skirting the umbilicus on the left, pubic symphysis to 2 cm above the umbilicus) (valid) | checklist procedure |
| 15 | The operation | Lift the sigmoid, incise along the left peritoneal–mesenteric junction, expose and protect the left ureter | WHO Time Out before incision (valid) and Explore the abdomen and pelvis, place a wound protector and pack the small bowel upwards (valid) | checklist procedure |
| 16 | The operation | Mobilise the rectum into the retrorectal space and free the cyst outside its capsule with ultrasonic shears | WHO Time Out before incision (valid) and Lift the sigmoid, incise along the left peritoneal–mesenteric junction, expose and protect the left ureter (valid) | checklist procedure |
| 17 | The operation | Control the presacral venous bleeding: finger pressure, free the adhesions round it, 3-0 absorbable figure-of-eight suture | WHO Time Out before incision (valid) and Mobilise the rectum into the retrorectal space and free the cyst outside its capsule with ultrasonic shears (valid) and decision `presacral-bleed` answered | checklist procedure |
| 18 | The operation | Irrigate the abdomen with plenty of saline, cover the wound with wet packs and hand over to the perineal team | WHO Time Out before incision (valid) and Control the presacral venous bleeding: finger pressure, free the adhesions round it, 3-0 absorbable figure-of-eight suture (valid) | checklist procedure |
| 19 | The operation | Transverse curved incision over the mass, 2 cm from the right anal margin | WHO Time Out before incision (valid) and Irrigate the abdomen with plenty of saline, cover the wound with wet packs and hand over to the perineal team (valid) | checklist procedure |
| 20 | The operation | Open a small hole at the lowest point of the cyst and drain its contents to decompress it | WHO Time Out before incision (valid) and Transverse curved incision over the mass, 2 cm from the right anal margin (valid) | checklist procedure |
| 21 | The operation | After decompression excise the whole cyst along its capsule up to the retrorectal space, meet the abdominal dissection and deliver it | WHO Time Out before incision (valid) and Open a small hole at the lowest point of the cyst and drain its contents to decompress it (valid) | checklist procedure |
| 22 | The operation | Label and send the specimen (read back aloud) | After decompression excise the whole cyst along its capsule up to the retrorectal space, meet the abdominal dissection and deliver it (valid) | checklist other |
| 23 | The operation | Irrigate the pelvis with 1500 mL of sterile water, confirm no active bleeding and close the pelvis | WHO Time Out before incision (valid) and After decompression excise the whole cyst along its capsule up to the retrorectal space, meet the abdominal dissection and deliver it (valid) | checklist procedure |
| 24 | The operation | Irrigate the perineal wound, leave one sacrococcygeal drain and close the perineum in layers | WHO Time Out before incision (valid) and Irrigate the pelvis with 1500 mL of sterile water, confirm no active bleeding and close the pelvis (valid) | checklist procedure |
| 25 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Irrigate the perineal wound, leave one sacrococcygeal drain and close the perineum in layers (valid) | checklist other |
| 26 | The operation | Close the abdomen in layers with three No. 10 nylon tension sutures | WHO Time Out before incision (valid) and Irrigate the perineal wound, leave one sacrococcygeal drain and close the perineum in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 27 | The operation | WHO Sign Out before the patient leaves theatre | Close the abdomen in layers with three No. 10 nylon tension sutures (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 28 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 29 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `laparotomy`, `exploration`, `left-ureter`, `retrorectal-dissection`, `presacral-haemostasis`, `abdominal-irrigation`, `perineal-incision`, `decompression`, `perineal-excision`, `pelvic-irrigation`, `perineal-closure`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** bowel preparation status, lithotomy or prone jack-knife equipment, blood, ERAS measures checked.
- **Time Out:** procedure and approach, positioning risks (nerve compression, compartment), anastomosis or repair plan and stoma site marked if any confirmed.
- **Sign Out:** specimen, anastomosis or repair checked, drains, counts; bowel and bladder function and wound watch afterwards.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Colorectal SOP (ERAS): lithotomy or jack-knife positioning protects nerves and pressure points; anastomosis or repair checked and counts reconciled before closure; early feeding and mobilisation afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `blind-presacral-diathermy` Clamp and diathermise blindly in a pool of presacral bleeding — [Report] The presacral veins are thin, fragile and valveless and tear easily during dissection. [Interpretation] Some retract into the sacral foramina, and blind clamping or repeated diathermy tears the hole wider and makes the bleeding harder to control. Press with a finger first, get blood running, free the adhesions to make room and suture under vision; if a stitch will not hold, pack it and stop trying.
- `preop-needle-biopsy` Needle every such cyst before the operation, through the rectum or perineum — [Guideline] Chinese expert consensus on presacral cysts (English version 2023): routine needle biopsy is not recommended; where malignancy is suspected it can be done. [Interpretation] A needle can rupture and infect the cyst, above all through the rectum; and if the sac is really an anterior sacral meningocele, puncturing or opening it leaks spinal fluid and causes meningitis, so confirm on MRI first that it does not join the spinal canal.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** A giant presacral (retrorectal) developmental cyst
- **`plan`** — Which surgical approach do you choose? **Key:** Complete excision through a combined abdominoperineal approach
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Major presacral bleeding: blood, large-bore access and a haemostasis plan
- **`presacral-bleed`** — Dark blood wells up from the presacral veins as you free the back of the cyst. What is your first move? **Key:** Finger pressure, free the adhesions round it, then suture it
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** Watch the sacrococcygeal drain and remove it once output is low / Control glucose and blood pressure and recheck haemoglobin after the bleed / Watch voiding and continence once the catheter is out
- **`evidence`** — What does this one case show? **Key:** Combined-route excision worked; no recurrence at six months

## The reported course (opened in the review phase)

- **Operation record (as reported).** Under general anaesthesia, lithotomy, sterile urinary catheter, povidone-iodine prep and drapes, and a right internal jugular catheter. Lower midline incision skirting the umbilicus on the left, from the pubic symphysis to 2 cm above the umbilicus; no obvious deposits on liver or spleen, a little pelvic fluid, the mass presacral. Wound protector; small bowel packed into the upper abdomen; sigmoid lifted and the peritoneum opened along its left mesenteric junction with the ureter exposed and protected, the lateral peritoneum opened from the descending–sigmoid junction to the reflection; the rectum carefully separated into the retrorectal space and the presacral mass freed outside its capsule with ultrasonic shears. Abdomen irrigated with plenty of saline and covered with wet packs. Perineal team: transverse curved incision over the mass 2 cm from the right anal margin; capsule intact, mass huge and hard to strip, so it was opened at its lowest point and decompressed — a large amount of cheesy paste; then excised whole along the capsule up to the retrorectal space (part of the adherent anorectal ring taken with it). Pelvis irrigated with 1500 mL of sterile water and closed once dry; perineal wound irrigated with saline, one sacrococcygeal drain, layered closure. Swabs and instruments counted correct, abdomen closed in layers with three No. 10 nylon tension sutures. Presacral venous bleeding occurred and was controlled by finger pressure, freeing the adhesions round it with the ultrasonic shears and a 3-0 Vicryl figure-of-eight stitch; blood loss about 600 mL. The cyst came out whole; opened, its lining was smooth with a little hair; sent for pathology.
- **Pathology report (as reported).** (Sacrococcygeal) cyst wall: a fibrous wall lined by squamous epithelium and pseudostratified ciliated columnar epithelium. With the clinical picture, consistent with a monodermal teratoma.
- **Post-operative course and follow-up (as reported).** Bed rest; urinary and right internal jugular catheters kept; nil by mouth for 3 days with nutritional support, antibiotics (drug and duration not recorded), acid suppression, fluids and wound care. Drain output under 10 mL on day 7, drain removed on day 9, home on day 10. At 3 months: wounds healed, normal bladder and bowel control by her account, Wexner incontinence score 0; MRI showed no abnormal signal in front of the sacrum or behind the anal canal, with post-operative change in the puborectalis at 6 o'clock (lithotomy). At six months no sign of recurrence and no complications.

## What the report does not say

- Fasting time, smoking and alcohol are not recorded in the report.
- Height and weight, antibiotic prophylaxis, operating time, whether blood was transfused and VTE prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 129 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the colorectal and pelvic floor surgery module). The lithotomy details and antibiotic prophylaxis are teaching design on the guidance; the presacral venous bleeding and its control come from the report's discussion and are placed as a step after the retrorectal dissection (the report does not say exactly when it happened). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR numbers were checked against the page images (6 × 4 cm; 55 × 86 × 64 mm; 75 mm; CEA 7.98, CA125 58.13, CA19-9 84.28; BP 168/86 mmHg; 2 cm above the umbilicus; 2 cm from the right anal margin; 1500 mL; three No. 10 nylon sutures; about 600 mL; days 7, 9 and 10); re-check against the PDF.
- Source inconsistency: The source prints CA125 and CA19-9 in ng/mL (they are usually given in U/mL); the simulation keeps the printed units and says so. The specimen's 'little hair' and the pathological diagnosis of a monodermal teratoma are both reported as written.
- Source inconsistency: The source calls the excision complete, yet the cyst was opened at its lowest point and a large amount of its contents let out; the simulation records both, and 'complete' means the whole wall was removed.
- Source inconsistency: The pathology describes squamous and pseudostratified ciliated columnar epithelium and names a monodermal teratoma; the same mix is also seen in a tailgut cyst, which the source does not discuss. The simulation keeps the diagnosis as printed.
- DOI: `10.19668/j.cnki.issn1674-0491.2024.01.019` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 汤艳, 王小峰, 马好, 薛雅红, 樊志敏. 经腹会阴联合入路手术治疗骶前囊肿1例及文献回顾. 结直肠肛门外科. 2024;30(1):98-102. doi:10.19668/j.cnki.issn1674-0491.2024.01.019
2. Wang G, Miao C. Chinese expert consensus on standardized treatment for presacral cysts. Gastroenterol Rep (Oxf). 2023;11:goac079.
3. Gustafsson UO, Rockall TA, Wexner S, How KY, Emile S, Marchuk A, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations 2025. Surgery. 2025;184:109397.
4. Sahin N, Genc M, Kasap E, Solak A, Korkut B, Yilmaz E. Anterior sacral meningocele masquerading as an ovarian cyst: a rare clinical presentation associated with Marfan syndrome. Clin Pract. 2015;5(2):752.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society guidelines for perioperative care in elective colorectal surgery (2025); Chinese expert consensus on standardized treatment for presacral cysts (English version 2023); SHEA/IDSA/APIC strategies to prevent surgical site infections (2022 update).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654499/case.json --strict
npm run cc -- cases verify cmcr-1654499
npm run cc -- exec --case cmcr-1654499 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/129.json`; edit the brief, not this file.
