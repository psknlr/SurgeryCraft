# cmcr-1659781: Something in the upper jaw found by chance on a scan a month ago · 31-year-old man (SOP case, dataset item 018)

外院拍片偶然发现上颌异常1个月

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre with an operating microscope; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | dentistry, oral-maxillofacial-surgery, otolaryngology / zh-CN + en |
| SOP module | `dental` — Oral microsurgery and periodontal surgery (口腔显微外科与牙周手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 018 (`dataset/018_1659781_内镜下经拔牙创入路上颌窦囊肿切除术1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Use the missing tooth, nasal endoscopy and CBCT to judge an impacted tooth and a sinus cyst to be two touching but separate lesions rather than a dentigerous cyst
2. State when the route through the extraction socket fits: the tooth needs removing anyway and reaches the sinus floor
3. Recognise and consent for an oroantral opening and injury to neighbouring roots, and section the tooth rather than push it into the sinus
4. Take a joint oral surgery and ENT operation through the WHO checklist and the oral surgery SOP, checking the tooth by FDI number against the CBCT

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 31-year-old man seen electively. A month ago a scan at another hospital found something in the left upper jaw by chance; he has no symptoms. Chief complaint: Something in the upper jaw found by chance on a scan a month ago.

**History (as the patient gives it).**
- `hpi` — A month ago I had a check-up at another hospital, and on the film the doctor said there's a tooth buried in the bone up there that never came through, and something like a cyst in my left sinus. I don't feel anything at all.
- `symptoms` — No, nothing bothers me at all — it only showed up on the film.
- `pmh` — I've always been healthy — nothing wrong.
- `psh` — I've never had an operation.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — I'm not allergic to anything.
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nobody in my family has had anything like this.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General condition and heart, lungs and abdomen: Well; the face is symmetrical; heart, lungs and abdomen show nothing obviously abnormal.
- `intraoral` Examine the upper left premolar region in the mouth (teeth, percussion, mobility and alveolar bone): 25 is not present in the mouth; 22–24 are intact, not tender to percussion and not noticeably mobile; no bony expansion is felt labially or palatally at 22–24.
- `nasal-endoscopy` Nasal endoscopy: The nasal mucosa on both sides is (slightly) congested, with no discharge; the septum is straight, both middle meatuses and the natural maxillary ostia are open, and there is no new growth.

**Records (available from the start).**
- `cbct` CBCT (maxilla and left maxillary sinus) (essential): A palatally impacted premolar lies palatal to the roots of 22–24; a homogeneous, dome-shaped soft-tissue density sits on the floor of the left maxillary sinus; the root of the impacted tooth is closely related to the base of the cyst, the bone there is missing and the tooth projects partly into the sinus; the other sinus walls are intact. Panoramic view: a cyst-like dome on the left sinus floor.
- `radiology-mdt` Radiology consultation (useful): Although the ectopic tooth projects into the sinus, it only touches the cyst; they are not one lesion but two independent conditions.

**Diagnosis.** An ectopic, palatally impacted 25 whose root projects into the left maxillary sinus, and a left maxillary sinus cyst — touching but independent lesions (histology after the operation consistent with a maxillary sinus cyst).

**Operation.** Removal of the impacted 25 and endoscopic removal of the left maxillary sinus cyst through the extraction socket under general anaesthesia — the left maxilla at 25 (palatal side) and the left maxillary sinus.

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
| 8 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 9 | Theatre: checks and anaesthesia | Supine, head slightly extended | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Oral and perioral antisepsis and draping | Supine, head slightly extended (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin plus metronidazole (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Oral and perioral antisepsis and draping (valid) and Cefazolin plus metronidazole (prophylaxis) | checklist consult |
| 13 | The operation | Infiltrate the palate with articaine and adrenaline | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Intrasulcular incision along the palatal gingival margin of 21–24; raise a mucoperiosteal flap | WHO Time Out before incision (valid) and Infiltrate the palate with articaine and adrenaline (valid) | checklist procedure |
| 15 | The operation | Remove a little thin bone palatal and apical to 22 and 23 with the powered handpiece to expose 25 | WHO Time Out before incision (valid) and Intrasulcular incision along the palatal gingival margin of 21–24; raise a mucoperiosteal flap (valid) | checklist procedure |
| 16 | The operation | Section 25 and remove it | WHO Time Out before incision (valid) and Remove a little thin bone palatal and apical to 22 and 23 with the powered handpiece to expose 25 (valid) | checklist procedure |
| 17 | The operation | Enlarge the bony defect in the socket slightly and pass the nasal endoscope through it | WHO Time Out before incision (valid) and Section 25 and remove it (valid) and decision `route` answered | checklist procedure |
| 18 | The operation | Under the endoscope, widen the window, grasp and remove the cyst, and check for remaining wall | WHO Time Out before incision (valid) and Enlarge the bony defect in the socket slightly and pass the nasal endoscope through it (valid) | checklist procedure |
| 19 | The operation | Label and send the specimen (read back aloud) | Under the endoscope, widen the window, grasp and remove the cyst, and check for remaining wall (valid) | checklist other |
| 20 | The operation | Irrigate the sinus with saline and check for bleeding | WHO Time Out before incision (valid) and Under the endoscope, widen the window, grasp and remove the cyst, and check for remaining wall (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Irrigate the sinus with saline and check for bleeding (valid) | checklist other |
| 22 | The operation | Place a collagen sponge in the socket, leave the sinus and nose unpacked, and suture the palatal incision | WHO Time Out before incision (valid) and Irrigate the sinus with saline and check for bleeding (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Place a collagen sponge in the socket, leave the sinus and nose unpacked, and suture the palatal incision (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `local-infiltration`, `palatal-flap`, `bone-removal`, `extract-25`, `endoscope-entry`, `cyst-removal`, `irrigate`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** the tooth (FDI number) or lesion site checked against the pre-operative imaging (CBCT); local anaesthetic toxicity rescue ready when local anaesthetic is used; any planned microscope, endoscope or piezo unit checked; under general anaesthesia, a throat pack placed is recorded and announced to the team.
- **Time Out:** tooth and side against the imaging, procedure and materials (root-end filling, graft or membrane, guide), and the critical structures near this site (such as the mandibular canal, mental foramen, maxillary sinus or nasal floor) confirmed.
- **Sign Out:** treated tooth matches the record, sutures and haemostasis, small instruments and needles counted (and a throat pack, if used, removed and recorded); post-operative instructions (cold packs, oral hygiene, review).
- **Counted items:** needles, sharps, swabs, instruments, the endoscope sheath and suction tips, the burs, the collagen sponge, the throat pack, and the extracted 25 with its sectioned roots
- **Teaching point:** Oral surgery SOP: the wrong tooth is dentistry's wrong-site surgery — the tooth is checked by imaging and FDI number; local anaesthetic, when used, is kept within the weight-based limit with rescue ready; small instruments and needles are counted strictly.
- **Colleagues correct:** The tooth can be identified from memory or description, without the imaging.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `push-25` Elevate 25 whole with apical pressure instead of sectioning it — [Report] The root of 25 already projects into the sinus through missing bone, and the tooth was sectioned before removal. [Interpretation] Pushing on it to lever it out whole can drive the tooth or a broken root into the sinus as a foreign body needing a bigger operation. Section it and take it out piece by piece, with no apical force.
- `drill-blind` Drill widely palatal to 22 and 23 without locating their roots on the CBCT — [Report] 25 lies palatal to the roots of 22–24, and only a little thin bone palatal and apical to 22 and 23 was removed. [Interpretation] Drilling widely without locating those roots can cut into them, killing the pulp or loosening the teeth. Locate the roots on the CBCT and remove only the little thin bone over 25.

## Decisions and their keys

- **`diagnosis`** — What do the imaging and findings in the left maxilla most likely show? **Key:** Impacted 25 touching a separate cyst on the sinus floor
- **`plan`** — After joint review by oral and maxillofacial surgery and ENT, and discussion with him, the decision is to treat both lesions in one operation. Which approach? **Key:** Palatal removal of 25, then the cyst through its socket
- **`risk`** — Beyond the routine, what most needs its own explanation and plan before this operation? **Key:** An oroantral opening and damage to the roots of 22–24
- **`route`** — 25 is out and the socket opens into the sinus with the cyst just above. What next? **Key:** Widen the defect and pass the endoscope through it
- **`postop`** — Early after the operation and at follow-up, what matters? (Select all that apply) **Key:** Sinus precautions: no nose-blowing, sneeze open-mouthed, no straws / Sutures out at day 10; check the palatal wound for an oroantral fistula / A CBCT at about 4 months for recurrence and bone in the socket / Watch for bleeding from palate and nose, and breathing; call if heavy
- **`evidence`** — What does this one case show? **Key:** For a suitable case, the route through the socket can work

## The reported course (opened in the review phase)

- **Operation record (as reported).** After joint review by oral and maxillofacial surgery and ENT, the impacted tooth was removed and the left maxillary sinus cyst excised endoscopically under general anaesthesia. With a nasal tube and infiltration of articaine with adrenaline, an intrasulcular incision was made along the palatal gingival margin of 21–24 and a mucoperiosteal flap raised; a little thin bone palatal and apical to 22 and 23 was removed with a powered handpiece to expose the impacted 25, which was sectioned and removed. The socket opened into the sinus; the bony defect was widened slightly and the nasal endoscope passed through it, showing a smooth-surfaced cyst. Under the endoscope the window was widened with the powered handpiece and the cyst grasped and removed; the rest of the sinus mucosa was smooth with no wall left behind. The sinus was irrigated with saline with no active bleeding, a medical collagen sponge placed in the socket, neither sinus nor nose packed, and the palatal incision sutured.
- **Pathology report (as reported).** Several pieces of cyst-wall-like tissue, consistent with a maxillary sinus cyst.
- **Post-operative course and follow-up (as reported).** Afterwards he had routine nasal and oral symptomatic care and antibiotics in suitable amounts; the intraoral sutures came out on day 10 with the incision healed. At 4 months he had no complaints, the gingival wound had healed and there were no symptoms of sinusitis; the CBCT showed the mass in the left sinus gone, the mucosa smooth and clear new bone in the old socket.

## What the report does not say

- Medicines, fasting time, smoking and alcohol, weight and vital signs are not recorded in the report.
- Laboratory tests, anaesthetic drugs and doses, the antibiotic and its duration, operating time and blood loss are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 018 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the oral microsurgery and periodontal surgery module). The report records general anaesthesia with a nasal tube and articaine-with-adrenaline infiltration; the throat pack, position, oral antisepsis, pre-operative prophylaxis (cefazolin with metronidazole, per ASHP/IDSA/SIS/SHEA 2013 for clean-contaminated head and neck surgery; the report says only that antibiotics were given in suitable amounts afterwards) and the sinus precautions are teaching design. 'No apical force' and 'locate the roots on the CBCT' are teaching glosses on the report's 'sectioned and removed' and 'a little thin bone removed'. The dental module is used: the core safety issues are the tooth check and the nearby structures (sinus, neighbouring roots); ENT's part is written into the checklist talk. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Text-layer PDF; the numbers were checked against the page images (31 years, one month, 21–24, 22–24, 22, 23, 25, day 10, 4 months).
- To verify: The diagnosis 'ectopic impacted 25' and the imaging 'a palatally impacted premolar palatal to the roots of 22–24' agree: the missing tooth is 25, displaced palatal to 22–24.
- Source inconsistency: The examination says routine nasal examination was unremarkable, while the nasal endoscopy in the same paragraph records congested mucosa on both sides (the abstract says slightly congested); the simulation uses the endoscopic findings.
- DOI: the source prints `10.3760/cma.cmcr20251218-05799`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 孙超, 许玲, 隋鹏飞, 王婵媛, 刘青沂, 张庆泉. 内镜下经拔牙创入路上颌窦囊肿切除术1例. 中国临床案例成果数据库. 2026;08.
2. Giotakis EI, Weber RK. Cysts of the maxillary sinus: a literature review. Int Forum Allergy Rhinol. 2013;3(9):766-771.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1659781/case.json --strict
npm run cc -- cases verify cmcr-1659781
npm run cc -- exec --case cmcr-1659781 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/018.json`; edit the brief, not this file.
