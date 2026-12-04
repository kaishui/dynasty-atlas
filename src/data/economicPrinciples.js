// 现代经济学原理库：用于给前现代经济史做教学性类比，不主张古人已有这些理论。
// b(zh, en) 成对字段，保证中英逐字段对应。

const b = (zh, en) => ({ zh, en });

export const ECON_PRINCIPLES = [
  {
    id: 'division',
    name: b('分工与专业化', 'Division of labour'),
    school: b('古典经济学 · 亚当·斯密', 'Classical · Adam Smith'),
    formula: b('产出 ↑ ← 分工细化 × 市场规模', 'Output ↑ ← finer division × market size'),
    core: b(
      '分工提高熟练度、省去工序切换；但分工的深度受市场规模限制。市场太小，专业化就养不活自己。',
      'Specialisation raises skill and saves changeover time, but its depth is limited by the size of the market: a small market cannot sustain full-time specialists.'
    ),
    reading: b(
      '看一个时代是否出现「专业农户、匠户、商人、账房」的分离，以及是否有足够大的城市与长途贸易支撑他们。',
      'Look for the separation of farmers, artisans, merchants and accountants — and whether cities and long-distance trade are large enough to support them.'
    ),
    caution: b(
      '分工也会带来依赖：一处断供，整条链条停摆。',
      'Specialisation also creates dependence: one broken link can stop the whole chain.'
    ),
  },
  {
    id: 'transaction',
    name: b('交易成本', 'Transaction costs'),
    school: b('制度经济学 · 科斯', 'Institutional · Ronald Coase'),
    formula: b('交易成本 = 搜寻 + 议价 + 契约 + 监督', 'Cost of exchange = search + bargaining + contract + enforcement'),
    core: b(
      '市场不会自动免费运行。度量衡、货币、契约、驿站、商路与官府仲裁，本质都是降低搜寻、议价与履约成本的设备。',
      'Markets do not run for free. Standards, money, contracts, post roads and adjudication are devices that reduce search, bargaining and enforcement costs.'
    ),
    reading: b(
      '统一度量衡、修驿道、发行纸币、建立会馆，都是把交易成本往下压的制度投资。',
      'Unifying measures, building post roads, issuing paper money and founding guild halls are all investments that push exchange costs down.'
    ),
    caution: b(
      '过高的官营垄断会压低一部分交易成本，却抬高了准入成本与寻租成本。',
      'State monopoly may lower one kind of transaction cost while raising entry costs and rent-seeking.'
    ),
  },
  {
    id: 'property',
    name: b('产权与激励', 'Property rights & incentives'),
    school: b('制度经济学 · 诺斯', 'Institutional · Douglass North'),
    formula: b('收益可占有 ↑ → 投资与改良 ↑', 'Appropriable returns ↑ → investment and improvement ↑'),
    core: b(
      '谁有权获得改良后的收益，谁才有动力投入劳动与资本。产权不清时，努力会被他人或赋税拿走，长期投资就会萎缩。',
      'Those who can capture the returns of improvement are the ones willing to invest labour and capital. When rights are unclear, effort is appropriated by others or by taxes, and long-term investment shrinks.'
    ),
    reading: b(
      '看土地能否买卖、佃权是否稳定、工商业者的资产是否被随意征夺。',
      'Ask whether land can be transferred, tenancy is secure, and merchants’ assets are safe from arbitrary seizure.'
    ),
    caution: b(
      '产权越清晰不一定越公平：它也可能把公共资源变成少数人的排他资产。',
      'Clearer rights are not automatically fairer: they can also turn common resources into exclusive assets.'
    ),
  },
  {
    id: 'money',
    name: b('货币数量论', 'Quantity theory of money'),
    school: b('货币经济学 · 费雪', 'Monetary · Irving Fisher'),
    formula: b('M × V = P × Y', 'M × V = P × Y'),
    core: b(
      '在流通速度与产出短期给定时，货币量增加会推高价格水平。纸币、白银流入与铜钱减重，都会通过这个渠道影响物价。',
      'With velocity and output roughly fixed in the short run, more money raises the price level. Paper notes, silver inflows and lighter coinage all work through this channel.'
    ),
    reading: b(
      '把「钱多」与「物贵」放在一起看：宋代交子、明代白银、晚清铜元泛滥，都是可检验的案例。',
      'Read "more money" together with "higher prices": Songjiaozi notes, Ming silver and late-Qing copper coins are testable cases.'
    ),
    caution: b(
      '流通速度并非常数；信心崩塌时，货币再多也可能被囤积，流通速度骤降。',
      'Velocity is not constant: when confidence collapses, even abundant money can be hoarded and velocity falls sharply.'
    ),
  },
  {
    id: 'fiscal',
    name: b('财政乘数', 'Fiscal multiplier'),
    school: b('凯恩斯经济学', 'Keynesian economics'),
    formula: b('ΔY = k × ΔG，k = 1 /(1 − MPC)', 'ΔY = k × ΔG, k = 1 /(1 − MPC)'),
    core: b(
      '政府支出通过居民消费与再支出放大产出；但征税或摊派会反向收缩私人部门。乘数大小取决于漏出：储蓄、进口与囤积。',
      'Government spending is amplified through consumption and respending, while taxation and levies contract the private sector. The multiplier depends on leakages: saving, imports and hoarding.'
    ),
    reading: b(
      '大型工程（运河、长城、驿道）既是需求冲击，也是供给能力的长期投资；赋税结构决定谁是净支付者。',
      'Great works — canals, walls, post roads — are both demand shocks and long-run supply investments; the tax structure decides who pays.'
    ),
    caution: b(
      '若资源已接近充分就业，扩张性财政更容易推高价格而非产出；古代常表现为徭役过重的流民。',
      'Near full employment, expansionary fiscal policy raises prices rather than output; in premodern terms it showed up as displaced peasants and heavier corvée.'
    ),
  },
  {
    id: 'comparative',
    name: b('比较优势', 'Comparative advantage'),
    school: b('古典贸易理论 · 李嘉图', 'Classical trade · David Ricardo'),
    formula: b('按机会成本较低者专业化，再交换', 'Specialise by lower opportunity cost, then exchange'),
    core: b(
      '贸易的好处不来自「我绝对更强」，而来自「我放弃得更少」。即使一方在所有产品上都更弱，双方仍可从分工中获利。',
      'Trade gains do not require absolute superiority; they come from lower opportunity cost. Even a weaker party in every good can gain from specialisation.'
    ),
    reading: b(
      '看区域间是否按自然禀赋分工：江南粮帛、西北马匹、沿海海产、边疆皮货，通过互市降低双方成本。',
      'Look for regional specialisation by endowment — grain and silk in the south, horses in the north-west, coastal goods and frontier furs — and for markets that lower both sides’ costs.'
    ),
    caution: b(
      '优势可以被政策扭曲：海禁、朝贡垄断与关税会把比较优势压成政治安排。',
      'Policy can distort advantage: maritime bans, tribute monopolies and tariffs can replace comparative advantage with political allocation.'
    ),
  },
  {
    id: 'diminishing',
    name: b('边际报酬递减', 'Diminishing marginal returns'),
    school: b('古典增长理论', 'Classical growth theory'),
    formula: b('土地固定 + 劳动 ↑ → 边际产出 ↓', 'Fixed land + more labour ↓ marginal product'),
    core: b(
      '在技术和土地不变时，继续往同一块地投入劳动，新增产出会越来越少。这是「内卷」的经济学表达。',
      'With land and technique fixed, additional labour on the same plot yields less and less output — the economic form of "involution".'
    ),
    reading: b(
      '人口增长而耕地扩张跟不上时，人均产出下滑；此时要么技术突破，要么向外移民或扩张。',
      'When population outruns cultivated land, output per head falls; the escape is a technological breakthrough, migration or expansion.'
    ),
    caution: b(
      '技术跃迁会推高整个生产函数，使递减暂时失效——这正是科学改变经济的关键。',
      'A technological leap shifts the whole production function up and temporarily suspends diminishing returns — precisely how science changes an economy.'
    ),
  },
  {
    id: 'capital',
    name: b('储蓄—投资转化', 'Savings into investment'),
    school: b('增长理论 · 哈罗德—多马', 'Growth · Harrod–Domar'),
    formula: b('g = s / v（储蓄率 / 资本产出比）', 'g = s / v (saving rate / capital–output ratio)'),
    core: b(
      '增长需要把剩余粮、白银或税收转成形制工具、牲畜、船只与仓储，而不是全部消费掉。金融制度决定转化效率。',
      'Growth requires turning surplus grain, silver or tax revenue into tools, livestock, ships and stores rather than consuming it all. Financial institutions decide how efficient that conversion is.'
    ),
    reading: b(
      '看是否有稳定的仓储、借贷、汇兑与合伙组织；没有这些，剩余容易被战争或奢侈消费吞掉。',
      'Look for storage, lending, remittance and partnership institutions; without them surplus is easily absorbed by war or luxury consumption.'
    ),
    caution: b(
      '高储蓄不等于高增长：若资本投向城墙、陵墓等非生产性资产，资本产出比会恶化。',
      'High saving is not high growth: if capital flows into walls and tombs, the capital–output ratio worsens.'
    ),
  },
  {
    id: 'network',
    name: b('网络效应与规模经济', 'Network effects & scale'),
    school: b('新经济地理 · 克鲁格曼', 'New economic geography · Krugman'),
    formula: b('接入节点 ↑ → 每个节点的价值 ↑', 'More nodes ↑ → value per node ↑'),
    core: b(
      '道路、运河、驿站、市镇与市场网络具有正反馈：接入的人越多，单位运输与信息成本越低，进一步吸引更多人接入。',
      'Roads, canals, post stations and market towns exhibit positive feedback: more users lower unit transport and information costs, which attracts yet more users.'
    ),
    reading: b(
      '大运河、驿道、海上航线和近代铁路都能把分散市场「接成一个市场」，产生价格趋同与专业化加深。',
      'The Grand Canal, post roads, sea routes and modern railways stitch scattered markets into one market, converging prices and deepening specialisation.'
    ),
    caution: b(
      '网络也会放大冲击：一处关卡或战乱会让整条链路的价格同时跳升。',
      'Networks amplify shocks too: one blockade or rebellion can raise prices along the entire chain at once.'
    ),
  },
  {
    id: 'expectations',
    name: b('预期与不确定性', 'Expectations & uncertainty'),
    school: b('信息与行为经济学', 'Information & behavioural economics'),
    formula: b('风险溢价 ↑ → 投资与持有意愿 ↓', 'Risk premium ↑ → willingness to invest or hold ↓'),
    core: b(
      '经济行为取决于人们对未来的判断。产权不稳、战乱频繁或币值多变时，人们会囤粮、窖藏、缩短契约，交易量随之收缩。',
      'Economic behaviour depends on expectations of the future. When rights are insecure, wars frequent or money unstable, people hoard grain, bury coin and shorten contracts; exchange contracts.'
    ),
    reading: b(
      '看契约期限、赊账习惯、仓储周期与货币信心，它们比单纯的产量更能反映一个时代的「经济体温」。',
      'Contract length, credit practices, storage cycles and confidence in money reveal an era’s economic temperature better than output alone.'
    ),
    caution: b(
      '预期可以突然反转：信心一旦恢复，同一套制度下也可能迅速出现繁荣。',
      'Expectations can reverse abruptly: restored confidence can produce a boom under the same institutions.'
    ),
  },
];

export const ECON_PRINCIPLE_BY_ID = Object.fromEntries(ECON_PRINCIPLES.map((p) => [p.id, p]));
export const econPrinciple = (id) => ECON_PRINCIPLE_BY_ID[id] || ECON_PRINCIPLES[0];
