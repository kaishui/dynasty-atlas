import React from 'react';
import {
  W, H, project, toPath, toPolyline,
  coastline, islands, rivers, graticule,
} from '../data/geo.js';

// 东亚大陆底图（示意）
const LAND = [
  [135, 48.5], [132, 50], [128, 51], [124, 50], [120, 49], [116, 48],
  [112, 47], [108, 46], [104, 45], [100, 44], [96, 43], [92, 42],
  [88, 41], [84, 40], [80, 39], [76, 38], [72, 37], [70, 34],
  [70, 31], [72, 29], [75, 27], [79, 25], [83, 22], [87, 21],
  [91, 22], [95, 23], [99, 22], [103, 21], [105, 20], [105, 18.6],
  ...coastline.slice().reverse(),
];

// 加深主色，用作疆域描边，保证边界清晰
function darken(hex, amt = 0.35) {
  const n = hex.replace('#', '');
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  const f = (v) => Math.max(0, Math.round(v * (1 - amt)));
  return `rgb(${f(r)}, ${f(g)}, ${f(b)})`;
}

function Place({ place, color }) {
  const [x, y] = project([place.lon, place.lat]);
  const isCapital = place.type === 'capital';
  const isBattle = place.type === 'battle';
  const anchor = place.anchor || (x > W - 120 ? 'end' : 'start');
  const dx = place.dx ?? (anchor === 'end' ? -12 : 12);
  const dy = place.dy ?? 4;

  return (
    <g className="place">
      {isCapital && (
        <>
          <circle cx={x} cy={y} r={9} fill={color} opacity="0.14" />
          <circle cx={x} cy={y} r={5.4} fill="#fffaf0" stroke={color} strokeWidth="2" />
          <circle cx={x} cy={y} r={2} fill={color} />
        </>
      )}
      {place.type === 'city' && (
        <>
          <circle cx={x} cy={y} r={3.2} fill="#fffaf0" stroke="#6b5a3e" strokeWidth="1.3" />
        </>
      )}
      {isBattle && (
        <g stroke="#8c2f1f" strokeWidth="1.5" strokeLinecap="round">
          <line x1={x - 4} y1={y - 4} x2={x + 4} y2={y + 4} />
          <line x1={x + 4} y1={y - 4} x2={x - 4} y2={y + 4} />
        </g>
      )}
      <text
        x={x + dx}
        y={y + dy}
        textAnchor={anchor}
        className={isCapital ? 'map-label map-label--capital' : isBattle ? 'map-label map-label--battle' : 'map-label'}
      >
        {place.name}
      </text>
    </g>
  );
}

