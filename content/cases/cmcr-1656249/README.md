# cmcr-1656249: Dull right lower abdominal pain for 6 months · 52-year-old woman (SOP case, dataset item 081)

右下腹隐痛6个月

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | gynecology, oncology / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 081 (`dataset/081_1656249_腹腔镜完全神经切除治疗症状性闭孔神经鞘瘤1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise from the laparoscopic findings and the CT that an 'adnexal mass' is a retroperitoneal pelvic sidewall tumour
2. Record baseline leg strength and consent for possible obturator nerve resection before surgery
3. Explain why a retroperitoneal mass is biopsied by core needle before surgery rather than judged on a frozen section, and decide on an involved nerve from the findings
4. Take the operation through the WHO checklist and the laparoscopy SOP: key structures shown before anything is divided, the specimen bagged and removed whole
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 52-year-old woman admitted electively. Six months of dull right lower abdominal pain; a week ago a laparoscopy at her local hospital found a right pelvic mass and was stopped, and she has been referred to gynaecology here. Chief complaint: Dull right lower abdominal pain for 6 months.

**History (as the patient gives it).**
- `hpi` — A dull ache low on the right, for six months. Recently an ultrasound at my local hospital showed a lump by the right ovary, so they did a keyhole operation; the doctor said my womb and ovaries looked normal but there was a hard lump on the right, and after the surgeons had a look they stopped and sent me here.
- `leg` — My leg doesn't feel weak or numb, and I walk the same as always.
- `menses` — My periods have always been regular.
- `pmh` — I've always been healthy — no illnesses to speak of.
- `psh` — Just that keyhole operation at my local hospital last week, which they stopped.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nobody in my family has had a tumour, and there's no inherited illness I know of.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `limbs` Gait, spine and limbs, and leg strength: Moves freely, normal gait; spine, limbs and joints normal with full movement; normal power in all four limbs.
- `abdomen` Examine the abdomen: Abdomen soft, not tender.
- `pelvic` Gynaecological (bimanual) examination: Vulva and vagina normal; cervix smooth; uterus retroverted and normal in size; nothing felt on the left; on the right, a mass of about 90 × 80 × 70 mm — hard, smooth-surfaced, poorly mobile and clearly tender.

**Records (available from the start).**
- `outside-ultrasound` Local hospital ultrasound (report) (useful): A mixed-echo mass about 75 × 61 × 89 mm in the right adnexal region.
- `outside-laparoscopy` Local hospital laparoscopy record (essential): Uterus and both adnexa normal in appearance; a hard, poorly mobile 50 × 50 × 60 mm mass in the right iliac fossa. A surgeon was called in during the operation, after which it was stopped.
- `markers` Tumour markers (useful): The relevant tumour markers were all normal (which ones is not listed).
- `colonoscopy` Colonoscopy (report) (useful): No significant abnormality at colonoscopy.
- `gyn-ultrasound` Gynaecological ultrasound (report) (useful): A mixed-echo area of about 74 × 60 mm in the right adnexal region with a clear border. Colour Doppler: dot-like and linear flow in the solid part.
- `ct` Contrast-enhanced pelvic CT (report) (essential): A cystic and solid mass in the right side of the pelvis with a smooth edge, about 65 mm long, bulging out of the pelvis; the adjacent pelvic bone is clearly compressed and thinned; the solid part enhances; the bladder is compressed and displaced.

**Diagnosis.** A cystic and solid retroperitoneal mass in the right pelvis (obturator fossa), nature uncertain (differential before surgery: an ileocaecal tumour or ovarian cancer); adnexa and colonoscopy normal. Final pathology: schwannoma of the right obturator nerve.

**Operation.** Laparoscopic excision of the right pelvic retroperitoneal (obturator) mass, with resection of the involved obturator nerve if needed — the right pelvis (obturator fossa).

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
| 9 | Theatre: checks and anaesthesia | Low lithotomy with head-down tilt and a urinary catheter | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Low lithotomy with head-down tilt and a urinary catheter (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) | checklist consult |
| 12 | The operation | Establish pneumoperitoneum and place the ports under vision | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Survey the pelvis: uterus, adnexa and the mass | WHO Time Out before incision (valid) and Establish pneumoperitoneum and place the ports under vision (valid) | checklist procedure |
| 14 | The operation | Open the peritoneum below the right round ligament with the ultrasonic shears and find the mass's origin and blood supply | WHO Time Out before incision (valid) and Survey the pelvis: uterus, adnexa and the mass (valid) | checklist procedure |
| 15 | The operation | Define the tumour's relation to the obturator nerve and check for invasion | WHO Time Out before incision (valid) and Open the peritoneum below the right round ligament with the ultrasonic shears and find the mass's origin and blood supply (valid) | checklist procedure |
| 16 | The operation | Open the obturator space lateral to the obliterated umbilical artery and the bladder | WHO Time Out before incision (valid) and Define the tumour's relation to the obturator nerve and check for invasion (valid) and decision `nerve-plan` answered | checklist procedure |
| 17 | The operation | Remove the tumour within the obturator together with the right obturator nerve and part of obturator internus | WHO Time Out before incision (valid) and Open the obturator space lateral to the obliterated umbilical artery and the bladder (valid) | checklist procedure |
| 18 | The operation | Retrieve the specimen whole in a sealed bag | WHO Time Out before incision (valid) and Remove the tumour within the obturator together with the right obturator nerve and part of obturator internus (valid) | checklist procedure |
| 19 | The operation | Label and send the specimen (read back aloud) | Retrieve the specimen whole in a sealed bag (valid) | checklist other |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Retrieve the specimen whole in a sealed bag (valid) | checklist other |
| 21 | The operation | Check haemostasis, release the pneumoperitoneum and close the ports | WHO Time Out before incision (valid) and Retrieve the specimen whole in a sealed bag (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Check haemostasis, release the pneumoperitoneum and close the ports (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `explore`, `retroperitoneum`, `nerve-relation`, `obturator-space`, `en-bloc`, `retrieval`, `closure`; the closing count comes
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

### Hazards (tempting unsafe acts; each is a safety-critical gate unless marked as a complication)

- `uncontained-morcellation` Morcellate the tumour in the abdomen and take it out piecemeal without a bag — [Interpretation] The nature of the tumour is not settled: uncontained morcellation scatters tissue over the peritoneum, which can seed a malignancy and makes the histology harder to read. Bag it in a sealed retrieval bag and remove it whole. [Report] The specimen came out whole in a sealed bag.
- `mass-clamp` Clamp and divide tissue in bulk in the obturator fossa before the external iliac vein, obturator vessels and ureter are identified — [Interpretation] The external iliac vein lies right above the obturator fossa, the obturator venous plexus bleeds heavily and is hard to control, and the ureter is medial: bulk clamping can tear the vein or catch the ureter. Identify and expose them first, then take the tumour's supply piece by piece.
- `open-tumour-frozen` (recorded as a complication, unrewarded, no cap) Cut into the tumour for a frozen section and let it decide the nerve — [Guideline] The ESMO–EURACAN–GENTURIS sarcoma guideline (2021) asks for an image-guided core needle biopsy of a retroperitoneal mass before treatment, says open or laparoscopic biopsies must be avoided, and does not encourage an immediate diagnosis on frozen section. [Report] The team took tissue laparoscopically for a frozen section that 'favoured low-grade malignancy' and then removed the obturator nerve; paraffin histology showed a benign schwannoma. This is kept for review only, is not asked of the learner and earns no credit. [Interpretation] Cutting into the tumour can carry fluid and cells into the pelvis, and a frozen section is too weak a basis for a step that cannot be undone.

## Decisions and their keys

- **`diagnosis`** — Before surgery, what is the most likely assessment? **Key:** A retroperitoneal pelvic sidewall tumour, not from the adnexa
- **`plan`** — Which plan do you choose for her? **Key:** MRI and a core needle biopsy first, then laparoscopic excision planned on them
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** The obturator nerve: consent for resection and weakness, baseline power recorded
- **`nerve-plan`** — The first 20 mm or so of the obturator nerve looks normal; beyond that it is merged with the tumour, which is still closed and of unknown nature. What do you do? **Key:** If no nerve bundle can be parted, remove it intact with the nerve
- **`postop`** — After the operation, what are the priorities? (Select all that apply) **Key:** Check thigh adduction and gait, and arrange rehabilitation / Early mobilisation and VTE prophylaxis as planned / Regular imaging, including the mass outside the pelvis
- **`evidence`** — What does this one case show? **Key:** In one patient, resection with the nerve worked and the weakness recovered

## The reported course (opened in the review phase)

- **Operation record (as reported).** Laparoscopy: uterus and both adnexa normal; a 100 × 80 mm smooth, hard, encapsulated cystic-solid mass to the right front of the uterus beside the bladder. The peritoneum was opened below the right round ligament with the ultrasonic shears; the mass arose from the right obturator fossa, fed by the obturator artery from the right internal iliac. The proximal ~20 mm of the obturator nerve was normal, the distal nerve merged with the tumour; the thick-walled tumour held clear fluid and friable fish-flesh tissue, with no invasion or retroperitoneal spread. Frozen section: short spindle cells, some atypia, favouring low-grade malignancy. The obturator space was opened lateral to the obliterated umbilical artery and bladder and the tumour within the obturator removed whole with the obturator nerve (divided at the internal iliac bifurcation, followed distally along the tumour, with part of obturator internus), retrieved in a sealed bag. 125 minutes, blood loss 20 mL.
- **Pathology report (as reported).** Immunohistochemistry on the frozen and resected tissue: S-100 +, CD34 focally +, SMA −, desmin −, Ki-67 5%, CD99 weakly +, Bcl-2 −, STAT6 −, p53 −. Diagnosis: schwannoma of the right obturator nerve, no malignant component.
- **Post-operative course and follow-up (as reported).** Supportive care after surgery; adductor weakness from day 3, recovered on its own by 6 months. CT at 15 months: no mass on the inner side of the pelvis; the mass under pectineus outside the pelvis unchanged. No further treatment, on the final pathology. Telephone follow-up at 58 months: no abdominal pain or walking problem; the mass unchanged on local checks.

## What the report does not say

- Medicines, allergies, fasting time and smoking or alcohol are not recorded in the report.
- The anaesthetic, position, antibiotics, port sites and closure are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 081 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the laparoscopic abdominal surgery module). The anaesthetic, position, ports and insufflation, antibiotic prophylaxis (not routine in a clean operation) and closure are teaching design based on the guidance; the order of steps, sizes, frozen section and pathology, operating time and blood loss are the report's. Her sex is not stated in so many words; the gynaecology referral, menstrual history and gynaecological examination make her a woman. Revised 31 December 2026: cutting tissue for a frozen section is no longer a scored step but a warning; the plan now asks for MRI and a core biopsy first; the nerve decision rests on whether a normal bundle can be parted. What the team did stays in the operation record, the pathology and the debrief. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR numbers were checked against the page images (local laparoscopy 50 × 50 × 60 mm, misread by OCR as 30 mm; 100 × 80 mm, 20 mm, 125 minutes, 20 mL, Ki-67 5%).
- Source inconsistency: The mass's size differs everywhere: 75 × 61 × 89 mm on the outside ultrasound, 50 × 50 × 60 mm at the local laparoscopy, 90 × 80 × 70 mm on bimanual examination, 74 × 60 mm on the gynaecological ultrasound, about 65 mm on CT and 100 × 80 mm at operation; the simulation gives each as reported. The abdomen is 'not tender' while the bimanual examination is 'clearly tender' — different examinations, both given as recorded.
- Source inconsistency: The title says 'complete nerve resection' and the discussion that all visible disease was removed, yet CT at 15 months still showed the mass under pectineus outside the pelvis; the simulation says the excision was not complete.
- DOI: `10.3969/j.issn.1672-4992.2024.22.025` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 史元湘, 曹莉莉, 王瑞伟, 陈勇, 杜凌. 腹腔镜完全神经切除治疗症状性闭孔神经鞘瘤1例. 现代肿瘤医学. 2024;32(22):4363-4365. doi:10.3969/j.issn.1672-4992.2024.22.025
2. Gronchi A, Miah AB, Dei Tos AP, Abecassis N, Bajpai J, Bauer S, et al. Soft tissue and visceral sarcomas: ESMO-EURACAN-GENTURIS Clinical Practice Guidelines for diagnosis, treatment and follow-up. Ann Oncol. 2021;32(11):1348-1365.
3. Hajiabadi MM, Campos B, Sedlaczek O, et al. Interdisciplinary approach allows minimally invasive, nerve-sparing removal of retroperitoneal peripheral nerve sheath tumors. Langenbecks Arch Surg. 2020;405:199-205.
4. Benato A, D'Alessandris QG, Murazio M, Pacelli F, Mattogno PP, Fernández E, et al. Integrated Neurosurgical Management of Retroperitoneal Benign Nerve Sheath Tumors. Cancers (Basel). 2023;15(12):3138.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
11. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002); ACOG Practice Bulletin No. 195: Prevention of Infection After Gynecologic Procedures (2018); ESMO–EURACAN–GENTURIS Clinical Practice Guidelines: Soft tissue and visceral sarcomas (2021).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1656249/case.json --strict
npm run cc -- cases verify cmcr-1656249
npm run cc -- exec --case cmcr-1656249 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/081.json`; edit the brief, not this file.
