import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { dynasties } from './data/dynasties.js';
import { PROVINCES } from './data/provinces.js';
import { inDynasty } from './data/geoUtils.js';
import { REGIONS, REGION_COLORS, REGION_LABEL_AT } from './data/regions.js';
import { WORLD_PERIODS } from './data/worldHistory.js';
import {
  REALMS,
  REALM_BY_ID,
  REALM_PERIOD_TOTAL,
  DEFAULT_REALM,
  getPeriod,
} from './data/realms/index.js';
import { DYNASTY_PERIODS, periodIndex as periodPosOf } from './data/dynastyPeriods.js';
import { campaignOf } from './data/campaigns.js';
import { WAR_DIMENSIONS, studiesOf, studyById, allWarStudies } from './data/warStudies.js';
import { ART_PRINCIPLES } from './data/artOfWar.js';
import { ECON_ERAS, ECON_ERA_BY_ID } from './data/economicEras.js';
import { ECON_PRINCIPLES, ECON_PRINCIPLE_BY_ID } from './data/economicPrinciples.js';
import { SCIENCE_SHIFTS, SHIFT_BY_ID } from './data/scienceShifts.js';
import { UI } from './i18n/ui.js';
import { LangProvider } from './i18n/LangContext.jsx';
import { enDynasty, enPeriod, enRealm, enWorld, dynastyEn, realmEnPeriod, enYears } from './i18n/en/index.js';
import Timeline from './components/Timeline.jsx';
import PeriodBar from './components/PeriodBar.jsx';
import HistoricalMap from './components/HistoricalMap.jsx';
import DetailPanel from './components/DetailPanel.jsx';
import CompareStrip from './components/CompareStrip.jsx';
import WorldMap from './components/WorldMap.jsx';
import WorldPanel from './components/WorldPanel.jsx';
import WorldCompare from './components/WorldCompare.jsx';
import RealmBar from './components/RealmBar.jsx';
import RealmMap from './components/RealmMap.jsx';
import RealmPanel from './components/RealmPanel.jsx';
import WarfareView from './components/WarfareView.jsx';
import EconomyView from './components/EconomyView.jsx';

const isDynasty = (id) => dynasties.some((d) => d.id === id);

function readLang() {
  const q = new URLSearchParams(window.location.search).get('lang');
  if (q === 'en' || q === 'zh') return q;
  try {
    const saved = localStorage.getItem('atlas-lang');
    if (saved === 'en' || saved === 'zh') return saved;
  } catch (e) {
    /* 隐私模式下忽略 */
  }
  return 'zh';
}

function parseHash() {
  const h = decodeURIComponent(window.location.hash.replace('#', ''));
  if (h.startsWith('realm/')) {
    const [rid, pid] = h.slice(6).split('/');
    const realmId = REALM_BY_ID[rid] ? rid : DEFAULT_REALM;
    return { view: 'realm', id: 'tang', realmId, periodId: getPeriod(realmId, pid).id };
  }
  if (h.startsWith('econ/')) {
    const [eid, tab, fid] = h.slice(5).split('/');
    const econEraId = ECON_ERA_BY_ID[eid] ? eid : ECON_ERAS[0].id;
    const econTab = tab === 'principle' || tab === 'science' ? tab : 'era';
    const econFocusId =
      econTab === 'principle'
        ? ECON_PRINCIPLE_BY_ID[fid] ? fid : ECON_PRINCIPLES[0].id
        : econTab === 'science'
          ? SHIFT_BY_ID[fid] ? fid : SCIENCE_SHIFTS[0].id
          : null;
    return {
      view: 'econ',
      id: ECON_ERA_BY_ID[econEraId].dynastyId,
      econEraId,
      econTab,
      econFocusId,
    };
  }
  if (h.startsWith('war/')) {
    const [did, wid, tail, aid] = h.slice(4).split('/');
    const dynastyId = isDynasty(did) ? did : 'tang';
    const study = studyById(wid);
    return {
      view: 'war',
      id: dynastyId,
      warId: study && study.dynastyId === dynastyId ? study.id : null,
      artId: tail === 'art' && ART_PRINCIPLES.some((p) => p.id === aid) ? aid : null,
    };
  }
  if (h.startsWith('world/')) {
    const id = h.slice(6);
    return { view: 'world', id: isDynasty(id) ? id : 'tang' };
  }
  return { view: 'cn', id: isDynasty(h) ? h : 'tang' };
}

