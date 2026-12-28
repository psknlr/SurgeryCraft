# Physiology of the model

This file lists every number in `src/core/body.ts`, `src/core/blood.ts` and `src/core/tissue.ts` that stands for
something measurable, sets it beside a published value, and says whether the two agree. Records were read through
PubMed except where another source is named. Each row says whether the full text or only the abstract was read.

Two conventions have to be stated first, because most of the apparent disagreements in the stiffness table
follow from them.

1. `kPa` in `tissue.ts` is read by the tools as a resistance to being pushed into and cut, that is, a
   Young's-modulus-like stiffness. Elastography papers usually report the shear modulus `G`. For soft tissue
   `E` is about `3G`, so an elastography figure of 2 kPa corresponds to about 6 kPa in the code's units. Where a
   tissue is strongly anisotropic, such as tendon and dura, the code's figure is a transverse stiffness and the
   published figure is an axial tensile modulus. Those two differ by orders of magnitude in the tissue itself.
2. A tool's reach `r` in `tools.ts` is in hundredths of the field width, so its radius in millimetres is
   `r * size / 100`. The worked examples below use a 100 mm field, where one unit is one millimetre.

Figures labelled "measured" were produced by running the model itself in short throwaway scripts, which are not kept, on a
70 kg male of 45 years with a baseline of 75 beats per minute and 120/75 mmHg.

## Blood volume

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Adult man | 70 mL/kg (`body.ts:35`) | 70 mL/kg for males, listed as a conventional weight-based estimate | Lee 2019, J Extra Corpor Technol, PMID 31239578 | abstract | yes |
| Adult woman | 65 mL/kg (`body.ts:35`) | 65 mL/kg for females in the same convention | Lee 2019, PMID 31239578 | abstract | yes |
| Dependence on anything but weight and sex | none | the same source finds every weight-based estimate over-reads at low haematocrit and under-reads at high haematocrit | Lee 2019, PMID 31239578 | abstract | the code leaves this out by design |
| Neonate 85, infant 80, child 75 mL/kg (`body.ts:35`) | 85 / 80 / 75 | no source found, chosen by judgement | | | |
| Weight for age (`body.ts:36`) | 3.5 kg at birth rising to 68 kg | no source found, chosen by judgement | | | |

## Pressure and rate as blood is lost

Measured in the model by bleeding each step over three minutes and then letting the reflex settle for two minutes.

| Loss | Awake, measured | Under general anaesthesia, measured |
| --- | --- | --- |
| 0 | 118/73, MAP 90, HR 75 | 93/57, MAP 70, HR 72 |
| 10 % (490 mL) | 111/73, MAP 88, HR 81 | 86/56, MAP 68, HR 76 |
| 20 % (980 mL) | 103/73, MAP 85, HR 88 | 79/55, MAP 64, HR 82 |
| 30 % (1470 mL) | 94/72, MAP 80, HR 99 | 70/53, MAP 59, HR 90 |
| 40 % (1960 mL) | 83/69, MAP 74, HR 113 | 60/49, MAP 53, HR 101 |

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Heart rate at 40 % loss, awake | 113 | median 95 beats per minute observed at estimated class 4 loss, rising from 82 at class 1; the authors state the change is real but smaller than the ATLS classification predicts | Guly 2011, Resuscitation, PMID 21349628, doi:10.1016/j.resuscitation.2011.01.013 | abstract | roughly. The model rises more steeply than the observed data and much less than the ATLS teaching it sits between |
| Systolic pressure at 40 % loss, awake | 83 mmHg | median systolic fell from 135 to 120 mmHg across the same four estimated classes | Guly 2011, PMID 21349628 | abstract | no. The model drops systolic pressure further than the registry data |
| Rate and pressure move together | they do | in blunt trauma grouped by rate, median systolic fell from 128 mmHg below 100 beats per minute to 114 mmHg above 140 | Guly 2010, Resuscitation, PMID 20619954, doi:10.1016/j.resuscitation.2010.04.007 | abstract | yes in direction, steeper in size |
| Stroke volume against volume left (`body.ts:98`) | 76 % at 80 % volume, 48 % at 60 % | no source found for the curve itself, chosen by judgement | | | |
| Central venous pressure (`body.ts:175`) | 6 mmHg at full volume, 3.1 at 80 %, 2.1 at 70 % | no source found, chosen by judgement | | | |
| Mean pressure from systolic and diastolic (`body.ts:69`) | diastolic plus a third of the pulse pressure | no source found, chosen by judgement; this is the standard bedside formula | | | |

