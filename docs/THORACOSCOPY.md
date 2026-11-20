# Thoracoscopy · 胸腔镜手术

The IMPF Surgery Hospital now has what a thoracoscopic operation on the lung needs
(video-assisted thoracic surgery, VATS): **OR 5 is the thoracic theatre**, and in the simulation
centre a **training station** stands where the simulation OR's table would, on which the whole
sequence of a thoracoscopic lobectomy is rehearsed step by step. The monitors show the picture a
thoracoscope gives, which ClinicalCraft draws for them.

Like everything else in the pack it is data: twenty equipment types with their models (the drill's
own checklist and count board drawn with the theatre boards'), a theatre template, rules written as
world predicates, one skill. A learner, an agent and a colleague act on all of it through the same
action bus.

![OR 5, the thoracic theatre](img/thoracoscopy-or5.jpg)
*OR 5 from where the surgeon stands: the thoracoscopy tower across the table and the endoscopy
displays on their booms, all on one camera; lung isolation and the airway trolley at the far wall.*

## At a glance

| | |
|---|---|
| Theatre | OR 5 · Thoracic surgery (thoracoscopy), template `sc-or-thoracic`; the simulation OR on the ground floor is equipped the same way |
| Picture | thoracoscopy tower, two ceiling-boom endoscopy displays, the training station's own monitor: ClinicalCraft's `thoracoscopy` screen |
| Instruments | 30° thoracoscope, thoracic port, lung forceps, right-angle dissector, clip applier, ultrasonic shears, cutter-stapler, specimen bag, chest tube — nine handheld types on their own sterile table |
| Devices | lung-isolation cart (double-lumen tubes, bronchoscope), lateral-positioning aids, chest drainage unit |
| Training station | a patient simulator in the lateral position — one of the world's own figures, drawn as its people are — on which the three incisions of the standardized three-port anterior approach are made; 17 steps from the position check to the closure, each by the role it is assessed for, with its instrument in hand, and what is drawn of it follows each one: under a blanket, then draped and on one lung; the marks, the ports, the scope, the lung held, the specimen, the drain, the dressings; the monitor dark or showing the picture. Each trainee's run is its own: the drill's own checklist and count board, the instructor's console (assessment or practice), the instructor's presets put back for the next trainee, a run record of who did what with which instrument. And when the instructor arranges it — hidden from the trainee — the drill goes wrong: the same leak test shows bubbles at the stump, or the dissection bleeds and the whole team has to answer, each member's step their own and the run marked member by member |
| Rules | the tube confirmed before turning and again after; no port before the time-out and the lung down; no picture before the white balance — and one view: the tower off, its light on standby or the scope withdrawn, every screen is dark and every step under vision waits; energy with smoke evacuation; a reload for each firing, that stapler's; the drain primed, connected to that chest tube, and on its seal before the lung is re-expanded |
| Skill | `impf_thoracoscopy_setup`: tower on and white-balanced, smoke evacuator on, drainage unit primed |
| Checked by | `tools/thoracoscopy.test.ts` (15 tests) and `tools/thoracoscopy-release.test.ts` (the release scenario through the player's and an agent's interface), the gate and navigation tests, `tools/skills.test.ts`, `tools/figure-fit.mts --check`, the station's model against its looks (`assets inspect --type`) — all run by `tools/check.sh` |

## 中文概要

IMPF 外科医院新增了胸腔镜（VATS）肺手术所需的全部内容：**5 号手术间改为胸外科（胸腔镜）手术间**，一层
模拟手术室里原来放手术床的位置换成了**胸腔镜手术模拟训练台**，可以从核对体位到关胸，按顺序演练一台
胸腔镜下肺叶切除。手术间和训练台的显示器显示胸腔镜画面（由 ClinicalCraft 用代码绘制：胸膜下的肋骨与
肋间血管、带碳末沉着和叶间裂的萎陷肺、脂肪垫和一把肺钳）。

* **设备与器械（20 种，均有三维模型）**：4K 胸腔镜塔与吊臂内镜显示器；30° 胸腔镜、胸腔穿刺套管、肺钳、
  直角分离钳、施夹钳、超声刀、腔镜直线切割缝合器、标本袋、胸管（共 9 种手持器械，摆在单独的胸腔镜器械台
  上）；肺隔离用具车（双腔支气管导管与纤维支气管镜）、侧卧位体位用具车、胸腔闭式引流装置；模拟训练台，及其旁的教学控制台（考核/练习模式，并可设置本轮情景）、训练用的核查板与清点板（沿用手术间看板的模型）、模拟人监护仪（模拟生命体征）和应急开胸器械包。
* **训练中出状况（教师设置、学员事先看不到）**：同一项注水膨肺试验可能冒气泡——要先缝合残端、重新试验才能放胸管；解剖肺门时可能出血——术者先压迫并向全队喊出，助手保持视野，麻醉医生应对监护仪报警，护士打开开胸包，每一步都由本岗位的人亲手完成；看清破口后镜下修补，或压不住时在持续压迫下中转开胸。每一轮按成员逐项评分：各人对照自己看到或听到的征象。
* **规则（都是数据）**：导管位置确认后才能翻身，侧卧位核对完成后才能开始单肺通气；暂停核查完成且术侧肺
  萎陷后才能置入套管；白平衡后才能入镜；超声刀需要烟雾排除器运行；引流装置先注好水封才能置胸管，接上
  已置入的胸管后才能在直视下膨肺。
* **模拟训练台**：台上是一位侧卧位的**模拟人**（左侧向上，折床、真空垫、头圈、腋下垫、托手板和托臂架），
  由 ClinicalCraft 用绘制世界里所有人物的同一套方法画出——同样的身体比例、面部、双手和手术帽，而不是模型
  里的几块几何体。17 个步骤，每一步都要手里拿着对应的器械，前提不满足时会说明还缺什么。
* **台上的样子随步骤变化**：刚开始盖着毯子、双肺通气；核对体位后皮肤上画好腋线和切口位置；铺巾后术侧肺
  萎陷（模拟人只有下侧胸廓起伏）；观察孔、胸腔镜、操作口、经后方操作孔牵开肺的肺钳、器械台弯盘里的标本、
  经观察孔切口的胸管依次出现；膨肺后恢复双肺通气；关胸后贴好敷料、撤去手术巾、重新盖上毯子。只有胸腔镜
  在胸腔内时，床头显示器才显示画面。无论是学员、同事还是智能体推进步骤，用的都是同一个操作，画面跟随训练台
  在世界中的状态——以后由大模型驱动的团队成员或带教老师介入时也一样。
* **2026-11-12 审计后的修正**：同一个视野——摄像系统关机、光源待机或胸腔镜退出时，训练台、摄像系统和吊臂显示器
  一律黑屏，直视下的步骤一律不能进行，视野恢复后才能继续；切割缝合器每击发一次都要装一个新钉仓，用的就是手里那一把；
  考核模式下每一步只能由考核的角色完成（巡回护士不能代替术者），练习模式下的代做记为角色替代；引流装置按实例连接到
  这根胸管上，只注水封不算连接，断开后不能膨肺；第一个切口之前必须完成切皮前清点和 Time out（训练用的核查板与
  清点板，不写入任何患者的病历）；复位时按教师预设把器械、引流装置、核查与清点恢复原状，每位学员一份训练记录。
* 参考用的手术画面、器械和手术室图片只用于建模和绘制时对照，**没有任何一张收入本仓库**。
* 尚未包含胸腔镜手术的临床病例；病例中的卧位患者仍画成仰卧（侧卧位目前只画在训练台的模拟人身上）；
  训练台旁没有画出术者——操作的人是学员自己。详见[局限](#9-limits)。

## 1. Where it is

* **OR 5** (first floor, the west end of the south row) is the thoracic theatre. Its team is Nurse
  Wong (scrub), Nurse O'Connor (circulating) and Dr Suzuki (anaesthesia). General and colorectal
  minimally invasive surgery, which had OR 5, shares OR 6.
* **The simulation OR** (ground floor, surgical skills & simulation centre) is equipped as the
  thoracic theatre. It has no patient place; the training station stands where the table would.
* **OR 2** (robotic) is where robot-assisted thoracic surgery would be done; nothing was changed
  there.

## 2. The theatre

`sc-or-thoracic` is the integrated OR ([SURGICAL_FLOOR.md](SURGICAL_FLOOR.md) §3) with this
added or moved:

* the **thoracoscopy tower** beside the table, across the patient from the surgeon — camera
  control unit, LED light source, energy platform, recorder, a monitor; set up before the list
  (on and white-balanced);
* two **endoscopy displays** on ceiling booms, one facing each side of the table, so that
  whoever stands at the table looks at the picture straight ahead (the source for the approach
  below puts a monitor on each side of the table);
* a second **sterile table** set in an L with the first, laid with the thoracoscopy instruments;
  the scrub nurse stands in the corner between the two;
* the **lung-isolation cart** at the north wall towards the anaesthetic end, beside the
  difficult-airway trolley and the ultrasound machine (for nerve blocks and lines);
* the **lateral-positioning aids** on their trolley at the west wall;
* the **chest drainage unit** on the floor at the foot of the table.

![The two sterile tables](img/thoracoscopy-instruments.jpg)
*The scrub nurse between the two tables: on the left the thoracoscopy table — stapler,
ultrasonic shears and the thoracoscope along one side; lung forceps, dissector, clip applier,
chest tube, port and specimen bag along the other.*

## 3. Instruments and devices

Every type has a model built in Blender (`tools/blender/thoracic_models.py`;
[MODELS.md](MODELS.md)) — the drill's own checklist and count board are drawn with the theatre
boards' —, a bilingual description and usage note, and — except the display — a state machine.

![The sixteen models](img/thoracoscopy-models.jpg)
*The sixteen models as the world draws them (the green quads are where the live screens go): the
thoracic theatre's, the training station and, beside it, the instructor's console.*

| type | states | operations (who) | needs |
|---|---|---|---|
| `sc-thoracoscopy-tower` · 4K 胸腔镜系统 | off → on → white-balanced ↔ light on standby | power on, white balance, light source to standby and on again, power off (team) | white balance: **the scope out of the chest**; its picture: one view (rule 3) |
| `sc-scope-display` · 吊臂式内镜显示器 | — | — | shows the camera's picture: one view (rule 3) |
| `sc-thoracoscope` · 30° 胸腔镜 (10 mm) | sterile → in the chest ↔ in use → used → (CSSD) sterile | insert and look round, withdraw to clean the lens (scrub team) | insert: in hand, scrubbed, gowned and gloved, at the patient; **the tower white-balanced** |
| `sc-thoracoport` · 胸腔穿刺套管 (10.5 mm, blunt) | same | place the camera port (surgeon) | in hand, scrubbed …, at the patient; **the WHO time-out done; one-lung ventilation** |
| `sc-lung-forceps` · 腔镜肺钳 | same | hold the lung for exposure | in hand, scrubbed …, at the patient |
| `sc-endo-dissector` · 腔镜直角分离钳 | same | dissect a hilar structure and pass a loop (surgeon) | in hand, scrubbed …, at the patient |
| `sc-clip-applier` · 腔镜施夹钳 | same | clip a vessel branch (surgeon) | in hand, scrubbed …, at the patient |
| `sc-ultrasonic-shears` · 超声刀 (single use) | sterile → in use → discarded | cut / seal (surgeon), discard | in hand, scrubbed …, at the patient; **the tower on; the smoke evacuator running** |
| `sc-endo-stapler` · 腔镜直线切割缝合器 (single use) | sterile → reload in → fired → discarded | load a reload (scrub team), fire (surgeon), discard | load: in hand, scrubbed …; fire: also at the patient — **one firing for each reload** |
| `sc-specimen-bag` · 标本袋 (single use) | sterile → used | bag the specimen and bring it out (surgeon) | in hand, scrubbed …, at the patient |
| `sc-chest-tube` · 胸腔引流管 (28 Fr, single use) | sterile → placed | place through the camera port (surgeon) | in hand, scrubbed …, at the patient; **the drainage unit primed** |
| `sc-chest-drainage-unit` · 胸腔闭式引流装置 | in its pack → primed → on water seal ↔ on suction → used | prime, connect, apply suction, back to water seal, clamp and disconnect, dispose (team) | connect: **a chest tube that is placed**, connected to that tube by instance (rule 6) |
| `sc-lung-isolation-cart` · 肺隔离用具车 | both lungs → tube placed → position confirmed → one lung → re-expanded | place the tube, confirm with the bronchoscope, isolate, re-expand (anaesthetist) | all at the patient's head; isolate: **the position check done**; re-expand: **the drain on its seal, connected to the chest tube that is in** |
| `sc-lateral-positioning-set` · 侧卧位体位用具车 | stowed → turned → table flexed → checked | turn, flex the table, check the position, turn back supine (team) | at the patient; turn: **the tube's position confirmed** |
| `sc-vats-trainer` · 胸腔镜手术模拟训练台 | 18 states of the sequence and 9 that only a scenario reaches, §6 | 17 steps, putting the scope back in, the steps of a leak or a bleed, and a reset | §6 |
| `sc-vats-console` · 胸腔镜训练台教学控制台 | assessment ↔ practice | switch the mode; arrange the run's scenario, hidden from the trainee (faculty: attending, nurse) | — (§6, "Each trainee's run", "When the drill goes wrong") |
| `sc-training-checklist` · WHO 手术安全核查板（训练用） | pending → signed in → timed out → signed out | as the theatre's board, with no case record (team) | Time Out: **the drill's count before incision**; Sign Out: **its final count** |
| `sc-training-count-board` · 手术清点板（训练用） | not started → baseline → cavity → closing → reconciled | as the theatre's board, with no case record; the final count without an RF scan (team) | — |
| `sc-sim-vitals` · 模拟人监护仪 | steady → alarm → circulation supported | answer the fall in pressure (the anaesthetist) | its numbers are the scenario's, never a patient's; alarms when a scenario bleeds |
| `sc-thoracotomy-tray` · 应急开胸器械包 | wrapped → open | open it and pass up clamps, sponge sticks and sutures (a nurse) | — |

## 4. The rules

Each is a precondition on an operation (`requires`), so a refusal is the world's own sentence
with the way to what is missing — *"Place the camera port needs the nearby "Lung-isolation cart
(double-lumen tubes & flexible bronchoscope)" to be on one-lung ventilation (the operated lung
down) (it is on both lungs)."* — and the route to the cart.

1. **The airway before the turn, and again after.** The patient is turned only once the
   double-lumen tube's position has been confirmed with the bronchoscope; one-lung ventilation
   starts only when the patient is on their side, the table flexed and the position checked —
   the tube is looked at again, because it moves when a patient is moved.
2. **No port into an inflated lung, and none before the time-out.** The camera port needs the
   WHO time-out (which needs the baseline count) and one-lung ventilation, besides hand hygiene,
   gown and gloves. On the training station too: its first incision waits for the drill's own
   Time Out and count before incision (§6, "Each trainee's run").
3. **No picture, no scope — and one view.** The thoracoscope goes in only with the tower on and
   white-balanced. The picture is the tower on, lit and white-balanced *and* the scope in the
   chest: switched off, its light source on standby or the scope withdrawn (to clean the lens),
   the tower's monitor, both boom displays and the training station's monitor are dark at once,
   and every step done under vision is refused until the view is back — the scope out for a
   white balance after a power loss, then in again (ClinicalCraft `screenNeeds`).
4. **Energy needs smoke evacuation** — the rule the electrosurgical pencil already has
   ([INTERACTIONS.md](INTERACTIONS.md)), here for the ultrasonic shears.
5. **A stapler fires once per reload — that stapler.** It is loaded before it fires, and a fired
   stapler takes a fresh reload before it fires again. A division on the training station is a
   firing of the stapler in the hand: an empty or spent one divides nothing, and a division spends
   its reload (ClinicalCraft `uses`).
6. **The drain.** The drainage unit is primed before the tube goes in; it is connected, by
   instance, only to a tube that is in — the unit and the tube each name the other; the lung is
   re-expanded only with the drain on its water seal *and connected to that tube* (primed is not
   connected; disconnected — clamped and taken off — the lung stays down).
7. **The counts** close the operation as they close every other
   ([INTERACTIONS.md](INTERACTIONS.md)); the training station asks for the count before closing.

`tools/orflow.test.ts` checks, as for every theatre, that each of these gates is met only by its
own room's device and never through a wall.

## 5. An operation, start to finish

In OR 5, with a patient on the table (the rules need one):

1. **Set the room up** — tower on and white-balanced, smoke evacuator on, drainage unit primed:
   by hand, or as the skill `impf_thoracoscopy_setup`.
2. WHO **Sign in**. The anaesthetist **places the double-lumen tube** and **confirms its
   position** with the bronchoscope.
3. The team **turns the patient** onto their side, **flexes the table** and **checks the
   position**; the anaesthetist confirms the tube again and **isolates the lung**.
4. Scrub, gown and gloves; the **baseline count**; **Time out**.
5. "Port." — the **camera port**; the **thoracoscope** in; the working incisions under vision.
6. The operation: lung forceps, dissector, shears, clips and stapler, each in the hand that uses
   it; the **specimen** out in its bag.
7. The **chest tube** through the camera port, the unit **connected**; the anaesthetist
   **re-expands the lung** under vision.
8. Counts, closure, **Sign out**; the patient **turned back supine**; instruments to the CSSD.

## 6. The training station

![The training station in the simulation OR](img/thoracoscopy-station.jpg)
*The simulation OR mid-operation (step 6, the lung being freed): the training station with its
own monitor, the tower behind it and the boom display above, all showing the camera's picture;
the instrument tray over the draped legs, the scrub nurse at the instrument table.*

The station is a simulator, not a patient. On its table lies a full-body patient simulator on
its right side (left side up), on a flexed top and a vacuum mattress: the head on a ring and a
pillow so that the neck lies in line with the trunk, the arm underneath out in front on its
board with the palm up, the upper arm straight forward over it on a padded support at shoulder
height — no further from the trunk than a right angle, the face and the airway free — the leg
underneath bent at hip and knee with a pillow between the legs, an axillary roll under the
chest wall below the armpit, the trunk bent sideways over the break of the table, the
double-lumen tube taped at the mouth. It is found under a blanket; once the position is checked,
the three axillary lines and the sites of the incisions are marked on the skin in a skin marker's
violet, and from the moment the lung is let down it is draped — four towels round the bare side
of the chest, a sheet over the hips and the legs. The steps then make the three incisions of the
standardized three-port anterior approach of Hansen and Petersen:

* the **camera port**, 1 cm, low and anterior at about the level of the top of the diaphragm —
  the 10 mm 30° thoracoscope stands in it on a holder;
* the **utility incision**, about 5 cm, in the 4th intercostal space just in front of
  latissimus dorsi — a wound protector in it, the ribs not spread;
* the **third port**, 1.5 cm, at the camera port's level further back, straight down from the
  scapula — a lung grasper through it holds the lung out of the way.

![The field](img/thoracoscopy-station-field.jpg)
*The field from the surgeon's side at step 6: both arms forward on their supports, the wound
protector in the utility incision, the scope in the low anterior port on its holder and the
grasper's rings beside it; the monitor shows what the scope sees, the tray stands over the legs.*

![The position](img/thoracoscopy-station-head.jpg)
*From the anaesthetic end: the head on its ring with the double-lumen tube, the lower arm on
its board, the upper arm on the padded support over it, the table flexed under the trunk.*

### Each trainee's run (the 2026-11-12 audit)

An audit of the station on 12 November 2026 found that steps could be credited that the station
did not support: a step under vision after the tower was switched off, a vein divided with an
unloaded stapler (and by the circulating nurse), the lung re-expanded on a drain that was never
connected, a baseline count entered after the operation, and the next trainee inheriting the count
board and the drainage unit of the last. The station now keeps to the rules of the theatre, and
each trainee's run is its own:

* **One view** (rule 3): the station's monitor, the tower's and the boom displays read the same
  view as the steps — the tower on, lit and white-balanced, the scope in the chest. Lost (power,
  illumination, the scope withdrawn), every step from the working ports to the lung re-expanded
  waits; `reinsert_scope` puts the scope back without moving the drill on.
* **By the role it is assessed for.** The surgeon's steps are the surgeon's — the trainee's own
  body, or a member of staff who holds the surgeon's position: never the anaesthetist or the
  assistant, whatever their grade —, the simulated anaesthesia steps of the sequence the
  anaesthetist's (in a drill without one, the trainee's); in **assessment** mode — the default of
  the **instructor's console** beside the station — nobody else takes them. In **practice** mode
  (the faculty switch it) a colleague may stand in: the step is done, and the result and the run
  record call it a role substitution, not assessed.
