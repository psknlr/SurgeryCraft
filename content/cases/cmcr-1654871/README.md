# cmcr-1654871: Swelling of both sides of the scrotum for ten days · 65-year-old man (SOP case, dataset item 111)

双侧阴囊肿胀10天

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (urology); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | urology / zh-CN + en |
| SOP module | `urology` — Urological surgery (泌尿外科手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 111 (`dataset/111_1654871_福尼尔坏疽负压清创治疗并阴囊重建一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise Fournier's gangrene from the history, the scrotal signs and the CT, and tell it from epididymo-orchitis and cellulitis
2. Arrange emergency debridement and drainage with empirical broad-spectrum antibiotics by the IDSA 2014 and EAU guidance, without delay for observation or tests
3. Carry out incision, drainage, debridement, irrigation and VSD under local anaesthesia through the WHO checklist, using local anaesthetic safely
4. Plan the aftercare: antibiotics adjusted to the culture, insulin, VSD care and the timing of delayed reconstruction
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 65-year-old man with a painful swollen scrotum for 10 days, feverish at the start; seven days of antibiotics elsewhere have not helped, the pain is worse and the scrotal skin has gone black with black fluid oozing. Known diabetic. Chief complaint: Swelling of both sides of the scrotum for 10 days.

**History (as the patient gives it).**
- `hpi` — Ten days ago my scrotum started to swell and hurt, it felt hot, and I had a fever — 38 degrees. The other hospital did an ultrasound, said the left testicle was inflamed and gave me antibiotics for seven days, but the fever didn't go and the pain kept getting worse.
- `skin` — After a few days on the tablets a patch of the skin went black, black fluid started leaking out, and in places the skin has come away.
- `trauma` — No — no injury, and nothing bit me.
- `urinary` — I can pass water on my own, and I haven't seen any blood or pus in it.
- `pmh` — I've got diabetes, and I've never really kept my sugar under control.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General appearance and vital signs: No fever, no hypotension, pulse and breathing normal; in pain, alert.
- `scrotum` Inspect and palpate the scrotum: Both sides of the scrotum swollen and painful; a patch of blackened skin with black fluid oozing from it.

**Records (available from the start).**
- `labs` Admission blood and urine tests (essential): White cells 3.8 × 10⁹/L, neutrophils 6.67 × 10⁹/L, lymphocytes 0.33 × 10⁹/L, haemoglobin 80 g/L; procalcitonin 0.15 ng/mL, CRP 55.55 mg/L; hepatitis B and HIV negative; urine white cells 15/μL; fasting glucose 7.2 mmol/L; sodium, potassium and chloride normal. (The neutrophil count is higher than the total white count, as printed.)
- `scrotal-ct` Scrotal CT, non-contrast (report, day 9 of the illness) (essential): Both sides of the scrotum enlarged, with gas in the skin, an air–fluid level in places and swollen subcutaneous tissue; no enlarged inguinal nodes and no subcutaneous gas.
- `scrotal-us` Scrotal ultrasound from the other hospital (at onset) (useful): Left orchitis; left hydrocele.

**Diagnosis.** Fournier's gangrene of the scrotum (necrotising fasciitis of the genitalia); type 2 diabetes, poorly controlled.

**Operation.** Emergency scrotal incision and drainage, debridement and vacuum-sealing drainage (VSD) under local anaesthesia — both sides of the scrotum.

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 8 | Theatre: checks and anaesthesia | Supine with the hips abducted (frog-leg) | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with the hips abducted (frog-leg) (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Meropenem (empirical treatment) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Skin preparation and draping (valid) and Meropenem (empirical treatment) | checklist consult |
| 12 | The operation | Pass a urethral catheter | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Infiltrate local anaesthetic along the incision sites | WHO Time Out before incision (valid) and Pass a urethral catheter (valid) | checklist procedure |
| 14 | The operation | Transverse incisions on both sides, multiple incisions through the dartos with counter-drainage | WHO Time Out before incision (valid) and Infiltrate local anaesthetic along the incision sites (valid) and decision `extent` answered | checklist procedure |
| 15 | The operation | Let out the pus and send the fluid for culture | WHO Time Out before incision (valid) and Transverse incisions on both sides, multiple incisions through the dartos with counter-drainage (valid) | checklist procedure |
| 16 | The operation | Label and send the specimen (read back aloud) | Let out the pus and send the fluid for culture (valid) | checklist other |
| 17 | The operation | Debride thoroughly, opening every space and leaving no dead space | WHO Time Out before incision (valid) and Let out the pus and send the fluid for culture (valid) | checklist procedure |
| 18 | The operation | Irrigate with plenty of warm saline | WHO Time Out before incision (valid) and Debride thoroughly, opening every space and leaving no dead space (valid) | checklist procedure |
| 19 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Irrigate with plenty of warm saline (valid) | checklist other |
| 20 | The operation | Apply the VSD foam and sealing film and connect the suction | WHO Time Out before incision (valid) and Irrigate with plenty of warm saline (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 21 | The operation | WHO Sign Out before the patient leaves theatre | Apply the VSD foam and sealing film and connect the suction (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 22 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 23 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `catheter`, `infiltration`, `incisions`, `drainage`, `debridement`, `irrigation`, `vsd`; the closing count comes
before `vsd`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** organ and side (kidney, ureter, bladder, prostate, testis or scrotum) and renal function (including a solitary kidney) checked; before elective instrumentation of the urinary tract the urine culture known and any infection treated (in an emergency, a culture sent and antibiotic cover given); blood cross-matched where major bleeding is possible; for endoscopic surgery the irrigation fluid and resection equipment checked.
- **Time Out:** organ and side (imaging displayed); for kidney surgery the hilar control, ischaemia time target and collecting-system repair; for endoscopic resection the energy matched to the irrigant (bipolar with saline; monopolar with a non-conductive fluid, watching for absorption syndrome); the conversion plan confirmed.
- **Sign Out:** blood loss, drains and catheter recorded (ischaemia time for kidney surgery, irrigation fluid balance for endoscopic resection); specimen (margins or resected tissue) labelled; renal function, urine output and haematuria monitored afterwards.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Urology SOP: the organ and side first; in kidney surgery the other kidney's function, a short and recorded warm ischaemia time (nephron-sparing surgery), the collecting system repaired and haemostasis checked before closing; before elective endoscopic surgery a sterile urine or a treated infection, an irrigant matched to the energy and a recorded fluid balance.

### Hazards (tempting unsafe acts; each is a safety-critical gate unless marked as a complication)

- `antibiotics-and-wait` Change to a stronger antibiotic and watch for a day or two before deciding on surgery — [Interpretation] Necrotising fasciitis spreads along the fascial planes by the hour and antibiotics cannot reach dead tissue; he has already failed seven days of antibiotics, the skin is black and CT shows gas and fluid levels, so further delay adds spread and death. [Guideline] EAU urological infections guideline (2026): debridement within 24 hours and complete, with immediate intravenous antibiotics covering all the probable organisms.
- `seal-undrained` Seal the negative-pressure dressing on before every pocket is opened and drained — [Interpretation] Negative pressure does not replace debridement: sealed over undrained pus and dead tissue, the infection keeps spreading under the film, out of sight. Open every space, remove dead tissue and irrigate first, then seal. [Report] The first VSD precaution in the discussion: debride thoroughly and leave no dead space.
- `peroxide-washout` (recorded as a complication, unrewarded, no cap) Wash the deep wound out with hydrogen peroxide — [Report] Hydrogen peroxide, then chloramphenicol solution, then saline were used, with no complication recorded; this stays in the historical record for retrospective analysis only and earns no credit. [Guideline] UK MHRA (2014): hydrogen peroxide is contraindicated in closed body cavities and on deep or large wounds and is not used during surgery, because of gas embolism. [Interpretation] His wound is deep with several connected pockets, and peroxide gives off a great deal of oxygen when it meets blood, which can enter a vein; plenty of warm saline is enough.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Fournier's gangrene of the scrotum
- **`plan`** — What is your plan? **Key:** Drain, debride and VSD today, with broad antibiotics
- **`risk`** — Beyond the routine, what most needs its own plan around this emergency operation? **Key:** Treat as sepsis: lactate, fluids, insulin by glucose
- **`extent`** — Both sides of the scrotum are swollen with a patch of black skin. How do you open it up? **Key:** Multiple incisions through the dartos with counter-drainage
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** Adjust the antibiotics to the culture / Glucose at 7.8 to 10 mmol/L, no hypoglycaemia / Second look within 12 to 24 hours; close once clean
- **`evidence`** — What does this one case show? **Key:** A small wound healed with drainage, VSD and a delayed local flap

## The reported course (opened in the review phase)

- **Operation record (as reported).** Emergency scrotal incision and drainage under local anaesthesia: a urethral catheter first; transverse incisions on both sides of the scrotum, with multiple incisions through skin and subcutaneous tissue right through the dartos and counter-drainage; dark brown, foul-smelling fluid, collected and sent for testing; thorough washout with hydrogen peroxide, chloramphenicol solution and saline and debridement leaving no gaps; sponge-like foam and sealing film over the scrotal wound, connected to a drain and suction for VSD. On day 11, scrotal reconstruction: before it the wound was granulating without real discharge; the defect was under 50 %, so the edges were trimmed and scrotal advancement flaps brought together for a tension-free closure, with a rubber-strip drain.
- **Post-operative course and follow-up (as reported).** Meropenem 1 g IV every 8 hours from immediately after the operation; with no growth on the day-3 culture, changed to levofloxacin 0.5 g IV once daily; insulin for his glucose; continuous VSD on the scrotal wound; flurbiprofen axetil 100 mg IV once daily for pain; one dressing change on day 7. After the reconstruction the rubber strip came out on day 1, the wound was dressed daily and cefoxitin 2 g IV twice daily given; the wound dried and healed well, healed fully seven days after the reconstruction, and he went home with no recurrence (the length of follow-up is not recorded).

## What the report does not say

- Allergies, usual medicines, fasting time, previous operations, smoking, alcohol and family history are not recorded in the report.
- Height and weight, the vital-sign values, the local anaesthetic and volume, the extent of debridement, the suction pressure and the length of follow-up are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 111 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the urological surgery module). The report describes two operations; the simulation follows the emergency incision, drainage, debridement and VSD under local anaesthesia on the day of admission, with the day-11 scrotal advancement-flap reconstruction in the post-operative decision and the review. Meropenem's drug and dose are the report's (started immediately after the operation); giving the first dose before the incision is teaching design on the guidance, as are the position and the local anaesthetic safety details. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is a text PDF; its numbers (38 °C; 7 days; day 9; white cells 3.8, neutrophils 6.67 and lymphocytes 0.33 × 10⁹/L; Hb 80 g/L; procalcitonin 0.15 ng/mL; CRP 55.55 mg/L; urine white cells 15/μL; fasting glucose 7.2 mmol/L; meropenem 1 g every 8 h; levofloxacin 0.5 g daily; flurbiprofen axetil 100 mg daily; cefoxitin 2 g twice daily; days 3, 7 and 11; defect under 50 %) are entered as printed.
- To verify: The English title is printed 'Threatment of Fournier's gangrene…'; the spelling is corrected to 'Treatment'.
- Source inconsistency: The neutrophil count (6.67 × 10⁹/L) is higher than the total white count (3.8 × 10⁹/L), as printed; the simulation lists both without inferring which is right.
- Source inconsistency: The CT report gives both 'gas in the skin' and 'no subcutaneous gas', as printed.
- DOI: `10.3969/j.issn.1003-6350.2024.11.026` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 辜祖玄, 姚海军, 潘惟昕, 郑大超, 谢敏凯, 万祥, 等. 福尼尔坏疽负压清创治疗并阴囊重建一例. 海南医学. 2024;35(11):1654-1657. doi:10.3969/j.issn.1003-6350.2024.11.026
2. Hagedorn JC, Wessells H. A contemporary update on Fournier's gangrene. Nat Rev Urol. 2017;14(4):205-214.
3. Karian LS, Chung SY, Lee ES. Reconstruction of defects after Fournier gangrene: a systematic review. Eplasty. 2015;15:e18.
4. European Association of Urology. EAU Guidelines on Urological Infections. Arnhem: EAU Guidelines Office; 2026.
5. Sartelli M, Guirao X, Hardcastle TC, et al. 2018 WSES/SIS-E consensus conference: recommendations for the management of skin and soft-tissue infections. World J Emerg Surg. 2018;13:58.
6. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
7. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
8. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
9. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
10. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
11. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); IDSA Practice Guidelines for the Diagnosis and Management of Skin and Soft Tissue Infections (2014 update); EAU Guidelines on Urological Infections (2026); UK MHRA Drug Safety Update: hydrogen peroxide in surgery (December 2014); UK MHRA Drug Safety Update: SGLT2 inhibitors and Fournier's gangrene (February 2019); WSES/SIS-E consensus conference: management of skin and soft-tissue infections (2018).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654871/case.json --strict
npm run cc -- cases verify cmcr-1654871
npm run cc -- exec --case cmcr-1654871 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/111.json`; edit the brief, not this file.