## The reflex and how the anaesthetic blunts it

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Reflex gain asleep (`body.ts:159`) | 0.6 of the awake gain | general anaesthesia attenuates autonomic function and baroreflex control; the degree is reported as a change in symbolic and spectral indices rather than as a single factor | Guzzetti 2015, Physiol Meas, PMID 25798537, doi:10.1088/0967-3334/36/4/715 | abstract | roughly. Direction confirmed, no published factor to compare with |
| The reflex still works under anaesthesia | yes, at reduced gain | systolic pressure still drives heart period under both propofol and sevoflurane, so the reflex is present, not abolished | Bassani 2012, Comput Biol Med, PMID 21457951, doi:10.1016/j.compbiomed.2011.03.005 | abstract | yes |
| Pressure the reflex defends under general anaesthesia (`body.ts:157`) | 0.8 of the awake set point, measured MAP 70 against 90 | hypotension defined as a fall of 20 % in mean arterial pressure occurred in 60 % of patients given propofol without a pressor | Farhan 2015, J Anaesthesiol Clin Pharmacol, PMID 26702213, doi:10.4103/0970-9185.169083 | abstract | yes |
| Pressure defended under neuraxial block (`body.ts:157`) | 0.88 of the set point, measured MAP 79 | hypotension, defined as a fall of at least 20 % in systolic pressure, occurred in 33 % of elective caesarean sections under spinal block | Martínez Navas 2000, Rev Esp Anestesiol Reanim, PMID 10902448 | abstract (English abstract of a Spanish paper) | roughly. The model's standing fall is smaller than the threshold those studies use, and in them only a third of patients crossed it |
| Incidence of neuraxial hypotension without a pressor | not modelled as an incidence | 70 % with prophylactic ephedrine and 93 % with prophylactic phenylephrine in one caesarean trial | Magalhães 2009, Rev Bras Anestesiol, PMID 19374211, doi:10.1590/s0034-70942009000100003 | abstract | the model has a fixed fall rather than a distribution |
| Highest rate the reflex can reach (`body.ts:160`) | `208 - 0.7 * age` | `208 - 0.7 * age` from a meta-analysis of 351 studies, cross-validated at `209 - 0.7 * age` | Tanaka 2001, J Am Coll Cardiol, PMID 11153730, doi:10.1016/s0735-1097(00)01054-8 | abstract | yes, the same equation |
| Pain adds to rate and tone (`body.ts:161`, `body.ts:167`) | 30 % on rate, 16 % on tone at full pain; measured MAP 90 to 94, HR 75 to 78 | no source found, chosen by judgement | | | |

## Gas in the belly

Measured by insufflating a settled body under general anaesthesia and reading the monitor at intervals.

| Pressure set | end-tidal CO2 at 30 s | at 60 s and after | MAP | HR |
| --- | --- | --- | --- | --- |
| 8 mmHg | 38.6 | 39.0 | 72 | 71 |
| 12 mmHg | 40.0 | 40.5 | 73 | 71 |
| 15 mmHg | 40.9 | 41.3 | 73 | 71 |
| 20 mmHg | 40.7 | 40.4 | 72 | 74 |

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Rise in end-tidal CO2 at 12 mmHg | 4.5 mmHg, that is 12 % | 42 mL/min of CO2 absorbed from the peritoneum at 15 minutes, raising pulmonary CO2 output by about 30 %, with a 20 to 30 % rise in minute ventilation needed to hold normocapnia | Tan 1992, Can J Anaesth, PMID 1394755, doi:10.1007/BF03008229 | abstract | no. At fixed ventilation the published absorption implies a rise of about 20 to 30 %, not 12 % |
| Ceiling on end-tidal CO2 in a child at a low pressure | model has no ceiling | with intra-abdominal pressure held below 10 mmHg in children, end-tidal CO2 rose in every patient but never exceeded 45 mmHg | Mattioli 2003, Surg Endosc, PMID 12582762, doi:10.1007/s00464-002-9077-2 | abstract | the model's 40.5 mmHg at 12 mmHg sits inside this |
| Time to reach the plateau (`body.ts:113`, `on: 25`) | about 60 s | end-tidal CO2 rose gradually and peaked about 30 minutes after insufflation began | Kondoh 1996, J Anesth, PMID 23839559, doi:10.1007/BF02482075 | abstract | no. The model settles about thirty times faster |
| Rise in mean pressure | 3 mmHg, that is 4 % | mean pressure rose 42 % and systemic vascular resistance 62 % immediately on insufflating to 10 mmHg, with cardiac index down 12 % | Kondoh 1996, PMID 23839559 | abstract | no, far smaller in the model |
| The same, in a second series | | at 12 mmHg there was no significant change in stroke volume; raising the pressure to 20 mmHg lowered stroke volume and then raised mean pressure and resistance | Mertens zur Borg 2004, Surg Endosc, PMID 15108115, doi:10.1007/s00464-003-8817-2 | abstract | roughly. This series supports a small effect at 12 mmHg, so the published range is wide |
| Rise in mean pressure, children | 4 % | mean pressure, airway pressure and end-tidal CO2 all changed significantly at 12 mmHg in children | Lorenzo 2006, J Urol, PMID 16516022, doi:10.1016/S0022-5347(05)00668-3 | abstract | roughly in direction |
| Change in heart rate | up 5 % per 12 mmHg | heart rate did not change with insufflation at 12 mmHg in children | Lorenzo 2006, PMID 16516022 | abstract | yes, both are near zero |
| Resistance rises and output falls (`body.ts:113`) | resistance up 20 %, output down 10 % at 12 mmHg | the direction is agreed in every source above | Kondoh 1996; Mertens zur Borg 2004 | abstracts | yes in direction |

