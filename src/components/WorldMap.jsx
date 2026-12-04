import React, { useEffect, useRef } from 'react';
import { WW, WH, WORLD_LAND } from '../data/world.js';
import { projectWorld } from '../data/worldGeo.js';
import { useI18n } from '../i18n/LangContext.jsx';

export { projectWorld };

const CHINA = [108.9, 34.3];

const LON_LINES = [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150];
const LAT_LINES = [60, 30, 0, -30];

export default function WorldMap({ dynasty, period, activeRegion, onSelectRegion }) {
  const { lang, t } = useI18n();
  const [cx, cy] = projectWorld(CHINA);
  const frameRef = useRef(null);

  // 窄屏时初始定位到中国附近，否则一进来只看到美洲
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const align = () => {
      if (el.scrollWidth <= el.clientWidth + 4) return;
      el.scrollLeft = Math.max(0, (cx / WW) * el.scrollWidth - el.clientWidth * 0.42);
    };
    align();
    const timer = setTimeout(align, 150);
    return () => clearTimeout(timer);
  }, [dynasty.id, cx]);

  // 标签避让：邻近标签纵向错开，避免欧洲、东亚一带叠字
  const placed = [];
  const marks = period.regions.map((r, i) => {
    const [x, y] = projectWorld([r.lon, r.lat]);
    const anchor = x > WW - 110 ? 'end' : 'start';
    const dx = anchor === 'end' ? -9 : 9;
    const w = r.name.length * 12.5 + 4;
    const left = anchor === 'end' ? x + dx - w : x + dx;
    const hit = (dy) =>
      placed.some((b) => left < b.r + 3 && left + w > b.l - 3 && y + dy - 10 < b.b + 2 && y + dy + 5 > b.t - 2);
    let dy = 0;
    for (const cand of [0, -15, 15, -30, 30]) {
      dy = cand;
      if (!hit(dy)) break;
    }
    placed.push({ l: left, r: left + w, t: y + dy - 10, b: y + dy + 5 });
    return { ...r, i, x, y, anchor, dx, dy };
  });

  return (
    <div className="map-frame world-frame" ref={frameRef}>
      <svg
        viewBox={`0 0 ${WW} ${WH}`}
        className="map-svg world-svg"
        role="img"
        aria-label={`${dynasty.full} — world map`}
      >
        <defs>
          <linearGradient id="wsea" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#dce9e8" />
            <stop offset="100%" stopColor="#cbdedd" />
          </linearGradient>
          <linearGradient id="wland" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#f4eddd" />
            <stop offset="100%" stopColor="#e8dcc4" />
          </linearGradient>
        </defs>

        <rect width={WW} height={WH} fill="url(#wsea)" />

        {/* 经纬网 */}
        <g className="wgraticule">
          {LON_LINES.map((lon) => {
            const [x] = projectWorld([lon, 0]);
            return <line key={`lo-${lon}`} x1={x} y1="0" x2={x} y2={WH} />;
          })}
          {LAT_LINES.map((lat) => {
            const [, y] = projectWorld([0, lat]);
            return <line key={`la-${lat}`} x1="0" y1={y} x2={WW} y2={y} className={lat === 0 ? 'is-eq' : ''} />;
          })}
        </g>

        {/* 陆块 */}
        <g className="wland">
          {WORLD_LAND.map((d, i) => (
            <path key={i} d={d} fill="url(#wland)" stroke="#b8a684" strokeWidth="1.2" />
          ))}
        </g>

        {/* 中国位置 */}
        <g className="wchina">
          <circle cx={cx} cy={cy} r="9" className="wchina__halo" />
          <circle cx={cx} cy={cy} r="4.6" className="wchina__dot" />
          <text x={cx} y={cy - 14} textAnchor="middle" className="wchina__label">
            {(lang === 'en' ? 'China' : '中国') + ' · ' + dynasty.name}
          </text>
        </g>

        {/* 各文明标记 */}
        <g className="wmarks">
          {marks.map((m) => (
            <g
              key={m.name}
              className={`wmark ${activeRegion === m.i ? 'is-active' : ''}`}
              onClick={() => onSelectRegion(m.i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion(m.i)}
            >
              <circle cx={m.x} cy={m.y} r="7.5" className="wmark__hit" />
              <circle cx={m.x} cy={m.y} r="4.2" className="wmark__dot" style={{ '--mc': m.accent }} />
              <line x1={m.x} y1={m.y} x2={m.x + m.dx * 0.72} y2={m.y + m.dy * 0.55} className="wmark__stem" />
              <text x={m.x + m.dx} y={m.y + m.dy + 3.5} textAnchor={m.anchor} className="wmark__label">
                {m.name}
              </text>
            </g>
          ))}
        </g>

        {/* 图名条 */}
        <g className="cartouche">
          <rect x="14" y="12" width="196" height="42" rx="2" />
          <text x="28" y="32" className="cartouche__title">
            {lang === 'en' ? `The world in the age of ${dynasty.name}` : `${dynasty.name} 时期的世界`}
          </text>
          <text x="28" y="46" className="cartouche__year">
            {period.era}
          </text>
        </g>

      </svg>
      <div className="map-caption world-caption">
        <span className="map-caption__text">{period.headline}</span>
        <span className="world-caption__note">{t.baseNote}</span>
        <span className="swipe-hint">{t.swipe}</span>
      </div>
    </div>
  );
}
