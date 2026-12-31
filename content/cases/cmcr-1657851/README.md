# cmcr-1657851: A lump on the left temple for more than 4 years, back within months of its removal · 56-year-old man (SOP case, dataset item 045)

左颞部肿物4年余，切除后复发半年

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | dermatology, plastic-surgery, oncology / zh-CN + en |
| SOP module | `soft-tissue` — Soft-tissue tumour and superficial surgery (软组织肿瘤与体表手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 045 (`dataset/045_1657851_Mohs显微描记手术治疗小汗腺汗孔癌一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose eccrine porocarcinoma from the course, the lesion and the histology and immunohistochemistry, distinguishing it from squamous and basal cell carcinoma
2. Explain Mohs micrographic surgery: zones, orientation and frozen-section control of every margin before repair
3. Take a temple operation under local anaesthesia through the WHO checklist and the soft-tissue SOP, protecting the frontal branch of the facial nerve
4. Choose the repair with surveillance in mind, and plan graft care and long-term follow-up
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 56-year-old man admitted electively. A lump on his left temple for more than four years, removed at a local hospital six months ago without histology; it came back a month later, growing fast, breaking down and oozing blood. Biopsied in our clinic a week ago. Chief complaint: A lump on the left temple for more than 4 years, recurring for six months after its removal.

**History (as the patient gives it).**
- `hpi` — Over four years ago a little bump the size of a mung bean came up on my left temple for no reason. I snipped it off myself, it grew back and slowly got bigger — sometimes it broke and oozed a bit of blood, but it didn't hurt or itch. Six months ago it was the size of a peanut and the local hospital cut it out, without sending it to the lab. A month later it was back, growing fast and breaking open.
- `pmh` — I've always been healthy — no illnesses.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nothing special runs in the family.
- `social` — Nothing special to mention.

**Examination.**
- `lesion` Inspect and palpate the left temple lesion: A pink mass on the left temple about 2.5 × 2.5 × 1 cm, firm, its surface eroded with a little bloody exudate, fairly clearly demarcated from normal skin, not obviously tethered, mildly infiltrative.
- `nodes` Examine the superficial lymph nodes (including preauricular and neck): No enlarged superficial lymph nodes anywhere; the systems examination is normal.

**Records (available from the start).**
- `biopsy` Clinic skin biopsy (a week ago) (essential): Tumour masses in the superficial and deep dermis, sharply separated from the overlying epidermis, some with central sheet-like necrosis and frequent mitoses; lymphocytes, plasma cells and eosinophils in the dermis with collagen proliferation. Immunohistochemistry: CK5/6 positive, EMA positive in tumour cells around the necrotic nests, CAM5.2, CEA, CK7 and BerEP4 negative, Ki67 about 70 %. Diagnosis: eccrine porocarcinoma.
- `head-ct` Head CT (essential): The facial tumour does not involve the periosteum or bone.
- `staging` Neck node ultrasound, abdominal ultrasound, chest X-ray and ECG (essential): Neck node ultrasound, abdominal ultrasound, chest X-ray and ECG: no clear abnormality.
- `labs` Laboratory tests (useful): Blood count, clotting, urine and stool tests, infection serology, liver and renal function, lipids and glucose: no clear abnormality (values not given).

**Diagnosis.** Eccrine porocarcinoma of the left temple (on clinic biopsy), about 2.5 × 2.5 × 1 cm, recurring quickly after an excision without margin control; head CT shows no periosteal or bone involvement, and neck node ultrasound, abdominal ultrasound and chest X-ray show no spread.

**Operation.** Mohs micrographic surgery for the left temple eccrine porocarcinoma with a full-thickness skin graft — the left temple.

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
| 8 | Theatre: checks and anaesthesia | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Supine with the head turned to the right | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with the head turned to the right (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Skin preparation and draping (valid) | checklist consult |
| 12 | The operation | Infiltrate local anaesthetic around the lesion | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Mark a 5 mm margin around the lesion and divide it into zones | WHO Time Out before incision (valid) and Infiltrate local anaesthetic around the lesion (valid) | checklist procedure |
| 14 | The operation | Excise the central lesion and margin down to the superficial temporal fascia | WHO Time Out before incision (valid) and Mark a 5 mm margin around the lesion and divide it into zones (valid) | checklist procedure |
| 15 | The operation | Divide, mark and map the peripheral bowl of tissue and send it for frozen section | WHO Time Out before incision (valid) and Excise the central lesion and margin down to the superficial temporal fascia (valid) | checklist procedure |
| 16 | The operation | Label and send the specimen (read back aloud) | Divide, mark and map the peripheral bowl of tissue and send it for frozen section (valid) | checklist other |
| 17 | The operation | Dress the wound for haemostasis while waiting, then check the frozen-section result | WHO Time Out before incision (valid) and Divide, mark and map the peripheral bowl of tissue and send it for frozen section (valid) | checklist procedure |
| 18 | The operation | Harvest a full-thickness skin graft and close the donor site | WHO Time Out before incision (valid) and Dress the wound for haemostasis while waiting, then check the frozen-section result (valid) and decision `reconstruction` answered | checklist procedure |
| 19 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Harvest a full-thickness skin graft and close the donor site (valid) | checklist other |
| 20 | The operation | Inset the full-thickness graft and secure it with a tie-over dressing | WHO Time Out before incision (valid) and Harvest a full-thickness skin graft and close the donor site (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 21 | The operation | WHO Sign Out before the patient leaves theatre | Inset the full-thickness graft and secure it with a tie-over dressing (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 22 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 23 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `infiltration`, `marking`, `excision`, `mapping`, `margin-result`, `graft-harvest`, `graft-inset`; the closing count comes
before `graft-inset`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** site and extent of excision, imaging, frozen section (if planned) and reconstruction plan checked.
- **Time Out:** site and side (mark visible), planned margins, how the specimen will be oriented and the reconstruction confirmed.
- **Sign Out:** specimen oriented with marking sutures and sent, margins and reconstruction, drains, counts; wound and drain watch afterwards.
- **Counted items:** needles, sharps, swabs and instruments
- **Teaching point:** Tumour excision SOP: margins planned from the imaging; the specimen is oriented and marked as soon as it is out, matching the pathology request; doubtful margins go for frozen section.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `deep-to-fascia` Cut through the superficial temporal fascia and keep going deeper — [Interpretation] The frontal branch of the facial nerve runs beneath the superficial temporal fascia; going through it can leave the brow unable to lift and the forehead smooth on that side, and cut the superficial temporal vessels. There is no reason to go deeper blind: if the deep margin is positive, take another Mohs layer at that spot by the map. [Report] CT showed no periosteal or bone involvement, and the margins were clear at the superficial temporal fascia.
- `close-before-margins` Rotate a flap to close the wound before the frozen sections report — [Interpretation] The point of Mohs is that every margin is confirmed clear before repair; closing with a flap first can bury residual tumour beneath it, where recurrence is hard to see and re-excision far larger. Wait for the result and repair once every margin is clear.

## Decisions and their keys

- **`diagnosis`** — Before the operation, which assessment of this lump fits best? **Key:** Recurrent eccrine porocarcinoma confined to soft tissue, sparing bone and nodes
- **`plan`** — Which treatment do you choose? **Key:** Mohs micrographic surgery, every margin checked on frozen section before repair
- **`risk`** — Operating on the left temple, which anatomical risk most needs guarding against? **Key:** The frontal branch beneath the superficial temporal fascia: stay at that depth
- **`reconstruction`** — Every frozen margin is clear; the left temple defect is about 5 × 5.5 cm, down to the superficial temporal fascia. How do you repair it? **Key:** A full-thickness graft: a close facial match that keeps any recurrence visible
- **`postop`** — Early after the operation and at follow-up, what are the priorities? (Select all that apply) **Key:** Keep the tie-over on, avoid pressure and shear, check the graft and for haematoma on time / Follow the site and the regional nodes long term, with sentinel node screening if indicated / Check brow elevation and forehead wrinkling to document the frontal branch
- **`evidence`** — What does this one case show? **Key:** In this one patient, Mohs cleared it with 5 mm; no recurrence at 18 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** Mohs micrographic surgery and a full-thickness skin graft (Fig 3): a 5 mm margin was marked around the lesion and divided into zones; by Mohs technique the central lesion and margin were excised to the superficial temporal fascia and sent for frozen section (the peripheral bowl of tissue divided and submitted), which showed clear margins; the primary defect, about 5 × 5.5 cm, was repaired with a full-thickness skin graft. The anaesthetic and the donor site are not recorded.
- **Pathology report (as reported).** Pre-operative biopsy: tumour masses in the superficial and deep dermis, some with central necrosis, frequent mitoses; CK5/6 positive, EMA positive around the necrotic nests, CAM5.2, CEA, CK7 and BerEP4 negative, Ki67 about 70 %. Diagnosis: eccrine porocarcinoma. Frozen sections: margins clear.
- **Post-operative course and follow-up (as reported).** He recovered well and the graft healed well; no recurrence at 18 months. The authors advise routine screening of sentinel nodes and other organs.

## What the report does not say

- Allergies, medicines and fasting time are not recorded in the report.
- Weight, vital signs, the anaesthetic and the donor site are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 045 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the soft-tissue tumour and superficial surgery module). The anaesthetic (local infiltration), position, management while waiting for frozen sections, donor site, graft fixation, the decision against prophylaxis and the VTE assessment are teaching design on the guidance; the operative steps follow the text and Fig 3. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The text does not say how many Mohs stages were taken; the defect of about 5 × 5.5 cm is larger than a 2.5 cm lesion plus 5 mm on each side (about 3.5 cm), and the difference is not explained (perhaps the earlier scar or further stages).
- DOI: `10.12144/zgmfskin202402113` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 毕兆华, 谢凯, 刘国艳, 陈声利, 郭璇. Mohs显微描记手术治疗小汗腺汗孔癌一例. 中国麻风皮肤病杂志. 2024;40(2):113-115. doi:10.12144/zgmfskin202402113
2. Le NS, Janik S, Liu DT, Grasl S, Faisal M, Pammer J, et al. Eccrine porocarcinoma of the head and neck: meta-analysis of 120 cases. Head Neck. 2020;42(9):2644-2659.
3. Miyamoto K, Yanagi T, Maeda T, Ujiie H. Diagnosis and management of porocarcinoma. Cancers (Basel). 2022;14(21):5232.
4. Wright TI, Baddour LM, Berbari EF, Roenigk RK, Phillips PK, Jacobs MA, et al. Antibiotic prophylaxis in dermatologic surgery: advisory statement 2008. J Am Acad Dermatol. 2008;59(3):464-473.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657851/case.json --strict
npm run cc -- cases verify cmcr-1657851
npm run cc -- exec --case cmcr-1657851 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/045.json`; edit the brief, not this file.
