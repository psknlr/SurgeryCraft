# cmcr-1655296: Wants implant teeth after a jaw reconstruction · 42-year-old man (SOP case, dataset item 098)

下颌骨重建术后要求种植修复

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | oral-maxillofacial-surgery / zh-CN + en |
| SOP module | `omfs` — Oral and maxillofacial / head and neck reconstruction (口腔颌面与头颈重建手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 098 (`dataset/098_1655296_下颌骨节段性缺损腓骨修复重建后分段垂直牵张成骨及种植修复1例报告.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Identify from the intraoral examination and CT measurements (fibula 15 mm high, 2–3 cm to the bite) what stops implants after a single-barrel fibula reconstruction
2. Compare ways of raising a reconstructed jaw and justify segmental vertical distraction
3. Take stage I through the WHO checklist and the maxillofacial SOP: airway plan, the osteotomy plan, protecting blood supply and continuity, counting the removed fixation
4. Set the distraction regimen: latency, rate and rhythm, imaging and the immobilisation that protects the lower border
5. State what a single report of staged treatment can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 42-year-old man admitted electively. In March 2019 he had part of the lower jaw removed for a tumour and rebuilt with fibula; at review in August 2020 he asks for the plates to come out and for implant teeth. Chief complaint: After a lower jaw reconstruction, asking for the plates out and implant teeth.

**History (as the patient gives it).**
- `hpi` — I've recovered well since the operation, but I've no lower teeth from the back on the right all the way round to the front on the left. I want the plates in my jaw taken out and implant teeth put in.
- `numbness` — My right lower lip is numb.
- `pmh` — In 2019 they found an ameloblastoma in my lower jaw — it ran from the right side across to beside my chin on the left.
- `psh` — In March 2019, under general anaesthetic, they cut out the jaw from the right angle to behind the left eye tooth — about 8 centimetres — and rebuilt it with fibula from my leg, with its blood vessels, held with plates. It went smoothly and I recovered well.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `face` Inspect the face and the scar: The face is broadly symmetrical; the right corner of the mouth lacks fullness and there is a surgical scar over the right mandible.
- `lip-sensation` Test sensation of the lower lip: The right lower lip is numb.
- `mouth-opening` Measure mouth opening and its pattern: Mouth opening three and a half fingerbreadths, straight down.
- `intraoral` Intraoral examination: bite, the fibula flap and the interarch distance: The left posterior teeth meet well; on the right the mucosa has healed well, the fibula flap is low and flat, the floor-of-mouth mucosa runs straight on to the cheek with no real vestibule, and the interarch distance is about 2 cm posteriorly and 3 cm anteriorly.

**Records (available from the start).**
- `ct` Maxillofacial CT after the fibula reconstruction (report) (essential): The fibula flap has united well without obvious resorption and the occlusion is good; the mean height of the fibula measures 15 mm.
- `reconstruction-record` Summary of the March 2019 operation (partial mandibulectomy and vascularised fibula reconstruction) (useful): Ameloblastoma of the mandible from the right body to the left parasymphysis; under general anaesthesia the mandible was resected from the right angle to distal of the left canine, a defect of about 8 cm, and reconstructed with a shaped vascularised fibula flap fixed with a reconstruction plate and mini plates; a monitoring skin island was left in the submandibular region and the peroneal vessels anastomosed to the facial artery and vein. Uneventful operation and recovery.

**Diagnosis.** Segmental mandibular defect after resection of an ameloblastoma (March 2019: partial mandibulectomy and vascularised fibula reconstruction of an 8 cm defect); insufficient bone height of the single-barrel fibula (mean 15 mm; interarch distance about 2 cm posteriorly and 3 cm anteriorly) with no real vestibule; he asks for removal of the fixation and implant rehabilitation.

**Operation.** Stage I: removal of the mandibular fixation, osteotomy of the fibula flap and placement of vertical distractors (segmental vertical distraction osteogenesis; general anaesthesia, submandibular approach) — the fibula-reconstructed segment of the mandible, right angle to left canine, and its submandibular incision line.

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
| 9 | Theatre: checks and anaesthesia | Supine, shoulder roll, head extended and turned away | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, shoulder roll, head extended and turned away (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin plus metronidazole (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin plus metronidazole (prophylaxis) | checklist consult |
| 13 | The operation | Submandibular incision to expose the fibula flap | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Remove the reconstruction plate and mini plates | WHO Time Out before incision (valid) and Submandibular incision to expose the fibula flap (valid) | checklist procedure |
| 15 | The operation | Strip the buccal muscle cuff of the fibula only as far as needed | WHO Time Out before incision (valid) and Remove the reconstruction plate and mini plates (valid) | checklist procedure |
| 16 | The operation | Split the fibula horizontally as planned, keeping the lower half intact | WHO Time Out before incision (valid) and Strip the buccal muscle cuff of the fibula only as far as needed (valid) | checklist procedure |
| 17 | The operation | Three cuts in the upper half to make anterior and posterior transport discs | WHO Time Out before incision (valid) and Split the fibula horizontally as planned, keeping the lower half intact (valid) and decision `segments` answered | checklist procedure |
| 18 | The operation | Fit and fix the two vertical distractors, activation rods out through the submandibular wound | WHO Time Out before incision (valid) and Three cuts in the upper half to make anterior and posterior transport discs (valid) | checklist procedure |
| 19 | The operation | Trim the left mandibular alveolar ridge so it cannot block the track | WHO Time Out before incision (valid) and Fit and fix the two vertical distractors, activation rods out through the submandibular wound (valid) | checklist procedure |
| 20 | The operation | Check the two tracks are parallel and test-run the distraction | WHO Time Out before incision (valid) and Trim the left mandibular alveolar ridge so it cannot block the track (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Check the two tracks are parallel and test-run the distraction (valid) | checklist other |
| 22 | The operation | Irrigate, leave a drain and close in layers | WHO Time Out before incision (valid) and Check the two tracks are parallel and test-run the distraction (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate, leave a drain and close in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `remove-plates`, `cuff`, `horizontal-cut`, `vertical-cuts`, `distractors`, `ridge-trim`, `trial`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** difficult airway assessment and plan (nasal intubation or tracheostomy), facial nerve monitoring where used, flap donor site and microsurgical set, blood; a throat pack placed for work inside the mouth is recorded and announced to the team.
- **Time Out:** side and extent of resection, imaging and digital guides displayed, nerve monitoring and flap plan, shared-airway plan confirmed.
- **Sign Out:** flap perfusion and monitoring plan, airway plan (tube kept or tracheostomy), throat pack (if used) removed, drains, specimens; nerve function checked afterwards.
- **Counted items:** swabs, needles, sharps, instruments, distractor parts and screws, and the removed plates and screws (checked against the original record)
- **Teaching point:** Maxillofacial reconstruction SOP: the airway plan comes first; key nerves such as the facial nerve are identified and protected throughout (monitored where needed); free flaps are checked at set intervals and explored at once if perfusion fails.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `strip-cuff` Strip the fibula's muscle cuff all the way round for a clear view — [Report] The buccal muscle cuff was lifted only as far as needed; the authors stress stripping as little as possible to keep the blood supply. [Interpretation] Once cut, the transport discs live on the muscle cuff and periosteum attached to them: stripping all round can leave them without blood, and distraction may fail with necrosis or infection.
- `cut-through` Carry the vertical cuts right through the lower border of the fibula — [Report] The lower half of the fibula was kept whole and continuous; once split it is thin, only about 7 mm across, and the jaw was immobilised and he was tube-fed afterwards to prevent a fracture. [Interpretation] Cutting it breaks the jaw's continuity and leaves the distractors with no base. The vertical cuts stay in the upper half, above the horizontal split.

## Decisions and their keys

- **`diagnosis`** — What mainly stands in the way of implant teeth for him now? **Key:** The single fibula is too low, the gap to the bite too big, no vestibule
- **`plan`** — To get him to implants, what do you plan next? **Key:** Segmental vertical distraction of the fibula, implants at stage II
- **`risk`** — Beyond the routine, what preparation does stage I most need? **Key:** Virtual osteotomy and distractors set on a 3D-printed model
- **`segments`** — The horizontal split is done. Why cut the upper half into two transport discs? **Key:** Front and back need different lifts (11 mm behind, 16 mm in front)
- **`postop`** — From surgery to the end of distraction, what matters? (Select all that apply) **Key:** 7-day latency, then 0.4 mm twice a day / Left elastic IMF, tube feeding, cutters at the bedside / A panoramic film every week / Watch the airway, submandibular swelling and the drain for a haematoma
- **`evidence`** — What does this one case show? **Key:** Segmental distraction can raise a fibula enough for implants

## The reported course (opened in the review phase)

- **Operation record (as reported).** After the routine work-up, the operation was planned digitally with virtual osteotomies and a 3D-printed mandible on which two vertical distractors (model X0502-20, made in China) were mounted and adjusted so the vectors suited the later implants and the segments would not collide. On 6 August 2020, under general anaesthesia: removal of the mandibular fixation, osteotomy of the fibula flap and distractor placement. Through a submandibular incision the buccal muscle cuff was lifted only as needed; the fibula was split horizontally to the plan and its upper half cut in three places to make anterior and posterior transport discs; a vertical distractor was fixed to each, the activation rods pointing down and out through the submandibular wound. The left alveolar ridge was trimmed, the tracks checked parallel and test-lengthened without interference; the wound was irrigated, drained and closed in layers.
- **Post-operative course and follow-up (as reported).** Distraction: latency 7 days; planned lifts of 11 mm behind and 16 mm in front at 0.4 mm twice a day — 14 and 20 days; weekly panoramic films. To protect the thin lower border he had left-side elastic traction on brackets and nasogastric feeding. The posterior disc ran 14 days; the anterior was stopped at 16 days because of high resistance, then consolidation, with CTs at 2, 5 and 7 months after distraction. On 15 April 2021, under general anaesthesia, stage II: distractor removal, vestibuloplasty and implants. Through a crestal incision placed slightly buccally the distractors came out over hard, complete new bone; three implants (φ4.5 mm, 13 mm; Osstem, Korea) went in at the planned sites, a membrane (made in China) was sutured buccally to repair the mucosal defect, and iodoform gauze was pressed in and held by silk sutures passed through the activation-rod tracts to the submandibular skin. He recovered well; the gauze came out at 14 days and the rod tracts closed by themselves 3 days later; the implants had good primary stability. The authors put the anterior resistance down to the soft tissue near the attached gingiva of the neighbouring teeth; the floor-of-mouth mucosa rose with the bone and left the vestibule shallow, hence the vestibuloplasty. The final prosthesis and long-term results are not reported.

## What the report does not say

- Medicines, allergies, fasting time, family history, smoking and alcohol, weight and pre-operative tests are not recorded in the report.
- The intubation route, antibiotic prophylaxis, position, operating time, blood loss and incision details are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 098 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the oral and maxillofacial / head and neck reconstruction module). The report describes staged treatment: the 2019 resection and fibula reconstruction are history; the simulated operation is the stage the report centres on (stage I, 6 August 2020: fixation removal, fibula osteotomy and vertical distractors); the distraction and stage II (15 April 2021: distractor removal, vestibuloplasty and implants) are in the reported course. The nasal intubation route, position, prophylaxis (cefazolin with metronidazole, per ASHP/IDSA/SIS/SHEA 2013 for clean-contaminated head and neck surgery) and the bedside cutters are teaching design. The report does not describe how the plates were removed; that step follows only the name of the operation. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR-read numbers (defect about 8 cm, mean fibula height 15 mm, interarch 2 cm and 3 cm, opening three and a half fingerbreadths, latency 7 days, 11 mm and 16 mm, 0.4 mm per turn, 14/20 days and actual 16 days, implants φ4.5 mm × 13 mm, gauze out at 14 days, tracts healed 3 days later, lower border about 7 mm across) were checked against the page images.
- To verify: The distractor maker '慈北' is copied as printed.
- Source inconsistency: The text dates stage I to 6 August 2020, while the Figure 4B legend reads 'after distractor placement, 10 August 2020' (probably the film's date); the simulation uses the text's date.
- Source inconsistency: Section 1.4 is headed 'removal of the titanium plates and distractor placement', but the operative account does not describe how or when the plates were removed.
- DOI: `10.12439/kqhm.1005-4979.2024.04.012` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 肖晨亮, 孙丽君, 徐路, 赵徐达, 肖玉鸿, 黄锦仪. 下颌骨节段性缺损腓骨修复重建后分段垂直牵张成骨及种植修复1例报告. 口腔颌面外科杂志. 2024;34(4):319-323. doi:10.12439/kqhm.1005-4979.2024.04.012
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. Apfelbaum JL, Hagberg CA, Connis RT, Abdelmalak BB, Agarkar M, Dutton RP, et al. 2022 American Society of Anesthesiologists Practice Guidelines for Management of the Difficult Airway. Anesthesiology. 2022;136(1):31-81.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ASA Practice Guidelines for Management of the Difficult Airway (2022).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655296/case.json --strict
npm run cc -- cases verify cmcr-1655296
npm run cc -- exec --case cmcr-1655296 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/098.json`; edit the brief, not this file.
