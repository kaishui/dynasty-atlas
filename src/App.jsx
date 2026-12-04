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
import { UI } from './i18n/ui.js';
import { LangProvider } from './i18n/LangContext.jsx';
import { enDynasty, enPeriod, enRealm, enWorld, dynastyEn, realmEnPeriod, enYears } from './i18n/en/index.js';
import Timeline from './components/Timeline.jsx';
import HistoricalMap from './components/HistoricalMap.jsx';
import DetailPanel from './components/DetailPanel.jsx';
import CompareStrip from './components/CompareStrip.jsx';
import WorldMap from './components/WorldMap.jsx';
import WorldPanel from './components/WorldPanel.jsx';
import WorldCompare from './components/WorldCompare.jsx';
import RealmBar from './components/RealmBar.jsx';
import RealmMap from './components/RealmMap.jsx';
import RealmPanel from './components/RealmPanel.jsx';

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
  const [lang, setLangState] = useState(readLang);
  const panelRef = useRef(null);

  const t = UI[lang] || UI.zh;

  useEffect(() => {
    const hash =
      view === 'realm'
        ? `#realm/${realmId}/${periodId}`
        : view === 'world'
          ? `#world/${activeId}`
          : `#${activeId}`;
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${lang === 'en' ? '?lang=en' : ''}${hash}`
    );
  }, [activeId, view, realmId, periodId, lang]);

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

  // ---- 英文视图（缺英译的字段自动回退中文） ----
  const en = lang === 'en';
  const dynastyView = en ? enDynasty(dynasty, dynastyEn(dynasty.id)) : dynasty;
  const worldView = en ? enWorld(period, dynasty.id) : period;
  const realmView = en ? enRealm(realm) : realm;
  const realmPeriodView = en
    ? enPeriod(realmPeriod, realmEnPeriod(realm.id, realmPeriod.id))
    : realmPeriod;

  const covered = useMemo(
    () => PROVINCES.filter((p) => inDynasty(p.center, dynasty)).map((p) => p.name),
    [dynasty]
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
    setOpenMap({});
    setActiveRegion(null);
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
  }, []);

  const jumpChina = useCallback((id) => {
    setActiveId(isDynasty(id) ? id : 'tang');
    setView('cn');
    setOpenMap({});
  }, []);

  const step = useCallback(
    (delta) => {
      if (view === 'realm') {
        const next = (periodIndex + delta + realm.periods.length) % realm.periods.length;
        selectPeriod(realm.periods[next].id);
        return;
      }
      const next = (index + delta + dynasties.length) % dynasties.length;
      select(dynasties[next].id);
    },
    [view, periodIndex, realm, index, select, selectPeriod]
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
      <div className={`app ${view === 'world' ? 'is-world' : ''} ${view === 'realm' ? 'is-realm' : ''} ${en ? 'is-en' : ''}`}>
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
            {view === 'realm' ? (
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
            {['cn', 'world', 'realm'].map((key) => (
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
          onSelect={view === 'realm' ? selectPeriod : select}
          label={t.timeline}
        />

        {view === 'cn' && (
          <main className="stage">
            <div className="stage__left">
              <HistoricalMap
                dynasty={dynastyView}
                total={dynasties.length}
                index={index}
                covered={covered}
                regionInfo={regionInfo}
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
                    <em>{dynasty.area}</em> {t.areaUnitLong}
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
                    <em>{realmPeriod.area}</em> {t.areaUnitSchematic}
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
