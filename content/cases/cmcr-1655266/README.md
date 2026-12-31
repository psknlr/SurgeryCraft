# cmcr-1655266: Left shoulder pain and loss of movement half an hour after a car crash · 80-year-old man (SOP case, dataset item 099)

车祸后左肩疼痛、活动受限半小时

| Case card | Value |
|---|---|
| Setting / facility | An orthopaedic theatre with a C-arm; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `ortho-trauma` — Fracture and bone reconstruction surgery (骨折与骨重建手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 099 (`dataset/099_1655266_手术治疗高龄肩关节多发骨折合并肩锁关节脱位1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Identify acromion, coracoid and glenoid fractures with an AC dislocation on emergency CT
2. Explain why several injuries around the shoulder are fixed together rather than the AC joint alone
3. Protect an older patient's brain perfusion under general anaesthesia in the beach chair
4. Take the operation through the orthopaedic SOP — fix in order, protect the musculocutaneous nerve, keep screws out of the joint, count
5. State what a case with early films and no functional follow-up can show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 80-year-old man in the emergency department half an hour after a car crash, with left shoulder pain and restricted movement. Chief complaint: Left shoulder pain and restricted movement for half an hour after a car crash.

**History (as the patient gives it).**
- `hpi` — Half an hour ago I was in a car crash; my left shoulder hurt badly straight away and I can't move the arm.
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
- `ct` Emergency CT of the left shoulder (report) (essential): Fracture of the left acromion, dislocation of the acromioclavicular joint, fracture of the base of the coracoid, and a bony Bankart lesion of the glenoid.
- `fitness` Pre-operative assessment on admission (useful): Other contraindications to surgery were excluded after admission (the tests and results are not recorded in the report).

**Diagnosis.** Multiple fractures of the left shoulder (acromion, base of the coracoid, bony Bankart lesion of the glenoid) with acromioclavicular joint dislocation.

**Operation.** Plate fixation of the left acromion fracture, plate fixation of the acromioclavicular dislocation, cannulated screw fixation of the coracoid base fracture and suture-anchor fixation of the bony Bankart lesion — the left shoulder.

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
| 9 | Theatre: checks and anaesthesia | Beach-chair position | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Beach-chair position (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | A longitudinal arch-shaped left shoulder incision of about 10 cm, opened in layers to the acromion and acromioclavicular joint | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Fix the acromion fracture with a distal clavicle plate | WHO Time Out before incision (valid) and A longitudinal arch-shaped left shoulder incision of about 10 cm, opened in layers to the acromion and acromioclavicular joint (valid) | checklist procedure |
| 15 | The operation | Reduce the acromioclavicular joint and hold it with a clavicle hook plate | WHO Time Out before incision (valid) and Fix the acromion fracture with a distal clavicle plate (valid) | checklist procedure |
| 16 | The operation | Expose the coracoid through the deltopectoral interval | WHO Time Out before incision (valid) and Reduce the acromioclavicular joint and hold it with a clavicle hook plate (valid) | checklist procedure |
| 17 | The operation | Fix the coracoid base fracture with a cannulated screw | WHO Time Out before incision (valid) and Expose the coracoid through the deltopectoral interval (valid) | checklist procedure |
| 18 | The operation | Retract the conjoint tendon and expose the anterior glenoid rim | WHO Time Out before incision (valid) and Fix the coracoid base fracture with a cannulated screw (valid) | checklist procedure |
| 19 | The operation | Deal with the bony Bankart lesion | WHO Time Out before incision (valid) and Retract the conjoint tendon and expose the anterior glenoid rim (valid) and decision `glenoid-fragment` answered | checklist procedure |
| 20 | The operation | Move the shoulder to confirm stability, and check the implants on fluoroscopy | WHO Time Out before incision (valid) and Deal with the bony Bankart lesion (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Move the shoulder to confirm stability, and check the implants on fluoroscopy (valid) | checklist other |
| 22 | The operation | Close in layers and dress with sterile gauze | WHO Time Out before incision (valid) and Move the shoulder to confirm stability, and check the implants on fluoroscopy (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Close in layers and dress with sterile gauze (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `acromion-plate`, `hook-plate`, `deltopectoral`, `coracoid-screw`, `glenoid-exposure`, `bankart`, `stability-check`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** fixation sets and graft material on site, fluoroscopy available and lead protection in place.
- **Time Out:** side and site checked, imaging displayed, implants and graft material confirmed; radiation protection (lead aprons, thyroid shields) on.
- **Sign Out:** fluoroscopy time and dose, implant lot numbers recorded; distal circulation, sensation and movement checked, with compartment syndrome in mind.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Fluoroscopic orthopaedic SOP: site and side confirmed (by fluoroscopy where it applies) before the incision, fluoroscopy used as low as reasonably achievable; implants checked and lot numbers recorded; neurovascular status checked afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `hard-retraction` Haul the conjoint tendon hard downward and inward to see the glenoid — [Interpretation] The musculocutaneous nerve enters coracobrachialis below the coracoid, with the brachial plexus just medial; hauling on the conjoint tendon can stretch the nerve or the plexus. Retract gently and in intervals, and reposition the arm to improve the view. [Report] The conjoint tendon was retracted to show the anterior glenoid rim; nerve protection is not mentioned.
- `blind-glenoid-screw` Drive the glenoid screw home without checking the joint surface — [Interpretation] A screw through or proud of the articular surface wears away the humeral head cartilage. Before and after it goes in, confirm it is extra-articular with the head buried, and check on fluoroscopy. [Report] C-arm fluoroscopy after fixation showed the implants accurately placed.

## Decisions and their keys

- **`diagnosis`** — What is the diagnosis? **Key:** Acromion, coracoid base and glenoid fractures with AC dislocation
- **`plan`** — Once contraindications to surgery are excluded, which treatment do you choose? **Key:** One operation, fixing each of the four injuries
- **`risk`** — The operation is under general anaesthesia in the beach chair. What must be guarded against most in an 80-year-old? **Key:** Low brain perfusion: BP referenced to brain level, no hypotension
- **`glenoid-fragment`** — What do you do with the bony Bankart fragment on the anterior glenoid rim? **Key:** Reduce the fragment; fix it with an anchor and a screw
- **`postop`** — In the early post-operative period, what are the priorities? (Select all that apply) **Key:** Check the left arm's circulation and nerves (musculocutaneous, axillary and others) / Radiographs to confirm the reduction and implant positions / A sling, early walking, and a watch for delirium, falls and clots (teaching design)
- **`evidence`** — What does this one case show? **Key:** Good reduction on day 2, home at day 14; function not reported

## The reported course (opened in the review phase)

- **Operation record (as reported).** Operated on 12 August 2022 under general anaesthesia, in the beach-chair position: a longitudinal arch-shaped incision of about 10 cm over the left shoulder, opened layer by layer through skin and subcutaneous tissue. The left acromion and AC joint were exposed; the acromion was fixed first with one distal clavicle plate, then the AC joint reduced and the dislocation held with one clavicle hook plate. Through the deltopectoral interval the coracoid was exposed and fixed with one cannulated screw; with the conjoint tendon retracted the anterior glenoid rim was exposed, the bony Bankart lesion seen, and the glenoid fragment reduced and fixed with one suture anchor and one cannulated screw. Moving the shoulder confirmed stability and secure fixation, and C-arm fluoroscopy showed the implants accurately placed; the wound was closed in layers and dressed with sterile gauze.
- **Post-operative course and follow-up (as reported).** Radiographs on day 2: the AC joint reduced, the acromion and coracoid fractures and the bony Bankart lesion well reduced, implants in place. Sutures out and home on day 14. The report gives no later follow-up of function.

## What the report does not say

- Vital signs, the examination (including the arm's nerves and circulation), past history, medicines, allergies, fasting time and other injuries are not recorded in the report.
- Pre-operative tests and assessment details, antibiotics, operating time, blood loss, rehabilitation, when the hook plate came out and the functional result are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 099 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the fracture and bone reconstruction surgery module). The source is a one-page report recording only the injury, the CT and the operation; the patient says he cannot tell about anything unrecorded, and there are no examination items. Blood-pressure management in the beach chair, antibiotic prophylaxis, the VTE assessment and rehabilitation are teaching design on the guidance; the operative steps and figures come from the report. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is OCR of a scanned page, checked against the page image: age 80, half an hour, 12 August 2022, an arch-shaped incision of about 10 cm, one plate each, one cannulated screw (coracoid), one suture anchor plus one cannulated screw (glenoid), day-2 radiographs, sutures out and home on day 14.
- Source inconsistency: The operation's title says the bony Bankart was fixed with a suture anchor, while the account says one suture anchor and one cannulated screw; the simulation follows the account.
- DOI: `10.3969/j.issn.1008-0287.2024.03.035` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 何伟涛, 黄磊, 王海丰. 手术治疗高龄肩关节多发骨折合并肩锁关节脱位1例. 临床骨科杂志. 2024;27(3):413. doi:10.3969/j.issn.1008-0287.2024.03.035
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655266/case.json --strict
npm run cc -- cases verify cmcr-1655266
npm run cc -- exec --case cmcr-1655266 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/099.json`; edit the brief, not this file.
