// 朝代内部分期：同一朝代在不同阶段疆域差别很大，一期一张图会把这种变化抹平。
// 疆域环尽量复用 dynasties.js 里已有的环，只有真正的形变才新增多边形。
import { COAST } from './geo.js';
import { dynasties } from './dynasties.js';

const base = (id) => dynasties.find((d) => d.id === id);
const NO_JIAOZHI = COAST.slice(0, 35);

// 河西走廊：把陇右与西域连起来，避免初唐的西域块与本土脱节
const hexi = [
  [92.6, 40.6], [95.6, 41.4], [98.6, 40.7], [100.8, 39.4], [102.4, 38.2],
  [103.5, 36.9], [102.7, 35.7], [100.9, 36.5], [98.7, 37.7], [95.7, 38.5],
  [92.9, 38.9], [92.6, 40.6],
];

// 唐后期：河西、陇右、西域尽失，北界退到长城一线
const tangLate = [
  [106.0, 39.2], [107.5, 39.6], [109.0, 39.6], [110.5, 39.3], [112.0, 39.9],
  [113.6, 40.5], [115.2, 40.9], [116.8, 40.5], [118.2, 40.4], [119.6, 40.9],
  [120.6, 41.5], [120.0, 40.8], [119.2, 40.2],
  ...COAST.slice(8),
  [105.5, 21.5], [104.0, 23.6], [103.0, 25.6], [101.5, 25.2], [100.0, 26.4],
  [99.6, 28.6], [100.6, 30.4], [101.6, 33.0], [102.4, 35.4], [102.0, 37.2],
  [103.5, 38.4], [105.0, 38.8], [106.0, 39.2],
];

// 南宋：淮河—大散关以南，且不含交趾
const songSouth = [
  [104.6, 34.3], [106.0, 34.2], [107.6, 33.9], [109.2, 33.6], [110.8, 33.4],
  [112.4, 33.3], [114.0, 33.1], [115.6, 33.2], [117.2, 33.3], [118.6, 33.6],
  ...COAST.slice(18, 34),
  [108.0, 21.7], [106.6, 22.4], [105.6, 23.4], [104.6, 24.6], [103.4, 25.4],
  [102.4, 26.6], [101.8, 28.0], [102.6, 29.8], [103.4, 31.6], [104.0, 33.0],
  [104.6, 34.3],
];

// 晚清：外东北已割让，东北界退到黑龙江—乌苏里江一线
const qingLate = [
  [74.8, 40.0], [79.8, 42.0], [84.8, 45.0], [89.8, 48.0], [94.8, 50.0],
  [97.8, 52.0], [102.0, 53.4], [108.0, 53.0], [112.0, 52.0], [116.0, 51.0],
  [120.0, 50.0], [122.5, 53.4], [125.7, 53.2], [127.5, 50.3], [130.7, 48.9],
  [133.5, 48.3], [134.8, 48.4], [134.0, 47.0], [132.5, 45.3], [131.2, 44.9],
  [131.3, 43.5], [130.6, 42.5], [128.0, 42.0], [126.0, 41.4], [124.6, 40.2],
  ...NO_JIAOZHI,
  [105.6, 21.4], [104.0, 23.6], [103.0, 25.6], [101.0, 24.8], [99.2, 22.5],
  [97.6, 23.5], [97.0, 25.6], [98.4, 28.0], [100.0, 29.0], [98.0, 31.0],
  [97.0, 28.0], [95.0, 29.0], [92.0, 27.8], [89.0, 27.5], [85.0, 28.0],
  [81.0, 30.0], [78.0, 32.0], [76.0, 35.0], [74.8, 37.0], [74.8, 40.0],
];

const HAN = base('han').territory[0];
const TARIM = base('han').territory[1];
const HAINAN = base('han').territory[3];
const SUI = base('sui').territory[0];
const TANG = base('tang').territory;
const SONG = base('song').territory[0];
const QING = base('qing').territory[0];
const TAIWAN = base('qing').territory[1];

