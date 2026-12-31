# cmcr-1666445: A swollen, deformed left ankle after a cycling collision · 33-year-old man (SOP case, dataset item 007)

骑车相撞后左踝肿胀、畸形

| Case card | Value |
|---|---|
| Setting / facility | An orthopaedic theatre with a C-arm; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | orthopedics, trauma-surgery / zh-CN + en |
| SOP module | `ortho-trauma` — Fracture and bone reconstruction surgery (骨折与骨重建手术); anaesthesia: neuraxial |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 007 (`dataset/007_1666445_Bosworth骨折复位内固定手术治疗1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a Bosworth fracture-dislocation from an abduction–external rotation deformity, a failed closed reduction and the bony lock on CT
2. Explain why a bony entrapment needs open reduction and why the approach is posterolateral
3. Plan a neuraxial anaesthetic safely in a patient on anticoagulant prophylaxis, and time surgery by the soft tissues
4. Take the operation through the orthopaedic SOP — prophylaxis before the tourniquet, the superficial peroneal nerve protected, reduction checked on fluoroscopy, the syndesmosis fixed when the Cotton test is positive, counts
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 33-year-old man admitted 7 hours after his bicycle collided with an e-bike, with a swollen, deformed and painful left ankle; emergency manipulation did not correct it, and he is now in left calcaneal traction awaiting planned surgery. Chief complaint: Swelling, deformity and pain of the left ankle with loss of movement for 7 hours (at admission).

**History (as the patient gives it).**
- `hpi` — I was on my bike and ran into an e-bike. My left ankle hurt badly straight away — it swelled up, was bent out to one side, and I couldn't move it. I didn't do anything myself; we called an ambulance, and by the time I was admitted it was about seven hours after it happened.
- `reduction` — The emergency doctor pulled and twisted my foot to get it back in place, but it wouldn't go. Once I was admitted they put a steel pin through my heel for traction, and I've been strung up ever since.
- `course` — The day after I came in, big blisters came up all round the ankle and the doctors said they couldn't operate yet. Since then it's been ice packs and medicine for the swelling and the pain, and the swelling has gone down a fair bit.
- `pmh` — I've always been healthy — no illnesses to speak of.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — Since I came in I've been on something to stop clots — I couldn't tell you its name or when I last had it. Whether I took anything regularly before, I can't say for sure.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nothing in particular runs in my family.
- `social` — There's nothing out of the ordinary about my day-to-day life.

**Examination.**
- `inspect` Inspect the left ankle: On admission: the left ankle is dislocated in abduction and external rotation, with marked local swelling.
- `palpate` Palpate the left ankle and test its movement: On admission: local tenderness, with crepitus and abnormal movement at the left ankle; flexion and extension of the ankle are markedly limited.
- `neurovascular` Check circulation, sensation and movement of the left foot (dorsalis pedis): On admission: the left dorsalis pedis pulse is weak; circulation, sensation and movement of the left toes are intact.

**Records (available from the start).**
- `xray` Emergency AP and lateral radiographs of the left ankle on admission (report) (essential): Trimalleolar fracture of the left ankle with dislocation of the joint; the fracture ends are markedly displaced.
- `ct` CT of the left ankle with 3D reconstruction (report) (essential): Trimalleolar fracture of the left ankle with dislocation; the proximal fragment of the fibular fracture is displaced backwards and locked behind the posterolateral ridge of the tibia (a bony entrapment).
- `traction-xray` Repeat AP and lateral radiographs of the left ankle in calcaneal traction (report) (useful): The fracture-dislocation of the ankle is not corrected; the fibular fragment is still locked behind the posterior ridge of the tibia.
- `ward-record` Ward progress notes since admission (useful): Admitted after a failed closed reduction in the emergency department and placed in left calcaneal traction. On day 2 tension blisters formed around the ankle — a contraindication to surgery — so no emergency operation was done; intermittent ice, measures against swelling and analgesia were given, with anticoagulation to prevent leg vein thrombosis (the drug, dose and time of the last dose are not recorded). Pre-operative tests were completed and contraindications excluded; surgery was planned once the soft tissues had improved (about a week after the injury).

**Diagnosis.** Bosworth fracture-dislocation of the left ankle: a trimalleolar fracture with dislocation, the proximal fibular fragment locked behind the posterolateral ridge of the tibia (a supination–external rotation injury in the Lauge-Hansen scheme), irreducible closed; tension blisters around the ankle from day 2.

**Operation.** Open reduction and internal fixation of a left Bosworth fracture-dislocation (posterolateral approach: fibula unlocked; locking plate and lag screws to the lateral malleolus, plate to the posterior malleolus, K-wires to the medial malleolus, syndesmotic screw) — the left ankle.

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
| 8 | Theatre: checks and anaesthesia | Combined spinal–epidural anaesthesia | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Right lateral decubitus (left side up), knee flexed during the operation | Combined spinal–epidural anaesthesia | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Right lateral decubitus (left side up), knee flexed during the operation (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Combined spinal–epidural anaesthesia and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Elevate the left leg to drain it, set the thigh tourniquet from the systolic pressure, inflate it and announce the time | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Knee flexed, a posterolateral longitudinal incision of about 15 cm behind the left lateral malleolus, opened in layers with the superficial peroneal nerve protected | WHO Time Out before incision (valid) and Elevate the left leg to drain it, set the thigh tourniquet from the systolic pressure, inflate it and announce the time (valid) | checklist procedure |
| 15 | The operation | Explore: the lateral malleolar fracture, the syndesmotic dislocation and the locked fibula | WHO Time Out before incision (valid) and Knee flexed, a posterolateral longitudinal incision of about 15 cm behind the left lateral malleolus, opened in layers with the superficial peroneal nerve protected (valid) | checklist procedure |
| 16 | The operation | Unlock the fibula by traction under direct vision, reduce the syndesmosis and hold it with a 2.0 mm K-wire | WHO Time Out before incision (valid) and Explore: the lateral malleolar fracture, the syndesmotic dislocation and the locked fibula (valid) and decision `unlock-method` answered | checklist procedure |
| 17 | The operation | Reduce the lateral malleolus, hold it with K-wires, then fix it with an anatomical locking plate (9 locking screws) and 2 lag screws | WHO Time Out before incision (valid) and Unlock the fibula by traction under direct vision, reduce the syndesmosis and hold it with a 2.0 mm K-wire (valid) | checklist procedure |
| 18 | The operation | Expose the posterior malleolus between the peronei and flexor hallucis longus, reduce it anatomically under vision and fix it with a plate and 4 screws | WHO Time Out before incision (valid) and Reduce the lateral malleolus, hold it with K-wires, then fix it with an anatomical locking plate (9 locking screws) and 2 lag screws (valid) | checklist procedure |
| 19 | The operation | Confirm on the C-arm that the three malleoli and the syndesmosis are reduced, then pass 2 × 1.5 mm K-wires closed into the medial malleolus | WHO Time Out before incision (valid) and Expose the posterior malleolus between the peronei and flexor hallucis longus, reduce it anatomically under vision and fix it with a plate and 4 screws (valid) | checklist procedure |
| 20 | The operation | Place a syndesmotic screw 3 cm above the plafond, from posterolateral fibula to anteromedial tibia at 30°, and recheck under vision and fluoroscopy | WHO Time Out before incision (valid) and Confirm on the C-arm that the three malleoli and the syndesmosis are reduced, then pass 2 × 1.5 mm K-wires closed into the medial malleolus (valid) and decision `syndesmosis` answered | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Place a syndesmotic screw 3 cm above the plafond, from posterolateral fibula to anteromedial tibia at 30°, and recheck under vision and fluoroscopy (valid) | checklist other |
| 22 | The operation | Irrigate and secure haemostasis, leave a suction drain, close in layers, apply a compression dressing and a below-knee plaster in the functional position | WHO Time Out before incision (valid) and Place a syndesmotic screw 3 cm above the plafond, from posterolateral fibula to anteromedial tibia at 30°, and recheck under vision and fluoroscopy (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate and secure haemostasis, leave a suction drain, close in layers, apply a compression dressing and a below-knee plaster in the functional position (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `tourniquet`, `exposure`, `explore`, `unlock`, `fibula-plate`, `posterior-malleolus`, `medial-wires`, `syndesmotic-screw`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** fixation sets and graft material on site, fluoroscopy available and lead protection in place.
- **Time Out:** side and site checked, imaging displayed, implants and graft material confirmed; radiation protection (lead aprons, thyroid shields) on.
- **Sign Out:** fluoroscopy time and dose, implant lot numbers recorded; distal circulation, sensation and movement checked, with compartment syndrome in mind.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Fluoroscopic orthopaedic SOP: site and side confirmed (by fluoroscopy where it applies) before the incision, fluoroscopy used as low as reasonably achievable; implants checked and lot numbers recorded; neurovascular status checked afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `forced-manipulation` Try again to force the ankle back closed, twisting the foot hard into external rotation — [Interpretation] The fibular fragment is locked bone-on-bone behind the posterolateral ridge of the tibia, and closed manoeuvres usually will not free it; external rotation is the very direction of the injury. Repeated forceful attempts worsen blistered soft tissues, compress the foot's vessels, damage the joint cartilage and can fracture bone. Once CT confirms the lock, repeated manipulation stops and open reduction is planned early. [Report] Neither the emergency manipulation nor calcaneal traction corrected the dislocation, and the authors also advise against repeated closed attempts.
- `blind-anterior-dissection` Cut forwards sharply to widen the exposure without finding the superficial peroneal nerve — [Interpretation] The superficial peroneal nerve pierces the deep fascia above the lateral malleolus and runs down and forwards across the front edge of a lateral exposure; blind sharp dissection or hard retraction can cut or stretch it, leaving a numb dorsum of the foot or a painful neuroma. Find and protect it before retracting forwards. [Report] The nerve was protected as the wound was opened.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Bosworth fracture-dislocation: the fibula locked behind the tibia
- **`plan`** — What is the definitive plan? **Key:** Open reduction through a posterolateral approach
- **`risk`** — Before he goes to theatre, what must be confirmed first? (Select all that apply) **Key:** The last anticoagulant dose is far enough back for a spinal–epidural / The tension blisters have settled and the skin over the incision is fit for surgery / Reassess and record the foot's perfusion, pulses, sensation and movement before the anaesthetic
- **`unlock-method`** — At operation the proximal fibular fragment is locked behind the posterolateral tibia. What next? **Key:** Free the fibula under direct vision, reduce and pin the syndesmosis
- **`syndesmosis`** — All three malleoli are fixed and look reduced on the C-arm. The Cotton test (pulling the fibula outwards) opens the tibiofibular space. What do you do? **Key:** A syndesmotic screw above the plafond, angled anteromedially
- **`postop`** — What matters most in the first days after the operation? (Select all that apply) **Key:** Regular checks of the left foot's circulation, sensation and movement, alert to compartment syndrome and a tight plaster / Restart and continue drug thromboprophylaxis on time / Elevate the leg, give analgesia and start early non-weight-bearing exercise in the plaster
- **`evidence`** — What does this one case show? **Key:** One patient did well at 20 months after delayed open reduction

## The reported course (opened in the review phase)

- **Operation record (as reported).** Under combined spinal–epidural anaesthesia he was placed in the right lateral position with an automatic pneumatic tourniquet at the root of the left thigh; after scrubbing, prep, draping and an adhesive film, the leg was elevated and exsanguinated and the tourniquet inflated to 50 kPa. With the knee flexed, a posterolateral longitudinal incision of about 15 cm was made behind the left lateral malleolus and deepened in layers, protecting the superficial peroneal nerve. Findings: a long spiral lateral malleolar fracture running anteroinferior to posterosuperior, comminuted anteriorly; a dislocated syndesmosis with the proximal fibular fragment locked behind the posterolateral tibia; a Tillaux fracture of about 0.5 × 0.5 cm lying free in the joint. The comminuted fragments were left unstripped; the proximal fibular fragment was reduced by traction under direct vision, the syndesmosis reduced and held with a 2.0 K-wire from fibula to tibia; the lateral malleolus was reduced, held with two K-wires across the fracture, and fixed with an anatomical locking plate (9 locking screws) and 2 lag screws perpendicular to the fracture; the posterior malleolus was exposed between the peronei and flexor hallucis longus, reduced anatomically under vision and plated with 4 screws; the C-arm showed the three malleoli and the syndesmosis well reduced, and two 1.5 K-wires were passed closed into the medial malleolus; one syndesmotic screw was driven horizontally 3 cm above the plafond from the posterolateral fibula to the anteromedial tibia at 30°. Alignment, joint surface, medial clear space and tibiofibular space were restored and the ankle was stable. After irrigation, haemostasis and a correct count, a suction drain was left, the wound closed in layers, a compression dressing applied and the ankle put in plaster in the functional position. Blood loss about 50 ml, no transfusion; recovery from anaesthesia was smooth and the foot well perfused.
- **Post-operative course and follow-up (as reported).** Afterwards he had analgesia, anticoagulant prophylaxis against leg vein thrombosis, the plaster kept on, and early exercise with non-weight-bearing training. On day 5 the drain came out and films showed the fracture-dislocation reduced, the implants well placed and the syndesmotic dislocation corrected. The syndesmotic screw came out after a little over 2 months, with the fractures healing well and the syndesmosis stable. At 17 months all the implants were removed, with sound union and a good tibiofibular relationship. Three months after implant removal the left ankle dorsiflexed 0–17.4° and plantarflexed 0–32°. At 20 months his ankle function was good, AOFAS 90, with no signs of post-traumatic arthritis; the wound had healed without complications.

## What the report does not say

- Allergies, regular medicines, fasting time, smoking and alcohol, height and weight are not recorded in the report.
- Vital signs, pre-operative test results, the anticoagulant and its dose, antibiotic prophylaxis, tourniquet time, operating time and the handling of the free Tillaux fragment are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 007 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the fracture and bone reconstruction surgery module). The simulation is set just before the planned operation (about a week after injury, in calcaneal traction), with the examination as found on admission. Antibiotic prophylaxis, positioning pads, when the traction came down, when the tourniquet was released, the neurovascular baseline recorded again before the anaesthetic, the anticoagulant-interval check before the neuraxial block and the restart of thromboprophylaxis are teaching design on the guidance; the anaesthetic, position and operative steps come from the report. The report's tourniquet pressure was 50 kPa; in the simulation it is set from the systolic pressure after BOAST (2021). The syndesmotic instability comes from the discussion ('the injury was found with the Cotton test') and is placed as an intra-operative decision. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The text is the PDF's embedded text, checked item by item: age 33, 7 hours after injury, admitted 2022-02-10, tourniquet 50 kPa, incision about 15 cm, Tillaux fragment 0.5 × 0.5 cm, K-wires '2.0' and '1.5' (read as mm), 9 locking screws, 2 lag screws, 4 posterior screws, 3 cm above the plafond at 30°, blood loss about 50 ml, day 5, a little over 2 months, 17 months, dorsiflexion 0–17.4°, plantarflexion 0–32°, AOFAS 90 at 20 months.
- To verify: The five facts in the collaborator's evidence package agree with the PDF.
- To verify: The ASRA guideline is updated from the 4th edition (2018) to the 5th (2025): its title, authors and journal were checked in PubMed, but its full text could not be opened. The 12-hour and 24-hour intervals agree with the SOAP 2018 statement, which was read; the line on severe renal impairment was not checked in the 5th edition itself.
- Source inconsistency: Timing: the course says surgery waited for the soft tissues and the discussion says 'about a week'; no exact date is given, and the simulation uses about a week.
- Source inconsistency: First films after the operation: the abstract says day 3, the text and Figure 4 say day 5, after the drain came out; the simulation follows the text.
- DOI: the source prints `10.3760/cma.cmcr20250509-01871`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 柳宁强, 郭强, 付战利, 郗海涛. Bosworth骨折复位内固定手术治疗1例. 中国临床案例成果数据库. 2026;8.
2. Kopp SL, Vandermeulen E, McBane RD, Perlas A, Leffert L, Horlocker T. Regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy: American Society of Regional Anesthesia and Pain Medicine Evidence-Based Guidelines (fifth edition). Reg Anesth Pain Med. 2026;51(11):1233-1261 (first published online in 2025).
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ASRA Pain Medicine evidence-based guidelines: regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy (5th edition, 2025; citation confirmed, full text not read); British Orthopaedic Association Standards for Trauma (BOAST): The Safe Use of Intraoperative Tourniquets (2021).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1666445/case.json --strict
npm run cc -- cases verify cmcr-1666445
npm run cc -- exec --case cmcr-1666445 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/007.json`; edit the brief, not this file.
