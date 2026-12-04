// 「兵法讲解」知识库：12 条核心用兵原则，与 warStudies 的三十役互相印证。
// 每条分四层：原文 → 白话 → 操作 → 边界；cases 给出可跳转的战例与一句印证。
// 全部文本为教学性解读，b(zh, en) 保证中英逐字段对应。

const b = (zh, en) => ({ zh, en });

export const ART_GROUPS = [
  {
    id: 'strategy',
    name: b('胜策', 'Winning first'),
    note: b('先立于不败，再谈胜利；最高明的胜利往往发生在开战之前。', 'Make victory inevitable before the battle; the best wins happen before fighting.'),
    color: '#8c2f1f',
  },
  {
    id: 'weakness',
    name: b('虚实', 'Strength & weakness'),
    note: b('不硬碰敌人的强处，调动它、错开它，再打它必须救的地方。', 'Avoid enemy strength; move it, unbalance it, then strike what it must save.'),
    color: '#3e6472',
  },
  {
    id: 'tempo',
    name: b('军争', 'Tempo & method'),
    note: b('争的是时间、体力与节奏；快与慢都要为战场态势服务。', 'Contest time, energy and rhythm; speed and delay both serve the situation.'),
    color: '#8a6a30',
  },
  {
    id: 'knowledge',
    name: b('知与养', 'Knowledge & supply'),
    note: b('情报与后勤不耀眼，却决定一支军队能不能撑到出手的那一刻。', 'Intelligence and logistics are unglamorous, yet they decide who can still fight.'),
    color: '#5b4a6e',
  },
];

