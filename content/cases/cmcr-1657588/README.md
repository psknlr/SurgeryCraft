# cmcr-1657588: Right-sided abdominal pain when lying on the left, for over a year · 59-year-old woman (SOP case, dataset item 049)

左侧卧位时右侧腹痛1年余

| Case card | Value |
|---|---|
| Setting / facility | An ultra-clean theatre with a C-arm (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | neurosurgery / zh-CN + en |
| SOP module | `spine` — Spine surgery (脊柱手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 049 (`dataset/049_1657588_经后路显微手术切除胸椎神经根束膜囊肿1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a probably symptomatic thoracic perineural cyst from posture-related pain and the MRI, and tell it apart from silent cysts
2. Hold an informed discussion when symptoms are mild but the patient wants surgery, treating only the symptomatic lesion
3. Explain why thoracic levels are localised by imaging, and how lung inflation finds a CSF leak during surgery
4. Take the operation through the WHO checklist and the spine SOP and plan the post-operative checks
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 59-year-old woman admitted on 25 January 2022. Multiple thoracolumbar cysts found at a check-up 2 years ago; for a year, right-sided abdominal pain when lying on her left side, VAS 4, with no discomfort in other positions and no treatment so far. An outpatient thoracic MRI on 24 January reported a 'right thoracic cyst' and she was admitted under thoracic surgery. Chief complaint: Multiple thoracolumbar cysts found 2 years ago; right-sided abdominal pain on lying on the left for more than 1 year.

**History (as the patient gives it).**
- `hpi` — It started a year ago. Whenever I lie on my left side the right side of my tummy hurts, about four out of ten; standing, sitting, lying flat on my back or on my front, it doesn't hurt. I've never had it treated.
- `cysts` — At a check-up two years ago — they said there were several cysts around my spine at chest and waist level, and back then I had no symptoms at all. A few days ago the clinic did an MRI of my chest spine and called it a 'right thoracic cyst', so they admitted me to thoracic surgery.
- `worries` — The pain isn't bad and it doesn't stop me working or living normally. But knowing there are cysts in me weighs on my mind — I want an operation to sort it out.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `trunk-sensation` Test light touch and pinprick over the chest and abdomen: No heightened or reduced superficial sensation over the chest and abdomen.
- `abdominal-reflexes` Abdominal reflexes: Abdominal reflexes present and symmetrical.

**Records (available from the start).**
- `mri-outpatient` Outpatient thoracic spine MRI report (24 January 2022) (useful): Reported as a 'right thoracic cyst' (the full report is not given).
- `mri-contrast` Contrast-enhanced thoracolumbar MRI (essential): Four non-enhancing cystic lesions in the intervertebral foramina: both sides at T10/11 and the right side at T12/L1; the largest, at the right T10/11 foramen, measures about 2.5 × 3.7 × 3.0 cm.

**Diagnosis.** Multiple thoracolumbar perineural (Tarlov) cysts, four in all; the larger cyst in the right T10/11 foramen compresses or pulls on the nerve root when she lies on her left side, causing right-sided abdominal pain; the other three are silent.

**Operation.** Posterior microsurgical partial excision of the wall of the right T10/11 perineural cyst, autologous muscle plugging of the leak and fat–muscle–fibrin glue packing, under general anaesthesia — the right T10/11 foramen.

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
| 13 | The operation | Localise T9–T11 on the C-arm and expose the right T10 transverse process and T10–11 facet | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Drill at the lower edge of right T10 and widen a bone window of about 1.5 × 1.5 cm | WHO Time Out before incision (valid) and Localise T9–T11 on the C-arm and expose the right T10 transverse process and T10–11 facet (valid) | checklist procedure |
| 15 | The operation | Open the fat and fascia, puncture the cyst, let out the CSF and excise part of its wall | WHO Time Out before incision (valid) and Drill at the lower edge of right T10 and widen a bone window of about 1.5 × 1.5 cm (valid) | checklist procedure |
| 16 | The operation | Label and send the specimen (read back aloud) | Open the fat and fascia, puncture the cyst, let out the CSF and excise part of its wall (valid) | checklist other |
| 17 | The operation | Explore along the nerve root under the microscope | WHO Time Out before incision (valid) and Open the fat and fascia, puncture the cyst, let out the CSF and excise part of its wall (valid) | checklist procedure |
| 18 | The operation | Lung inflation by the anaesthetist to show the leak in front of the root | WHO Time Out before incision (valid) and Explore along the nerve root under the microscope (valid) and decision `find-leak` answered | checklist procedure |
| 19 | The operation | Plug the leak with a 0.5 cm cube of autologous muscle and fix it with fibrin glue | WHO Time Out before incision (valid) and Lung inflation by the anaesthetist to show the leak in front of the root (valid) | checklist procedure |
| 20 | The operation | Pack the cavity with a block of muscle and a little fat, gelatin sponge in the gaps, and glue again | WHO Time Out before incision (valid) and Plug the leak with a 0.5 cm cube of autologous muscle and fix it with fibrin glue (valid) | checklist procedure |
| 21 | The operation | A second lung inflation to confirm no CSF leak | WHO Time Out before incision (valid) and Pack the cavity with a block of muscle and a little fat, gelatin sponge in the gaps, and glue again (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and A second lung inflation to confirm no CSF leak (valid) | checklist other |
| 23 | The operation | Close muscle, fascia and skin | WHO Time Out before incision (valid) and A second lung inflation to confirm no CSF leak (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Close muscle, fascia and skin (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `exposure`, `window`, `open-cyst`, `explore`, `valsalva`, `plug`, `pack`, `recheck`, `closure`; the closing count comes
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

- `strip-root` Peel the adherent cyst wall off the nerve root to remove it completely — [Report] The wall was thin and stuck to the inner and front of the root, and the team removed only part of it. [Interpretation] Peeling it off can injure the root and enlarge the dural defect. Partial excision, plugging the leak and packing the cavity is the safer course.
- `close-unchecked` Pack and close without a lung-inflation check because no leak was seen — [Interpretation] Prone, with the fluid drained, a small leak can retract or stop flowing and be missed; left open, the cyst and symptoms tend to return, and a CSF leak with meningitis can follow. [Report] The leak was seen only when the anaesthetist inflated the lungs; after plugging, a second inflation showed no leak before closure.

## Decisions and their keys

- **`diagnosis`** — What is the most likely cause of her right-sided abdominal pain? **Key:** The right T10/11 perineural cyst
- **`plan`** — The pain is mild and does not affect her life, but she strongly wants surgery. What do you do? **Key:** Offer watching; if she insists, treat only that cyst
- **`risk`** — The target is the right T10/11 foramen. How is the level made certain in theatre? **Key:** C-arm localisation, marked before the incision
- **`find-leak`** — The fluid is out and part of the wall removed, but following the root you still cannot see a leak. Next? **Key:** Ask for a lung inflation and watch for CSF
- **`postop`** — From the operation to discharge, what matters? (Select all that apply) **Key:** Watch the wound for leakage and for headache / Check trunk sensation and leg function / Have her lie on her left to retest the pain
- **`evidence`** — What does this one case show? **Key:** One patient was pain-free by phone at 3 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** Before surgery the team judged that, as the pain came only on lying on the left and was not severe, she could be observed and reviewed, but the cysts caused her great distress and she strongly asked for an operation. In January 2022, under general anaesthesia and prone, T9 to T11 were localised on the C-arm; skin and subcutaneous tissue were opened, the right-sided muscles separated and the right T10 transverse process and T10–11 facet exposed; a hole was drilled at the lower edge of the right side of T10 (the exact site is unclearly worded) and widened to a 1.5 × 1.5 cm window; opening the fat and fascia revealed a translucent cyst, whose wall was punctured, releasing clear CSF, and partly excised; following the root showed no leak, the root being adherent to the inner and front wall; when the anaesthetist inflated the lungs, CSF appeared in front of the root, identifying the leak, which was plugged with a 0.5 cm cube of autologous muscle and fibrin glue; the wall being too thin for sleeve reconstruction, a 1.5 × 1.5 × 2 cm block of muscle with a little fat filled the cavity, gelatin sponge the gaps, and fibrin glue fixed it again; a further inflation showed no CSF, and muscle, fascia and skin were closed.
- **Pathology report (as reported).** Benign cyst (H&E, ×400).
- **Post-operative course and follow-up (as reported).** Six hours after the operation she could lie on her left without the right-sided abdominal pain; a CT on day 2 showed a little gas in the packed cavity, and 3D CT showed part of the right T10 lamina removed with normal alignment and joints. She went home at 10 days with the wound well healed. A telephone call at three months found no further right-sided abdominal pain; no further imaging was done.

## What the report does not say

- Past medical and surgical history, medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- Antibiotic prophylaxis, blood loss and VTE prophylaxis are not recorded.
- Whether an abdominal work-up, a diagnostic root block or pain medicines were tried is not recorded in the report.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 049 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the spine surgery module). The positioning supports, antibiotic prophylaxis and VTE prophylaxis are teaching design on the guidance; general anaesthesia, the prone position, C-arm localisation, the operative steps and sizes, the histology and the follow-up are as reported. Past history and medicines are not recorded. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The drilling site is printed with an unclear term ('the lower edge of the right … of T10'); the Figure 1E caption says part of the right T10 lamina is missing in Chinese and the right pedicle in English. The simulation says 'the lower edge of the right side of T10' and cites the post-operative CT.
- Source inconsistency: The history lists 'lying on the left' among the positions without discomfort, contradicting the complaint (pain when lying on the left); the simulation follows the complaint.
- Source inconsistency: The abstract lists a 'nerve root sleeve plasty', while the discussion says the wall was too thin and the sleeve could not be reconstructed; the simulation follows the discussion (no sleeve plasty).
- Source inconsistency: The English abstract says 'right lower abdominal pain', the Chinese 'right-sided abdominal pain'; the simulation follows the Chinese.
- DOI: the source prints `10.13798/j.issn.1009-153X.2024.03.016`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 杨晓勇, 刘小波, 廖进, 张勇, 周杰, 魏厚禄, 等. 经后路显微手术切除胸椎神经根束膜囊肿1例. 中国临床神经外科杂志. 2024;29(3):190-192.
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
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657588/case.json --strict
npm run cc -- cases verify cmcr-1657588
npm run cc -- exec --case cmcr-1657588 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/049.json`; edit the brief, not this file.
