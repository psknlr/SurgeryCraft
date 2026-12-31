# cmcr-1658909: Swelling and discomfort of the upper left back teeth for over three years · 64-year-old woman (SOP case, dataset item 027)

左上后牙肿胀不适3年余

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre with an operating microscope; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | dentistry / zh-CN + en |
| SOP module | `dental` — Oral microsurgery and periodontal surgery (口腔显微外科与牙周手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 027 (`dataset/027_1658909_口腔手术机器人辅助难治性慢性根尖周炎根尖切除术一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Judge chronic apical periodontitis persisting after root canal treatment of 24 and 25 from the history, percussion and CBCT
2. Explain why robot-assisted apical surgery, with a 2 mm resection, suits post-crowned teeth whose lesions lie by the sinus and the nasal floor
3. Explain the roles of the positioning guide, calibration and registration, and why movement means registering again
4. Take a two-tooth operation through the WHO checklist and the oral surgery SOP: teeth checked by FDI number against the CBCT and the plan, small instruments and burs strictly counted

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 64-year-old woman seen in clinic. Over three years of swelling and discomfort of the upper left back teeth, with a recurring pus bump on the gum lately; treated elsewhere three years ago. Chief complaint: Swelling and discomfort of the upper left back teeth for over three years.

**History (as the patient gives it).**
- `hpi` — These two back teeth on the upper left have been swollen and uncomfortable for more than three years. Lately a pus bump keeps coming up on the gum, going down and coming back, so I came in.
- `previous-treatment` — Three years ago another hospital did root canal treatment on them and then fitted metal posts and crowns. Exactly what they did, I can't say.
- `consent` — Yes, it's been explained; I've agreed and signed the consent form.
- `pmh` — I don't have any general illnesses.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — I'm not allergic to any medicines.
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `inspect-24-25` Look at 24, 25 and the buccal gum in the mouth: 24 and 25 carry porcelain-fused-to-metal crowns; the buccal gum is red and swollen, and the sinus tract opening has healed.
- `percussion` Percuss 24 and 25 and test their mobility: 24 and 25 are mobile grade I and tender to percussion (++).

**Records (available from the start).**
- `cbct` CBCT (24 and 25) (essential): High-density material in the canals of 24 and 25 with a large periapical low-density area; the low density on the mesial bone wall of 24 approaches the nasal floor, and that at the apex of 25 approaches the maxillary sinus.
- `preop-bloods` Pre-operative blood count, coagulation and biochemistry (useful): Pre-operative blood count, coagulation and biochemistry excluded contraindications to surgery (the values are not recorded).
- `robot-plan` Robot surgical plan (RemeDent navigation software) (essential): The pre-operative CBCT (NewTom VGi) was reconstructed in 3D to design the approach and drilling depth and choose the burs; to protect the maxillary sinus and nasal cavity and keep a reasonable crown-to-root ratio, a 2 mm apical resection was planned (Fig 2A). A positioning guide carrying markers was fixed on the upper front teeth and a CBCT taken with it in place (Fig 2B), imported as DICOM into the navigation software. The robot (RD-100, Remebot) comprises the planning platform, an arm with a holder, an optical tracker, markers, a calibration plate and a foot pedal; drilling depth and angle are shown live, the surgeon drives the arm with the pedal, and at the planned depth it alarms and stops. Once registered, even a slight change in her position means registering again.

**Diagnosis.** Chronic apical periodontitis of 24 and 25 (refractory, after root canal treatment with metal posts and crowns; the lesion at 24 approaches the nasal floor and that at 25 the maxillary sinus).

**Operation.** Robot-assisted apicectomy of 24 and 25: trapezoidal flap, robot-located bone windows and a 2 mm resection of each apex, manual curettage of granulation tissue, MTA root-end seal, Bio-Oss graft under a double Bio-Gide collagen membrane, seven interrupted sutures (local anaesthesia) — the upper left first and second premolars, FDI 24 and 25.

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
| 8 | Theatre: checks and anaesthesia | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Supine, head on the headrest and kept still | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Antisepsis of the field (mouth and around it) and draping | Supine, head on the headrest and kept still (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Antisepsis of the field (mouth and around it) and draping (valid) | checklist consult |
| 12 | The operation | Local infiltration around 24 and 25 | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Bring in the arm with its marker board and register the robot | WHO Time Out before incision (valid) and Local infiltration around 24 and 25 (valid) | checklist procedure |
| 14 | The operation | Trapezoidal gingival incision at 24–25; raise the flap to expose the apical granulation tissue | WHO Time Out before incision (valid) and Bring in the arm with its marker board and register the robot (valid) | checklist procedure |
| 15 | The operation | Robot locates 25, drills the bone window and resects 2 mm of the apex | WHO Time Out before incision (valid) and Trapezoidal gingival incision at 24–25; raise the flap to expose the apical granulation tissue (valid) and decision `robot-cut` answered | checklist procedure |
| 16 | The operation | Curette the granulation tissue from the cavity at 25 by hand | WHO Time Out before incision (valid) and Robot locates 25, drills the bone window and resects 2 mm of the apex (valid) | checklist procedure |
| 17 | The operation | Move the arm to 24, change the bur, curette the buccal granulations, then robot window and 2 mm resection | WHO Time Out before incision (valid) and Curette the granulation tissue from the cavity at 25 by hand (valid) and decision `moved` answered | checklist procedure |
| 18 | The operation | Curette the cavity at 24 by hand and measure the depth and size of the bony cavity | WHO Time Out before incision (valid) and Move the arm to 24, change the bur, curette the buccal granulations, then robot window and 2 mm resection (valid) | checklist procedure |
| 19 | The operation | Seal the root ends of 24 and 25 with MTA | WHO Time Out before incision (valid) and Curette the cavity at 24 by hand and measure the depth and size of the bony cavity (valid) | checklist procedure |
| 20 | The operation | Place Bio-Oss in the bony cavity and cover it with a double layer of Bio-Gide | WHO Time Out before incision (valid) and Seal the root ends of 24 and 25 with MTA (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Place Bio-Oss in the bony cavity and cover it with a double layer of Bio-Gide (valid) | checklist other |
| 22 | The operation | Reposition the flap and close with seven interrupted non-absorbable sutures | WHO Time Out before incision (valid) and Place Bio-Oss in the bony cavity and cover it with a double layer of Bio-Gide (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Reposition the flap and close with seven interrupted non-absorbable sutures (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `local-anaesthesia`, `registration`, `flap`, `robot-25`, `curettage-25`, `robot-24`, `curettage-24`, `mta-seal`, `graft-membrane`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** the tooth (FDI number) or lesion site checked against the pre-operative imaging (CBCT); local anaesthetic toxicity rescue ready when local anaesthetic is used; any planned microscope, endoscope or piezo unit checked; under general anaesthesia, a throat pack placed is recorded and announced to the team.
- **Time Out:** tooth and side against the imaging, procedure and materials (root-end filling, graft or membrane, guide), and the critical structures near this site (such as the mandibular canal, mental foramen, maxillary sinus or nasal floor) confirmed.
- **Sign Out:** treated tooth matches the record, sutures and haemostasis, small instruments and needles counted (and a throat pack, if used, removed and recorded); post-operative instructions (cold packs, oral hygiene, review).
- **Counted items:** needles (seven sutures), sharps, swabs, instruments, the robot burs used for 24 and for 25, the MTA carrier and small instruments
- **Teaching point:** Oral surgery SOP: the wrong tooth is dentistry's wrong-site surgery — the tooth is checked by imaging and FDI number; local anaesthetic, when used, is kept within the weight-based limit with rescue ready; small instruments and needles are counted strictly.
- **Colleagues correct:** The tooth can be identified from memory or description, without the imaging.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `override-stop` Keep drilling deeper by hand after the robot alarms and stops — [Report] The lesion at 25 is near the sinus and that at 24 near the nasal floor; the 2 mm resection and the drilling depth were planned to spare them and keep the crown-to-root ratio. [Interpretation] Drilling past the stop can perforate the sinus or the nasal floor, and over-resection loosens a tooth carrying a post crown. Stop at the planned depth and curette the rest by hand.
- `remove-guide` Take the positioning guide off mid-operation because it is in the way — [Report] The robot is registered on the markers of the positioning guide, and any change after registration means registering again. [Interpretation] Taking the guide off or knocking it voids the registration, and the robot would drill in the wrong place: the wrong root, or into the sinus. The guide stays on until both teeth are done, and if it is disturbed she is registered again.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Persistent chronic apical periodontitis of 24 and 25
- **`plan`** — Both teeth carry metal posts and crowns. What do you plan? **Key:** Robot-assisted apicectomy of 24 and 25, posts kept
- **`risk`** — Beyond the routine, which anatomical risk most needs its own plan in this operation? **Key:** Perforating the sinus at 25 or the nasal floor at 24
- **`robot-cut`** — The flap is up and the robot registered. How do the window and resection at 25 go ahead? **Key:** Surgeon on the pedal and watching the screen, to plan
- **`moved`** — 25 is done. While the bur was being changed she turned her head. What before starting on 24? **Key:** Check the accuracy, and register again if it is off
- **`postop`** — Which belong in her aftercare and follow-up? (Select all that apply) **Key:** An immediate image to check the MTA and the graft / Review and remove the sutures at about 7 days / Clinical and radiographic review at 3 months, 6 months and a year
- **`evidence`** — What does this one case show? **Key:** It worked in one case, stable at a year, with no comparison

## The reported course (opened in the review phase)

- **Operation record (as reported).** Before the operation a positioning guide with markers was fixed on the upper front teeth and a CBCT taken, imported as DICOM into the navigation software. With her position set, routine draping, antisepsis and anaesthesia followed; the arm with its marker board was brought beside the field and the drill tip registered to the field. Under local anaesthesia a trapezoidal gingival incision was made at 24 and 25, exposing the apical granulation tissue. With the robot, the drilling position at 25 was located, a bone window drilled automatically and 2 mm of the apex resected with the bur; the granulation tissue was curetted by hand. The arm moved to the lesion at 24 and the bur was changed; after the buccal granulation tissue was curetted by hand, the arm prepared the window and removed 2 mm of the apex; the cavity was curetted and its depth and size measured. The root ends were sealed with MTA (ProRoot MTA, Dentsply, USA); Bio-Oss was placed in the cavity and covered with a double layer of resorbable Bio-Gide; the flap was closed with seven interrupted non-absorbable sutures (W500, Ethicon, USA). Both teeth were done within 30 minutes.
- **Post-operative course and follow-up (as reported).** She had no discomfort during the operation, and the immediate CBCT showed the dense MTA and graft. At 7 days the teeth showed nothing abnormal and the sutures came out. At 3 months the incision had healed without a gingival scar, she was chewing normally with healthy periodontal tissues, and the CBCT showed bone density higher than before. At 6 months she was clinically stable and the mucosa on the sinus floor was thinner than before. At a year she had no discomfort and chewed normally.

## What the report does not say

- Medicines, fasting time, smoking and alcohol, weight and vital signs are not recorded in the report.
- The local anaesthetic and dose, the root-end preparation and blood loss are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 027 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the oral microsurgery and periodontal surgery module). The report records surgery under local anaesthesia; the local anaesthetic and dose, the details of position and monitoring, the reasoning for giving no prophylaxis and the aftercare advice are teaching design. Robot registration comes after draping, antisepsis and anaesthesia and before the incision in the report, and is the second operative step here. Her turning her head is a teaching scenario built on the authors' statement that any shift after registration needs re-registration; no movement during the operation is recorded. Root-end preparation is not described, and the MTA step follows the report's 'root-end sealing'. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Text-layer PDF; the numbers were checked against the page images (64 years, over 3 years, grade I mobility, percussion ++, 2 mm, seven sutures, 30 min, 7 days, 3 and 6 months, one year; 13 % and 2 % in the discussion).
- To verify: The MTA product name is printed 'prooroot MTA'; it should be ProRoot MTA.
- Source inconsistency: The report's 'to protect the maxillary sinus and the nasal sinus (鼻窦)' — with the imaging description (24 near the nasal floor) — means the nasal cavity; the simulation says nasal floor.
- DOI: `10.19749/j.cn.cjgd.1672-2973.2024.01.009` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 郭亚霖, 牛群文, 齐泽秋, 盛晨, 周梦雨, 李华, 等. 口腔手术机器人辅助难治性慢性根尖周炎根尖切除术一例. 中华老年口腔医学杂志. 2024;22(1):47-50. doi:10.19749/j.cn.cjgd.1672-2973.2024.01.009
2. Duncan HF, Kirkevang LL, Peters OA, El-Karim I, Krastl G, Del Fabbro M, et al. Treatment of pulpal and apical disease: The European Society of Endodontology (ESE) S3-level clinical practice guideline. Int Endod J. 2023;56 Suppl 3:238-295.
3. Sousa Melo SL, Fayad MI, Gohel A, Johnson BR, Kalathingal S, Mahdian M, et al. AAE and AAOMR Joint Position Statement: Use of Cone-Beam Computed Tomography in Endodontics 2025 Update. J Endod. 2026;52(1):4-13.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ESE S3-level clinical practice guideline for the treatment of pulpal and apical disease (2023); AAE Guide to Clinical Endodontics (6th edition); AAE and AAOMR Joint Position Statement: Use of Cone-Beam Computed Tomography in Endodontics (2025 Update; citation and general principles confirmed, full text not read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658909/case.json --strict
npm run cc -- cases verify cmcr-1658909
npm run cc -- exec --case cmcr-1658909 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/027.json`; edit the brief, not this file.
