# cmcr-1658967: Several upper right back teeth missing for five years · 42-year-old woman (SOP case, dataset item 026)

右上多颗后牙缺失5年

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre with an operating microscope; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | dentistry / zh-CN + en |
| SOP module | `dental` — Oral microsurgery and periodontal surgery (口腔显微外科与牙周手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 026 (`dataset/026_1658967_改良_膜袋_技术用于上颌窦膜穿孔修补1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. From the examination and CBCT, recognise a 13–17 free-end gap with about 1 mm of bone under the sinus that needs a sinus lift and graft first
2. State how common membrane perforation is in the lateral window lift, and have a repair plan and materials ready beforehand
3. Choose a repair by the size of the tear, and explain how the modified pouch holds the graft in a large one
4. Take a sinus lift under local anaesthesia through the WHO checklist and the oral surgery SOP: side checked, local anaesthetic total kept within limits, membranes and small items counted piece by piece

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 42-year-old woman seen electively. Several upper right back teeth missing for five years; she would like implants. Chief complaint: Several upper right back teeth missing for five years; would like implants.

**History (as the patient gives it).**
- `hpi` — Several teeth in a row at the back on the upper right have been gone for five years. I'd like implants — the fixed kind.
- `pmh` — I'm in good health — no general illnesses.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `intraoral` Examine the upper right gap in the mouth (extent, mucosa and room to the opposing teeth): 13 to 17 are missing in a row; the mucosa is of good quality and the space from ridge to opposing teeth is adequate.

**Records (available from the start).**
- `cbct` CBCT (upper right posterior maxilla) (essential): The right maxillary sinus is heavily pneumatised; the mean residual bone height under the sinus floor in the gap is 1 mm.

**Diagnosis.** Maxillary Kennedy class II partial edentulism: 13 to 17 missing, with a heavily pneumatised right maxillary sinus and about 1 mm of residual bone under it.

**Operation.** Right lateral window sinus floor elevation (LSFE), with a large membrane perforation repaired by a modified 'membrane pouch' and grafted at the same sitting (local infiltration anaesthesia) — the lateral wall of the right maxillary sinus (above the 13–17 gap).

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
| 9 | Theatre: checks and anaesthesia | Supine, head slightly extended and turned to the left | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Oral and perioral antisepsis and draping | Supine, head slightly extended and turned to the left (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Ampicillin–sulbactam (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Oral and perioral antisepsis and draping (valid) and Ampicillin–sulbactam (prophylaxis) | checklist consult |
| 13 | The operation | Local infiltration over the upper right posterior region | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Incise and raise a mucoperiosteal flap to expose the lateral sinus wall | WHO Time Out before incision (valid) and Local infiltration over the upper right posterior region (valid) | checklist procedure |
| 15 | The operation | Cut the bony window with the piezo | WHO Time Out before incision (valid) and Incise and raise a mucoperiosteal flap to expose the lateral sinus wall (valid) | checklist procedure |
| 16 | The operation | Elevate the sinus membrane | WHO Time Out before incision (valid) and Cut the bony window with the piezo (valid) | checklist procedure |
| 17 | The operation | Free the membrane around the perforation, fold a collagen membrane inwards into a pouch and fix it with sutures | WHO Time Out before incision (valid) and Elevate the sinus membrane (valid) and decision `perforation` answered | checklist procedure |
| 18 | The operation | Crush the window bone, mix it with 2.5 g of DBBM and blood, and pack it into the pouch | WHO Time Out before incision (valid) and Free the membrane around the perforation, fold a collagen membrane inwards into a pouch and fix it with sutures (valid) | checklist procedure |
| 19 | The operation | Fold the outer part of the pouch membrane over the window and add a double layer of collagen membrane | WHO Time Out before incision (valid) and Crush the window bone, mix it with 2.5 g of DBBM and blood, and pack it into the pouch (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Fold the outer part of the pouch membrane over the window and add a double layer of collagen membrane (valid) | checklist other |
| 21 | The operation | Tension-free primary closure | WHO Time Out before incision (valid) and Fold the outer part of the pouch membrane over the window and add a double layer of collagen membrane (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Tension-free primary closure (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `local-anaesthesia`, `flap`, `window`, `elevate`, `pouch`, `graft`, `cover-window`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** the tooth (FDI number) or lesion site checked against the pre-operative imaging (CBCT); local anaesthetic toxicity rescue ready when local anaesthetic is used; any planned microscope, endoscope or piezo unit checked; under general anaesthesia, a throat pack placed is recorded and announced to the team.
- **Time Out:** tooth and side against the imaging, procedure and materials (root-end filling, graft or membrane, guide), and the critical structures near this site (such as the mandibular canal, mental foramen, maxillary sinus or nasal floor) confirmed.
- **Sign Out:** treated tooth matches the record, sutures and haemostasis, small instruments and needles counted (and a throat pack, if used, removed and recorded); post-operative instructions (cold packs, oral hygiene, review).
- **Counted items:** needles, sharps, swabs, instruments, piezo tips, sinus-membrane elevators, and the collagen membranes (the pouch and the double cover, each piece counted)
- **Teaching point:** Oral surgery SOP: the wrong tooth is dentistry's wrong-site surgery — the tooth is checked by imaging and FDI number; local anaesthetic, when used, is kept within the weight-based limit with rescue ready; small instruments and needles are counted strictly.
- **Colleagues correct:** The tooth can be identified from memory or description, without the imaging.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `graft-through-hole` Pack graft straight into the sinus through the large perforation without repairing it — [Report] The perforation was over 20 mm; the authors point out that with a large one nothing holds the graft, which can enter the sinus and lead to a blocked ostium or infection. [Interpretation] Repair first to make a contained space (here a collagen pouch), or abandon the graft.
- `tension-closure` Pull the flap closed under tension without releasing it — [Report] Several layers of membrane covered the window and the wound was closed primarily without tension. [Interpretation] A flap closed under tension tends to break down, exposing membrane and graft to infection and risking the augmentation. Release the flap and close without tension.

## Decisions and their keys

- **`diagnosis`** — What is the diagnosis, and what mainly limits implants here? **Key:** A one-sided free-end gap (13–17) with about 1 mm of bone under the sinus
- **`plan`** — She wants implants for 13 to 17. What do you plan? **Key:** Lateral window lift and graft; implants once healed
- **`risk`** — Beyond the routine, which complication during the operation most needs a plan and materials ready? **Key:** A torn sinus membrane: repair plan and materials ready
- **`perforation`** — The membrane has an irregular tear over 20 mm across; the membrane around it can still be freed and will hold sutures. What do you do? **Key:** Fold collagen into a sutured pouch and graft inside it
- **`postop`** — Early after the operation and at follow-up, what matters? (Select all that apply) **Key:** An immediate CBCT: is the graft contained and the floor raised? / Sinus precautions: no nose-blowing, sneeze open-mouthed, no sucking hard / Watch for sinusitis or graft infection: blockage, pus, swelling
- **`evidence`** — What does this one case show? **Key:** One case: the repair held and implants followed

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 26 November 2020 a lateral window sinus floor elevation was done. Under local infiltration the flap was incised and raised and the window cut with a piezo; the sinus membrane was intact, light blue and thin. At the corner of the anterior and inferior window margins several small perforations appeared and merged into one irregular perforation more than 20 mm across. The membrane around it was carefully freed, and a resorbable collagen membrane (Bio-Gide) folded inwards into a pouch and fixed with sutures. The window bone was crushed and mixed with 2.5 g of deproteinised bovine bone mineral (Bio-Oss) and blood and packed into the pouch; the outer part of the pouch membrane was folded outwards over the window and a further double layer of collagen membrane added (Fig 1). The wound was closed primarily without tension. The immediate CBCT showed an ideal tent-shaped elevation of the floor with a fluid level in the sinus.
- **Post-operative course and follow-up (as reported).** Afterwards she had routine anti-infective treatment, and follow-up showed no inflammation or discomfort. Twenty-three months after the lift (27 October 2022), with a surgical guide, the implant sites were prepared, a bone core taken, and three Straumann bone-level implants placed (13: 3.3 × 14 mm NC; 15: 4.1 × 12 mm RC; 17: 4.8 × 12 mm RC), torque printed as '35 N/cm', with submerged healing; 0.5 g of DBBM was placed buccally and lingually at 13 to keep the ridge width. The core was 75.31 % new bone, 9.51 % DBBM and 15.18 % other tissue, with no rejection or inflammation. Five months later (7 April 2023) the implants were uncovered, impressions taken two weeks after, and a five-unit cemented all-ceramic restoration on custom CAD/CAM titanium abutments fitted. Six months after the crowns the periodontal condition was good and radiographs showed no marked marginal bone loss around the implants.

## What the report does not say

- Allergies, medicines, fasting time, smoking and alcohol, weight and vital signs are not recorded in the report.
- The local anaesthetic and dose, the incision, the suture, operating time and blood loss are not recorded.
- Consent to the operation is not recorded: the report's 'the patient of this case report has signed informed consent' stands in the same sentence as the ethics approval and refers to the case report.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 026 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the oral microsurgery and periodontal surgery module). The report records local infiltration anaesthesia; the position, oral antisepsis, pre-operative prophylaxis (ampicillin–sulbactam, per ASHP/IDSA/SIS/SHEA 2013 for clean-contaminated head and neck surgery; the report records routine anti-infective treatment afterwards), the sinus precautions and the repair materials prepared beforehand are teaching design. Only the first operation (the lateral window lift and the repair) is simulated; the implant surgery, uncovering and restoration are shown in the review. The perforation, a complication during the operation, is revealed by the membrane-elevation step, and the decision that follows takes the report's repair. The Loma Linda pouch reference (Proussaefs and Lozada 2003) is taken from the report's own reference list. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Scanned PDF read by OCR; the key numbers were checked against the page images (42 years, 5 years, 13–17, 1 mm, over 20 mm, 2.5 g, 23 months, implant sizes, 0.5 g, 75.31/9.51/15.18 %, 5 months, 2 weeks, five units, 6 months). The author 许鼎炜 differs from the OCR's 许易炜; the page image was followed.
- To verify: The insertion torque is printed '35 N/cm'; the unit should be N·cm. The implant maker is printed as 'Ti SLA® company, Switzerland', which is the surface name of the Straumann product.
- To verify: The Loma Linda pouch reference's authors, title, journal, year, volume and pages are taken from the report's reference [9]; no DOI was checked.
- Source inconsistency: The report's sentence on consent concerns the case report and the ethics review; it does not record that the sinus lift and its risks were explained or signed for. The answer in which she said she had signed has been removed, and the learner takes consent before the operation (teaching design).
- Source inconsistency: The abstract reads as if the pouch was used after the sinus lift, while the text says the tear happened during it and was repaired then; the simulation follows the text.
- DOI: `10.12056/j.issn.1006-2785.2024.46.5.2023-2319` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 蓝斯群, 汪婷, 俞岚, 刘秋阳, 许鼎炜, 林海燕. 改良“膜袋”技术用于上颌窦膜穿孔修补1例. 浙江医学. 2024;46(5):527, 532. doi:10.12056/j.issn.1006-2785.2024.46.5.2023-2319
2. Proussaefs P, Lozada J. The "Loma Linda pouch": a technique for repairing the perforated sinus membrane. Int J Periodontics Restorative Dent. 2003;23(6):593-597.
3. Díaz-Olivares LA, Cortés-Bretón Brinkmann J, Martínez-Rodríguez N, Martínez-González JM, López-Quiles J, Leco-Berrocal I, et al. Management of Schneiderian membrane perforations during maxillary sinus floor augmentation with lateral approach in relation to subsequent implant survival rates: a systematic review and meta-analysis. Int J Implant Dent. 2021;7(1):91.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658967/case.json --strict
npm run cc -- cases verify cmcr-1658967
npm run cc -- exec --case cmcr-1658967 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/026.json`; edit the brief, not this file.