## Bone cement

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Fall in pressure on cementing (`body.ts:107`) | systolic 93 to 86, a fall of 8 %; mean 70 to 66, measured | grade 1 bone cement implantation syndrome is defined as oxygen saturation below 94 % or a fall in systolic pressure of more than 20 % | Olsen 2014, Br J Anaesth, PMID 25031262, doi:10.1093/bja/aeu226 | abstract | no. The code's comment calls the effect a mild grade, but the fall it produces does not reach the published threshold for grade 1 |
| The same definition in a second series | | the same three-grade scale was used, with grade 1 at a systolic fall above 20 % and grade 2 above 40 % | Yang 2021, Orthop Surg, PMID 33274603, doi:10.1111/os.12842 | abstract | confirms the threshold |
| Time to the lowest pressure | 52 s, measured | the lowest pressure came within 10 minutes in 87.5 % of affected patients and within 20 minutes in all of them | Yang 2021, PMID 33274603 | abstract | yes, 52 s lies inside the published window |
| How long the effect lasts (`body.ts:107`, `last: 40`, `off: 40`) | back to baseline by about 120 s | nine of nineteen grade 1 events were self-limiting; the rest needed a vasoconstrictor | Yang 2021, PMID 33274603 | abstract | roughly. A self-limiting event is modelled, a refractory one is not |
| How often it happens | every time cement goes in | 26 % in bone tumour surgery, and 21 % grade 1, 5.1 % grade 2, 1.7 % grade 3 in cemented hemiarthroplasty | Yang 2021, PMID 33274603; Olsen 2014, PMID 25031262 | abstracts | no. The model has no incidence, every case gets the same small dip |

## Tourniquet

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Pressure at which bleeding stops (`theatre.ts:450`) | systolic plus 20 mmHg, measured 113 mmHg under general anaesthesia | the control arm of a randomised trial set the cuff from the patient's systolic pressure plus a margin chosen by the surgeon, which is the same rule | Olivecrona 2012, J Bone Joint Surg Am, PMID 23318611, doi:10.2106/JBJS.K.01492 | abstract | yes in form |
| The size of that margin | 20 mmHg | measured cuff occlusion pressures on thigh and arm had a median of 184 mmHg with a range of 108 to 281, and the authors warn that predictions from limb size are not a good substitute for measurement | Wall 2013, Mil Med, PMID 23756019, doi:10.7205/MILMED-D-12-00490 | abstract | no. The model's threshold is below the published median, so a cuff that would not occlude in a patient stops the bleeding here |
| Safe upper pressure | no upper limit in the model | below 293 mmHg and under 150 minutes was found safe; patients kept at or below 225 mmHg had no postoperative infections | Huang 2015, Orthopedics, PMID 26186313, doi:10.3928/01477447-20150701-06; Olivecrona 2012, PMID 23318611 | abstracts | the model has no harm from a high cuff |

## The heart-lung machine

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Flow on bypass (`body.ts:172`) | 0.82 of normal output | not a published quantity in the source read | | | |
| Mean pressure on bypass | 67 mmHg, measured | the target was 60 mmHg during non-pulsatile cardiopulmonary bypass and 90 mmHg off it | Etz 2009, Ann Thorac Surg, PMID 19463592, doi:10.1016/j.athoracsur.2009.02.101 | abstract | yes |
| Pulse pressure on bypass (`body.ts:92`) | 1 mmHg, so the trace is flat | the same source calls the flow non-pulsatile | Etz 2009, PMID 19463592 | abstract | yes |