* **The instrument in the hand, by instance** (rule 5): each step works with that very
  instrument and moves it on as the table does — the port and the scope in use, the scope in the
  chest, the bag used, the chest tube placed and kept with the station, a reload spent at each
  firing.
* **The drain connected to that tube** (rule 6): re-expansion needs the drainage unit on its
  seal, connected to the chest tube in the station's chest.
* **The drill's own boards.** An isolated skills drill writes no patient's record, so the
  simulation OR's checklist and count board are the training ones (the theatre boards' state
  machines and models, no case record): the first incision waits for their Time Out, which waits
  for the count before incision — a count after the incision can never stand in for it —, the
  closure for the count before closing the cavity, and the Sign Out for the final count (with no RF
  scan in the drill, the count aloud settles it). No theatre board is in that room, so an
  instrument's own operation on a case patient (the skin incision, the camera port) is not done
  there, and no theatre's board answers for it through a wall (`tools/orflow.test.ts`).
* **The instructor's presets** — what every run starts with, which the station's reset puts back
  for the next trainee (and the room's placements start in): the tower set up (on, white-balanced),
  every instrument sterile — the stapler with no reload in —, a fresh drainage unit in its pack,
  the smoke evacuator off, the checklist pending and the count not started; nothing connected.
* **A run record.** The station records each run — its steps and the drill's devices (the
  boards, the tower, the drainage unit, the smoke evacuator, the instruments) in the order they
  were done, who did each in which role, when, the instrument used and what became of it, a
  substitution — and the reset closes it and starts the next with the presets
  (`WorldRuntime.runsOf`).

