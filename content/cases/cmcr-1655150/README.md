# cmcr-1655150: A painless lump behind the right ear for over seven months · 59-year-old man (SOP case, dataset item 103)

发现右耳后无痛性包块7月余

| Case card | Value |
|---|---|
| Setting / facility | The robotic theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | oral-maxillofacial-surgery, otolaryngology / zh-CN + en |
| SOP module | `robotic` — Robot-assisted surgery (机器人辅助手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 103 (`dataset/103_1655150_国产手术机器人辅助下腮腺肿瘤切除1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Judge a benign parotid tumour (probably Warthin) from the history, examination, ultrasound and contrast CT, and say why a frozen section is sent
2. Take the operation through the WHO checklist and the robotic SOP: position, undocking and conversion roles settled before docking, and nothing moved once docked
3. Identify and protect facial nerve branches under monitoring, with a relaxant plan agreed with the anaesthetist that keeps the monitor working
4. Set the priorities after parotid surgery: facial nerve function, pressure dressing and drain, blood pressure
5. State what a single first case can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 59-year-old man admitted electively. Over seven months ago he found a painless lump behind his right ear that has slowly grown; he has high blood pressure on tablets. Chief complaint: A painless lump behind the right ear, noticed over seven months ago.

**History (as the patient gives it).**
- `hpi` — I found it by chance over seven months ago, behind my right ear. It was about the size of a broad bean then and it has been growing slowly ever since.
- `pain` — No, it never hurts.
- `fluctuation` — No, it doesn't come and go — it just slowly gets bigger.
- `pmh` — I've had high blood pressure for over ten years; I take tablets and it's well controlled. Nothing else.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I take a blood-pressure tablet every day — I can't think of its name just now.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nobody in my family has had anything like this, and nothing runs in the family.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `parotid` Inspect and palpate the right parotid lump: The face is asymmetrical with fullness of the right parotid region; a firm lump about 3.5 cm × 3.0 cm, smooth, well defined, regular and reasonably mobile, not tender.
- `neck-nodes` Palpate the lymph nodes of both sides of the neck: No abnormally enlarged lymph nodes on either side of the neck.
- `mouth-opening` Check mouth opening and its pattern: Mouth opening and its pattern are normal.

**Records (available from the start).**
- `ultrasound` Colour Doppler ultrasound of the right parotid (report) (essential): A solid mass in the right parotid — Warthin tumour?
- `ct` Contrast-enhanced maxillofacial CT (report) (essential): A soft-tissue mass in the right parotid region reaching the deep lobe, about 3.2 cm × 2.5 cm × 4.1 cm, with a visible border, a slightly irregular margin, heterogeneous internal density and heterogeneous moderate enhancement with some non-enhancing areas; a right parotid mass, most probably benign.
- `preop-tests` Pre-operative work-up (summary) (useful): The pre-operative work-up was completed and showed no clear contraindication to surgery (the individual results are not given in the report).

**Diagnosis.** Right parotid tumour, clinically a Warthin tumour? (ultrasound suggests Warthin tumour; contrast CT suggests a benign tumour); hypertension, well controlled on medication.

**Operation.** Robot-assisted excision of the right parotid tumour with part of the superficial lobe through a retroauricular hairline incision (Chinese surgical robot, gasless working space, facial nerve monitoring; general anaesthesia with nasal intubation) — the right parotid region, by a right retroauricular hairline incision.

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
| 9 | Theatre: checks and anaesthesia | Supine, head turned to the left | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Prepare the right retroauricular, parotid and neck skin and drape, protecting the eye and ear canal | Supine, head turned to the left (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Prepare the right retroauricular, parotid and neck skin and drape, protecting the eye and ear canal (valid) | checklist consult |
| 12 | The operation | Place the facial nerve monitoring electrodes and connect the monitor | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Right retroauricular hairline incision; raise the skin flap on the surface of sternocleidomastoid under direct vision | WHO Time Out before incision (valid) and Place the facial nerve monitoring electrodes and connect the monitor (valid) | checklist procedure |
| 14 | The operation | Hold the flap up with the dedicated retractor to make a gasless working space | WHO Time Out before incision (valid) and Right retroauricular hairline incision; raise the skin flap on the surface of sternocleidomastoid under direct vision (valid) | checklist procedure |
| 15 | The operation | Dock the robot: camera trocar, 0° 3D endoscope, Maryland bipolar forceps and ultrasonic shears | WHO Time Out before incision (valid) and Hold the flap up with the dedicated retractor to make a gasless working space (valid) and decision `undock-ready` answered | checklist procedure |
| 16 | The operation | Open the parotidomasseteric fascia at the front of sternocleidomastoid and preserve the great auricular nerve | WHO Time Out before incision (valid) and Dock the robot: camera trocar, 0° 3D endoscope, Maryland bipolar forceps and ultrasonic shears (valid) | checklist procedure |
| 17 | The operation | Dissect deep along the back of the parotid to expose the tumour | WHO Time Out before incision (valid) and Open the parotidomasseteric fascia at the front of sternocleidomastoid and preserve the great auricular nerve (valid) | checklist procedure |
| 18 | The operation | Open the fascia above the tumour and divide the superficial lobe through normal gland with the ultrasonic shears | WHO Time Out before incision (valid) and Dissect deep along the back of the parotid to expose the tumour (valid) | checklist procedure |
| 19 | The operation | Identify and protect the marginal mandibular branch of the facial nerve deep to the tumour | WHO Time Out before incision (valid) and Open the fascia above the tumour and divide the superficial lobe through normal gland with the ultrasonic shears (valid) and decision `nerve-id` answered | checklist procedure |
| 20 | The operation | Free the tumour forwards and remove it whole with part of the superficial lobe | WHO Time Out before incision (valid) and Identify and protect the marginal mandibular branch of the facial nerve deep to the tumour (valid) | checklist procedure |
| 21 | The operation | Label and send the specimen (read back aloud) | Free the tumour forwards and remove it whole with part of the superficial lobe (valid) | checklist other |
| 22 | The operation | Check haemostasis, irrigate the cavity, withdraw the instruments and undock | WHO Time Out before incision (valid) and Free the tumour forwards and remove it whole with part of the superficial lobe (valid) | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Check haemostasis, irrigate the cavity, withdraw the instruments and undock (valid) | checklist other |
| 24 | The operation | Leave a suction drain and close in layers | WHO Time Out before incision (valid) and Check haemostasis, irrigate the cavity, withdraw the instruments and undock (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Leave a suction drain and close in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `nerve-monitor`, `flap`, `retractor`, `docking`, `great-auricular`, `expose-tumour`, `superficial-lobe`, `facial-nerve`, `excision`, `undock`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** robot self-test passed, instrument lives and energy connections checked; the emergency undocking drill and roles agreed; conversion set on standby.
- **Time Out:** site and side, imaging displayed, docking direction, bedside assistant's role and the emergency undock and conversion plan confirmed.
- **Sign Out:** after undocking the port sites and positioning injuries (pressure areas, eyes) are checked; specimens, counts; docking and console times recorded (and for a liver resection the total inflow occlusion time).
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Robotic SOP: once docked the patient's position is not changed unless the robot is undocked first; instruments move under vision; bleeding that cannot be controlled quickly, or an arrest, is met with the rehearsed emergency undocking and conversion, pressure being kept on the bleeding point while the arms come off.
- **Colleagues correct:** The table can be moved while the robot is docked.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `shears-on-nerve` Fire the ultrasonic shears right beside an unidentified facial nerve branch — [Interpretation] The shears' active blade spreads heat into the tissue around it; used against the facial nerve it can burn it and leave a palsy. Confirm the branch with the stimulator first, free it bluntly with the Maryland forceps, and keep the active blade away from the nerve.
- `move-docked` Move the patient's head or the table while the robot is docked — [Interpretation] Once docked the instruments are fixed to their trocar and arms; moving the head or the table levers them inside the tissues and can tear vessels, nerves or the flap. To change position, withdraw the instruments and undock first, then reposition and re-dock.

## Decisions and their keys

- **`diagnosis`** — What is the lump most likely to be? **Key:** A benign right parotid tumour, probably Warthin tumour
- **`plan`** — Which treatment do you plan? **Key:** Robot-assisted tumour and partial superficial lobe excision via the hairline, nerve monitored
- **`risk`** — Beyond the routine, what else does this operation need planned? (Select all that apply) **Key:** Facial nerve monitoring, with a relaxant plan agreed / An emergency undocking and open conversion drill
- **`undock-ready`** — Before the robot is docked, what must the team confirm? **Key:** Position final; undocking and conversion roles clear
- **`nerve-id`** — Deep to the tumour a white strand crosses the retromandibular vein. What do you do? **Key:** Stimulate it to confirm, then free it with the Maryland forceps
- **`postop`** — What do you watch and do early after the operation? (Select all that apply) **Key:** Test the facial nerve: frown, close eyes, puff cheeks, smile / A pressure bandage after waking, and watch the suction drain / Keep his blood pressure controlled against bleeding
- **`evidence`** — What does this one case show? **Key:** A Chinese robot can remove a benign parotid tumour via the hairline

## The reported course (opened in the review phase)

- **Operation record (as reported).** After the three-way check, general anaesthesia with nasal intubation; routine prep and drape; nerve monitoring electrodes placed and connected; supine with the head turned left. A right retroauricular hairline incision; under direct vision the skin flap was raised forwards on sternocleidomastoid and held up by the dedicated retractor. The KangDuo robot (KD-SR-1500) was brought in and, after the camera trocar, the 0° 10 mm 3D endoscope, bipolar Maryland forceps and ultrasonic shears were mounted (endoscope central, forceps lower left, shears lower right, about 30° apart). From the posteroinferior pole forwards: the parotidomasseteric fascia opened at the front of sternocleidomastoid and the great auricular nerve trunk with its middle and posterior branches preserved; deep along the posterior border the tumour lay at the lower pole against sternocleidomastoid beside a lower-pole node, capsule smooth and intact, about 3.0 × 3.5 cm. The fascia was opened above it and the superficial lobe divided through normal gland with the shears, drawing the tumour forwards; deep to it the marginal mandibular branch crossed the retromandibular vein, was confirmed by an orbicularis oris response and freed with the Maryland forceps; the tumour came out whole with part of the superficial lobe. Frozen section: Warthin tumour. No bleeding; irrigation; instruments and arms withdrawn; suction drain; layered closure. Flap and space 12 min, retractor 5 min, docking and set-up 9 min, console 56 min, skin to specimen 82 min; estimated blood loss 10 mL.
- **Pathology report (as reported).** Right parotid, favouring Warthin tumour, with focal mucinous cells in the epithelium. Immunohistochemistry: CK7+, CK5/6+, p63+, MUC4+, Ki-67 (epithelium positive, <3%; the stroma mostly lymphoid follicles); supports Warthin tumour.
- **Post-operative course and follow-up (as reported).** A firm bandage once he woke; no facial palsy or salivary leak. He recovered well and went home on day 2. At one week (sutures out) and one month: no facial palsy, no salivary leak, the wound well healed.

## What the report does not say

- Allergies, fasting time, smoking and alcohol, weight, the antihypertensive's name and the pre-operative test results are not recorded in the report.
- A pre-operative facial nerve examination, antibiotic prophylaxis and the relaxant plan are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 103 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the robot-assisted surgery module). The position and general anaesthesia with nasal intubation are recorded in the report; the relaxant plan after intubation, the prophylaxis decision (none needed), post-operative blood pressure management and the dietary advice are teaching design. The robotic module is used (docking, undocking, conversion), with facial nerve monitoring added as this case's checklist items. The report's 'three-way check' corresponds to the simulation's WHO checks. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The lump is about 3.5 × 3.0 cm on examination, 3.2 × 2.5 × 4.1 cm on CT and about 3.0 × 3.5 cm at operation — each copied as reported.
- Source inconsistency: The CT describes the mass as reaching the deep lobe, while at operation it lay at the posteroinferior pole and was removed with part of the superficial lobe only; the source does not reconcile the two.
- Source inconsistency: The frozen section says 'Warthin tumour' outright; the final histology says it 'favours' it and notes focal mucinous cells. Both are given as printed.
- DOI: `10.7518/hxkq.2024.2023393` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 朱桂全, 马中凯, 曹昶, 何佳潞, 洪嘉蔚, 任芮葶, 等. 国产手术机器人辅助下腮腺肿瘤切除1例. 华西口腔医学杂志. 2024;42(2):262-266. doi:10.7518/hxkq.2024.2023393
2. Sood S, McGurk M, Vaz F. Management of salivary gland tumours: United Kingdom National Multidisciplinary Guidelines. J Laryngol Otol. 2016;130(S2):S142-S149.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Herron DM, Marohn M; SAGES-MIRA Robotic Surgery Consensus Group. A consensus document on robotic surgery. Surg Endosc. 2008;22(2):313-325.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); SAGES-MIRA consensus document on robotic surgery (2008); Management of Salivary Gland Tumours: United Kingdom National Multidisciplinary Guidelines (2016).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655150/case.json --strict
npm run cc -- cases verify cmcr-1655150
npm run cc -- exec --case cmcr-1655150 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/103.json`; edit the brief, not this file.