## End-tidal CO2 and saturation

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Baseline end-tidal CO2 under general anaesthesia (`body.ts:178`) | 36 mmHg | mean end-tidal CO2 of 31.0 mmHg against an arterial 36.5 mmHg, a gradient of 5.5 mmHg, in ventilated postoperative patients | Russell 1990, Can J Anaesth, PMID 2115404, doi:10.1007/BF03006326 | abstract | roughly. The code's figure is about 5 mmHg high for a ventilated patient |
| The same, in theatre | 36 mmHg | ventilation was set to hold end-tidal CO2 between 32 and 36 mmHg in 105 anaesthetised patients | Casati 1997, Minerva Anestesiol, PMID 9374078 | abstract | yes, at the top of that band |
| Baseline awake (`body.ts:178`) | 38 mmHg | the arterial to end-tidal gradient is smaller awake than under anaesthesia, so a higher end-tidal value awake is expected | Casati 1997, PMID 9374078 | abstract | roughly |
| End-tidal CO2 when output stops (`body.ts:178`) | falls to a quarter of baseline, measured 9.0 mmHg in ventricular fibrillation and asystole | 5 plus or minus 4 mmHg in cardiac arrest patients who were not resuscitated, and 19 plus or minus 14 mmHg in those who were | Callaham 1990, Crit Care Med, PMID 2108000, doi:10.1097/00003246-199004000-00002 | abstract | yes, 9 mmHg lies between the two groups |
| Saturation when output stops | falls to 95.5 % after 90 s, measured | not measured in the source read; the model's fall comes from the output term alone and has no oxygen store behind it | | | no. Saturation should fall much further and faster once there is no circulation |

## Apnoea and the fall in oxygen

The model has no apnoea. `body.ts` never uses the respiratory rate in the saturation equation, so stopping the
breathing changes nothing. Saturation moves only through a scripted effect in a case file, or through the
low-output term above. The comparison below is therefore between the ramp times of those scripted effects and
the measured course of apnoea.

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Time from apnoea to a fall in saturation | not modelled | after preoxygenation to an end-tidal oxygen above 90 %, six of twelve healthy volunteers fell below 95 % saturation, and four below 80 %; the mean apnoea time was 7.0 minutes in those reaching 80 % and 4.1 minutes in those who did not | Heier 2001, Anesthesiology, PMID 11388524, doi:10.1097/00000542-200105000-00011 | abstract | no, the model has no such mechanism |
| Rate of fall once it begins | not modelled | about 30 % per minute from 90 % to 40 % saturation across ages in a computational study, 33 % with an obstructed airway and 26 % with an open one | Hardman 2006, Br J Anaesth, PMID 16873387, doi:10.1093/bja/ael178 | abstract | no |
| Effect of preoxygenation | not modelled | three minutes of tidal breathing, or eight deep breaths in sixty seconds, give the useful apnoea time; four deep breaths in thirty seconds do not | Tanoubi 2009, Can J Anaesth, PMID 19399574, doi:10.1007/s12630-009-9084-z | abstract | no |
| Scripted one-lung ventilation (`c112.ts:43`) | saturation down 4 points and end-tidal CO2 up 3, over 30 s | the sources above describe apnoea, not one-lung ventilation, so no direct comparison was found | | | no source found for this effect, chosen by judgement |
| Oxygen fraction below 35 % during airway work (`c006.ts:43`, `c011.ts:66`) | saturation down 1.5 to 1.8 points | no source found with a matching figure, chosen by judgement | | | |

## Volume given back

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Share of crystalloid that stays in the circulation (`body.ts:142`) | 30 % | the amount of Ringer's needed to restore blood volume is three to five times the volume lost, which is a retained share of 20 to 33 % | Drobin 1999, Anesthesiology, PMID 9915316, doi:10.1097/00000542-199901000-00013 | abstract | yes |
| Retention rises as the patient becomes hypovolaemic | fixed at 30 % | the elimination rate constant fell from 133 to 34 mL/min as 900 mL was withdrawn, so retention rises with hypovolaemia | Drobin 1999, PMID 9915316 | abstract | no, the model's share does not change with volume state |
| Crystalloid leaves the circulation over time | it never leaves | the half-life of the plasma dilution was 16 minutes against 4.5 hours for the fluid in the body, and only 20 % had been excreted at four hours | Olsson 2004, Anesth Analg, PMID 15562086, doi:10.1213/01.ANE.0000134809.07605.3C | abstract | no. Volume given in the model stays in the circulation for the rest of the case |
| Share of blood that stays (`body.ts:142`) | 100 % | not addressed in the sources read | | | |

