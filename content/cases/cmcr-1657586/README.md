# cmcr-1657586: Two years of worsening numb, weak limbs, and a fall 4 hours ago · 55-year-old man (SOP case, dataset item 050)

四肢麻木乏力2年余，跌倒后多处疼痛4小时

| Case card | Value |
|---|---|
| Setting / facility | An ultra-clean theatre with a C-arm (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | neurosurgery / zh-CN + en |
| SOP module | `spine` — Spine surgery (脊柱手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 050 (`dataset/050_1657586_经后正中小切口极外侧入路手术切除高位颈椎管哑铃形肿瘤_附1例报道并文献复习.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a high cervical dumbbell tumour from progressive sensory and motor loss in all four limbs, sphincter disturbance and the MRI, and tell it apart from injury in the fall
2. Discuss the operation in the light of the patient's concern about cost: a two-incision route that keeps the facet and needs no fixation
3. Plan intubation and prone positioning (neck neutral) for a patient with a compressed upper cervical cord
4. Take the operation through the WHO checklist and the spine SOP, and explain why a tumour around the vertebral artery must not be pulled out whole
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 55-year-old man admitted as an emergency on 26 November 2020. Numbness and weakness of all four limbs, worsening for more than 2 years, with occasional incontinence of urine and faeces; he fell a little over 4 hours ago and is dizzy with pain in many places. Chief complaint: Numbness and weakness of all four limbs, worsening over more than 2 years; pain in many places after a fall more than 4 hours ago.

**History (as the patient gives it).**
- `hpi` — It started over two years ago with numbness and weakness down my left side, arm and leg. It's got steadily worse — now all four limbs are numb and weak, I can barely move my hands, and my legs are feeble.
- `fall` — I fell a bit over four hours ago. Since then my head's been swimming and I hurt in several places, so I came straight to the emergency department.
- `sphincter` — Sometimes I can't hold my water or my bowels.
- `previous` — Two years ago, at another hospital. They said there was a dumbbell-shaped growth in the canal of my neck bones and advised an operation. It cost too much, so I didn't have it.
- `cost` — Mostly the money. The doctor said the usual operation means cutting away part of a joint in the neck and then fixing it with screws — it costs too much, we can't afford it. Is there a way without the screws?
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `consciousness` Level of consciousness: Alert.
- `power` Power and tone in all four limbs: Power: right arm grade 1, right leg about grade 3; left arm grade 1, left leg grade 3. Tone normal in all four limbs.
- `sensation` Sensory examination: Deep and superficial sensation reduced below the neck; pain, temperature and touch reduced on the left side of the body.
- `reflexes` Reflexes and pathological signs: Abdominal and anal reflexes reduced; no ankle or knee clonus; pathological signs negative.

**Records (available from the start).**
- `mri-contrast` Contrast-enhanced cervical spine MRI (essential): A markedly enhancing mass on the left at C2–3, running from inside the spinal canal out through the foramen; the cord at that level is compressed and oedematous; the tumour encircles the left vertebral artery; a neurogenic tumour is most likely.
- `ct-3d` Cervical spine CT with 3D reconstruction (essential): Partial bone destruction of the left side of the C2–3 vertebral bodies and posterior arch (the figure caption says pedicle).

**Diagnosis.** A left C2–3 dumbbell tumour running through the foramen from inside to outside the spinal canal, a neurogenic tumour on imaging (no histology is reported): it encircles the left vertebral artery, compresses the cord and makes it oedematous, and has partly destroyed the left side of the C2–3 bodies and arch; high cervical cord compression explains the sensory and motor loss in all four limbs and the sphincter disturbance; he fell before admission.

**Operation.** Microsurgical removal of the C2–3 dumbbell tumour through two small left posterior incisions (2 cm and 10 cm from the midline) by an extreme lateral approach, prone, keeping the left C2/3 facet joint and without fixation — the left side of C2–3 (inside the canal, in the foramen and outside it).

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
| 9 | Theatre: checks and anaesthesia | Prone | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Prone (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Localise C2–3 on the C-arm and mark the two small left incisions | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Expose the left C2–3 laminae through the incision 2 cm from the midline | WHO Time Out before incision (valid) and Localise C2–3 on the C-arm and mark the two small left incisions (valid) | checklist procedure |
| 15 | The operation | Remove part of the left C2/3 laminae, keeping the facet joint | WHO Time Out before incision (valid) and Expose the left C2–3 laminae through the incision 2 cm from the midline (valid) | checklist procedure |
| 16 | The operation | Remove the tumour inside the canal under the microscope | WHO Time Out before incision (valid) and Remove part of the left C2/3 laminae, keeping the facet joint (valid) | checklist procedure |
| 17 | The operation | Place a 1.4 cm working tube through the incision 10 cm from the midline | WHO Time Out before incision (valid) and Remove the tumour inside the canal under the microscope (valid) | checklist procedure |
| 18 | The operation | Remove the tumour outside the canal through the tube | WHO Time Out before incision (valid) and Place a 1.4 cm working tube through the incision 10 cm from the midline (valid) | checklist procedure |
| 19 | The operation | Meet from inside and outside and remove the tumour in the foramen | WHO Time Out before incision (valid) and Remove the tumour outside the canal through the tube (valid) and decision `foramen` answered | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Meet from inside and outside and remove the tumour in the foramen (valid) | checklist other |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Meet from inside and outside and remove the tumour in the foramen (valid) | checklist other |
| 22 | The operation | Secure haemostasis and close both incisions | WHO Time Out before incision (valid) and Meet from inside and outside and remove the tumour in the foramen (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Secure haemostasis and close both incisions (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `mark`, `medial-exposure`, `laminotomy`, `intraspinal`, `lateral-channel`, `extraspinal`, `meet`, `closure`; the closing count comes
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

- `facetectomy` Take down the left C2/3 facet joint to see the foramen — [Interpretation] Removing a facet high in the neck weakens it, and his vertebral bodies and arch are already partly destroyed, so fixation would often be needed, which he has declined on cost. [Report] The lateral tube and the canal route met in the foramen, keeping the facet and the posterior tension band.
- `traction-va` Pull the extraspinal tumour off the vertebral artery in one piece — [Report] The tumour encircles the left vertebral artery. [Interpretation] Pulling it out whole can tear the artery, with major bleeding or a posterior-circulation stroke, and drags on the root and the compressed cord. Find the artery with the Doppler first, then remove the tumour piece by piece; if the last scrap is stuck fast to the arterial wall, leave it and follow it up rather than tear the vessel.

## Decisions and their keys

- **`diagnosis`** — What best explains the numbness and weakness in all four limbs? **Key:** A left C2–3 dumbbell tumour compressing the cord
- **`plan`** — The usual complete removal means resecting the left C2/3 facet and fixing the spine, which he has again refused on cost. What do you offer? **Key:** Two small left incisions meeting in the foramen; facet kept
- **`risk`** — His cord is badly compressed at C2–3. Beyond the routine, what most needs its own plan? **Key:** Keep the neck neutral for intubation and turning prone
- **`foramen`** — The parts inside and outside the canal are out; only the foraminal part is left, hidden behind the left C2/3 facet. How do you finish? **Key:** Work from both corridors to meet in the foramen
- **`postop`** — From the operation to discharge, what matters? (Select all that apply) **Key:** Check limb power, sensation and sphincters on waking and regularly / Watch the wounds for infection and CSF leak / A collar, then flexion–extension films at follow-up
- **`evidence`** — What does this one case show? **Key:** One patient, recurrence-free and stable at 14 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** Before surgery the team judged that the conventional operation would need the facet removed for complete resection, destabilising the spine and requiring fixation at extra cost, which the patient again refused. To keep the cost down they tried an approach without fixation: prone, by small posterior incisions and an extreme lateral approach — the tumour in the canal was removed through a left incision 2 cm from the midline and 4 cm long, the tumour outside the canal through a 1.4 cm tube placed through a left incision 10 cm from the midline and 2 cm long, and the two routes finally met to remove the rest; the left C2/3 facet was kept and the posterior tension band disturbed as little as possible. The tumour was removed completely.
- **Post-operative course and follow-up (as reported).** On day 1 the contrast MRI showed complete removal and the 3D CT showed most of the bone preserved; there was no wound infection or CSF leak. At one week sensation had returned in all four limbs, power was grade 4 and he could get up and walk with help; he wore a collar for three months. At 14 months power was normal and he managed his daily activities; the contrast MRI showed no recurrence and flexion–extension films showed a stable neck.

## What the report does not say

- Past medical and surgical history, medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- How exactly he fell (whether he hit his head, whether he lost consciousness) is not recorded.
- The anaesthetic, neuromonitoring, antibiotic prophylaxis, blood loss, histology and VTE prophylaxis are not recorded.
- His power before the fall, any head injury assessment, imaging of the vertebral arteries, the date of the operation, and extubation or intensive care afterwards are not recorded in the report.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 050 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the spine surgery module). General anaesthesia (videolaryngoscope, neck neutral), C-arm localisation, the head-holder and supports, antibiotic prophylaxis and VTE prophylaxis are teaching design on the guidance; the prone position, the site and length of both incisions, the 1.4 cm tube, the meeting of the two routes, keeping the facet without fixation, and the follow-up are as reported. The histology, anaesthetic and neuromonitoring are not recorded. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Site of bone destruction: the text says 'vertebral body and arch', while the Figure 1A captions in both languages say 'pedicle'; the simulation says arch and mentions the caption.
- To verify: Imaging suggested a neurogenic tumour, but no histology appears anywhere in the article; the simulation names no tumour type.
- Source inconsistency: The title and abstract speak of a 'posterior midline small incision', while the text and Fig 1C describe two left paramedian incisions, 2 cm and 10 cm from the midline; the simulation follows the text.
- Source inconsistency: The English abstract calls it an 'intra- and extra-medullary lesion', the Chinese an intra- and extraspinal (canal) communicating mass; the simulation follows the Chinese.
- Source inconsistency: The text cites 'Fig 2A, 2B' and 'Fig 3A–E', but the article has only Figure 1 (A–K).
- DOI: the source prints `10.13798/j.issn.1009-153X.2024.03.007`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 汪棋笙, 侯黎明, 唐清明, 李华国, 徐辉, 韩晋, 等. 经后正中小切口极外侧入路手术切除高位颈椎管哑铃形肿瘤：附1例报道并文献复习. 中国临床神经外科杂志. 2024;29(3):157-160.
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).
9. American Society of Anesthesiologists Task Force on Perioperative Visual Loss, North American Neuro-Ophthalmology Society, Society for Neuroscience in Anesthesiology and Critical Care. Practice advisory for perioperative visual loss associated with spine surgery 2019. Anesthesiology. 2019;130(1):12-30.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); NASS 'Sign, Mark & X-ray' (SMaX) checklist for wrong-site spine surgery prevention; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ASA Practice Advisory for Perioperative Visual Loss Associated with Spine Surgery (2019).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657586/case.json --strict
npm run cc -- cases verify cmcr-1657586
npm run cc -- exec --case cmcr-1657586 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/050.json`; edit the brief, not this file.
