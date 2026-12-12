# IMPF Surgery Hospital · interactions · 人、器械与设备的交互

In IMPF, people, instruments and devices act on each other through ClinicalCraft's world model:
every act is a world operation with an authority class, preconditions, a reach and a duration. The
learner, an AI agent and a colleague all go through the same action bus. Nothing in this pack is
code: instruments, devices and their rules are catalog data (`behavior` state machines and world
predicates), the team is facility data, and the workflows are declarative skills.

The pack needs the ClinicalCraft **hands round** ([psknlr/ClinicalCraft#7](https://github.com/psknlr/ClinicalCraft/pull/7)), which added these general
mechanics:

| mechanic | what it does |
|---|---|
| `hand_over {to}` | passes a carried item to a person within arm's reach (1.5 m, line of sight) who has a free hand |
| worn items | an equipped item (gown, gloves, lead apron) leaves the hands free; at most 2 items are *in* hand |
| `nearbyState` | an operation needs a device of a given type nearby to be in a state ("the generator fires only with the smoke evacuator running"); a refusal names the device and points at it |
| carried lifecycle | an instrument in hand is both `held` and in its own state (`sterile` → `in-use` → `used`); only whoever holds it can use it |
| "pass me …" | said to any colleague, in English or Chinese, including the bare call at the table ("Scalpel.", "纱布"): they pick it up, come over and hand it to you |
| hands in the browser | a handheld item's panel offers Pick up / Put down / Equip / Hand to …; *In your hands* (inventory, key 7) lists what you carry |
| `find_objects {room: "here"}` | skills find *this* OR's checklist, count board and wand, not the neighbouring room's |

## The team · 手术团队

Each OR has its own team at their posts (49 staff in the hospital). The learner operates — or, in a case that offers
it, takes a place in the team: the first assistant's, the second assistant's or the scrub nurse's (ClinicalCraft
docs/TEAM.md "Places"; Case 126: [CASE_126.md](CASE_126.md) "Places in the team"), while a surgeon of the room operates
and the colleague whose place the learner holds stands by. The team passes, counts and anaesthetises.

| OR | scrub nurse · 洗手护士 | circulating nurse · 巡回护士 | anaesthetist · 麻醉医生 | surgeons · 手术医生 |
|---|---|---|---|---|
| OR 1 · hybrid | Nurse Müller | Nurse Pillai | Dr Sato | — |
| OR 2 · robotic | Nurse Tan | Nurse Fatimah | Dr Andersen | — |
| OR 3 · cardiac & transplant | Nurse Yamamoto | Nurse Laurent | Dr Kumar | — |
| OR 4 · arthroplasty & neuro | Nurse Ng | Nurse Rossi | Dr Schmidt | — |
| OR 5 · thoracic (thoracoscopy) | Nurse Wong | Nurse O'Connor | Dr Suzuki | Dr Hashimoto (operating surgeon · 主刀), Dr Novak (first assistant · 一助), Dr Mensah (second assistant · 二助) |
| OR 6 · general, urology, gynaecology & head-and-neck MIS | Nurse Rahman | Nurse van den Berg | Dr Lee | — |
| OR 7 · emergency & obstetric | Nurse Lim | Nurse Aisyah | Dr Tanaka | Dr Ito (operating surgeon: operates while the learner holds a place), Dr Mori (assistant surgeon: the first assistant), Dr Okafor (second assistant: three surgeons at the table) |
| OR 8 · isolation | Nurse Takahashi | Nurse García | Dr Menon | — |
| simulation OR (ground floor) | sim faculty nurse | sim faculty nurse | sim faculty anaesthetist | sim faculty surgeons: operating, first assistant, second assistant |

The surgeons who joined with the positions (OR 7's Dr Ito and Dr Okafor, OR 5's and the simulation OR's three) wait
scrubbed against the west wall (the simulation OR's south wall: the room is turned a quarter), facing the table: off the
clinical island, out of every doorway, clear of the wall devices the learner works (the WHO board, the records terminal,
the control panel, the PACS display, the count board, the RF wand, the hand rub) and of the way to them, and a name
tag's width (1.5 m) from every other post in the room; four sterile bodies — the operating surgeon, both assistants and
the scrub nurse — find a place of their own within reach of the patient at OR 5's and OR 7's tables
(tools/navcheck.test.ts).

Talk to them by name (`@Nurse Lim`, or pick them in the conversation) or by position ("first assistant", "一助").
Besides "pass me …" they do what ClinicalCraft colleagues do: monitor, ECG, IV access, fetch, give within scope, come,
go back, show the way, where is ….

### Controls · 分工权限

Who may work which part of an operation goes by **controls** (ClinicalCraft docs/TEAM.md §1, core `DEFAULT_CONTROLS`):
each position holds its own, the learner without a place holds every one, and in a place the place's. A body with no
position (a ward or recovery nurse, a physician, a porter) holds none.

| position · 岗位 | controls · 分工权限 |
|---|---|
| operating surgeon · 主刀医生 | Operate · 主刀操作, Camera · 扶镜, Traction · 牵引显露, Suction · 吸引, Closure · 关闭切口 |
| first assistant · 第一助手 ("assistant surgeon", Dr Mori's title, is its old name) | Traction · 牵引显露, Suction · 吸引 — and the Camera · 扶镜 as a member of a case's care team in which no second assistant is at the table (Case 126 as reported); outside a case's team, never |
| second assistant · 第二助手 | Camera · 扶镜, Traction · 牵引显露, Suction · 吸引 |
| scrub nurse · 洗手护士 | Instrument table · 器械台, Count · 清点 |
| circulating nurse · 巡回护士 | Count · 清点, Equipment · 设备 |
| anaesthetist · 麻醉医生 | Anaesthesia · 麻醉 |

An operation tagged with a control is done only by a body that holds it: the world checks the control right after the
role, before anything else, and refuses the others in both languages, naming who holds it ("Divide the inferior
pulmonary vein: … is for the operating surgeon: Sim faculty nurse (scrub) is the scrub nurse." /
"切断下肺静脉：……由主刀医生负责：模拟教学护士（洗手）是洗手护士。"). During the operation the wound is checked only by
those who hold Traction (ClinicalCraft docs/EMBODIED.md §8.6). The pack's tags:

| control | operations | done by (holds the control) |
|---|---|---|
| Operate · 主刀操作 | scalpel: incise; dissecting scissors: dissect; ESU pencil: cut; laparoscopy tower: start insufflation; thoracoport: place; endoscopic dissector: dissect; clip applier: apply a clip; ultrasonic shears: activate; endostapler: fire; specimen bag: retrieve; chest tube: place; the training station's operative steps (camera port, working ports, adhesions, hilum, vein, artery, bronchus, fissure, specimen, nodes, leak test, drain) | the operating surgeon |
| Camera · 扶镜 | thoracoscope: insert; the training station: scope in and look round | the operating surgeon and the second assistant (a first assistant holds the camera only as a case team's member with no second assistant at the table: no case of the pack gives OR 5 or the simulation OR one) |
| Traction · 牵引显露 | tissue forceps: grasp; lung forceps: retract | the operating surgeon and the assistants |
| Closure · 关闭切口 | needle holder: suture; the training station: close | the operating surgeon |
| Instrument table · 器械台 | needle holder: load the needle; endostapler: load a reload | the scrub nurse |
| Equipment · 设备 | surgical pendant: return electrode on and checked, enable output, standby, electrode off; laparoscopy and thoracoscopy towers: power on, power off; smoke evacuator: on, off; chest drainage unit: prime, connect | the circulating nurse |
| Anaesthesia · 麻醉 | lung isolation: place the tube, confirm its position, isolate, re-expand; the training station: isolate the lung, re-expand | the anaesthetist |

Left untagged — open, as before, to every role the operation's `roles` list allows:

| operations | why no control |
|---|---|
| count board (every count, a discrepancy, the recount, the next case); RF wand: scan; RFID swabs: pack, retrieve and count | the count's own work, ruled by the count board (who counts, where): the operating surgeon, who holds no Count, may work the board and the wand, and at closure the stand-in surgeon asks the circulating nurse to scan with the wand; no team policy works the board yet |
| instrument set: check, open aseptically, close the set | the circulating nurse checks and opens sterile packs and holds no Instrument table; the scrub nurse closes the set |
| laparoscopy and thoracoscopy towers: white balance; laparoscopy tower: stop insufflation | whoever holds the scope, or the circulating nurse at the tower; the gas is stopped by the surgeon or at the surgeon's word |
| artery forceps: clamp | the surgeon or an assistant clamps a bleeder: no control names it (Traction is not a clamp) |
| WHO checklist; OR control panel; lateral positioning set (turn, flex the table, check, back supine); the training station: check the position | the whole team's: the checklist is read together, the room is set by whoever opens the theatre, the patient is turned and checked by everyone at the table |
| chest drainage unit: suction, water seal, dispose | the ward's and the recovery room's work (a ward or recovery nurse holds no control) |
| finish, discard and reprocess (every instrument); washer-disinfector; steam steriliser; lung isolation cart and training station: reset | after the operation, by whoever used it, and in the CSSD: not theatre operations |
| contrast injector; lead shield (hybrid OR) | the radiology team's (interventional radiologist, radiographer): no theatre position covers them |

**The authoring rule.** Tag an operation only when everyone who should do it holds the control, and only theatre
operations (ClinicalCraft docs/CASE_AUTHORING.md §6 "Tag the theatre's equipment with controls with care"); keep the
role lists. A staff member meant to do a tagged step needs a position that holds the control — a facility `position`
or a case's team membership. The generators write the tags: `op(control=…)` in tools/content-gen/interactions.py,
the training station's `step(control=…)` in tools/content-gen/thoracoscopy.py.

## Instruments and wearables · 器械与穿戴

Every OR's **sterile set-up table** is laid out to the tray list: the instrument set, counted RFID
swabs, gloves and gown at the back, the first instruments along the front edge. All are handheld
(`portable: "handheld"`), each with its own lifecycle.

| item | states | operations (who) | preconditions |
|---|---|---|---|
| Safety scalpel · 安全手术刀 | sterile → in use → used → (CSSD) sterile | incise (Operate: the operating surgeon), finish, reprocess | **in hand; scrubbed (hand hygiene), gowned and gloved; at the patient; the WHO time-out done (checklist within 7 m); the room in operating mode (control panel within 7 m)** |
| Needle holder · 持针器 | same | load needle (Instrument table: the scrub nurse), suture (Closure: the operating surgeon), finish, reprocess | in hand, scrubbed / gowned / gloved; suture at the patient |
| Tissue forceps · 组织镊, dissecting scissors · 解剖剪, artery forceps · 止血钳 | same | grasp (Traction: the surgeon, an assistant) / dissect (Operate: the operating surgeon) / clamp (the surgeon or an assistant), finish, reprocess | in hand, scrubbed / gowned / gloved, at the patient |
| ESU pencil · 电刀笔 (single use) | sterile → in use → discarded | cut / coagulate (Operate: the operating surgeon), discard | in hand, scrubbed / gowned / gloved, at the patient; **generator ready and smoke evacuator running within 6 m** |
| RFID swabs · RFID 纱布 | counted → in use → retrieved | pack / mop, retrieve and count (the count's own work: no control) | in hand, scrubbed / gowned / gloved |
| Instrument set · 硬质无菌器械盒 | sealed → verified → open → used → (CSSD) sealed | check seal, indicators and expiry; open aseptically (the circulating nurse; no control); close and send to the CSSD; reprocess | open: hand hygiene; reprocess: **washer-disinfector cycle complete and a released steriliser load within 12 m** — the set has to travel down to the CSSD |
| RF wand · RF 检测棒 | ready → clear | scan the patient (circulating nurse or surgeon; no control), reset | in hand, at the patient |
| Sterile gown · 无菌手术衣, sterile gloves · 无菌手套 | worn | Equip / Take off | — (the instruments require them worn) |
| Lead apron · 铅衣 (hybrid OR) | worn | Equip / Take off | — (the contrast injector requires it worn) |

Reusable instruments are **reprocessed**, not reset: *Reprocess in the CSSD* is refused until
the instrument is in the CSSD's inspection & packing room with a completed washer-disinfector
cycle and a released steriliser load nearby.

## Devices · 设备

| device | states | operations | gates |
|---|---|---|---|
| WHO checklist board · WHO 核查板 | pending → signed in → timed out → signed out | Sign in · Time out · Sign out · next case (the whole team's: no control) | Time out needs the **baseline count**; Sign out needs the **reconciled final count** (or, after an escalated discrepancy, a clear scan excluding a retained swab) |
| Surgical count board · 清点板 | not started → baseline → cavity → closing → reconciled (· discrepancy → escalated → excluded) | baseline count, hand-over count, cavity count, closing count, final count, escalate a discrepancy, recount after the search, next case (no control: the board's own rule) | final count needs a **clear RF scan** (wand within 6 m); counting from the board (2.5 m) |
| RF wand · RF 检测棒 | ready → scan clear / retained item detected | scan the patient (in hand, at the table) | — |
| Smoke evacuator · 烟雾排除器 | off ↔ running | switch on / off (Equipment: the circulating nurse) | — |
| Surgical pendant (generator / insufflator) · 外科吊塔 | standby → monitored → ready | place the return electrode and confirm REM/CQM (at the patient), enable output, standby, remove the electrode (Equipment: the circulating nurse) | enable output needs the **smoke evacuator running** within 4 m |
| OR control panel · 环境控制面板 | operating ↔ set-back | check the room, set-back, operating mode (15 min) | the scalpel needs **operating mode** |
| Laparoscopy tower · 腹腔镜系统 | off → on → balanced → insufflating | power on, power off (Equipment: the circulating nurse); white balance, stop insufflation (no control); start insufflation (Operate: the operating surgeon) | start insufflation at the patient |
| Lead shield · 铅屏风 (hybrid) | stowed ↔ in place | position, stow | — |
| Contrast injector · 高压注射器 (hybrid) | empty → loaded → armed → empty | load (aseptic), purge and arm, inject | load: hand hygiene; inject: **lead apron worn and the shield in place** within 4 m |
| Washer-disinfector · 清洗消毒器 (CSSD) | idle → loaded → complete | load, run the cycle (10 min), unload | — |
| Steam steriliser · 压力蒸汽灭菌器 (CSSD) | idle → tested → cycle complete → released | Bowie-Dick test, 134 °C cycle (15 min), release, unload | — |

In a case that keeps a count (Case 126) the count board and the RF wand are **views of the case's count record**
(ClinicalCraft docs/TEAM.md §4.3), kept item by item: a count records which swabs the team in the room can account
for — every swab by its identity, against the swabs opened onto the field — never a number typed in; six of five, or
five of five made up with another room's swab, is a discrepancy; the wand records what it finds inside the patient.
Closing while the count is not settled is recorded as an unsafe progression (it caps the score and is never erased);
the Sign Out reads the same record. Only the boards in the patient's own room show or write the record.

Gates are scoped so that a device in the neighbouring room never satisfies them: tools/orflow.test.ts
checks every gate in every OR resolves only to its own room's device.

## Thoracoscopy · 胸腔镜

OR 5 and the simulation OR add what a thoracoscopic operation needs — nine instruments on their own table, the
thoracoscopy tower, lung isolation, the aids for the lateral position, the chest drainage unit — and, in the
simulation OR, a training station on which the whole sequence is rehearsed. Their lifecycles and gates (the tube
confirmed before the patient is turned and again after, no port before the lung is down, no picture before the
white balance, energy with smoke evacuation, the drain primed and connected before the lung is re-expanded) are
in [THORACOSCOPY.md](THORACOSCOPY.md).

## A case, start to finish

The learner operating (no place in the team) holds every control and may take each step below; a colleague takes the
steps their position's controls cover when asked (the circulating nurse the generator, the smoke evacuator and the
tower, the scrub nurse loading the needle).

1. Change, cap and mask; **wash your hands** at the scrub bay's trough (valid 30 simulated min).
2. At the set-up table: **pick up and equip** the gown and gloves (or ask: "Pass me the gown").
3. WHO **Sign in** at the checklist board; the circulating nurse does the **baseline count**;
   **Time out**.
4. "Scalpel." — the scrub nurse picks it up, comes over and hands it to you; **incise**.
5. Energy: the electrode on and monitored, the **smoke evacuator** on, generator output enabled;
   **cut** with the pencil.
6. "Needle holder, please" → **load the needle**, **suture**.
7. Before closure: **cavity count**, **closing count**; the circulator **scans the patient** with the RF wand;
   **final count**; then close, and **Sign out**.
8. **Finish** with the instruments, close the set; take them down to the **CSSD**: washer cycle,
   steriliser test, cycle and release; **reprocess** — sterile again for the next case.

Every refusal along the way is the world's own words with "Go there" or the act to do first, for
example *"Clean your hands at a sink first."* with the button *Wash your hands at "Twin scrub
trough"*, or *"Incise (skin incision) needs the nearby "WHO Surgical Safety Checklist board" to be
timed out (before incision) or signed out (before leaving) (it is pending)."* with the way to the
board.

## Skills · 技能

`.clinicalcraft/skills/` holds four declarative workflows (`clinicalcraft/skill@1`). They run
through the caller's own tool path and succeed only when their postconditions hold in the world:

| skill | steps | postcondition |
|---|---|---|
| `impf_surgical_time_out` | to the patient's OR → find this room's checklist and board → Sign in → baseline count → Time out | the checklist timed out |
| `impf_closing_counts` | before closure: to the patient's OR → cavity and closing counts → take the RF wand → scan the patient → final count → put the wand down (the Sign Out is on the checklist board, after closure) | board reconciled |
| `impf_cssd_cycle` | the nearest washer-disinfector: load, cycle; the nearest steriliser: Bowie-Dick, cycle, release | washer complete, load released |
| `impf_thoracoscopy_setup` | in the theatre the caller stands in (OR 5, the simulation OR): the thoracoscopy tower on and white-balanced, the smoke evacuator on, the chest drainage unit primed | tower white-balanced, evacuator running, drainage unit primed |

Project skills load only from a **trusted** project: from a ClinicalCraft checkout, run
`npm run cc -- trust --cwd ../SurgeryCraft` once, then start sessions with `--cwd ../SurgeryCraft`
(or copy the files to `~/.clinicalcraft/skills/`). They are then `/skill
project:impf_surgical_time_out` and so on, and the clinician agent can run them.

## Words · 说法

| to a colleague | understood as |
|---|---|
| "Pass me the scalpel", "Could you hand me a swab?", "Give me the Mayo scissors" | pass |
| "Scalpel.", "Needle holder, please" | pass (only when a handheld item is called that; otherwise it is talk) |
| "把手术刀递给我", "请递一下纱布", "给我一把持针器", "组织钳。", "电刀，谢谢" | 递给我 |
| "Bring the ESU pencil" | a fetch that names a handheld item is passed the same way |
| "Give me a minute", "Yes please", "谢谢" | talk |