## Temperature

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Fall in core temperature under general anaesthesia (`body.ts:189`) | 0.43 degrees Celsius per hour, measured | 1.1 degrees Celsius per hour in the unwarmed control group, and 0.6 in a group warmed for an hour beforehand | Camus 1995, J Clin Anesth, PMID 7576673, doi:10.1016/0952-8180(95)00051-i | abstract | no, the model is well under half the unwarmed rate |
| The same, first hour | 0.43 | 1.7 degrees Celsius in the first hour of surgery in the untreated control group, and 2.0 with a vasodilator given at induction | Vassilieff 1994, Anesthesiology, PMID 8291700, doi:10.1097/00000542-199401000-00019 | abstract | no |
| Shape of the fall | linear, forever | the fall is steepest in the first hour and then slows, because it is caused by heat moving from core to periphery | Camus 1995, PMID 7576673; Vassilieff 1994, PMID 8291700 | abstracts | no. A linear fall under-reads the first hour and would over-read a long case |

## Bleeding by vessel size and pressure

`blood.ts:21` computes flow as `60 * 0.05 * area * sqrt(2 * pressure / density)`, that is a free orifice jet
reduced to one twentieth. One square millimetre at 90 mmHg gives 14.3 mL/min. `field.ts:740` sets the opening of
a cut vessel to `pi * r * r * share * 0.6`, so a fully divided vessel bleeds through 60 % of its lumen.

| Vessel | Opening in the model | Rate at MAP 90, measured | Rate at MAP 70, measured |
| --- | --- | --- | --- |
| 1 mm artery | 0.47 mm2 | 7 mL/min | 6 mL/min |
| 2 mm artery | 1.88 mm2 | 27 mL/min | 24 mL/min |
| 4 mm artery | 7.54 mm2 | 108 mL/min | 95 mL/min |
| 2 mm vein | 1.88 mm2 | 9 mL/min at a central pressure of 6 mmHg | |
| 4 mm vein | 7.54 mm2 | 34 mL/min | |
| 8 mm vein | 30.2 mm2 | 136 mL/min | |

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Rate scales with the square root of pressure | it does | no source found for a severed vessel, chosen by judgement; the form is the standard orifice relation | | | |
| The discharge coefficient of 0.05 | 0.05 | no source found. A physical orifice coefficient is 0.6 to 0.8, so this figure is not a discharge coefficient but a calibration that also stands in for the upstream resistance that limits how fast a cut vessel can actually be refilled | | | the label in the comment is wrong, the result is plausible |
| Venous bleeding driven by central pressure plus 3 mmHg (`blood.ts:141`) | 9 mmHg at rest | no source found, chosen by judgement | | | |
| Ooze scaled by mean pressure over 80 (`blood.ts:142`) | linear, capped at 1.6 | no source found, chosen by judgement | | | |
| Bleeding rate of each tissue, `ooze` in mL/min per square centimetre (`tissue.ts`) | 0.1 for fascia to 16 for a vascular tumour | no source found, chosen by judgement | | | |

## How bleeding stops by itself

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Ooze closes (`blood.ts:198`) | 70 s | no source found, chosen by judgement | | | |
| Small vein under 1.2 mm2, about 1.6 mm across | 240 s | no source found, chosen by judgement | | | |
| Small artery under 0.25 mm2, about 0.7 mm across | 180 s | no source found, chosen by judgement | | | |
| Larger arteries never close by themselves | never | no source found, chosen by judgement. Clinically this is the right direction | | | |

## Diathermy, heat spread and what it seals

