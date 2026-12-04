import React, { useState } from 'react';
import { useI18n } from '../i18n/LangContext.jsx';
import { DIMENSIONS } from '../data/campaignAnalysis.js';

const R = 62;
const CX = 100;
const CY = 100;

const point = (i, value) => {
  const angle = (Math.PI * 2 * i) / DIMENSIONS.length - Math.PI / 2;
  const r = (value / 5) * R;
  return [CX + Math.cos(angle) * r, CY + Math.sin(angle) * r];
};
const polygon = (values) => values.map((v, i) => point(i, v).join(',')).join(' ');

function Radar({ labels, dims, colors }) {
  const a = dims.map((d) => d.a);
  const b = dims.map((d) => d.b);
  return (
    <svg className="radar" viewBox="-26 -4 252 208" role="img" aria-label="六维兵法对比">
      {[1, 2, 3, 4, 5].map((ring) => (
        <polygon
          key={ring}
          points={polygon(DIMENSIONS.map(() => ring))}
          fill="none"
          stroke="var(--line)"
          strokeWidth="0.7"
        />
      ))}
      {labels.map((_, i) => {
        const [x, y] = point(i, 5);
        return <line key={i} x1={CX} y1={CY} x2={x} y2={y} stroke="var(--line)" strokeWidth="0.7" />;
      })}
      <polygon points={polygon(a)} fill={colors[0]} fillOpacity="0.18" stroke={colors[0]} strokeWidth="1.8" />
      <polygon points={polygon(b)} fill={colors[1]} fillOpacity="0.16" stroke={colors[1]} strokeWidth="1.8" />
      {a.map((v, i) => {
        const [x, y] = point(i, v);
        return <circle key={`a${i}`} cx={x} cy={y} r="2.2" fill={colors[0]} />;
      })}
      {b.map((v, i) => {
        const [x, y] = point(i, v);
        return <circle key={`b${i}`} cx={x} cy={y} r="2.2" fill={colors[1]} />;
      })}
      {labels.map((d, i) => {
        const angle = (Math.PI * 2 * i) / DIMENSIONS.length - Math.PI / 2;
        const x = CX + Math.cos(angle) * (R + 19);
        const y = CY + Math.sin(angle) * (R + 19) + 3;
        const anchor = Math.abs(Math.cos(angle)) < 0.2 ? 'middle' : Math.cos(angle) > 0 ? 'start' : 'end';
        return (
          <text key={d.key} x={x} y={y} textAnchor={anchor} className="radar__label">
            {d.name}
          </text>
        );
      })}
    </svg>
  );
}

export default function CampaignAnalysis({ campaign, analysis, stepIndex = 0 }) {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState(true);
  if (!campaign || !analysis) return null;

  const en = lang === 'en';
  const a = t.campaign.analysis;
  const colors = ['#8c2f1f', '#3e6472'];
  const maxTroops = Math.max(...analysis.sides.map((s) => s.troops), 1);
  const focus = analysis.phases?.[stepIndex];
  const dims = en
    ? DIMENSIONS.map((d) => ({ ...d, name: d.shortEn || d.nameEn }))
    : DIMENSIONS;

  return (
    <section className={`analysis ${open ? '' : 'is-collapsed'}`}>
      <header className="analysis__head">
        <span className="analysis__tag">{a.tag}</span>
        <strong className="analysis__name">
          {en ? campaign.nameEn : campaign.name} · {a.title}
        </strong>
        <span className="analysis__verdict">{en ? analysis.verdictEn : analysis.verdict}</span>
        <button
          type="button"
          className="analysis__toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          {open ? a.close : a.open} {open ? '▴' : '▾'}
        </button>
      </header>

      {open && (
        <>
          <div className="analysis__body">
            <div className="forces">
              {analysis.sides.map((side, i) => (
                <div className="force" key={side.nameEn} style={{ '--fc': colors[i] }}>
                  <div className="force__top">
                    <strong className="force__name">{en ? side.nameEn : side.name}</strong>
                    <span className="force__commander">{en ? side.commanderEn : side.commander}</span>
                  </div>
                  <div className="force__num">
                    <em>{en ? side.troopsEn : `${side.troops} 万`}</em>
                    {!en && <span className="force__unit" />}
                  </div>
                  <p className="force__note">{en ? side.noteEn : side.note}</p>
                </div>
              ))}
            </div>

            <div className="forces__compare">
              {analysis.sides.map((side, i) => (
                <div className="forces__row" key={side.nameEn} style={{ '--fc': colors[i] }}>
                  <span className="forces__label">{en ? side.nameEn : side.name}</span>
                  <span className="forces__track">
                    <span className="forces__fill" style={{ width: `${(side.troops / maxTroops) * 100}%` }} />
                  </span>
                  <span className="forces__val">{en ? side.troopsEn : `${side.troops} 万`}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="analysis__mid">
            <div className="radar-wrap">
              <Radar labels={dims} dims={analysis.dims} colors={colors} />
              <div className="radar__legend">
                {analysis.sides.map((side, i) => (
                  <span key={side.nameEn} style={{ '--fc': colors[i] }}>
                    <i />{en ? side.nameEn : side.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="dimlist">
              {dims.map((d, i) => {
                const row = analysis.dims[i];
                return (
                  <div className="dimrow" key={d.key}>
                    <span className="dimrow__name">{d.name}</span>
                    <span className="dimrow__bars">
                      <i style={{ '--fc': colors[0], width: `${row.a * 20}%` }} />
                      <i style={{ '--fc': colors[1], width: `${row.b * 20}%` }} />
                    </span>
                    <span className="dimrow__score">{row.a} : {row.b}</span>
                    <p>{en ? (row.noteEn || row.note) : row.note}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lessons">
            <h4>{a.lessons}</h4>
            {analysis.lessons.map((lesson, i) => (
              <article className={`lesson ${focus === i ? 'is-current' : ''}`} key={lesson.quote}>
                <span className="lesson__no">{String(i + 1).padStart(2, '0')}</span>
                <blockquote>
                  <p>{en ? lesson.quoteEn : lesson.quote}</p>
                  <cite>{en ? lesson.sourceEn : lesson.source}</cite>
                </blockquote>
                <div className="lesson__text">
                  <strong>{en ? lesson.titleEn : lesson.title}</strong>
                  <p>{en ? lesson.textEn : lesson.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="analysis__foot">
            <span>
              <b>{a.turning}</b>{en ? analysis.turningEn : analysis.turning}
            </span>
            <span>
              <b>{a.cost}</b>{en ? analysis.costEn : analysis.cost}
            </span>
          </div>
          <p className="analysis__estimate">{a.estimate}</p>
        </>
      )}
    </section>
  );
}
