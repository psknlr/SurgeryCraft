# cmcr-1654702: Yellow skin and eyes noticed a week ago · 4-year-old girl (SOP case, dataset item 113)

发现皮肤、眼睛发黄1周

| Case card | Value |
|---|---|
| Setting / facility | The robotic theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 55 minutes |
| Specialty / languages | pediatric-surgery, hepatobiliary-surgery / zh-CN + en |
| SOP module | `robotic` — Robot-assisted surgery (机器人辅助手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 113 (`dataset/113_1654702_机器人辅助手术治疗儿童胆总管横纹肌肉瘤一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a duct mass mistaken for a choledochal cyst from hypoechoic filling on ultrasound and enhancement on CT
2. Explain the metastatic work-up and tissue diagnosis a suspected malignant biliary mass in a child needs before surgery, and why the order of treatment is settled first
3. Plan weight-based drugs, fluids and warming for a 4-year-old with obstructive jaundice
4. Explain why the involved duct is excised unopened with a Roux-en-Y hepaticojejunostomy, and how the tumour is kept from being entered
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 4-year-old girl with her parent. A week ago her parents noticed her skin and eyes were yellow; tests at another hospital showed raised liver enzymes and bilirubin, and she has been referred here for further treatment, admitted electively. Chief complaint: Jaundice noticed a week ago.

**History (as the companion gives it).**
- `hpi` — A week ago we noticed her eyes and skin had gone yellow.
- `outside` — The other hospital did blood tests and said her liver enzymes and bilirubin were high. They also did an MRI of the bile ducts — the ducts inside the liver were wider and the common bile duct had swollen into a cyst. They called it a type I choledochal cyst and sent us here for the operation.
- `pmh` — What illnesses she's had before — we couldn't list them for you; it would be in her notes. *(unrecorded: the companion cannot say)*
- `psh` — Whether she's had any operations before — we can't say for certain. *(unrecorded: the companion cannot say)*
- `medications` — What medicines she takes — we couldn't say; we don't remember the names. *(unrecorded: the companion cannot say)*
- `allergies` — Whether my child is allergic to any medicine — I honestly couldn't say. *(unrecorded: the companion cannot say)*
- `fasting` — When my child last ate or drank — I don't remember exactly. *(unrecorded: the companion cannot say)*
- `family` — We don't really know about illness in the family. *(unrecorded: the companion cannot say)*

**Examination.**
- `skin` Look at the skin, sclerae and mucosa: Generalised yellow staining of the skin and mucosa.
- `abdomen` Palpate the abdomen: A solid mass about 3 cm across in the right upper quadrant, ill-defined and poorly mobile, not obviously tender; the liver is not palpable below the costal margin.

**Records (available from the start).**
- `outside-mrcp` Outside hospital record (bloods and MRCP) (useful): Other hospital: raised transaminases and direct bilirubin; MRCP showed widened intrahepatic ducts and cystic dilatation of the common bile duct, diagnosed as a type I choledochal cyst.
- `labs` Pre-operative blood tests (essential): ALT 170 U/L, AST 151 U/L, GGT 371 U/L, ALP 578 U/L, total bilirubin 147 µmol/L, direct bilirubin 139 µmol/L, procalcitonin 0.333 ng/mL; the other liver infection markers and the tumour markers show nothing obviously abnormal.
- `ultrasound` Liver and biliary ultrasound (useful): Intra- and extrahepatic duct dilatation; the extrahepatic duct is cystically dilated and filled with hypoechoic material — a mass needs to be excluded.
- `ct` Contrast-enhanced abdominal CT (essential): Plain: the common bile duct is cystically dilated with a slightly low-density mass inside it; the gallbladder is small, with a punctate high density in it. Contrast: the mass in the hilar duct and common bile duct enhances, indicating a space-occupying lesion. No abnormal retroperitoneal enhancement or enlarged nodes.
- `staging` Metastatic work-up: head and chest CT, bone scan, bone marrow aspirate (useful): Plain head and chest CT, bone scan and bone marrow aspirate: no metastasis.

**Diagnosis.** A space-occupying lesion of the common bile duct with obstructive jaundice (diagnosed elsewhere as a type I choledochal cyst, revised after contrast CT); no distant metastasis.

**Operation.** Robot-assisted excision of the common bile duct tumour with Roux-en-Y hepaticojejunostomy — the common bile duct (from the hilum to its pancreatic segment).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 8 | Theatre: checks and anaesthesia | Supine | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | 8 mm robotic camera through the umbilicus and pneumoperitoneum | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Two 8 mm arm ports and a 5 mm assistant port under vision; dock the robot | WHO Time Out before incision (valid) and 8 mm robotic camera through the umbilicus and pneumoperitoneum (valid) | checklist procedure |
| 14 | The operation | Explore the abdomen and the hilum | WHO Time Out before incision (valid) and Two 8 mm arm ports and a 5 mm assistant port under vision; dock the robot (valid) | checklist procedure |
| 15 | The operation | Mark the jejunum, extracorporeal jejunojejunostomy through the umbilicus, biliary limb up behind the colon | WHO Time Out before incision (valid) and Explore the abdomen and the hilum (valid) | checklist procedure |
| 16 | The operation | Hitch the liver to expose the hilum, free the gallbladder down to the duct, deal with the cystic artery | WHO Time Out before incision (valid) and Mark the jejunum, extracorporeal jejunojejunostomy through the umbilicus, biliary limb up behind the colon (valid) | checklist procedure |
| 17 | The operation | Free the duct that holds the tumour, keep its wall intact, and take a small liver sample | WHO Time Out before incision (valid) and Hitch the liver to expose the hilum, free the gallbladder down to the duct, deal with the cystic artery (valid) | checklist procedure |
| 18 | The operation | Excise the dilated duct unopened to tumour-free ends and trim the hepatic duct stump | WHO Time Out before incision (valid) and Free the duct that holds the tumour, keep its wall intact, and take a small liver sample (valid) and decision `duct-plan` answered | checklist procedure |
| 19 | The operation | Hepaticojejunostomy and closing the mesocolic window | WHO Time Out before incision (valid) and Excise the dilated duct unopened to tumour-free ends and trim the hepatic duct stump (valid) | checklist procedure |
| 20 | The operation | Retrieve the specimen bag through the umbilicus | WHO Time Out before incision (valid) and Hepaticojejunostomy and closing the mesocolic window (valid) | checklist procedure |
| 21 | The operation | Label and send the specimen (read back aloud) | Retrieve the specimen bag through the umbilicus (valid) | checklist other |
| 22 | The operation | Wash out the hilum, check for bleeding and bile, leave a drain | WHO Time Out before incision (valid) and Retrieve the specimen bag through the umbilicus (valid) | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Wash out the hilum, check for bleeding and bile, leave a drain (valid) | checklist other |
| 24 | The operation | Undock, release the pneumoperitoneum and close | WHO Time Out before incision (valid) and Wash out the hilum, check for bleeding and bile, leave a drain (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Undock, release the pneumoperitoneum and close (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `ports`, `explore`, `jejunojejunostomy`, `hilum`, `choledochotomy`, `duct-excision`, `hepaticojejunostomy`, `retrieval`, `washout`, `closure`; the closing count comes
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

- `piecemeal` Open the duct and pull the grape-like tumour out in pieces with forceps — [Interpretation] Breaking the tumour can spread its cells into the abdomen, raises the risk of local recurrence and means the resection no longer counts as complete, which usually calls for heavier treatment afterwards. Leave the duct shut, take it out in one piece with the tumour inside and bag it at once. [Report] The team did open the duct, but removed the tumour whole and stressed careful dissection to lower the risk of rupture.
- `blind-hilar-division` Divide the duct high at the hilum without identifying both hepatic ducts — [Interpretation] A child's hilar structures are small: dividing blind and high can cut the right, left or an accessory duct, causing a bile leak, stricture and segmental cholangitis. Identify the confluence, both hepatic ducts and any accessory duct first, then divide at the common hepatic duct. [Report] Here both ducts were patent and there was no accessory right duct.

## Decisions and their keys

- **`diagnosis`** — With the examination and the contrast CT, what is the working diagnosis now? **Key:** A mass in the common bile duct causing obstructive jaundice
- **`plan`** — A possibly malignant mass in the common bile duct — what next? **Key:** Stage it, get tissue, and agree the order of treatment with paediatric oncology
- **`risk`** — Beyond the routine, what does this child's operation most need prepared? **Key:** Weight-based drugs and fluids, warmth, low gas pressure, clotting and vitamin K
- **`duct-plan`** — The duct is free and its wall whole. A solid tumour fills it from the cystic duct junction into the pancreatic segment. How do you take it out? **Key:** Take the duct out unopened between tumour-free ends, then a hepaticojejunostomy
- **`postop`** — In the first days after the operation, what are the priorities? (Select all that apply) **Key:** Watch the drain and the bilirubin for bile leak, bleeding or anastomotic trouble / Weight-based analgesia and fluids, and feeding as bowel function returns / Await the pathology and involve paediatric oncology for combined treatment
- **`evidence`** — What does this one case show? **Key:** In one child, robotic excision with a hepaticojejunostomy worked; home on day 7

## The reported course (opened in the review phase)

- **Operation record (as reported).** Once anaesthetised she was placed supine, prepped and draped, and the da Vinci arms connected; the 8 mm robotic stereo camera went in through the umbilicus and the pneumoperitoneum was set up; two 8 mm trocars in the left and right upper abdomen took arms 1 and 2, and a 5 mm trocar in the right mid-abdomen served the assistant. A tumour of about 2.5 × 2.5 × 5 cm lay within the hilar bile duct. The jejunum 15 cm from the ligament of Treitz was marked, the camera withdrawn, the loop brought out through the umbilical incision and divided, the distal end closed and the proximal end joined end-to-side 15 cm below it; with no narrowing or leak the mesenteric defect was closed and the bowel returned. With the camera back, the distal jejunal end was brought behind the transverse colon to the hilum. Sutures through the abdominal wall hitched up the gallbladder and round ligament to expose the hilum; the gallbladder was freed to the common bile duct and the cystic artery dealt with. The front of the duct was freed and opened: an irregular, grape-like solid tumour filled it from the cystic duct junction into the pancreatic segment, stuck to the wall; it was stripped out whole and bagged with a small piece of liver. The dilated duct was excised — clipped and divided distally where it narrowed free of tumour, divided proximally at the common hepatic duct; no tumour remained, both hepatic ducts were patent with no accessory right duct, and the stump was trimmed into a trumpet. A 1.5 cm longitudinal enterotomy about 1 cm below the jejunal end was sewn to the common hepatic duct with a running suture and the mesocolic window closed. The bag came out through the umbilicus to pathology. The hilum was irrigated; no bleeding, no bile leak; one drain; wounds closed.
- **Pathology report (as reported).** The liver sample was free of tumour; the bile duct mass was a mesenchymal tumour whose immunohistochemistry fitted botryoid rhabdomyosarcoma.
- **Post-operative course and follow-up (as reported).** The nasogastric tube came out on day 3 and bowel function returned gradually; liquids started and the drain came out on day 4; a CT on day 5 showed no significant collection and the hepaticojejunostomy in view; she went home on day 7. The report records no treatment or follow-up after discharge.

## What the report does not say

- Weight and height, past history, medicines, allergies, fasting time, birth and immunisation history and family history are not recorded in the report.
- Vital signs, clotting, the anaesthetic technique, gas pressure, operating time, blood loss and any treatment or follow-up after discharge are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 113 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the robot-assisted surgery module). The report describes a da Vinci robot-assisted operation, so the robotic module is used. It says only 'once anaesthetised', so the general anaesthetic is teaching design; the supine position, ports, operative steps and sizes are the report's. As a child: consent with her parents, a parent present who answers the history, and monitor values simulated for a 4-year-old with matching alarm limits; weight-based antibiotic prophylaxis and paediatric VTE practice are teaching design. The report records no biopsy before surgery and the team opened the duct to strip the tumour out; the teaching workflow asks for tissue before the order of treatment is set and takes the duct out unopened, while the operation record is kept as printed. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is the PDF text layer (not OCR) and the numbers are as printed: bilirubin 147/139 µmol/L, procalcitonin 0.333 ng/mL, tumour about 2.5 × 2.5 × 5 cm, jejunum marked 15 cm from Treitz, the end-to-side anastomosis 15 cm below the distal end, enterotomy about 1.5 cm. A 15 cm biliary limb is shorter than the usual 35 to 40 cm; a randomised study of 218 children with choledochal cysts (J Pediatr Surg 2010) found a limb shortened to the size of the child as effective.
- To verify: 'The other liver infection markers' is taken to mean hepatitis virus and similar markers.
- Source inconsistency: The right upper quadrant mass is 'about 3 cm' on examination and the tumour about 2.5 × 2.5 × 5 cm at operation — different measurements, each quoted as printed.
- Source inconsistency: The report writes that the tumour was 'stripped out whole' and 'no tumour remained', but it was stuck to the wall, was stripped from inside the duct, and no margin histology is given: whether this was a complete resection cannot be judged.
- DOI: `10.13499/j.cnki.fqjwkzz.2024.11.878` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 秦晓晗, 谢潭, 赵鸽, 贾佳, 张大. 机器人辅助手术治疗儿童胆总管横纹肌肉瘤一例. 腹腔镜外科杂志. 2024;29(11):878-880. doi:10.13499/j.cnki.fqjwkzz.2024.11.878
2. Urla C, Warmann SW, Sparber-Sauer M, Schuck A, Leuschner I, Klingebiel T, et al. Treatment and outcome of the patients with rhabdomyosarcoma of the biliary tree: experience of the Cooperative Weichteilsarkom Studiengruppe (CWS). BMC Cancer. 2019;19(1):945.
3. Gallego S, Bernabeu D, Garrido-Pontnou M, Guillen G, Hindi N, Juan-Ribelles A, et al. GEIS-SEHOP clinical practice guidelines for the treatment of rhabdomyosarcoma. Clin Transl Oncol. 2021;23(12):2460-2473.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Herron DM, Marohn M; SAGES-MIRA Robotic Surgery Consensus Group. A consensus document on robotic surgery. Surg Endosc. 2008;22(2):313-325.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); SAGES-MIRA consensus document on robotic surgery (2008); GEIS-SEHOP clinical practice guidelines for the treatment of rhabdomyosarcoma (2021).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654702/case.json --strict
npm run cc -- cases verify cmcr-1654702
npm run cc -- exec --case cmcr-1654702 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/113.json`; edit the brief, not this file.