| Quantity | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Radius sealed by bipolar forceps (`theatre.ts:574`) | 2.85 mm on a 100 mm field, from a tool radius of 1.5 | thermal spread measured histologically as coagulation necrosis was 2.57 mm for an electrothermal bipolar sealer and 2.18 mm for ultrasonic shears, with no significant difference between them | Harold 2003, Surg Endosc, PMID 12799888, doi:10.1007/s00464-002-8833-7 | abstract | yes |
| Spread from monopolar diathermy | the pencil has no sealing radius, only a `dry` factor of 0.12 (`tools.ts:24`) | monopolar diathermy at 40 W for 10 s raised the temperature to 59 degrees Celsius in tissue 1 cm from the tip, the greatest spread of the four instruments tested | Sutton 2010, Br J Surg, PMID 20101674, doi:10.1002/bjs.6901 | abstract | no. The model gives monopolar no spread at all, when it has the widest |
| Ultrasonic shears leave less bleeding (`tools.ts:26`, `dry: 0.06`) | 6 % left against 12 % for monopolar | the ultrasonic tip stayed above 42 degrees Celsius for 15 s after use against 55 s for monopolar, and had the lowest peak tip temperature of the energy devices | Sutton 2010, PMID 20101674 | abstract | yes in direction |
| Largest vessel ordinary diathermy will seal (`theatre.ts:616`) | 5.2 mm2 opening, about 3.3 mm across, on a 100 mm field | burst pressures above 300 mmHg were achieved for vessels of 1 to 7 mm outer diameter with one bipolar sealing device | Eick 2013, Ann Surg Innov Res, PMID 24325831, doi:10.1186/1750-1164-7-15 | abstract | roughly, the model is more conservative |
| Largest vessel sealed when sealing is the goal (`theatre.ts:616`) | 17 mm2, about 6.0 mm across | an electrothermal bipolar sealer can be used confidently in vessels up to 7 mm; its burst pressures were 601 mmHg at 4 to 5 mm and 442 mmHg at 6 to 7 mm | Harold 2003, PMID 12799888 | abstract | yes |
| Contact time to seal a point (`theatre.ts:574`) | 0.63 s | applications of 5, 10 and 15 s were tested; the shortest was enough to reach sealing temperatures at the tip | Sutton 2010, PMID 20101674 | abstract | roughly, the model is faster than the shortest application tested |

## Tissue stiffness

Read the conventions at the head of this file before this table. The code's `kPa` behaves as a Young's modulus.

