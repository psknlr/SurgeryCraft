# cmcr-1654676: A lump on the thyroid, found just over ten days ago · 65-year-old woman (SOP case, dataset item 117)

发现甲状腺肿物10余天

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | general-surgery / zh-CN + en |
| SOP module | `head-neck` — Thyroid, parathyroid and laryngotracheal surgery (甲状腺、甲状旁腺与喉气管手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 117 (`dataset/117_1654676_经胸乳入路腔镜巨大甲状旁腺囊肿切除1例报告.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Assess a giant cystic neck lesion from the examination, ultrasound, CT and hormones, and recognise that parathyroid cysts are often taken for thyroid cysts
2. Plan the airway for a patient whose trachea is compressed, and prepare to protect the recurrent laryngeal nerve
3. Take an endoscopic chest-breast operation through the WHO checklist and head-and-neck SOP, decompressing in a controlled way when the cyst cannot be removed whole
4. Set the priorities after neck surgery: haematoma and airway, voice, calcium and parathyroid hormone
5. State what one case with a telephone follow-up can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 65-year-old woman admitted electively. Just over ten days ago a lump was found on the right side of her thyroid; ultrasound and a neck CT have been done. Chief complaint: A lump on the thyroid, found just over ten days ago.

**History (as the patient gives it).**
- `hpi` — Just over ten days ago — on the right side of my neck, on the thyroid. I can't tell you much more than that.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `neck-mass` Palpate the mass in the right thyroid lobe: A mass about 7 cm across at the lower pole of the right thyroid lobe, well defined, extending down behind the sternum; its lower edge cannot be felt.
- `swallow` Ask her to swallow and watch the mass: The mass moves up and down with swallowing.

**Records (available from the start).**
- `ultrasound` Thyroid ultrasound (report) (essential): A cystic echo about 7.1 cm × 4.0 cm in the right thyroid lobe; a cystic lesion of the right thyroid lobe is considered.
- `ct` Neck CT (report) (essential): A mass in the right thyroid lobe compressing the trachea.
- `hormones` Pre-operative thyroid hormones and parathyroid hormone (essential): Pre-operative thyroid hormones and parathyroid hormone were within the normal range (the values, and the calcium, are not given in the report).

**Diagnosis.** A giant right parathyroid cyst (at the position of the right inferior parathyroid, about 7.1 × 4.0 cm on ultrasound, extending behind the sternum and compressing the trachea; parathyroid hormone normal before surgery); taken before surgery for a cyst of the right thyroid lobe, and confirmed by frozen and paraffin sections.

**Operation.** Endoscopic excision of the right neck cyst via the chest-breast approach under general anaesthesia — the cyst behind the lower pole of the right thyroid lobe, through both areolae and the right chest wall.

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
| 9 | Theatre: checks and anaesthesia | Head-up supine with the legs apart, shoulder roll and neck extended | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Head-up supine with the legs apart, shoulder roll and neck extended (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) | checklist consult |
| 12 | The operation | Three chest incisions: right areola 11 o'clock, right breast 3 o'clock camera port, left areola 11 o'clock | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Inject adrenaline-saline under the skin up to the sternal notch, make the subcutaneous tunnels with the dissector and place the trocars | WHO Time Out before incision (valid) and Three chest incisions: right areola 11 o'clock, right breast 3 o'clock camera port, left areola 11 o'clock (valid) | checklist procedure |
| 14 | The operation | Free the subcutaneous tissue and platysma, out on each side over sternocleidomastoid, to make the working space | WHO Time Out before incision (valid) and Inject adrenaline-saline under the skin up to the sternal notch, make the subcutaneous tunnels with the dissector and place the trocars (valid) | checklist procedure |
| 15 | The operation | Open the cervical linea alba with the ultrasonic shears and free the strap muscles to the right | WHO Time Out before incision (valid) and Free the subcutaneous tissue and platysma, out on each side over sternocleidomastoid, to make the working space (valid) | checklist procedure |
| 16 | The operation | Draw the right thyroid lobe medially and retract the strap muscles to expose the common carotid and the cyst | WHO Time Out before incision (valid) and Open the cervical linea alba with the ultrasonic shears and free the strap muscles to the right (valid) | checklist procedure |
| 17 | The operation | Free the cyst wall and judge where the cyst arises | WHO Time Out before incision (valid) and Draw the right thyroid lobe medially and retract the strap muscles to expose the common carotid and the cyst (valid) | checklist procedure |
| 18 | The operation | Aspirate most of the fluid and clamp the opening | WHO Time Out before incision (valid) and Free the cyst wall and judge where the cyst arises (valid) and decision `decompress` answered | checklist procedure |
| 19 | The operation | Continue blunt dissection and remove the whole cyst wall, protecting the recurrent laryngeal nerve | WHO Time Out before incision (valid) and Aspirate most of the fluid and clamp the opening (valid) | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Continue blunt dissection and remove the whole cyst wall, protecting the recurrent laryngeal nerve (valid) | checklist other |
| 21 | The operation | Secure haemostasis, irrigate, and bring a high-negative-pressure drain out through the left chest incision | WHO Time Out before incision (valid) and Continue blunt dissection and remove the whole cyst wall, protecting the recurrent laryngeal nerve (valid) and decision `frozen` answered | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Secure haemostasis, irrigate, and bring a high-negative-pressure drain out through the left chest incision (valid) | checklist other |
| 23 | The operation | Close the incisions in layers once the count is correct | WHO Time Out before incision (valid) and Secure haemostasis, irrigate, and bring a high-negative-pressure drain out through the left chest incision (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Close the incisions in layers once the count is correct (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incisions`, `tunnels`, `working-space`, `linea-alba`, `expose-cyst`, `free-wall`, `decompress`, `excision`, `haemostasis-drain`, `closure`; the closing count comes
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

- `pull-intact` Haul the giant thin-walled cyst out whole without decompressing it — [Interpretation] Hauling on the cyst tears its wall and spills the fluid uncontrolled, may leave fragments of wall to recur, and drags on the nearby recurrent laryngeal nerve and vessels. [Report] The cyst was large and thin-walled and could not be brought out whole, so most of the fluid was aspirated and the opening clamped before the whole wall was dissected out bluntly.
- `shears-in-groove` Fire the ultrasonic shears near the tracheo-oesophageal groove before the recurrent laryngeal nerve is found — [Interpretation] The cyst lies in the right inferior parathyroid region, close to the recurrent laryngeal nerve; the shears spread heat for millimetres, and cutting before the nerve is found can leave her hoarse — and a bilateral injury threatens the airway. Find the nerve, dissect bluntly beside it, and keep the energy device away.

## Decisions and their keys

- **`diagnosis`** — What is the most accurate pre-operative judgement of this lump? **Key:** A giant thyroid-or-parathyroid cyst at the right lower pole, retrosternal, compressing the trachea, hormones normal
- **`plan`** — Which treatment do you plan? **Key:** Complete excision under general anaesthesia, endoscopically via the chest-breast approach
- **`risk`** — Beyond the routine, what needs specific planning? (Select all that apply) **Key:** An airway plan: the CT shows tracheal compression — assess its degree and deviation; smaller tube and difficult-airway kit ready / Protect the recurrent laryngeal nerve: record voice and vocal cord function first
- **`decompress`** — The cyst is large with a thin wall that tears easily, and it will not come out whole through the working space. What now? **Key:** Aspirate most of the fluid in a controlled way, clamp the hole, then dissect out the whole wall
- **`frozen`** — Frozen section: parathyroid cyst (right). What next? **Key:** Leave the thyroid; secure haemostasis, irrigate, drain and close
- **`postop`** — What do you watch and do early after the operation? (Select all that apply) **Key:** Watch for a neck haematoma and her breathing, and the drain / Check her voice for recurrent laryngeal nerve injury / Recheck calcium and parathyroid hormone
- **`evidence`** — What does this one case show? **Key:** A giant parathyroid cyst can be removed whole endoscopically via the chest-breast route

## The reported course (opened in the review phase)

- **Operation record (as reported).** Endoscopic excision of the right parathyroid cyst via the chest-breast approach under general anaesthesia. Head-up supine with the legs apart, shoulder roll, neck extended. A 0.5 cm incision at 11 o'clock on the right areola, a 1 cm camera port at 3 o'clock on the right breast 3 cm from the nipple, and a 0.5 cm incision at 11 o'clock on the left areola; adrenaline-saline injected under the skin to the sternal notch, the tunnels made with the dissector and the trocars placed. The subcutaneous tissue and platysma freed, out along sternocleidomastoid on each side; the cervical linea alba opened with the ultrasonic shears and the strap muscles freed to the right, showing the cyst bulging forwards from behind and below the thyroid; the right lobe drawn medially, the straps held back and the common carotid exposed; the wall freed — thin, intact, full of clear fluid, at the right inferior parathyroid position. Too large and fragile to remove whole, most of the fluid was aspirated, the opening clamped, and blunt dissection completed to remove the whole wall, protecting the recurrent laryngeal nerve. Frozen section: parathyroid cyst (right). Haemostasis, saline irrigation, no active bleeding; a high-negative-pressure drain out through the left chest incision. Instruments and swabs counted correct; closure in layers. Operating time 70 min; blood loss 10 mL.
- **Pathology report (as reported).** Frozen section: parathyroid cyst (right). Paraffin sections: right parathyroid cyst.
- **Post-operative course and follow-up (as reported).** She recovered smoothly and the drain came out on day 2; calcium and parathyroid hormone were normal and she went home. With the paraffin sections the final diagnosis was a right parathyroid cyst. A telephone follow-up at six months found no recurrence.

## What the report does not say

- Past medical and surgical history, medicines, allergies, fasting time, family and social history are not recorded in the report.
- Pressure symptoms, calcium values, the intubation, nerve monitoring and voice assessment are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 117 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the thyroid, parathyroid and laryngotracheal surgery module). General anaesthesia, the position, the incisions and the operative steps are recorded in the report; the intubation and airway preparation, the prophylaxis decision (none needed), voice assessment before and after, monitoring during the subcutaneous injection, and the CO₂ insufflation pressure and end-tidal CO₂ (the report does not record whether gas was used) are teaching design. The article has no printed English title; the English title is a faithful translation. Her past history and the rest are not recorded, and the standard questions answer them as unknown. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The concentration and volume of the adrenaline-saline are not recorded and are not given in the simulation.
- Source inconsistency: The source gives 12 September 2023 as both the admission date and the operation date (same-day surgery or a typing error — it cannot be told which).
- DOI: `10.13499/j.cnki.fqjwkzz.2024.07.551` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 陈耿煜, 李彤. 经胸乳入路腔镜巨大甲状旁腺囊肿切除1例报告. 腹腔镜外科杂志. 2024;29(7):551-553. doi:10.13499/j.cnki.fqjwkzz.2024.07.551
2. Iliff HA, El-Boghdadly K, Ahmad I, Davis J, Harris A, Khan S, et al. Management of haematoma after thyroid surgery: systematic review and multidisciplinary consensus guidelines from the Difficult Airway Society, the British Association of Endocrine and Thyroid Surgeons and the British Association of Otorhinolaryngology, Head and Neck Surgery. Anaesthesia. 2022;77(1):82-95.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Randolph GW, Dralle H; International Intraoperative Monitoring Study Group. Electrophysiologic recurrent laryngeal nerve monitoring during thyroid and parathyroid surgery: international standards guideline statement. Laryngoscope. 2011;121 Suppl 1:S1-16.
10. Schneider R, Randolph GW, Dionigi G, Wu CW, Barczynski M, Chiang FY, et al. International neural monitoring study group guideline 2018 part I: staging bilateral thyroid surgery with monitoring loss of signal. Laryngoscope. 2018;128 Suppl 3:S1-S17.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); International Intraoperative Monitoring Study Group: electrophysiologic recurrent laryngeal nerve monitoring during thyroid and parathyroid surgery, international standards guideline statement (2011); International Neural Monitoring Study Group guideline 2018, part I: staging bilateral thyroid surgery after loss of signal; ASA Practice Advisory for the Prevention and Management of Operating Room Fires (2013); DAS, BAETS and ENT UK: Management of haematoma after thyroid surgery, multidisciplinary consensus guidelines (published online 2021; read in full).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654676/case.json --strict
npm run cc -- cases verify cmcr-1654676
npm run cc -- exec --case cmcr-1654676 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/117.json`; edit the brief, not this file.
