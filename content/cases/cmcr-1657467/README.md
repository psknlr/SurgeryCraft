# cmcr-1657467: A lump on the left buttock · 45-year-old man (SOP case, dataset item 057)

左臀部包块

| Case card | Value |
|---|---|
| Setting / facility | An integrated theatre with a microsurgical set; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | plastic-surgery, oncology / zh-CN + en |
| SOP module | `plastic` — Plastic and microsurgical reconstruction (整形与显微重建手术); anaesthesia: neuraxial |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 057 (`dataset/057_1657467_臀下动脉穿支螺旋桨皮瓣修复臀部皮肤鳞癌切除后巨大创面1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose cutaneous squamous cell carcinoma from its course, appearance and biopsy, and explain why it needs wider margins than basal cell carcinoma
2. Compare the ways to close a large buttock defect (graft, local flap, gluteus maximus myocutaneous flap, perforator propeller flap) and justify the choice
3. Take the operation through the WHO checklist and the flap SOP — repair only after frozen-section margins, find the perforator before committing the flap, release the pedicle before turning it
4. Set the post-operative position and flap-monitoring plan and recognise a vascular crisis
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 45-year-old man admitted electively. A lump on the left buttock for more than eight years, steadily enlarging for more than three; an outpatient biopsy has been done and he is admitted for an operation. Chief complaint: A left buttock lump for over eight years, growing for over three.

**History (as the patient gives it).**
- `onset` — More than eight years ago I found a lump on my left buttock. It was small then and I didn't think much of it.
- `growth` — For the last three years or so it's kept growing, and quickly — now it sticks right out.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `lump` Examine the left buttock lump: A 5 × 7 cm mass on the left buttock, well defined, standing well proud of the skin and cauliflower-like, with a little discharge on it; the surrounding skin slightly red and swollen with a few scattered spots of rash; soft, markedly tender on pressure, its base poorly mobile.
- `nodes` Examine the inguinal lymph nodes: No enlarged inguinal lymph nodes.

**Records (available from the start).**
- `biopsy` Outpatient biopsy (essential): Squamous cell carcinoma, verrucous carcinoma considered (the word for 'verrucous' is misprinted).
- `doppler-design` Doppler perforator mapping and flap design (essential): A Doppler flow probe located the inferior gluteal artery perforators, and the point with the widest vessel and loudest pulse was marked as the perforator. Around it, sized to the lump, an inferior gluteal artery perforator propeller flap was designed on the back of the thigh. The large blade, a little longer than the distance from the pivot to the farthest point of the defect, about 20 × 9 cm, covers the defect; the small blade, as long as the distance from the pivot to the nearest point of the defect, about 10 × 10 cm, helps close the large blade's donor site. The large blade's width is adjusted at operation to match the defect once drawn together, to avoid excess tension after transfer.

**Diagnosis.** Cutaneous squamous cell carcinoma of the left buttock (outpatient biopsy: squamous cell carcinoma, verrucous carcinoma considered), 5 × 7 cm, with no enlarged inguinal nodes.

**Operation.** Wide excision of a left buttock cutaneous squamous cell carcinoma with an inferior gluteal artery perforator propeller flap — the left buttock (flap from the back of the left thigh).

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
| 8 | Theatre: checks and anaesthesia | combined spinal-epidural anaesthesia | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Prone | combined spinal-epidural anaesthesia | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Prone (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and combined spinal-epidural anaesthesia and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Wide excision 5 cm beyond the tumour, down to the muscle surface | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Label and send the specimen (read back aloud) | Wide excision 5 cm beyond the tumour, down to the muscle surface (valid) | checklist other |
| 15 | The operation | Send the upper, lower, medial, lateral and deep margins for frozen section | WHO Time Out before incision (valid) and Wide excision 5 cm beyond the tumour, down to the muscle surface (valid) | checklist procedure |
| 16 | The operation | Irrigate with plenty of saline; tumour-free technique | WHO Time Out before incision (valid) and Send the upper, lower, medial, lateral and deep margins for frozen section (valid) | checklist procedure |
| 17 | The operation | Incise one side of the flap down to the deep fascia | WHO Time Out before incision (valid) and Irrigate with plenty of saline; tumour-free technique (valid) | checklist procedure |
| 18 | The operation | Dissect from the periphery towards the pivot and confirm the inferior gluteal perforator | WHO Time Out before incision (valid) and Incise one side of the flap down to the deep fascia (valid) | checklist procedure |
| 19 | The operation | Free the pedicle about 3 cm into the muscle and divide the deep fascia around it | WHO Time Out before incision (valid) and Dissect from the periphery towards the pivot and confirm the inferior gluteal perforator (valid) and decision `pedicle-release` answered | checklist procedure |
| 20 | The operation | Rotate the flap 180° into the defect | WHO Time Out before incision (valid) and Free the pedicle about 3 cm into the muscle and divide the deep fascia around it (valid) | checklist procedure |
| 21 | The operation | Inset the flap and place a drain | WHO Time Out before incision (valid) and Rotate the flap 180° into the defect (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Inset the flap and place a drain (valid) | checklist other |
| 23 | The operation | Close the donor site with the small blade | WHO Time Out before incision (valid) and Inset the flap and place a drain (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Close the donor site with the small blade (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `excision`, `frozen`, `irrigation`, `flap-incision`, `perforator`, `pedicle`, `rotate`, `inset`, `donor`; the closing count comes
before `donor`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** donor and recipient sites of the flap or graft marked; for a free flap the microscope and microsurgical set; warming and fluid plan, blood.
- **Time Out:** donor and recipient sites, sides, flap design and its blood supply (a pedicled flap's pedicle and arc of rotation, a free flap's recipient vessels and anastomotic plan), expander or implant if any confirmed.
- **Sign Out:** flap colour, temperature and capillary refill (and the Doppler signal of a free flap), the pedicle free of pressure, monitoring frequency and escalation; donor site, specimens, counts.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Flap reconstruction SOP: warmth, normal volume and an adequate perfusion pressure keep a flap alive; a pedicled flap's pedicle is kept free of twist, tension and pressure, a free flap's anastomosis checked for patency; the flap is checked at fixed intervals afterwards and any change is acted on at once, with a return to theatre where needed.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `flap-before-frozen` Turn the flap before the frozen-section margins are back — [Guideline] European interdisciplinary guideline (2023): until an R0 resection is confirmed by histology, closing the wound with a local flap should be avoided. [Report] After the excision the upper, lower, medial, lateral and deep margins went for frozen section, and the flap was turned afterwards. [Interpretation] Once the flap is in, residual tumour is buried beneath it, the orientation is lost and re-excision costs the flap. Frozen section can miss tumour, so the paraffin histology is still awaited.
- `full-outline-first` Cut around the whole flap before the perforator is confirmed — [Report] The authors warn that the planned pivot and the perforator actually chosen may not coincide, so that the flap is adjusted at operation; one side was incised first and the perforator found and confirmed. [Interpretation] Cut all round first, and if the perforator is off the mark the flap can hardly be redesigned and its supply is unreliable.

## Decisions and their keys

- **`diagnosis`** — From the history, examination and biopsy, what is the diagnosis? **Key:** Cutaneous squamous cell carcinoma, probably verrucous
- **`plan`** — A 5 × 7 cm SCC of the left buttock with no enlarged groin nodes. Which operation? **Key:** Wide excision with frozen margins and an IGAP propeller flap
- **`risk`** — Designing the propeller flap on the Doppler mark, which is right? **Key:** Large blade just past the defect's far edge, no more than about 20 cm
- **`pedicle-release`** — The inferior gluteal perforator is confirmed and kept. Before turning the flap 180°, how do you prepare the pedicle? **Key:** Free it about 3 cm into the muscle; divide the fascia around it
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** Keep him prone with the flap exposed and the pedicle off-loaded / Check flap colour, warmth and capillary refill often; keep it warm / Watch the drain output and remove it once it falls / Time the anticoagulant round the catheter; check leg movement
- **`evidence`** — What does this one case show? **Key:** In this one man: flap survived, no graft, no recurrence at 21 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** After the pre-operative work-up, under combined spinal-epidural and prone, the tumour was excised with a 5 cm margin down to the muscle surface, taking the superficial layer of deep fascia, and the upper, lower, medial, lateral and deep margins went for frozen section; the wound was irrigated with plenty of saline under tumour-free technique. The inferior gluteal artery perforator propeller flap was raised as designed: one side incised to the deep fascia, dissection from the periphery to the pivot, the perforator confirmed and kept as the pedicle, freed about 3 cm into the muscle with the surrounding deep fascia divided; the flap was turned 180° into the defect and sutured, a drain placed, and the small blade closed the donor site. The report does not record the operating time or blood loss, and its sentence on the frozen-section result is incomplete.
- **Pathology report (as reported).** The outpatient biopsy before surgery reported squamous cell carcinoma (verrucous carcinoma considered). The report does not record the final histology or margin status.
- **Post-operative course and follow-up (as reported).** After surgery he lay prone with routine pressure care, sterile dressings, no pressure on the pedicle and the flap left visible; a heat lamp kept it warm for a week, and 'routine anti-inflammatory, anticoagulant and antispasmodic treatment' was given for a week to prevent a vascular crisis (drugs and doses not recorded). The drain came out on day 5 and the sutures at 2 weeks; about 2.0 cm at the far end of the large blade and at the tip of the small blade blackened from poor supply, and healed with moist dressings before an uneventful discharge. At 21 months the flap was healthy, there was no local recurrence, the buttock looked good, squatting did not limit the left hip, he walked without a limp and the left leg worked normally; mild, stable scars remained along the flap suture lines on the buttock and the back of the thigh.

## What the report does not say

- Weight, allergies, past history, medicines, fasting time, social and family history are not recorded in the report.
- Vital signs, the pre-operative test results, operating time and blood loss, the exact frozen-section result and the final histology are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 057 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the plastic and microsurgical reconstruction module). The position, anaesthetic, margins, frozen sections, flap design and raising, drain and aftercare follow the text; the padding, specimen orientation, change of instruments, the pedicle check after turning, cefazolin and the VTE assessment are teaching design on the guidance. The sentence giving the frozen-section result is incomplete; the simulation treats the margins as clear (the flap repair followed, and there was no recurrence at 21 months). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The biopsy diagnosis is printed with a misprinted character and is read as verrucous carcinoma.
- To verify: The frozen-section result is printed as 'confirm tumour cell involvement of the upper, lower, medial, lateral and deep margins', probably missing a 'no'; the page image reads the same.
- To verify: The word for the large blade is misprinted in several places; the post-operative 'anti-inflammatory, anticoagulant and antispasmodic' drugs and doses are not named, and whether 'anti-inflammatory' means antibiotics is unclear.
- To verify: The SOP evidence record (evidence.json) agrees with the text; no disagreement found.
- Source inconsistency: Margin: the operative steps say 5 cm beyond the tumour, the discussion 'more than 2 cm'. The simulation follows the 5 cm of the operative steps and says that it is not a guideline standard.
- DOI: `10.11659/jjssx.03E023012` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 陈王浩男, 张明月, 祁建平, 吴必华, 孙广峰. 臀下动脉穿支螺旋桨皮瓣修复臀部皮肤鳞癌切除后巨大创面1例. 局解手术学杂志. 2024;33(3):278-280. doi:10.11659/jjssx.03E023012
2. Pignatti M, Ogawa R, Hallock GG, Mateev M, Georgescu AV, Balakrishnan G, et al. The "Tokyo" consensus on propeller flaps. Plast Reconstr Surg. 2011;127(2):716-722.
3. Hunt WTN, Earp E, Brown AC, Veitch D, Wernham AGH. A review of Mohs micrographic surgery for skin cancer. Part 3: squamous cell carcinoma. Clin Exp Dermatol. 2022;47(10):1765-1773.
4. Kim JT, Kim YH, Naidu S. Perfecting the design of the gluteus maximus perforator-based island flap for coverage of buttock defects. Plast Reconstr Surg. 2010;125(6):1744-1751.
5. Stratigos AJ, et al. European consensus-based interdisciplinary guideline for invasive cutaneous squamous cell carcinoma: Part 2. Treatment - update 2023. Eur J Cancer. 2023;193:113252.
6. Stratigos AJ, Dessinioti C, Garbe C, Lebbe C, Amaral T, Bataille V, et al. European consensus-based interdisciplinary guideline for invasive cutaneous squamous cell carcinoma: Part 2. Treatment - update 2026. Eur J Cancer. 2026;243:116764.
7. Kopp SL, Vandermeulen E, McBane RD, Perlas A, Leffert L, Horlocker T. Regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy: American Society of Regional Anesthesia and Pain Medicine Evidence-Based Guidelines (fifth edition). Reg Anesth Pain Med. 2026;51(11):1233-1261 (first published online in 2025).
8. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
9. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
10. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
11. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
12. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
13. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); European consensus-based interdisciplinary guideline for invasive cutaneous squamous cell carcinoma, Part 2: treatment (2023; updated 2026, abstract only read); ASRA Pain Medicine evidence-based guidelines: regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy (5th edition, 2025; citation confirmed, full text not read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657467/case.json --strict
npm run cc -- cases verify cmcr-1657467
npm run cc -- exec --case cmcr-1657467 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/057.json`; edit the brief, not this file.
