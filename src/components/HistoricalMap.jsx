import React, { useEffect, useRef, useState } from 'react';
import {
  W, H, project, toPath, toPolyline,
  coastline, islands, rivers, graticule,
} from '../data/geo.js';
import { PROVINCES, SOUTH_SEA } from '../data/provinces.js';
import { EXTRA_PLACES } from '../data/extraPlaces.js';
import { MODERN_PLACE, MODERN_PLACE_EN, OLD_PLACE_EN } from '../data/placeModern.js';
import { useI18n } from '../i18n/LangContext.jsx';
import CampaignOverlay from './CampaignOverlay.jsx';
import CampaignBar from './CampaignBar.jsx';
import CampaignAnalysis from './CampaignAnalysis.jsx';
import { analysisOf } from '../data/campaignAnalysis.js';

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

function Place({ place, color, dim, modern, onBattle, active }) {
  const [x, y] = project([place.lon, place.lat]);
  const isCapital = place.type === 'capital';
  const isBattle = place.type === 'battle';
  const anchor = place.anchor || (x > W - 120 ? 'end' : 'start');
  const dx = place.dx ?? (anchor === 'end' ? -12 : 12);
  const dy = place.dy ?? 4;

  return (
    <g
      className={`place ${isBattle ? 'place--battle' : ''} ${active ? 'is-focus' : ''}`}
      onClick={isBattle && onBattle ? () => onBattle(place) : undefined}
      role={isBattle && onBattle ? 'button' : undefined}
      tabIndex={isBattle && onBattle ? 0 : undefined}
      onKeyDown={
        isBattle && onBattle
          ? (e) => (e.key === 'Enter' || e.key === ' ') && onBattle(place)
          : undefined
      }
    >
      {modern && <title>{`${place.name} · ${modern}`}</title>}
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
      {!dim && (
        <text
          x={x + dx}
          y={y + dy}
          textAnchor={anchor}
          className={isCapital ? 'map-label map-label--capital' : isBattle ? 'map-label map-label--battle' : 'map-label'}
        >
          {place.name}
        </text>
      )}
    </g>
  );
}

// 省会级小行政区只在悬停时显示名称，避免文字堆叠
const TINY = new Set(['北京市', '天津市', '上海市', '香港特别行政区', '澳门特别行政区']);

