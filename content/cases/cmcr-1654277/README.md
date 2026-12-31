# cmcr-1654277: A lump in the right lower jaw found at an orthodontic check · 17-year-old man (SOP case, dataset item 132)

正畸检查发现右下颌骨肿物

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre with an operating microscope; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | dentistry, oral-maxillofacial-surgery / zh-CN + en |
| SOP module | `dental` — Oral microsurgery and periodontal surgery (口腔显微外科与牙周手术); anaesthesia: sedation |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 132 (`dataset/132_1654277_牙骨质-骨化纤维瘤切除术同期联合异位尖牙自体牙移植1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Judge a jaw lesion as most likely benign fibro-osseous from a painless hard expansion and its CBCT (well defined, dense rim, internal calcification), and state that histology confirms it
2. Explain why a growing adolescent may have a same-stage canine autotransplant rather than a delayed implant
3. Take a sedation-and-local operation through the WHO checklist and the oral surgery SOP: teeth checked by FDI number against the CBCT, the replica and guide included in the count
4. Carry out the transplant in the order that protects the ligament: socket to the replica first, then gentle removal, immediate seating and a stability and bite check
5. State what one case followed for a year can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 17-year-old male admitted electively. A lump in his right lower jaw was found at the check before orthodontic treatment; he has no symptoms. Referred from orthodontics to oral surgery and asking for an operation. Chief complaint: Referred by the orthodontists: a lump in the right lower jaw found one week ago.

**History (as the patient gives it).**
- `hpi` — In December 2019 I went to the orthodontic clinic to get my teeth straightened, and the check before treatment found a lump in the bone of my lower jaw on the right. The orthodontist sent me to oral surgery, and I want it taken out.
- `symptoms` — No, it doesn't hurt at all and nothing feels wrong. I wouldn't have known if they hadn't checked.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `face` Check facial symmetry and mouth opening: The face is broadly symmetrical; mouth opening and its pattern are normal.
- `jaw-83` Examine the 83 region and palpate the buccal side of the right mandible: 83 is retained, with buccal expansion of the jaw over it — bony hard and not tender.
- `canine-43` Look at the position of 43: 43 sits lingually outside the arch, rotated mesiolingually, with slightly red, swollen gingiva.
- `occlusion` Assess the occlusion and oral hygiene: Maxillary protrusion, crowding of both arches, deep overbite and deep overjet, distal canine and molar relationships on both sides; simplified oral hygiene index 1.

**Records (available from the start).**
- `cbct` Cone-beam CT (CBCT) report (essential): Partial root resorption of 83; beneath it a rounded area of reduced bone density, 1.3 cm × 1.5 cm × 1.8 cm, well defined, outlined by a dense radiopaque ring and containing patchy areas of higher density; the apex of 43 is closed and lies against the lesion.

**Diagnosis.** Right mandibular lesion under investigation (on CBCT a well-defined rounded lesion with internal calcification; histology after surgery: cemento-ossifying fibroma); ectopic eruption of 43 (lingual); retained 83.

**Operation.** Excision of the right mandibular lesion with extraction of 83 and 43 and autotransplantation of 43 (nitrous oxide sedation and local anaesthesia) — the right mandible at 83 and 43, the lower right canine region.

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
| 8 | Theatre: checks and anaesthesia | Nitrous oxide (N₂O) inhalational sedation with ECG monitoring | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Supine, head steadied and slightly extended | Nitrous oxide (N₂O) inhalational sedation with ECG monitoring | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Oral and perioral antisepsis and draping | Supine, head steadied and slightly extended (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Ampicillin–sulbactam (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Nitrous oxide (N₂O) inhalational sedation with ECG monitoring and Oral and perioral antisepsis and draping (valid) and Ampicillin–sulbactam (prophylaxis) | checklist consult |
| 13 | The operation | Computer-controlled local anaesthesia: articaine with adrenaline 3.4 mL | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Extract 83 atraumatically | WHO Time Out before incision (valid) and Computer-controlled local anaesthesia: articaine with adrenaline 3.4 mL (valid) | checklist procedure |
| 15 | The operation | Labial triangular flap from 42 to 44 | WHO Time Out before incision (valid) and Extract 83 atraumatically (valid) | checklist procedure |
| 16 | The operation | Keep about 5.5 mm of labial crest and open a lateral window with the piezo | WHO Time Out before incision (valid) and Labial triangular flap from 42 to 44 (valid) | checklist procedure |
| 17 | The operation | Curette out the lesion completely and burr the cavity wall with the ball tip | WHO Time Out before incision (valid) and Keep about 5.5 mm of labial crest and open a lateral window with the piezo (valid) | checklist procedure |
| 18 | The operation | Label and send the specimen (read back aloud) | Curette out the lesion completely and burr the cavity wall with the ball tip (valid) | checklist other |
| 19 | The operation | Prepare the recipient socket with the 43 replica and the guide | WHO Time Out before incision (valid) and Curette out the lesion completely and burr the cavity wall with the ball tip (valid) and decision `donor-sequence` answered | checklist procedure |
| 20 | The operation | Remove 43 intact, sparing its periodontal ligament | WHO Time Out before incision (valid) and Prepare the recipient socket with the 43 replica and the guide (valid) | checklist procedure |
| 21 | The operation | Wrap the root in CGF and fill the cavity | WHO Time Out before incision (valid) and Remove 43 intact, sparing its periodontal ligament (valid) | checklist procedure |
| 22 | The operation | Seat 43 in the socket | WHO Time Out before incision (valid) and Wrap the root in CGF and fill the cavity (valid) | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Seat 43 in the socket (valid) | checklist other |
| 24 | The operation | Reposition the flap, close with 5-0 absorbable sutures around a tight gingival cuff, check stability and bite | WHO Time Out before incision (valid) and Seat 43 in the socket (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and decision `fixation` answered | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Reposition the flap, close with 5-0 absorbable sutures around a tight gingival cuff, check stability and bite (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `local-anaesthesia`, `extract-83`, `flap`, `window`, `enucleation`, `recipient-site`, `harvest-43`, `cgf`, `transplant`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** the tooth (FDI number) or lesion site checked against the pre-operative imaging (CBCT); local anaesthetic toxicity rescue ready when local anaesthetic is used; any planned microscope, endoscope or piezo unit checked; under general anaesthesia, a throat pack placed is recorded and announced to the team.
- **Time Out:** tooth and side against the imaging, procedure and materials (root-end filling, graft or membrane, guide), and the critical structures near this site (such as the mandibular canal, mental foramen, maxillary sinus or nasal floor) confirmed.
- **Sign Out:** treated tooth matches the record, sutures and haemostasis, small instruments and needles counted (and a throat pack, if used, removed and recorded); post-operative instructions (cold packs, oral hygiene, review).
- **Counted items:** needles, sharps, swabs, instruments, piezo tips, the 3D-printed 43 replica and the simple guide
- **Teaching point:** Oral surgery SOP: the wrong tooth is dentistry's wrong-site surgery — the tooth is checked by imaging and FDI number; local anaesthetic, when used, is kept within the weight-based limit with rescue ready; small instruments and needles are counted strictly.
- **Colleagues correct:** The tooth can be identified from memory or description, without the imaging.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `dry-root` Hold 43 by its root and leave it on the tray while the socket is prepared — [Guideline] ESE (2021): the tooth is never out of the mouth for more than 15 min and its root is kept wet. IADT (2020): after 30 minutes dry, most ligament cells no longer survive. [Interpretation] Gripping the root, letting it dry or repeated try-ins damage the ligament, and replacement resorption, ankylosis and failure may follow. Prepare the socket with the replica first, then remove the tooth gently, hold it only by the crown and seat it at once.
- `blind-curettage` Curette blindly deep into the floor of the cavity without checking the CBCT — [Report] Inferior alveolar nerve sensation was unchanged after surgery. [Interpretation] The mental nerve and the inferior alveolar canal run near the canine and premolar region, and blind deep curettage can leave the lower lip and chin numb. Locate the nerve against the lesion on the CBCT first, then curette along the lesion's edge under vision and burr with the ball tip.

## Decisions and their keys

- **`diagnosis`** — What is the right mandibular lesion most likely to be? **Key:** Benign fibro-osseous lesion (e.g. cemento-ossifying fibroma), histology to confirm
- **`plan`** — Which operation do you plan for this 17-year-old? **Key:** Excise the lesion, remove 83, transplant 43 into the arch
- **`risk`** — Beyond the routine, what preparation matters most before this operation? **Key:** 3D simulation from the CBCT, a printed 43 replica and a guide
- **`donor-sequence`** — The lesion is out. Before 43 comes out, what comes first? **Key:** Shape the socket first, using the replica and the guide
- **`fixation`** — 43 is seated. Before closing, how do you deal with fixing it? **Key:** Check stability and bite, then decide on a short flexible splint
- **`postop`** — In the first weeks after the operation, what matters? (Select all that apply) **Key:** Root-fill 43 soon, around suture removal at 10 days / Check lower lip and chin sensation / Swelling care, analgesia, soft food, no load on 43
- **`evidence`** — What does this one case show? **Key:** One-stage excision and transplant worked at a year

## The reported course (opened in the review phase)

- **Operation record (as reported).** Before surgery the CBCT was used for a computer-aided simulation that confirmed the transplant was feasible; 43 and its neighbours were 3D-printed and a simple guide pressed on a plaster model to record the planned position. Supine, under nitrous oxide sedation with ECG monitoring, routinely prepped and draped, he had 3.4 mL of articaine with adrenaline delivered to the field by a computer-controlled system (STA-5220). To keep as much labial and lingual bone as possible, 83 was extracted atraumatically first; a labial triangular flap was raised from 42 to 44. Keeping about 5.5 mm of labial crest, a lateral window was cut with the piezo's fine tip. The lesion was exposed and completely curetted, and the cavity wall burred with the ball tip. The socket was shaped to the 43 replica and guide; 43 was removed intact, sparing its ligament, and the guide confirmed the bed. CGF was wrapped round the root and packed into the cavity, the tooth seated and checked, the flap repositioned and closed with 5-0 absorbable sutures, sealing the gingival cuff. Primary stability was good with no occlusal interference, so no splint was placed. He was given medicines and advice for inflammation and swelling.
- **Pathology report (as reported).** Fibrous connective tissue of varying density in bundles and whorls, containing irregular round and oval acellular basophilic cementum-like deposits of varying size, with rows of osteoblasts rimming the bone trabeculae. Diagnosis: cemento-ossifying fibroma (COF) of the right mandible.
- **Post-operative course and follow-up (as reported).** At 10 days the sutures came out: no complications, no change in inferior alveolar nerve sensation, the wound healing well without redness or swelling; he was referred to endodontics and 43 was root-filled in one visit. At 4 months: no symptoms, gingiva not inflamed, 43 not tender to percussion and not mobile; CBCT showed some new bone in the operated area. At 1 year: no symptoms, periodontal tissues healed, the buccal contour not collapsed, no sinus tract or inflammation; CBCT showed bone remodelling around the transplant complete with a visible ligament space, the crest not obviously lowered, labial cortical bone over the root, and no recurrence.

## What the report does not say

- Past medical and surgical history, medicines, allergies, fasting time, family history, smoking and alcohol and weight are not recorded in the report.
- Pre-operative tests, the nitrous oxide concentration, antibiotic prophylaxis, the post-operative medicines, operating time and blood loss are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 132 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the oral microsurgery and periodontal surgery module). In this game dental procedures run in the operating theatre (OR 7); the report operated under nitrous oxide sedation with ECG monitoring, so the simulation runs the WHO checklist and standard monitoring in the 'sedation' mode, with the local anaesthetic as the first operative step. Antibiotic prophylaxis (ampicillin–sulbactam) is not recorded in the report and follows the ASHP/IDSA/SIS/SHEA 2013 recommendation for clean-contaminated head and neck surgery as teaching design; head placement, oral antisepsis and post-operative instructions are teaching design too. He is 17: the report records that he consented and signed; a guardian's part in consent for a minor follows local law and is not recorded. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The post-operative 'anti-inflammatory and anti-swelling medicines' are not named; the simulation does not treat them as antibiotics.
- Source inconsistency: The text keeps 'about 5.5 mm' of labial crest height while the Figure 4 legend says 'about 5.5 cm'; 5.5 cm is impossible in the lower anterior jaw, so the simulation uses 5.5 mm.
- Source inconsistency: The chief complaint says the lump was 'found one week ago', while the history dates its discovery to the orthodontic check in December 2019; the source does not reconcile the two.
- DOI: `10.7518/hxkq.2023.2023103` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 韩岳, 刘逸轩, 赵吉宏, 钟皓研. 牙骨质-骨化纤维瘤切除术同期联合异位尖牙自体牙移植1例. 华西口腔医学杂志. 2023;41(6):731-736. doi:10.7518/hxkq.2023.2023103
2. Plotino G, Abella Sans F, Duggal MS, Grande NM, Krastl G, Nagendrababu V, et al. European Society of Endodontology position statement: Surgical extrusion, intentional replantation and tooth autotransplantation. Int Endod J. 2021;54(5):655-659.
3. Chung WC, Tu YK, Lin YH, Lu HK. Outcomes of autotransplanted teeth with complete root formation: a systematic review and meta-analysis. J Clin Periodontol. 2014;41(4):412-423.
4. Gautier B, Dugast S, Guyonvarc'h P, Longis J, Corre P, Bertin H. Ossifying fibroma and juvenile ossifying fibroma: A systematic review on clinical and radiological parameters, treatment modalities and recurrence. J Stomatol Oral Maxillofac Surg. 2025;126(4):102185.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ESE position statement: surgical extrusion, intentional replantation and tooth autotransplantation (2021); IADT guidelines for the management of traumatic dental injuries: avulsion of permanent teeth (2020).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654277/case.json --strict
npm run cc -- cases verify cmcr-1654277
npm run cc -- exec --case cmcr-1654277 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/132.json`; edit the brief, not this file.