| Tissue | Value in the code | Published value or range | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Liver | 5 kPa | shear stiffness of 2.14 kPa with a range of 1.37 to 2.66 in 102 healthy volunteers by magnetic resonance elastography, which is about 6.4 kPa as a Young's modulus | Obrzut 2019, Pol Arch Intern Med, PMID 30793705, doi:10.20452/pamw.4456 | abstract | yes |
| Cirrhotic liver | 18 kPa | 4.93 kPa shear was the best cut-off for established cirrhosis, which is about 14.8 kPa as a Young's modulus; above 6.0 kPa shear marked the high-risk group | Eaton 2016, J Gastroenterol Hepatol, PMID 26691631, doi:10.1111/jgh.13263 | abstract | yes |
| Muscle | 25 kPa | resting shear modulus about 4 kPa in erector spinae and 6 kPa in lumbar multifidus, which is 12 to 18 kPa as a Young's modulus | Koppenhaver 2019, Clin Biomech, PMID 30721824, doi:10.1016/j.clinbiomech.2019.01.010 | abstract | roughly, the model is at the stiff end |
| The same | 25 kPa | resting shear modulus 6.5 to 14.9 kPa across five neck extensor muscles, which is 20 to 45 kPa as a Young's modulus | Dieterich 2017, Eur J Appl Physiol, PMID 27913924, doi:10.1007/s00421-016-3509-5 | abstract | yes |
| Brain, cortex | 2 kPa | grey matter shear stiffness 5.22 kPa and white matter 13.6 kPa in 25 healthy adults | Kruse 2008, Neuroimage, PMID 17913514, doi:10.1016/j.neuroimage.2007.08.030 | abstract | no, the model is softer than this measurement by a large factor |
| Brain, white matter | 2 kPa, the same as cortex | white matter was 2.6 times stiffer than grey matter in the same study | Kruse 2008, PMID 17913514 | abstract | no, the model makes no distinction |
| Articular cartilage | 1000 kPa | aggregate modulus 0.81 to 1.82 MPa across the hip joint | Athanasiou 1994, J Orthop Res, PMID 8207587, doi:10.1002/jor.1100120306 | abstract | yes |
| The same | 1000 kPa | aggregate modulus 0.99 and 1.05 MPa at two sites of a foot joint | Liu 1997, J Foot Ankle Surg, PMID 9356916, doi:10.1016/s1067-2516(97)80039-7 | abstract | yes |
| Worn cartilage | 500 kPa | no source found for a graded figure, chosen by judgement; softening with degeneration is the right direction | | | |
| Tendon | 900 kPa | Young's modulus 1.16 GPa in the gastrocnemius tendon in vivo | Maganaris 2002, J Biomech, PMID 12445617, doi:10.1016/s0021-9290(02)00240-3 | abstract | no against the axial modulus, by a factor of about 1300. Defensible as a transverse stiffness, which is what a blade meets |
| The same | 900 kPa | 0.61 GPa in women and 0.68 GPa in men for the patellar tendon in vivo | Onambélé 2007, J Orthop Res, PMID 17568426, doi:10.1002/jor.20404 | abstract | no, same reason |
| Cortical bone | 1.5e7 kPa, that is 15 GPa | 25.0 GPa in interstitial lamellae of the diaphyseal cortex by nanoindentation | Zysset 1999, J Biomech, PMID 10476838, doi:10.1016/s0021-9290(99)00111-6 | abstract | roughly, the model is at the low end of the tissue-level figures |
| Cancellous bone | 4e5 kPa, that is 0.4 GPa | 6.9 GPa at the lamellar level in trabecular tissue from the femoral neck. The code's figure is an apparent modulus of the porous structure, not of the tissue | Zysset 1999, PMID 10476838 | abstract | roughly, once the two senses of the word are separated |
| Sclerotic bone | 2e7 kPa, that is 20 GPa | 25.0 GPa in the densest lamellae measured | Zysset 1999, PMID 10476838 | abstract | yes |
| Enamel | 8e7 kPa, that is 80 GPa | above 115 GPa at the enamel surface and below 70 GPa at the enamel-dentine junction | Cuy 2002, Arch Oral Biol, PMID 11922871, doi:10.1016/s0003-9969(02)00006-7 | abstract | yes, inside the range |
| Dentine | 2e7 kPa, that is 20 GPa | no source found with a stated figure. The enamel paper above gives dentine only as a boundary, chosen by judgement | | | |
| Dura | 1500 kPa | pooled elastic modulus 68.1 MPa for native cranial dura from a meta-analysis of 448 samples | Pearcy 2022, Biomech Model Mechanobiol, PMID 35266061, doi:10.1007/s10237-022-01566-5 | abstract | no against the tensile modulus, by a factor of about 45 |
| The same | 1500 kPa | median 46.06 MPa with an interquartile range of 33.78 MPa in 124 samples under a single standardised protocol, and the authors conclude that the scatter is large even then | Zwirner 2020, Medicina, PMID 33027931, doi:10.3390/medicina56100520 | abstract | no, same reason |
| Fat, skin, fascia, serosa and the rest | 1 to 350 kPa | no source found for each tissue, chosen by judgement | | | |
| Steel | 2e8 kPa, that is 200 GPa | no source found, chosen by judgement; this is the textbook figure for steel | | | |

## Vascularity

`vessels` and `sheet` in `tissue.ts` set how many surface vessels the shader draws and how wide they are. They
are not calibrated against any vessel count or density, and no source was sought for them. They are drawing
parameters, not physiology.

## X-ray attenuation

`mu` in `tissue.ts` is a linear attenuation coefficient in reciprocal millimetres, which the comment places at
about 70 kVp. The published figures below are mass attenuation coefficients from the NIST tables of X-ray mass
attenuation coefficients, read from the tables themselves at
`https://pml.nist.gov/PhysRefData/XrayMassCoef/ComTab/tissue.html`, `.../bone.html` and `.../lung.html`. Those
pages give no density, so the densities used to convert them are stated as assumptions.

| Tissue | Value in the code | Published value | Source | How read | Agreement |
| --- | --- | --- | --- | --- | --- |
| Soft tissue | 0.021 /mm | 0.2048 cm2/g at 60 keV and 0.1823 at 80 keV, so about 0.194 at 70 keV. At an assumed density of 1.03 g/cm3 this is 0.0199 /mm | NIST soft tissue (ICRU-44) table | the table itself, on the web page | yes |
| Cortical bone | 0.052 /mm | 0.3148 cm2/g at 60 keV and 0.2229 at 80 keV, so about 0.269 at 70 keV. At an assumed density of 1.92 g/cm3 this is 0.0516 /mm | NIST cortical bone (ICRU-44) table | the table itself | yes |
| Lung | 0.006 /mm | 0.2053 cm2/g at 60 keV, within one per cent of soft tissue, so the difference is all density. The code's figure implies a density near 0.3 g/cm3, which is inflated lung | NIST lung tissue (ICRU-44) table | the table itself | yes |
| Fat | 0.018 /mm | not read for adipose tissue | | | no source read |
| Cancellous bone 0.034, enamel 0.11, dentine 0.065, calcium 0.09, cement 0.1, steel 0.5 | as listed | no source read for these | | | |

