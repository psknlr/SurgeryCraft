# cmcr-1656180: Right wrist pain and stiffness for seven months after a fall, worse for one month · 28-year-old man (SOP case, dataset item 082)

右腕外伤后疼痛、活动受限7个月，加重1个月

| Case card | Value |
|---|---|
| Setting / facility | An orthopaedic theatre with a C-arm; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `ortho-trauma` — Fracture and bone reconstruction surgery (骨折与骨重建手术); anaesthesia: regional |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 082 (`dataset/082_1656180_骨形态发生蛋白及自体骨移植联合钉脚固定器手术治疗腕舟骨骨不连1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a scaphoid nonunion after a missed fracture from a fall on the outstretched hand, snuffbox tenderness and imaging
2. Explain why open reduction, grafting and fixation is first choice for an adult scaphoid nonunion
3. Include the particular risks of rhBMP-2 and later implant removal in the consent
4. Take the operation through the orthopaedic SOP — protect the scaphoid's blood supply, place the rhBMP-2 correctly, confirm the implant on fluoroscopy, count
5. State what a single case can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 28-year-old man, a firefighter, admitted electively. Seven months ago he fell on his right palm in training; the wrist has hurt and been stiff since, and has been worse this past month. Chief complaint: Right wrist pain and restricted movement for seven months after an injury, worse for one month.

**History (as the patient gives it).**
- `hpi` — Seven months ago I fell in training and landed on my right palm; the wrist hurt straight away and was stiff. The local health centre X-rayed it and said there was no fracture, gave me something to rub on, it eased a bit, and after that I didn't think much of it.
- `worse` — A month ago there was a competition at work; after push-up training it got much worse — I'd put the pain at 7 out of 10. Now it hurts even at rest, it hurts to hold things and my grip is weak.
- `occupation` — I'm a firefighter — we train all the time and use our wrists a lot, and this is already getting in the way of the job.
- `other-injuries` — No, I've never been hurt anywhere else.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nothing in particular runs in my family.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `rom` Measure the right wrist's range of motion: Right wrist radial deviation 5–10°, extension 30–40°; flexion is the most limited, at 20–30°.
- `tenderness` Palpate the anatomical snuffbox and the scaphoid tubercle: Marked tenderness in the anatomical snuffbox and over the scaphoid tubercle.
- `grip` Measure right grip strength: Grip reduced — at most 10–15 kg; holding objects is painful.

**Records (available from the start).**
- `imaging` Right wrist radiographs, CT and MRI (report) (essential): An old fracture of the right scaphoid with nonunion.
- `first-xray` X-ray at the local health centre after the injury (seven months ago) (useful): No definite fracture seen.

**Diagnosis.** Nonunion of an old fracture of the right scaphoid.

**Operation.** Open reduction of the right scaphoid nonunion with autologous bone and recombinant human bone morphogenetic protein-2 (rhBMP-2) grafting and memory-alloy staple fixation — the right wrist (dorsoradial).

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
| 8 | Theatre: checks and anaesthesia | Ultrasound-guided regional nerve block | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Supine, right arm abducted on a hand table, upper-arm tourniquet | Ultrasound-guided regional nerve block | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, right arm abducted on a hand table, upper-arm tourniquet (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Ultrasound-guided regional nerve block and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Inflate the upper-arm tourniquet and announce the time | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Transverse dorsoradial incision at the wrist crease, between extensor carpi radialis longus and extensor pollicis brevis; open the capsule to the scaphoid fracture | WHO Time Out before incision (valid) and Inflate the upper-arm tourniquet and announce the time (valid) | checklist procedure |
| 15 | The operation | Curette scar and necrotic sclerotic bone back to bleeding bone and drill a concave graft bed | WHO Time Out before incision (valid) and Transverse dorsoradial incision at the wrist crease, between extensor carpi radialis longus and extensor pollicis brevis; open the capsule to the scaphoid fracture (valid) | checklist procedure |
| 16 | The operation | Trial reduction to gauge the defect; take cancellous bone through a window proximal to Lister's tubercle | WHO Time Out before incision (valid) and Curette scar and necrotic sclerotic bone back to bleeding bone and drill a concave graft bed (valid) | checklist procedure |
| 17 | The operation | Reduce to restore scaphoid length and curve; hold with a 1.5 mm K-wire along its axis | WHO Time Out before incision (valid) and Trial reduction to gauge the defect; take cancellous bone through a window proximal to Lister's tubercle (valid) | checklist procedure |
| 18 | The operation | Open the memory-alloy staple in ice water, drill its holes with the guide, remove the K-wire | WHO Time Out before incision (valid) and Reduce to restore scaphoid length and curve; hold with a 1.5 mm K-wire along its axis (valid) | checklist procedure |
| 19 | The operation | Graft autologous cancellous bone with rhBMP-2 (0.25 mg) | WHO Time Out before incision (valid) and Open the memory-alloy staple in ice water, drill its holes with the guide, remove the K-wire (valid) and decision `bmp-placement` answered | checklist procedure |
| 20 | The operation | Reduce, seat the staple, warm it to about 45 °C to compress, and check on fluoroscopy | WHO Time Out before incision (valid) and Graft autologous cancellous bone with rhBMP-2 (0.25 mg) (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Reduce, seat the staple, warm it to about 45 °C to compress, and check on fluoroscopy (valid) | checklist other |
| 22 | The operation | Close in layers to the skin and let the tourniquet down | WHO Time Out before incision (valid) and Reduce, seat the staple, warm it to about 45 °C to compress, and check on fluoroscopy (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Close in layers to the skin and let the tourniquet down (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `tourniquet`, `exposure`, `debridement`, `radius-graft`, `reduction`, `staple-prep`, `graft-bmp`, `staple-fixation`, `closure`; the closing count comes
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

- `wide-stripping` Strip the soft tissue widely off the dorsal ridge of the scaphoid to see the fracture — [Interpretation] The scaphoid's main blood supply enters through the dorsal ridge and flows back to the proximal pole; stripping widely can leave the proximal fragment avascular and the nonunion even less likely to heal. [Report] Only a little soft tissue was lifted at each end of the fracture.
- `staple-in-joint` Drive the staple legs into the scaphoid's articular surface — [Interpretation] Legs in the articular surface damage cartilage, block wrist movement and can lead to post-traumatic arthritis. [Report] The authors warn that the staple goes as nearly perpendicular to the fracture line as possible and never on a joint surface, with repeated fluoroscopy from several angles for first-time users.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Nonunion of an old right scaphoid fracture
- **`plan`** — Which treatment do you plan for him? **Key:** Open reduction, bone grafting and internal fixation
- **`risk`** — Beyond the routine, what must the consent and preparation for this operation also cover? **Key:** The particular risks of rhBMP-2, and removing the staple later
- **`bmp-placement`** — How should the rhBMP-2 be placed? **Key:** In a dried bed, inside the autograft, unexposed, with no irrigation after
- **`postop`** — In the early post-operative period, what are the priorities? (Select all that apply) **Key:** Watch the wound for exudate, redness and fever; dress as needed / Check finger circulation, sensation and movement, and again once the block wears off / Scheduled X-rays, and only non-weight-bearing use until it unites
- **`evidence`** — What does this one case show? **Key:** This patient united at 2 months with excellent function at 12

## The reported course (opened in the review phase)

- **Operation record (as reported).** Under a brachial plexus block and a tourniquet: a transverse dorsoradial incision at the wrist crease between extensor carpi radialis longus and extensor pollicis brevis; the tendons retracted, the capsule opened and the scaphoid fracture exposed; scar and necrotic sclerotic bone curetted back to bleeding bone, a slightly hollowed graft bed drilled and only a little soft tissue lifted at each end. After a trial reduction to gauge the defect, cancellous bone was taken through a dorsal window just proximal to Lister's tubercle; the scaphoid was reduced to its length and curve and held with a 1.5 mm K-wire along its axis. The memory-alloy staple was opened in ice water, its holes drilled with the guide and the K-wire removed; after irrigation the field was dried, cancellous bone packed to about a third of the cross-section, rhBMP-2 (0.25 mg) laid on it without overhanging and wrapped in the remaining bone. The scaphoid was reduced, the staple seated with a mallet and warmed to about 45 °C to compress; the fracture was stable and fluoroscopy showed a good reduction with the staple in place. Layered closure. About 40 minutes, 10 mL blood loss; the fracture surfaces did not bleed after the sclerotic bone was cut away, confirming the nonunion.
- **Post-operative course and follow-up (as reported).** A serous wound ooze from day 3 settled after three days of daily dressings, with no other complication; home on day 7 with VAS 3. X-rays at 1, 2, 3, 6 and 12 months; he went back to work at once doing non-weight-bearing tasks. Bony union at 2 months, general training then and team training at 3 months. At 12 months: radial deviation 15–25°, extension 50–60°, flexion 60–70°, no rest pain, painless gripping, maximum grip 45–50 kg, much as on the other side, no snuffbox or tubercle tenderness, VAS 0, Krimmer and DASH wrist scores excellent; the staple was removed electively at 12 months.

## What the report does not say

- Past medical and surgical history, medicines, allergies, fasting time and smoking or alcohol are not recorded in the report.
- Vital signs, height and weight, laboratory tests, imaging detail (site of the nonunion, displacement, proximal pole vascularity), the position, tourniquet pressure and antibiotics are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 082 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the fracture and bone reconstruction surgery module). The position, tourniquet records, antibiotic prophylaxis and the VTE assessment are teaching design on the guidance; the operative steps and figures come from the report's operative method and its technical notes. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is a text PDF with mixed two-column extraction; 1.5 mm, 0.25 mg, about 45 °C, 40 minutes, 10 mL, grip 10–15 and 45–50 kg and the angles were checked against the text.
- Source inconsistency: The method says the sclerotic bone was curetted 'until it bled', then that 'after the sclerotic bone was removed the fracture surface did not bleed, confirming the nonunion'; the simulation debrides to bleeding bone and states that the fracture surfaces confirmed the nonunion.
- Source inconsistency: The method activates the staple with water at about 45 °C 'as a compress or irrigation', while the technical notes say that in principle nothing is irrigated after grafting, so that the rhBMP-2 is not washed out; the simulation uses a warm compress only.
- Source inconsistency: The report says BMP-2 is approved only for lumbar fusion and tibial nailing; it also has approved uses in the jaw, so the simulation speaks only of its approved orthopaedic uses.
- DOI: `10.3969/j.issn.1672-5972.2024.06.016` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 姜荣先, 冯吉鸿, 于海宽, 高国梁, 娄事城, 杨艺星. 骨形态发生蛋白及自体骨移植联合钉脚固定器手术治疗腕舟骨骨不连1例. 生物骨科材料与临床研究. 2024;21(6):91-93. doi:10.3969/j.issn.1672-5972.2024.06.016
2. Brannan PS, Gaston RG, Loeffler BJ, Lewis DR. Complications with the use of BMP-2 in scaphoid nonunion surgery. J Hand Surg Am. 2016;41(5):602-608.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); British Orthopaedic Association Standards for Trauma (BOAST): The Safe Use of Intraoperative Tourniquets (2021).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1656180/case.json --strict
npm run cc -- cases verify cmcr-1656180
npm run cc -- exec --case cmcr-1656180 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/082.json`; edit the brief, not this file.
