// 「经济」模块数据：14 个经济时期（汉/唐/宋/清各分两段）。
// 用现代宏观经济学概念作教学性类比，不主张古人已有这些理论。
// metrics 顺序固定：农业效率 / 市场规模 / 货币深度 / 国家能力 / 贸易开放 / 技术扩散，1—5 为定性判断。
// principles 与 shifts 均为 id 引用，分别在 economicPrinciples.js / scienceShifts.js 中解析。

const b = (zh, en) => ({ zh, en });

export const ECON_METRICS = [
  { key: 'agri', name: b('农业效率', 'Farm efficiency'), shortEn: 'Farm' },
  { key: 'market', name: b('市场规模', 'Market scale'), shortEn: 'Market' },
  { key: 'money', name: b('货币深度', 'Money depth'), shortEn: 'Money' },
  { key: 'state', name: b('国家能力', 'State capacity'), shortEn: 'State' },
  { key: 'trade', name: b('贸易开放', 'Openness'), shortEn: 'Trade' },
  { key: 'tech', name: b('技术扩散', 'Technology'), shortEn: 'Tech' },
];

export const ECON_ERAS = [
  {
    id: 'pre-qin-fengjian', dynastyId: 'pre-qin',
    name: b('井田与封建', 'Well-fields and lordship'),
    years: b('前 1046 — 前 221', '1046 – 221 BC'),
    phase: b('领主经济 · 劳役地租', 'Lordship · labour rent'),
    tagline: b('铁器把私田撬开，列国竞争把技术扩散', 'Iron opened private fields; interstate rivalry spread technique'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('战国峰值约两千万级', 'Tens of millions at the Warring States peak') },
      { label: b('土地制度', 'Land regime'), value: b('井田名义公有，私田实际扩张', 'Nominal well-fields; private holdings in practice') },
      { label: b('赋税形态', 'Fiscal form'), value: b('贡赋与劳役为主', 'Tribute and labour service') },
      { label: b('交换方式', 'Exchange'), value: b('贝币、刀布与以物易物并行', 'Cowries, spade and knife money, and barter') },
    ],
    drivers: [
      b('铁犁牛耕把深耕变成可行，剩余粮食首次稳定超过 生存线。', 'Iron ploughs and oxen made deep cultivation feasible; surplus grain consistently cleared subsistence for the first time.'),
      b('列国竞争迫使各国争夺人口与工匠，士农工商的分工开始成型。', 'Interstate rivalry made states compete for people and artisans; the fourfold division of occupations took shape.'),
    ],
    pros: [
      b('竞争压力加速技术扩散，农具与灌溉经验跨快速传播。', 'Competitive pressure diffused tools and irrigation know-how quickly.'),
      b('私田扩张让劳动者更接近自己的产出，激励开始增强。', 'Private holdings tied workers more closely to their own output, strengthening incentives.'),
    ],
    cons: [
      b('劳役地租依赖人身控制，劳动者几乎没有退出权。', 'Labour rent rested on personal control; workers had almost no right to exit.'),
      b('长期战争抬高风险溢价，农民倾向于窖藏而非投资。', 'Continuous war raised the risk premium; peasants hoarded rather than invested.'),
    ],
    principles: [
      { id: 'division', use: b('农、工、士、商分离，城市与市集支撑专业匠人。', 'Farmers, artisans, scholars and merchants separated; towns supported full-time specialists.'), evidence: b('战国城市规模与青铜、铁器作坊分工同步扩大。', 'Warring States city size and workshop specialisation in bronze and iron grew together.') },
      { id: 'diminishing', use: b('在土地边界既定处，增加劳动已开始压低边际产出。', 'Where land was fixed, extra labour began to lower marginal output.'), evidence: b('井田崩溃与「民不聊生」的记载，是内卷化的早期信号。', 'The collapse of well-fields and accounts of hardship are early signs of involution.') },
    ],
    shifts: [
      { id: 'iron-plough', effect: b('把可耕地与单产同时推高，为分工提供粮食剩余。', 'Raised both cultivable area and yield, supplying the surplus that supported division of labour.') },
      { id: 'survey-math', effect: b('田亩可测量，私田与赋税第一次有了可争议的尺度。', 'Fields became measurable; private holdings and tax claims acquired a disputable standard.') },
    ],
    risk: b('旧共同体保障随井田瓦解，而新的产权与契约制度尚未补上。', 'Old communal security vanished with the well-fields before new property and contract institutions were in place.'),
    metrics: [3, 2, 1, 2, 2, 3],
  },
  {
    id: 'qin-unification', dynastyId: 'qin',
    name: b('郡县与标准化', 'Commanderies and standardisation'),
    years: b('前 221 — 前 206', '221 – 206 BC'),
    phase: b('国家统制 · 标准化红利', 'State command · standardisation dividend'),
    tagline: b('同一把尺、同一枚钱、同一套账，市场第一次连成一体', 'One measure, one coin, one ledger: markets joined into one'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('约三千万级（估算）', 'Tens of millions (estimate)') },
      { label: b('土地制度', 'Land regime'), value: b('授田制与田租', 'Allotted land and land tax') },
      { label: b('赋税形态', 'Fiscal form'), value: b('田租、口赋与徭役', 'Land tax, poll tax and corvée') },
      { label: b('交换方式', 'Exchange'), value: b('半两钱与驰道、统一度量衡', 'Banliang coin, imperial roads and uniform measures') },
    ],
    drivers: [
      b('废分封、行郡县，中央得以按户口和田亩直接抽取资源。', 'Abolishing feudal fiefs for commanderies let the centre extract resources by household and acreage.'),
      b('驰道、直道与统一车轨把军队、文书和货物流动成本压低。', 'Imperial roads and uniform axle widths lowered the cost of moving armies, documents and goods.'),
    ],
    pros: [
      b('度量衡与货币统一大幅降低跨区域交易成本。', 'Uniform measures and coinage sharply cut cross-regional exchange costs.'),
      b('国家能力空前提高，大型工程与边防可以跨区域筹资。', 'State capacity reached a new level; great works and frontier defence could be financed across regions.'),
    ],
    cons: [
      b('徭役与工程几乎全部投向非生产性资产，储蓄转化效率低。', 'Corvée and construction flowed almost entirely into non-productive assets with low conversion efficiency.'),
      b('严刑与连坐压低预期，民间不敢做长期契约。', 'Harsh law and collective punishment depressed expectations; long-term private contracts were avoided.'),
    ],
    principles: [
      { id: 'transaction', use: b('统一度量衡、车轨与文字，是降低搜寻和履约成本的制度投资。', 'Standard measures, axle widths and script reduced search and enforcement costs.'), evidence: b('秦权、秦量出土实物显示度量衡在帝国范围内高度一致。', 'Unearthed Qin weights and measures show empire-wide consistency.') },
      { id: 'fiscal', use: b('集中财政产生巨大乘数，但漏出是徭役与逃亡。', 'Centralised fiscal policy had a large multiplier, but leakages took the form of corvée and flight.'), evidence: b('骊山、长城与阿房的工程规模，对应的是极高的资源抽取率。', 'The scale of Lishan, the Great Wall and Epang reflects an extremely high extraction rate.') },
    ],
    shifts: [
      { id: 'survey-math', effect: b('田亩与工时可用统一单位核算，郡县财政得以按数字运行。', 'Acreage and labour could be accounted in common units; commandery finance ran on numbers.') },
      { id: 'bureaucratic-accounting', effect: b('户籍与上计让中央第一次看见全国人口与税基。', 'Registers and annual accounting gave the centre its first view of nationwide population and tax base.') },
    ],
    risk: b('标准化红利依赖强中央；一旦中央失能，统一市场迅速碎片化。', 'The dividend depended on a strong centre; once it failed, the unified market fragmented quickly.'),
    metrics: [3, 3, 3, 5, 3, 3],
  },
  {
    id: 'han-west', dynastyId: 'han',
    name: b('西汉 · 休养生息到扩张', 'Western Han · recovery to expansion'),
    years: b('前 202 — 8', '202 BC – AD 8'),
    phase: b('轻徭薄赋 → 盐铁官营', 'Light taxes → state monopolies'),
    tagline: b('文景攒下的储蓄，被武帝换成骑兵与驿道', 'The savings of Wen and Jing became cavalry and post roads under Wu'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('约 5900 万（公元 2 年）', 'c. 59 million (AD 2)') },
      { label: b('土地制度', 'Land regime'), value: b('名田制与边疆屯田', 'Named holdings and frontier colonies') },
      { label: b('赋税形态', 'Fiscal form'), value: b('三十税一与盐铁专卖', 'One-thirtieth land tax and salt–iron monopoly') },
      { label: b('交换方式', 'Exchange'), value: b('五铢钱、均输平准与丝路', 'Wuzhu coin, equal transport and the Silk Road') },
    ],
    drivers: [
      b('文景时期低税与轻徭，让农业剩余转化为仓储和牲畜。', 'Low taxes and light corvée turned farm surplus into stores and livestock.'),
      b('武帝以均输、平准和盐铁官营筹资，把储蓄转为军事与交通资本。', 'Emperor Wu financed war and transport through monopoly and price-stabilisation policies.'),
    ],
    pros: [
      b('储蓄—投资链条通畅，长期增长有真实资本支撑。', 'The saving-to-investment chain worked; growth rested on real capital.'),
      b('丝路与河西四郡把市场半径扩展到大陆尺度。', 'The Silk Road and Hexi commanderies extended the market radius to a continental scale.'),
    ],
    cons: [
      b('官营与战争挤出民间投资，盐铁会议已反映分配冲突。', 'Monopoly and war crowded out private investment, as the Salt and Iron debate showed.'),
      b('屯田与移民实边依赖持续财政，停止供给即回退。', 'Colonies and resettlement needed continuous finance and retreated when it stopped.'),
    ],
    principles: [
      { id: 'capital', use: b('粮食与布帛剩余被转成马匹、车辆、仓储和边防设施。', 'Grain and cloth surplus became horses, carts, stores and frontier works.'), evidence: b('文景时期的太仓、厩马积累，为武帝朝的远征提供资本存量。', 'Wen–Jing granaries and horse herds provided the capital stock for Wu’s campaigns.') },
      { id: 'network', use: b('驿传、河西四郡与丝路把绿洲市场接入帝国网络。', 'Post stations, Hexi commanderies and the Silk Road plugged oasis markets into the imperial network.'), evidence: b('张骞通西域后，玉石、丝绸与马匹的跨区域价差被持续套利。', 'After Zhang Qian, cross-regional price gaps in jade, silk and horses were continually arbitraged.') },
    ],
    shifts: [
      { id: 'bureaucratic-accounting', effect: b('上计与户籍让中央能比较各郡的户口、田亩与仓储。', 'Annual reporting let the centre compare households, land and stores across commanderies.') },
      { id: 'calendar', effect: b('历法统一农时与赋期，降低计划和征纳的不确定性。', 'A shared calendar coordinated farm timing and tax dates, cutting planning uncertainty.') },
    ],
    risk: b('扩张财政一旦超过储蓄积累速度，就会从增长工具变成通胀与逃亡来源。', 'When expansionary spending outruns accumulated saving, it turns from a growth tool into a source of inflation and flight.'),
    metrics: [4, 4, 4, 5, 4, 3],
  },
  {
    id: 'han-east', dynastyId: 'han',
    name: b('东汉 · 豪强田庄', 'Eastern Han · estates and clients'),
    years: b('25 — 220', 'AD 25 – 220'),
    phase: b('田庄经济 · 依附劳动', 'Manorial economy · dependent labour'),
    tagline: b('国家税基缩小，豪强田庄反而更像完整经济体', 'The tax base shrank while estates became more self-sufficient'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('约 4900 万（140 年）', 'c. 49 million (AD 140)') },
      { label: b('土地制度', 'Land regime'), value: b('田庄与依附民、荫户', 'Estates with clients and concealed households') },
      { label: b('赋税形态', 'Fiscal form'), value: b('田租减轻，口赋与杂役转嫁', 'Lower land tax with burdens shifted to polls and services') },
      { label: b('交换方式', 'Exchange'), value: b('五铢减重，区域市场与地方交换', 'Lighter wuzhu coins and regional markets') },
    ],
    drivers: [
      b('光武度田失败，豪强藏匿人口与土地，国家财政收缩。', 'The failed land survey let powerful families conceal people and land, shrinking state finance.'),
      b('田庄内部自给，精耕与副业提高单产，却减少进入市场的剩余。', 'Self-sufficient estates raised yields through intensive farming but kept surplus out of markets.'),
    ],
    pros: [
      b('地方组织在中央失能时维持了生产与救济。', 'Local organisation sustained production and relief when the centre weakened.'),
      b('灌溉与复种技术推广，单位面积产出继续提高。', 'Irrigation and multiple cropping spread, raising output per area.'),
    ],
    cons: [
      b('税基流失使公共品供给不足，驿道与水利失修。', 'A shrinking tax base starved public goods; roads and waterworks fell into disrepair.'),
      b('土地固定而人口仍增，边际报酬递减开始显性化。', 'With land fixed and population rising, diminishing marginal returns became visible.'),
    ],
    principles: [
      { id: 'property', use: b('田庄产权稳定带来经营激励，但国家的征税权被架空。', 'Secure estate rights raised incentives while the state’s taxing power was hollowed out.'), evidence: b('豪强世袭田庄与荫户，使户籍数字长期低于实际人口。', 'Hereditary estates and concealed households kept registered populations below the real total.') },
      { id: 'diminishing', use: b('更多劳动投向既有耕地，人均产出开始下滑。', 'More labour went onto existing fields and output per head began to fall.'), evidence: b('东汉人口低于西汉峰值却出现流民，说明问题在分配而非总量。', 'Eastern Han had fewer people than the Western peak yet produced refugees — a distribution problem.') },
    ],
    shifts: [
      { id: 'paper-printing', effect: b('纸开始替代简牍，降低文书与契约复制成本。', 'Paper began replacing bamboo slips, lowering the cost of copying documents and contracts.'), },
      { id: 'hydraulics', effect: b('地方渠系维持了精耕，但缺乏统一维护导致效益递减。', 'Local canals sustained intensive farming, yet weak coordination caused declining returns.') },
    ],
    risk: b('产权清晰并不自动带来公共福利：当税基被私人吞掉，基础设施成为第一个牺牲品。', 'Clear rights do not automatically produce public welfare: once the tax base is privatised, infrastructure is the first casualty.'),
    metrics: [4, 3, 2, 2, 3, 3],
  },
  {
    id: 'sanguo', dynastyId: 'sanguo',
    name: b('三国 · 屯田与分裂市场', 'Three Kingdoms · colonies and divided markets'),
    years: b('220 — 280', 'AD 220 – 280'),
    phase: b('军事化供给 · 实物经济', 'Military supply · payment in kind'),
    tagline: b('屯田恢复了粮食，关卡却切断了市场', 'Colonies restored grain; checkpoints cut the market'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('战乱后大幅下降，学界估算差异极大', 'Sharp fall; estimates differ widely') },
      { label: b('土地制度', 'Land regime'), value: b('军屯、民屯与世兵制', 'Military and civilian colonies, hereditary soldiery') },
      { label: b('赋税形态', 'Fiscal form'), value: b('粮谷与绢帛为主', 'Grain and silk as principal dues') },
      { label: b('交换方式', 'Exchange'), value: b('货币萎缩，以物易物回升', 'Coin contraction and renewed barter') },
    ],
    drivers: [
      b('屯田制把流民与士兵绑定到土地，迅速恢复粮食供给。', 'Colonies tied refugees and soldiers to land, quickly restoring food supply.'),
      b('坞堡与荫户提供局部安全，却让人口脱离国家统计。', 'Fortified hamlets and clients offered local safety but removed people from state registers.'),
    ],
    pros: [
      b('军事化组织在短期内提高了资源动员效率。', 'Military organisation raised resource mobilisation efficiency in the short run.'),
      b('各政权被迫寻找本地禀赋优势，区域技术有所交流。', 'Each regime had to exploit local endowments, and techniques moved between regions.'),
    ],
    cons: [
      b('关卡与割据使交易成本高企，比较优势无法兑现。', 'Checkpoints and division kept transaction costs high; comparative advantage could not be realised.'),
      b('人口与资本无法跨区流动，长期投资期限被战争截断。', 'People and capital could not move across borders; war truncated investment horizons.'),
    ],
    principles: [
      { id: 'transaction', use: b('货币退化为实物，说明交换成本已高到信用工具失去价值。', 'Coin gave way to payment in kind as exchange costs rose beyond the value of credit instruments.'), evidence: b('谷帛在许多地区充当支付手段，交易需要同时匹配供需。', 'Grain and silk served as money in many areas, requiring a double coincidence of wants.') },
      { id: 'capital', use: b('屯田是把劳动力直接转成粮食资本，但缺少金融放大。', 'Colonies converted labour directly into grain capital without financial leverage.'), evidence: b('魏国屯田积累的粮储支撑长期战争，却未转成广泛的生产工具改良。', 'Wei’s colonies accumulated grain for war but did not finance broad tool improvement.') },
    ],
    shifts: [
      { id: 'survey-math', effect: b('屯田分配仍依赖田亩与产量的粗略核算。', 'Colony allocation still depended on rough accounting of acreage and yield.') },
      { id: 'hydraulics', effect: b('局部水利维持屯田产出，但跨政权水系无法统一调度。', 'Local waterworks sustained colonies, but river systems could not be managed across regimes.') },
    ],
    risk: b('安全供给能救急，却不能替代市场：当军事组织退场，缺乏交易网络的地区会再次空心化。', 'Security provision can meet emergencies but cannot replace markets: when military organisation leaves, regions without exchange networks hollow out again.'),
    metrics: [3, 2, 1, 3, 2, 2],
  },
  {
    id: 'sui-canal', dynastyId: 'sui',
    name: b('隋 · 运河与均田', 'Sui · canal and equal fields'),
    years: b('581 — 618', 'AD 581 – 618'),
    phase: b('网络投资 · 再分配国家', 'Network investment · redistributive state'),
    tagline: b('一条运河把南北粮价接进同一个方程', 'A canal brought north and south grain prices into one equation'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('约 4600 万（大业年间）', 'c. 46 million (Daye era)') },
      { label: b('土地制度', 'Land regime'), value: b('均田制与租调', 'Equal-field system and rent–tribute') },
      { label: b('赋税形态', 'Fiscal form'), value: b('租粟、调绢与徭役', 'Grain rent, silk tribute and corvée') },
      { label: b('交换方式', 'Exchange'), value: b('五铢钱、大运河与含嘉仓', 'Wuzhu coin, Grand Canal and Hanjia granary') },
    ],
    drivers: [
      b('大运河降低粮食与货物的长途运输成本，把南北市场接成网络。', 'The Grand Canal cut long-distance transport costs and joined northern and southern markets.'),
      b('均田与租调让自耕农承担稳定税负，国家获得可预测的收入流。', 'Equal fields and fixed dues made peasant households a predictable revenue stream.'),
    ],
    pros: [
      b('网络效应显著：沿线市镇兴起，区域价差缩小。', 'Strong network effects: towns grew along the canal and regional price gaps narrowed.'),
      b('大型仓储平滑歉收年份的价格波动。', 'Large granaries smoothed price swings in poor harvest years.'),
    ],
    cons: [
      b('运河与东都的工程抽走大量劳动，储蓄转化为非生产性资产。', 'Canal and capital construction absorbed labour and turned saving into non-productive assets.'),
      b('制度高度依赖强中央，一旦征役失控，网络反过来成为崩溃通道。', 'The system depended on a strong centre; once corvée ran out of control, the network became a channel of collapse.'),
    ],
    principles: [
      { id: 'network', use: b('交通节点越多，接入者的运输与信息成本越低，进一步吸引人口。', 'The more nodes, the lower each user’s transport and information costs, attracting more people.'), evidence: b('运河沿线的汴州、扬州成为新的商业中心。', 'Bianzhou and Yangzhou along the canal became new commercial centres.') },
      { id: 'fiscal', use: b('仓储与漕运把税收转成可跨期调配的公共品。', 'Storage and grain transport turned tax revenue into publicly adjustable intertemporal goods.'), evidence: b('含嘉仓的规模显示隋能以国家信用集中保管粮食。', 'The scale of Hanjia granary shows the state could pool grain on public credit.') },
    ],
    shifts: [
      { id: 'hydraulics', effect: b('水位控制与船闸经验让运河可持续通航。', 'Water-level control and sluice know-how kept the canal navigable.') },
      { id: 'bureaucratic-accounting', effect: b('户籍和租调账册支撑均田分配与漕运调度。', 'Household registers and account books supported land allocation and grain transport.') },
    ],
    risk: b('基础设施的收益是长期的，成本却是即期的；政治周期若短于回收期，网络投资就会透支政权。', 'Infrastructure pays off slowly but costs immediately; when the political cycle is shorter than the payback period, network investment bankrupts the regime.'),
    metrics: [4, 4, 3, 5, 4, 3],
  },
  {
    id: 'tang-early', dynastyId: 'tang',
    name: b('初盛唐 · 租庸调', 'Early Tang · rent–tribute–corvée'),
    years: b('618 — 755', 'AD 618 – 755'),
    phase: b('自耕农财政 · 开放贸易', 'Peasant fiscal base · open trade'),
    tagline: b('均田给农户产权感，丝路给商人世界市场', 'Equal fields gave farmers a stake; the Silk Road gave merchants a world'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('天宝年间约 5000 万以上', 'Over 50 million in the Tianbao era') },
      { label: b('土地制度', 'Land regime'), value: b('均田授田与永业田', 'Equal-field grants and hereditary holdings') },
      { label: b('赋税形态', 'Fiscal form'), value: b('租庸调：粮、绢、役', 'Grain, silk and labour service') },
      { label: b('交换方式', 'Exchange'), value: b('开元通宝、市坊与陆上丝路', 'Kaiyuan coin, ward markets and the Silk Road') },
    ],
    drivers: [
      b('均田与永业田自耕农相对稳定，耕作改良的收益可部分留存。', 'Equal-field peasants held relatively secure plots and could retain part of the return to improvement.'),
      b('开放的长安、洛阳与丝路城镇让手工业按外部需求专业化。', 'Open Chang’an, Luoyang and Silk Road towns let handicrafts specialise to outside demand.'),
    ],
    pros: [
      b('自耕农激励与低交易成本共同支撑了长期繁荣。', 'Peasant incentives and low transaction costs jointly sustained a long boom.'),
      b('比较优势明显：丝绸、瓷器与纸张换取马匹和奢侈品。', 'Clear comparative advantage: silk, porcelain and paper exchanged for horses and luxuries.'),
    ],
    cons: [
      b('实际授田不足，逃户与依附户增加，税基逐渐被侵蚀。', 'Actual land grants fell short; runaway households and clients eroded the tax base.'),
      b('坊市制度与宵禁抬高城市交易成本，商业被限制在时空格子内。', 'Ward markets and curfews raised urban exchange costs, confining commerce in time and space.'),
    ],
    principles: [
      { id: 'property', use: b('永业田可传子孙，使农户愿意做长期投入。', 'Hereditary plots gave peasants reason to make long-term investment.'), evidence: b('敦煌吐鲁番文书中的授田与户籍记录，显示产权安排的实际运作。', 'Dunhuang and Turpan documents record land grants and household registration in practice.') },
      { id: 'comparative', use: b('按自然禀赋出口丝瓷、进口马匹，比自给自足更省。', 'Exporting silk and porcelain and importing horses was cheaper than self-sufficiency.'), evidence: b('丝路贸易与朝贡互市并行，长安成为跨区域价格发现中心。', 'Silk Road trade and tribute markets ran in parallel; Chang’an became a price-discovery hub.') },
    ],
    shifts: [
      { id: 'paper-printing', effect: b('纸张与印刷降低契约、账簿和农书传播成本。', 'Paper and printing lowered the cost of contracts, ledgers and agricultural manuals.') },
      { id: 'calendar', effect: b('历法与节气指导复种和赋期安排。', 'Calendars and solar terms guided multiple cropping and tax timing.') },
    ],
    risk: b('产权安排若跟不上人口增长，授田不足会悄悄把激励优势吃光。', 'If land institutions fail to keep pace with population, shrinking grants quietly consume the incentive advantage.'),
    metrics: [4, 4, 4, 4, 5, 3],
  },
  {
    id: 'tang-late', dynastyId: 'tang',
    name: b('中晚唐 · 两税法', 'Mid–late Tang · the Two-Tax system'),
    years: b('755 — 907', 'AD 755 – 907'),
    phase: b('资产税 · 藩镇财政', 'Wealth tax · provincial finance'),
    tagline: b('税基从人丁改成资产，货币化救了财政却带来钱荒', 'Taxing wealth instead of heads saved finance but brought a coin shortage'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('在籍户口大幅下降，实际人口难以统计', 'Registered households fell sharply; real population is uncertain') },
      { label: b('土地制度', 'Land regime'), value: b('庄园与依附户口扩大', 'Growth of estates and dependent clients') },
      { label: b('赋税形态', 'Fiscal form'), value: b('两税法：按资产与夏秋征税', 'Two-tax system based on assets, paid in summer and autumn') },
      { label: b('交换方式', 'Exchange'), value: b('钱荒、绢帛并用，盐铁使理财', 'Coin shortage, silk as money, salt and iron commissions') },
    ],
    drivers: [
      b('两税法按资产而非人丁征税，缓解逃户问题并提高税基弹性。', 'Taxing assets rather than heads reduced the incentive to flee and made the base more elastic.'),
      b('盐专卖与藩镇自筹使财政去中心化，中央依赖转运使。', 'Salt monopoly and provincial self-finance decentralised finance; the centre relied on transport commissioners.'),
    ],
    pros: [
      b('税制转向资产，更接近现代直接税逻辑。', 'The shift to wealth taxation moved closer to modern direct taxation.'),
      b('夏秋两征提高可预期性，货币化提升了账目透明度。', 'Two annual collections improved predictability and monetisation made accounts more transparent.'),
    ],
    cons: [
      b('藩镇截留税源，中央财政能力下降。', 'Provincial governors retained tax revenue, weakening central fiscal capacity.'),
      b('钱荒造成通缩压力，纳税者被迫贱卖产品换钱。', 'A coin shortage created deflationary pressure; taxpayers had to sell produce cheaply for cash.'),
    ],
    principles: [
      { id: 'money', use: b('货币供给赶不上货币化税收需求，价格水平承压。', 'Money supply lagged monetised tax demand, putting downward pressure on prices.'), evidence: b('两税法实施后「钱重物轻」成为突出问题。', 'After the reform, "money dear, goods cheap" became a persistent complaint.') },
      { id: 'expectations', use: b('藩镇截留与战乱使商人缩短契约期限，长期投资收缩。', 'Provincial retention and warfare shortened commercial contracts and investment horizons.'), evidence: b('晚唐商旅多依附藩镇与牙人，信用网络地方化。', 'Late Tang traders relied on provincial patrons and brokers; credit networks became local.') },
    ],
    shifts: [
      { id: 'decimal-abacus', effect: b('资产核算与两税计算推动算学在财税体系中普及。', 'Asset assessment and tax calculation spread practical arithmetic in fiscal administration.') },
      { id: 'paper-printing', effect: b('文书大量复制，使两税账册可下发到州县。', 'Cheap documents let two-tax registers reach prefectures and counties.') },
    ],
    risk: b('税制现代化不等于财政现代化：若征收权被地方截留，好税基也会产出坏结果。', 'A modern tax base is not modern finance: if collection is captured locally, even a good tax produces bad outcomes.'),
    metrics: [3, 3, 3, 2, 3, 3],
  },
  {
    id: 'song-north', dynastyId: 'song',
    name: b('北宋 · 纸币与城市商业', 'Northern Song · paper money and cities'),
    years: b('960 — 1127', 'AD 960 – 1127'),
    phase: b('信用货币 · 城市市场', 'Credit money · urban markets'),
    tagline: b('交子把金属约束松开，坊墙倒下把商业时间放开', 'Jiaozi loosened the metal constraint; falling ward walls freed commercial time'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('约 1 亿（学界估算）', 'Around 100 million (scholarly estimate)') },
      { label: b('土地制度', 'Land regime'), value: b('不抑兼并，佃农比例上升', 'No checks on concentration; more tenant farmers') },
      { label: b('赋税形态', 'Fiscal form'), value: b('两税、专卖与商税并重', 'Land tax, monopolies and commercial taxes') },
      { label: b('交换方式', 'Exchange'), value: b('交子、会子与汴梁草市网络', 'Jiaozi and huizi notes; Bianliang and market towns') },
    ],
    drivers: [
      b('铁钱沉重催生四川交子，信用票据降低大额交易成本。', 'Heavy iron coinage prompted Sichuan’s jiaozi; credit notes cut the cost of large exchange.'),
      b('坊市制瓦解与夜市出现，城市商业时间与空间同时扩张。', 'Ward markets gave way to night markets; urban commerce expanded in both time and space.'),
    ],
    pros: [
      b('货币供给弹性上升，市场规模与分工同步加深。', 'More elastic money supply deepened market scale and division of labour.'),
      b('城市服务业与手工业繁荣，税收结构从田赋向商税倾斜。', 'Urban services and handicrafts flourished; tax structure tilted from land to commerce.'),
    ],
    cons: [
      b('纸币缺乏准备金约束，后期通胀侵蚀固定收入者。', 'Notes lacked reserve discipline; later inflation eroded fixed incomes.'),
      b('专卖与冗官冗兵使财政乘数大量漏出。', 'Monopolies and an oversized bureaucracy and army leaked much of the fiscal multiplier.'),
    ],
    principles: [
      { id: 'money', use: b('M 增加快于 Y，P 随之上行；交子的贬值是最早的纸币通胀案例。', 'When M grows faster than Y, P rises; jiaozi depreciation is an early paper-money inflation case.'), evidence: b('官方会子发行额在南宋持续膨胀，物价随之波动。', 'Official huizi issuance kept expanding in the Southern Song, with prices moving accordingly.') },
      { id: 'transaction', use: b('纸币、赊卖与牙人制度共同压低搜寻、议价和结算成本。', 'Notes, credit sales and brokers lowered search, bargaining and settlement costs.'), evidence: b('汴梁夜市与草市数量激增，交易突破坊墙与日间限制。', 'Night markets and market towns multiplied as exchange broke through wards and daylight limits.') },
    ],
    shifts: [
      { id: 'paper-printing', effect: b('纸张与印刷使信用凭证、账簿和契约可大规模复制。', 'Paper and printing let credit notes, ledgers and contracts be reproduced at scale.') },
      { id: 'decimal-abacus', effect: b('商业算术与珠算支撑多币种、多税率的日常结算。', 'Commercial arithmetic and the abacus supported daily settlement across coins and tax rates.') },
    ],
    risk: b('信用货币把增长从金属约束中解放，也把约束转移到发行纪律上；纪律一旦失守，繁荣会反向吞噬积蓄。', 'Credit money freed growth from metal but moved the constraint to issuance discipline; once broken, prosperity consumes savings in reverse.'),
    metrics: [4, 5, 5, 4, 4, 4],
  },
  {
    id: 'song-south', dynastyId: 'song',
    name: b('南宋 · 海贸与江南', 'Southern Song · maritime trade and Jiangnan'),
    years: b('1127 — 1279', 'AD 1127 – 1279'),
    phase: b('海洋比较优势 · 高密度稻作', 'Maritime advantage · dense rice cultivation'),
    tagline: b('失去北方市场后，指南针把比较优势推向海上', 'With northern markets lost, the compass pushed advantage out to sea'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('约 6000 万级（估算）', 'Tens of millions (estimate)') },
      { label: b('土地制度', 'Land regime'), value: b('圩田、梯田与高租金佃制', 'Polder fields, terraces and high tenancy rents') },
      { label: b('赋税形态', 'Fiscal form'), value: b('田赋、市舶与经总制钱', 'Land tax, maritime customs and surcharges') },
      { label: b('交换方式', 'Exchange'), value: b('会子、白银与海上丝路', 'Huizi notes, silver and the maritime Silk Road') },
    ],
    drivers: [
      b('占城稻与圩田提高复种指数，江南可承载高密度人口。', 'Champa rice and polder fields raised multiple cropping and supported dense populations.'),
      b('指南针、造船与水密隔舱降低远洋风险，市舶收入成为财政支柱。', 'The compass, shipbuilding and watertight compartments reduced voyage risk; maritime customs became a fiscal pillar.'),
    ],
    pros: [
      b('按禀赋转向海洋贸易，比较优势从丝路陆路切换到海路。', 'Comparative advantage shifted from overland to maritime routes.'),
      b('高单产与手工业专业化互相强化，市镇网络密集。', 'High yields and handicraft specialisation reinforced each other in a dense town network.'),
    ],
    cons: [
      b('北方市场丢失，区域分工被国界截断。', 'Northern markets were lost and regional division cut by a border.'),
      b('市舶依赖官营与政策，贸易收益未必沉淀为民间资本。', 'Maritime trade depended on state policy; gains did not always become private capital.'),
    ],
    principles: [
      { id: 'comparative', use: b('粮食、瓷器与纺织品出口，换取香料、象牙与马匹。', 'Grain, porcelain and textiles were exchanged for spices, ivory and horses.'), evidence: b('泉州、明州成为国际港口，市舶司税收占财政显著比重。', 'Quanzhou and Mingzhou became international ports; maritime customs formed a significant fiscal share.') },
      { id: 'network', use: b('港口—内河—市镇组成网络，越接入越降低单位物流成本。', 'Ports, rivers and towns formed a network in which more connections lowered unit logistics cost.'), evidence: b('江南市镇密度与货物周转速度同步上升。', 'The density of Jiangnan market towns rose with the speed of cargo circulation.') },
    ],
    shifts: [
      { id: 'compass', effect: b('磁针定向使航线可重复，海损率下降，远洋贸易可定价。', 'Magnetic navigation made routes repeatable, reduced losses and made ocean trade priceable.') },
      { id: 'hydraulics', effect: b('圩田与闸坝把水网变成可控制的产量来源。', 'Polders and sluices turned the water network into controllable productive capacity.') },
    ],
    risk: b('海洋优势依赖开放政策与航海技术双重条件；任一收紧，网络收益迅速衰减。', 'Maritime advantage needs both open policy and navigation skill; tighten either and network gains fade quickly.'),
    metrics: [5, 5, 4, 3, 5, 4],
  },
  {
    id: 'yuan-horse-posts', dynastyId: 'yuan',
    name: b('元 · 驿道与纸币', 'Yuan · post roads and paper currency'),
    years: b('1271 — 1368', 'AD 1271 – 1368'),
    phase: b('帝国网络 · 信用货币实验', 'Imperial network · monetary experiment'),
    tagline: b('站赤把欧亚接成一张网，中统钞把金属从交易里拿掉', 'The yam network joined Eurasia; the Zhongtong note removed metal from exchange'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('约 8000 万级（估算差异大）', 'Tens of millions (estimates vary)') },
      { label: b('土地制度', 'Land regime'), value: b('屯田、投下与寺观田', 'Colonies, appanages and monastery lands') },
      { label: b('赋税形态', 'Fiscal form'), value: b('科差、税粮与专卖', 'Levies, grain tax and monopolies') },
      { label: b('交换方式', 'Exchange'), value: b('中统元宝交钞与站赤驿道', 'Zhongtong notes and the imperial post network') },
    ],
    drivers: [
      b('站赤驿道连接欧亚，军政信息与商人往来速度提高。', 'The yam post network linked Eurasia, speeding official information and merchant travel.'),
      b('色目商人网络与钞法结合，形成跨区域的信用结算。', 'Central Asian merchant networks combined with note currency to create cross-regional credit settlement.'),
    ],
    pros: [
      b('网络把远方市场的价格与信息连接起来。', 'The network connected prices and information across distant markets.'),
      b('信用货币降低铜铁供给对交易规模的硬约束。', 'Credit money relaxed the hard constraint of metal supply on exchange volume.'),
    ],
    cons: [
      b('钞法后期缺乏准备与回收机制，通胀与拒用并存。', 'Later note issuance lacked reserves and redemption; inflation and refusal coexisted.'),
      b('征服与投下制度破坏农业资本，恢复成本高。', 'Conquest and appanage institutions damaged farm capital; recovery was costly.'),
    ],
    principles: [
      { id: 'network', use: b('驿站节点越多，单点信息与货物成本越低，网络自我强化。', 'More post stations lowered information and freight cost per node; the network self-reinforced.'), evidence: b('元代驿道把大都、上都与西域、中亚连成连续通道。', 'Yuan post roads connected Dadu, Shangdu, the Western Regions and Central Asia into a continuous corridor.') },
      { id: 'money', use: b('纸币发行若快于产出，价格水平必然上行；钞法崩溃即极端案例。', 'If note issuance outruns output, prices rise; the collapse of the Zhongtong note is an extreme case.'), evidence: b('元末交钞贬值，民间重回实物交易。', 'By the end of the Yuan, notes depreciated and barter returned.') },
    ],
    shifts: [
      { id: 'compass', effect: b('航海与驿道并用，陆海两套网络共同降低跨洲交易成本。', 'Navigation and post roads together lowered intercontinental exchange costs.') },
      { id: 'bureaucratic-accounting', effect: b('文书驿传让庞大的帝国账册可以定期汇总。', 'Documentary posting allowed vast imperial accounts to be aggregated regularly.') },
    ],
    risk: b('信用货币与超大规模网络叠加，收益与风险同时被放大；没有回收机制，网络越广崩溃越快。', 'Credit money plus a vast network amplifies gains and risks alike; without redemption, the wider the network the faster the collapse.'),
    metrics: [3, 4, 5, 4, 5, 3],
  },
  {
    id: 'ming-silver', dynastyId: 'ming',
    name: b('明 · 白银与海禁', 'Ming · silver and the sea ban'),
    years: b('1368 — 1644', 'AD 1368 – 1644'),
    phase: b('白银货币化 · 朝贡管制', 'Silver monetisation · tribute control'),
    tagline: b('一条鞭法把税变成银，美洲白银又决定银价', 'The Single Whip turned tax into silver; American mines set its price'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('晚明约 1.5 亿（估算）', 'c. 150 million late Ming (estimate)') },
      { label: b('土地制度', 'Land regime'), value: b('鱼鳞图册与一条鞭法', 'Fish-scale land registers and the Single Whip reform') },
      { label: b('赋税形态', 'Fiscal form'), value: b('田赋折银、徭役折银', 'Land tax and labour commuted into silver') },
      { label: b('交换方式', 'Exchange'), value: b('白银、铜钱与朝贡贸易', 'Silver, copper coin and tribute trade') },
    ],
    drivers: [
      b('美洲与日本白银大量流入，为一条鞭法提供货币基础。', 'Silver from the Americas and Japan supplied the monetary base for the Single Whip reform.'),
      b('江南手工业与市镇专业化，民营海商在禁令缝隙中扩张。', 'Jiangnan handicrafts and market towns specialised; private merchants expanded in gaps of the ban.'),
    ],
    pros: [
      b('税负货币化提高激励透明度，减少实物运输损耗。', 'Monetised taxes improved incentive transparency and reduced transport loss in kind.'),
      b('长途贸易与市镇繁荣，区域分工深化。', 'Long-distance trade and town prosperity deepened regional specialisation.'),
    ],
    cons: [
      b('海禁切断比较优势，合法贸易被压缩到朝贡框架。', 'The sea ban cut comparative advantage; legal trade was squeezed into tribute channels.'),
      b('银价由外部供给决定，流入反转即触发通缩与加派。', 'Silver’s price depended on external supply; a reversal triggered deflation and surcharges.'),
    ],
    principles: [
      { id: 'money', use: b('白银供给冲击直接改变国内价格水平与税负实际值。', 'Silver supply shocks changed domestic prices and the real burden of tax.'), evidence: b('17 世纪白银流入放缓，赋税折银使农民负担骤增。', 'When silver inflows slowed in the seventeenth century, silver-denominated taxes sharply raised burdens.') },
      { id: 'comparative', use: b('沿海本可出口手工业品，海禁却按政治目标替代了市场选择。', 'Coastal regions could have exported handicrafts, but the ban replaced market choice with political goals.'), evidence: b('倭寇与走私贸易说明非官方网络的交易成本仍被政策抬高。', 'Wokou and smuggling show that informal networks still faced policy-raised exchange costs.') },
    ],
    shifts: [
      { id: 'decimal-abacus', effect: b('折银与多税目核算推动珠算和商业算术普及。', 'Silver commutation and multiple tax items spread abacus arithmetic.') },
      { id: 'double-entry', effect: b('明末西学传入与商业合伙，让资本核算开始出现复式方法。', 'Late Ming Western learning and partnerships introduced double-entry methods to capital accounting.') },
    ],
    risk: b('把税制钉在一种外部供给的货币上，等于把宏观稳定交给海外矿脉。', 'Pegging taxation to a currency supplied from abroad hands macroeconomic stability to foreign mines.'),
    metrics: [4, 4, 5, 3, 3, 4],
  },
  {
    id: 'qing-high', dynastyId: 'qing',
    name: b('康乾 · 摊丁入亩', 'High Qing · taxing land, not heads'),
    years: b('1644 — 1840', 'AD 1644 – 1840'),
    phase: b('人口扩张 · 市场网络成熟', 'Population expansion · mature markets'),
    tagline: b('人头税并入田亩后，人口暴涨而人均增长放缓', 'With poll tax folded into land, population soared and per-capita growth slowed'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('乾隆年间约 3 亿（估算）', 'c. 300 million in the Qianlong era (estimate)') },
      { label: b('土地制度', 'Land regime'), value: b('垦荒、永佃与摊丁入亩', 'Reclamation, perpetual tenancy and the land-tax reform') },
      { label: b('赋税形态', 'Fiscal form'), value: b('地丁银与耗羡归公', 'Land–poll silver tax and regularised surcharges') },
      { label: b('交换方式', 'Exchange'), value: b('白银铜钱并行、票号与区域市场', 'Silver and copper, remittance houses and regional markets') },
    ],
    drivers: [
      b('摊丁入亩取消人丁税，降低隐匿人口的激励，也改善劳动者流动。', 'Folding the poll tax into land removed the incentive to hide people and improved labour mobility.'),
      b('玉米、甘薯与马铃薯推广，使边际土地可耕作，人口承载力上升。', 'Maize, sweet potato and potato opened marginal land and raised carrying capacity.'),
    ],
    pros: [
      b('税制与产权激励更一致，市场网络与金融中介成熟。', 'Tax and property incentives aligned; market networks and financial intermediaries matured.'),
      b('票号与长途贸易把区域价格进一步拉近。', 'Remittance houses and long-distance trade pulled regional prices closer.'),
    ],
    cons: [
      b('土地扩张慢于人口，边际报酬递减重新成为约束。', 'Land expanded slower than population; diminishing returns returned as a binding constraint.'),
      b('人均消费被挤压，储蓄更多流向土地与捐纳而非技术。', 'Per-capita consumption was squeezed; saving flowed to land and office purchase rather than technology.'),
    ],
    principles: [
      { id: 'property', use: b('永佃权与摊丁入亩降低税负不确定，提升长期投入意愿。', 'Perpetual tenancy and tax reform reduced uncertainty and raised long-term investment incentives.'), evidence: b('江南永佃制下，佃农愿意投资水利与土壤改良。', 'Under Jiangnan perpetual tenancy, tenants invested in waterworks and soil improvement.') },
      { id: 'diminishing', use: b('技术未突破前，新增劳动落在既定土地上，边际产出下降。', 'Without a breakthrough, extra labour on fixed land lowered marginal product.'), evidence: b('人口三亿而人均粮食增长停滞，是典型的递减信号。', 'Three hundred million people with stagnant grain per head is a classic diminishing-return signal.') },
    ],
    shifts: [
      { id: 'decimal-abacus', effect: b('票号与账局的手算能力支撑跨省汇兑。', 'Abacus-based calculation supported interprovincial remittance.') },
      { id: 'double-entry', effect: b('传统账房与西式会计并行，资本回报开始可被比较。', 'Traditional ledgers and Western accounting coexisted; capital returns became comparable.') },
    ],
    risk: b('制度改良带来的增长有上限；若没有科学跃迁，人口红利会转为人均压力。', 'Institutional reform has a growth ceiling; without a scientific leap, a demographic dividend turns into per-capita pressure.'),
    metrics: [4, 5, 4, 4, 4, 3],
  },
  {
    id: 'qing-late', dynastyId: 'qing',
    name: b('晚清 · 口岸与工业化', 'Late Qing · treaty ports and industry'),
    years: b('1840 — 1912', 'AD 1840 – 1912'),
    phase: b('外力冲击 · 生产函数上移', 'External shock · production function shifts up'),
    tagline: b('蒸汽机、铁路和电报把市场半径重写，也把主权写成约束', 'Steam, rail and telegraph rewrote the market radius — and sovereignty became a constraint'),
    facts: [
      { label: b('人口量级', 'Population'), value: b('约 4 亿（估算）', 'Around 400 million (estimate)') },
      { label: b('土地制度', 'Land regime'), value: b('田赋、厘金与租佃并存', 'Land tax, likin and tenancy') },
      { label: b('赋税形态', 'Fiscal form'), value: b('田赋、厘金与海关税', 'Land tax, transit tax and customs') },
      { label: b('交换方式', 'Exchange'), value: b('通商口岸、银钱与铜元', 'Treaty ports, silver–copper and copper cents') },
    ],
    drivers: [
      b('蒸汽机与机器生产把能源从肌肉和水力中解放出来。', 'Steam engines freed energy from muscle and water power.'),
      b('铁路、电报与通商口岸接入世界市场，资本与技术流入。', 'Railways, telegraph and treaty ports connected China to world markets, bringing capital and technique.'),
    ],
    pros: [
      b('现代能源与交通整体上移生产函数，工业资本回报上升。', 'Modern energy and transport shifted the production function up; industrial returns rose.'),
      b('接入世界市场带来新技术与套利机会。', 'Access to world markets brought new techniques and arbitrage opportunities.'),
    ],
    cons: [
      b('关税自主与治外法权受限，比较优势被外力扭曲。', 'Tariff autonomy and extraterritoriality were constrained; comparative advantage was distorted.'),
      b('传统手工业受冲击，风险溢价上升，社会分配恶化。', 'Traditional handicrafts were displaced, risk premia rose and distribution worsened.'),
    ],
    principles: [
      { id: 'network', use: b('铁路与电报缩短套利距离，口岸与内陆价差快速收敛。', 'Rail and telegraph shortened arbitrage distance; port–interior price gaps converged.'), evidence: b('通商口岸与铁路沿线城市增长显著快于内陆。', 'Treaty ports and rail cities grew markedly faster than the interior.') },
      { id: 'expectations', use: b('主权受损与币制混乱抬高不确定性，投资期限缩短。', 'Sovereign constraints and monetary chaos raised uncertainty and shortened investment horizons.'), evidence: b('铜元滥发与银价波动使商贾更倾向于短期套利。', 'Copper-coin overissue and silver swings pushed merchants towards short-term arbitrage.') },
    ],
    shifts: [
      { id: 'steam-thermo', effect: b('热力学把热与功变成可测量的效率变量，工厂制得以复制。', 'Thermodynamics made heat and work measurable efficiencies; the factory system became replicable.') },
      { id: 'electro-rail', effect: b('电报与铁路把信息和货物从自然速度中解放，市场真正全国化。', 'Telegraph and rail freed information and goods from natural speeds, nationalising the market.') },
      { id: 'statistics', effect: b('概率统计与精算为保险、财政和货币提供数据基础。', 'Probability and actuarial science supplied the data base for insurance, finance and monetary policy.') },
    ],
    risk: b('技术跃迁若发生在主权受限的条件下，增长收益会被外部制度抽走，形成「有增长无发展」。', 'When a technological leap occurs under constrained sovereignty, growth gains can be extracted externally — growth without development.'),
    metrics: [3, 4, 3, 2, 4, 5],
  },
];

export const ECON_ERA_BY_ID = Object.fromEntries(ECON_ERAS.map((e) => [e.id, e]));
export const eraById = (id) => ECON_ERA_BY_ID[id] || ECON_ERAS[0];
export const erasOfDynasty = (dynastyId) => ECON_ERAS.filter((e) => e.dynastyId === dynastyId);
