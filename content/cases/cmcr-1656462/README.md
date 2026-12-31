# cmcr-1656462: A bitten nose, and a forehead already expanded · 32-year-old man (SOP case, dataset item 079)

右侧鼻部咬伤后缺损，额部已扩张

| Case card | Value |
|---|---|
| Setting / facility | An integrated theatre with a microsurgical set; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | plastic-surgery / zh-CN + en |
| SOP module | `plastic` — Plastic and microsurgical reconstruction (整形与显微重建手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 079 (`dataset/079_1656462_额部扩张皮瓣结合耳软骨植入术修复鼻局部缺损一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Break a full-thickness alar defect into lining, support and cover, and choose the repair accordingly
2. Take the operation through the WHO checklist and the plastic surgery SOP, with two marked sites (alar recipient, ear donor) and the checks for a pedicled flap
3. Design an expanded flap on the supratrochlear vessels about 30% larger than the defect, with an arched ear cartilage framework
4. Watch the flap and protect its pedicle afterwards, and time the division and revision by the staged plan
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 32-year-old man for elective surgery. The right side of his nose was lost to a human bite; three months ago a forehead expander was placed under general anaesthesia and filled weekly, 120 ml in all. He is here for the nasal repair. Chief complaint: Loss of soft tissue from the right side of the nose after a human bite, with pain, for six months (at first admission).

**History (as the patient gives it).**
- `hpi` — Someone bit me — a piece of the right side of my nose came off, and it hurt for a long time. It had been half a year by the time I first came in.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Three months ago, under a general anaesthetic, they put an expander under my forehead through a cut inside the hairline. The drain came out after two days. Since then it's been filled once a week — 15 to 20 ml at first, less later — 120 ml in all.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `nose` Inspect the right alar defect: A full-thickness defect of the right ala, with scar contracture at its edge.
- `forehead` Examine the expanded forehead and the injection port: The forehead bulges over the fully expanded expander (three months, 120 ml in all), with its injection port outside the skin.

**Records (available from the start).**
- `admission-record` First admission record (examination and plan) (essential): At first admission: alert; temperature 37.4 °C, pulse 78/min, respiratory rate 22/min, blood pressure 110/80 mmHg. A full-thickness defect of the right ala, 0.8 cm × 1.0 cm; the soft tissue at its edge poorly perfused, the alar cartilage exposed and the edge necrotic. Following the nasal defect repair criteria of Rohrich et al. (2004), right alar debridement and right alar reconstruction were planned.
- `expansion-record` Stage I forehead expander insertion and expansion record (essential): Supine, general anaesthesia. A 100 ml rectangular expander (Wanhe, Foshan) sized on the forehead and the pocket marked with methylene blue; incision 1.5 cm inside the hairline, arc about 4.0 cm; dissection with tissue scissors on the periosteum, beneath the galea, the pocket 0.5–1.0 cm larger than the expander; the supratrochlear vessels and nerves protected; haemostasis with diathermy; expander inserted and the incision closed in layers; injection port outside; one suction drain, removed after 2 days. Filled once a week, 15–20 ml at first and less later; expansion over 3 months, 120 ml in total.

**Diagnosis.** A full-thickness defect of the right ala after a human bite (0.8 × 1.0 cm at first admission, with scar contracture at its edge); forehead expansion complete (3 months, 120 ml); for stage II ear cartilage grafting and expanded forehead flap reconstruction of the right ala.

**Operation.** Stage II reconstruction of the right ala with an ear cartilage graft and transfer of the expanded forehead flap — the right alar defect, with the expanded forehead flap and right conchal cartilage as donors.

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
| 9 | Theatre: checks and anaesthesia | Supine | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Prepare the face, forehead and right ear and drape, protecting the eyes | Supine (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Prepare the face, forehead and right ear and drape, protecting the eyes (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Incise the edge of the right alar defect full thickness and release the scar contracture | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Mark the incision on the back of the right concha and infiltrate adrenaline-saline | WHO Time Out before incision (valid) and Incise the edge of the right alar defect full thickness and release the scar contracture (valid) | checklist procedure |
| 15 | The operation | Incise the skin and cut the conchal cartilage with a No. 15 blade | WHO Time Out before incision (valid) and Mark the incision on the back of the right concha and infiltrate adrenaline-saline (valid) | checklist procedure |
| 16 | The operation | Close the ear donor site with 6-0 silk and tie over a cotton bolster | WHO Time Out before incision (valid) and Incise the skin and cut the conchal cartilage with a No. 15 blade (valid) | checklist procedure |
| 17 | The operation | Trace the vessels by transillumination and design a single-lobe flap for the right ala | WHO Time Out before incision (valid) and Close the ear donor site with 6-0 silk and tie over a cotton bolster (valid) and decision `flap-design` answered | checklist procedure |
| 18 | The operation | Incise the flap, remove the expander and thin the flap, keeping the capsule | WHO Time Out before incision (valid) and Trace the vessels by transillumination and design a single-lobe flap for the right ala (valid) | checklist procedure |
| 19 | The operation | Fold the flap into an ala and insert the ear cartilage as an arched framework | WHO Time Out before incision (valid) and Incise the flap, remove the expander and thin the flap, keeping the capsule (valid) and decision `cartilage` answered | checklist procedure |
| 20 | The operation | Tube the pedicle, graft split skin where it will not close, and keep it free of tension | WHO Time Out before incision (valid) and Fold the flap into an ala and insert the ear cartilage as an arched framework (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Tube the pedicle, graft split skin where it will not close, and keep it free of tension (valid) | checklist other |
| 22 | The operation | Close the forehead donor site with interrupted sutures | WHO Time Out before incision (valid) and Tube the pedicle, graft split skin where it will not close, and keep it free of tension (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Close the forehead donor site with interrupted sutures (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `debride`, `ear-infiltration`, `harvest-cartilage`, `ear-closure`, `design-flap`, `raise-flap`, `shape-ala`, `pedicle`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** donor and recipient sites of the flap or graft marked; for a free flap the microscope and microsurgical set; warming and fluid plan, blood.
- **Time Out:** donor and recipient sites, sides, flap design and its blood supply (a pedicled flap's pedicle and arc of rotation, a free flap's recipient vessels and anastomotic plan), expander or implant if any confirmed.
- **Sign Out:** flap colour, temperature and capillary refill (and the Doppler signal of a free flap), the pedicle free of pressure, monitoring frequency and escalation; donor site, specimens, counts.
- **Counted items:** needles, sharps, swabs, instruments, the removed expander and its port, and the cotton balls of the ear bolster
- **Teaching point:** Flap reconstruction SOP: warmth, normal volume and an adequate perfusion pressure keep a flap alive; a pedicled flap's pedicle is kept free of twist, tension and pressure, a free flap's anastomosis checked for patency; the flap is checked at fixed intervals afterwards and any change is acted on at once, with a return to theatre where needed.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `strip-capsule` Strip off the capsule and cut into the subdermal layer to make the flap thinner — [Report] The flap was thinned with its thickened capsule kept. [Interpretation] The flap lives on its pedicle and the subdermal plexus; stripping the capsule and cutting into the subdermal layer can easily damage that plexus, and the distal flap, the part that folds into the ala, may die. If it must be thinner, that is left for a later revision.
- `tight-pedicle` Force the pedicle closed into a tube and pull it to the ala under tension — [Report] Where the pedicle would not close it was covered with a split-thickness graft and kept free of tension; the authors warn that pressure on the pedicle or spasm of its vessels can kill the flap, and that lasting tension at the tip can open, infect or kill the wound edge. [Interpretation] If the flap blanches or turns dusky as the pedicle is sutured, let the stitches out at once and do not wait.

## Decisions and their keys

- **`diagnosis`** — What problem does this repair have to solve? **Key:** A full-thickness right alar defect needing lining, cartilage support and skin cover
- **`plan`** — What will this operation be? **Key:** Debride; transfer the expanded forehead flap over an ear cartilage frame; divide a month later
- **`risk`** — Beyond the routine, what needs specific planning? (Select all that apply) **Key:** Mark both sites: the right ala and the right ear donor / Protect the supratrochlear pedicle: locate the vessels, no vasoconstrictor or pressure on the pedicle
- **`flap-design`** — After debridement the defect is about 1.0 × 1.2 cm. How do you design the flap? **Key:** An oblique single-lobe flap on the traced supratrochlear vessels, about 30% larger than the defect
- **`cartilage`** — The thinned flap is ready to fold into the ala. What do you do with the 0.5 × 0.8 cm ear cartilage? **Key:** Set it inside the folded flap as an arched framework
- **`postop`** — What do you watch and do early after the operation? (Select all that apply) **Key:** Check the flap regularly, especially the folded part for blisters and colour / A soft rubber tube in the nostril for support / Keep the pedicle free of pressure and twisting, with no dressing pressing on it / Watch forehead, nose and ear for bleeding; keep the airway clear
- **`evidence`** — What does this one case show? **Key:** Four staged operations with an expanded flap and ear cartilage satisfied this patient

## The reported course (opened in the review phase)

- **Operation record (as reported).** Stage II ear cartilage graft and forehead flap reconstruction of the right ala: (1) the edge of the right alar defect incised full thickness and the scar contracture fully released, leaving a defect of about 1.0 × 1.2 cm. (2) An incision drawn over the conchal bowl on the back of the right auricle, 2 ml of saline with 1:500,000 adrenaline infiltrated, the skin incised and raised on both sides with fine scissors, and about 0.5 × 0.8 cm of ear cartilage cut with a No. 15 blade; the donor incision closed with 6-0 silk under a cotton-ball pressure bolster. (3) The veins traced by transillumination and marked, and a single-lobe flap for the right ala designed about 30% larger than the defect; the design incised with a No. 15 blade, the expander removed, and the flap thinned with fine scissors, keeping the thickened capsule beneath it; the flap folded into the ala with the cartilage set inside as an arched framework. The pedicle was tubed, a split-thickness graft covering what could not be closed, and kept free of tension; the forehead donor site closed with interrupted sutures. (The anaesthetic and operating time for this stage are not recorded.)
- **Post-operative course and follow-up (as reported).** A month after stage II, stage III pedicle division and revision under local anaesthesia: the tube divided 1.0 cm from its forehead origin, its fat removed and a local flap used to close the secondary forehead wound; divided distally 1.0 cm lateral to the alar repair, the alar flap simply trimmed and the ends sutured. Once the swelling had settled and the flap had taken its blood supply from the recipient bed, stage IV revision under local anaesthesia about a month later gave a satisfying result. He was pleased with the ala and the flap was well perfused; three months after stage IV his appearance and nasal airflow were good, with no complications.

## What the report does not say

- Past medical history, medicines, allergies, fasting time, family and social history are not recorded in the report.
- The anaesthetic, position, operating time, blood loss, antibiotics and split-skin donor site of stage II are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 079 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the plastic and microsurgical reconstruction module). The report describes a four-stage reconstruction. The simulated operation is stage II, which the report centres on (ear cartilage graft and expanded forehead flap transfer); stage I, the expander insertion, is in his surgical history and the expansion record, and stages III and IV in the reported course. The stage II anaesthetic (general), position (supine, as in stage I), cefazolin prophylaxis, skin preparation and tube fixation are teaching design; the first admission's vital signs and examination are in the admission record, and the examination gives only what can be confirmed at stage II. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Pages: the text is on page 320, with figures 2–6 on the colour insert '后插5-1'.
- To verify: The first-admission temperature of 37.4 °C and respiratory rate of 22/min are copied as reported.
- Source inconsistency: The methods give filling 'once a week', the discussion 'every 5–7 days' after stage I; they broadly agree, and the simulation uses once a week.
- DOI: `10.3969/j.issn.1673-7040.2024.05.018` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 刘兴盛, 张永明, 刘兴旺, 周蔓钰. 额部扩张皮瓣结合耳软骨植入术修复鼻局部缺损一例. 中国美容整形外科杂志. 2024;35(5):320. doi:10.3969/j.issn.1673-7040.2024.05.018
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1656462/case.json --strict
npm run cc -- cases verify cmcr-1656462
npm run cc -- exec --case cmcr-1656462 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/079.json`; edit the brief, not this file.
