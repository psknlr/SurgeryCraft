# cmcr-1655335: A pimple on the gum by a lower left back tooth for three months · 28-year-old man (SOP case, dataset item 095)

左下后牙牙龈脓疱3个月

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre with an operating microscope; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | dentistry / zh-CN + en |
| SOP module | `dental` — Oral microsurgery and periodontal surgery (口腔显微外科与牙周手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 095 (`dataset/095_1655335_数字化导板靶向显微根尖手术治疗左下第一磨牙慢性根尖周炎1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose post-treatment chronic apical periodontitis of 36 and locate the culprit root from the gutta-percha tracing, the underfilled ML canal and the mesial radiolucency
2. Explain why apical microsurgery rather than retreatment through a well-fitting post crown is chosen, and plan on the patient's informed choice
3. Take a guided operation through the WHO checklist and the dental SOP: the left side rechecked before the block, the guide seated, a depth-limited window clear of the mandibular canal, the disc saved and replaced, the crypt checked and counted before grafting
4. Plan the follow-up: an immediate film, reviews at 1 and 3 months, follow-up beyond 2 years, and recognise signs of inferior alveolar nerve injury

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 28-year-old man for elective surgery. 36 had root canal treatment and a post crown elsewhere seven years ago; a pimple appeared on the buccal gum three months ago. He is here for his planned operation today. Chief complaint: A pimple on the cheek-side gum of a lower left back tooth for three months.

**History (as the patient gives it).**
- `hpi` — Three months ago a little pimple came up on the outer gum by my lower left back tooth.
- `past-rct` — Seven years ago at another hospital I had a root canal on it, then a post and a crown.
- `choice` — The dentist explained it in detail: microscope surgery on the root tip, or taking the tooth out and replacing it later. I understood, and I agreed to the root-tip surgery to keep the tooth.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `inspect-36` Look at 36 and its buccal gum: 36 carries an all-ceramic crown with well-fitting margins; a sinus tract opens on the buccal gum (Fig 1a–1c).
- `percussion-36` Percuss 36 and test its mobility: 36 is not tender to percussion (−) and not mobile.

**Records (available from the start).**
- `pa-film` Periapical film of 36 with gutta-percha tracing (essential): 36 is root-treated: the mesiobuccal (MB) and distal (D) canals adequately filled, the mesiolingual (ML) canal underfilled; a periapical radiolucency at the mesial root; a gutta-percha point traced through the sinus leads to the mesial root of 36 (Fig 1d).
- `cbct` Pre-operative CBCT of 36 (essential): Parts of the root filling of 36 are inadequate, with root resorption; a patchy periapical radiolucency at the mesial root extends up into the furcation and the buccal alveolar crest but spares the distal root (Fig 1e–1j); the lesion measures about 8.9 × 6.8 × 5.8 mm and lies next to the mandibular canal (the last two from the authors' discussion).
- `guide-plan` Digital surgical guide design record (essential): The pre-operative CBCT and an intraoral scan of the teeth and soft tissue were reconstructed into a 3D virtual model and the trephine path through the guide — entry, diameter, depth and angle — designed to avoid the neighbouring teeth and the mandibular canal (Fig 2a–2c); the guide was printed on a NextDent 5100 3D printer and seated well when tried in the mouth.

**Diagnosis.** Chronic apical periodontitis of 36 (post-treatment disease): an underfilled mesiolingual canal and a mesial periapical radiolucency of about 8.9 × 6.8 × 5.8 mm reaching the furcation and the buccal crest, next to the mandibular canal; an all-ceramic post crown with well-fitting margins.

**Operation.** Guided (targeted) apical microsurgery on 36: sulcular and vertical incisions at 34–36 with a rectangular flap, a guide-directed trephine window (5 mm, the buccal cortical disc lifted intact and kept in saline), curettage, 3 mm resection of the MB and ML root ends, methylene blue inspection, 3 mm ultrasonic root-end preparation and iRoot BP Plus root-end fillings, Bio-Oss with the cortical disc replaced, suturing (inferior alveolar nerve block with 4% articaine and adrenaline) — the lower left first molar, FDI 36 (mesial root).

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
| 9 | Theatre: checks and anaesthesia | Supine, head turned slightly to the right | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Routine antisepsis and draping (mouth and around it) | Supine, head turned slightly to the right (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Routine antisepsis and draping (mouth and around it) (valid) | checklist consult |
| 12 | The operation | Left inferior alveolar nerve block with 4% articaine and adrenaline | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Sulcular incision at 34–36 with a vertical release; raise a rectangular mucoperiosteal flap | WHO Time Out before incision (valid) and Left inferior alveolar nerve block with 4% articaine and adrenaline (valid) | checklist procedure |
| 14 | The operation | Seat the surgical guide | WHO Time Out before incision (valid) and Sulcular incision at 34–36 with a vertical release; raise a rectangular mucoperiosteal flap (valid) | checklist procedure |
| 15 | The operation | Trephine a 5 mm window through the guide and lift the buccal cortical disc intact into saline | WHO Time Out before incision (valid) and Seat the surgical guide (valid) and decision `bone-window` answered | checklist procedure |
| 16 | The operation | Trim the bone, curette the apical granulation tissue and expose MB and ML | WHO Time Out before incision (valid) and Trephine a 5 mm window through the guide and lift the buccal cortical disc intact into saline (valid) | checklist procedure |
| 17 | The operation | Resect 3 mm of the MB and ML root ends with a contra-angle high-speed handpiece | WHO Time Out before incision (valid) and Trim the bone, curette the apical granulation tissue and expose MB and ML (valid) | checklist procedure |
| 18 | The operation | Stain the resected surfaces with methylene blue and inspect them | WHO Time Out before incision (valid) and Resect 3 mm of the MB and ML root ends with a contra-angle high-speed handpiece (valid) | checklist procedure |
| 19 | The operation | Ultrasonic root-end preparation of MB and ML to 3 mm | WHO Time Out before incision (valid) and Stain the resected surfaces with methylene blue and inspect them (valid) | checklist procedure |
| 20 | The operation | Fill the root ends with iRoot BP Plus to 3 mm | WHO Time Out before incision (valid) and Ultrasonic root-end preparation of MB and ML to 3 mm (valid) | checklist procedure |
| 21 | The operation | Check the crypt for foreign bodies, make it bleed, place Bio-Oss and replace the cortical disc | WHO Time Out before incision (valid) and Fill the root ends with iRoot BP Plus to 3 mm (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Check the crypt for foreign bodies, make it bleed, place Bio-Oss and replace the cortical disc (valid) | checklist other |
| 23 | The operation | Clean the field, trim the flap, reposition and suture it | WHO Time Out before incision (valid) and Check the crypt for foreign bodies, make it bleed, place Bio-Oss and replace the cortical disc (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Clean the field, trim the flap, reposition and suture it (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `nerve-block`, `flap`, `guide`, `trephine`, `curettage`, `resection`, `staining`, `retroprep`, `retrofill`, `graft`, `closure`; the closing count comes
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

- `off-guide` Drill without the guide or past the planned depth towards the mandibular canal — [Report] The 8.9 × 6.8 × 5.8 mm lesion lies next to the mandibular canal; the guide's entry, diameter, depth and angle were designed to avoid the neighbouring teeth and the canal. [Interpretation] Leaving the guide or drilling past the planned depth risks the inferior alveolar nerve and a lasting numb lip and chin.
- `retained-item` Graft and close without checking the crypt for cotton pellets or debris — [Report] The crypt was checked for foreign bodies before the graft went in. [Interpretation] Small cotton pellets used for haemostasis and isolation, and filling debris, are easily left in the crypt; sealed in under the graft and the disc they become foreign bodies that can stop healing and force another operation. Reconcile the count before closing (the pellets and the count are teaching design).

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Post-treatment chronic apical periodontitis, 36 mesial root
- **`plan`** — Which treatment do you plan? **Key:** Guided apical microsurgery on the mesial root of 36
- **`risk`** — The lesion is large and lies next to the mandibular canal. What preparation matters most beforehand? **Key:** A CBCT-planned trephine guide, printed and seated on try-in
- **`bone-window`** — The guide is seated and the buccal bone is intact. How do you open it? **Key:** Trephine through the guide, keep the disc in saline to replace
- **`postop`** — Which belong in his aftercare and follow-up? (Select all that apply) **Key:** An immediate periapical film to check the root-end fillings / Films at 1 and 3 months, and follow-up for over 2 years
- **`evidence`** — What does this one case show? **Key:** A guided window works; shadow gone at 3 months; one case, long follow-up

## The reported course (opened in the review phase)

- **Operation record (as reported).** The guide was printed on a NextDent 5100 3D printer (Fig 2d) and seated well in the mouth. Routine antisepsis and draping; an inferior alveolar nerve block with 4% articaine and adrenaline; sulcular and vertical incisions on the buccal gum of 34, 35 and 36 for a rectangular flap. With the mucoperiosteal flap raised, the microscope showed the buccal bone over the apex of 36 intact; the guide was placed (Fig 2e) and the trephine cut a 5 mm window (Fig 2f), the buccal disc (5 mm) lifted intact and stored in saline; granulation tissue inside; the bone trimmed and the apical granulation tissue curetted, exposing MB (Fig 2g) and ML (Fig 2h); 3 mm of root end removed with a contra-angle high-speed handpiece — gutta-percha at the MB apex, none at the ML apex (Fig 2l); methylene blue showed no crack on the resected surfaces (Fig 2i). The MB and ML root ends were prepared ultrasonically to 3 mm (Fig 2j) and filled with iRoot BP Plus to 3 mm (Fig 2k). With the crypt checked free of foreign bodies, its walls were gently curetted to fill it with blood, and Bio-Oss and the buccal disc placed; the field was cleaned, the flap trimmed, repositioned and sutured. The immediate periapical film showed good root-end fillings (Fig 3b).
- **Post-operative course and follow-up (as reported).** At 1 month the periapical shadow of 36 was smaller (Fig 3c); at 3 months it had gone (Fig 3d). The authors note that apical microsurgery is judged in the short term (1–2 years) and the long term (over 2 years), that early successes can still fail later, and that this patient needs further review — follow-up beyond 2 years is advised; no collagen membrane was used because the intact disc from the site was replaced over the graft.

## What the report does not say

- General medical history, medications, allergies, weight and vital signs are not recorded.
- Symptoms such as pain since the sinus appeared, the articaine dose, the suture and the post-operative instructions are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 095 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the oral microsurgery and periodontal surgery module). The report treats him at a stomatological hospital; in this game dental procedures run in the operating theatre (OR 7), so a local-anaesthetic dental operation gets the full WHO checklist, standard monitoring and counts (teaching design). The report records an inferior alveolar nerve block with 4% articaine and adrenaline: a dental block given by the surgeon, modelled in the local-anaesthesia mode as the first operative step (not an anaesthetist's ultrasound-guided regional block), with the side rechecked before the needle. Printing and trying in the guide appear as a pre-operative record and in the Sign In. Site marking follows the Universal Protocol's practice for teeth: marked on the dental chart and the films and checked by FDI number. Position, VTE assessment and post-operative instructions are teaching design; no antibiotic is recorded and none is given as routine. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Scanned PDF: the OCR-read numbers (age 28, 7 years ago, 3 months, lesion about 8.9 × 6.8 × 5.8 mm, 4% articaine, incisions at 34–36, a 5 mm window and disc, 3 mm resection, 3 mm root-end preparation and filling, reviews at 1 and 3 months) were checked against the page images.
- To verify: The lesion size and its closeness to the mandibular canal appear only in the discussion, not in the CBCT description.
- Source inconsistency: The text cites Fig 2d for printing the guide, while the Fig 2d legend reads 'the trephine placed in the guide'.
- Source inconsistency: The examination and film record only the ML underfill, while the CBCT says 'parts of the root filling inadequate, root resorption' without naming the resorbed root.
- DOI: `10.13701/j.cnki.kqyxyj.2024.04.015` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 何欣霖, 闫欣, 麦穗. 数字化导板靶向显微根尖手术治疗左下第一磨牙慢性根尖周炎1例. 口腔医学研究. 2024;40(4):360-363. doi:10.13701/j.cnki.kqyxyj.2024.04.015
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
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655335/case.json --strict
npm run cc -- cases verify cmcr-1655335
npm run cc -- exec --case cmcr-1655335 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/095.json`; edit the brief, not this file.
