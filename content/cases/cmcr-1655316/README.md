# cmcr-1655316: Pain on biting in an upper right back tooth for over a month · 26-year-old woman (SOP case, dataset item 096)

右上后牙咬物疼痛1月余

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre with an operating microscope; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | dentistry / zh-CN + en |
| SOP module | `dental` — Oral microsurgery and periodontal surgery (口腔显微外科与牙周手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 096 (`dataset/096_1655316_GTR联合根尖手术治疗牙周牙髓联合病变伴重度牙槽骨缺损上颌磨牙1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Judge the origin of a combined endodontic-periodontal lesion from pulp tests, pockets, furcation involvement and imaging
2. When bleeding and pus persist after root canal treatment and initial therapy, state the case for surgical retention against extraction and respect the patient's informed choice
3. Take a local-anaesthetic dental operation through the WHO checklist: the tooth checked by FDI number against the imaging, the total local anaesthetic, the count of small items
4. Carry out the root-end sequence in order: 3 mm resection, methylene blue inspection, 3 mm ultrasonic preparation, MTA root-end filling
5. State what one case followed for six months can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 26-year-old woman admitted electively. An upper right back tooth has hurt on biting for over a month; she has already had treatment for it in the dental clinic and comes in for planned surgery on that tooth. Chief complaint: Pain on biting in an upper right back tooth for more than a month.

**History (as the patient gives it).**
- `hpi` — The big back tooth on the upper right hurts when I bite on it. When I came in in May 2022 it had already been hurting for over a month.
- `gum-boil` — There was a little lump on the gum on the outside of that tooth, and pus came out when it was pressed. Since the treatment it has more or less healed.
- `treatment-so-far` — First the root canal treatment was finished, then I had the basic gum treatment. At the check two weeks later the little lump had mostly healed, but the dentist said the gum still bleeds when it's probed and pus still comes out when it's pressed.
- `keep-tooth` — The dentist told me the tooth isn't in good shape and that I could have it out and replaced later. But I'd still like to keep it if it can be kept at all.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `probing-16` Probe the pockets of 16 and look at its buccal gum: (Re-examination two weeks after initial periodontal therapy) The buccal sinus tract of 16 has largely healed; probing depths are about the same as before (5–13 mm at the first visit), with bleeding on probing.
- `mobility-16` Test the mobility of 16: Tooth 16 has grade I mobility.
- `pus-16` Press on the buccal gum of 16: Pus wells up on pressure.

**Records (available from the start).**
- `first-visit-record` First-visit dental examination record (May 2022, endodontics clinic) (essential): Oral hygiene poor, with calculus and soft deposits, OHI-S 2–3 and subgingival calculus on probing. Tooth 16: no obvious caries, tenderness to percussion (+++), grade I mobility, no response to cold, heat or the electric pulp test; a sinus tract on the buccal gingiva with pus on probing; pockets 5–13 mm deep and grade III furcation involvement.
- `periapical-film` Periapical radiograph of 16 at the first visit (report) (essential): Widened periodontal ligament space around 16, with a large radiolucency at the apex and in the furcation; irregular mucosal thickening at the floor of the right maxillary sinus.
- `treatment-record` Clinic treatment record: root canal treatment of 16 and initial periodontal therapy (useful): After written consent and the hospital ethics committee's approval, tooth 16 had root canal treatment (a periapical film was taken immediately after obturation) and initial periodontal therapy; re-examined two weeks after the initial therapy (see the examination).
- `cbct` Cone-beam CT (CBCT) of 16 after root canal treatment (report) (essential): High-density root fillings in the canals of 16; through-and-through bone loss at the buccal and distal furcation entrances; buccal and distal alveolar bone resorbed to the apex, palatal bone to the middle third of the root.

**Diagnosis.** Combined endodontic-periodontal lesion of 16, of periodontal origin, with severe alveolar bone loss; grade III furcation involvement of 16; chronic periodontitis; odontogenic maxillary sinusitis? (bleeding on probing and suppuration persist after root canal treatment and initial periodontal therapy)

**Operation.** Guided tissue regeneration (GTR) with simultaneous apical surgery on 16: flap and debridement from 15 to 17, resection of the mesiobuccal and distobuccal root apices with MTA root-end filling, Bio-Oss/CGF graft under a barrier membrane and a CGF membrane, coronally advanced flap (local anaesthesia) — the upper right first molar, FDI 16.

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
| 9 | Theatre: checks and anaesthesia | Semi-reclined, head on the headrest and turned slightly to the left | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Oral and perioral antisepsis and draping | Semi-reclined, head on the headrest and turned slightly to the left (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Oral and perioral antisepsis and draping (valid) | checklist consult |
| 12 | The operation | Local anaesthetic for the 15–17 region | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Raise a flap from 15 to 17 | WHO Time Out before incision (valid) and Local anaesthetic for the 15–17 region (valid) | checklist procedure |
| 14 | The operation | Remove residual calculus and granulation tissue; subgingival glycine air-polishing | WHO Time Out before incision (valid) and Raise a flap from 15 to 17 (valid) | checklist procedure |
| 15 | The operation | Resect 3 mm of the mesiobuccal and distobuccal root apices | WHO Time Out before incision (valid) and Remove residual calculus and granulation tissue; subgingival glycine air-polishing (valid) | checklist procedure |
| 16 | The operation | Methylene blue check of the cut surface, 3 mm ultrasonic root-end preparation and MTA root-end filling | WHO Time Out before incision (valid) and Resect 3 mm of the mesiobuccal and distobuccal root apices (valid) and decision `surface-check` answered | checklist procedure |
| 17 | The operation | Trim the flap, recontour the gingiva, condition the root surfaces and irrigate with saline | WHO Time Out before incision (valid) and Methylene blue check of the cut surface, 3 mm ultrasonic root-end preparation and MTA root-end filling (valid) | checklist procedure |
| 18 | The operation | Graft Bio-Oss mixed with liquid CGF into the defects | WHO Time Out before incision (valid) and Trim the flap, recontour the gingiva, condition the root surfaces and irrigate with saline (valid) | checklist procedure |
| 19 | The operation | Cover with the barrier membrane and the CGF membrane | WHO Time Out before incision (valid) and Graft Bio-Oss mixed with liquid CGF into the defects (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Cover with the barrier membrane and the CGF membrane (valid) | checklist other |
| 21 | The operation | Advance the flap coronally and suture | WHO Time Out before incision (valid) and Cover with the barrier membrane and the CGF membrane (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Advance the flap coronally and suture (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `local-anaesthesia`, `flap`, `debridement`, `apicoectomy`, `root-end-fill`, `root-conditioning`, `graft`, `membrane`, `closure`; the closing count comes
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

- `pack-graft-sinus` Pack the graft hard upwards against the floor of the maxillary sinus — [Report] The buccal and distal bone loss around 16 reaches the apices, and the lining of the right sinus floor is irregularly thickened. [Interpretation] The sinus floor lies just above the apices: packing hard upwards can tear the lining and push graft into the sinus, with sinusitis and a failed graft. Check the sinus floor on the CBCT, place the graft gently without pressure, and if the lining is breached deal with the perforation instead of packing over it.
- `tension-closure` Pull the flap over the membrane and sew it under tension without releasing it — [Report] The flap was advanced coronally over the barrier and CGF membranes. [Interpretation] A flap closed under tension tends to open up, exposing the membrane and graft to the mouth, with infection and failure to follow. Release the flap until it advances over the membrane without tension.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis for 16? **Key:** Combined endo-perio lesion of periodontal origin, grade III furcation
- **`plan`** — At the two-week check 16 still bleeds on probing and still has pus. If that is still so once the tissues have healed and her plaque control is good, what next? **Key:** Flap surgery: GTR with apical surgery, aiming to keep 16
- **`risk`** — Beyond the routine, what does this operation need planned beforehand? (Select all that apply) **Key:** Splint the loose tooth 16 before the operation / Confirm the tooth and the sinus floor's distance on the CBCT
- **`surface-check`** — 3 mm of each apex is off. What comes before the root-end preparation? **Key:** Stain the cut face with methylene blue and look for cracks
- **`postop`** — What matters after the operation? (Select all that apply) **Key:** Cold packs, analgesia, chew on the other side, gentle care; review at 2 weeks / Regular supportive periodontal care for the long term
- **`evidence`** — What does this one case show? **Key:** Kept and quiet at 6 months, soft-tissue problems remain

## The reported course (opened in the review phase)

- **Operation record (as reported).** Tooth 16 was splinted before the operation. Under local anaesthesia a flap was raised from 15 to 17, residual calculus and granulation tissue removed and the roots air-polished subgingivally with glycine. There was through-and-through bone loss at the buccal and distal furcation, buccal and distal bone resorbed to the apex, and the mesiobuccal and distobuccal apices exposed. 3 mm of each apex was resected; methylene blue showed no crack or lateral canal on the cut surfaces; the root ends were prepared 3 mm with ultrasonic tips and filled with MTA. The flap was trimmed, the gingiva recontoured, the roots conditioned and the field irrigated with saline; Bio-Oss mixed with liquid CGF was grafted into the apical and furcation defects and covered with a barrier membrane (a brand named in the report) and a CGF membrane, and the flap was advanced coronally and sutured.
- **Post-operative course and follow-up (as reported).** At 2 weeks: gingival recession of about 1 mm mesiobuccally and about 3 mm distobuccally on 16. At 6 months: no further buccal recession since 2 weeks, the gingiva pink and firm, no sinus tract or pus; probing depths 2–3 mm without bleeding; CBCT showed denser bone than before the operation in the furcation, buccal-palatal and distal apical areas of 16, and the sinus floor lining back to normal thickness. The authors note remaining buccal recession, too narrow a band of keratinised gingiva and a buccal bone defect, for which further GTR and a connective tissue graft are needed; the long-term result needs longer follow-up and her keeping up supportive periodontal care.

## What the report does not say

- Past medical and surgical history, medicines, allergies, fasting time, family history, smoking and alcohol and weight are not recorded in the report.
- The local anaesthetic and its dose, antibiotics, incision design, root-conditioning agent, sutures, CGF preparation settings and the method and extent of the splint are not recorded.
- The time between the two-week check and the operation, and whether her plaque control had improved by then, are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 096 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the oral microsurgery and periodontal surgery module). The report treats her at a stomatological hospital; in this game dental procedures run in the operating theatre (OR 7), so a local-anaesthetic dental operation gets the full WHO checklist, standard monitoring and counts (teaching design). Site marking follows the Universal Protocol's practice for teeth: the tooth is marked on the dental chart and the films and checked by FDI number. Root canal treatment and initial periodontal therapy appear as history and records; the simulation starts at the pre-operative evaluation for the GTR and apical surgery. Position, oral antisepsis, local-anaesthetic details, VTE assessment and post-operative instructions are teaching design; no antibiotic is recorded and none is given as routine for this dental operation. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR-read numbers (OHI-S 2–3, pockets 5–13 mm, 3 mm resection, 3 mm root-end preparation, recession about 1 mm and 3 mm, probing depths 2–3 mm) were checked against the page images.
- To verify: The brand and material of the '吉特瑞' membrane are not explained in the source; the simulation calls it a barrier membrane.
- Source inconsistency: The re-examination reads '扣诊脓液溢出' as printed — probably a slip for palpation (扪诊); the simulation gives it as pus on pressure.
- Source inconsistency: The splint is dated only 'before the operation', not whether on the day; the simulation treats it as a pre-operative preparation decision.
- DOI: `10.13701/j.cnki.kqyxyj.2024.01.015` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 张敏轶, 覃建, 李双江, 卜晓霜, 郭锦材, 潘涛华, 等. GTR联合根尖手术治疗牙周牙髓联合病变伴重度牙槽骨缺损上颌磨牙1例. 口腔医学研究. 2024;40(1):80-82. doi:10.13701/j.cnki.kqyxyj.2024.01.015
2. Duncan HF, Kirkevang LL, Peters OA, El-Karim I, Krastl G, Del Fabbro M, et al. Treatment of pulpal and apical disease: The European Society of Endodontology (ESE) S3-level clinical practice guideline. Int Endod J. 2023;56 Suppl 3:238-295.
3. Sanz M, Herrera D, Kebschull M, Chapple I, Jepsen S, Berglundh T, et al. Treatment of stage I-III periodontitis: The EFP S3 level clinical practice guideline. J Clin Periodontol. 2020;47 Suppl 22:4-60.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ESE S3-level clinical practice guideline for the treatment of pulpal and apical disease (2023); AAE Guide to Clinical Endodontics (6th edition); EFP S3 level clinical practice guideline for the treatment of stage I–III periodontitis (2020).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655316/case.json --strict
npm run cc -- cases verify cmcr-1655316
npm run cc -- exec --case cmcr-1655316 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/096.json`; edit the brief, not this file.
