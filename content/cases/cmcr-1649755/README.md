# cmcr-1649755: A bleeding, painful right leg 3 hours after a road accident · 46-year-old man (SOP case, dataset item 142)

车祸后右小腿流血、疼痛3小时

| Case card | Value |
|---|---|
| Setting / facility | An integrated theatre with a microsurgical set; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | orthopedics, plastic-surgery / zh-CN + en |
| SOP module | `plastic` — Plastic and microsurgical reconstruction (整形与显微重建手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 142 (`dataset/142_1649755_小腿Gustilo ⅢC型损伤显微修复重建1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Classify an open tibia–fibula fracture as Gustilo ⅢC from the soft tissue, contamination and vascular injury
2. Plan emergency care on damage-control lines: debridement, a frame, one-stage microsurgical reconstruction and later definitive fixation
3. Explain why a flow-through flap restores flow and gives cover in one step
4. Take the operation through the WHO checklist and the microsurgical SOP, and plan flap monitoring, warmth and volume afterwards

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 46-year-old man brought in as an emergency 3 hours after a road accident. A large open wound of the right leg, still bleeding, with severe pain; the left knee is swollen. Vital signs fairly stable on arrival. Chief complaint: Bleeding, pain and loss of movement of the right leg for 3 hours after a road accident.

**History (as the patient gives it).**
- `hpi` — Three hours ago I was in a road accident. My right lower leg has been bleeding ever since, it hurts like hell and I can't move it.
- `foot` — The sole of my right foot is numb — I can hardly feel it — and the foot is cold.
- `knee` — My left knee hurts too — it's swollen and I can't bend it.
- `pmh` — No high blood pressure, no diabetes — I've never had any serious illness.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General state and vital signs: Vital signs fairly stable on arrival; alert.
- `wound` Examine the right leg wounds: On the anteromedial and posterior aspect of the middle and lower right leg, an open skin defect of about 16 × 10 cm with ragged edges, heavily contaminated with a lot of black debris; a long stretch of the tibial fracture exposed, the proximal end catching the skin edge; the medial and posterior muscles torn, some crushed to pulp; vessels and nerves badly torn and contused, the posterior tibial artery actively bleeding; skin beyond the wound avulsed towards the heel. Two 2 cm oblique open wounds anterolaterally and posterolaterally, down to bone, with crepitus. A 14 cm transverse open wound from the posteromedial heel to the anterolateral dorsum of the foot, down to bone, with tendon ends exposed; the plantar heel skin degloved backwards; lateral stress test of the right ankle positive.
- `perfusion` Check the circulation, pulses and sensation of the right foot: The foot is pale and cold and the dorsalis pedis pulse cannot be felt; the avulsed skin is pale, cold and insensate; the sole is numb.
- `left-knee` Examine the left knee: The left knee is swollen with no skin break, markedly tender, with crepitus over the patella and restricted movement.

**Records (available from the start).**
- `xray` Radiographs (report) (essential): Comminuted fractures of the middle and lower right tibia and fibula; fracture of the left patella; no obvious fracture of the right femur, the left tibia and fibula or the pelvis; lumbar degeneration.
- `ct` CT of the head, chest and abdomen (report) (essential): Slight swelling of the scalp soft tissues; slightly coarse lung markings on both sides; multiple low-density lesions in the liver; fracture of the left patella; comminuted fractures of the lower right fibula and the middle and lower right tibia. With the examination, no major organ injury; the whole-body assessment found no other injury needing urgent intervention.

**Diagnosis.** Open comminuted fracture of the middle and lower right tibia and fibula, Gustilo type ⅢC: posterior tibial artery and veins torn with a defect, anterior tibial vessels injured, a large posteromedial skin defect of the distal leg, Achilles, tibialis posterior and flexor hallucis longus tendons torn with defects, and the plantar heel skin degloved; fracture of the left patella.

**Operation.** Debridement of the right leg, tibial external fixation with limited fibular fixation, cannulated-screw fixation of the left patella, and a free descending-branch lateral circumflex femoral artery perforator flap bridging the posterior tibial vessels and covering the wound, with fascia lata tendon grafts — the right leg (recipient), the anterolateral left thigh (donor) and the left knee.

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
| 9 | Theatre: checks and anaesthesia | Supine, both legs prepped and draped | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, both legs prepped and draped (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (open fracture prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (open fracture prophylaxis) | checklist consult |
| 13 | The operation | Thorough debridement: trim the edges, remove the debris and excise all dead and badly contaminated muscle and soft tissue | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Explore the posterior tibial vessels and tendons, clip and mark the ends and measure the gap | WHO Time Out before incision (valid) and Thorough debridement: trim the edges, remove the debris and excise all dead and badly contaminated muscle and soft tissue (valid) | checklist procedure |
| 15 | The operation | Reduce the fibula and lateral malleolus through the lateral wound and fix with a 3.0 mm elastic nail | WHO Time Out before incision (valid) and Explore the posterior tibial vessels and tendons, clip and mark the ends and measure the gap (valid) | checklist procedure |
| 16 | The operation | Reduce the tibia under vision, fix the proximal fragment with one 3.5 mm cortical screw and apply an external fixator | WHO Time Out before incision (valid) and Reduce the fibula and lateral malleolus through the lateral wound and fix with a 3.0 mm elastic nail (valid) | checklist procedure |
| 17 | The operation | Percutaneous 4.0 mm cannulated-screw fixation of the left patella | WHO Time Out before incision (valid) and Reduce the tibia under vision, fix the proximal fragment with one 3.5 mm cortical screw and apply an external fixator (valid) | checklist procedure |
| 18 | The operation | Raise a 19 × 11 cm descending-branch lateral circumflex femoral artery perforator flap from the left thigh with a T-shaped pedicle | WHO Time Out before incision (valid) and Percutaneous 4.0 mm cannulated-screw fixation of the left patella (valid) and decision `reconstruction` answered | checklist procedure |
| 19 | The operation | Harvest fascia lata and graft the Achilles, tibialis posterior and flexor hallucis longus tendons with 1/0 absorbable sutures | WHO Time Out before incision (valid) and Raise a 19 × 11 cm descending-branch lateral circumflex femoral artery perforator flap from the left thigh with a T-shaped pedicle (valid) | checklist procedure |
| 20 | The operation | Divide the pedicle, inset the flap, and with 8/0 sutures bridge the posterior tibial artery with the T-shaped artery and join the vein to the venae comitantes | WHO Time Out before incision (valid) and Harvest fascia lata and graft the Achilles, tibialis posterior and flexor hallucis longus tendons with 1/0 absorbable sutures (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Divide the pedicle, inset the flap, and with 8/0 sutures bridge the posterior tibial artery with the T-shaped artery and join the vein to the venae comitantes (valid) | checklist other |
| 22 | The operation | Close the donor site and the other wounds, dress them and leave a window to watch the flap | WHO Time Out before incision (valid) and Divide the pedicle, inset the flap, and with 8/0 sutures bridge the posterior tibial artery with the T-shaped artery and join the vein to the venae comitantes (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Close the donor site and the other wounds, dress them and leave a window to watch the flap (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `debridement`, `explore-vessels`, `fibula`, `tibia-exfix`, `patella`, `flap-harvest`, `tendon-graft`, `anastomosis`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** donor and recipient sites of the flap or graft marked; for a free flap the microscope and microsurgical set; warming and fluid plan, blood.
- **Time Out:** donor and recipient sites, sides, flap design and its blood supply (a pedicled flap's pedicle and arc of rotation, a free flap's recipient vessels and anastomotic plan), expander or implant if any confirmed.
- **Sign Out:** flap colour, temperature and capillary refill (and the Doppler signal of a free flap), the pedicle free of pressure, monitoring frequency and escalation; donor site, specimens, counts.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Flap reconstruction SOP: warmth, normal volume and an adequate perfusion pressure keep a flap alive; a pedicled flap's pedicle is kept free of twist, tension and pressure, a free flap's anastomosis checked for patency; the flap is checked at fixed intervals afterwards and any change is acted on at once, with a return to theatre where needed.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `keep-doubtful-muscle` Keep the doubtful crushed muscle — more tissue to cover with later — [Interpretation] Thorough debridement underpins the reconstruction: contaminated or dead tissue left behind can lead to infection, failure of the flap and anastomosis, even amputation. Dead and badly contaminated tissue is excised and cover left to the flap. [Report] All dead and heavily contaminated muscle and soft tissue was excised.
- `blind-clamp` Clamp blindly in the depths of the wound for the bleeding posterior tibial artery — [Guideline] British Orthopaedic Association standard on arterial injuries (BOASt, 2026): bleeding is controlled at once by direct pressure, packing or a tourniquet, and blind clamping is avoided. [Interpretation] A blind clamp crushes the vessel ends and the tibial nerve beside them and shortens what is left to join. If a tourniquet is used its time is recorded, because it also cuts off what flow the foot still has.

## Decisions and their keys

- **`diagnosis`** — How do you classify the right leg injury? **Key:** Open tibia–fibula fracture, Gustilo type ⅢC
- **`plan`** — What do you do next? **Key:** Theatre now: debride, shunt, frame, then microsurgery
- **`risk`** — Before he goes to theatre, what must be done now? **Key:** Pressure on the bleed, blood ready, antibiotics and tetanus cover
- **`reconstruction`** — The posterior tibial artery has a 4 cm gap, and a 16 × 10 cm posteromedial skin defect leaves the tibia exposed. How do you restore flow and cover the wound? **Key:** A free perforator flap whose T-shaped pedicle bridges the artery
- **`postop`** — Which belong in his early post-operative care? (Select all that apply) **Key:** Regular flap checks: colour, warmth, capillary refill and Doppler / Warm, well filled, free of pain; a small vasopressor dose only if filling is not enough / Check the foot and leg compartments, potassium, creatinine and urine colour
- **`evidence`** — What does this one case show? **Key:** His flap survived; at 1 year the leg was saved and he could walk

## The reported course (opened in the review phase)

- **Operation record (as reported).** Stage one, emergency, under general anaesthesia. (1) Debridement: the edges trimmed, debris and contused tissue removed and all dead and heavily contaminated muscle and soft tissue excised; the right posterior tibial artery and veins were torn with a 4 cm gap, the ends marked with clips; the tibialis posterior, flexor hallucis longus and Achilles tendons torn with defects. (2) Bony stability: through the lateral wound the fibula and lateral malleolus were reduced (part of the fibula missing) and fixed with a 3.0 mm elastic nail from the malleolar tip, well aligned on imaging; the tibia was reduced under vision, its proximal fragment fixed with one 3.5 mm cortical screw, and an external fixator applied; the left patella was fixed percutaneously with 4.0 mm cannulated screws. (3) A 19 × 11 cm descending-branch lateral circumflex femoral artery perforator flap was raised from the uninjured-side thigh (retrograde dissection) with a T-shaped trunk and an 8 cm pedicle; fascia lata grafts repaired the Achilles, tibialis posterior and flexor hallucis longus tendons with 1/0 absorbable sutures; the flap was inset and, with 8/0 sutures, its T-shaped artery bridged the posterior tibial artery and its vein was joined to a vena comitans — bridging the vessel gap and covering the exposed tibia at once. Stage two: at 3 months, with the wound and flap healed, the frame was removed and, once the pin tracks had healed and inflammatory markers were normal, the tibia was nailed.
- **Post-operative course and follow-up (as reported).** After the emergency operation the right foot's circulation returned at once and the flap survived with no vascular crisis; he had structured rehabilitation. At 1 year the right leg had been saved and he walked independently; the knee HSS and ankle Baird–Jackson scores were both excellent and his quality of life much improved.

## What the report does not say

- Vital-sign values, medicines, allergies, previous operations, fasting time, family history and smoking or alcohol are not recorded in the report.
- The details of the accident, antibiotics and tetanus cover are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 142 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the plastic and microsurgical reconstruction module). The simulation covers the first-stage emergency operation; the second-stage nailing appears in the reported course. The general anaesthetic and operative steps follow the report; full-stomach management, the position, antibiotics and tetanus cover and the donor-site closure are teaching design on the guidance. The donor site is the left thigh, as the report's 'uninjured-side thigh'. The report fixed the bones before restoring the flow; the simulation adds a temporary shunt after the vessels are explored, on the British Orthopaedic Association standard on arterial injuries (2026), as teaching design. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The examination reads 'dorsalis pedis not palpable palpable', self-contradictory; it is taken as not palpable, as in the abstract ('absent dorsalis pedis pulse') and with the pale, cold foot.
- To verify: The repository entry gives no issue or pages; it is cited as volume 7.
- Source inconsistency: The skin defect is 16 × 10 cm in the text and 18 × 10 cm in the English abstract; the time since injury is 3 h in the text and 2 h in the English abstract; the English abstract misprints the diagnosis as type 'ⅡC'.
- Source inconsistency: Follow-up is 1 year in the text and 3 years in the abstracts.
- Source inconsistency: The text says the left anterolateral thigh flap was sutured to the 'left leg' defect, but the recipient is the right leg; the simulation uses the right leg.
- DOI: the source prints `10.3760/cma.j.cmcr20251022-04935`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 陈伟平, 黄火林, 齐贺青. 小腿Gustilo ⅢC型损伤显微修复重建1例. 中国临床案例成果数据库. 2025;7.
2. Hoff WS, Bonadies JA, Cachecho R, Dorlac WC. East Practice Management Guidelines Work Group: update to practice management guidelines for prophylactic antibiotic use in open fractures. J Trauma. 2011;70(3):751-754.
3. Temple-Oberle C, Shea-Budgell MA, Tan M, Semple JL, Schrag C, Barreto M, et al. Consensus review of optimal perioperative care in breast reconstruction: Enhanced Recovery after Surgery (ERAS) Society recommendations. Plast Reconstr Surg. 2017;139(5):1056e-1071e.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); BOASt: Diagnosis and management of arterial injuries associated with musculoskeletal trauma (British Orthopaedic Association, 2026); BOAST: Open fractures (British Orthopaedic Association and BAPRAS, 2017); EAST Practice Management Guidelines: prophylactic antibiotic use in open fractures (2011 update); ERAS Society guidelines for perioperative care in breast reconstruction (2017); NICE NG89: venous thromboembolism in over 16s (2018, last updated September 2025).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1649755/case.json --strict
npm run cc -- cases verify cmcr-1649755
npm run cc -- exec --case cmcr-1649755 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/142.json`; edit the brief, not this file.
