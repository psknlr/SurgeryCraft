# cmcr-1654965: Neck and shoulder pain with a weak right arm · 32-year-old man (SOP case, dataset item 109)

颈肩部疼痛伴右上肢无力

| Case card | Value |
|---|---|
| Setting / facility | An ultra-clean theatre with a C-arm (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `spine` — Spine surgery (脊柱手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 109 (`dataset/109_1654965_颈椎前路椎体次全切除融合术治疗年轻型后纵韧带骨化继发脊髓型颈椎病1例并文献回顾.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise myelopathy from OPLL by the pathological sign, the power and the CT and MRI, and tell it from radiculopathy alone
2. Explain from the extent of ossification and the cervical curve why an anterior corpectomy and fusion was chosen
3. Take the operation through the WHO checklist and the spine SOP — neutral neck, fluoroscopic level check, neuromonitoring, safe handling of the ossification and counts
4. Set the early priorities after anterior neck surgery: neurology, neck haematoma and airway, swallowing and voice

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 32-year-old man admitted electively, walked onto the ward. Aching neck and shoulder pain spreading into the right arm, which is weak. Chief complaint: Neck and shoulder pain with weakness of the right arm.

**History (as the patient gives it).**
- `hpi` — My neck and shoulders hurt — an aching, heavy pain — and it runs down into my right arm. The right arm is weak, and it's got thinner than the left. Exactly how long it's been I can't say.
- `pattern` — It's worse after a long time bent over a desk, and resting doesn't really help — it just keeps on. I can still turn my neck all right.
- `sphincter` — Bladder and bowels are normal. I'm eating and sleeping all right.
- `conservative` — I've tried the treatments without surgery and they didn't work — the arm's as weak as ever. I can't remember exactly what they were.
- `occupation` — I work making distiller's yeast — eight years now. All day I'm turning the yeast, so my neck is always bending down and back up.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — No one in my family has had anything like this.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General appearance and gait: Alert and well in himself; walked onto the ward unaided.
- `neck` Examine the neck: curve, muscles and tenderness: The cervical lordosis is reduced, with no obvious scoliosis; the paraspinal muscles are tense, and every spinous process and the paraspinal area are tender, the pain spreading to the right neck and shoulder.
- `power` Test limb power and look for wasting: Wasting of the right arm; power grade 3- in every muscle group of the right arm, grade 4 in the right leg, normal in the left arm and leg.
- `sensation` Test sensation: Deep and superficial sensation slightly reduced in the right arm.
- `reflexes` Test the reflexes and pathological signs: Right Hoffmann's sign positive; biceps, triceps, brachioradialis, ankle and knee jerks not obviously increased or reduced on either side; no ankle clonus and Babinski negative on both sides; physiological reflexes present.
- `provocation` Provocative neck tests: flexion-rotation, brachial plexus tension and vertebral artery tests: Flexion-rotation test equivocal (±), right brachial plexus tension test positive, vertebral artery torsion test negative.

**Records (available from the start).**
- `cspine-xray` Cervical spine radiographs, including open-mouth, lateral and flexion–extension views (report) (essential): Open-mouth view: no obvious abnormality; reduced range on extension. Lateral and flexion–extension views: a block-like calcified shadow along the posterior longitudinal ligament and a straightened lordosis — possible OPLL.
- `cspine-ct` Cervical spine CT (report) (essential): Cervical degeneration; central disc protrusions at C2–4 and right paracentral protrusions at C4–7. Sagittal: ossification of the posterior longitudinal ligament (OPLL) from C4 to C7 with a narrow canal; axial: the ossification measures 7.2 mm and 10.5 mm anteroposteriorly at C4/5 and C5/6, narrowing the canal by 60 % and 70 %.
- `cspine-mri` Cervical spine MRI (report) (essential): Cervical degeneration; mild marrow oedema at the lower endplate of C5 and upper endplate of C6; central disc protrusions at C2/3 and C3/4, right posterior protrusions at C4/5, C5/6 and C6/7 with right foraminal and canal narrowing of varying degree; a band of low signal in front of the canal from C4 to C7 with clear cord compression and possible cord degeneration at C4–5.
- `ecg` Resting ECG (useful): Sinus rhythm with sinus bradycardia and sinus arrhythmia; T-wave changes (flat T waves in V5 and V6).
- `scores` Pre-operative pain score and neurological grade (useful): Pre-operative visual analogue scale (VAS) 7; spinal cord injury Frankel grade C.

**Diagnosis.** Cervical spondylotic myelopathy secondary to multilevel (C4–C7) ossification of the posterior longitudinal ligament in a young man, spinal cord injury Frankel grade C; cervical canal stenosis; loss of lordosis (kyphotic deformity); wasting of the right arm.

**Operation.** Anterior C5 corpectomy, titanium cage interbody graft fusion, anterior plate fixation and correction of the cervical kyphosis (ACCF) — the anterior cervical spine, C4–C6 (the C5 body), through a right anterior transverse neck incision.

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
| 9 | Theatre: checks and anaesthesia | Supine with a soft pillow under the neck | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with a soft pillow under the neck (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | A 6 cm right transverse incision at the level of the laryngeal prominence; divide platysma vertically | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Undermine beneath platysma and reach the front of the spine between the carotid sheath and the visceral column | WHO Time Out before incision (valid) and A 6 cm right transverse incision at the level of the laryngeal prominence; divide platysma vertically (valid) | checklist procedure |
| 15 | The operation | Needle in the C4/5 disc and C-arm confirmation of the level | WHO Time Out before incision (valid) and Undermine beneath platysma and reach the front of the spine between the carotid sheath and the visceral column (valid) | checklist procedure |
| 16 | The operation | Fit the distractor and clear the C4/5 and C5/6 discs and posterior osteophytes | WHO Time Out before incision (valid) and Needle in the C4/5 disc and C-arm confirmation of the level (valid) | checklist procedure |
| 17 | The operation | Remove part of the C5 body with the ultrasonic bone scalpel, rongeur and curette | WHO Time Out before incision (valid) and Fit the distractor and clear the C4/5 and C5/6 discs and posterior osteophytes (valid) | checklist procedure |
| 18 | The operation | Burr away the ossified posterior longitudinal ligament at these levels; gelatin sponge for haemostasis | WHO Time Out before incision (valid) and Remove part of the C5 body with the ultrasonic bone scalpel, rongeur and curette (valid) and decision `opll` answered | checklist procedure |
| 19 | The operation | Measure C4–C6, insert a titanium cage packed with autograft and check it on the C-arm | WHO Time Out before incision (valid) and Burr away the ossified posterior longitudinal ligament at these levels; gelatin sponge for haemostasis (valid) | checklist procedure |
| 20 | The operation | Anterior plate and screws, with a second C-arm check of the implants | WHO Time Out before incision (valid) and Measure C4–C6, insert a titanium cage packed with autograft and check it on the C-arm (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Anterior plate and screws, with a second C-arm check of the implants (valid) | checklist other |
| 22 | The operation | Copious saline irrigation, diathermy haemostasis, one drain and layered closure | WHO Time Out before incision (valid) and Anterior plate and screws, with a second C-arm check of the implants (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Copious saline irrigation, diathermy haemostasis, one drain and layered closure (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `approach`, `level-check`, `discectomy`, `corpectomy`, `opll-removal`, `cage`, `plate`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** prone or head-fixation equipment and padding, neuromonitoring if planned (with an anaesthetic compatible with it), fluoroscopy and instrumentation ready; expected blood loss and cross-matched blood discussed.
- **Time Out:** level and side: imaging displayed, the level localised by fluoroscopy before incision ('sign, mark and X-ray'); neuromonitoring baselines obtained where used; in the prone position the eyes free of pressure and the head level with or above the heart, and recorded.
- **Sign Out:** the operated level matches the record and implant position is confirmed by fluoroscopy; limb neurology checked as soon as the patient wakes.
- **Counted items:** swabs, cottonoids (patties), needles, sharps and instruments
- **Teaching point:** Spine SOP: the wrong level is spine surgery's typical wrong-site error — the level is confirmed by fluoroscopy before the incision and again before decompression or instrumentation; prone positioning protects the eyes, face and abdomen (no pressure on the globes, the head level with or above the heart, and blood pressure and haemoglobin kept up in long, bloody operations against perioperative visual loss); neurology is assessed as soon as possible after the operation.
- **Colleagues correct:** The spinal level can be found by palpation alone, without imaging.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `peel-opll` Tear the ossified ligament off the dura with a rongeur — [Interpretation] The ossification is hard and often stuck to the dura: tearing it off rips the dura with a CSF leak and can injure the already compressed cord. Thin it layer by layer with the burr; where it is densely adherent, let it float rather than force it out. [Report] The ossified part was burred away, and the discussion also warns that forcing off a densely adherent mass is dangerous.
- `hyperextend-neck` Put a big roll under the shoulders and extend the neck hard for exposure and intubation — [Report] The canal is 60–70 % narrowed and the cord clearly compressed; only a soft pillow went under the neck. [Interpretation] Hyperextension squeezes the cord further and can cause quadriplegia. Keep the neck neutral for intubation and positioning, with no more than that slight support.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Cervical myelopathy from multilevel OPLL
- **`plan`** — Which operation do you choose? **Key:** Anterior C5 corpectomy with cage fusion and a plate
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Protect the compressed cord: neutral neck, neuromonitoring baselines
- **`opll`** — Part of C5 is out and the hard ossified ligament lies behind it. How do you deal with it? **Key:** Burr it thin layer by layer; let it float if stuck to the dura
- **`postop`** — In the first hours after the operation, what are the priorities? (Select all that apply) **Key:** Check power and sensation in all four limbs on waking / Watch neck swelling, the drain and breathing for a haematoma on the airway / Ask about swallowing and listen for hoarseness
- **`evidence`** — What does this one case show? **Key:** After ACCF his pain and power improved over 4 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** Under general anaesthesia: anterior C5 corpectomy, titanium cage interbody graft fusion, anterior plate fixation and correction of the kyphosis. Supine with a soft pillow under the neck; a 6 cm right transverse incision at the level of the laryngeal prominence, platysma divided vertically and undermined, the spine reached between the carotid and visceral sheaths through the prevertebral fascia; a blunted needle in C4/5 and the C-arm confirmed the level. With the distractor open, anterior osteophytes were removed and the C4/5 and C5/6 discs and posterior osteophytes curetted; part of C5 was removed with the ultrasonic bone scalpel, rongeur and curettes and the ossified ligament burred away, with gelatin sponge for haemostasis. C4–C6 was measured, a cage packed with autograft inserted — stable and well placed on the C-arm — and an anterior plate and screws fixed, the implants checked again on the C-arm. Saline washout, diathermy, layered closure, one drain. Blood loss about 30 mL; neuromonitoring unchanged throughout.
- **Post-operative course and follow-up (as reported).** His symptoms improved markedly: right arm power grade 4 in every group, right leg grade 5, the sensory loss in the right arm better; right brachial plexus tension test and Hoffmann's sign now negative. VAS 3 after surgery and 2 at 4 months — an overall improvement of 80 %. Post-operative CT showed the OPLL completely removed and MRI a larger canal with the cord and roots decompressed.

## What the report does not say

- Past illnesses, previous operations, medicines, allergies, fasting time and smoking or alcohol are not recorded in the report.
- How long the symptoms had lasted, the conservative treatment, vital-sign values and antibiotic use are not recorded.
- Whether the CT showed ossified dura, whether the dura was torn, and how his airway, swallowing and voice were afterwards are not recorded in the report.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 109 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the spine surgery module). The airway technique and antibiotic prophylaxis are teaching design on the guidance; the position, level imaging, neuromonitoring and operative steps follow the report. The ECG records sinus bradycardia, so the simulated monitor heart rate is set at 58/min (simulated value) to match. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: No DOI is printed; the pages are 155–159 and 168 (the article jumps pages).
- Source inconsistency: The examination records a positive right Hoffmann's sign and, in the same passage, 'pathological reflexes not elicited'; the simulation gives the specific signs (Hoffmann positive, Babinski and clonus negative) and leaves out the blanket statement.
- Source inconsistency: CT gives 60 % and 70 % canal narrowing at C4/5 and C5/6, while the discussion says the cord was 75 % compressed; the OPLL spans C4–C7 (three levels) yet the operation records only a C5 corpectomy (C4–C6), without saying how C6/7 was managed, while the post-operative CT is reported to show the OPLL completely removed.
- Source inconsistency: The report grades the cord injury Frankel C, yet he walked onto the ward with grade 4 power in the right leg and normal power on the left, which by the Frankel definitions fits grade D (useful motor function kept) better; the simulation keeps the report's grade.
- Source inconsistency: The case section and Figure 1 give OPLL from C4 to C7 (three levels), while the end of the discussion says C4 to C6; the indications say the canal is narrowed 'by more than 50 %' at its tightest, which also differs from the 60 % and 70 % on CT and the 75 % in the discussion.
- DOI: none printed in the source.

## References

1. 张念, 陈在飞, 刘燕, 任潇, 蔡旋. 颈椎前路椎体次全切除融合术治疗年轻型后纵韧带骨化继发脊髓型颈椎病1例并文献回顾. 中国当代医药. 2024;31(25):155-159,168.
2. Fehlings MG, Tetreault LA, Riew KD, et al. A clinical practice guideline for the management of patients with degenerative cervical myelopathy: recommendations for patients with mild, moderate, and severe disease and nonmyelopathic patients with evidence of cord compression. Global Spine J. 2017;7(3 Suppl):70S-83S.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).
10. American Society of Anesthesiologists Task Force on Perioperative Visual Loss, North American Neuro-Ophthalmology Society, Society for Neuroscience in Anesthesiology and Critical Care. Practice advisory for perioperative visual loss associated with spine surgery 2019. Anesthesiology. 2019;130(1):12-30.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); NASS 'Sign, Mark & X-ray' (SMaX) checklist for wrong-site spine surgery prevention; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ASA Practice Advisory for Perioperative Visual Loss Associated with Spine Surgery (2019); AO Spine/CSRS clinical practice guideline for degenerative cervical myelopathy (2017).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654965/case.json --strict
npm run cc -- cases verify cmcr-1654965
npm run cc -- exec --case cmcr-1654965 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/109.json`; edit the brief, not this file.
