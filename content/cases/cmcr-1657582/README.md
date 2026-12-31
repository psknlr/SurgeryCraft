# cmcr-1657582: Numbness and pain in both legs for a month · 50-year-old man (SOP case, dataset item 051)

双下肢麻木、疼痛1个月

| Case card | Value |
|---|---|
| Setting / facility | A neurosurgical theatre (microscope, navigation); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | neurosurgery / zh-CN + en |
| SOP module | `cranial` — Cranial neurosurgery (颅脑手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 051 (`dataset/051_1657582_3D Slicer三维重建技术辅助手术治疗枕骨大孔区硬脑膜动静脉瘘_附1例报道并文献复习.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise that long cord signal change reaching the medulla may be venous congestion from a dural fistula rather than myelitis, and explain why a complete DSA is needed
2. Judge a dural fistula's aggressiveness from its drainage (cortical and perimedullary veins) and choose treatment
3. Explain how 3D reconstruction helps locate a small deep fistula and plan the approach
4. Take the operation through the WHO checklist and the cranial SOP: disconnect at the fistula and the start of the draining vein, protect the PICA and confirm with ICG
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 50-year-old man admitted on 15 June 2021 with a month of numbness and pain in both legs; he denies any recent head injury and any anticoagulant or antiplatelet treatment. Chief complaint: Numbness and pain in both legs for 1 month.

**History (as the patient gives it).**
- `hpi` — It started a month ago — both legs went numb, and they hurt too. They've been uncomfortable ever since.
- `trauma` — No, I haven't hurt my head recently.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I've never taken blood thinners or antiplatelet medicine like aspirin. Anything else... I couldn't tell you.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `consciousness-pupils` Consciousness and pupils: Alert; pupils equal and round, about 3 mm, reacting briskly to light.
- `neck` Neck stiffness: No neck stiffness.
- `motor` Limb power, tone and pathological signs: Power and tone normal in all four limbs; no pathological signs elicited.

**Records (available from the start).**
- `mri-spine` Spine MRI (essential): Abnormal signal in the cord from the medulla down to C5, thought to be inflammatory myelitis; disc protrusions at C3/4, C4/5 and C5/6; cervical degeneration.
- `mri-contrast` Contrast-enhanced cervical MRI (essential): Abnormal signal in the medulla and cervical cord, consistent with acute myelitis.
- `dsa` Cerebral angiography (DSA) (essential): Both internal carotids, both external carotids and the right vertebral artery are normal. The left vertebral injection shows a dural arteriovenous fistula at the foramen magnum, fed by several branches of the posterior meningeal artery and draining through tortuous, dilated cortical veins over the cerebellum and along the dura into the left transverse sinus, the superior petrosal sinus and the basilar sinus; tortuous anterior and posterior spinal dural veins also drain it. The left posterior inferior cerebellar artery (PICA) runs close to the fistula and is tortuous.
- `slicer-3d` 3D Slicer multimodal reconstruction (useful): Thin-slice head CT, CTA and DSA data imported as DICOM into 3D Slicer: feeding arteries in red, the fistula in pink and the normal PICA in green; the fistula lies in the posterior midline just above the foramen magnum, close to the dura.

**Diagnosis.** A dural arteriovenous fistula at the foramen magnum (fed by several branches of the left posterior meningeal artery, draining through cortical veins into the left transverse, superior petrosal and basilar sinuses and through the anterior and posterior spinal dural veins; classed in the report as Borden III, Cognard V), causing venous congestive myelopathy from the medulla to C5 (first read on MRI as acute myelitis); the C3–C6 disc protrusions and cervical degeneration are incidental.

**Operation.** Microsurgical coagulation and excision of a foramen magnum dural arteriovenous fistula by a posterior midline occipitocervical approach, localised with 3D Slicer reconstruction and checked with intra-operative indocyanine green angiography — the foramen magnum (posterior midline, just above the foramen, close to the dura).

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
| 9 | Theatre: checks and anaesthesia | Prone, head in pins | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Prone, head in pins (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Posterior midline occipitocervical incision | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Expose the foramen magnum, the posterior arch of C1 and the posterior occipital dura | WHO Time Out before incision (valid) and Posterior midline occipitocervical incision (valid) | checklist procedure |
| 15 | The operation | Open the dura from the right under the microscope and show where the fistula pierces it | WHO Time Out before incision (valid) and Expose the foramen magnum, the posterior arch of C1 and the posterior occipital dura (valid) | checklist procedure |
| 16 | The operation | Open the left dura and identify and protect the left PICA | WHO Time Out before incision (valid) and Open the dura from the right under the microscope and show where the fistula pierces it (valid) | checklist procedure |
| 17 | The operation | Free and divide the fine feeders from the posterior meningeal artery | WHO Time Out before incision (valid) and Open the left dura and identify and protect the left PICA (valid) | checklist procedure |
| 18 | The operation | Coagulate and excise the fistula and the origin of the draining vein with bipolar | WHO Time Out before incision (valid) and Free and divide the fine feeders from the posterior meningeal artery (valid) and decision `disconnect` answered | checklist procedure |
| 19 | The operation | Check the start of the draining vein for any other feeder | WHO Time Out before incision (valid) and Coagulate and excise the fistula and the origin of the draining vein with bipolar (valid) | checklist procedure |
| 20 | The operation | Intra-operative ICG angiography to confirm the fistula is gone | WHO Time Out before incision (valid) and Check the start of the draining vein for any other feeder (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Intra-operative ICG angiography to confirm the fistula is gone (valid) | checklist other |
| 22 | The operation | Close the dura and the wound in layers | WHO Time Out before incision (valid) and Intra-operative ICG angiography to confirm the fistula is gone (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Close the dura and the wound in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `exposure`, `right-dura`, `left-dura`, `feeders`, `disconnect`, `explore`, `icg`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** head clamp, microscope and navigation (if planned) checked; expected blood loss and blood, seizure and intracranial pressure risks discussed.
- **Time Out:** side of the lesion confirmed twice (imaging and navigation registration), position and pin fixation, critical structures and expected difficulties stated.
- **Sign Out:** extent of resection recorded and specimens labelled; post-operative neurological checks, intracranial pressure and seizure watch planned.
- **Counted items:** swabs, cottonoids (patties), needles, sharps and instruments
- **Teaching point:** Cranial SOP: the side is confirmed by imaging and navigation together; haemodynamics watched as the pins go in; haemostasis confirmed and counts reconciled before closure; timed neurological assessment afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `steroid-pulse` Give a high-dose steroid pulse for 'acute myelitis' — [Interpretation] The 'myelitis' on MRI is venous congestive oedema from the fistula draining into the veins of the cord; steroids do not treat the cause and delay closing the fistula. In a 2026 systematic review of spinal dural fistulas, about 55 % of the patients in case series got worse neurologically after steroids; the data are retrospective and come mainly from spinal fistulas, not from the foramen magnum. [Report] The scan was read as consistent with acute myelitis; whether he had steroids before admission is not stated.
- `coag-veins` Coagulate the dilated vessels over the cerebellum first — [Interpretation] These are arterialised draining veins; occluding them downstream while the fistula still flows raises venous pressure further and can cause haemorrhage or venous infarction, and the fistula persists. Disconnect at the fistula and the start of the draining vein. [Report] Many tortuous, dilated vessels lay over the cerebellum; the team dealt with the fistula and the start of the draining vein.
- `sacrifice-pica` Coagulate the tortuous artery beside the fistula before identifying it — [Interpretation] Occluding the left PICA by mistake can infarct the lateral medulla and cerebellum. Identify and protect it against the reconstruction (PICA in green) before dealing with the feeders. [Report] The left PICA was tortuous and ran close to the fistula, and was identified and protected first.

## Decisions and their keys

- **`diagnosis`** — What best explains his leg symptoms and the cord signal change from the medulla to C5? **Key:** Cord venous congestion from a foramen magnum dural AV fistula
- **`plan`** — The fistula drains into cortical and perimedullary veins (Borden III, Cognard V); its feeders are fine and tortuous, and the left PICA runs close by. How do you treat it? **Key:** Microsurgical disconnection of the fistula and draining-vein origin
- **`risk`** — The fistula is deep, its feeders fine and tortuous, and the 2D DSA cannot place it accurately against the scalp and bone. What most needs its own plan before surgery? **Key:** Fuse thin CT, CTA and DSA into a 3D model to place the fistula
- **`disconnect`** — The left PICA is identified and protected and the fine feeders divided; tortuous, dilated vessels still cover the cerebellum. Where do you disconnect next? **Key:** Coagulate and excise the fistula and the draining vein's origin
- **`postop`** — From the operation to follow-up, what matters? (Select all that apply) **Key:** Timed checks of alertness, breathing, swallowing and limbs / Watch the wound for a CSF leak / Repeat MRI and DSA at follow-up to confirm closure
- **`evidence`** — What does this one case show? **Key:** One patient: fistula occluded and symptoms eased at 3 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** To plan the approach and locate the fistula precisely, thin-slice head CT, CTA and DSA were reconstructed in 3D Slicer, showing the fistula in the posterior midline above the foramen magnum, close to the dura; a posterior midline occipitocervical approach was chosen, exposing the foramen magnum, the posterior arch of C1 and the posterior occipital dura. As the main feeder was the left posterior meningeal artery, the dura was entered on the right under the microscope and the opening extended upwards to show where the fistula passed through the dura; the left dura was then opened, showing many tortuous dilated vessels over the cerebellum, and the left PICA was identified and protected; the fine feeders from the posterior meningeal artery were freed and divided, and the fistula and the start of the draining vein coagulated with bipolar and excised; no other feeder was found at the start of the draining vein; intra-operative indocyanine green angiography confirmed the fistula was gone.
- **Post-operative course and follow-up (as reported).** At three months the numbness and pain in both legs had eased; MRI showed the brainstem and cord oedema gone, and DSA showed the fistula completely closed.

## What the report does not say

- Past medical and surgical history, allergies, fasting time, family history and smoking or alcohol are not recorded; of his medicines, the report records only that he takes no anticoagulant or antiplatelet drug.
- The sensory findings in the legs and his bladder and bowel function are not recorded.
- The anaesthetic, position, antibiotic prophylaxis, blood loss and VTE prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 051 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cranial neurosurgery module). General anaesthesia, the prone position in pins, antibiotic prophylaxis, the dural and wound closure and VTE prophylaxis are teaching design on the guidance; the 3D Slicer reconstruction, the posterior midline occipitocervical approach, opening the dura right then left, protecting the left PICA, coagulating and excising the fistula and the draining-vein origin, the ICG check and the follow-up are as reported. The anaesthetic, position and closure are not recorded. The cranial module is kept: the operation is intradural at the foramen magnum, a suboccipital (craniocervical) craniotomy. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: 'Entered on the right dura, then extended to the top (顶部)' is read as extending upwards (cranially).
- To verify: The reference and guideline entry come from the article's reference [10] (Lee SK et al., 2017); PubMed lists the Standard and Guidelines Committee of the Society of NeuroInterventional Surgery as its group author; only the record was checked, not the full text.
- Source inconsistency: The operative text prints the feeder as the 'posterior dural artery', everywhere else the 'posterior meningeal artery'; the simulation uses posterior meningeal artery.
- Source inconsistency: The ethics statement gives an approval date of 7 April 2024, after the article was received (4 June 2023) and revised (20 October 2023).
- DOI: `10.13798/j.issn.1009-153X.2024.02.005` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 崔昊, 王奎重, 王小刚, 徐广振, 王伯栋, 朱伟杰. 3D Slicer三维重建技术辅助手术治疗枕骨大孔区硬脑膜动静脉瘘：附1例报道并文献复习. 中国临床神经外科杂志. 2024;29(2):84-87. doi:10.13798/j.issn.1009-153X.2024.02.005
2. Lee SK, Hetts SW, Halbach V, terBrugge K, Ansari SA, Albani B, et al. Standard and guidelines: intracranial dural arteriovenous shunts. J Neurointerv Surg. 2017;9(5):516-523.
3. Qedair J, Sankarappan K, Mirahmadi Eraghi M, Gersey ZC, Agarwal P, Anand SK, et al. Dural arteriovenous fistulas at the craniocervical junction: a systematic review and meta-analysis. Neurosurg Rev. 2024;47(1):812.
4. Palermo M, Trevisi G, Olivi A, Doglietto F, Albanese A, Sturiale CL. Effects of corticosteroid pretreatment in patients with spinal dural arteriovenous fistula. Eur Spine J. 2026 (published online July 2026).
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); Standard and guidelines: intracranial dural arteriovenous shunts (J Neurointerv Surg, 2017).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657582/case.json --strict
npm run cc -- cases verify cmcr-1657582
npm run cc -- exec --case cmcr-1657582 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/051.json`; edit the brief, not this file.
