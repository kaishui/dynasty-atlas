import React, { useEffect, useRef, useState } from 'react';
import { WW, WH, WORLD_LAND } from '../data/world.js';
import { LAND_HI } from '../data/worldLandHi.js';
import { projectWorld, makeViewBox } from '../data/worldGeo.js';
import { useI18n } from '../i18n/LangContext.jsx';

const ringPath = (ring) =>
  `M${ring.map((p) => projectWorld(p).map((n) => n.toFixed(1)).join(',')).join('L')}Z`;

// 按每期疆域与地点自动取景；过小的范围给一个最小跨度，避免无限放大
function periodBounds(period, realm) {
  if (period.region) return period.region;
  if (realm.fixedRegion) return realm.region;
  const pts = [];
  (period.extent || []).forEach((ring) => ring.forEach((p) => pts.push(p)));
  period.places.forEach((p) =>
    pts.push([p.lon ?? period.capitalCoord[0], p.lat ?? period.capitalCoord[1]])
  );
  if (!pts.length) return realm.region;

  const lo0 = Math.min(...pts.map((p) => p[0]));
  const lo1 = Math.max(...pts.map((p) => p[0]));
  const la0 = Math.min(...pts.map((p) => p[1]));
  const la1 = Math.max(...pts.map((p) => p[1]));

  const cLon = (lo0 + lo1) / 2;
  const cLat = (la0 + la1) / 2;
  const spanLon = Math.max(lo1 - lo0, 16) * 1.12;
  const spanLat = Math.max(la1 - la0, 12) * 1.16;

  return [
    Math.max(cLon - spanLon / 2, realm.region[0]),
    Math.max(cLat - spanLat / 2, realm.region[1]),
    Math.min(cLon + spanLon / 2, realm.region[2]),
    Math.min(cLat + spanLat / 2, realm.region[3]),
  ];
}

