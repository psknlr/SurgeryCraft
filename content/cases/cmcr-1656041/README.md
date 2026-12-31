# cmcr-1656041: Poor sight in both eyes since childhood, worse for three years · 59-year-old man (SOP case, dataset item 084)

双眼自幼视力差，近3年加重

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre with an ophthalmic microscope; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 40 minutes |
| Specialty / languages | ophthalmology / zh-CN + en |
| SOP module | `ophthalmic` — Ophthalmic surgery (眼科手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 084 (`dataset/084_1656041_双眼先天性眼球震颤及葡萄膜缺损合并白内障手术治疗1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Pick out the risk factors of a complex cataract from acuity, eye movements, slit lamp and biometry
2. Use the first eye's course to choose the anaesthetic for the second and prepare for lax zonules
3. Confirm the operative eye under the WHO checklist and ophthalmic SOP, and check the lens against that eye's own biometry, at the Time Out and before insertion
4. Watch the cornea and lens after surgery, and arrange detachment follow-up for a coloboma eye with high myopia
5. State what a comparison of one patient's two eyes can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 59-year-old man for elective surgery. Poor sight in both eyes since childhood, worse over three years; the left eye had cataract surgery under local anaesthesia in November 2023, and he is here for the right eye. Chief complaint: Poor sight in both eyes since childhood, falling further and steadily worse over three years.

**History (as the patient gives it).**
- `hpi` — I've never seen well with either eye, since I was little — and these last three years it's got worse and worse.
- `pmh` — I've always been healthy.
- `psh` — Last month they did the cataract in my left eye under a local and put in a lens implant. My eye kept shaking and I couldn't hold it still; afterwards they said the cornea was swollen. Before that I'd never injured my eyes or had an eye operation.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — My parents weren't related, and nothing runs in the family.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `acuity` Check visual acuity: Right eye: counting fingers close to the face. (Left eye before its operation: hand movements close to the face.)
- `nystagmus` Watch the eye movements: Horizontal nystagmus in both eyes.
- `slit-lamp` Slit-lamp examination of the right anterior segment: Right eye: small cornea, 9.5 mm horizontally; shallow anterior chamber, 1.57 mm centrally; a partial inferior iris defect with an inverted-pear pupil and ectropion of the pupil margin; direct and consensual light reflexes present; lens opacity C1N5P1; the fundus cannot be seen.
- `iop` Measure the intraocular pressure: Right 19 mmHg (left 18 mmHg before its operation).

**Records (available from the start).**
- `biometry` Ocular biometry (axial length, chamber depth, corneal diameter) (essential): Axial length: right 27.91 mm, left 27.49 mm. Central anterior chamber depth: right 1.57 mm, left 1.73 mm. Horizontal corneal diameter 9.5 mm. (Keratometry and the lens model and power are not given in the report.)
- `left-eye-record` Left-eye cataract operation record (November 2023) (essential): November 2023: left phacoemulsification with primary lens implantation under local anaesthesia. Nystagmus during the operation, poor cooperation and difficult phacoemulsification; the zonules were found lax with the lens partly dislocated forwards; marked corneal oedema afterwards.

**Diagnosis.** (1) Bilateral age-related (nuclear) cataract; (2) bilateral nystagmus; (3) congenital iris and choroidal coloboma, right eye; (4) congenital choroidal coloboma, left eye; (5) bilateral high myopia; (6) bilateral narrow anterior chamber angles; (7) bilateral microcornea. The left eye was operated on in November 2023; this operation is on the right.

**Operation.** Right phacoemulsification and lens implantation under general anaesthesia — the right eye.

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
| 9 | Theatre: checks and anaesthesia | Supine, head steadied on a ring | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Povidone-iodine to the right periocular skin and conjunctival sac, drape and adhesive film | Supine, head steadied on a ring (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Povidone-iodine to the right periocular skin and conjunctival sac, drape and adhesive film (valid) | checklist consult |
| 12 | The operation | Clear corneal main incision and side port | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Fill and deepen the chamber with viscoelastic | WHO Time Out before incision (valid) and Clear corneal main incision and side port (valid) | checklist procedure |
| 14 | The operation | Continuous curvilinear capsulorhexis | WHO Time Out before incision (valid) and Fill and deepen the chamber with viscoelastic (valid) | checklist procedure |
| 15 | The operation | Hydrodissection | WHO Time Out before incision (valid) and Continuous curvilinear capsulorhexis (valid) | checklist procedure |
| 16 | The operation | Emulsify the hard nucleus with low energy | WHO Time Out before incision (valid) and Hydrodissection (valid) and decision `zonules` answered | checklist procedure |
| 17 | The operation | Irrigate and aspirate the cortex | WHO Time Out before incision (valid) and Emulsify the hard nucleus with low energy (valid) | checklist procedure |
| 18 | The operation | Read back the lens and implant it in the bag | WHO Time Out before incision (valid) and Irrigate and aspirate the cortex (valid) | checklist procedure |
| 19 | The operation | Remove the viscoelastic and give an intracameral antibiotic | WHO Time Out before incision (valid) and Read back the lens and implant it in the bag (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Remove the viscoelastic and give an intracameral antibiotic (valid) | checklist other |
| 21 | The operation | Hydrate the wounds and check the chamber and pressure | WHO Time Out before incision (valid) and Remove the viscoelastic and give an intracameral antibiotic (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Hydrate the wounds and check the chamber and pressure (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `viscoelastic`, `capsulorhexis`, `hydrodissection`, `phaco`, `aspiration`, `iol`, `ovd-removal`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** operative eye (marked above the brow), intraocular lens model and biometry, anaesthetic technique (topical, regional or general) checked.
- **Time Out:** the eye, the procedure, the lens model and power against the biometry sheet, special risks (nystagmus, coloboma, shallow chamber) confirmed.
- **Sign Out:** the implanted lens matches the record, intraocular pressure and wound seal; post-operative drops and next-day review.
- **Counted items:** needles, sharps, cotton pellets or swabs and instruments
- **Teaching point:** Cataract SOP: the wrong lens is a well-known preventable error in cataract surgery — the model and power are checked against the biometry sheet at the Time Out and read back again before insertion; the operative eye's mark stays visible after draping.
- **Colleagues correct:** The lens power can be estimated without the biometry sheet.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `wrong-eye-lens` Implant the right eye's lens from the left eye's sheet or power — [Interpretation] Using the other eye's data is a preventable lens error, and in a high myope small differences can give large refractive errors. The model and power come from the right eye's own sheet, read back at the Time Out and again before insertion. [Report] The eyes differ in axial length (right 27.91 mm, left 27.49 mm); the lens model and power are not recorded.
- `high-energy` Turn up the phaco power and chop fast to get it over with — [Interpretation] Small cornea, shallow chamber, hard nucleus: high energy and rough handling can burn the wound and damage the endothelium, and force on lax zonules can dislocate the lens into the vitreous. [Report] The left cornea swelled badly after its operation; the authors advise keeping phaco time and energy down and handling gently, and warn that the lens may dislocate completely or drop into the vitreous.

## Decisions and their keys

- **`diagnosis`** — How do you sum up the right eye? **Key:** Nuclear cataract with nystagmus, coloboma, microcornea, a shallow chamber and high myopia
- **`plan`** — How will you operate on the right eye? **Key:** Phacoemulsification with primary lens implantation under general anaesthesia
- **`risk`** — What else must be ready for the right eye? (Select all that apply) **Key:** Choose the lens from the right eye's own biometry (27.91 mm) and check it / Prepare for lax zonules: capsular tension ring and anterior vitrectomy available / Intravenous mannitol beforehand to shrink the vitreous and deepen the chamber / The fundus is hidden: an ocular B-scan to rule out a detachment
- **`zonules`** — The right zonules are lax, the lens partly dislocated forwards, and the nucleus hard. How do you go on? **Key:** Low energy, gentle moves sparing the zonules; a capsular tension ring if one is available
- **`postop`** — What matters most after surgery and at follow-up? (Select all that apply) **Key:** Watch the corneal oedema, pressure and chamber / Check the lens position, given the lax zonules / Extra visits with dilated checks for detachment / Pain, redness or a drop in sight: seen at once
- **`evidence`** — What does this one case show? **Key:** In his two eyes, general anaesthesia stopped the nystagmus and the cornea swelled less

## The reported course (opened in the review phase)

- **Operation record (as reported).** November 2023: left phacoemulsification with primary lens implantation under local anaesthesia; December 2023: right cataract and lens surgery under general anaesthesia. Both eyes had lax zonules with the lens partly dislocated forwards; both operations went smoothly. Under local the left eye kept moving, he cooperated poorly, phaco was difficult and the cornea swelled markedly; under general anaesthesia the right eye's nystagmus disappeared and its cornea swelled much less. (The operative details and the lens model and power are not recorded.)
- **Post-operative course and follow-up (as reported).** Vision in both eyes improved markedly and he was satisfied. At two weeks: vision right 0.15, left 0.2; both chambers much deeper, 3.5 mm right and 3.3 mm left; both eyes pseudophakic with the lenses in place and the posterior capsules clear; in the right eye a choroidal coloboma of the disc and the inferonasal fundus, with the retinal vessels clearly seen and grey-white sclera showing through the thin retina; in the left a round choroidal coloboma around the disc involving the macula.

## What the report does not say

- Medicines, allergies, fasting time and social history are not recorded in the report.
- The operative steps, lens model and power, keratometry, use of mannitol or a tension ring, and the airway are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 084 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the ophthalmic surgery module). The report describes the two eyes operated on separately. The simulated operation is the right eye (December 2023, general anaesthesia), because the choice of general anaesthesia and the lessons of the first eye are the report's point; the left-eye operation under local is in his surgical history and the left-eye record. The examination and biometry come from the November 2023 clinic visit (the right eye not yet operated on). The report does not describe the operative steps; the standard phaco steps, intracameral antibiotic, preparation, position and airway in the simulation are teaching design; mannitol and a tension ring are the authors' advice, and whether either was used is not recorded. The operative eye is the right, and marking applies. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Which operation the two-week review (vision 0.15 right, 0.2 left) follows is not stated.
- DOI: `10.13621/j.1001-5949.2024.03.0214` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 惠开荣, 马雅玲. 双眼先天性眼球震颤及葡萄膜缺损合并白内障手术治疗1例. 宁夏医学杂志. 2024;46(3):214. doi:10.13621/j.1001-5949.2024.03.0214
2. Wanten JC, Till V, Findl O, Cochener-Lamard B, Kohnen T, Nuijts RMMA; ESCRS Cataract Surgery Recommendations Working Group. European Society of Cataract and Refractive Surgeons Recommendations for Cataract Surgery 2024: Executive Summary. ESCRS; 2024.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Miller KM, Oetting TA, Tweeten JP, Carter K, Lee BS, Lin S, et al. Cataract in the Adult Eye Preferred Practice Pattern. Ophthalmology. 2022;129(1):P1-P126.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); AAO Cataract in the Adult Eye Preferred Practice Pattern (2021); WHO Surgical Safety Checklist adapted for cataract surgery (NPSA, 2010); European Society of Cataract and Refractive Surgeons Recommendations for Cataract Surgery (2024).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1656041/case.json --strict
npm run cc -- cases verify cmcr-1656041
npm run cc -- exec --case cmcr-1656041 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/084.json`; edit the brief, not this file.
