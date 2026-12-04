import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { dynasties } from './data/dynasties.js';
import { PROVINCES } from './data/provinces.js';
import { inDynasty } from './data/geoUtils.js';
import { REGIONS, REGION_COLORS, REGION_LABEL_AT } from './data/regions.js';
import { WORLD_PERIODS } from './data/worldHistory.js';
import Timeline from './components/Timeline.jsx';
import HistoricalMap from './components/HistoricalMap.jsx';
import DetailPanel from './components/DetailPanel.jsx';
import CompareStrip from './components/CompareStrip.jsx';
import WorldMap from './components/WorldMap.jsx';
import WorldPanel from './components/WorldPanel.jsx';
import WorldCompare from './components/WorldCompare.jsx';

const isDynasty = (id) => dynasties.some((d) => d.id === id);

function parseHash() {
  const h = decodeURIComponent(window.location.hash.replace('#', ''));
  if (h.startsWith('world/')) {
    const id = h.slice(6);
    return { view: 'world', id: isDynasty(id) ? id : 'tang' };
  }
  return { view: 'cn', id: isDynasty(h) ? h : 'tang' };
}

export default function App() {
  const initial = parseHash();
  const [view, setView] = useState(initial.view);
  const [activeId, setActiveId] = useState(initial.id);
  const [expandAll, setExpandAll] = useState(false);
  const [openMap, setOpenMap] = useState({});
  const [activeRegion, setActiveRegion] = useState(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const hash = view === 'world' ? `#world/${activeId}` : `#${activeId}`;
    window.history.replaceState(null, '', hash);
  }, [activeId, view]);

  useEffect(() => {
    const onHash = () => {
      const next = parseHash();
      setView(next.view);
      setActiveId(next.id);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const index = dynasties.findIndex((d) => d.id === activeId);
  const dynasty = dynasties[index];
  const period = WORLD_PERIODS[dynasty.id];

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

  const changeView = useCallback((next) => {
    setView(next);
    setActiveRegion(null);
  }, []);

  const step = useCallback(
    (delta) => {
      const next = (index + delta + dynasties.length) % dynasties.length;
      select(dynasties[next].id);
    },
    [index, select]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  const toggleSection = (key) =>
    setOpenMap((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className={`app ${view === 'world' ? 'is-world' : ''}`}>
      <header className="masthead">
        <div className="masthead__left">
          <div className="seal" aria-hidden="true">
            <span>史</span>
            <span>图</span>
          </div>
          <div>
            <h1>中华朝代疆域图志</h1>
            <p className="masthead__sub">
              以地图为经，以诗、商、战为纬 · 十个历史时期的横向对照
            </p>
          </div>
        </div>
        <div className="masthead__right">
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
        </div>
        <p className="modebar__hint">
          {view === 'cn'
            ? '疆域范围 · 今日省区 · 古区划 · 诗人 · 商业 · 战事'
            : '同一时期，其他文明在做什么 —— 世界地图 · 区域大事 · 中西对照年表'}
        </p>
      </div>

      <Timeline dynasties={dynasties} activeId={activeId} onSelect={select} />

      {view === 'cn' ? (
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
      ) : (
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

      <footer className="foot">
        <p>
          本页所有地图均为<strong>教学示意</strong>：当代省界取自公开的行政区划边界数据，历史疆域按大致范围手绘，
          用于呈现各时期的控制区域、相对位置与今日省区的对应关系，<strong>不构成精确边界主张，不作为任何测绘或领土依据</strong>。
          中国国界与领土范围以国家发布的<strong>标准地图</strong>为准；南海诸岛见右下角插图。世界底图仅绘陆块轮廓，不含国界线。
        </p>
        <p className="foot__meta">
          数据整理：时代特征 · 代表诗人 · 商业模式 · 重大战事 · 同期世界｜技术：React + SVG 手绘投影｜
          键盘 ← → 可切换朝代
        </p>
      </footer>
    </div>
  );
}