export default function RealmMap({ realm, period }) {
  const { lang, t } = useI18n();
  const frameRef = useRef(null);
  const [admin, setAdmin] = useState(null);
  const [showAdmin, setShowAdmin] = useState(true);

  // 现代州／省级行政界线：体积较大，进列国志时才异步加载
  useEffect(() => {
    let alive = true;
    import('../data/adminLines.js')
      .then((m) => {
        if (alive) setAdmin(m.ADMIN_LINES);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const bbox = periodBounds(period, realm);
  const vb = makeViewBox(bbox, realm.aspect || 1.5);
  const u = vb.w / 760;
  const px = (n) => n * u;

  const [lon0, lat0, lon1, lat1] = bbox;
  const lonLines = [];
  for (let lon = Math.ceil(lon0 / 10) * 10; lon < lon1; lon += 10) lonLines.push(lon);
  const latLines = [];
  for (let lat = Math.ceil(lat0 / 10) * 10; lat < lat1; lat += 10) latLines.push(lat);

  // 窄屏时横向可滑动，初始定位到都城附近
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const [cx] = projectWorld(period.capitalCoord);
    const align = () => {
      if (el.scrollWidth <= el.clientWidth + 4) return;
      const ratio = (cx - vb.x) / vb.w;
      el.scrollLeft = Math.max(0, ratio * el.scrollWidth - el.clientWidth * 0.45);
    };
    align();
    const timer = setTimeout(align, 150);
    return () => clearTimeout(timer);
  }, [realm.id, period.id, vb.x, vb.w, period.capitalCoord]);

  // 索引小图先占位，标签不得压到它
  const insetW = px(104);
  const insetH = (insetW * WH) / WW;
  const insetX = vb.x + vb.w - insetW - px(12);
  const insetY = vb.y + vb.h - insetH - px(12);

  const hit = (a, b, g) =>
    a.l < b.r + g && a.r > b.l - g && a.t < b.b + g && a.b > b.t - g;

  // 邻邦标签：夹取到画框内，若压到索引小图则平移换位
  const placed = [{ l: insetX, r: insetX + insetW, t: insetY, b: insetY + insetH }];
  const nbMarks = period.neighbors.map((n) => {
    const [rawX, rawY] = projectWorld([n.lon, n.lat]);
    const w = n.name.length * px(11.4);
    const box = (cx, cy) => ({ l: cx - w / 2, r: cx + w / 2, t: cy - px(9), b: cy + px(4) });
    const fit = (cx) =>
      Math.min(Math.max(cx, vb.x + w / 2 + px(14)), vb.x + vb.w - w / 2 - px(14));
    const y0 = Math.min(Math.max(rawY, vb.y + px(22)), vb.y + vb.h - px(12));

    // 候选位：先原位，再左右平移，再逐级上移（索引小图在右下角，需让开）
    const tries = [];
    for (const dy of [0, -16, -32, -50, -70, -92]) {
      for (const mx of [0, -1, 1, -1.9, 1.9]) {
        tries.push([fit(rawX + mx * w), y0 + px(dy)]);
      }
    }
    const pick =
      tries.find(([cx, cy]) => !placed.some((b) => hit(box(cx, cy), b, px(3)))) || tries[0];

    const [x, y] = pick;
    placed.push(box(x, y));
    return { ...n, x, y };
  });

  // 地点标签：先试默认位置，再换行、换边，取第一个不压字且在框内的位置
  const marks = period.places.map((p) => {
    const [x, y] = projectWorld([
      p.lon ?? period.capitalCoord[0],
      p.lat ?? period.capitalCoord[1],
    ]);
    const w = p.name.length * px(12.6) + px(4);
    const baseDy = p.dy != null ? px(p.dy) : px(3);
    const dys = [baseDy, -px(15), px(15), -px(30), px(30), -px(46), px(46), -px(64), px(64)];

    const cands = [];
    for (const dy of dys) {
      if (p.anchor) {
        const dx = p.dx != null ? px(p.dx) : p.anchor === 'end' ? -px(9) : px(9);
        const left = p.anchor === 'end' ? x + dx - w : x + dx;
        cands.push({ dy, dx, anchor: p.anchor, left, right: left + w });
      } else {
        for (const end of [false, true]) {
          const dx = end ? -px(9) : px(9);
          const left = end ? x + dx - w : x + dx;
          cands.push({ dy, dx, anchor: end ? 'end' : 'start', left, right: left + w });
        }
      }
    }

    const inFrame = (c) =>
      c.left >= vb.x + px(3) &&
      c.right <= vb.x + vb.w - px(3) &&
      y + c.dy - px(8) >= vb.y + px(2) &&
      y + c.dy + px(4) <= vb.y + vb.h - px(3);
    const free = (c) =>
      !placed.some(
        (b) =>
          c.left < b.r + px(4) &&
          c.right > b.l - px(4) &&
          y + c.dy - px(9) < b.b + px(3) &&
          y + c.dy + px(4) > b.t - px(3)
      );

    const chosen =
      cands.find((c) => inFrame(c) && free(c)) ||
      cands.find((c) => inFrame(c)) ||
      cands.find((c) => free(c)) ||
      cands[0];

    placed.push({
      l: chosen.left,
      r: chosen.right,
      t: y + chosen.dy - px(9),
      b: y + chosen.dy + px(4),
    });
    return { ...p, x, y, ...chosen };
  });

  const territory = (period.extent || []).map(ringPath).join(' ');

  const insetS = insetW / WW;

  return (
    <div className="map-frame realm-frame" ref={frameRef}>
      <svg
        viewBox={`${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`}
        className="map-svg realm-svg"
        style={{ '--halo': `${px(3.4)}px`, '--halo-nb': `${px(2.8)}px` }}
        role="img"
        aria-label={`${realm.name}·${period.full}疆域示意图`}
      >
        <defs>
          <linearGradient id="rsea" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#dce9e8" />
            <stop offset="100%" stopColor="#c9dcda" />
          </linearGradient>
          <linearGradient id="rland" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#f5eedf" />
            <stop offset="100%" stopColor="#e9ddc6" />
          </linearGradient>
          <clipPath id="rlandClip">
            {LAND_HI.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </clipPath>
        </defs>

        <rect x="0" y="0" width={WW} height={WH} fill="url(#rsea)" />

        {/* 经纬网 */}
        <g className="rgraticule">
          {lonLines.map((lon) => {
            const [x] = projectWorld([lon, 0]);
            return <line key={`lo-${lon}`} x1={x} y1="0" x2={x} y2={WH} strokeWidth={px(0.7)} />;
          })}
          {latLines.map((lat) => {
            const [, y] = projectWorld([0, lat]);
            return (
              <line
                key={`la-${lat}`}
                x1="0"
                y1={y}
                x2={WW}
                y2={y}
                strokeWidth={lat === 0 ? px(0.95) : px(0.7)}
                className={lat === 0 ? 'is-eq' : ''}
              />
            );
          })}
        </g>

        {/* 陆块 */}
        <g className="rland">
          {LAND_HI.map((d, i) => (
            <path key={i} d={d} fill="url(#rland)" stroke="#b8a684" strokeWidth={px(1.05)} />
          ))}
        </g>


        {/* 疆域：填充与界线都裁在陆块上 */}
        {territory && (
          <g className="rterritory" clipPath="url(#rlandClip)">
            <path d={territory} fill={realm.color} fillOpacity="0.26" stroke="none" />
            <path
              d={territory}
              fill="none"
              stroke={realm.color}
              strokeWidth={px(1.9)}
              strokeLinejoin="round"
              opacity="0.82"
            />
          </g>
        )}

        {/* 现代州／省界线：压在疆域色块之上，否则会被半透明填充盖淡 */}
        {showAdmin && admin && (
          <g className="radmin">
            {admin.map((d, i) => (
              <path key={i} d={d} strokeWidth={px(0.8)} />
            ))}
          </g>
        )}

        {/* 邻邦 */}
        <g className="rlabels">
          {nbMarks.map((n) => (
            <text key={n.name} x={n.x} y={n.y} textAnchor="middle" fontSize={px(11.4)} className="rlabel">
              {n.name}
            </text>
          ))}
        </g>

        {/* 地点 */}
        <g className="rmarks">
          {marks.map((m) => {
            const isCapital = m.type === 'capital';
            const isBattle = m.type === 'battle';
            return (
              <g key={m.name} className={`rmark rmark--${m.type || 'city'}`}>
                {isCapital && (
                  <>
                    <circle cx={m.x} cy={m.y} r={px(6.2)} fill="#fdf7e9" stroke={realm.color} strokeWidth={px(1.4)} />
                    <circle cx={m.x} cy={m.y} r={px(3)} fill={realm.color} />
                  </>
                )}
                {!isCapital && !isBattle && (
                  <circle cx={m.x} cy={m.y} r={px(2.7)} fill={realm.accent} stroke="#fdf7e9" strokeWidth={px(1)} />
                )}
                {isBattle && (
                  <g stroke="#9d2933" strokeWidth={px(1.7)} strokeLinecap="round">
                    <line x1={m.x - px(3.4)} y1={m.y - px(3.4)} x2={m.x + px(3.4)} y2={m.y + px(3.4)} />
                    <line x1={m.x - px(3.4)} y1={m.y + px(3.4)} x2={m.x + px(3.4)} y2={m.y - px(3.4)} />
                  </g>
                )}
                <text
                  x={m.x + m.dx}
                  y={m.y + m.dy}
                  textAnchor={m.anchor}
                  fontSize={px(isCapital ? 13.5 : 12.6)}
                  className={`rmark__label ${isCapital ? 'is-capital' : ''} ${isBattle ? 'is-battle' : ''}`}
                >
                  {m.name}
                </text>
              </g>
            );
          })}
        </g>

        {lang === 'en' && (
          <text
            x={vb.x + px(10)}
            y={vb.y + vb.h - px(9)}
            className="rmap-note"
            fontSize={px(9.6)}
          >
            {t.mapLabelsNote}
          </text>
        )}

        {/* 位置索引图 */}
        <g className="rinset" transform={`translate(${insetX} ${insetY}) scale(${insetS})`}>
          <rect x="0" y="0" width={WW} height={WH} fill="#e7eee9" stroke="#a99a7d" strokeWidth={px(0.9) / insetS} />
          {WORLD_LAND.map((d, i) => (
            <path key={i} d={d} fill="#d8ccb2" stroke="none" />
          ))}
          <rect x={vb.x} y={vb.y} width={vb.w} height={vb.h} fill="none" stroke="#9d2933" strokeWidth={px(1.2) / insetS} />
        </g>
      </svg>

      <div className="map-caption realm-caption">
        <span className="realm-caption__title">
          {realm.name} · {period.name}
          <em>{period.years}</em>
        </span>
        <span className="map-caption__text">{period.tagline}</span>
        <span className="realm-legend">
          ◎ {t.capital}　· {t.city}　× {t.battle}
        </span>
        <span className="world-caption__note">{showAdmin ? t.baseNoteAdmin : t.baseNote}</span>
        <span className="swipe-hint">{t.swipe}</span>
        <div className="map-switches">
          <button
            type="button"
            className={`map-switch ${showAdmin ? 'is-on' : ''}`}
            onClick={() => setShowAdmin((v) => !v)}
            aria-pressed={showAdmin}
          >
            <span className="map-switch__dot" />
            {t.adminSwitch}
          </button>
        </div>
      </div>
    </div>
  );
}