export const ART_PRINCIPLES = [
  {
    id: 'invincible',
    group: 'strategy',
    title: b('先为不可胜', 'Be invincible first'),
    source: b('《孙子兵法·形篇》', 'Sunzi, "On Form"'),
    quote: b('先为不可胜，以待敌之可胜。', 'First make yourself invincible, then wait for the enemy to become vulnerable.'),
    plain: b(
      '胜利不能只靠对方犯错。先把自己的防线、粮道和退路做扎实，让敌人一时无从下手；再耐心等它暴露破绽，一击而成。',
      'Do not build a plan on the hope that the enemy blunders. First secure your own defences, supplies and retreat so it cannot hurt you; then wait for an opening and strike once.'
    ),
    keys: [
      b('「不可胜」是自己的事：制度、训练、地形与储备都在我手中。', 'Being invincible is your own doing: institutions, training, ground and reserves are under your control.'),
      b('「可胜」是对方的事：不出现破绽，就不必勉强决战。', 'Being vulnerable is the enemy’s doing: if no opening appears, there is no need to force a battle.'),
    ],
    steps: [
      b('先盘点自己的软肋：粮道、侧翼、退路哪一处最脆？', 'List your own weak points first: supply, flank or line of retreat.'),
      b('把这些软肋补到敌人短攻难以奏效的程度。', 'Harden those points until a short attack cannot break them.'),
      b('保持机动与耐心，只在敌人犯错时投入主力。', 'Stay mobile and patient; commit the main force only after the enemy errs.'),
    ],
    limits: [
      b('若只守不攻、等待无期，会耗尽粮秣与士气。', 'Endless waiting without a plan to attack drains grain and morale.'),
      b('「不可胜」不等于绝对安全：技术或代差出现时，旧防线可能一夜失效。', 'Invincible is not absolute: a new weapon or technology can void an old defence overnight.'),
    ],
    dim: 'terrain',
    dimLesson: b('对应「形势」：先把地形的防御价值吃透，再决定是否转换到进攻。', 'Maps to Ground: understand the defensive value of terrain before switching to offence.'),
    cases: [
      { warId: 'chengpu', lesson: b('晋军退避三舍，先避开楚军锐气，再在对方阵形松动时反击。', 'Jin withdrew three stages, avoiding Chu’s first momentum and countering when its line wavered.') },
      { warId: 'changping', lesson: b('廉颇坚壁三年使秦无从下手，但赵国换将后主动放弃了这个前提。', 'Lian Po’s fortified defence denied Qin an opening; Zhao Kuo abandoned that premise.') },
      { warId: 'baideng', lesson: b('反例：刘邦先行冒进，被围白登山，先把自己变成「可胜」。', 'Counter-example: Liu Bang advanced first and was trapped at Baideng, making himself vulnerable.') },
    ],
  },
  {
    id: 'whole-victory',
    group: 'strategy',
    title: b('不战而屈人之兵', 'Win without fighting'),
    source: b('《孙子兵法·谋攻篇》', 'Sunzi, "On Attacking"'),
    quote: b('不战而屈人之兵，善之善者也。', 'To subdue the enemy without fighting is the highest excellence.'),
    plain: b(
      '攻城野战消耗最大。能用政治、威慑、断援或示形让对方放弃抵抗，既保住自己的兵力，也保住对方的资源，才是成本最低的胜利。',
      'Sieges and field battles are the costliest forms of war. If politics, deterrence, cut supplies or a display of strength can make the enemy give up, you preserve both your army and its resources.'
    ),
    keys: [
      b('目标不是歼灭对方，而是让对方接受你的秩序。', 'The goal is not annihilation but getting the enemy to accept your order.'),
      b('「全胜」要求战后仍能使用对方的人力与城池。', 'A whole victory leaves the enemy’s people and cities usable afterwards.'),
    ],
    steps: [
      b('判断对方最在意什么：都城、宗庙、粮道还是盟约。', 'Identify what the enemy values most: capital, temples, supplies or alliances.'),
      b('用最小的军事动作制造可信的威胁。', 'Use the smallest military move to make the threat credible.'),
      b('留出体面的投降通道，避免把对方逼成死战。', 'Leave a honourable way to surrender so the enemy does not fight to the death.'),
    ],
    limits: [
      b('威慑必须可信；没有实力支撑的「不战」只是拖延。', 'Deterrence must be credible; without force behind it, "not fighting" is merely delay.'),
      b('对方若判断投降比战死更糟，这条原则就会失效。', 'It fails if the enemy judges surrender worse than death.'),
    ],
    dim: 'command',
    dimLesson: b('对应「统帅」：统帅要把政治目的和军事手段放在一张账上算。', 'Maps to Command: the commander weighs political ends and military means on one ledger.'),
    cases: [
      { warId: 'chanyuan', lesson: b('宋辽澶渊之盟：战场僵持转为长期盟约，以岁币换边境百年大体安定。', 'Chanyuan: a battlefield stalemate became a lasting treaty, trading silver and silk for a century of relative peace.') },
      { warId: 'unification', lesson: b('王贲自燕南下，齐几乎未战而降，统一成本大幅降低。', 'Wang Ben marched south from Yan; Qi surrendered with almost no fighting, cutting the cost of unification.') },
      { warId: 'divide-turks', lesson: b('唐用分化与招抚使东突厥解体，军事打击只是最后一步。', 'Tang broke the Eastern Turks through division and settlement; battle was the last step.') },
    ],
  },
  {
    id: 'attack-plans',
    group: 'strategy',
    title: b('上兵伐谋，其次伐交', 'Attack plans, then alliances'),
    source: b('《孙子兵法·谋攻篇》', 'Sunzi, "On Attacking"'),
    quote: b('上兵伐谋，其次伐交，其次伐兵，其下攻城。', 'The best attack targets plans; next alliances; next armies; the worst, cities.'),
    plain: b(
      '打掉对方的计划，比打掉一支军队更省。离间它的盟友、破坏它的时间表，让它自己放弃进攻，成本远低于正面决战。',
      'Breaking an enemy plan is cheaper than destroying an army. Drive a wedge between allies, disrupt the timetable, and let the attack collapse before it starts.'
    ),
    keys: [
      b('先找「计划的中枢」：谁在出主意，谁在提供粮草与盟友。', 'Find the centre of the plan: who advises, who supplies, who allies.'),
      b('伐谋伐交是降低战斗强度，不是回避战斗。', 'Attacking plans and alliances lowers intensity; it does not remove the need to fight.'),
    ],
    steps: [
      b('画出对方的联盟与后勤依赖图。', 'Map the enemy’s alliances and supply dependencies.'),
      b('用间谍、使者或利益交换拆散最关键的一环。', 'Use agents, envoys or incentives to break the most important link.'),
      b('在对方计划变形时，以军事压力收割成果。', 'When the plan deforms, apply military pressure to harvest the result.'),
    ],
    limits: [
      b('反间是高风险手段：一旦被识破，会反过来摧毁自己的信誉。', 'Disinformation is high risk: if exposed, it destroys your own credibility.'),
      b('联盟可以被拆散，也可以在利益重新分配后重建。', 'Alliances can be broken — and rebuilt when interests are redistributed.'),
    ],
    dim: 'intel',
    dimLesson: b('对应「情报」：没有对敌方决策链的了解，伐谋无从谈起。', 'Maps to Intelligence: without knowledge of the enemy’s decision chain, you cannot attack its plan.'),
    cases: [
      { warId: 'changping', lesson: b('秦用反间使赵括代廉颇，把坚壁消耗战改成野战决战。', 'Qin’s disinformation replaced Lian Po with Zhao Kuo, turning a stalemate into a decisive field battle.') },
      { warId: 'unification', lesson: b('秦以重金与间谍拆散合纵，六国被逐个孤立。', 'Qin used gold and spies to break the vertical alliance, isolating each state in turn.') },
      { warId: 'divide-turks', lesson: b('唐分化突厥各部，再借李靖的速攻收尾。', 'Tang divided the Turkic tribes, then used Li Jing’s rapid campaign to finish the job.') },
    ],
  },
  {
    id: 'attack-must-save',
    group: 'weakness',
    title: b('攻其必救', 'Attack what must be saved'),
    source: b('《孙子兵法·虚实篇》', 'Sunzi, "On Weakness and Strength"'),
    quote: b('攻其所必救也。', 'Attack the place the enemy is obliged to rescue.'),
    plain: b(
      '与其在被围之城下硬拼，不如直取敌人的都城或命脉。它不得不回救，主动权就换到你手里；你还可以选在它疲惫的归路上设伏。',
      'Instead of battering yourself against a besieged city, march on the enemy’s capital or lifeline. It must come back, handing you the initiative — and you can choose the ground for the ambush.'
    ),
    keys: [
      b('「必救」之所以有效，是因为它牵动的是敌人的政治中枢。', 'It works because it touches the enemy’s political centre, not just a tactical position.'),
      b('真正目标往往不是那座城，而是回救路上的敌军。', 'The real target is often the relieving army, not the city itself.'),
    ],
    steps: [
      b('找出敌人无论如何不能丢的点。', 'Identify the point the enemy cannot afford to lose.'),
      b('以轻兵快速逼近，逼它放弃当前计划。', 'Approach fast with a light force and force it to abandon its plan.'),
      b('在它回师的必经之地预设战场。', 'Prepare the battlefield on its inevitable route home.'),
    ],
    limits: [
      b('敌人若识破且选择不救，孤军深入者反而危险。', 'If the enemy sees through it and refuses to rescue, the raiding force is exposed.'),
      b('「必救」点若防守坚固，可能把己方拖入另一场攻坚。', 'If the target is strongly held, you may simply trade one siege for another.'),
    ],
    dim: 'surprise',
    dimLesson: b('对应「奇正」：以一部为奇兵，改变整场战争的兵力方向。', 'Maps to Surprise: one unusual move redirects the whole campaign.'),
    cases: [
      { warId: 'guiling', lesson: b('孙膑不救赵，直奔大梁，庞涓兼程回师，在桂陵进入伏击圈。', 'Sun Bin ignored Zhao and marched on Daliang; Pang Juan rushed home into the ambush at Guiling.') },
      { warId: 'jingnan', lesson: b('朱棣不纠缠北方坚城，直趋南京，把战场换到朝廷中枢。', 'The Prince of Yan bypassed northern strongholds for Nanjing, shifting the battlefield to the court itself.') },
      { warId: 'shanhaiguan', lesson: b('清军绕过山海关正面，从一片石突破，再取北京，避免啃坚关。', 'Qing forces bypassed the Shanhai pass front, broke through at Yipianshi, then advanced on Beijing.') },
    ],
  },
  {
    id: 'avoid-strength',
    group: 'weakness',
    title: b('避实而击虚', 'Avoid strength, strike weakness'),
    source: b('《孙子兵法·虚实篇》', 'Sunzi, "On Weakness and Strength"'),
    quote: b('避实而击虚。', 'Avoid the solid and strike the empty.'),
    plain: b(
      '强大的敌人也有薄弱处：不擅长的兵种、刚换上的将领、过长的补给线。把胜利建立在打它的短板上，而不是证明自己比它更强。',
      'A strong enemy still has soft spots: an arm it cannot handle, a newly promoted commander, an overextended supply line. Win by hitting the weakness, not by proving you are stronger.'),
    keys: [
      b('「虚」是动态的：行军、换防、天气都会制造短暂的空档。', 'Weakness is dynamic: marches, rotations and weather create brief gaps.'),
      b('兵力不必处处占优，只要在决定点上占优。', 'You need not be stronger everywhere — only at the decisive point.'),
    ],
    steps: [
      b('列出敌人的强项，明确哪些地方不要打。', 'List enemy strengths and mark the places not to attack.'),
      b('找出它最不擅长应对的作战方式。', 'Find the kind of fighting it handles worst.'),
      b('集中兵力在短时间制造局部优势。', 'Concentrate force to create local superiority for a short window.'),
    ],
    limits: [
      b('若把「虚」误判为怯懦，可能撞进对方诱敌的陷阱。', 'Mistaking a deliberate opening for weakness can lead into a trap.'),
      b('只挑软柿子打，无法解决战略层面的根本对抗。', 'Picking only easy targets does not resolve the strategic contest.'),
    ],
    dim: 'weakness',
    dimLesson: b('对应「虚实」：胜负取决于兵力在时间／空间上的重新分配。', 'Maps to Weakness & Strength: victory lies in redistributing force across time and space.'),
    cases: [
      { warId: 'chibi', lesson: b('曹军不习水战、舰船相连，孙刘以火攻把它的强项变成弱点。', 'Cao’s army was unused to water and had chained its ships; fire turned that strength into a weakness.') },
      { warId: 'sarhu', lesson: b('努尔哈赤集中兵力各个击破，明军四路分进反而处处为虚。', 'Nurhaci concentrated force and beat each column; the Ming’s four-pronged advance was weak everywhere.') },
      { warId: 'opium-war', lesson: b('清军以冷兵器体系对抗舰炮机动，短板被英军反复放大。', 'Qing forces met gunboat mobility with a cold-weapon system; the gap was repeatedly exploited.') },
    ],
  },
  {
    id: 'orthodox-surprise',
    group: 'weakness',
    title: b('以正合，以奇胜', 'Join with the orthodox, win with the unexpected'),
    source: b('《孙子兵法·势篇》', 'Sunzi, "On Momentum"'),
    quote: b('凡战者，以正合，以奇胜。', 'In battle, join with the orthodox and win with the unexpected.'),
    plain: b(
      '正面部队负责牵住敌人，奇兵负责创造决定性的变化。两者不是「正规／偷袭」的道德区分，而是一套配合：没有正面牵制，奇兵会被识破；没有奇兵，正面只是消耗。',
      'The frontal force holds the enemy; the unexpected force creates the decisive change. This is not a moral distinction between fair and unfair — without a frontal anchor the surprise is spotted, and without surprise the front line merely grinds down.'
    ),
    keys: [
      b('「正」是敌人预料之中的秩序，「奇」是它来不及理解的变量。', 'The orthodox is the order the enemy expects; the unexpected is what it cannot process in time.'),
      b('奇正会互相转化：奇兵一旦被识破，就变成新的「正」。', 'They convert into each other: once a surprise is understood, it becomes the new orthodox.'),
    ],
    steps: [
      b('用一支能稳住阵脚的部队建立正面接触。', 'Establish contact with a force that can hold its ground.'),
      b('派出另一支部队做敌人意料之外的动作。', 'Send a second force to do something the enemy does not expect.'),
      b('在敌人注意力被牵住的瞬间，把奇兵压上决定点。', 'When attention is fixed, throw the unexpected force onto the decisive point.'),
    ],
    limits: [
      b('奇兵若孤立行动、没有正面配合，就只是冒险。', 'A surprise move without a frontal anchor is simply a gamble.'),
      b('同一套奇计反复使用，会被对手纳入预期。', 'Repeated tricks become part of the opponent’s expectation.'),
    ],
    dim: 'surprise',
    dimLesson: b('对应「奇正」：评分高低不在是否用计，而在奇与正能否互相支撑。', 'Maps to Surprise: what matters is not the trick itself but whether it supports, and is supported by, the frontal force.'),
    cases: [
      { warId: 'chengpu', lesson: b('晋军正面列阵为「正」，曳柴扬尘与侧击楚右翼为「奇」。', 'Jin’s formed line was the orthodox; dust, disguises and the strike on Chu’s right wing were the unexpected.') },
      { warId: 'yiling', lesson: b('陆逊坚守正面，等蜀军疲惫后以火攻连营完成逆转。', 'Lu Xun held the front, then used fire on the stretched camps to reverse the battle.') },
      { warId: 'guandu', lesson: b('曹操正面相持，奇兵袭乌巢，把官渡从消耗战变成突袭战。', 'Cao Cao held the front while a raid struck Wuchao, turning attrition into a surprise strike.') },
    ],
  },
  {
    id: 'rested',
    group: 'tempo',
    title: b('以佚待劳', 'Wait rested for the exhausted'),
    source: b('《孙子兵法·军争篇》', 'Sunzi, "On Manoeuvring"'),
    quote: b('以近待远，以佚待劳，以饱待饥。', 'Wait near for the far, rested for the weary, fed for the hungry.'),
    plain: b(
      '两军强弱相近时，胜负常常取决于谁先耗尽。让敌人多走一步、多等一天，己方的体力与补给就相对上升；疲惫的军队即使人数更多，也可能一触即溃。',
      'When armies are evenly matched, the result often depends on who runs out first. Make the enemy march farther and wait longer, and your own energy and supply rise by comparison; an exhausted army can break despite superior numbers.'
    ),
    keys: [
      b('「佚」不是消极休息，而是把行军成本转嫁给对方。', 'Resting is not idleness; it is shifting the marching cost onto the enemy.'),
      b('选择战场时，要考虑对方到达时的状态而非地图距离。', 'Choose a battlefield by the enemy’s condition on arrival, not by map distance.'),
    ],
    steps: [
      b('估算对方到达战场所需时间和消耗。', 'Estimate the enemy’s time and cost to reach the field.'),
      b('抢先占据水源、道路与高地，让己方以逸待劳。', 'Seize water, roads and high ground so your force waits in comfort.'),
      b('在对方最疲惫的时段发动反击。', 'Counter-attack at the moment of greatest enemy fatigue.'),
    ],
    limits: [
      b('等待有期限：己方补给也可能先耗尽。', 'Waiting has a deadline: your own supplies may run out first.'),
      b('对方若就地补给或根本不追，等待就失去意义。', 'If the enemy lives off the land or refuses to advance, the wait means nothing.'),
    ],
    dim: 'supply',
    dimLesson: b('对应「后勤」：以佚待劳的本质是补给与体力的相对优势。', 'Maps to Supply: waiting rested is really a relative advantage in logistics and stamina.'),
    cases: [
      { warId: 'guiling', lesson: b('齐军直趋大梁，魏军被迫兼程回救，疲惫之师在桂陵被伏。', 'Qi marched on Daliang; Wei rushed back exhausted and was ambushed at Guiling.') },
      { warId: 'guandu', lesson: b('曹操相持不动，等到袁绍粮尽军心浮动，再袭乌巢。', 'Cao Cao held still until Yuan Shao’s supplies ran low and morale slipped, then struck Wuchao.') },
      { warId: 'yiling', lesson: b('陆逊数月不战，蜀军远来疲惫、营地炎热，火攻一举奏效。', 'Lu Xun refused battle for months; the distant Shu army tired and its camps lay exposed to fire.') },
    ],
  },
  {
    id: 'speed',
    group: 'tempo',
    title: b('兵之情主速', 'Speed is the essence of war'),
    source: b('《孙子兵法·军争篇》', 'Sunzi, "On Manoeuvring"'),
    quote: b('兵之情主速，乘人之不及。', 'Speed is the essence of war: exploit what the enemy has not yet prepared.'),
    plain: b(
      '速度的价值不在「快」本身，而在敌人来不及完成部署。快速机动能把对方的兵力优势变成来不及展开的潜在力量；但快必须以后勤与指挥为前提。',
      'Speed matters not for its own sake but because the enemy has not finished deploying. Fast movement turns its numerical superiority into potential force it cannot yet use — provided supply and command can keep up.'
    ),
    keys: [
      b('快速是为了「乘人之不及」，不是单纯追求行军里程。', 'Speed exploits unpreparedness; it is not a contest of marching distance.'),
      b('速度必须与骑兵、舟船或机械化等具体手段结合。', 'Speed requires concrete means: cavalry, boats or mechanised transport.'),
    ],
    steps: [
      b('找到敌人部署的时间窗口。', 'Find the window before the enemy completes deployment.'),
      b('选择能压缩时间的路线与工具。', 'Choose routes and transport that compress time.'),
      b('在对方完成调整前投入决定性的那一击。', 'Deliver the decisive blow before it can readjust.'),
    ],
    limits: [
      b('孤军速进若没有后援，可能变成冒进。', 'A fast advance without follow-up support becomes recklessness.'),
      b('地形、天气与补给会强行给速度设上限。', 'Terrain, weather and supply impose hard limits on speed.'),
    ],
    dim: 'terrain',
    dimLesson: b('对应「形势」：速度其实是空间问题——用最短路径争取最有利的接敌时刻。', 'Maps to Ground: speed is a spatial problem — the shortest route buys the most favourable moment of contact.'),
    cases: [
      { warId: 'unification', lesson: b('秦十年依次灭六国，先弱后强、各个速决，不给合纵重组的时间。', 'Qin took the six states in ten years, each campaign short, leaving no time to rebuild the alliance.') },
      { warId: 'gobi', lesson: b('卫青、霍去病以骑兵深入漠北，用速度把匈奴主力拖入会战。', 'Wei Qing and Huo Qubing drove deep into the steppe with cavalry, using speed to force a decisive encounter.') },
      { warId: 'shanhaiguan', lesson: b('清军借吴三桂开门之机迅速入关，抢在大顺政权稳定前夺取中枢。', 'Qing troops entered through the gate opened by Wu Sangui, seizing the centre before the Shun regime could settle.') },
    ],
  },
  {
    id: 'fire',
    group: 'tempo',
    title: b('火攻', 'Attack with fire'),
    source: b('《孙子兵法·火攻篇》', 'Sunzi, "On Fire Attacks"'),
    quote: b('火发于内，则早应之于外。', 'When fire is set inside, respond promptly from outside.'),
    plain: b(
      '火攻不是放火泄愤，而是一种放大战果的协同：先让敌人把兵力或船只集中，再用火破坏它的结构，最后以主力趁乱突击。风向、干燥和退路都要先算进去。',
      'A fire attack is not arson; it is a coordinated way to multiply results. First make the enemy concentrate, then use fire to break its structure, then assault through the disorder. Wind, dryness and escape routes must be calculated.'
    ),
    keys: [
      b('火攻的前提是敌人已经形成可被火破坏的密集队形。', 'It presupposes a dense formation or line that fire can dismantle.'),
      b('火只是手段，必须有人在外面趁势接应。', 'Fire is only a means; someone must exploit it from outside.'),
    ],
    steps: [
      b('寻找敌人集中且易燃的目标：连环船、连营、粮草。', 'Find a target that is both concentrated and flammable: chained ships, linked camps, grain.'),
      b('确认风向与时机，安排内外配合。', 'Check wind and timing; coordinate inside and outside forces.'),
      b('火起后立刻以主力突击，不让敌人重整。', 'Assault at once so the enemy cannot regroup.'),
    ],
    limits: [
      b('风向一变，火可能反烧自己。', 'A shift in wind can turn the fire back on your own ranks.'),
      b('火攻破坏资源，与「全胜」目标存在张力。', 'Fire destroys resources and sits uneasily with the ideal of a whole victory.'),
    ],
    dim: 'surprise',
    dimLesson: b('对应「奇正」：火攻是典型的奇兵，但必须依附于正面战场的牵制。', 'Maps to Surprise: fire is a classic unexpected move, yet it depends on a frontal force holding the enemy.'),
    cases: [
      { warId: 'chibi', lesson: b('孙刘以火船烧连锁战船，把曹军的舰队优势变成灾难。', 'Fire ships destroyed Cao’s chained fleet, turning naval superiority into disaster.') },
      { warId: 'guandu', lesson: b('乌巢焚粮，烧毁的不是营垒而是袁绍的补给节点。', 'The burning of Wuchao destroyed not a camp but Yuan Shao’s supply node.') },
      { warId: 'yiling', lesson: b('陆逊火烧蜀军连营，炎夏与连营共同放大了火的效果。', 'Lu Xun burned the linked Shu camps; summer heat and the camp layout amplified the fire.') },
    ],
  },
  {
    id: 'know-enemy',
    group: 'knowledge',
    title: b('知彼知己', 'Know the enemy and yourself'),
    source: b('《孙子兵法·谋攻篇》', 'Sunzi, "On Attacking"'),
    quote: b('知彼知己者，百战不殆。', 'Know the enemy and know yourself, and you will not be imperilled in a hundred battles.'),
    plain: b(
      '情报不只是知道对方有多少人，更要知道它的作战习惯、指挥链和它认为自己会怎么赢。误判对手的思维方式，往往比兵力劣势更致命。',
      'Intelligence is more than counting troops. It means understanding habits, command chains and how the enemy thinks it will win. Misreading its mind is often deadlier than being outnumbered.'
    ),
    keys: [
      b('「知己」同样困难：己方的制度缺陷常被自己低估。', 'Knowing yourself is just as hard: institutions tend to understate their own flaws.'),
      b('情报需要交叉验证，单一来源容易制造确认偏误。', 'Intelligence needs cross-checking; a single source invites confirmation bias.'),
    ],
    steps: [
      b('分别列出敌方与己方的真实能力，而非纸面编制。', 'List both sides’ real capabilities, not paper establishment.'),
      b('用多种来源核对关键判断。', 'Cross-check the key judgement with several sources.'),
      b('在开战前写下「如果我错了会怎样」的预案。', 'Write down a contingency for "what if I am wrong" before battle.'),
    ],
    limits: [
      b('信息过时会把准确的旧情报变成错误的新判断。', 'Stale information turns once-accurate intelligence into a fresh error.'),
      b('知道对手不等于知道战场：偶然因素仍会改变结果。', 'Knowing the enemy is not knowing the battlefield; chance still changes outcomes.'),
    ],
    dim: 'intel',
    dimLesson: b('对应「情报」：六维中的情报分，评估的是判断质量而非情报数量。', 'Maps to Intelligence: the score measures the quality of judgement, not the volume of reports.'),
    cases: [
      { warId: 'gobi', lesson: b('汉军掌握匈奴游牧范围与季节，才敢以骑兵深入漠北求决战。', 'Han commanders knew the Xiongnu’s range and seasons before daring a deep cavalry strike.') },
      { warId: 'sarhu', lesson: b('明军对后金的机动与装备估计不足，四路进军被逐一吃掉。', 'Ming commanders underestimated Later Jin’s mobility and equipment; each column was eaten in turn.') },
      { warId: 'opium-war', lesson: b('清廷对英军舰炮与战争目的判断错误，战与和的决策始终摇摆。', 'The Qing court misread British guns and war aims, oscillating between fight and negotiate.') },
    ],
  },
  {
    id: 'logistics',
    group: 'knowledge',
    title: b('军无辎重则亡', 'No supplies, no army'),
    source: b('《孙子兵法·军争篇》', 'Sunzi, "On Manoeuvring"'),
    quote: b('军无辎重则亡，无委积则亡。', 'An army without baggage perishes; without stores, it perishes.'),
    plain: b(
      '粮草、饮水、车辆与休整地决定一支军队能够打多久。很多战败不是被击穿，而是先被饿垮：粮道一断，再精锐的部队也只能选择决战或溃散。',
      'Grain, water, transport and resting places decide how long an army can fight. Many defeats are not ruptures but starvation: once the supply line is cut, even elite troops must choose between a desperate battle and collapse.'
    ),
    keys: [
      b('粮道常常比阵地更值得防守，也更适合作为攻击目标。', 'A supply line is often worth defending — and attacking — more than a position.'),
      b('后勤优势可以转化为时间优势，让对手先耗不起。', 'Logistical superiority becomes time superiority when the enemy runs out first.'),
    ],
    steps: [
      b('标出己方补给线的每一处节点与替代路线。', 'Mark every node and alternative route of your supply line.'),
      b('同时把敌方的补给弱点列为作战目标。', 'List the enemy’s supply weaknesses as operational targets.'),
      b('在决战前确认粮草储备能支撑到战役结束。', 'Before the decisive battle, confirm stores can last to the end of the campaign.'),
    ],
    limits: [
      b('就地补给可以缓解压力，却会伤害占领区民心。', 'Living off the land eases pressure but damages local support.'),
      b('补给线越长，防护兵力越多，前线可用兵力就越少。', 'The longer the line, the more troops guard it and the fewer reach the front.'),
    ],
    dim: 'supply',
    dimLesson: b('对应「后勤」：这是六维中最容易被忽视、却最能解释长期胜负的一维。', 'Maps to Supply: the most neglected of the six dimensions, and often the best explanation of long campaigns.'),
    cases: [
      { warId: 'changping', lesson: b('秦断赵粮道四十六日，赵军战斗力先被饥饿瓦解，再被分割围歼。', 'Qin cut Zhao’s grain road for 46 days; hunger broke its fighting power before the encirclement.') },
      { warId: 'guandu', lesson: b('袁绍粮草集中于乌巢，一处被袭便牵动全军。', 'Yuan Shao concentrated his grain at Wuchao; one raid unravelled the whole army.') },
      { warId: 'gobi', lesson: b('汉军远征依靠庞大的马匹与粮草组织，才支撑得起漠北决战。', 'Han’s deep campaigns rested on vast horse and grain organisation, without which no steppe battle was possible.') },
    ],
  },
  {
    id: 'spies',
    group: 'knowledge',
    title: b('能以上智为间者，必成大功', 'Use the best minds as agents'),
    source: b('《孙子兵法·用间篇》', 'Sunzi, "On Spies"'),
    quote: b('故惟明君贤将，能以上智为间者，必成大功。', 'Only enlightened rulers and able commanders who employ the best minds as spies achieve great results.'),
    plain: b(
      '孙子把情报视为最高级的投入：宁可花重金养间谍，也不要靠猜测和占卜。间谍不只刺探兵力，还负责制造对手的错误判断——反间就是让敌人替你换掉一个危险的将领。',
      'Sunzi treated intelligence as the highest form of investment: pay good agents rather than guess or divine. Spies do not only count troops; they also shape the enemy’s judgement — a double agent can make the enemy remove its own dangerous commander.'
    ),
    keys: [
      b('用间不是阴暗手段的例外，而是「知彼」的制度化。', 'Espionage is not an exception to strategy; it is the institutional form of knowing the enemy.'),
      b('反间的价值在于让对手自己做出错误的人事决定。', 'The value of a double agent lies in making the enemy take a bad personnel decision itself.'),
    ],
    steps: [
      b('明确要改变对方的哪个判断，而不是泛泛收集情报。', 'Decide which enemy judgement you want to change, rather than collecting information at random.'),
      b('选择合适身份的间谍：因间、内间、反间、死间、生间。', 'Choose the right kind of agent: local, insider, double, sacrificial or returning.'),
      b('把情报与军事行动的时间表对齐。', 'Align intelligence with the timetable of military action.'),
    ],
    limits: [
      b('情报一旦泄露，反间会反噬己方将领的信任。', 'If exposed, a double-agent operation can destroy trust in your own commanders.'),
      b('再好的情报也需要将领有执行力，否则只是知道而不会用。', 'Even the best intelligence is useless if commanders cannot act on it.'),
    ],
    dim: 'intel',
    dimLesson: b('对应「情报」：评分看的是情报是否真的改变了行动，而非有没有间谍。', 'Maps to Intelligence: the score asks whether intelligence changed action, not whether agents existed.'),
    cases: [
      { warId: 'changping', lesson: b('秦的反间让赵括取代廉颇，是「以上智为间」的经典案例。', 'Qin’s double-agent operation replaced Lian Po with Zhao Kuo — a classic use of high-quality intelligence.') },
      { warId: 'divide-turks', lesson: b('唐通过使者与内间掌握突厥内部矛盾，再以招抚配合军事。', 'Tang envoys and insiders mapped Turkic factionalism, then paired settlement with force.') },
      { warId: 'sino-japanese-war', lesson: b('反例：清廷对日本国力与作战意图判断失真，情报未能转化为备战。', 'Counter-example: the Qing court misjudged Japanese strength and intent; intelligence never became preparation.') },
    ],
  },
];

export const ART_BY_ID = Object.fromEntries(ART_PRINCIPLES.map((p) => [p.id, p]));
export const artById = (id) => ART_BY_ID[id] || ART_PRINCIPLES[0];
export const artsOfGroup = (groupId) => ART_PRINCIPLES.filter((p) => p.group === groupId);