export default function App() {
  const initial = useMemo(parseHash, []);
  const [view, setView] = useState(initial.view);
  const [activeId, setActiveId] = useState(initial.id);
  const [realmId, setRealmId] = useState(initial.realmId || DEFAULT_REALM);
  const [periodId, setPeriodId] = useState(initial.periodId || getPeriod(DEFAULT_REALM).id);
  const [expandAll, setExpandAll] = useState(false);
  const [openMap, setOpenMap] = useState({});
  const [activeRegion, setActiveRegion] = useState(null);
  const [dynastyPeriodId, setDynastyPeriodId] = useState(null);
  const [battleFocus, setBattleFocus] = useState(null);
  const [warId, setWarId] = useState(initial.warId || null);
  const [artId, setArtId] = useState(initial.artId || null);
  const [econEraId, setEconEraId] = useState(initial.econEraId || ECON_ERAS[0].id);
  const [econTab, setEconTab] = useState(initial.econTab || 'era');
  const [econFocusId, setEconFocusId] = useState(initial.econFocusId || null);
  const [lang, setLangState] = useState(readLang);
  const panelRef = useRef(null);

  const t = UI[lang] || UI.zh;

  useEffect(() => {
    const hash =
      view === 'realm'
        ? `#realm/${realmId}/${periodId}`
        : view === 'world'
          ? `#world/${activeId}`
          : view === 'econ'
            ? `#econ/${econEraId}${econTab === 'era' ? '' : `/${econTab}/${econFocusId || ''}`}`
            : view === 'war'
            ? `#war/${activeId}${warId ? `/${warId}` : ''}${artId ? `/art/${artId}` : ''}`
            : `#${activeId}`;
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${lang === 'en' ? '?lang=en' : ''}${hash}`
    );
  }, [activeId, view, realmId, periodId, warId, artId, econEraId, econTab, econFocusId, lang]);

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.body.classList.toggle('is-en', lang === 'en');
    document.title =
      lang === 'en'
        ? 'Atlas of Chinese Dynasties · Territory · Poets · Trade · Wars'
        : '中华朝代疆域图志 · 疆域 · 诗人 · 商业 · 战事';
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem('atlas-lang', next);
    } catch (e) {
      /* 忽略 */
    }
    // 立刻改写 URL，避免下游 effect 尚未执行时地址栏仍挂着上一次的 ?lang=en
    // 注意：只传 "#hash" 这样的片段相对地址会沿用当前 query，必须带上 pathname
    const search = next === 'en' ? '?lang=en' : '';
    window.history.replaceState(null, '', `${window.location.pathname}${search}${window.location.hash}`);
  }, []);

  useEffect(() => {
    const onHash = () => {
      const next = parseHash();
      setView(next.view);
      setActiveId(next.id);
      if (next.realmId) setRealmId(next.realmId);
      if (next.periodId) setPeriodId(next.periodId);
      if (next.warId !== undefined) setWarId(next.warId);
      setArtId(next.view === 'war' ? next.artId || null : null);
      if (next.view === 'econ') {
        setEconEraId(next.econEraId);
        setEconTab(next.econTab);
        setEconFocusId(next.econFocusId);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const index = dynasties.findIndex((d) => d.id === activeId);
  const dynasty = dynasties[index];
  const period = WORLD_PERIODS[dynasty.id];

  const realm = REALM_BY_ID[realmId] || REALMS[0];
  const realmPeriod = getPeriod(realm.id, periodId);
  const periodIndex = realm.periods.findIndex((p) => p.id === realmPeriod.id);

  // ---- 分期：同一朝代内部再分阶段 ----
  const periodList = DYNASTY_PERIODS[dynasty.id] || null;
  const activePeriod = periodList
    ? periodList.find((p) => p.id === dynastyPeriodId) || periodList[0]
    : null;
  const periodPos = activePeriod ? periodPosOf(dynasty.id, activePeriod.id) : -1;
  const prevPeriodInDynasty = periodPos > 0 ? periodList[periodPos - 1] : null;

  // 上一期疆域：优先同一朝代的前一期，否则退回上一个朝代（最后一期）
  const prevEntry = (() => {
    if (prevPeriodInDynasty) return prevPeriodInDynasty;
    if (index > 0) {
      const prevDyn = dynasties[index - 1];
      const list = DYNASTY_PERIODS[prevDyn.id];
      if (list) return list[list.length - 1];
      return prevDyn;
    }
    return null;
  })();
  const prevTerritory = prevEntry ? prevEntry.territory : null;
  const areaDelta = prevPeriodInDynasty
    ? activePeriod.area - prevPeriodInDynasty.area
    : null;

  const campaign = campaignOf(dynasty.id);

  // ---- 英文视图（缺英译的字段自动回退中文） ----
  const en = lang === 'en';
  const baseView = en ? enDynasty(dynasty, dynastyEn(dynasty.id)) : dynasty;
  const dynastyView = activePeriod
    ? {
        ...baseView,
        periodName: en ? activePeriod.nameEn : activePeriod.name,
        years: en ? activePeriod.yearsEn : activePeriod.years,
        span: activePeriod.span,
        area: activePeriod.area,
        pop: en ? activePeriod.popEn : activePeriod.pop,
        tagline: en ? activePeriod.taglineEn : activePeriod.tagline,
        territory: activePeriod.territory,
        period: activePeriod,
      }
    : baseView;
  const worldView = en ? enWorld(period, dynasty.id) : period;
  const realmView = en ? enRealm(realm) : realm;
  const realmPeriodView = en
    ? enPeriod(realmPeriod, realmEnPeriod(realm.id, realmPeriod.id))
    : realmPeriod;

  const covered = useMemo(
    () => PROVINCES.filter((p) => inDynasty(p.center, dynastyView)).map((p) => p.name),
    [dynasty, activePeriod]
  );

  const regionInfo = useMemo(() => {
    const def = REGIONS[dynasty.id] || {};
    const coveredSet = new Set(covered);
    const provRegion = {};
    const groups = [];
    Object.entries(def).forEach(([name, shorts], i) => {
      const color = REGION_COLORS[i % REGION_COLORS.length];
      const pts = [];
      shorts.forEach((short) => {
        const p = PROVINCES.find((x) => x.short === short);
        if (!p) return;
        provRegion[p.name] = { name, color };
        if (coveredSet.has(p.name)) pts.push(p.center);
      });
      if (pts.length) {
        const override = REGION_LABEL_AT[dynasty.id]?.[name];
        groups.push({
          name,
          color,
          at: override || [
            pts.reduce((a, c) => a + c[0], 0) / pts.length,
            pts.reduce((a, c) => a + c[1], 0) / pts.length,
          ],
        });
      }
    });
    return { provRegion, groups };
  }, [dynasty, covered]);

  const select = useCallback((id) => {
    setActiveId(id);
    setDynastyPeriodId(null);
    setBattleFocus(null);
    setWarId(null);
    setArtId(null);
    setOpenMap({});
    setActiveRegion(null);
  }, []);

  const selectWar = useCallback((id) => {
    const study = studyById(id);
    if (study) setActiveId(study.dynastyId);
    setWarId(id);
    setArtId(null);
  }, []);

  const selectArt = useCallback((id) => setArtId(id), []);

  const selectEraById = useCallback((id) => {
    const era = ECON_ERA_BY_ID[id];
    if (!era) return;
    setEconEraId(id);
    setEconTab('era');
    setEconFocusId(null);
    setActiveId(era.dynastyId);
  }, []);

  const selectEra = useCallback((dynastyId) => {
    const era = ECON_ERAS.find((e) => e.dynastyId === dynastyId) || ECON_ERAS[0];
    setEconEraId(era.id);
    setEconTab('era');
    setEconFocusId(null);
    setActiveId(era.dynastyId);
  }, []);

  const selectEconTab = useCallback((tab) => {
    setEconTab(tab);
    setEconFocusId(
      tab === 'era' ? null : tab === 'principle' ? ECON_PRINCIPLES[0].id : SCIENCE_SHIFTS[0].id
    );
  }, []);

  const focusEcon = useCallback((tab, id) => {
    setEconTab(tab);
    setEconFocusId(id);
  }, []);

  const selectDynastyPeriod = useCallback((id) => {
    setDynastyPeriodId(id);
    setBattleFocus(null);
  }, []);

  const selectPeriod = useCallback((id) => {
    setPeriodId(id);
    setOpenMap({});
  }, []);

  const selectRealm = useCallback((id) => {
    const next = REALM_BY_ID[id];
    if (!next) return;
    setRealmId(id);
    setPeriodId(next.periods[0].id);
    setOpenMap({});
  }, []);

  const changeView = useCallback((next) => {
    setView(next);
    setActiveRegion(null);
    setOpenMap({});
    if (next === 'econ') {
      const era = ECON_ERAS.find((e) => e.dynastyId === activeId) || ECON_ERAS[0];
      setEconEraId(era.id);
      setEconTab('era');
      setEconFocusId(null);
    }
    if (next === 'war') {
      setArtId(null);
      const current = studyById(warId);
      if (!current || current.dynastyId !== activeId) {
        setWarId(studiesOf(activeId)[0]?.id || null);
      }
    }
  }, [activeId, warId]);

  const jumpChina = useCallback((id) => {
    setActiveId(isDynasty(id) ? id : 'tang');
    setView('cn');
    setOpenMap({});
  }, []);

  const step = useCallback(
    (delta) => {
      if (view === 'cn' && periodList && delta > 0 && periodPos < periodList.length - 1) {
        setDynastyPeriodId(periodList[periodPos + 1].id);
        return;
      }
      if (view === 'cn' && periodList && delta < 0 && periodPos > 0) {
        setDynastyPeriodId(periodList[periodPos - 1].id);
        return;
      }
      if (view === 'econ') {
        if (econTab === 'era') {
          const pos = ECON_ERAS.findIndex((e) => e.id === econEraId);
          const next = (pos + delta + ECON_ERAS.length) % ECON_ERAS.length;
          selectEraById(ECON_ERAS[next].id);
          return;
        }
        const list = econTab === 'principle' ? ECON_PRINCIPLES : SCIENCE_SHIFTS;
        const current = econFocusId || list[0].id;
        const pos = list.findIndex((item) => item.id === current);
        const next = (pos + delta + list.length) % list.length;
        focusEcon(econTab, list[next].id);
        return;
      }
      if (view === 'war' && artId) {
        const pos = ART_PRINCIPLES.findIndex((p) => p.id === artId);
        const next = (pos + delta + ART_PRINCIPLES.length) % ART_PRINCIPLES.length;
        setArtId(ART_PRINCIPLES[next].id);
        return;
      }
      if (view === 'war') {
        const list = studiesOf(activeId);
        const pos = list.findIndex((w) => w.id === warId);
        if (delta > 0 && pos >= 0 && pos < list.length - 1) {
          setWarId(list[pos + 1].id);
          return;
        }
        if (delta < 0 && pos > 0) {
          setWarId(list[pos - 1].id);
          return;
        }
      }
      if (view === 'realm') {
        const next = (periodIndex + delta + realm.periods.length) % realm.periods.length;
        selectPeriod(realm.periods[next].id);
        return;
      }
      const next = (index + delta + dynasties.length) % dynasties.length;
      select(dynasties[next].id);
    },
    [view, periodIndex, realm, index, select, selectPeriod, periodList, periodPos, activeId, warId, artId, econTab, econEraId, econFocusId, selectEraById, focusEcon]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.target instanceof HTMLElement && /input|textarea|select/i.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  const toggleSection = (key) => setOpenMap((prev) => ({ ...prev, [key]: !prev[key] }));

  // 点击地图上的战场标记 → 展开战事栏并高亮对应条目
  const focusBattle = useCallback((place) => {
    setBattleFocus(place.name);
    setOpenMap((prev) => ({ ...prev, wars: true }));
  }, []);

  const timelineItems =
    view === 'realm'
      ? realm.periods.map((p) => ({
          id: p.id,
          name: en ? realmPeriodViewName(realm, p.id) : p.name,
          years: en ? enYears(p.years) : p.years,
          color: realm.color,
        }))
      : dynasties.map((d) => ({
          id: d.id,
          name: en ? enDynasty(d, dynastyEn(d.id)).name : d.name,
          years: en ? enYears(d.years) : d.years,
          color: d.color,
        }));

  const realmBarItems = en
    ? REALMS.map((r) => enRealm(r))
    : REALMS;

  const compareItems = en
    ? dynasties.map((d) => ({ ...d, name: enDynasty(d, dynastyEn(d.id)).name }))
    : dynasties;

  return (
    <LangProvider lang={lang} setLang={setLang}>
      <div className={`app ${view === 'world' ? 'is-world' : ''} ${view === 'realm' ? 'is-realm' : ''} ${view === 'war' ? 'is-war' : ''} ${en ? 'is-en' : ''}`}>
        <header className="masthead">
          <div className="masthead__left">
            <div className="seal" aria-hidden="true">
              <span>史</span>
              <span>图</span>
            </div>
            <div>
              <h1>{t.title}</h1>
              <p className="masthead__sub">{t.sub}</p>
            </div>
          </div>
          <div className="masthead__right">
            {view === 'econ' ? (
              <>
                <div className="masthead__stat">
                  <span>{ECON_ERAS.length}</span>
                  <em>{t.stats.econEras}</em>
                </div>
                <div className="masthead__stat">
                  <span>{ECON_PRINCIPLES.length}</span>
                  <em>{t.stats.econPrinciples}</em>
                </div>
                <div className="masthead__stat">
                  <span>{SCIENCE_SHIFTS.length}</span>
                  <em>{t.stats.econShifts}</em>
                </div>
              </>
            ) : view === 'war' ? (
              <>
                <div className="masthead__stat">
                  <span>{allWarStudies.length}</span>
                  <em>{t.stats.warBattles}</em>
                </div>
                <div className="masthead__stat">
                  <span>{dynasties.length}</span>
                  <em>{t.stats.warDynasties}</em>
                </div>
                <div className="masthead__stat">
                  <span>{WAR_DIMENSIONS.length}</span>
                  <em>{t.stats.warLens}</em>
                </div>
                <div className="masthead__stat">
                  <span>{ART_PRINCIPLES.length}</span>
                  <em>{t.stats.warArts}</em>
                </div>
              </>
            ) : view === 'realm' ? (
              <>
                <div className="masthead__stat">
                  <span>{REALMS.length}</span>
                  <em>{t.stats.volumes}</em>
                </div>
                <div className="masthead__stat">
                  <span>{REALM_PERIOD_TOTAL}</span>
                  <em>{t.stats.realmPeriods}</em>
                </div>
                <div className="masthead__stat">
                  <span>{realm.periods.length}</span>
                  <em>{t.stats.thisVolume}</em>
                </div>
              </>
            ) : (
              <>
                <div className="masthead__stat">
                  <span>10</span>
                  <em>{t.stats.periods}</em>
                </div>
                <div className="masthead__stat">
                  <span>{en ? '1046 BC' : '前1046'}</span>
                  <em>{t.stats.from}</em>
                </div>
                <div className="masthead__stat">
                  <span>1912</span>
                  <em>{t.stats.to}</em>
                </div>
              </>
            )}
            <button
              type="button"
              className="lang-toggle"
              onClick={() => setLang(en ? 'zh' : 'en')}
              title={t.langTitle}
              aria-label={t.langTitle}
            >
              {t.langButton}
            </button>
          </div>
        </header>

        <div className="modebar">
          <div className="modebar__tabs" role="tablist" aria-label={t.viewMode}>
            {['cn', 'world', 'realm', 'war', 'econ'].map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={view === key}
                className={`modebar__tab ${view === key ? 'is-on' : ''}`}
                onClick={() => changeView(key)}
              >
                <span className="modebar__glyph">{t.tabs[key].glyph}</span>
                {t.tabs[key].label}
              </button>
            ))}
          </div>
          <p className="modebar__hint">{t.hints[view]}</p>
        </div>

        {view === 'realm' && <RealmBar realms={realmBarItems} activeId={realm.id} onSelect={selectRealm} />}

        <Timeline
          items={timelineItems}
          activeId={view === 'realm' ? realmPeriod.id : activeId}
          onSelect={view === 'realm' ? selectPeriod : view === 'econ' ? selectEra : select}
          label={t.timeline}
        />

        {view === 'cn' && periodList && (
          <PeriodBar
            periods={en ? periodList.map((p) => ({ ...p, name: p.nameEn, years: p.yearsEn })) : periodList}
            activeId={activePeriod.id}
            onSelect={selectDynastyPeriod}
            label={t.periods}
            color={dynasty.color}
          />
        )}

        {view === 'cn' && (
          <main className="stage">
            <div className="stage__left">
              <HistoricalMap
                dynasty={dynastyView}
                total={dynasties.length}
                index={index}
                covered={covered}
                regionInfo={regionInfo}
                prevTerritory={prevTerritory}
                campaign={campaign}
                battleFocus={battleFocus}
                onBattle={focusBattle}
              />
              <CompareStrip dynasties={compareItems} activeId={activeId} onSelect={select} />
            </div>
            <DetailPanel
              dynasty={dynastyView}
              covered={covered}
              regions={regionInfo.groups.map((g) => g.name)}
              expandAll={expandAll}
              openMap={openMap}
              onToggleSection={toggleSection}
              onExpandAll={() => setExpandAll((v) => !v)}
              panelRef={panelRef}
              period={activePeriod}
              areaDelta={areaDelta}
              battleFocus={battleFocus}
            />
          </main>
        )}

        {view === 'world' && (
          <main className="stage stage--world">
            <div className="stage__left">
              <WorldMap
                dynasty={dynastyView}
                period={worldView}
                activeRegion={activeRegion}
                onSelectRegion={setActiveRegion}
              />
              <div className="cn-brief">
                <div className="cn-brief__head">
                  <span className="cn-brief__label">{t.worldChinaNow}</span>
                  <h3>
                    {dynastyView.name}
                    <em>{dynastyView.years}</em>
                  </h3>
                </div>
                <p className="cn-brief__tagline">{dynastyView.tagline}</p>
                <div className="cn-brief__stats">
                  <span>
                    <em>{t.areaLong(dynastyView.area)}</em>
                  </span>
                  <span>
                    <em>{dynastyView.capital}</em> {t.capital}
                  </span>
                  <span>
                    <em>{dynastyView.poets.length}</em> {en ? 'poets' : '位代表诗人'}
                  </span>
                </div>
                <button type="button" className="ghost-btn" onClick={() => changeView('cn')}>
                  {t.backToChina}
                </button>
              </div>
              <WorldCompare period={worldView} />
            </div>
            <WorldPanel
              dynasty={dynastyView}
              period={worldView}
              activeRegion={activeRegion}
              onSelectRegion={setActiveRegion}
            />
          </main>
        )}

        {view === 'realm' && (
          <main className="stage stage--realm">
            <div className="stage__left">
              <RealmMap realm={realmView} period={realmPeriodView} />
              <div className="realm-note">
                <div className="realm-note__head">
                  <span className="realm-note__label">{t.realmDigest}</span>
                  <h3>
                    {realmView.full}
                    <em>{realmView.years}</em>
                  </h3>
                </div>
                <p>{realmView.note}</p>
                <div className="realm-note__stats">
                  <span>
                    <em>{realm.periods.length}</em> {en ? t.realmPeriods : '个时期'}
                  </span>
                  <span>
                    <em>{realmPeriodView.capital}</em> {t.capital}
                  </span>
                  <span>
                    <em>{t.areaSchematic(realmPeriod.area)}</em>
                  </span>
                </div>
              </div>
            </div>
            <RealmPanel
              realm={realmView}
              period={realmPeriodView}
              expandAll={expandAll}
              openMap={openMap}
              onToggleSection={toggleSection}
              onExpandAll={() => setExpandAll((v) => !v)}
              onJumpChina={jumpChina}
              panelRef={panelRef}
            />
          </main>
        )}

        {view === 'war' && (
          <WarfareView
            dynastyId={activeId}
            warId={warId}
            artId={artId}
            onSelectWar={selectWar}
            onSelectArt={selectArt}
            onJumpChina={jumpChina}
          />
        )}

        {view === 'econ' && (
          <EconomyView
            eraId={econEraId}
            tab={econTab}
            focusId={econFocusId}
            onSelectEra={selectEraById}
            onSelectTab={selectEconTab}
            onFocus={focusEcon}
            onJumpChina={jumpChina}
          />
        )}

        <footer className="foot">
          <p>{t.footerNote}</p>
          <p className="foot__meta">{t.footerMeta}</p>
        </footer>
      </div>
    </LangProvider>
  );
}

// 列国志时间轴的英文期名
function realmPeriodViewName(realm, periodId) {
  const e = realmEnPeriod(realm.id, periodId);
  return e?.name || realm.periods.find((p) => p.id === periodId)?.name || '';
}