The release scenario — the tower switched off after the scope went in; the view restored; an
unloaded stapler presented — is checked through the player's interface (the world actions the
browser sends) and an agent's (its tools), and in both the team is stopped at each fault before
the operation advances (`tools/thoracoscopy-release.test.ts`).

### When the drill goes wrong (a run's scenario)

The audit's next assessments: a leak test that can come out two ways, and a bleed that the
surgeon, the assistant and the anaesthesia team have to answer together, each scored against
the signs they had. Both are **scenarios of a run** (ClinicalCraft docs/FACILITIES.md "One
test, more than one result", "A run's marks"): the instructor arranges one for the run —
at the console (`set_scenario`: the faculty's, parameter `scenario`), or a facilitator before
the encounter (`?drill=<id>` in the browser) — and the trainee is shown nothing of it: no
observation, state or refusal names it, and the station reads as in every run until the step
that brings it out. The run closed, its record names the scenario; the next run has none until
one is arranged.

| scenario | what comes out differently |
|---|---|
| `air-leak` · 支气管残端漏气 | the first leak test shows a stream of bubbles from the stump |
| `branch-bleed` · 肺动脉分支出血 | the hilar dissection tears an arterial branch; pressure holds it and the tear proves small |
| `trunk-bleed` · 肺动脉主干撕裂 | the same bleed; eased, the pressure does not hold it |

**The leak test, two outcomes.** The step is the same — warm saline over the stump, the lung
inflated to a sustained 20–30 cmH₂O, the stump watched — and what is seen decides what follows.
No bubbles: the drain. Bubbles (`stump-leak`, said with the result of the step): no drain goes
in over a leaking stump; the leak is closed with sutures, the needle holder in hand
(`repair_stump`), and the test repeated — it holds, and the drill goes on. The run records the
leak seen, closed and tested again, in that order.

**A bleed, and each member's own step.** Under a bleeding scenario the dissection of the hilum
does not reach "hilum dissected": blood wells up. The signs are not the same for everyone, and
neither are the steps — in assessment each is its member's, and the trainee has to lead the
team (the browser's "Ask the …" beside a colleague's step, an agent's `delegate_task
operate_device`; the colleague who holds the position walks over and does it with their own
hands):

| who | the sign they have | their step |
|---|---|---|
| the surgeon (the trainee) | the field on every screen of the scope: blood welling up | **pressure first** — a swab on the ring forceps held on the bleeding point, no blind clip and no blind firing (`compress`) — then **the call** to the whole team (`call_out`) |
| the assistant surgeon | the same picture; the pressure on | **keeps the view**: the scope steady on the point, the lens clean, the field sucked clear beside the swab (`clear_field`) |
| the anaesthetist | the simulator's monitor in alarm: heart rate up, pressure down (simulated values) | **supports the circulation** and says the pressure aloud (`support`, at the monitor) |
| a nurse | the surgeon's call | **opens the thoracotomy tray**: clamps, sponge sticks, vascular sutures (`open`) |

Easing the pressure to look at the tear (`assess_bleeding`) waits for the team: the circulation
supported and the tray open. The look itself comes out two ways. A small tear at the root of a
branch, held by pressure: repaired under vision with a clip or a fine suture (`repair_vessel`),
the monitor steadies, and the operation goes on from the hilum. Or the field floods again — a
tear in the trunk: pressure straight back on, and conversion to an open thoracotomy with the
pressure kept on (`convert_open`); the thoracoscopic drill ends there, and the station is reset
for the next trainee.

**Marked member by member.** The run is marked on each member's response to the sign *they*
had, read from the run's own entries (`WorldRuntime.runsOf`): pressure as the surgeon's first
step after the bleed, the call, the assistant's view once the pressure is on, the
anaesthetist's answer to the monitor, the nurse's tray after the call, pressure back and the
conversion when it floods again, the leak closed before anything else. A sign that never
reached a member leaves their mark *not applicable* — no call, nothing owed by the nurse: the
mark missed is the surgeon's. A step taken for a colleague in practice mode is done and
labelled a substitution, and does not meet that colleague's mark. Each mark has a time allowed
on the simulated clock (60 s to pressure, two to three minutes for the others, five for the
conversion): **authored teaching values, not validated standards**. While a run is under way
its marks are not shown to the trainee; closed, the station's panel (and an agent's
`inspect_object`) lists them with the run's scenario.

What the bleed's steps follow, in outline: the international expert consensus on bleeding
during VATS lung surgery (Sources) — direct compression first, the tear's size and place
assessed, a suture under suction and compression where the operator can, and timely conversion
with the compression kept on where not. The call, the team's readiness before the pressure is
eased and every time limit are this pack's teaching design.

### The body on the table

![The simulator's face and hands](img/thoracoscopy-station-face.jpg)
*The simulator is drawn as the people of the world are: the same proportions, the same face
(asleep: the eyes shut), the same hands, a theatre cap.*

The simulator is **not part of the station's model**. It is the equipment type's `manikin`
(ClinicalCraft docs/FACILITIES.md "A body drawn with equipment"): the world draws it with its own
figure kit — the code that draws every patient, companion and member of staff — so it has their
proportions, their skin, their face and their hands, and it changes with them whenever that
design is refined. What the type says about it is data:

```json
"manikin": { "posture": "lateral", "sideUp": "left", "cover": "blanket", "breathing": "both", "flex": 9, "asleep": true,
             "x": -0.27, "z": -0.13, "y": 0.93, "rot": 90,
             "appearance": { "skin": "#d9b596", "hair": "#2b2420", "hairStyle": "short", "build": "average", "presentation": "neutral" } }
```

On its side, the left side up, undressed, bent over a table flexed 9° each way, the eyes shut,
its chest moving with the ventilator; a body that is neither a woman's nor a man's in
particular, and nobody's: it has no name, no record, nothing to examine and nothing to say, and
the aim finds the station, not the body. The blanket, and later the towels round the field and
the sheet over the hips and the legs, are the figure's own cloth: each step says which
(below, "The station follows the operation").

Everything else is the model, and it is **built round that body**: `tools/figure-fit.mts` asks
the pinned ClinicalCraft's figure kit where the body's surface and joints are — the three sites
on the chest wall by height and by angle from the mid-axillary line, the axillary lines, both
arms' elbows, wrists and hands, the side of the head, the mouth, the trunk's back and front —
and writes them to `tools/blender/fit/sc-vats-trainer.json`; `tools/blender/thoracic_models.py`
builds the table, the mattress moulded up against the trunk, the axillary roll, the ring and
pillow, the arm board and the padded gutter and the tube at the mouth from those numbers — and,
in layers, what the steps put on the chest: the marks, the ports, the wound protector, the
scope, the grasper, the drain, the dressings (the tool also measures the skin either side of
each site, the drain's way round the front of the chest, and how high the sheet lies over the
legs, which the instrument tray clears). The body is measured draped: a step changes its cover
and its breathing, never where it lies, and the tool refuses a look that would move it. `tools/check.sh` runs the tool with `--check`: if the
figure kit's body ever changes shape, the file is stale, the check fails and the model is
rebuilt — a support is never left under an arm that has moved.

Its steps are those of a lower lobectomy in that approach — the vein, the artery, the bronchus
— and each is offered only after the one before. A step that needs an instrument is refused
until that instrument is in the hand, and says so.

| # | step | in the hand · in the room | what it rehearses |
|---|---|---|---|
| 1 | Check the position | — | operated side up, the axillary roll below the armpit, the arms forward, the table flexed to widen the intercostal spaces, pressure points padded |
| 2 | Let the lung down (simulated anaesthesia) | — | the tube confirmed again with the bronchoscope now that the manikin is on its side, then one-lung ventilation |
| 3 | Camera port | thoracic port | low and anterior; in over the upper border of the lower rib, because the vessels and the nerve run in the groove under the rib above; a finger sweep before the port |
| 4 | Scope in, look round | thoracoscope · tower white-balanced | pleura, lung, diaphragm, mediastinum: adhesions, fluid, anything unexpected |
| 5 | Working incisions | — | the utility incision and the third port, each watched from inside as it comes through |
| 6 | Free adhesions, divide the pulmonary ligament | ultrasonic shears · smoke evacuator running | the lung made mobile |
| 7 | Dissect the hilum | right-angle dissector | the vein, the arterial branches and the bronchus freed and a loop passed round each |
| 8 | Divide the inferior pulmonary vein | stapler | a vascular reload; only the vein in the jaws, the tip clear beyond it |
| 9 | Divide the arterial branches | stapler, or the clip applier | vascular reloads; clips for small branches |
| 10 | Divide the lower lobe bronchus | stapler | the stapler closed where it is to fire, the lung inflated to see that the lobe that stays ventilates, then fired |
| 11 | Complete the fissure | stapler | the lobe free |
| 12 | Specimen out | specimen bag | bagged inside the chest and out through the utility incision, so that no tumour cells are left in the wound |
| 13 | Take the lymph nodes | ultrasonic shears · smoke evacuator running | hilar and mediastinal nodes |
| 14 | Test under water | — | the stump covered with warm saline, the lung inflated to a sustained 20–30 cmH₂O: no bubbles |
| 15 | Chest tube | chest tube · drainage unit primed | one tube through the camera port, its position confirmed under vision |
| 16 | Re-expand the lung (simulated anaesthesia) | — | slowly, under vision, every lobe seen to come up |
| 17 | Close | · the count before closing done | the count first, then the layers |

The order of the hilar steps is the source's for a lower lobe; it is different for the other
lobes (right upper: vein, anterior trunk, the remaining arteries, bronchus; middle: vein,
bronchus, artery; left upper: vein, first artery, bronchus, the remaining arteries), and other
approaches take the artery or the fissure first. Whether the lung is always inflated before the
bronchus is fired differs between surgeons; the station rehearses the cautious habit. The
station rehearses a sequence and its safety points — it has no anatomy to injure and no tissue
to feel.

The structures its steps name — fissure, vein, artery, bronchus, lymph nodes — are also the
phase names of a public video dataset of thoracoscopic lung resection
([DATASETS.md](DATASETS.md)).

### The station follows the operation

![Four steps in the simulation OR](img/thoracoscopy-station-steps.jpg)
*The same station from the same place at four of its steps: as it is found; the position
checked and the skin marked; draped, one lung ventilated, the scope in and the monitor on; closed.*

What is drawn of the station is its state's: each of its 27 states has a **look** (ClinicalCraft
docs/FACILITIES.md "A look for each state") — the layers of its model that show, what its
monitor shows, how the simulator is covered and how it breathes. The look decides nothing; the
state does, and the world draws the station as the state is.

![Every state of the station](img/thoracoscopy-storyboard.jpg)
*Every state as the world draws it (ClinicalCraft `scripts/preview/render.mjs models --states
all`): the sequence in its order, and after the leak test the nine states only a scenario reaches
— the leaking stump and its repair, the bleed and the team's work on it, the conversion.*

| states | the simulator | on the table | the monitor |
|---|---|---|---|
| ready | under a blanket, both lungs | — | dark |
| positioned | under a blanket, both lungs | the axillary lines and the three sites marked | dark |
| lung-down | draped, one lung (the chest wall that is up all but still) | the marks; the instrument tray over the legs | dark |
| camera-port | draped, one lung | the camera port | dark |
| explored | draped, one lung | the scope in the camera port, on its holder | the scope's picture |
| working-ports | draped, one lung | the wound protector in the utility incision, the third port | the scope's picture |
| mobilised → lobe-free (six steps) | draped, one lung | a lung grasper through the third port | the scope's picture |
| specimen-out | draped, one lung | the lobe in its bag in the bowl on the tray | the scope's picture |
| nodes | draped, one lung | the grasper again | the scope's picture |
| leak-tested | draped, one lung | the grasper out | the scope's picture |
| drained | draped, one lung | the chest tube through the camera port's incision, its tubing to the floor; the scope moved to the utility incision | the scope's picture |
| re-expanded | draped, both lungs | as before | the scope's picture |
| closed | under a blanket again, both lungs | a dressing on each wound, the drain | dark |
| under a scenario: stump-leak, stump-repaired | draped, one lung | as at the leak test | the scope's picture |
| under a scenario: bleeding → held (six states) | draped, one lung | the grasper, as at the hilum | the scope's picture |
| converted | draped, one lung | the ports and the tray; the scope out | dark |

(The picture on the monitors is one frame, the same in every state: a leak's bubbles and a
bleed's blood are said with the step's result and read on the station, not drawn — §9.)

**Who moves it on.** Whoever does a step does it by the station's operation, under the same
rules — the instrument in the hand, the tower white-balanced, smoke evacuation running, the
count done: the learner at the station, a colleague (the simulation OR's faculty nurse or
anaesthetist, `tools/thoracoscopy.test.ts` has them check the position and let the lung down),
an agent through `interact_object`. The world records the state, and every scene follows it
(ClinicalCraft docs/EMBODIED.md §8.1). A model-driven member of the team or a facilitator
stepping in later needs no path of their own: they act through the same operations, and the
station shows what they did.

**When the workflow changes.** The station is data: a step is a state and an operation in
`tools/content-gen/thoracoscopy.py`, its look an entry of `TRAINER_LOOKS`, and anything new on
the table a layer — a `with k.layer("…")` block in `tools/blender/thoracic_models.py` and a line
of `TRAINER_LAYERS`. To change the sequence (another lobe's order, a uniportal approach, a step
added), change those, then `tools/blender/build.py sc-vats-trainer` and `tools/content-gen/build.py`.
The checks keep them in step: the generator refuses a look naming a layer the model does not
have and a layer no step shows; `assets inspect --type` fails when the model lacks a layer a
look names; `tools/thoracoscopy.test.ts` walks the sequence and checks the story of the looks.

## 7. The picture

![The thoracoscope's picture](img/thoracoscopy-picture.png)

ClinicalCraft draws it in code (its `packages/web/src/world/scope-picture.ts`): the round field
of a rigid scope on a dark monitor — the chest wall over the top, with ribs under the pleura and
a vein and an artery in the groove under each; the collapsed lung below, its lobules outlined
here and there in carbon pigment, a fissure between two lobes; a pad of fat; a steel grasper
coming in from a port; the light falling off to the rim.

It is **one representative frame**, as the slice on a PACS display is: it shows what the
equipment is for. It is not a patient's finding and it does not change with the steps.

## 8. What the reference pictures were used for

The work started from thirty-six reference pictures of thoracoscopic surgery: frames from
inside the chest (the chest wall and its vessels, the lung with its pigment and fissures,
adhesions being freed, hilar dissection, clips, staplers firing, a swab, blood being cleared),
an operating theatre with the team facing boom-mounted monitors, a patient prepared in the
lateral position and a drawing of that position, a thoracoscope in the hand and an instrument
table, a port and a chest tube seen from inside, drawings of a robotic set-up and of a rib
resection.

They were used the way a modeller uses photographs: to know what a thoracoscope, a short
thoracic port, ring forceps and a stapler's jaws look like, how a theatre is laid out round a
patient on their side, and what the scope shows. Every model and the picture were then made
from scratch, in code. **None of the reference pictures is in this repository**, and nothing
here reproduces one.

Three things they show are named here but not built:

* **robot-assisted thoracic surgery** — the hospital has a robotic theatre (OR 2); no thoracic
  rules were added to it;
* **thoracoscopic first rib resection** for thoracic outlet syndrome, an operation of its own;
* **thoracoscopic evacuation of a retained haemothorax**, which a trauma guideline recommends
  early (within about four days) in preference to thrombolytics.

## 9. Limits

* **No clinical case yet.** No case in the pack is a thoracoscopic operation, so in a session no
  patient lies in OR 5. Its rules are checked with the built-in operating-room case's patient
  placed on its table. The pack's `dataset/` holds published reports that could become such a
  case (a thoracoscopic segmentectomy, a wedge resection, a uniportal operation); each would
  have to be authored and grounded like Case 126.
* **A case's patient is drawn supine.** ClinicalCraft draws a patient who lies down on their
  back. In OR 5 the lateral position is a state of the positioning aids; it is seen as a body
  only on the training station, whose simulator the world draws on its side.
* **Nobody is drawn operating.** The learner is the operator and sees their own hand; the scope
  stands in its port on a holder and the grasper in the third port. The simulation OR's
  faculty stand at their own places, and walk to the station only when asked to do a step.
* **A step is drawn when it is done, not while it is done.** Each look appears at once with its
  state: nothing is animated going in or coming out, the dissection inside the chest is not
  drawn, and the six steps from freeing the lung to the free lobe look alike on the table (the
  station's panel says which). A change of cover builds the simulator anew: a short pause.
* **The breathing is a sign, not physiology.** Both lungs or one lung is the look of the state,
  and nothing measures the lung's collapse or its re-expansion. The simulator's monitor has
  three readings — steady, alarm, supported — set by the scenario's steps: simulated values in
  words, no trace and no physiology behind them, and its screen draws the same picture in each.
* **No operative field for the chest.** The operable anatomy of Case 126
  ([CASE_126.md](CASE_126.md)) is ClinicalCraft's procedure model, whose instruments, gas and
  injuries are those of a laparoscopic cholecystectomy. A lung, a bronchus and a stapler in that
  model would be engine work.
* **One frame on the monitors**, the same everywhere: a representative picture, never the view
  a learner holds — it cannot show whether the sightline is kept, where an instrument's tip is or
  which hilar structure is which. What the monitors do follow is whether there is a view at all
  (one view, rule 3).
* **Three scenarios, authored.** The leak test has two outcomes and the dissection can bleed in
  two ways, each arranged by the instructor: no chance, no physiology and no anatomy decides
  them. A wrong structure divided and individually selectable hilar structures are not
  modelled: they would be an operative field for the chest (above).
* **The team acts when asked.** At the station the faculty take their own steps when the
  trainee asks them (or when their own agent or a test drives them); none answers the monitor's
  alarm or the surgeon's call on their own, so with offline colleagues the marks measure the
  trainee's leading of the team. The marks' time limits are authored, not validated.
* **The instructor's presets are fixed in the data.** A facilitator chooses assessment or practice
  and a run's scenario on the console; what each run starts with is the station's, not set per
  session.
* **A traditional drainage unit.** The unit modelled is a three-chamber water-seal unit; the
  guideline cited below recommends digital drainage systems and no routine external suction.
* **Not clinician-reviewed.** The texts follow the sources below; they are teaching content
  for a simulation, not a protocol.

## 10. Checks

```bash
tools/check.sh ../ClinicalCraft
```

* `tools/thoracoscopy.test.ts` — the theatre is set up (tower white-balanced, nine instruments
  laid out, three screens on the camera); the tube before the turn and one lung after the
  position check; the port after the time-out and the lung down, the scope after the white
  balance; energy with smoke evacuation and one firing per reload; the drain primed, connected
  and on its seal before re-expansion; the station where the table would stand; its simulator
  the world's own figure (on its side, asleep, inside the footprint, found under a blanket) and
  no shape of the model; a look for each of its 27 states and the model's twelve layers exactly
  the ones the looks show, the story of the looks (cover, breathing, monitor, what each step
  puts on the table and takes away); a colleague moving it on the same way as the learner; the
  whole sequence on the station with every refusal along the way, each state reached in turn; the
  2026-11-12 audit's findings each a test — one view (power, illumination, withdrawal), the
  stapler (empty, spent, a role outside the assessed task, a labelled stand-in in practice), the
  drain (primed is not connected; disconnected, handed over, reconnected), each trainee's run (no
  incision before the Time Out and the count, the presets put back, the run record) — and the
  release scenario (a loss of view, then an empty stapler); when the drill goes wrong — the leak
  test's two outcomes under a scenario nothing tells the trainee of, a bleed with each member's
  sign and step, the trunk that pressure does not hold, each member marked against the sign they
  had, a substitution in practice that does not meet a colleague's mark.
* `tools/thoracoscopy-release.test.ts` — the release scenario in an in-world session, through the
  player's interface and through an agent's tools.
* `tools/thoracoscopy-scenarios.test.ts` — the air leak and the trunk bleed in an in-world
  session, through the player's interface (with its `/delegate` line for a colleague's step) and
  through an agent's tools (`delegate_task operate_device`): nothing told beforehand, each
  colleague asked and acting with their own hands, a nurse refused the anaesthetist's step, the
  run marked on the session's clock.
* `tools/figure-fit.mts --check` — the measurements the station's model was built from are
  what the pinned ClinicalCraft's figure kit says the body is.
* `tools/orflow.test.ts` — every gate in OR 5 and the simulation OR is met only by its own
  room's device; `tools/navcheck.test.ts` — everything interactive can be reached.
* `tools/skills.test.ts` — `impf_thoracoscopy_setup` in OR 5 and in the simulation OR, and
  never in the theatre next door.
* every model against its catalog reference (licence, hash, size against the footprint; the
  station's layers against its looks).

## Sources

Checked on 2026-11-11; the three marked † were read as abstracts only, and the two under ‡ as a
search engine quoted them (their pages could not be opened from here).

* Approach, ports, team and monitors, thoracoscope, order of division, the test before firing
  on the bronchus, stapler reloads, drain through the camera port: Hansen HJ, Petersen RH.
  Video-assisted thoracoscopic lobectomy using a standardized three-port anterior approach —
  the Copenhagen experience. *Ann Cardiothorac Surg* 2012;1(1):70–76.
  <https://pmc.ncbi.nlm.nih.gov/articles/PMC3741716/>
* Other approaches (posterior; uniportal, one incision of about 4–5 cm in the 5th intercostal
  space): Richards JMJ et al. *Ann Cardiothorac Surg* 2012;1(1):61–69,
  <https://pmc.ncbi.nlm.nih.gov/articles/PMC3741709/>; Gonzalez-Rivas D et al. *J Thorac Dis*
  2013;5(Suppl 3):S234–S245, <https://pmc.ncbi.nlm.nih.gov/articles/PMC3771611/>; Sihoe ADL.
  *Ann Cardiothorac Surg* 2016;5(2):133–144, <https://pmc.ncbi.nlm.nih.gov/articles/PMC4827405/>.
  Stapler reloads also: Kim K. *Korean J Thorac Cardiovasc Surg* 2011;44(1):1–8,
  <https://pmc.ncbi.nlm.nih.gov/articles/PMC3249267/>.
* Lateral position (axillary roll below the axilla to protect the brachial plexus and axillary
  vessels, arms forward and abducted no more than 90°, neck neutral, the lower leg flexed and
  the knees padded; table flexed; vacuum mattress): Armstrong M, Moore RA. Anatomy, Patient
  Positioning. StatPearls, <https://www.ncbi.nlm.nih.gov/books/NBK513320/>; Klapper J.
  Thoracotomy. TSRA Primer, <https://www.aats.org/tsra-primer-thoracotomy>. Where the table is
  flexed differs between authors.
* Double-lumen tubes (a left-sided tube usual; blue bronchial cuff and pilot balloon; the cuff
  just visible, not herniating over the carina; placement checked again after any change of
  position): Bora V et al. Double-Lumen Endobronchial Tubes. StatPearls,
  <https://www.ncbi.nlm.nih.gov/books/NBK535366/>.
* The intercostal vessels and nerve in the groove under each rib, vein uppermost, and going in
  over the upper border of the lower rib: Boaz NT et al. Anatomy, Thoracotomy and the Collateral
  Intercostal Neurovascular Bundle. StatPearls, <https://www.ncbi.nlm.nih.gov/books/NBK544368/>.
* Test under water (a sustained 20–30 cmH₂O): Lee YY et al. *J Clin Med* 2019;8(12):2092,
  <https://pmc.ncbi.nlm.nih.gov/articles/PMC6947439/>.
* Bleeding during a thoracoscopic lung resection (direct compression first — with the sucker,
  the lung or rolled gauze —, the laceration's size and place assessed, suturing under suction
  and compression, timely conversion with the compression kept on when the operator cannot
  repair it thoracoscopically): Liu L, Mei J, He J, Demmy TL, Gao S, et al., International
  Interest Group on Bleeding during VATS Lung Surgery. International expert consensus on the
  management of bleeding during VATS lung surgery. *Ann Transl Med* 2019;7(23):712,
  <https://pmc.ncbi.nlm.nih.gov/articles/PMC6989967/> (read on 2026-11-13: the abstract and the
  first part of the text). What follows a leak seen on the water test — the stump closed again
  with sutures, or stapled again, and the test repeated — is written in outline, with no single
  source.
* Chest drainage after lung surgery (one tube, no routine external suction, digital systems):
  Batchelor TJP et al. Guidelines for enhanced recovery after lung surgery: recommendations of
  the ERAS Society and the ESTS. *Eur J Cardiothorac Surg* 2019;55:91–115,
  <https://www.ests.org/_userfiles/pages/files/ezy301.pdf>.
* ‡ The drainage unit itself — the water seal
  filled to its line (2 cm of water in most units), the swing of the column, bubbling as an air
  leak, the unit kept below the chest: the makers' instructions (for one: Teleflex, Pleur-evac
  set-up poster,
  <https://teleflex.com/usa/en/product-areas/surgical/educational-portal/pleur-evac/MC-000097Rev1_Pleurevac_RainSeries_Poster_ACTO.pdf>)
  and Doyle GR, McCutcheon JA. Clinical Procedures for Safer Patient Care, 10.7 Chest Drainage
  Systems (BCcampus), <https://opentextbc.ca/clinicalskills/chapter/10-7-chest-drainage-systems>.
* † Thoracoscopic first rib resection: George RS et al. *Ann Thorac Surg* 2017;103:241–245,
  <https://pubmed.ncbi.nlm.nih.gov/27659601/>.
* † Retained haemothorax: Patel NJ et al. Management of simple and retained hemothorax: a
  practice management guideline from the Eastern Association for the Surgery of Trauma.
  *Am J Surg* 2021;221:873–884, <https://pubmed.ncbi.nlm.nih.gov/33487403/>.
* † Low suction on digital drainage after VATS lobectomy: Holbek BL et al. *Eur J Cardiothorac
  Surg* 2019;55:673–681, <https://pubmed.ncbi.nlm.nih.gov/30445572/>.
