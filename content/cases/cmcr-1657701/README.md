# cmcr-1657701: Left facial weakness for four months after left ear pain, getting worse · 69-year-old woman (SOP case, dataset item 046)

左耳痛后左侧面瘫4个月，逐渐加重

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre with an otological microscope and drill; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | otolaryngology / zh-CN + en |
| SOP module | `otology` — Otological and lateral skull base surgery (耳科与侧颅底手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 046 (`dataset/046_1657701_面神经鞘瘤切除同期耳大神经桥接1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise that a peripheral facial palsy that worsens despite treatment needs imaging, and identify a facial nerve schwannoma from an expanded facial canal
2. Choose between watching, decompression and excision with grafting by facial function (House–Brackmann)
3. Explain why frozen section of the stumps and a tension-free graft matter for nerve regrowth
4. Take the operation through the WHO checklist and the otology SOP: side and donor site checked twice, no further relaxant with nerve monitoring, a diamond burr near the nerve, and the canal packing left on purpose and recorded
5. Explain why eye protection matters in a patient with facial palsy

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 69-year-old woman admitted from clinic. Four months ago sudden left ear pain, then a left eye that would not close and watered, and a drooping left mouth; treatment elsewhere did little and it has worsened; a CT elsewhere showed an abnormality. Chief complaint: Left facial weakness for four months after left ear pain, getting worse.

**History (as the patient gives it).**
- `hpi` — In December 2017 my left ear suddenly started hurting, then my left eye wouldn't close and kept watering, and the left corner of my mouth went crooked, with drool coming out. The left side of my face feels numb and stiff, and I can hardly make any expression.
- `treatment-course` — On 21 February 2018 another hospital said it was a left peripheral facial palsy and gave me nerve-support medicine, vasodilators and steroids, but they didn't help. It got worse, and on 5 April I went to their emergency department; the CT showed there might be something in the mastoid part of the left facial nerve canal. On 18 April I came here.
- `pmh` — I've always been healthy — no diabetes, high blood pressure or heart disease, and no infectious diseases.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — There are no hereditary diseases in my family.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `facial-nerve` Test facial nerve function (raise the brows, close the eyes, show the teeth) and grade it by House–Brackmann: Alert; the left eye waters and will not close; the left corner of the mouth droops; the left side of the face feels numb. Facial nerve function House–Brackmann grade V: only slight perceptible movement, obvious asymmetry at rest; on movement no left forehead wrinkles, 4 mm of sclera showing on trying to close the left eye, and only slight movement at the left corner of the mouth.

**Records (available from the start).**
- `nerve-conduction` Facial nerve conduction study (essential): Each facial nerve was stimulated and the response amplitudes recorded from orbicularis oculi and orbicularis oris: clearly reduced on the left — orbicularis oculi 3.3 mV left, 8.3 mV right; orbicularis oris 1.1 mV left, 3.8 mV right. Repetitive stimulation showed no change.
- `hrct` High-resolution CT of the temporal bones (essential): The left facial canal is wider than the right with a local swelling, about 4.6 mm at its widest; both mastoids are somewhat poorly pneumatised and the left mastoid mucosa is slightly thickened (Fig 1).
- `mri` MRI of the brain (essential): A space-occupying tumour (Fig 2a FLAIR, Fig 2b DWI; no further written report).
- `bloods` Blood count and C-reactive protein (useful): Blood count, C-reactive protein and other tests normal (the values are not recorded).

**Diagnosis.** Left facial nerve schwannoma of the vertical (mastoid) segment, facial function House–Brackmann grade V (schwannoma confirmed on frozen section).

**Operation.** Excision of a left facial nerve schwannoma with a great auricular nerve interposition graft (general anaesthesia, oral intubation) — the left ear (mastoid, vertical facial nerve) and the left neck as the great auricular donor site.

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
| 9 | Theatre: checks and anaesthesia | Supine, head turned to the right (left ear up) | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Antisepsis and draping of the ear and the left neck | Supine, head turned to the right (left ear up) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Antisepsis and draping of the ear and the left neck (valid) | checklist consult |
| 12 | The operation | Left postauricular incision and entry to the mastoid through the cribriform area | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Skeletonise the mastoid with a cutting burr and expose the vertical facial nerve | WHO Time Out before incision (valid) and Left postauricular incision and entry to the mastoid through the cribriform area (valid) | checklist procedure |
| 14 | The operation | Blunt dissection and excision of the tumour with 0.2 cm more nerve at each end | WHO Time Out before incision (valid) and Skeletonise the mastoid with a cutting burr and expose the vertical facial nerve (valid) and decision `tumour-plan` answered | checklist procedure |
| 15 | The operation | Label and send the specimen (read back aloud) | Blunt dissection and excision of the tumour with 0.2 cm more nerve at each end (valid) | checklist other |
| 16 | The operation | Send tissue from both stumps for frozen section | WHO Time Out before incision (valid) and Blunt dissection and excision of the tumour with 0.2 cm more nerve at each end (valid) | checklist procedure |
| 17 | The operation | Harvest about 2.5 cm of the left great auricular nerve | WHO Time Out before incision (valid) and Send tissue from both stumps for frozen section (valid) | checklist procedure |
| 18 | The operation | Trim the graft under the microscope and lay it between the stumps in the original bony canal | WHO Time Out before incision (valid) and Harvest about 2.5 cm of the left great auricular nerve (valid) | checklist procedure |
| 19 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Trim the graft under the microscope and lay it between the stumps in the original bony canal (valid) | checklist other |
| 20 | The operation | Cover with gelatin sponge, close in layers, pressure dressing and iodoform gauze in the ear canal | WHO Time Out before incision (valid) and Trim the graft under the microscope and lay it between the stumps in the original bony canal (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 21 | The operation | WHO Sign Out before the patient leaves theatre | Cover with gelatin sponge, close in layers, pressure dressing and iodoform gauze in the ear canal (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 22 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 23 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `mastoidectomy`, `excision`, `frozen-section`, `gan-harvest`, `graft`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** the operative ear marked and checked against the imaging; facial nerve monitoring, if planned, with an anaesthetic that allows it (no or only short-acting neuromuscular block); microscope, otological drill, and the implant with a spare (if any) on site.
- **Time Out:** side and the temporal bone imaging confirmed (facial nerve course, middle and inner ear anatomy); facial nerve monitoring baseline if used; implant model if any; no monopolar diathermy near an implant.
- **Sign Out:** facial nerve response if monitored, implant impedance and neural response tests if done, haemostasis and a pressure dressing; facial nerve function, vertigo, CSF leak and the wound watched afterwards.
- **Counted items:** needles, sharps, cotton patties and swabs, instruments, otological burs and gelatin sponge; the iodoform gauze packing in the ear canal is left on purpose, its number and site recorded
- **Teaching point:** Otology SOP: the side checked against both the imaging and the mark; with facial nerve monitoring, no long-acting neuromuscular block and a baseline first; facial nerve landmarks identified before drilling in the temporal bone; facial function graded after the operation (House–Brackmann), and vertigo and CSF leak watched.
- **Colleagues correct:** A long-acting muscle relaxant does not affect facial nerve monitoring.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `graft-before-margins` Place the graft without waiting for the frozen section — [Interpretation] Tumour left at a stump hinders axons growing into the graft and may go on growing, which would mean another operation and the loss of this graft. [Report] The authors regard complete removal as vital for regrowth across the joins and frozen section of the stumps as necessary: graft only once the margins are clear.
- `cutting-burr-nerve` Keep the large cutting burr going right onto the facial canal — [Interpretation] A cutting burr can catch and tear the facial nerve, and if the proximal nerve is damaged the graft loses a sound proximal stump; heat also harms regeneration. Change to a diamond burr with continuous irrigation near the facial canal. [Report] It says only that the mastoid was skeletonised with a cutting burr, and does not record a change of burr near the nerve.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Left facial nerve schwannoma, mastoid segment
- **`plan`** — Her facial function is House–Brackmann V and conservative treatment has failed. What treatment? **Key:** Excise the tumour and nerve segment, with a graft at once
- **`risk`** — Before she consents, what does she most need to understand? **Key:** Nerve segment removed and grafted; slow, uncertain recovery
- **`tumour-plan`** — A spindle-shaped tumour of about 1.0 × 0.7 cm sits in the middle of the vertical segment, and she was grade V before surgery. What do you do? **Key:** Excise 0.2 cm beyond each end; stumps to frozen section
- **`postop`** — Early after the operation and at follow-up, what matters? (Select all that apply) **Key:** Protect the left eye: drops, ointment and night taping / Record facial function by House–Brackmann at each visit / Imaging at 3, 6, 12, 24 and 36 months for the graft and recurrence
- **`evidence`** — What does this one case show? **Key:** One case: the graft worked, no recurrence at 36 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** After admission she had nerve-support drugs, vasodilators and steroids. On day 2, under routine general anaesthesia with oral intubation, the left facial nerve schwannoma was excised and a great auricular nerve graft placed: by the cribriform-area route the mastoid was skeletonised with a cutting burr and the vertical segment exposed, with a spindle-shaped tumour of about 1.0 × 0.7 cm in its middle; it was freed bluntly and excised 0.2 cm beyond each end with its capsule intact; tissue from both stumps went for frozen section — schwannoma, margins clear. About 2.5 cm of the left great auricular nerve was taken, trimmed under the microscope and set between the stumps end to end. Gelatin sponge was placed, the wound closed in layers with a pressure dressing, and the ear canal packed with iodoform gauze. The discussion adds that the original bony canal held the graft without suturing the ends, and that the graft should be 1–2 mm longer than the bony gap.
- **Pathology report (as reported).** Frozen section: schwannoma, margins clear.
- **Post-operative course and follow-up (as reported).** Afterwards she had 'anti-inflammatory' treatment, fluids and wound care; the wound healed well, and once the canal packing was removed the canal was clear with no bloody discharge. She recovered well, her face symmetrical at rest with slight asymmetry on movement (House–Brackmann II; when this was graded is not stated), and went home on day 7. At 3, 6, 12, 24 and 36 months imaging showed the graft in place and healthy with no recurrence. Left-ear pure-tone thresholds at 0.5, 1, 2 and 4 kHz were 15, 20, 10 and 0 dB by air and 25, 30, 15 and 5 dB by bone; the tympanogram was type A.

## What the report does not say

- Allergies, medicines, fasting time, smoking and alcohol, and weight are not recorded in the report.
- Facial nerve monitoring, prophylaxis, operating time and blood loss are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 046 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the otological and lateral skull base surgery module). The report records general anaesthesia with oral intubation; facial nerve monitoring without further relaxant, the position, eye protection during surgery, the change to a diamond burr near the facial canal, the ear and neck prep, giving no prophylaxis (per ASHP/IDSA/SIS/SHEA 2013 for clean head and neck surgery; the report records 'anti-inflammatory' treatment afterwards), the VTE measures and the eye care afterwards are teaching design. The great auricular nerve was taken 'on the left', written here as the left neck. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Scanned PDF read by OCR; the key numbers were checked against the page images (69 years, December 2017, 21 February, 5 April and 18 April 2018, 36.5 °C, 120/80 mmHg, grade V, 4 mm of sclera, 3.3/8.3 mV, 1.1/3.8 mV, 4.6 mm, 1.0 × 0.7 cm, 0.2 cm, 2.5 cm, day 7, 3/6/12/24/36 months, the thresholds). The OCR misread 鞘 and 颞 in several places; these were corrected from the page images.
- To verify: The House–Brackmann II grade after surgery is not dated; function after a nerve graft usually takes months to begin returning, so a grade II at discharge would be unexpected — the simulation reproduces the report without inferring when it was graded.
- To verify: '筛区径路' refers to entering the mastoid through its cribriform area (Macewen's triangle); kept as printed.
- Source inconsistency: The case section says the graft was set between the stumps 'with end-to-end anastomosis', while the discussion says the original bony canal held the graft so that 'the ends needed no suturing'; the simulation presents both.
- Source inconsistency: The post-operative left bone-conduction thresholds (25, 30, 15, 5 dB) are worse than the air-conduction thresholds (15, 20, 10, 0 dB), which is not physiologically plausible and may be a transcription error; reproduced as printed.
- Source inconsistency: The House–Brackmann II grade is written before 'went home on day 7', yet the follow-up photograph (Fig 4b) is dated 30 October 2019, about 18 months after surgery; when it was graded is unknown, and the simulation says so.
- DOI: `10.11798/j.issn.1007-1520.202423108` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 武舜钰, 程寅, 王天宇, 蔡博宇, 林柏键, 刘环海, 等. 面神经鞘瘤切除同期耳大神经桥接1例. 中国耳鼻咽喉颅底外科杂志. 2024;30(5):107-109. doi:10.11798/j.issn.1007-1520.202423108
2. Baugh RF, Basura GJ, Ishii LE, Schwartz SR, Drumheller CM, Burkholder R, et al. Clinical practice guideline: Bell's palsy. Otolaryngol Head Neck Surg. 2013;149(3 Suppl):S1-S27.
3. Dandinarasaiah M, Grinblat G, Keshavamurthy VB, Di Rubbo VM, Alessandra R, Lauda L, et al. Characteristics and Management of Facial Nerve Schwannomas and Hemangiomas. Otol Neurotol. 2024;45(1):83-91.
4. Ramos DS, Bonnard D, Franco-Vidal V, Liguoro D, Darrouzet V. Stitchless fibrin glue-aided facial nerve grafting after cerebellopontine angle schwannoma removal: technique and results in 15 cases. Otol Neurotol. 2015;36(3):498-502.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); American Academy of Otolaryngology-Head and Neck Surgery Foundation Clinical Practice Guideline: Bell's Palsy (2013).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657701/case.json --strict
npm run cc -- cases verify cmcr-1657701
npm run cc -- exec --case cmcr-1657701 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/046.json`; edit the brief, not this file.