## Where the model departs from the literature

1. The anaesthetic blunts the reflex but nothing else is slowed. Under general anaesthesia the model keeps the
   same rate and tone response, scaled by 0.6, and keeps the same pressure set point scaled by 0.8. Real
   anaesthetics also change venous capacitance and contractility, which the model folds into one output
   multiplier.
2. Insufflation is too quiet and too quick. The pressure and resistance response at 12 mmHg is about a tenth of
   what Kondoh measured at 10 mmHg, and the end-tidal CO2 reaches its plateau in about a minute instead of about
   thirty. The two published series disagree on the size of the pressure response, so the model is inside the
   lower of the two and outside the higher.
3. Cement is too gentle. The dip it produces does not reach the published definition of even a grade 1 event,
   although the comment in the code names that grade. The timing of the dip is right.
4. There is no apnoea at all. Saturation is driven only by scripted effects and by cardiac output. A case can
   stop ventilating and nothing happens. Likewise saturation only falls to 95 % in asystole, when it should fall
   towards nothing.
5. Monopolar diathermy has no thermal spread. It is modelled only as a fraction of bleeding left behind, while
   the measurements show it has the widest spread of the common instruments, reaching 59 degrees Celsius at one
   centimetre.
6. Volume given never leaves. Crystalloid is 30 % retained at the moment it goes in and then stays, when the
   published half-life of that dilution is sixteen minutes. Over a long case the model will read as better
   filled than the patient is.
7. Heat loss is linear and too slow. The real fall is front-loaded into the first hour and about two and a half
   times faster than the model's rate.
8. White matter and cortex have the same stiffness, when white matter is measured at more than twice the
   cortex.
9. Tendon and dura carry a transverse stiffness where the literature reports an axial tensile modulus. The
   numbers differ by three orders of magnitude for tendon and nearly two for dura. Nothing in the code says
   which sense is meant.
10. A tourniquet occludes at a pressure below the published median occlusion pressure. The rule, systolic plus a
    margin, matches practice; the margin of 20 mmHg does not.
11. Blood loss moves systolic pressure further and the heart rate further than the registry data show, although
    both move far less than the ATLS classification teaches. The model sits between teaching and observation.
12. The flow law is labelled as a velocity head with a loss coefficient, but the coefficient of 0.05 is twenty
    times smaller than any physical orifice coefficient. It is a calibration, and the resulting rates for 1, 2
    and 4 mm arteries are plausible.

## What the model leaves out

1. Breathing. There is a respiratory rate and a chest that moves, but no tidal volume, no dead space, no
   oxygen store and no carbon dioxide store. Ventilation cannot be changed and apnoea does nothing.
2. Oxygen carriage. Haemoglobin, haematocrit and oxygen content do not exist, so bleeding never causes anaemia
   and transfusion never corrects it. Saturation is a number on a monitor, not a consequence.
3. Clotting. `open` falls by a fixed rate per second by vessel size. There is no platelet count, no clotting
   factor, no dilution from the fluid given, no tranexamic acid, no anticoagulant and no coagulopathy from
   bleeding, cold or acidosis.
4. Acid-base balance and lactate. End-tidal CO2 follows output and insufflation only.
5. Urine output, renal function and the kidney's answer to low pressure.
6. Drugs as drugs. Anaesthetic agent, dose and depth are a single mode. A pressor is a fraction of a full
   effect with no name, no dose and no duration beyond the seconds given.
7. Regional distribution of flow. There is one compartment, so a tourniquet, a clamp or bypass changes a global
   number rather than the perfusion of a territory.
8. Temperature as a cause. The body cools under general anaesthesia and nothing follows from being cold.
9. Pulmonary mechanics and the pleural space. Airway pressure, compliance and pneumothorax are absent, though
   individual cases script their effects.
10. Pain and awareness beyond a single number that decays at a fixed rate.
11. Air embolism, fat embolism and thromboembolism as mechanisms. Bone cement has a haemodynamic effect with no
    embolic model behind it.
12. Nerve injury, ischaemia and reperfusion. A tourniquet has no time limit and no consequence.
13. Age and illness beyond the baseline the case supplies and the maximum heart rate. A frail patient and a fit
    one answer a bleed the same way.
14. Rhythm as a consequence. Rhythms are set by the case, never reached by the body. Nothing in the model makes
    an arrhythmia out of blood loss, potassium, cold or a catheter.
