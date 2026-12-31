# cmcr-1663994: Pain and swelling around the lower left back teeth for two weeks · 48-year-old woman (SOP case, dataset item 012)

左下后牙区肿痛不适2周

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre with an operating microscope; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | dentistry, oral-maxillofacial-surgery / zh-CN + en |
| SOP module | `dental` — Oral microsurgery and periodontal surgery (口腔显微外科与牙周手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 012 (`dataset/012_1663994_内镜辅助下同期手术切除含牙囊肿及异位牙1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Judge a dentigerous cyst most likely from a missing 35 and a well-defined lucency containing a tooth on CBCT, and state that histology confirms it
2. Explain why the cyst and the ectopic tooth come out together and what the endoscope adds
3. Recognise and consent for the nerve and fracture risks of a lesion involving the inferior alveolar canal with a resorbed lingual plate
4. Take a multi-tooth operation through the WHO checklist and the oral surgery SOP: every tooth checked by FDI number against the CBCT and every extracted tooth counted
5. State what one case followed for 8 months can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 48-year-old woman admitted electively. Two weeks of pain and swelling around the lower left back teeth; films elsewhere showed a low-density area in the left mandible and she was advised to come here for treatment. Chief complaint: Pain and swelling around the lower left back teeth for two weeks.

**History (as the patient gives it).**
- `hpi` — Two weeks ago the gum at the back on my lower left started to swell and hurt — quite uncomfortable. I had a CBCT at another hospital and they said there's a shadow in the left side of my jawbone and told me to come here for treatment; the clinic admitted me.
- `dental-history` — I had a bridge put in at the back on the lower left, all joined together. When and why exactly, I can't really say now.
- `pmh` — I've always been healthy — no high blood pressure and no diabetes.
- `psh` — I've never had an operation or any injury.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nobody in my family has had anything like this.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `face` Check facial symmetry and mouth opening: The face is broadly symmetrical; mouth opening and its pattern are normal.
- `intraoral` Examine the lower left back teeth in the mouth (teeth, restorations and gingiva): 35 and 36 are missing, with a crown-and-bridge from 34 to 37 whose margins fit only fairly; a gingival sinus opening on the buccal side of 34 without pus, not tender to percussion; marked resorption of the edentulous ridge.
- `jaw-palpation` Palpate the buccal and lingual jaw at 37 and 38: Buccal bony expansion at 37 and 38, fairly hard and uncomfortable to touch; nothing obviously abnormal on the lingual side.

**Records (available from the start).**
- `cbct` Outside CBCT report (left mandible) (essential): A large, well-defined low-density area at the apices of 37 and 38 containing a tooth-shaped high-density object (a tooth); the lingual cortical plate is resorbed, and the lesion involves the inferior alveolar (mandibular) canal.

**Diagnosis.** A cystic lesion of the left mandible, considered a dentigerous cyst around an ectopic 35 (involving the inferior alveolar canal, with lingual plate resorption; histology after the operation confirmed a dentigerous cyst).

**Operation.** Endoscope-assisted curettage of the left mandibular lesion (cyst) with removal of the ectopic 35 and extraction of 34, 37 and 38 under general anaesthesia — the left mandible (distal to 37 into the ramus) with 34, 35, 37 and 38.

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
| 9 | Theatre: checks and anaesthesia | Supine, shoulder roll, head slightly extended and turned to the right | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Oral and perioral antisepsis and draping | Supine, shoulder roll, head slightly extended and turned to the right (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin plus metronidazole (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Oral and perioral antisepsis and draping (valid) and Cefazolin plus metronidazole (prophylaxis) | checklist consult |
| 13 | The operation | Small intraoral incision in the lower left molar region; raise a mucoperiosteal flap | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Extract 34, 37 and 38 | WHO Time Out before incision (valid) and Small intraoral incision in the lower left molar region; raise a mucoperiosteal flap (valid) | checklist procedure |
| 15 | The operation | Introduce the oral endoscope and expose the lesion | WHO Time Out before incision (valid) and Extract 34, 37 and 38 (valid) | checklist procedure |
| 16 | The operation | Under the endoscope, separate the lining with a periosteal elevator and curette out the cyst; send it for histology | WHO Time Out before incision (valid) and Introduce the oral endoscope and expose the lesion (valid) | checklist procedure |
| 17 | The operation | Label and send the specimen (read back aloud) | Under the endoscope, separate the lining with a periosteal elevator and curette out the cyst; send it for histology (valid) | checklist other |
| 18 | The operation | Expose and remove the ectopic 35 under endoscopic guidance | WHO Time Out before incision (valid) and Under the endoscope, separate the lining with a periosteal elevator and curette out the cyst; send it for histology (valid) and decision `tooth-35` answered | checklist procedure |
| 19 | The operation | Trim the sharp, thin edges of the bony wall with the powered handpiece | WHO Time Out before incision (valid) and Expose and remove the ectopic 35 under endoscopic guidance (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Trim the sharp, thin edges of the bony wall with the powered handpiece (valid) | checklist other |
| 21 | The operation | Check the cavity with the endoscope, irrigate, secure haemostasis, reposition and suture the flap | WHO Time Out before incision (valid) and Trim the sharp, thin edges of the bony wall with the powered handpiece (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and decision `cavity-check` answered | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Check the cavity with the endoscope, irrigate, secure haemostasis, reposition and suture the flap (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `extractions`, `endoscope-exposure`, `enucleation`, `remove-35`, `trim-bone`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** the tooth (FDI number) or lesion site checked against the pre-operative imaging (CBCT); local anaesthetic toxicity rescue ready when local anaesthetic is used; any planned microscope, endoscope or piezo unit checked; under general anaesthesia, a throat pack placed is recorded and announced to the team.
- **Time Out:** tooth and side against the imaging, procedure and materials (root-end filling, graft or membrane, guide), and the critical structures near this site (such as the mandibular canal, mental foramen, maxillary sinus or nasal floor) confirmed.
- **Sign Out:** treated tooth matches the record, sutures and haemostasis, small instruments and needles counted (and a throat pack, if used, removed and recorded); post-operative instructions (cold packs, oral hygiene, review).
- **Counted items:** needles, sharps, swabs, instruments, the endoscope sheath and suction tips, the burs of the powered handpiece, the throat pack, and the four teeth removed (34, 35, 37 and 38)
- **Teaching point:** Oral surgery SOP: the wrong tooth is dentistry's wrong-site surgery — the tooth is checked by imaging and FDI number; local anaesthetic, when used, is kept within the weight-based limit with rescue ready; small instruments and needles are counted strictly.
- **Colleagues correct:** The tooth can be identified from memory or description, without the imaging.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `lever-35` Lever 35 out with an elevator braced on the thinned jaw — [Report] The cyst runs from distal to 37 into the ramus, and the CBCT shows the lingual plate resorbed and the inferior alveolar canal involved. [Interpretation] The walls are thin and the ectopic 35 lies near the canal: prying it out with the elevator braced on thin bone can fracture the mandible or crush the nerve. Expose the crown fully under the endoscope, remove bone or section the tooth if needed, and deliver it in a controlled direction.
- `blind-scrape` Scrape the cavity floor hard over the nerve canal without looking at the endoscope — [Report] The CBCT shows the lesion involving the inferior alveolar canal. [Interpretation] Hard blind scraping can injure the inferior alveolar nerve and leave the lower lip and chin numb. Lift the lining off the bone with a periosteal elevator under direct endoscopic vision, and go gently over the canal.

## Decisions and their keys

- **`diagnosis`** — What is the left mandibular lesion most likely to be? **Key:** A dentigerous cyst around the crown of an unerupted 35
- **`plan`** — Which operation do you plan for this 48-year-old? **Key:** Endoscope-assisted curettage, removing 35 and the involved teeth with it
- **`risk`** — Beyond the routine, what most needs its own explanation and plan before this operation? **Key:** Consent and plan for lower-lip numbness and fracture of the jaw
- **`tooth-35`** — The lining is out, and the crown of 35 sits deep in the cavity against the canal. How do you remove 35? **Key:** Expose it under the endoscope; remove bone or section it, then deliver
- **`cavity-check`** — Before closing, how do you deal with the cavity? **Key:** Look round every wall with the endoscope for any lining left
- **`postop`** — Early after the operation and at follow-up, what matters? (Select all that apply) **Key:** Test left lower-lip and chin sensation and record the nerve's function / Swelling care, fluids and analgesia; soft food, no hard chewing on that side / Sutures out at a week; panoramic films from 3 months for healing and recurrence / Watch for bleeding, a swelling floor of mouth and hard breathing; call at once
- **`evidence`** — What does this one case show? **Key:** One case at 8 months shows the method can work, no more

## The reported course (opened in the review phase)

- **Operation record (as reported).** Once contraindications were excluded, the left mandibular lesion was removed under general anaesthesia. It lay from distal to 37 into the ramus, enveloping the crown of 35; it was cystic, clearly separate from the bone and not adherent; the lesion was curetted and sent for histology. The ectopic 35 was removed under endoscopic guidance and the sharp, thin edges of the bony wall trimmed with a powered handpiece (Fig 2: A the lesion exposed with the endoscope; B curettage; C the ectopic tooth exposed; D its removal). The abstract records the treatment as excision of the left mandibular lesion with extraction of 34, 37 and 38 and of the lower left impacted tooth under general anaesthesia. The discussion adds that the oral endoscope entered the lesion through the incision, the lining was lifted with a periosteal elevator, and the operation was done through a small incision.
- **Pathology report (as reported).** (Left mandible) dentigerous cyst (HE ×100).
- **Post-operative course and follow-up (as reported).** After the operation she had treatment for swelling and IV fluids; the discussion records mecobalamin for the nerve. She went home on day 2. At one week the sutures came out and the wound had healed well. At 3 months a panoramic film showed the cystic lesion gone from the left molar and anterior ramus region, its margins fairly clear and cloud-like bone growing in centripetally. At 8 months the low-density area in the lower left molar region was much smaller.

## What the report does not say

- Allergies, medicines, fasting time, smoking and alcohol, weight and vital signs are not recorded in the report.
- Laboratory tests, the intubation route, the incision, how the teeth were extracted, antibiotics, operating time and blood loss are not recorded.
- Whether the lesion was aspirated or biopsied before the operation is not recorded in the report.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 012 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the oral microsurgery and periodontal surgery module). The report records surgery under general anaesthesia; the nasal intubation, throat pack, position, oral antisepsis, prophylaxis (cefazolin with metronidazole, per ASHP/IDSA/SIS/SHEA 2013 for clean-contaminated head and neck surgery), incision, order of extractions, the endoscopic check before closure and the diet advice are teaching design. The text describes only the cyst curettage and removal of 35; extraction of 34, 37 and 38 comes from the abstract's treatment. The dental module is used: the safety issues at the centre of this case are checking several teeth by FDI number against the CBCT and the inferior alveolar canal, not flap reconstruction. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Text-layer PDF; the numbers were checked against the page images (48 years, 2 weeks, 35 and 36 missing, the 34–37 bridge, 37 and 38, day 2, one week, 3 and 8 months).
- To verify: The text's '刮除部分肿物，标本送病理检查' can be read as curetting the lesion and sending part of it, or curetting only part of it; with the discussion (the cyst lifted out completely under the endoscope), the simulation treats it as complete removal.
- To verify: 34 and 37 are abutments of the 34–37 bridge, and how the bridge was removed is not described; 38 appears in the abstract (buccal expansion at 37 and 38) but not in the text.
- Source inconsistency: The abstract says two weeks of pain and swelling in the lower left molar region, while the case section says she had the outside CBCT for pain and swelling of the right lower jaw and was found to have a left mandibular mass; the simulation uses the left side, which matches the examination, imaging and operation.
- Source inconsistency: The abstract's treatment lists extraction of 34, 37 and 38, while the treatment section of the text mentions only curettage of the cyst and removal of 35.
- Source inconsistency: The diagnosis section says 'considered a dentigerous cyst of 35', while the examination records 35 and 36 as missing and replaced by the 34–37 bridge — that is, 35 never erupted and lies in the cyst.
- DOI: the source prints `10.3760/cma.cmcr20251218-05798`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 刘青沂, 孙超, 徐大朋, 王婵媛, 张庆泉. 内镜辅助下同期手术切除含牙囊肿及异位牙1例. 中国临床案例成果数据库. 2026;08.
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); SHEA/IDSA/APIC Strategies to prevent surgical site infections in acute-care hospitals: 2022 Update.

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1663994/case.json --strict
npm run cc -- cases verify cmcr-1663994
npm run cc -- exec --case cmcr-1663994 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/012.json`; edit the brief, not this file.
