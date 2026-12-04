// 界面文案（中 / 英）。内容数据见 src/i18n/en/*.js
// 内部面积单位是「万 km²」；英文按百万/千平方公里换算展示
const areaEn = (n, long) => {
  const m = n / 100;
  return m >= 1
    ? `${Number(m.toFixed(2))}${long ? ' million' : 'M'} km²`
    : `${n * 10}${long ? ' thousand' : 'k'} km²`;
};

export const UI = {
  zh: {
    langButton: 'EN',
    langTitle: 'Switch to English',
    title: '中华朝代疆域图志',
    sub: '以地图为经，以诗、商、战为纬 · 中国疆域 · 同期世界 · 列国别史',

    viewMode: '视图模式',
    tabs: {
      cn: { glyph: '舆', label: '中国疆域' },
      world: { glyph: '寰', label: '同期世界' },
      realm: { glyph: '邦', label: '列国志' },
    },
    hints: {
      cn: '疆域范围 · 今日省区 · 古区划 · 诗人 · 商业 · 战事',
      world: '同一时期，其他文明在做什么 —— 世界地图 · 区域大事 · 中西对照年表',
      realm: '分卷细读他国：疆域 · 制度 · 文人与思想 · 商业 · 战事',
    },
    stats: {
      periods: '历史时期',
      from: '起于西周',
      to: '止于清帝退位',
      volumes: '列国分卷',
      realmPeriods: '历史时期',
      thisVolume: '本卷时期',
    },

    timeline: '朝代时间轴',
    realmPicker: '地区选择',

    // 图注 / 图例
    capital: '都城',
    city: '城市',
    battle: '战场',
    baseNote: '示意底图 · 仅绘陆块 · 不含国界',
    baseNoteAdmin: '示意底图 · 陆块与现代州省界 · 不含国界',
    swipe: '← 左右滑动查看全图 →',
    adminSwitch: '现代界',
    provSwitch: '今日省界',
    regionSwitch: '古区划',
    mapWatermark: '历史示意图 · 非精确边界 · 仅供文化教育参考',
    legendTerritory: '疆域范围（示意）',
    legendCapital: '都城',
    legendBattle: '重要战场',
    mapLabelsNote: '地名沿用史书中的汉译（如「伦蒂尼恩」即 Londinium）',

    // 面板通用
    showMore: 'Show more detail',
    collapse: '收起',
    expandAll: '展开全部详解',
    collapseAll: '收起全部详解',
    switchPeriod: '← → 切换时期',
    switchDynasty: '← → 切换朝代',
    warsMore: '… 展开可看每役结果',
    figuresMore: (n) => `另有 ${n} 位，展开查看全部`,
    poetsMore: (n) => `另有 ${n} 位诗人，展开查看全部`,
    charCount: (n) => `${n} 条`,
    figureCount: (n) => `${n} 位`,
    bizCount: (n) => `${n} 例`,
    warCount: (n) => `${n} 役`,
    placeCount: (n) => `${n} 处`,
    provCount: (n) => `${n} 个`,

    // 面板字段
    statCapital: '都城',
    statArea: '疆域（示意）',
    statPop: '人口',
    statSpan: '历时',
    statSpanValue: (n) => `约 ${n} 年`,
    area: (n) => `${n} 万 km²`,
    areaLong: (n) => `${n} 万平方公里`,
    areaSchematic: (n) => `${n} 万平方公里（示意）`,
    covered: '今日对应省区',
    coveredEmpty: '该时期政权未覆盖当代省域中心',
    coveredRegions: '当时建置',
    coveredNote: '按省级行政中心是否落在该时期疆域内判断；建置名称为今省域的近似归属，仅作参照。',
    lands: '当时的主要地区',
    landsNote: '按该时期的政治核心区与影响范围列举，边界为示意；古地名与今地名并非一一对应。',
    chinaSameTime: '同一时代的中国',
    jumpChina: '看中国疆域 →',
    periodsCount: (n) => `${n} 个时期`,

    // 章节
    sections: {
      features: { title: '时代特征', en: 'Character' },
      poets: { title: '诗人与文学', en: 'Poets' },
      figures: { title: '文人与思想', en: 'Letters' },
      businessCn: { title: '经典商业模式', en: 'Business' },
      businessRealm: { title: '商业与制度', en: 'Economy' },
      wars: { title: '战争与变局', en: 'Wars' },
      deep: { title: '深度解读', en: 'Deep Dive' },
    },

    // 分期 / 叠影 / 古今地名 / 战争推演
    periods: '分期',
    periodBrief: '本期疆域',
    prevPeriodGhost: '上一期疆域',
    modernPlaces: '古今地名',
    areaDelta: (n) => `较上一期 ${n > 0 ? '+' : ''}${n} 万 km²`,
    campaign: {
      open: '战争推演',
      openHint: '按时间顺序演示行军路线与战场',
      title: '战争推演',
      play: '播放',
      pause: '暂停',
      prev: '上一步',
      next: '下一步',
      exit: '收起推演',
      analysis: {
        tag: '兵法剖析',
        title: '兵力与成败',
        close: '收起剖析',
        open: '展开剖析',
        lessons: '从兵法看成败',
        turning: '转折点：',
        cost: '代价：',
        estimate: '兵力为史料估算，六维评分为定性教学判断；不同记载差异较大，仅作量级与逻辑比较。',
      },
    },

    // 面积对照
    compareTitle: '疆域面积横向对照',
    compareNote: '单位：万平方公里。数值为各时期最大控制范围的教学估算，不同史料差异较大，仅作量级比较。',

    // 同期世界
    worldTitle: '同期世界',
    worldNote:
      '世界底图为教学示意：仅绘陆块轮廓，不表示任何国界与领土主张；区域坐标为文明核心城市的近似定位。',
    worldChinaNow: '同一时刻的中国',
    backToChina: '回到中国地图 →',
    compareHead: { year: '年份', cn: '中国', world: '世界' },
    compareTitleRow: '同一时间轴上 中国 ↔ 世界',

    // 列国志
    realmTitle: '列国志',
    realmPanelTag: '列国别史',
    realmDigest: '本卷提要',
    realmPeriods: '个时期',

    footerNote:
      '本页所有地图均为教学示意：当代省界取自公开的行政区划边界数据，历史疆域按大致范围手绘，用于呈现各时期的控制区域、相对位置与今日省区的对应关系，不构成精确边界主张，不作为任何测绘或领土依据。中国国界与领土范围以国家发布的标准地图为准。世界底图与列国疆域仅绘陆块轮廓、现代一级行政区界线与示意范围，不含国界线。',
    footerMeta:
      '数据整理：时代特征 · 代表诗人 · 商业模式 · 重大战事 · 同期世界 · 列国别史｜技术：React + SVG 手绘投影｜键盘 ← → 可切换朝代或时期',
    footerNoteEn: '',
  },

  en: {
    langButton: '中文',
    langTitle: '切换到中文',
    title: 'Atlas of Chinese Dynasties',
    sub: 'Maps as warp, poetry, trade and war as weft · China · The World · Realms',

    viewMode: 'View mode',
    tabs: {
      cn: { glyph: 'I', label: 'China' },
      world: { glyph: 'II', label: 'The World' },
      realm: { glyph: 'III', label: 'Realms' },
    },
    hints: {
      cn: 'Territory · Modern provinces · Historical provinces · Poets · Trade · Wars',
      world: 'What the rest of the world was doing — world map · regional events · China ↔ world timeline',
      realm: 'One country at a time: territory · institutions · letters · trade · war',
    },
    stats: {
      periods: 'Periods',
      from: 'From Western Zhou',
      to: 'To the abdication, 1912',
      volumes: 'Volumes',
      realmPeriods: 'Periods',
      thisVolume: 'This volume',
    },

    timeline: 'Dynasty timeline',
    realmPicker: 'Choose a realm',

    capital: 'Capital',
    city: 'City',
    battle: 'Battle',
    baseNote: 'Schematic base · land only · no national borders',
    baseNoteAdmin: 'Schematic base · land & modern provincial lines · no national borders',
    swipe: '← swipe to see the whole map →',
    adminSwitch: 'Modern lines',
    provSwitch: 'Modern provinces',
    regionSwitch: 'Historical provinces',
    mapWatermark: 'Schematic historical map · not an exact boundary · for education only',
    legendTerritory: 'Territory (schematic)',
    legendCapital: 'Capital',
    legendBattle: 'Major battle',
    mapLabelsNote: 'Place names in historical Chinese transcription',

    showMore: 'Show more detail',
    collapse: 'Collapse',
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    switchPeriod: '← → change period',
    switchDynasty: '← → change dynasty',
    warsMore: '… expand to see how each war ended',
    figuresMore: (n) => `${n} more — expand to see all`,
    poetsMore: (n) => `${n} more poets — expand to see all`,
    charCount: (n) => `${n} points`,
    figureCount: (n) => `${n} names`,
    bizCount: (n) => `${n} cases`,
    warCount: (n) => `${n} wars`,
    placeCount: (n) => `${n} regions`,
    provCount: (n) => `${n} provinces`,

    statCapital: 'Capital',
    statArea: 'Territory (schematic)',
    statPop: 'Population',
    statSpan: 'Duration',
    statSpanValue: (n) => `c. ${n} years`,
    area: (n) => areaEn(n, false),
    areaLong: (n) => areaEn(n, true),
    areaSchematic: (n) => `${areaEn(n, true)} (schematic)`,
    covered: 'Modern provinces covered',
    coveredEmpty: 'No modern provincial capital falls inside this territory',
    coveredRegions: 'Historical divisions',
    coveredNote:
      'Judged by whether a modern provincial capital falls inside the territory. Historical division names are approximate mappings onto today’s provinces.',
    lands: 'Main regions at the time',
    landsNote:
      'Core areas of politics and influence, listed as a rough guide; boundaries are schematic and old names do not map one-to-one onto modern ones.',
    chinaSameTime: 'China at the same moment',
    jumpChina: 'See China’s territory →',
    periodsCount: (n) => `${n} periods`,

    sections: {
      features: { title: 'Character of the age', en: 'CHARACTER' },
      poets: { title: 'Poets and letters', en: 'POETS' },
      figures: { title: 'Letters and thought', en: 'LETTERS' },
      businessCn: { title: 'Classic business models', en: 'BUSINESS' },
      businessRealm: { title: 'Economy and institutions', en: 'ECONOMY' },
      wars: { title: 'Wars and upheavals', en: 'WARS' },
      deep: { title: 'Deep dive', en: 'DEEP DIVE' },
    },

    periods: 'Periods',
    periodBrief: 'This period',
    prevPeriodGhost: 'Previous extent',
    modernPlaces: 'Then and now',
    areaDelta: (n) => `${n > 0 ? '+' : ''}${areaEn(n, false)} vs previous`,
    campaign: {
      open: 'Campaign',
      openHint: 'Play the marching routes step by step',
      title: 'Campaign playback',
      play: 'Play',
      pause: 'Pause',
      prev: 'Previous step',
      next: 'Next step',
      exit: 'Close playback',
      analysis: {
        tag: 'Art of war',
        title: 'Forces & outcome',
        close: 'Hide analysis',
        open: 'Show analysis',
        lessons: 'Reading the outcome through Sunzi',
        turning: 'Turning point: ',
        cost: 'Cost: ',
        estimate: 'Troop figures are estimates from historical accounts; the six dimensions are qualitative teaching scores. Sources differ, so compare orders of magnitude and logic rather than exact numbers.',
      },
    },

    compareTitle: 'Territory compared',
    compareNote:
      'Units: million km² (k km² for smaller areas). Figures are teaching estimates of the largest area controlled in each period; sources differ, so read them as orders of magnitude.',

    worldTitle: 'The World',
    worldNote:
      'The world base map is schematic: land outlines only, no national borders or territorial claims; region markers sit near the core cities of each civilisation.',
    worldChinaNow: 'China at the same moment',
    backToChina: 'Back to the China map →',
    compareHead: { year: 'Year', cn: 'China', world: 'World' },
    compareTitleRow: 'On the same timeline: China ↔ the world',

    realmTitle: 'Realms',
    realmPanelTag: 'A history of realms',
    realmDigest: 'Volume digest',
    realmPeriods: 'periods',

    footerNote:
      'Every map on this page is schematic and for teaching: modern provincial boundaries come from public administrative-boundary data; historical territories are hand-drawn approximations showing control, relative position and the correspondence with today’s provinces. They are not precise boundary claims and must not be used as a cartographic or territorial reference. China’s national boundary and territory follow the official standard maps published by the state. The world base and the realm territories show land outlines, modern first-level administrative lines and schematic extents only — no national borders.',
    footerMeta:
      'Sources: character of the age · poets · business models · major wars · the contemporary world · realms of the world｜Built with React + hand-projected SVG｜Use ← → to change dynasty or period',
    footerNoteEn: '',
  },
};
