# cmcr-1657962: Hearing difficulty in both ears for more than six years · 7-year-old girl (SOP case, dataset item 044)

发现双耳听力障碍6年余

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre with an otological microscope and drill; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | otolaryngology, pediatrics / zh-CN + en |
| SOP module | `otology` — Otological and lateral skull base surgery (耳科与侧颅底手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 044 (`dataset/044_1657962_Noonan综合征人工耳蜗植入患者1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise Noonan syndrome in a deaf child from her features, congenital heart disease and genetic test, and tell it from Turner syndrome and others
2. Explain the choice of ear and the reasons for bimodal hearing
3. Prepare a child with Noonan syndrome by assessing heart, clotting and airway, and expect oozing during surgery
4. Take a child's cochlear implant through the WHO checklist and the otology SOP: side checked twice, no further relaxant with facial nerve monitoring, no monopolar near the implant

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 7-year-old girl with her parent, admitted electively. Hearing in both ears began to fail at six months and has worsened; hearing aids in both ears since age 3. Over the past year her parents have noticed a marked decline and the aids no longer help much. Chief complaint: Hearing difficulty in both ears noticed more than six years ago.

**History (as the companion gives it).**
- `hpi` — She passed her newborn hearing screen. At six months we found she wasn't hearing well, and it got steadily worse. At three she was diagnosed with severe sensorineural deafness in both ears, got two hearing aids and did auditory-verbal training — she can manage simple conversation, but her speech isn't clear and she understands speech poorly. At six we noticed her hearing had dropped again and the aids weren't doing much.
- `side-preference` — She says the left hearing aid isn't as good as the right one.
- `behaviour` — The rehabilitation centre did questionnaires: she gets into conflicts easily, doesn't do as she's told, can't manage her temper, leaves things unfinished, can't concentrate, can't stick at learning, and her school results aren't good. Her rehab training has never gone very well.
- `birth` — She was our first, born at 36 weeks and 2 days; the waters hadn't broken early, they were clear and normal in amount; she weighed 2.9 kg and her Apgar scores were 10 at one and five minutes.
- `pmh` — She has congenital heart disease — an atrial septal defect, closed with a device in October 2018.
- `psh` — She had the atrial septal defect closed in October 2018; no other operations.
- `medications` — I couldn't tell you what my child takes — I don't remember the names. *(unrecorded: the companion cannot say)*
- `allergies` — Whether my child is allergic to any medicine — I honestly couldn't say. *(unrecorded: the companion cannot say)*
- `fasting` — When my child last ate or drank — I don't remember exactly. *(unrecorded: the companion cannot say)*
- `family` — I don't really know about illness in the family. *(unrecorded: the companion cannot say)*

**Examination.**
- `face` Look at the head, face, ears and neck: Alert; an inverted-triangle head shape, a broad forehead, downslanting palpebral fissures, low-set, backward-tilted and posteriorly rotated ears, a saddle nose, misaligned teeth, a flat occiput, a low posterior hairline, a short neck and a webbed neck.

**Records (available from the start).**
- `pta` Pure-tone audiometry (one week before the implant, unaided) (essential): Profound sensorineural hearing loss in both ears: down-sloping thresholds on both sides with some residual low-frequency hearing (Fig 2c, d). Unaided and aided thresholds a year before the implant are in Fig 2a, b.
- `imaging` Inner-ear MRI and temporal bone CT (essential): Inner-ear MRI and temporal bone CT before the implant: no obvious abnormality of the inner or middle ear (Fig 3a, b).
- `genetics` Genetic test (whole-exome sequencing with Sanger confirmation, March 2016) (essential): PTPN11 (printed 'PTPN1'): c.124A>G, p.Thr42Ala, a de novo heterozygous variant, consistent with Noonan syndrome.
- `growth` Growth assessment (useful): Bone density severely low; bone age more than 2 years behind.
- `rehab-assessment` Rehabilitation centre assessment (hearing, speech and behaviour questionnaires) (useful): Guangdong Disabled Persons' Rehabilitation Centre (date printed as 16 August 2011): auditory performance questionnaire (AP) level 4, speech intelligibility questionnaire (CAP) level 2. Conners parent questionnaire: quick to conflict, defiant, poor emotional regulation, destructive or stealing tendencies, leaves tasks unfinished, poor attention, cannot persist with learning, poor school results; rehabilitation has gone poorly.

**Diagnosis.** Noonan syndrome (de novo PTPN11 c.124A>G) with profound bilateral sensorineural hearing loss (down-sloping, some low-frequency hearing left); after device closure of an atrial septal defect.

**Operation.** Left cochlear implantation (general anaesthesia) — the left ear (behind the ear and the mastoid).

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
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, head turned to the right (left ear up) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Left postauricular incision, raise the skin and musculoperiosteal flaps, mark the implant site with the template | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Cortical mastoidectomy | WHO Time Out before incision (valid) and Left postauricular incision, raise the skin and musculoperiosteal flaps, mark the implant site with the template (valid) | checklist procedure |
| 15 | The operation | Control the oozing in the mastoid cavity | WHO Time Out before incision (valid) and Cortical mastoidectomy (valid) and decision `ooze` answered | checklist procedure |
| 16 | The operation | Drill the bed for the receiver-stimulator and a channel for the lead | WHO Time Out before incision (valid) and Control the oozing in the mastoid cavity (valid) | checklist procedure |
| 17 | The operation | Open the facial recess (posterior tympanotomy) under facial nerve monitoring | WHO Time Out before incision (valid) and Drill the bed for the receiver-stimulator and a channel for the lead (valid) | checklist procedure |
| 18 | The operation | Insert the electrode array through the round window (or a cochleostomy) | WHO Time Out before incision (valid) and Open the facial recess (posterior tympanotomy) under facial nerve monitoring (valid) | checklist procedure |
| 19 | The operation | Intraoperative electrode impedances and neural response imaging (NRI) | WHO Time Out before incision (valid) and Insert the electrode array through the round window (or a cochleostomy) (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Intraoperative electrode impedances and neural response imaging (NRI) (valid) | checklist other |
| 21 | The operation | Close in layers and apply a pressure dressing | WHO Time Out before incision (valid) and Intraoperative electrode impedances and neural response imaging (NRI) (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Close in layers and apply a pressure dressing (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `mastoidectomy`, `haemostasis`, `receiver-bed`, `facial-recess`, `electrode`, `testing`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** the operative ear marked and checked against the imaging; facial nerve monitoring, if planned, with an anaesthetic that allows it (no or only short-acting neuromuscular block); microscope, otological drill, and the implant with a spare (if any) on site.
- **Time Out:** side and the temporal bone imaging confirmed (facial nerve course, middle and inner ear anatomy); facial nerve monitoring baseline if used; implant model if any; no monopolar diathermy near an implant.
- **Sign Out:** facial nerve response if monitored, implant impedance and neural response tests if done, haemostasis and a pressure dressing; facial nerve function, vertigo, CSF leak and the wound watched afterwards.
- **Counted items:** needles, sharps, cotton patties and swabs, instruments, otological burs, the implant template and electrode insertion tools, bone wax and topical haemostatics
- **Teaching point:** Otology SOP: the side checked against both the imaging and the mark; with facial nerve monitoring, no long-acting neuromuscular block and a baseline first; facial nerve landmarks identified before drilling in the temporal bone; facial function graded after the operation (House–Brackmann), and vertigo and CSF leak watched.
- **Colleagues correct:** A long-acting muscle relaxant does not affect facial nerve monitoring.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `monopolar-implant` Use monopolar diathermy on the oozing once the implant is in — [Interpretation] With the implant in place, monopolar current may pass along the electrode into the cochlea and damage the device's electronics or the cochlea itself; treat oozing with bone wax, pressure, topical haemostatics or bipolar instead. [Report] It does not say which diathermy was used.
- `blind-recess` Keep drilling the facial recess through the blood without identifying the facial nerve — [Interpretation] The facial recess lies against the vertical segment of the facial nerve: drilling on through persistent bleeding without a clear view risks a facial palsy. Control the bleeding, identify the facial nerve and chorda tympani clearly, then open the recess under monitoring. [Report] It records only that diffuse, persistent mastoid oozing made the operation harder; the facial recess step is not described.

## Decisions and their keys

- **`diagnosis`** — What best explains her deafness and her features? **Key:** Noonan syndrome (PTPN11) with sensorineural hearing loss
- **`plan`** — Her hearing aids no longer help enough. What do you offer? **Key:** Left implant, with a hearing aid kept on the right
- **`risk`** — Beyond a child's routine preparation, what does this girl with Noonan syndrome most need? **Key:** Cardiac review, clotting screen, blood on hand
- **`ooze`** — The mastoid is oozing diffusely and persistently, the view keeps disappearing, and the facial recess is still ahead. What now? **Key:** Pause, control it locally, tell the anaesthetist
- **`postop`** — Early after the operation and in rehabilitation, what matters? (Select all that apply) **Key:** Watch the face, vertigo, wound haematoma, meningitis signs / Bimodal rehab after switch-on, plus 1–2 hours a day with the implant alone / A tailored rehab plan with ongoing support for mood and attention
- **`evidence`** — What does this one case show? **Key:** Implanting her was feasible; bimodal thresholds improved

## The reported course (opened in the review phase)

- **Operation record (as reported).** Because she felt her left hearing aid helped less than the right, a left cochlear implant was placed. The report does not describe the steps; it records diffuse, persistent oozing in the mastoid cavity (Fig 3d), which made the operation harder. The post-operative cochlear view showed the array fully inserted (Fig 3c). Impedances were normal (contact 1 2.4 kΩ, 2–5 1.9 kΩ, 6–14 1.6 kΩ, 15–16 1.3 kΩ); tNRI (CU): 247 at contact 2, 247 at 5, N/A at 10 and 294 at 15; NRI waveforms were good at 2 and 5 and abnormal at 10 and 15 (reduced amplitude or none), both in the basal turn, which the authors suggest may reflect fewer spiral ganglion cells there.
- **Post-operative course and follow-up (as reported).** Fourteen months after the implant, sound-field testing compared the left implant alone, the right aid alone and both together: hearing was better bimodally than with either alone (Fig 4). The authors advise 1–2 hours a day of implant-only training within bimodal rehabilitation, and a tailored rehabilitation plan for her difficulties with emotional regulation.

## What the report does not say

- Weight, height, vital signs, allergies, medicines and fasting time are not recorded in the report.
- The anaesthetic, the operative steps, the implant model, blood loss and transfusion are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 044 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the otological and lateral skull base surgery module). The report does not describe the anaesthetic or the operative steps, recording only the diffuse persistent mastoid ooze, full insertion and the impedance and NRI results; general anaesthesia, facial nerve monitoring, difficult-airway preparation, the position, prophylaxis (cefazolin 30 mg/kg, per ASHP/IDSA/SIS/SHEA 2013 for clean surgery leaving an implant), the usual steps of a child's cochlear implant and the haemostatic methods are teaching design. The cardiac review, clotting screen and blood availability come from the report's discussion; her actual results are not recorded. Her parent gives the history and her parents consent. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Text-layer PDF; the numbers were checked against the page images (7 years, over 6 years, 6 months, age 3, age 6, October 2018, 36+2 weeks, 2.9 kg, Apgar 10/10, Table 1 impedances and tNRI, 14 months). The audiogram values appear only in Fig 2 and were not transcribed.
- To verify: The gene is printed 'PTPN1' in the case section and PTPN11 in the discussion; the simulation uses PTPN11.
- To verify: The questionnaire names and abbreviations ('AP' for auditory grading, 'CAP' for speech intelligibility) seem mismatched with common usage (CAP usually denotes Categories of Auditory Performance); the simulation reproduces them as printed.
- Source inconsistency: The rehabilitation assessment is dated 16 August 2011, before she was born (she was 7 in 2019); the date cannot be right and is reproduced with this note.
- Source inconsistency: The audiometry and abstract say profound bilateral sensorineural loss, while the discussion says severe; the simulation uses the audiometry (profound).
- DOI: the source prints `10.3969/j.issn.1672-4933.2024.06.022`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 许木清, 蔡洁青, 张宏征. Noonan综合征人工耳蜗植入患者1例. 中国听力语言康复科学杂志. 2024;22(6):654-658.
2. Kawai M, Tachibana M, Ishida H, Aoki Y, Muroya K, Yamagishi H, et al. Clinical consensus guidelines for the management of Noonan syndrome in Japan. Clin Pediatr Endocrinol. 2026;35(4):319-336.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); Clinical consensus guidelines for the management of Noonan syndrome in Japan (2026); US CDC: pneumococcal vaccine recommendations for people with cochlear implants (page reviewed February 2026).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657962/case.json --strict
npm run cc -- cases verify cmcr-1657962
npm run cc -- exec --case cmcr-1657962 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/044.json`; edit the brief, not this file.