export const DYNASTY_PERIODS = {
  han: [
    {
      id: 'han-west',
      name: '西汉',
      nameEn: 'Western Han',
      years: '前 202 — 8',
      yearsEn: '202 BC – AD 8',
      span: 210,
      area: 609,
      pop: '约 5900 万（平帝元始二年）',
      popEn: 'c. 59 million (AD 2 census)',
      tagline: '张骞凿空，河西设四郡',
      taglineEn: 'The road west opened; four commanderies in Hexi',
      note: '武帝以后，河西走廊纳入版图，西域都护府统辖三十六国。疆域的西扩本质是军事—屯田—驿传一整套体系的延伸，而不是单纯的征服。',
      noteEn: 'After Emperor Wu, the Hexi Corridor entered the empire and the Protectorate of the Western Regions oversaw the oasis states — expansion as a system of garrisons, colonies and post stations rather than conquest alone.',
      territory: base('han').territory,
    },
    {
      id: 'han-east',
      name: '东汉',
      nameEn: 'Eastern Han',
      years: '25 — 220',
      yearsEn: 'AD 25 – 220',
      span: 195,
      area: 580,
      pop: '约 4900 万（顺帝永和五年）',
      popEn: 'c. 49 million (AD 140)',
      tagline: '西域三通三绝，都城东移洛阳',
      taglineEn: 'The Western Regions gained and lost three times',
      note: '光武中兴后定都洛阳，关中降为陪都。西域因"三通三绝"而反复：班超经营三十年而复通，之后又随中原内乱再度脱离。疆域的伸缩在这里完全跟着中央财政与军力走。',
      noteEn: 'The capital moved east to Luoyang and the Wei valley became secondary. The Western Regions were reopened and lost three times, following the reach of the central treasury rather than any fixed frontier.',
      territory: [HAN, HAINAN],
    },
  ],

  tang: [
    {
      id: 'tang-early',
      name: '初唐',
      nameEn: 'Early Tang',
      years: '618 — 712',
      yearsEn: '618 – 712',
      span: 94,
      area: 900,
      pop: '约 4000 万',
      popEn: 'c. 40 million',
      tagline: '从关陇军事集团到贞观之治',
      taglineEn: 'From the Guanlong coalition to the Zhenguan peace',
      note: '立国之初只控关陇与河东，太宗平东突厥、灭高昌后设安西都护府，疆域才向西跃出玉门。这一期的边界几乎每十年一变。',
      noteEn: 'The dynasty began with the Guanlong heartland only; after the Eastern Turks were defeated and Gaochang annexed, the Anxi Protectorate pushed the frontier beyond Yumen. The border moved roughly every decade.',
      territory: [SUI, hexi, TARIM, HAINAN],
    },
    {
      id: 'tang-high',
      name: '盛唐',
      nameEn: 'High Tang',
      years: '712 — 755',
      yearsEn: '712 – 755',
      span: 43,
      area: 1237,
      pop: '约 8000 万（天宝年间估算）',
      popEn: 'c. 80 million (Tianbao estimate)',
      tagline: '开元天宝，疆域极盛',
      taglineEn: 'The Kaiyuan–Tianbao zenith',
      note: '六大都护府并立，羁縻府州数百。地图上这一整块颜色并不等于"直辖"：真正设州县编户的只是其中一部分。',
      noteEn: 'Six protectorates and hundreds of loosely attached prefectures. The single block of colour on the map is not direct rule — only part of it was taxed and counted.',
      territory: TANG,
    },
    {
      id: 'tang-late',
      name: '中晚唐',
      nameEn: 'Late Tang',
      years: '755 — 907',
      yearsEn: '755 – 907',
      span: 152,
      area: 420,
      pop: '约 5000 万（战乱后估算）',
      popEn: 'c. 50 million (post-war estimate)',
      tagline: '安史之后，藩镇割据',
      taglineEn: 'After An Lushan: warlord provinces',
      note: '安史之乱后，河西、陇右陷于吐蕃，西域隔绝，北界退回长城。名义上仍是大唐，实际是几十个半独立藩镇的联合体。',
      noteEn: 'After the rebellion Hexi and Longyou fell to the Tibetans, the Western Regions were cut off, and the northern line fell back to the Great Wall. Still "Tang" in name, in practice a league of warlord provinces.',
      territory: [tangLate, HAINAN],
    },
  ],

  song: [
    {
      id: 'song-north',
      name: '北宋',
      nameEn: 'Northern Song',
      years: '960 — 1127',
      yearsEn: '960 – 1127',
      span: 167,
      area: 280,
      pop: '约 1 亿（崇宁年间）',
      popEn: 'c. 100 million (Chongning era)',
      tagline: '燕云未复，以财赋立国',
      taglineEn: 'Without the Sixteen Prefectures, built on revenue',
      note: '北宋始终没能收回燕云十六州，北界大体沿白沟河与西夏、辽对峙。面积远小于唐，但人口与商税远超唐代——这是"以财赋换和平"的结构。',
      noteEn: 'The Sixteen Prefectures were never recovered; the northern line ran along the Bai Gou River facing Liao and Xia. Far smaller than Tang, yet with more people and tax revenue — a state that bought peace with fiscal capacity.',
      territory: [SONG, HAINAN],
    },
    {
      id: 'song-south',
      name: '南宋',
      nameEn: 'Southern Song',
      years: '1127 — 1279',
      yearsEn: '1127 – 1279',
      span: 152,
      area: 176,
      pop: '约 8000 万',
      popEn: 'c. 80 million',
      tagline: '淮河—大散关，偏安一百五十年',
      taglineEn: 'Holding the Huai River line for a century and a half',
      note: '绍兴和议后以淮河—大散关为界，都城临安。版图只剩南半个中国，却支撑起当时世界上最大的海外贸易网络。',
      noteEn: 'After the 1141 treaty the border ran along the Huai River and Dasan Pass, with the court at Lin\'an. Half a country, yet home to the largest maritime trade network of its time.',
      territory: [songSouth, HAINAN],
    },
  ],

  qing: [
    {
      id: 'qing-high',
      name: '盛清',
      nameEn: 'High Qing',
      years: '1644 — 1840',
      yearsEn: '1644 – 1840',
      span: 196,
      area: 1316,
      pop: '约 3 亿（乾隆末年）',
      popEn: 'c. 300 million (late Qianlong)',
      tagline: '平定准部回部，收台湾',
      taglineEn: 'Dzungaria, Altishahr and Taiwan brought in',
      note: '康熙收台湾、雍正设驻藏大臣、乾隆平准噶尔与回部，疆域达到清代极盛。这一形状基本奠定了近代中国的版图轮廓。',
      noteEn: 'Taiwan taken in 1683, a resident minister installed in Lhasa, Dzungaria and Altishahr conquered under Qianlong — the shape that would define modern China.',
      territory: [QING, TAIWAN, HAINAN],
    },
    {
      id: 'qing-late',
      name: '晚清',
      nameEn: 'Late Qing',
      years: '1840 — 1912',
      yearsEn: '1840 – 1912',
      span: 72,
      area: 1130,
      pop: '约 4 亿',
      popEn: 'c. 400 million',
      tagline: '外东北、台湾相继失去',
      taglineEn: 'The outer northeast and Taiwan lost',
      note: '1858 至 1860 年，黑龙江以北、乌苏里江以东约一百万平方公里割予俄国；1895 年台湾割予日本。这一期地图上的凹陷，就是条约本身。',
      noteEn: 'Between 1858 and 1860 some one million square kilometres north of the Amur and east of the Ussuri went to Russia; Taiwan went to Japan in 1895. The notches on this map are the treaties themselves.',
      territory: [qingLate, HAINAN],
    },
  ],
};

export const PERIOD_TOTAL = Object.values(DYNASTY_PERIODS).reduce((n, l) => n + l.length, 0);

export const hasPeriods = (dynastyId) => (DYNASTY_PERIODS[dynastyId] || []).length > 1;

export function getPeriod(dynastyId, periodId) {
  const list = DYNASTY_PERIODS[dynastyId];
  if (!list) return null;
  return list.find((p) => p.id === periodId) || list[0];
}

export function periodIndex(dynastyId, periodId) {
  const list = DYNASTY_PERIODS[dynastyId] || [];
  const i = list.findIndex((p) => p.id === periodId);
  return i < 0 ? 0 : i;
}
