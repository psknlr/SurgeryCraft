# cmcr-1657138: The crown on an upper front tooth came off three months ago · 37-year-old woman (SOP case, dataset item 065)

上前牙修复体脱落3个月

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre with an operating microscope; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | dentistry / zh-CN + en |
| SOP module | `dental` — Oral microsurgery and periodontal surgery (口腔显微外科与牙周手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 065 (`dataset/065_1657138_自主式机器人辅助显微根尖手术治疗1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose chronic apical periodontitis of 11 from a percussion-tender post-retained tooth with no heat response and, on CBCT, an unfilled apical canal with a large periapical radiolucency
2. Explain why a short root calls for a precise 3 mm resection in apical microsurgery, and state the robot workflow: plan, plate, calibration, registration
3. Take a local-anaesthetic dental operation through the WHO checklist and the dental SOP: the tooth by FDI number against the CBCT, registration and cooling confirmed, small instruments and needles counted
4. Plan the aftercare: an immediate film, sutures out at a week, clinical and film review at 3 months

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 37-year-old woman for elective surgery. She came in three months after the crown on an upper front tooth came off; the tooth's root canal treatment has been completed in clinic, and she is here for her planned operation today. Chief complaint: The crown on an upper front tooth came off three months ago.

**History (as the patient gives it).**
- `hpi` — The crown on my upper front tooth came off three months ago, so I came here. The dentist took a scan and said there was inflammation at the tip of that tooth's root, quite a big area.
- `treatment` — First they finished the root canal treatment on it. Then they scanned my teeth, planned the operation on a computer together with the CBCT, and made a plate for me to wear during the operation.
- `consent` — Yes. The doctor explained the steps of the operation and the risks in detail, and I've signed the consent form.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `inspect-11` Look at tooth 11 in the mouth: Tooth 11 is a residual crown with its metal post exposed (Fig 2a).
- `percussion-11` Percuss, probe and palpate 11 and test its mobility: 11 is not mobile, not tender to probing, tender to percussion (+), with no discomfort on palpation.
- `pulp-test-11` Thermal (heat) test of 11: No response of 11 to the heat test.

**Records (available from the start).**
- `cbct` First-visit CBCT of 11 (essential): A high-density metal post in the coronal and middle parts of the canal of 11, no filling material in the apical part of the canal, and a large periapical low-density area (Fig 2c, d).
- `robot-plan` Robot surgical plan (after the root canal treatment of 11) (essential): The root canal treatment of 11 is complete. The intraoral scan (STL) and the CBCT (DICOM) were imported into the design software, a 3D model reconstructed as a virtual patient and the surgical path and steps planned: a trephine bur of 4 mm outer diameter and 10 mm working length, so that the apical 3 mm of 11 is resected completely without damaging the palatal bone wall; a personalised positioning plate with registration holes designed and 3D-printed (Fig 1, Fig 2e–g). Authors' note: the root is short, and removing too much risks mobility or even loss of the tooth.

**Diagnosis.** Chronic apical periodontitis of 11 (a large area of periapical bone destruction; a post-retained residual crown whose apical canal was unfilled); root canal treatment of 11 completed; for robot-assisted endodontic microsurgery.

**Operation.** Autonomous robot-assisted endodontic microsurgery on 11: vertical incision and flap, robot-performed osteotomy and 3 mm apicectomy, curettage, root-end preparation and root-end filling under the microscope, a CGF membrane in the bony crypt, suturing (local anaesthesia) — the upper right central incisor, FDI 11.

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
| 9 | Theatre: checks and anaesthesia | Supine, head on the headrest, chin slightly raised | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Antisepsis of the field (mouth and around it) and draping | Supine, head on the headrest, chin slightly raised (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Antisepsis of the field (mouth and around it) and draping (valid) | checklist consult |
| 12 | The operation | Local infiltration around 11 | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Vertical incision over the apex; raise a mucoperiosteal flap | WHO Time Out before incision (valid) and Local infiltration around 11 (valid) | checklist procedure |
| 14 | The operation | Mount the 4 mm × 10 mm trephine on the robot's handpiece | WHO Time Out before incision (valid) and Vertical incision over the apex; raise a mucoperiosteal flap (valid) | checklist procedure |
| 15 | The operation | Robot-performed osteotomy and 3 mm apicectomy under saline cooling | WHO Time Out before incision (valid) and Mount the 4 mm × 10 mm trephine on the robot's handpiece (valid) and decision `robot-cut` answered | checklist procedure |
| 16 | The operation | Curette the periapical granulation tissue under the microscope | WHO Time Out before incision (valid) and Robot-performed osteotomy and 3 mm apicectomy under saline cooling (valid) | checklist procedure |
| 17 | The operation | Root-end preparation under the microscope | WHO Time Out before incision (valid) and Curette the periapical granulation tissue under the microscope (valid) | checklist procedure |
| 18 | The operation | Root-end filling | WHO Time Out before incision (valid) and Root-end preparation under the microscope (valid) | checklist procedure |
| 19 | The operation | Draw 20 mL of venous blood, prepare CGF, press it into a membrane and place it in the bony crypt | WHO Time Out before incision (valid) and Root-end filling (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Draw 20 mL of venous blood, prepare CGF, press it into a membrane and place it in the bony crypt (valid) | checklist other |
| 21 | The operation | Reposition the flap and suture it closely | WHO Time Out before incision (valid) and Draw 20 mL of venous blood, prepare CGF, press it into a membrane and place it in the bony crypt (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Reposition the flap and suture it closely (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `local-anaesthesia`, `flap`, `trephine`, `robot-osteotomy`, `curettage`, `retroprep`, `retrofill`, `cgf`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** the tooth (FDI number) or lesion site checked against the pre-operative imaging (CBCT); local anaesthetic toxicity rescue ready when local anaesthetic is used; any planned microscope, endoscope or piezo unit checked; under general anaesthesia, a throat pack placed is recorded and announced to the team.
- **Time Out:** tooth and side against the imaging, procedure and materials (root-end filling, graft or membrane, guide), and the critical structures near this site (such as the mandibular canal, mental foramen, maxillary sinus or nasal floor) confirmed.
- **Sign Out:** treated tooth matches the record, sutures and haemostasis, small instruments and needles counted (and a throat pack, if used, removed and recorded); post-operative instructions (cold packs, oral hygiene, review).
- **Counted items:** needles, sharps, cotton pellets or swabs and instruments
- **Teaching point:** Oral surgery SOP: the wrong tooth is dentistry's wrong-site surgery — the tooth is checked by imaging and FDI number; local anaesthetic, when used, is kept within the weight-based limit with rescue ready; small instruments and needles are counted strictly.
- **Colleagues correct:** The tooth can be identified from memory or description, without the imaging.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `dry-cut` Let the trephine cut bone and root without saline cooling — [Report] Sterile saline cooled the cut throughout; the authors note that guides lying tight on the tissue keep cooling water out. [Interpretation] A trephine cutting bone and root without cooling heats the bone and can kill it, which slows healing of the defect. Confirm the saline is running before any cutting.
- `over-resection` Resect more root than planned (beyond 3 mm) — [Report] The root of 11 is short; the authors say that removing too much risks mobility or loss of the tooth, and so planned 3 mm. [Interpretation] A 3 mm resection generally takes away most apical ramifications and lateral canals; more only upsets the crown-to-root ratio. Keep to the plan and deal with the rest by curettage, root-end preparation and filling.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Chronic apical periodontitis of 11 (unfilled apical canal)
- **`plan`** — The root canal treatment of 11 is complete. The team and she have decided on apical surgery now, without waiting to see whether it heals. What do you plan? **Key:** Robot-guided apical microsurgery with a precise 3 mm resection
- **`risk`** — Before the Time Out, what must be done for the robot to cut accurately? **Key:** Plate in, tracker on, robot calibrated, patient registered
- **`robot-cut`** — The flap is up and the 4 mm trephine is mounted. How does the cut go ahead? **Key:** Cut along the recorded path, foot on the pedal, eyes on the screen, saline on
- **`postop`** — Which belong in her aftercare and follow-up? (Select all that apply) **Key:** An immediate post-operative film to check the resection and root-end filling / Sutures out at about a week; clinical and film review at 3 months
- **`evidence`** — What does this one case show? **Key:** Feasible here, shrinking at 3 months, but one case with no comparison

## The reported course (opened in the review phase)

- **Operation record (as reported).** Robot-assisted endodontic microsurgery on 11 after its root canal treatment was completed. Before surgery: the intraoral scan (STL) and CBCT (DICOM) were reconstructed into a 3D virtual patient and a 4 mm-diameter, 10 mm-working-length trephine planned to resect the apical 3 mm without damaging the palatal bone wall; a personalised positioning plate was 3D-printed; she wore it with the tracking device mounted, the robot (Yakebot, China) had its end, drill-tip and probe-tip calibrations, she was registered on 4–6 of the plate's registration holes, and autonomous mode was entered. In theatre: routine antisepsis and draping, a vertical incision over the apex and a mucoperiosteal flap raised with a periosteal elevator; the trephine mounted on the handpiece; with the surgeon on the foot controller watching the screen, the robot removed bone and resected the apical 3 mm along the recorded path at the preset speed under sterile saline cooling, stopped at the preset depth and returned to its start position. Under the microscope: curettage of granulation tissue, root-end preparation and root-end filling; 20 mL of venous blood drawn to make CGF, pressed into a membrane and placed in the bony crypt; close suturing and routine instructions; an immediate post-operative film.
- **Post-operative course and follow-up (as reported).** Sutures out at 1 week: no notable discomfort, the soft tissue slightly red and swollen. At 3 months: 11 symptom-free and not tender to percussion, the soft tissue well healed, and the film shows the periapical shadow of 11 gradually shrinking. The authors find robot-guided apical surgery precise, minimally invasive and safe, with less chairside time; but it is technically complex with a learning curve, the equipment is costly, and no study yet compares its accuracy with static or dynamic navigation.

## What the report does not say

- Past and general medical history (including any heart condition), medications, allergies, weight and vital signs are not recorded.
- The details of the root canal treatment (whether the metal post was removed), the anaesthetic, the root-end filling material and the suture are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 065 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the oral microsurgery and periodontal surgery module). The report treats her at a stomatological hospital; in this game dental procedures run in the operating theatre (OR 7), so a local-anaesthetic dental operation gets the full WHO checklist, standard monitoring and counts (teaching design). The report does not record the anaesthetic; local infiltration, usual for apical surgery, is the first operative step. The report places the plate, the robot calibration and the patient registration before antisepsis and draping, so the simulation puts them in the Sign In and a pre-operative decision and starts the steps at the local anaesthetic. Site marking follows the Universal Protocol's practice for teeth: the tooth is marked on the dental chart and the films and checked by FDI number. The root canal treatment appears as history and records; the immediate post-operative film is in the review and the post-operative decision. Position, local-anaesthetic details, VTE assessment and post-operative instructions are teaching design; no antibiotic is recorded and none is given as routine for this dental operation. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The numbers (age 37, crown off for 3 months, trephine 4 mm outer diameter and 10 mm working length, 3 mm resection, 4–6 registration points, 20 mL of venous blood, sutures out at 1 week, review at 3 months) come from the text-layer PDF, with no OCR.
- To verify: The Figure 1 workflow includes recording the handpiece's entry and exit path, which the text does not describe separately; the simulation refers to it as the recorded path.
- Source inconsistency: The text cites Fig 3h–3j for the post-operative photos and film and Fig 3k–3l for 3 months, while the legends read: h the immediate post-operative film, i before and j after suture removal, k and l the 3-month photo and film; the simulation follows the legends.
- Source inconsistency: Whether a new CBCT was taken after the canal treatment is unclear (Fig 2c, 'CBCT taken', is listed under preparation, while Fig 2d is the sagittal view before the canal treatment); the simulation uses only the first-visit CBCT description.
- DOI: `10.15956/j.cnki.chin.j.conserv.dent.2024.08.009` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 黄丽珊, 劳思颖, 李思雨, 杨雪超. 自主式机器人辅助显微根尖手术治疗1例. 牙体牙髓牙周病学杂志. 2024;29(8):480-482. doi:10.15956/j.cnki.chin.j.conserv.dent.2024.08.009
2. Duncan HF, Kirkevang LL, Peters OA, El-Karim I, Krastl G, Del Fabbro M, et al. Treatment of pulpal and apical disease: The European Society of Endodontology (ESE) S3-level clinical practice guideline. Int Endod J. 2023;56 Suppl 3:238-295.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ESE S3-level clinical practice guideline for the treatment of pulpal and apical disease (2023); AAE Guide to Clinical Endodontics (6th edition).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657138/case.json --strict
npm run cc -- cases verify cmcr-1657138
npm run cc -- exec --case cmcr-1657138 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/065.json`; edit the brief, not this file.
