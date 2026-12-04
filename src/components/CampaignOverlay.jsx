import React from 'react';
import { project } from '../data/geo.js';

// 行军箭头：起止点之间画一条带弧度的曲线，终点加箭头
export function arcPath(a, b, bow = 0.16) {
  const [x1, y1] = project(a);
  const [x2, y2] = project(b);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = (x1 + x2) / 2 + nx * len * bow;
  const cy = (y1 + y2) / 2 + ny * len * bow;
  const f = (n) => Math.round(n * 10) / 10;
  return `M${f(x1)},${f(y1)} Q${f(cx)},${f(cy)} ${f(x2)},${f(y2)}`;
}

const STROKE = {
  advance: '#a32d2d',
  retreat: '#2f5d8a',
  flank: '#8a5a1f',
};

const HEAD = {
  advance: 'camHeadAdv',
  retreat: 'camHeadRet',
  flank: 'camHeadFlk',
};

export default function CampaignOverlay({ campaign, stepIndex, lang }) {
  if (!campaign) return null;
  const steps = campaign.steps.slice(0, stepIndex + 1);

  return (
    <g className="campaign">
      <defs>
        {Object.entries(STROKE).map(([kind, color]) => (
          <marker
            key={kind}
            id={HEAD[kind]}
            viewBox="0 0 8 8"
            refX="6.4"
            refY="4"
            markerWidth="6.4"
            markerHeight="6.4"
            orient="auto-start-reverse"
          >
            <path d="M0.6 0.8 L7.2 4 L0.6 7.2 Z" fill={color} />
          </marker>
        ))}
      </defs>

      {steps.map((s, si) =>
        (s.arrows || []).map((a, ai) => {
          const kind = a.kind || 'advance';
          const isCurrent = si === stepIndex;
          const [ex, ey] = project(a.to);
          return (
            <g key={`${si}-${ai}`}>
              <path
                d={arcPath(a.from, a.to, a.bow)}
                fill="none"
                stroke="#fffaf0"
                strokeWidth="6.4"
                strokeLinecap="round"
                opacity={isCurrent ? 0.7 : 0.25}
                className="cam-halo"
              />
              <path
                d={arcPath(a.from, a.to, a.bow)}
                fill="none"
                stroke={STROKE[kind]}
                strokeWidth="3.1"
                strokeLinecap="round"
                pathLength="1"
                markerEnd={`url(#${HEAD[kind]})`}
                className={`cam-arrow ${isCurrent ? 'is-current' : ''}`}
                opacity={isCurrent ? 1 : 0.45}
              />
              {isCurrent && <circle cx={ex} cy={ey} r="5" className="cam-hit" fill={STROKE[kind]} />}
            </g>
          );
        })
      )}

      {campaign.steps[stepIndex] && (
        <text
          x="26"
          y="96"
          className="cam-caption"
          style={{ fontKerning: 'normal' }}
        >
          {`${stepIndex + 1} / ${campaign.steps.length} · ${lang === 'en' ? campaign.steps[stepIndex].atEn : campaign.steps[stepIndex].at}`}
        </text>
      )}
    </g>
  );
}
