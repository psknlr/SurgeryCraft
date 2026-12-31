# cmcr-1657592: Impaired consciousness for three hours after a road traffic collision · 75-year-old woman (SOP case, dataset item 048)

交通事故后意识障碍3小时

| Case card | Value |
|---|---|
| Setting / facility | A neurosurgical theatre (microscope, navigation); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | neurosurgery / zh-CN + en |
| SOP module | `cranial` — Cranial neurosurgery (颅脑手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 048 (`dataset/048_1657592_复合手术治疗急性进展性硬膜外血肿1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise an acute post-traumatic extradural haematoma and the signs that it is expanding (a dilating pupil, swirl and mixed-density signs)
2. Explain why herniation is decompressed before the bleeding is stopped, and the role of hard-channel aspiration in a hybrid suite
3. State the safety points of haemostatic embolisation during active intracranial bleeding: no systemic heparin, superselective confirmation before glue
4. Take an emergency hybrid operation through the WHO checklist and the cranial SOP, and plan the intensive care afterwards
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 75-year-old woman admitted on 3 April 2022, 3 hours after a road traffic collision with impaired consciousness. Pulse 80, blood pressure 160/90 mmHg; confused and unable to cooperate fully with examination. Hypertension for 40 years, diabetes for 10 years. Chief complaint: Impaired consciousness for 3 hours after a road traffic collision.

**History (as the companion gives it).**
- `hpi` — She was in a road accident three hours ago and she's been muddled ever since — she opens her eyes when you call her, but what she says doesn't make sense. I wasn't there, so I don't know exactly how it happened.
- `course` — She's been muddled the whole time — whether she's got worse, I honestly can't say.
- `pmh` — She's had high blood pressure for forty years and diabetes for ten.
- `psh` — Whether she has had other operations — I can't say for certain. *(unrecorded: the companion cannot say)*
- `medications` — I couldn't tell you what she takes — I don't remember the names. *(unrecorded: the companion cannot say)*
- `allergies` — Whether she is allergic to any medicine — I honestly couldn't say. *(unrecorded: the companion cannot say)*
- `fasting` — When she last ate or drank — I don't remember exactly. *(unrecorded: the companion cannot say)*
- `family` — I don't really know about illness in the family. *(unrecorded: the companion cannot say)*
- `social` — Smoking and drinking... I couldn't say for her. *(unrecorded: the companion cannot say)*

**Examination.**
- `gcs` Conscious level and Glasgow Coma Scale: Confused and not fully cooperative; GCS 10.
- `pupils` Check pupil size and light reflexes: Pupils equal and round, 2.5 mm, sluggish to light.
- `motor` Limb power and tone: Power cannot be tested (not cooperative); tone normal.

**Records (available from the start).**
- `ct-head` Admission CT head (essential): Acute extradural haematoma over the right temporoparietal region, volume about 28 ml.

**Diagnosis.** Acute right temporoparietal extradural haematoma (about 28 ml) after a road traffic collision, which went on to expand (bleeding from a ruptured posterior branch of the right middle meningeal artery); hypertension; diabetes.

**Operation.** Hybrid surgery: Onyx embolisation of the right middle meningeal artery, Dyna-CT-guided hard-channel aspiration, and right temporo-parieto-occipital craniotomy with evacuation of the extradural and subdural haematomas and removal of the bone flap — the right temporo-parieto-occipital region (side of the haematoma); femoral arterial access (side not recorded).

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
| 9 | Theatre: checks and anaesthesia | Supine, head turned to the left on a head ring | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, head turned to the left on a head ring (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Femoral artery puncture and sheath (no systemic heparin) | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Immediate Dyna-CT after the pupil dilates | WHO Time Out before incision (valid) and Femoral artery puncture and sheath (no systemic heparin) (valid) | checklist procedure |
| 15 | The operation | Hard-channel puncture and aspiration of the haematoma | WHO Time Out before incision (valid) and Immediate Dyna-CT after the pupil dilates (valid) and decision `herniation` answered | checklist procedure |
| 16 | The operation | Right external carotid angiography and superselective microcatheter run | WHO Time Out before incision (valid) and Hard-channel puncture and aspiration of the haematoma (valid) | checklist procedure |
| 17 | The operation | Onyx embolisation of the bleeding middle meningeal branch | WHO Time Out before incision (valid) and Right external carotid angiography and superselective microcatheter run (valid) | checklist procedure |
| 18 | The operation | Further Dyna-CT-guided aspiration through the right temporo-occipital region | WHO Time Out before incision (valid) and Onyx embolisation of the bleeding middle meningeal branch (valid) | checklist procedure |
| 19 | The operation | Right temporo-parieto-occipital horseshoe incision and a 12 × 10 cm bone window | WHO Time Out before incision (valid) and Further Dyna-CT-guided aspiration through the right temporo-occipital region (valid) | checklist procedure |
| 20 | The operation | Evacuate about 80 ml of extradural haematoma and inspect the arterial tear endoscopically | WHO Time Out before incision (valid) and Right temporo-parieto-occipital horseshoe incision and a 12 × 10 cm bone window (valid) | checklist procedure |
| 21 | The operation | Open the dura radially and remove about 20 ml of subdural haematoma | WHO Time Out before incision (valid) and Evacuate about 80 ml of extradural haematoma and inspect the arterial tear endoscopically (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Open the dura radially and remove about 20 ml of subdural haematoma (valid) | checklist other |
| 23 | The operation | Leave the bone flap out and close the scalp | WHO Time Out before incision (valid) and Open the dura radially and remove about 20 ml of subdural haematoma (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Leave the bone flap out and close the scalp (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `femoral-access`, `dyna-ct`, `aspiration`, `angiography`, `embolisation`, `second-aspiration`, `craniotomy`, `evacuate-edh`, `subdural`, `closure`; the closing count comes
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

- `heparin-bolus` Give the routine systemic heparin bolus after placing the femoral sheath — [Interpretation] She has active intracranial bleeding; systemic heparin would speed the expansion and could bring on herniation. A haemostatic embolisation like this is done without systemic heparin; whether the catheter flush holds any is for the team to weigh, and then as little as possible. [Report] It does not say whether heparin was used.
- `blind-onyx` Inject Onyx without a superselective run to confirm the catheter position — [Interpretation] The middle meningeal artery can have dangerous anastomoses with the ophthalmic artery and, through its petrous branch, with the supply of the facial nerve; gluing without a superselective run may cause blindness or facial palsy. Confirm with the microcatheter that it is in the bleeding branch, with no dangerous anastomosis seen, before injecting, and guard against reflux. [Report] The team injected Onyx only after a superselective run through an Echelon-10 microcatheter had confirmed the position.

## Decisions and their keys

- **`diagnosis`** — What is the most likely cause of her impaired consciousness? **Key:** An acute right extradural haematoma
- **`plan`** — The haematoma is about 28 ml, GCS 10, pupils equal. What next? **Key:** Embolise now, with a craniotomy set open alongside
- **`risk`** — For a haemostatic embolisation in the hybrid suite, what most needs arranging beforehand? **Key:** No systemic heparin; decompression ready
- **`herniation`** — Just after femoral access her right pupil dilates to 5 mm and stops reacting, and Dyna-CT shows the haematoma growing fast. What now? **Key:** Hard-channel aspiration at once
- **`postop`** — What matters in the early post-operative period? (Select all that apply) **Key:** Timed GCS and pupil checks in intensive care / CT on day 1, or at once if she worsens / Protect the craniectomy side from pressure
- **`evidence`** — What does this one case show? **Key:** A hybrid suite bought time for one herniating patient

## The reported course (opened in the review phase)

- **Operation record (as reported).** On admission the haematoma was about 28 ml, with no absolute indication for craniotomy, so the plan was embolisation to control the bleeding and burr-hole drainage later. Just after femoral puncture in the angiography suite the right pupil widened to 5 mm and stopped reacting — transtentorial herniation from an expanding haematoma; an immediate Dyna-CT confirmed rapid enlargement (swirl and mixed-density signs), and a hard-channel puncture drew off 65 ml of active bleeding, after which the pupil constricted. Angiography showed extravasation from the posterior branch of the right middle meningeal artery; after a superselective run through an Echelon-10 microcatheter confirmed the position it was embolised with Onyx, and the control run showed the bleeding stopped. A Dyna-CT-guided puncture through the right temporo-occipital region slowly drew off 110 ml of fresh blood; as Dyna-CT still showed a large clot, about 95 ml more was removed — 270 ml in all — and the next Dyna-CT showed it smaller. A craniotomy followed: through a right temporo-parieto-occipital horseshoe incision a right temporal fracture line ran about 13 cm back to the parieto-occipital region; a 12 × 10 cm bone window was cut and about 80 ml of extradural clot removed, revealing the arterial tear with Onyx just proximal and a medial fracture line along the middle meningeal groove; the dura was opened radially, about 20 ml of subdural clot removed, and the bone flap left out.
- **Post-operative course and follow-up (as reported).** After the operation both pupils were equal, 2.5 mm and brisk. The day-1 CT showed the clot mostly cleared, with scattered contusions and no new haematoma. With transfusion, antibiotics and CSF replacement her consciousness improved; she opened her eyes to voice on day 7. At two months the CT showed the clot fully resolved and she moved to rehabilitation. At eight months she was alert and could answer simply, GCS 15, with right-sided power about grade 5, left arm power 0 and left leg power grade 3.

## What the report does not say

- Her medicines, allergies, fasting time, previous operations, family history and smoking or alcohol are not recorded in the report.
- The anaesthetic, position, femoral side, antibiotic prophylaxis, blood loss and transfusion and VTE prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 048 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cranial neurosurgery module). The general anaesthetic, the position, withholding systemic heparin, antibiotic prophylaxis, transfer to neurosurgical intensive care and VTE prophylaxis are teaching design on the guidance; the history is given by a relative (the relationship is not recorded); the sequence and figures of the aspiration, embolisation and craniotomy and the follow-up are as reported. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The BTF 2006 indications for extradural haematoma are general guidance added by the editor (the source does not cite them); checked against the PubMed abstract and now cited, the full text not read.
- Source inconsistency: The English abstract places the haematoma over the 'right frontal and parietal lobes' and calls the 80 ml removed at craniotomy 'subdural'; the Chinese text gives a right temporoparietal extradural haematoma of about 80 ml, which the simulation follows.
- Source inconsistency: The Figure 2c caption calls the first aspiration 'burr-hole drainage', while the text calls it a hard-channel puncture; the simulation follows the text.
- DOI: `10.13798/j.issn.1009-153X.2024.05.017` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 刘成云, 杨华, 徐源, 彭瀚, 周兴旺, 向欣. 复合手术治疗急性进展性硬膜外血肿1例. 中国临床神经外科杂志. 2024;29(5):318-320. doi:10.13798/j.issn.1009-153X.2024.05.017
2. Bullock MR, Chesnut R, Ghajar J, Gordon D, Hartl R, Newell DW, et al. Surgical management of acute epidural hematomas. Neurosurgery. 2006;58(3 Suppl):S7-S15.
3. Carney N, Totten AM, O'Reilly C, Ullman JS, Hawryluk GWJ, Bell MJ, et al. Guidelines for the Management of Severe Traumatic Brain Injury, Fourth Edition. Neurosurgery. 2017;80(1):6-15.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); Brain Trauma Foundation Guidelines for the Surgical Management of Traumatic Brain Injury: surgical management of acute epidural hematomas (2006); NICE NG232: Head injury: assessment and early management (2023); Brain Trauma Foundation Guidelines for the Management of Severe Traumatic Brain Injury (4th edition, 2016).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657592/case.json --strict
npm run cc -- cases verify cmcr-1657592
npm run cc -- exec --case cmcr-1657592 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/048.json`; edit the brief, not this file.