export default function HistoricalMap({ dynasty, total, index }) {
  const [capX, capY] = project(dynasty.capitalCoord);
  const territoryPath = dynasty.territory.map(toPath).join(' ');

  return (
    <div className="map-frame">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="map-svg"
        role="img"
        aria-label={`${dynasty.full}疆域示意图`}
      >
        <defs>
          <linearGradient id="sea" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#d3e2df" />
            <stop offset="100%" stopColor="#b7cccb" />
          </linearGradient>
          <linearGradient id="landGrad" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#f6f0e1" />
            <stop offset="100%" stopColor="#e9dfc9" />
          </linearGradient>
          <linearGradient id="terrGrad" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor={dynasty.color} stopOpacity="0.72" />
            <stop offset="100%" stopColor={dynasty.color} stopOpacity="0.56" />
          </linearGradient>
          <pattern id="hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="6" stroke={dynasty.color} strokeWidth="1" opacity="0.18" />
          </pattern>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        {/* 海洋 */}
        <rect width={W} height={H} fill="url(#sea)" />

        {/* 经纬网 */}
        <g className="graticule">
          {graticule.lons.map((lon) => {
            const [x] = project([lon, 30]);
            return (
              <g key={`lon-${lon}`}>
                <line x1={x} y1="0" x2={x} y2={H} />
                <text x={x} y={H - 8} textAnchor="middle">{lon}°E</text>
              </g>
            );
          })}
          {graticule.lats.map((lat) => {
            const [, y] = project([100, lat]);
            return (
              <g key={`lat-${lat}`}>
                <line x1="0" y1={y} x2={W} y2={y} />
                <text x="8" y={y - 5}>{lat}°N</text>
              </g>
            );
          })}
        </g>

        {/* 北回归线 */}
        <g className="tropic">
          <line x1="0" y1={project([100, graticule.tropic])[1]} x2={W} y2={project([100, graticule.tropic])[1]} />
          <text x={W - 10} y={project([100, graticule.tropic])[1] - 6} textAnchor="end">
            北回归线 23.5°N
          </text>
        </g>

        {/* 陆地底色 */}
        <path d={toPath(LAND)} fill="url(#landGrad)" stroke="#c0ad88" strokeWidth="0.9" />

        {/* 疆域：合并为单一路径，重叠区不会加深 */}
        <g key={dynasty.id} className="territory-group">
          <path
            d={territoryPath}
            fill="url(#terrGrad)"
            stroke={darken(dynasty.color, 0.3)}
            strokeWidth="2"
            strokeLinejoin="round"
            className="territory"
          />
          <path d={territoryPath} fill="url(#hatch)" stroke="none" />
        </g>

        {/* 水系（压在疆域之上，便于读出地形） */}
        <g className="rivers">
          {Object.values(rivers).map((line, i) => (
            <path key={i} d={toPolyline(line)} fill="none" />
          ))}
        </g>

        {/* 海岸线强调 */}
        <path d={toPolyline(coastline)} fill="none" className="coastline" />

        {/* 岛屿 */}
        {Object.entries(islands).map(([key, ring]) => (
          <path key={key} d={toPath(ring)} className="island" />
        ))}

        {/* 都城光晕 */}
        <circle cx={capX} cy={capY} r="26" fill={dynasty.color} opacity="0.12" filter="url(#soft)" className="pulse" />

        {/* 邻族标注 */}
        <g className="neighbors">
          {dynasty.neighbors.map((n) => {
            const [px, y] = project([n.lon, n.lat]);
            const x = Math.min(Math.max(px, 44), W - 44);
            return (
              <text key={n.name} x={x} y={y} textAnchor="middle">
                {n.name}
              </text>
            );
          })}
        </g>

        {/* 地点 */}
        <g className="places">
          {dynasty.places.map((p) => (
            <Place
              key={p.name}
              color={dynasty.color}
              place={{ ...p, lon: p.lon ?? dynasty.capitalCoord[0], lat: p.lat ?? dynasty.capitalCoord[1] }}
            />
          ))}
        </g>

        {/* 指北针 */}
        <g className="compass" transform={`translate(${W - 62}, 62)`}>
          <circle r="22" />
          <path d="M0,-19 L6,4 L0,-2 L-6,4 Z" />
          <text y="-26" textAnchor="middle">北</text>
        </g>

        {/* 图名条 */}
        <g className="cartouche" transform="translate(26, 26)">
          <rect x="0" y="0" width={(dynasty.full.length * 15) + 74} height="46" rx="2" />
          <text x="14" y="30" className="cartouche__name">{dynasty.full}</text>
          <text x={(dynasty.full.length * 15) + 26} y="30" className="cartouche__year">{dynasty.years}</text>
        </g>

        {/* 图例 */}
        <g className="legend" transform={`translate(26, ${H - 96})`}>
          <rect x="0" y="0" width="196" height="70" rx="2" />
          <rect x="12" y="14" width="18" height="12" fill={dynasty.color} fillOpacity="0.45" stroke={dynasty.color} />
          <text x="38" y="24">疆域范围（示意）</text>
          <circle cx="21" cy="41" r="4.6" fill="#fffaf0" stroke={dynasty.color} strokeWidth="2" />
          <text x="38" y="45">都城</text>
          <g stroke="#8c2f1f" strokeWidth="1.5">
            <line x1="16" y1="54" x2="24" y2="62" />
            <line x1="24" y1="54" x2="16" y2="62" />
          </g>
          <text x="38" y="63">重要战场</text>
        </g>

        <text x={W - 14} y={H - 12} textAnchor="end" className="watermark">
          历史示意图 · 非精确边界 · 仅供文化教育参考
        </text>
      </svg>

      <div className="map-caption">
        <span className="map-caption__index">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span className="map-caption__text">{dynasty.tagline}</span>
      </div>
    </div>
  );
}
