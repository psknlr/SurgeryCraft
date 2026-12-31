# cmcr-1652003: Cough with blood for six months, back again for three weeks · 55-year-old woman (SOP case, dataset item 138)

咳嗽咳血半年，再发20余天

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 55 minutes |
| Specialty / languages | otolaryngology, oncology / zh-CN + en |
| SOP module | `head-neck` — Thyroid, parathyroid and laryngotracheal surgery (甲状腺、甲状旁腺与喉气管手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 138 (`dataset/138_1652003_局部晚期甲状腺乳头状癌侵犯气管一期重建气管1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose papillary thyroid cancer invading the tracheal lumen from the pathology review, needle biopsy, imaging and laryngoscopy, correcting the outside diagnoses
2. Choose between shaving, window resection and sleeve resection by the depth and extent of tracheal invasion
3. Plan staged ventilation for a 5.66 mm airway and confirm it at the Sign In
4. Decide the fate of an encased recurrent laryngeal nerve by the pre-operative cord function, and protect the only remaining nerve
5. Plan the post-operative care: protecting the anastomosis, watching calcium, and radioiodine

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 55-year-old woman admitted electively. Six months ago she had a cough with blood that settled with symptomatic treatment; it came back over 20 days ago. She had a laryngoscopy, CT and biopsy elsewhere and has been referred on. Chief complaint: Cough and coughing up blood for six months, recurring for over 20 days.

**History (as the patient gives it).**
- `hpi` — Six months ago, for no reason I know of, I started coughing and bringing up blood, mostly at night. The local hospital treated the symptoms and it settled. Just over twenty days ago the cough and the blood came back. Two bouts altogether, never very much.
- `airway-voice` — None of those. No tightness, not short of breath, my voice isn't hoarse, drinks don't make me choke, and swallowing doesn't hurt or stick.
- `pmh` — I've always been healthy — nothing wrong before this.
- `psh` — I had my gallbladder taken out.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `outside-records` Outside records (laryngoscopy, neck CT, tracheal biopsy) (useful): Laryngoscopy: a dark red growth below the glottis (printed as 'subglottic main bronchus'). Plain and contrast neck CT: possible lymphoma at the lower pole of the left thyroid, carcinoma not excluded. Tracheal biopsy: invasive adenocarcinoma.
- `biopsy-review` Tracheal biopsy, pathology review here (essential): Invasive carcinoma in the tracheal mucosa: infiltrating papillary thyroid carcinoma.
- `fna-us` Thyroid and neck ultrasound with thyroid needle biopsy (essential): Ultrasound: papillary carcinoma of the left thyroid lobe, no metastatic neck nodes. Needle biopsy: papillary thyroid carcinoma.
- `airway-3d` Three-dimensional airway reconstruction (essential): The tumour involves 45 mm of trachea and half the circumference at its widest; its lower edge is 70 mm above the carina and its upper edge 14 mm below the glottis; the narrowest lumen is 5.66 mm wide, 30 mm below the glottis.
- `neck-mri` Neck MRI with contrast (essential): Tumour invading the trachea, oesophagus, cricoid cartilage, recurrent laryngeal nerve and strap muscles, with no abnormal nodes; the left tracheo-oesophageal groove fat plane is lost (preserved on the right); the tumour protrudes into the tracheal lumen, narrowing it; the oesophagus is compressed, its muscle layer without obvious invasion (figure legend).
- `neck-ct` Neck CT, plain and contrast (useful): Tumour involving the trachea and cricoid cartilage, its lower pole at the level of the brachiocephalic trunk.
- `laryngoscopy` Laryngoscopy (essential): Reduced movement of the left vocal cord (slightly limited abduction on inspiration); tumour invading the trachea seen below the glottis.
- `gastroscopy` Upper GI endoscopy (useful): Smooth oesophageal mucosa, no mass or erosion.
- `thyroid-labs` Pre-operative thyroid function, PTH and vitamin D (useful): Thyroid function normal; iPTH 15.73 pg/ml (near the lower limit); 25-hydroxyvitamin D 19.45 μg/L (low).
- `pft` Pulmonary function tests (useful): No significant abnormality on pre-operative lung function.

**Diagnosis.** Papillary carcinoma of the left thyroid lobe (T4aN0M0, stage III) invading the trachea (rings 1–5, intraluminal, narrowest lumen 5.66 mm), cricoid cartilage, oesophagus, strap muscles and the left recurrent laryngeal nerve (reduced left cord movement).

**Operation.** Left neck dissection (levels II–IV and VI), extended radical thyroidectomy (total thyroidectomy, tracheal sleeve resection, local shave of the cricoid, resection of the left recurrent laryngeal nerve), end-to-end tracheal reconstruction with laryngeal release, and parathyroid autotransplantation — the neck (left neck dissection) and the cervical trachea.

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Mark the operative site (by the operating surgeon, with the patient awake and involved) | Informed consent: operation, site, risks, alternatives and anaesthesia (valid) | checklist procedure |
| 3 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 4 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 5 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | other |
| 6 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Mark the operative site (by the operating surgeon, with the patient awake and involved) (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 7 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 8 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 9 | Theatre: checks and anaesthesia | Supine, shoulder roll, neck extended (flexed for the anastomosis) | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, shoulder roll, neck extended (flexed for the anastomosis) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Ampicillin–sulbactam (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Ampicillin–sulbactam (prophylaxis) | checklist consult |
| 13 | The operation | Left neck dissection of levels II–IV first | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Remove the right thyroid lobe, carefully protecting the right recurrent laryngeal nerve | WHO Time Out before incision (valid) and Left neck dissection of levels II–IV first (valid) | checklist procedure |
| 15 | The operation | Enter the trachea at the lower border of the cricoid and ventilate through a 6.5 mm tube in the distal trachea | WHO Time Out before incision (valid) and Remove the right thyroid lobe, carefully protecting the right recurrent laryngeal nerve (valid) | checklist procedure |
| 16 | The operation | En bloc resection of the tumour, the involved trachea (about 4.5 cm) and the left recurrent laryngeal nerve; cricoid shaved; margins to frozen section | WHO Time Out before incision (valid) and Enter the trachea at the lower border of the cricoid and ventilate through a 6.5 mm tube in the distal trachea (valid) and decision `rln` answered | checklist procedure |
| 17 | The operation | Label and send the specimen (read back aloud) | En bloc resection of the tumour, the involved trachea (about 4.5 cm) and the left recurrent laryngeal nerve; cricoid shaved; margins to frozen section (valid) | checklist other |
| 18 | The operation | Release: divide the supra- and infrahyoid muscles, excise the hyoid and the superior thyroid horns, drop the larynx 2 cm and free about 2 cm of distal trachea | WHO Time Out before incision (valid) and En bloc resection of the tumour, the involved trachea (about 4.5 cm) and the left recurrent laryngeal nerve; cricoid shaved; margins to frozen section (valid) | checklist procedure |
| 19 | The operation | Three 3-0 Prolene sutures from the membranous trachea to the cricoid plate, then a 7.5 mm oral tube over a wire past the anastomosis | WHO Time Out before incision (valid) and Release: divide the supra- and infrahyoid muscles, excise the hyoid and the superior thyroid horns, drop the larynx 2 cm and free about 2 cm of distal trachea (valid) | checklist procedure |
| 20 | The operation | Interrupted sutures from the cricoid arch to the tracheal ring, 5 mm apart, completing the end-to-end anastomosis | WHO Time Out before incision (valid) and Three 3-0 Prolene sutures from the membranous trachea to the cricoid plate, then a 7.5 mm oral tube over a wire past the anastomosis (valid) | checklist procedure |
| 21 | The operation | Clear level VI, protect the right recurrent laryngeal nerve and autotransplant the parathyroid into sternocleidomastoid | WHO Time Out before incision (valid) and Interrupted sutures from the cricoid arch to the tracheal ring, 5 mm apart, completing the end-to-end anastomosis (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Clear level VI, protect the right recurrent laryngeal nerve and autotransplant the parathyroid into sternocleidomastoid (valid) | checklist other |
| 23 | The operation | Haemostasis, close the wound and stitch the chin skin to the chest skin in a flexed position | WHO Time Out before incision (valid) and Clear level VI, protect the right recurrent laryngeal nerve and autotransplant the parathyroid into sternocleidomastoid (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Haemostasis, close the wound and stitch the chin skin to the chest skin in a flexed position (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `left-neck`, `right-lobe`, `tracheal-entry`, `resection`, `release`, `posterior-wall`, `anterior-wall`, `level-vi`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** difficult and shared airway plan, recurrent laryngeal nerve monitoring if planned, airway fire risk, spare tubes and tracheostomy set.
- **Time Out:** side and extent, imaging displayed, nerve monitoring baseline if monitoring is used, ventilation mode and energy-device rules confirmed.
- **Sign Out:** nerve monitoring signal if used, haemostasis (Valsalva test), drains and airway (tube kept or not), specimens; breathing, neck swelling or haematoma (a suture or clip removal kit at the bedside) and hypocalcaemia watched afterwards.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Head and neck SOP: the airway plan first; the recurrent laryngeal nerve exposed and protected, with vagus and RLN baselines first when it is monitored; oxygen lowered and diathermy avoided when the airway is opened (fire); breathing, neck haematoma (the wound can be opened at the bedside at once) and calcium watched afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `right-rln-blind` Clamp and diathermy level VI tissue without seeing the right recurrent laryngeal nerve — [Interpretation] The left nerve has been resected and the right is the only working one; injure it and both cords are paralysed, the airway closes as soon as the tube comes out, and she needs a tracheostomy. The right nerve is exposed along its course first, without traction or heat. [Report] The authors too say the reconstruction would then be meaningless.
- `anastomosis-tension` Pull the ends together and tie without any release — [Interpretation] After about 4.5 cm of trachea is gone, pulling the ends straight together puts the anastomosis under tension, inviting dehiscence and fistula. [Report] The larynx was dropped 2 cm and about 2 cm of distal trachea freed first, and afterwards the neck was kept flexed with the chin stitched to the chest.

## Decisions and their keys

- **`diagnosis`** — Putting the outside and our own results together, what is the diagnosis? **Key:** Papillary thyroid cancer invading the tracheal lumen (T4a)
- **`plan`** — How should the trachea be dealt with? **Key:** Tracheal sleeve resection with primary end-to-end anastomosis
- **`risk`** — The narrowest lumen is 5.66 mm. How is the airway managed? **Key:** A small oral tube, staged ventilation, no preliminary tracheostomy
- **`rln`** — The left recurrent laryngeal nerve is encased and the left cord moved poorly before surgery. What happens to the nerve? **Key:** Resect the encased left nerve, guard the right
- **`postop`** — Which belong in the post-operative plan? (Select all that apply) **Key:** Ventilation in ICU, neck kept flexed with the chin stitch in place / Watch calcium and PTH, and replace calcium promptly / High-risk: radioiodine, then TSH suppression
- **`evidence`** — What does this one case show? **Key:** Sleeve resection with primary repair worked here, no recurrence at 2 years

## The reported course (opened in the review phase)

- **Operation record (as reported).** Left neck dissection (II–IV, VI), extended radical thyroidectomy, tracheal reconstruction and parathyroid autotransplantation. A 5.5 mm oral tube; left levels II–IV cleared first, the right lobe removed with the right nerve protected. The left lobe and isthmus tumour invaded the trachea, oesophageal muscle and cricoid and encased the nerve; the trachea was entered at the lower border of the cricoid, rings 1–5 involved, the rings mobilised and a 6.5 mm tube placed distally; the tumour, about 4.5 cm of trachea and the nerve removed whole, the cricoid shaved, frozen margins clear. The supra- and infrahyoid muscles divided, hyoid and superior thyroid horns excised, the larynx dropped 2 cm and 2 cm of distal trachea freed; three 3-0 Prolene sutures from the membranous trachea to the cricoid plate, a 7.5 mm non-reinforced tube passed orally over a wire, and the cricoid arch sutured to the tracheal ring at 5 mm intervals. Level VI cleared with the right nerve protected and a parathyroid implanted into the sternocleidomastoid. Afterwards the head was flexed and the chin skin stitched to the chest.
- **Pathology report (as reported).** Papillary carcinoma of the left lobe invading the trachea and the surrounding striated muscle; papillary microcarcinoma in the right lobe; left level II–IV and VI nodes free of tumour.
- **Post-operative course and follow-up (as reported).** She was ventilated in ICU for 6 days and then extubated, without breathlessness. Laryngoscopy at 2 weeks: lumen open, sutures in place, left cord fixed, no glottic narrowing, white membrane over the anastomosis. Neck CT at one month: more subcutaneous soft tissue in the operative field, no residual tumour, open lumen, no fistula. iPTH 2.52 pg/ml on day 1 and 8.62 pg/ml at one month; thyroglobulin 4.45 ng/ml at day 10 and 16 ng/ml after a month off iodine. High recurrence risk: radioiodine at one month, then TSH suppression; stimulated thyroglobulin 0.991 ng/ml a month after radioiodine and no mass or abnormal nodes on ultrasound. At two years thyroglobulin was 0.62 ng/ml with no local recurrence on imaging.

## What the report does not say

- Medicines, allergies, fasting time, family history and smoking or alcohol are not recorded; nor are vital signs or a physical examination.
- Antibiotic prophylaxis, the operative position, nerve monitoring, drains, operating time and blood loss are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 138 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the thyroid, parathyroid and laryngotracheal surgery module). Antibiotic prophylaxis, the operative position, the fire precautions when the airway is opened and the nerve-monitoring line in the Time Out are teaching design on the guidance; the steps, tube sizes and numbers follow the report. The report records no physical examination, so the case has none. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source has a text layer; the reconstruction figures (45 mm, half, 70 mm, 14 mm, 5.66 mm, 30 mm) and the laboratory values were checked.
- Source inconsistency: The oesophageal involvement is described inconsistently: the abstract and the operation say the muscle layer was invaded, the MRI legend says the muscle layer was not obviously invaded, and the discussion speaks of adventitial adhesion; the simulation copies each as printed.
- Source inconsistency: The abstract's laryngoscopy places the growth in the 'mid-trachea', the text and legend below the glottis, and the outside report in the 'subglottic main bronchus'; the simulation follows the reconstruction (upper edge 14 mm below the glottis).
- Source inconsistency: The left cord: the abstract says it 'moved poorly', the examination 'reduced movement', the discussion 'palsy'; the consensus the authors cite advises resecting an encased nerve for palsy. The simulation gives the wording as printed.
- DOI: the source prints `10.3760/cma.j.cmcr20251110-05203`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 赵君杰, 闫静, 任晓勇. 局部晚期甲状腺乳头状癌侵犯气管一期重建气管1例. 中国临床案例成果数据库. 2025;7.
2. Shindo ML, Caruana SM, Kandil E, McCaffrey JC, Orloff LA, Porterfield JR, et al. Management of invasive well-differentiated thyroid cancer: an American Head and Neck Society consensus statement. Head Neck. 2014;36(10):1379-1390.
3. Ringel MD, Sosa JA, et al. 2025 American Thyroid Association Management Guidelines for Adult Patients with Differentiated Thyroid Cancer. Thyroid. 2025;35(8).
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Randolph GW, Dralle H; International Intraoperative Monitoring Study Group. Electrophysiologic recurrent laryngeal nerve monitoring during thyroid and parathyroid surgery: international standards guideline statement. Laryngoscope. 2011;121 Suppl 1:S1-16.
11. Schneider R, Randolph GW, Dionigi G, Wu CW, Barczynski M, Chiang FY, et al. International neural monitoring study group guideline 2018 part I: staging bilateral thyroid surgery with monitoring loss of signal. Laryngoscope. 2018;128 Suppl 3:S1-S17.
12. Ringel MD, Sosa JA, Baloch Z, Bischoff L, Bloom G, Brent GA, et al. 2025 American Thyroid Association Management Guidelines for Adult Patients with Differentiated Thyroid Cancer. Thyroid. 2025;35(8):841-985.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); International Intraoperative Monitoring Study Group: electrophysiologic recurrent laryngeal nerve monitoring during thyroid and parathyroid surgery, international standards guideline statement (2011); International Neural Monitoring Study Group guideline 2018, part I: staging bilateral thyroid surgery after loss of signal; 2025 American Thyroid Association Management Guidelines for Adult Patients with Differentiated Thyroid Cancer; ASA Practice Advisory for the Prevention and Management of Operating Room Fires (2013); American Head and Neck Society consensus statement on the management of invasive well-differentiated thyroid cancer (2014); American Thyroid Association Management Guidelines for Adult Patients with Differentiated Thyroid Cancer (2025; the recommendations on radioiodine, TSH and extrathyroidal extension were read, not the whole document).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1652003/case.json --strict
npm run cc -- cases verify cmcr-1652003
npm run cc -- exec --case cmcr-1652003 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/138.json`; edit the brief, not this file.
