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
  const panelRef = useRef(null);

  useEffect(() => {
    const hash =
      view === 'realm'
        ? `#realm/${realmId}/${periodId}`
        : view === 'world'
          ? `#world/${activeId}`
          : `#${activeId}`;
    window.history.replaceState(null, '', hash);
  }, [activeId, view, realmId, periodId]);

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
      ? realm.periods.map((p) => ({ id: p.id, name: p.name, years: p.years, color: realm.color }))
      : dynasties;

  return (
    <div className={`app ${view === 'world' ? 'is-world' : ''} ${view === 'realm' ? 'is-realm' : ''}`}>
      <header className="masthead">
        <div className="masthead__left">
          <div className="seal" aria-hidden="true">
            <span>史</span>
            <span>图</span>
          </div>
          <div>
            <h1>中华朝代疆域图志</h1>
            <p className="masthead__sub">
              以地图为经，以诗、商、战为纬 · 中国疆域 · 同期世界 · 列国别史
            </p>
          </div>
        </div>
        <div className="masthead__right">
          {view === 'realm' ? (
            <>
              <div className="masthead__stat">
                <span>{REALMS.length}</span>
                <em>列国分卷</em>
              </div>
              <div className="masthead__stat">
                <span>{REALM_PERIOD_TOTAL}</span>
                <em>历史时期</em>
              </div>
              <div className="masthead__stat">
                <span>{realm.periods.length}</span>
                <em>本卷时期</em>
              </div>
            </>
          ) : (
            <>
              <div className="masthead__stat">
                <span>10</span>
                <em>历史时期</em>
              </div>
              <div className="masthead__stat">
                <span>前1046</span>
                <em>起于西周</em>
              </div>
              <div className="masthead__stat">
                <span>1912</span>
                <em>止于清帝退位</em>
              </div>
            </>
          )}
        </div>
      </header>

      <div className="modebar">
        <div className="modebar__tabs" role="tablist" aria-label="视图模式">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'cn'}
            className={`modebar__tab ${view === 'cn' ? 'is-on' : ''}`}
            onClick={() => changeView('cn')}
          >
            <span className="modebar__glyph">舆</span>
            中国疆域
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'world'}
            className={`modebar__tab ${view === 'world' ? 'is-on' : ''}`}
            onClick={() => changeView('world')}
          >
            <span className="modebar__glyph">寰</span>
            同期世界
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'realm'}
            className={`modebar__tab ${view === 'realm' ? 'is-on' : ''}`}
            onClick={() => changeView('realm')}
          >
            <span className="modebar__glyph">邦</span>
            列国志
          </button>
        </div>
        <p className="modebar__hint">
          {view === 'cn'
            ? '疆域范围 · 今日省区 · 古区划 · 诗人 · 商业 · 战事'
            : view === 'world'
              ? '同一时期，其他文明在做什么 —— 世界地图 · 区域大事 · 中西对照年表'
              : '分卷细读他国：疆域 · 制度 · 文人与思想 · 商业 · 战事'}
        </p>
      </div>

      {view === 'realm' && <RealmBar realms={REALMS} activeId={realm.id} onSelect={selectRealm} />}

      <Timeline items={timelineItems} activeId={view === 'realm' ? realmPeriod.id : activeId} onSelect={view === 'realm' ? selectPeriod : select} />

      {view === 'cn' && (
        <main className="stage">
          <div className="stage__left">
            <HistoricalMap
              dynasty={dynasty}
              total={dynasties.length}
              index={index}
              covered={covered}
              regionInfo={regionInfo}
            />
            <CompareStrip dynasties={dynasties} activeId={activeId} onSelect={select} />
          </div>
          <DetailPanel
            dynasty={dynasty}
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
              dynasty={dynasty}
              period={period}
              activeRegion={activeRegion}
              onSelectRegion={setActiveRegion}
            />
            <div className="cn-brief">
              <div className="cn-brief__head">
                <span className="cn-brief__label">同一时刻的中国</span>
                <h3>
                  {dynasty.name}
                  <em>{dynasty.years}</em>
                </h3>
              </div>
              <p className="cn-brief__tagline">{dynasty.tagline}</p>
              <div className="cn-brief__stats">
                <span>
                  <em>{dynasty.area}</em> 万平方公里
                </span>
                <span>
                  <em>{dynasty.capital}</em> 都城
                </span>
                <span>
                  <em>{dynasty.poets.length}</em> 位代表诗人
                </span>
              </div>
              <button type="button" className="ghost-btn" onClick={() => changeView('cn')}>
                回到中国地图 →
              </button>
            </div>
            <WorldCompare period={period} />
          </div>
          <WorldPanel
            dynasty={dynasty}
            period={period}
            activeRegion={activeRegion}
            onSelectRegion={setActiveRegion}
          />
        </main>
      )}

      {view === 'realm' && (
        <main className="stage stage--realm">
          <div className="stage__left">
            <RealmMap realm={realm} period={realmPeriod} />
            <div className="realm-note">
              <div className="realm-note__head">
                <span className="realm-note__label">本卷提要</span>
                <h3>
                  {realm.full}
                  <em>{realm.years}</em>
                </h3>
              </div>
              <p>{realm.note}</p>
              <div className="realm-note__stats">
                <span>
                  <em>{realm.periods.length}</em> 个时期
                </span>
                <span>
                  <em>{realmPeriod.capital}</em> 都城
                </span>
                <span>
                  <em>{realmPeriod.area}</em> 万平方公里（示意）
                </span>
              </div>
            </div>
          </div>
          <RealmPanel
            realm={realm}
            period={realmPeriod}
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
        <p>
          本页所有地图均为<strong>教学示意</strong>：当代省界取自公开的行政区划边界数据，历史疆域按大致范围手绘，
          用于呈现各时期的控制区域、相对位置与今日省区的对应关系，<strong>不构成精确边界主张，不作为任何测绘或领土依据</strong>。
          中国国界与领土范围以国家发布的<strong>标准地图</strong>为准；南海诸岛见右下角插图。世界底图与列国疆域仅绘陆块轮廓与示意范围，不含国界线。
        </p>
        <p className="foot__meta">
          数据整理：时代特征 · 代表诗人 · 商业模式 · 重大战事 · 同期世界 · 列国别史｜技术：React + SVG 手绘投影｜
          键盘 ← → 可切换朝代或时期
        </p>
      </footer>
    </div>
  );
}
