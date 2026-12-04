import React, { useCallback, useEffect, useRef, useState } from 'react';
import { dynasties } from './data/dynasties.js';
import Timeline from './components/Timeline.jsx';
import HistoricalMap from './components/HistoricalMap.jsx';
import DetailPanel from './components/DetailPanel.jsx';
import CompareStrip from './components/CompareStrip.jsx';

export default function App() {
  const fromHash = () => {
    const h = decodeURIComponent(window.location.hash.replace('#', ''));
    return dynasties.some((d) => d.id === h) ? h : 'tang';
  };
  const [activeId, setActiveId] = useState(fromHash);
  const [expandAll, setExpandAll] = useState(false);
  const [openMap, setOpenMap] = useState({});
  const panelRef = useRef(null);

  useEffect(() => {
    window.history.replaceState(null, '', `#${activeId}`);
  }, [activeId]);

  useEffect(() => {
    const onHash = () => setActiveId(fromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const index = dynasties.findIndex((d) => d.id === activeId);
  const dynasty = dynasties[index];

  const select = useCallback(
    (id) => {
      setActiveId(id);
      setOpenMap({});
      if (panelRef.current) panelRef.current.scrollTop = 0;
    },
    []
  );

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
    <div className="app">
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

      <Timeline dynasties={dynasties} activeId={activeId} onSelect={select} />

      <main className="stage">
        <HistoricalMap dynasty={dynasty} total={dynasties.length} index={index} />
        <DetailPanel
          dynasty={dynasty}
          expandAll={expandAll}
          openMap={openMap}
          onToggleSection={toggleSection}
          onExpandAll={() => setExpandAll((v) => !v)}
          panelRef={panelRef}
        />
      </main>

      <CompareStrip dynasties={dynasties} activeId={activeId} onSelect={select} />

      <footer className="foot">
        <p>
          本页所有地图均为<strong>教学示意</strong>：疆域按历史地理大致范围手绘，用于呈现各时期的控制区域与相对位置关系，
          不构成精确边界主张，不作为任何地图测绘或领土依据。中国国界与领土范围以国家发布的<strong>标准地图</strong>为准。
        </p>
        <p className="foot__meta">
          数据整理：时代特征 · 代表诗人 · 商业模式 · 重大战事｜技术：React + SVG 手绘投影｜
          键盘 ← → 可切换朝代
        </p>
      </footer>
    </div>
  );
}