export default function HistoricalMap({
  dynasty,
  total,
  index,
  covered,
  regionInfo,
  prevTerritory,
  campaign,
  battleFocus,
  onBattle,
}) {
  const { lang, t } = useI18n();
  const en = lang === 'en';
  const [capX, capY] = project(dynasty.capitalCoord);
  const cartName = dynasty.periodName ? `${dynasty.name} · ${dynasty.periodName}` : dynasty.full;
  const territoryPath = dynasty.territory.map(toPath).join(' ');
  // 只把与本期不重合的环画成虚影，否则会在同一条边界上叠出"双线"
  const prevPath =
    prevTerritory && prevTerritory.length
      ? prevTerritory.filter((ring) => !dynasty.territory.includes(ring)).map(toPath).join(' ')
      : '';
  const [showProv, setShowProv] = useState(true);
  const [showRegion, setShowRegion] = useState(false);
  const [hover, setHover] = useState(null);
  const [camOn, setCamOn] = useState(false);
  const [camStep, setCamStep] = useState(0);
  const [camPlaying, setCamPlaying] = useState(false);
  const frameRef = useRef(null);

  // 换朝代／换分期时，推演自动收起
  useEffect(() => {
    setCamOn(false);
    setCamStep(0);
    setCamPlaying(false);
  }, [dynasty.id]);

  // 推演播放：每到一步停 2.4 秒，走完自动停
  useEffect(() => {
    if (!camOn || !campaign || !camPlaying) return;
    if (camStep >= campaign.steps.length - 1) {
      setCamPlaying(false);
      return;
    }
    const timer = setTimeout(() => setCamStep((i) => i + 1), 2400);
    return () => clearTimeout(timer);
  }, [camOn, camPlaying, camStep, campaign]);

  // 窄屏时地图可横向滑动，初始定位到都城附近，而不是停在西端
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const align = () => {
      if (el.scrollWidth <= el.clientWidth + 4) return;
      el.scrollLeft = Math.max(0, (capX / W) * el.scrollWidth - el.clientWidth * 0.45);
    };
    align();
    const timer = setTimeout(align, 150);
    return () => clearTimeout(timer);
  }, [dynasty.id, capX]);
  const coveredSet = new Set(covered);
  const provRegion = regionInfo?.provRegion || {};
  const regionGroups = regionInfo?.groups || [];

  // 合并本朝古城与补充古城，按名称去重
  const seen = new Set();
  const places = [...dynasty.places, ...(EXTRA_PLACES[dynasty.id] || [])].filter((p) => {
    if (seen.has(p.name)) return false;
    seen.add(p.name);
    return true;
  });

  // 城市标注占位，省名遇到城市名时让位，避免叠字
  const cityPts = places.map((p) =>
    project([p.lon ?? dynasty.capitalCoord[0], p.lat ?? dynasty.capitalCoord[1]])
  );
  const nearCity = (x, y) => cityPts.some(([cx, cy]) => Math.hypot(cx - x, cy - y) < 9);

  // 地点标签避让：邻近标签纵向错开，避免叠字；同时记录各自的文字外框
  const placedPlaces = (() => {
    const boxes = [];
    return places.map((p) => {
      const lon = p.lon ?? dynasty.capitalCoord[0];
      const lat = p.lat ?? dynasty.capitalCoord[1];
      const [x, y] = project([lon, lat]);
      const anchor = p.anchor || (x > W - 120 ? 'end' : 'start');
      const dx = p.dx ?? (anchor === 'end' ? -12 : 12);
      const w = p.name.length * (p.type === 'capital' ? 13 : 11) + 6;
      const left = anchor === 'end' ? x + dx - w : x + dx;
      const hit = (dy) =>
        boxes.some(
          (b) => left < b.r + 2 && left + w > b.l - 2 && y + dy - 10 < b.b + 1 && y + dy + 4 > b.t - 1
        );
      const baseDy = p.dy ?? 4;
      let dy = baseDy;
      for (const cand of [baseDy, baseDy + 13, baseDy - 13, baseDy + 26, baseDy - 26]) {
        dy = cand;
        if (!hit(dy)) break;
      }
      const box = { l: left, r: left + w, t: y + dy - 10, b: y + dy + 4 };
      boxes.push(box);
      return { ...p, lon, lat, dy, box, px: x, py: y };
    });
  })();

  // 古区划名：与城市文字、已放置的区划名求最小重叠位置，必要时纵向微移
  const placedLabels = [];
  const regionLabels = regionGroups.map((r) => {
    const [bx, by] = project(r.at);
    const w = r.name.length * 13 + 8;
    const l = bx - w / 2;
    const rr = bx + w / 2;
    const cost = (y) => {
      let sum = 0;
      for (const p of placedPlaces) {
        const ox = Math.min(rr, p.box.r + 3) - Math.max(l, p.box.l - 3);
        const oy = Math.min(y + 4, p.box.b + 2) - Math.max(y - 10, p.box.t - 2);
        if (ox > 0 && oy > 0) sum += ox * oy;
        if (Math.abs(p.px - bx) < 14 && Math.abs(p.py - y) < 12) sum += 260;
      }
      for (const [qx, qy, qw] of placedLabels) {
        const ox = Math.min(rr, qx + qw / 2 + 3) - Math.max(l, qx - qw / 2 - 3);
        const oy = Math.min(y + 4, qy + 6) - Math.max(y - 10, qy - 12);
        if (ox > 0 && oy > 0) sum += ox * oy * 1.4;
      }
      return sum;
    };
    let best = by;
    let bestCost = cost(by);
    for (const dy of [16, -16, 32, -32, 48, -48, 64]) {
      const c = cost(by + dy);
      if (c < bestCost - 0.5) { best = by + dy; bestCost = c; }
      if (bestCost === 0) break;
    }
    const x = Math.min(Math.max(bx, 40), W - 40);
    const finalY = Math.min(Math.max(best, 18), H - 18);
    placedLabels.push([x, finalY, w]);
    return { ...r, x, y: finalY, w };
  });

  // 古区划名优先：避让后仍压在一起的城市，隐去文字只留圆点
  const mutedCities = new Set(
    showRegion
      ? placedPlaces
          .filter((p) => p.type === 'city')
          .filter((p) =>
            regionLabels.some(
              (r) =>
                r.x - r.w / 2 < p.box.r + 1 &&
                r.x + r.w / 2 > p.box.l - 1 &&
                r.y - 10 < p.box.b &&
                r.y + 4 > p.box.t
            )
          )
          .map((p) => p.name)
      : []
  );

  return (
    <div className={`map-block ${camOn ? 'is-campaign' : ''}`}>
    <div className="map-frame" ref={frameRef}>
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
            <stop offset="0%" stopColor={dynasty.color} stopOpacity={showRegion ? 0.12 : 0.5} />
            <stop offset="100%" stopColor={dynasty.color} stopOpacity={showRegion ? 0.08 : 0.36} />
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
          <text x="8" y={project([100, graticule.tropic])[1] + 12} textAnchor="start">
            北回归线 23.5°N
          </text>
        </g>

        {/* 陆地底色 */}
        <path d={toPath(LAND)} fill="url(#landGrad)" stroke="#c0ad88" strokeWidth="0.9" />

        {/* 当代省界（古区划单独开启时也要渲染，作为着色底图） */}
        {(showProv || showRegion) && (
          <g className="provinces">
            {PROVINCES.map((p) => (
              <path
                key={p.name}
                d={p.d}
                fillRule="evenodd"
                className={`prov ${coveredSet.has(p.name) ? 'is-covered' : ''} ${showRegion && provRegion[p.name] ? 'is-region' : ''} ${hover && hover.name === p.name ? 'is-hover' : ''}`}
                style={
                  showRegion && provRegion[p.name]
                    ? {
                        fill: provRegion[p.name].color,
                        fillOpacity: hover && hover.name === p.name ? 0.62 : 0.4,
                      }
                    : undefined
                }
                onMouseEnter={() => setHover({ name: p.name, short: p.short, center: p.center })}
                onMouseLeave={() => setHover(null)}
                onClick={() =>
                  setHover((h) => (h && h.name === p.name ? null : { name: p.name, short: p.short, center: p.center }))
                }
              />
            ))}
          </g>
        )}

        {/* 上一期疆域：虚线虚影，用来读出这一期是扩张还是收缩 */}
        {prevPath && (
          <g className="territory-ghost">
            <path d={prevPath} fill="none" stroke="#fffaf0" strokeWidth="4" opacity="0.2" />
            <path
              d={prevPath}
              fill="none"
              stroke="#3f382e"
              strokeWidth="1.8"
              strokeDasharray="7 6"
              opacity="0.85"
            />
          </g>
        )}

        {/* 疆域：合并为单一路径，重叠区不会加深 */}
        <g key={dynasty.id} className="territory-group">
          <path
            d={territoryPath}
            fill="url(#terrGrad)"
            stroke={darken(dynasty.color, 0.3)}
            strokeWidth="2.2"
            strokeLinejoin="round"
            className="territory"
          />
          <path d={territoryPath} fill="url(#hatch)" stroke="none" opacity={showRegion ? 0.5 : 1} />
        </g>

        {/* 古区划名称：自动避开城市点与相邻区划名 */}
        {showRegion && (
          <g className="region-labels">
            {regionLabels.map((r) => (
              <text key={r.name} x={r.x} y={r.y} textAnchor="middle" style={{ fill: darken(r.color, 0.46) }}>
                {r.name}
              </text>
            ))}
          </g>
        )}

        {/* 当代省名 */}
        {showProv && !showRegion && (
          <g className="prov-labels">
            {PROVINCES.map((p) => {
              if (TINY.has(p.name)) return null;
              const [x, y] = project(p.center);
              if (nearCity(x, y)) return null;
              return (
                <text key={p.name} x={x} y={y - 13} textAnchor="middle" className={coveredSet.has(p.name) ? 'is-covered' : ''}>
                  {p.short}
                </text>
              );
            })}
          </g>
        )}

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
          {placedPlaces.map((p) => (
            <Place
              key={p.name}
              color={dynasty.color}
              dim={mutedCities.has(p.name)}
              place={p}
              modern={en && MODERN_PLACE_EN[p.name]
                ? `${OLD_PLACE_EN[p.name] || p.name} · ${MODERN_PLACE_EN[p.name]}`
                : en ? undefined : MODERN_PLACE[p.name]}
              onBattle={onBattle}
              active={battleFocus === p.name}
            />
          ))}
        </g>

        {/* 战争推演 */}
        {campaign && camOn && (
          <CampaignOverlay campaign={campaign} stepIndex={camStep} lang={lang} />
        )}

        {/* 指北针 */}
        <g className="compass" transform={`translate(${W - 62}, 62)`}>
          <circle r="22" />
          <path d="M0,-19 L6,4 L0,-2 L-6,4 Z" />
          <text y="-26" textAnchor="middle">北</text>
        </g>

        {/* 图名条 */}
        <g className="cartouche" transform="translate(26, 26)">
          <rect x="0" y="0" width={cartName.length * (en ? 14.5 : 16) + 74} height="46" rx="2" />
          <text x="14" y="30" className="cartouche__name">{cartName}</text>
          <text x={cartName.length * (en ? 14.5 : 16) + 26} y="30" className="cartouche__year">
            {dynasty.years}
          </text>
        </g>

        {/* 图例 */}
        <g className="legend" transform={`translate(26, ${H - 96})`}>
          <rect x="0" y="0" width="196" height="70" rx="2" />
          <rect x="12" y="14" width="18" height="12" fill={dynasty.color} fillOpacity="0.45" stroke={dynasty.color} />
          <text x="38" y="24">{t.legendTerritory}</text>
          <circle cx="21" cy="41" r="4.6" fill="#fffaf0" stroke={dynasty.color} strokeWidth="2" />
          <text x="38" y="45">{t.legendCapital}</text>
          <g stroke="#8c2f1f" strokeWidth="1.5">
            <line x1="16" y1="54" x2="24" y2="62" />
            <line x1="24" y1="54" x2="16" y2="62" />
          </g>
          <text x="38" y="63">{t.legendBattle}</text>
        </g>


        {/* 南海诸岛插图 */}
        <g className="south-sea" transform={`translate(${W - 156}, ${H - 206})`}>
          <rect className="south-sea__frame" x="0" y="0" width={SOUTH_SEA.width} height={SOUTH_SEA.height} rx="2" />
          <path d={SOUTH_SEA.path} className="south-sea__dash" />
          {SOUTH_SEA.islands.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.6" className="south-sea__island" />
          ))}
          <text x={SOUTH_SEA.width / 2} y={SOUTH_SEA.height - 8} textAnchor="middle" className="south-sea__label">
            南海诸岛
          </text>
        </g>
        {/* 悬停提示 */}
        {hover && (() => {
          const [hx, hy] = project(hover.center);
          const label = hover.name;
          const w = label.length * 11 + 16;
          const bx = Math.min(Math.max(hx - w / 2, 6), W - w - 6);
          return (
            <g className="prov-tip" pointerEvents="none">
              <rect x={bx} y={hy - 34} width={w} height="20" rx="2" />
              <text x={bx + w / 2} y={hy - 20} textAnchor="middle">
                {label}{provRegion[hover.name] ? ` · ${provRegion[hover.name].name}` : ''}
              </text>
            </g>
          );
        })()}


        <text x={W - 14} y={H - 24} textAnchor="end" className="watermark">
          {t.mapWatermark}
        </text>
      </svg>

      <div className="map-caption">
        <span className="map-caption__index">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span className="map-caption__text">{dynasty.tagline}</span>
        <span className="swipe-hint">← 左右滑动查看全图 →</span>
        <div className="map-switches">
          <button
            type="button"
            className={`map-switch ${showProv ? 'is-on' : ''}`}
            onClick={() => setShowProv((v) => !v)}
            aria-pressed={showProv}
          >
            <span className="map-switch__dot" />
            {t.provSwitch}
          </button>
          <button
            type="button"
            className={`map-switch ${showRegion ? 'is-on' : ''}`}
            onClick={() => {
              setShowRegion((v) => !v);
              if (!showRegion) setShowProv(true);
            }}
            aria-pressed={showRegion}
          >
            <span className="map-switch__dot" />
            {t.regionSwitch}
          </button>
          {campaign && (
            <button
              type="button"
              className={`map-switch ${camOn ? 'is-on' : ''}`}
              onClick={() => {
                setCamOn((v) => !v);
                setCamStep(0);
                setCamPlaying(false);
              }}
              aria-pressed={camOn}
              title={t.campaign.openHint}
            >
              <span className="map-switch__dot" />
              {t.campaign.open}
            </button>
          )}
        </div>
      </div>
    </div>

      {campaign && camOn && (
        <CampaignBar
          campaign={campaign}
          stepIndex={camStep}
          playing={camPlaying}
          onPlay={() => {
            setCamPlaying((v) => {
              const next = !v;
              if (next && camStep >= campaign.steps.length - 1) setCamStep(0);
              return next;
            });
          }}
          onStep={(d) =>
            setCamStep((i) => Math.min(campaign.steps.length - 1, Math.max(0, i + d)))
          }
          onJump={(i) => {
            setCamStep(i);
            setCamPlaying(false);
          }}
          onClose={() => {
            setCamOn(false);
            setCamPlaying(false);
          }}
        />
      )}

      {campaign && camOn && (
        <CampaignAnalysis campaign={campaign} analysis={analysisOf(dynasty.id)} stepIndex={camStep} />
      )}
    </div>
  );
}
