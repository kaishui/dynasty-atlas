import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useI18n } from '../i18n/LangContext.jsx';
import { dynasties } from '../data/dynasties.js';
import { enDynasty, dynastyEn } from '../i18n/en/index.js';
import {
  ECON_ERAS,
  ECON_METRICS,
  ECON_ERA_BY_ID,
  eraById,
} from '../data/economicEras.js';
import {
  ECON_PRINCIPLES,
  ECON_PRINCIPLE_BY_ID,
  econPrinciple,
} from '../data/economicPrinciples.js';
import {
  SCIENCE_SHIFTS,
  SHIFT_BY_ID,
  scienceShift,
} from '../data/scienceShifts.js';

const COLORS = ['#8c2f1f', '#3e6472'];
const R = 56;
const CX = 90;
const CY = 88;
const L = (pair, en) => (en ? pair.en : pair.zh);

const point = (i, v) => {
  const angle = (Math.PI * 2 * i) / ECON_METRICS.length - Math.PI / 2;
  const r = (v / 5) * R;
  return [CX + Math.cos(angle) * r, CY + Math.sin(angle) * r];
};
const polygon = (values) => values.map((v, i) => point(i, v).join(',')).join(' ');

function Radar({ sets, labels }) {
  return (
    <svg className="war-radar" viewBox="-26 -10 232 206" role="img" aria-label="Six-dimension comparison">
      {[1, 2, 3, 4, 5].map((ring) => (
        <polygon key={ring} points={polygon(ECON_METRICS.map(() => ring))} fill="none" stroke="var(--line)" strokeWidth="0.7" />
      ))}
      {ECON_METRICS.map((_, i) => {
        const [x, y] = point(i, 5);
        return <line key={i} x1={CX} y1={CY} x2={x} y2={y} stroke="var(--line)" strokeWidth="0.7" />;
      })}
      {sets.map((values, s) => (
        <g key={s}>
          <polygon points={polygon(values)} fill={COLORS[s]} fillOpacity="0.16" stroke={COLORS[s]} strokeWidth="1.8" />
          {values.map((v, i) => {
            const [x, y] = point(i, v);
            return <circle key={i} cx={x} cy={y} r="2.1" fill={COLORS[s]} />;
          })}
        </g>
      ))}
      {ECON_METRICS.map((d, i) => {
        const angle = (Math.PI * 2 * i) / ECON_METRICS.length - Math.PI / 2;
        const x = CX + Math.cos(angle) * (R + 18);
        const y = CY + Math.sin(angle) * (R + 18) + 3;
        const anchor = Math.abs(Math.cos(angle)) < 0.2 ? 'middle' : Math.cos(angle) > 0 ? 'start' : 'end';
        return <text key={d.key} x={x} y={y} textAnchor={anchor} className="war-radar__label">{labels[i]}</text>;
      })}
    </svg>
  );
}

function MetricBars({ era, en, labels }) {
  return (
    <div className="econmetrics">
      {ECON_METRICS.map((d, i) => (
        <div className="econmetric" key={d.key}>
          <span className="econmetric__name">{labels[i]}</span>
          <span className="econmetric__track"><i style={{ width: `${era.metrics[i] * 20}%` }} /></span>
          <b>{era.metrics[i]}</b>
        </div>
      ))}
    </div>
  );
}

function Slot({ era, slot, t, en, onSet, dynastyName }) {
  return (
    <div className={`warslot ${era ? 'is-filled' : ''}`} style={{ '--fc': COLORS[slot] }}>
      <div className="warslot__head">
        <span className="warslot__no">{slot === 0 ? 'A' : 'B'}</span>
        <span className="warslot__label">{t.war.slot}</span>
        {era && <button type="button" className="warslot__clear" onClick={() => onSet(slot, null)}>{t.war.clear}</button>}
      </div>
      {!era ? (
        <p className="warslot__empty">{slot === 0 ? t.econ.emptyA : t.econ.emptyB}</p>
      ) : (
        <>
          <h4>{en ? era.name.en : era.name.zh}</h4>
          <p className="warslot__meta">{dynastyName(era.dynastyId)} · {L(era.years, en)}</p>
          <p className="warslot__verdict">{L(era.tagline, en)}</p>
          <p className="warslot__meta">{t.econ.score} {average(era.metrics)} / 5</p>
        </>
      )}
    </div>
  );
}

const average = (values) => (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1);

function EraList({ era, onSelect, onSetSlot, en, t, dynastyName }) {
  const groups = useMemo(() => {
    const map = new Map();
    ECON_ERAS.forEach((e) => {
      if (!map.has(e.dynastyId)) map.set(e.dynastyId, []);
      map.get(e.dynastyId).push(e);
    });
    return Array.from(map, ([id, items]) => ({ id, items }));
  }, []);

  return (
    <section className="econlist">
      <header className="warlist__head">
        <span className="warlist__tag">{t.econ.list}</span>
        <p>{t.econ.listNote}</p>
      </header>
      <div className="econlist__groups">
        {groups.map((group) => (
          <div className="econgroup" key={group.id}>
            <h4>{dynastyName(group.id)}</h4>
            {group.items.map((item) => (
              <article key={item.id} className={`econitem ${item.id === era.id ? 'is-active' : ''}`}>
                <button type="button" className="econitem__main" onClick={() => onSelect(item.id)}>
                  <span className="econitem__body">
                    <strong>{L(item.name, en)}</strong>
                    <em>{L(item.years, en)} · {L(item.phase, en)}</em>
                  </span>
                  <span className="econitem__score">{average(item.metrics)}</span>
                </button>
                <div className="econitem__foot">
                  <span className="econitem__mini">
                    {ECON_METRICS.map((d, i) => (
                      <i key={d.key} style={{ height: `${item.metrics[i] * 3}px` }} title={`${L(d.name, en)} ${item.metrics[i]}`} />
                    ))}
                  </span>
                  <span className="waritem__actions">
                    <button type="button" onClick={() => onSetSlot(0, item.id)}>{t.war.setA}</button>
                    <button type="button" onClick={() => onSetSlot(1, item.id)}>{t.war.setB}</button>
                  </span>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function PrincipleList({ focus, onSelect, en, t }) {
  return (
    <section className="econlist">
      <header className="warlist__head">
        <span className="warlist__tag">{t.econ.principles}</span>
        <p>{t.econ.principlesNote}</p>
      </header>
      <div className="econlist__flat">
        {ECON_PRINCIPLES.map((p, i) => (
          <button
            type="button"
            key={p.id}
            className={`econplink ${p.id === focus.id ? 'is-active' : ''}`}
            onClick={() => onSelect(p.id)}
          >
            <span className="econplink__no">{String(i + 1).padStart(2, '0')}</span>
            <span className="econplink__body">
              <strong>{L(p.name, en)}</strong>
              <em>{L(p.formula, en)}</em>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function ShiftList({ focus, onSelect, filter, onFilter, en, t }) {
  const fields = useMemo(() => {
    const set = new Set();
    SCIENCE_SHIFTS.forEach((s) => set.add(L(s.field, en).split(' · ')[0]));
    return ['', ...Array.from(set)];
  }, [en]);
  const shown = filter ? SCIENCE_SHIFTS.filter((s) => L(s.field, en).includes(filter)) : SCIENCE_SHIFTS;

  return (
    <section className="econlist">
      <header className="warlist__head">
        <span className="warlist__tag">{t.econ.shifts}</span>
        <p>{t.econ.chainIntro}</p>
      </header>
      <div className="econchain">
        {t.econ.chain.map((step, i) => (
          <div className="econchain__step" key={i}>
            <span>{i + 1}</span>
            <p>{step}</p>
          </div>
        ))}
      </div>
      <div className="econfilters">
        {fields.map((f) => (
          <button type="button" key={f || 'all'} className={filter === f ? 'is-on' : ''} onClick={() => onFilter(f)}>
            {f || t.war.all}
          </button>
        ))}
      </div>
      <div className="econlist__flat">
        {shown.map((s, i) => (
          <button
            type="button"
            key={s.id}
            className={`econplink ${s.id === focus.id ? 'is-active' : ''}`}
            onClick={() => onSelect(s.id)}
          >
            <span className="econplink__no">{String(i + 1).padStart(2, '0')}</span>
            <span className="econplink__body">
              <strong>{L(s.name, en)}</strong>
              <em>{L(s.field, en)} · {L(s.era, en)}</em>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function EraDetail({ era, en, t, labels, dynastyName, onJumpChina }) {
  return (
    <section className="econdetail">
      <header className="wardetail__head">
        <span className="wardetail__tag">{t.econ.detail}</span>
        <h2>{L(era.name, en)}</h2>
        <p className="wardetail__years">{L(era.years, en)} · {L(era.phase, en)}</p>
        <p className="wardetail__verdict">{L(era.tagline, en)}</p>
        <div className="wardetail__actions">
          <button type="button" onClick={() => onJumpChina(era.dynastyId)}>{t.war.viewMap}</button>
        </div>
      </header>

      <div className="econfacts">
        {era.facts.map((f, i) => (
          <div className="econfact" key={i}>
            <b>{L(f.label, en)}</b>
            <span>{L(f.value, en)}</span>
          </div>
        ))}
      </div>

      <div className="econdrivers">
        <h4>{t.econ.drivers}</h4>
        <ul>{era.drivers.map((d, i) => <li key={i}>{L(d, en)}</li>)}</ul>
      </div>

      <div className="warproscons">
        <div className="war-bullets war-bullets--pro">
          <div className="war-bullets__head"><strong>{t.war.pros}</strong><span>{t.econ.prosHint}</span></div>
          <ul>{era.pros.map((p, i) => <li key={i}>{L(p, en)}</li>)}</ul>
        </div>
        <div className="war-bullets war-bullets--con">
          <div className="war-bullets__head"><strong>{t.war.cons}</strong><span>{t.econ.consHint}</span></div>
          <ul>{era.cons.map((p, i) => <li key={i}>{L(p, en)}</li>)}</ul>
        </div>
      </div>

      <section className="econapply">
        <h4>{t.econ.principlesApplied}</h4>
        {era.principles.map((item) => {
          const p = econPrinciple(item.id);
          return (
            <div className="econapply__item" key={item.id}>
              <div className="econapply__head">
                <strong>{L(p.name, en)}</strong>
                <em>{L(p.formula, en)}</em>
              </div>
              <p><b>{t.econ.use}</b>{L(item.use, en)}</p>
              <p><b>{t.econ.evidence}</b>{L(item.evidence, en)}</p>
            </div>
          );
        })}
      </section>

      <section className="econapply econapply--shift">
        <h4>{t.econ.shiftsApplied}</h4>
        {era.shifts.map((item) => {
          const s = scienceShift(item.id);
          return (
            <div className="econapply__item" key={item.id}>
              <div className="econapply__head">
                <strong>{L(s.name, en)}</strong>
                <em>{L(s.field, en)}</em>
              </div>
              <p><b>{t.econ.mechanism}</b>{L(item.effect, en)}</p>
            </div>
          );
        })}
      </section>

      <div className="econrisk"><b>{t.econ.risk}</b>{L(era.risk, en)}</div>

      <div className="wardetail__mid">
        <div className="wardetail__radar">
          <Radar sets={[era.metrics]} labels={labels} />
        </div>
        <div className="wardims">
          <h4>{t.war.dims}</h4>
          <MetricBars era={era} en={en} labels={labels} />
          <p className="wardims__score"><b>{t.econ.score}</b>{average(era.metrics)} / 5</p>
        </div>
      </div>
      <p className="wardetail__estimate">{t.econ.estimate}</p>
    </section>
  );
}

function PrincipleDetail({ principle, en, t, onSelectEra, dynastyName }) {
  const used = ECON_ERAS.filter((e) => e.principles.some((p) => p.id === principle.id));
  return (
    <section className="econdetail econdetail--text">
      <header className="wardetail__head">
        <span className="wardetail__tag">{t.econ.principles}</span>
        <h2>{L(principle.name, en)}</h2>
        <p className="wardetail__years">{L(principle.school, en)}</p>
        <blockquote className="artdetail__quote">{L(principle.formula, en)}</blockquote>
      </header>
      <div className="econtext">
        <div><h4>{t.econ.core}</h4><p>{L(principle.core, en)}</p></div>
        <div><h4>{t.econ.reading}</h4><p>{L(principle.reading, en)}</p></div>
        <div className="econtext--warn"><h4>{t.econ.caution}</h4><p>{L(principle.caution, en)}</p></div>
      </div>
      <section className="econapply">
        <h4>{t.econ.usedIn}</h4>
        {used.map((e) => {
          const item = e.principles.find((p) => p.id === principle.id);
          return (
            <button type="button" className="econuse" key={e.id} onClick={() => onSelectEra(e.id)}>
              <span className="econuse__head">
                <strong>{L(e.name, en)}</strong>
                <em>{dynastyName(e.dynastyId)} · {L(e.years, en)}</em>
              </span>
              <span className="econuse__row"><b>{t.econ.use}</b>{L(item.use, en)}</span>
              <span className="econuse__row"><b>{t.econ.evidence}</b>{L(item.evidence, en)}</span>
            </button>
          );
        })}
      </section>
    </section>
  );
}

function ShiftDetail({ shift, en, t, onSelectEra, dynastyName }) {
  const used = ECON_ERAS.filter((e) => e.shifts.some((s) => s.id === shift.id));
  return (
    <section className="econdetail econdetail--text">
      <header className="wardetail__head">
        <span className="wardetail__tag">{t.econ.shifts}</span>
        <h2>{L(shift.name, en)}</h2>
        <p className="wardetail__years">{L(shift.field, en)} · {L(shift.era, en)}</p>
      </header>
      <div className="econsteps">
        {[
          { label: t.econ.breakthrough, value: shift.breakthrough },
          { label: t.econ.measurable, value: shift.measurable },
          { label: t.econ.mechanism, value: shift.mechanism },
          { label: t.econ.outcome, value: shift.outcome },
        ].map((row, i) => (
          <div className="econstep" key={i}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            <div><b>{row.label}</b><p>{L(row.value, en)}</p></div>
          </div>
        ))}
      </div>
      <section className="econapply">
        <h4>{t.econ.usedIn}</h4>
        {used.map((e) => {
          const item = e.shifts.find((s) => s.id === shift.id);
          return (
            <button type="button" className="econuse" key={e.id} onClick={() => onSelectEra(e.id)}>
              <span className="econuse__head">
                <strong>{L(e.name, en)}</strong>
                <em>{dynastyName(e.dynastyId)} · {L(e.years, en)}</em>
              </span>
              <span className="econuse__row"><b>{t.econ.mechanism}</b>{L(item.effect, en)}</span>
            </button>
          );
        })}
      </section>
    </section>
  );
}

export default function EconomyView({
  eraId,
  tab,
  focusId,
  onSelectEra,
  onSelectTab,
  onFocus,
  onJumpChina,
}) {
  const { lang, t } = useI18n();
  const en = lang === 'en';
  const [slots, setSlots] = useState([null, null]);
  const [fieldFilter, setFieldFilter] = useState('');

  const era = ECON_ERA_BY_ID[eraId] || ECON_ERAS[0];
  const focusTab = tab || 'era';
  const principle = ECON_PRINCIPLE_BY_ID[focusId] || ECON_PRINCIPLES[0];
  const shift = SHIFT_BY_ID[focusId] || SCIENCE_SHIFTS[0];

  const dynastyName = useCallback((id) => {
    const d = dynasties.find((x) => x.id === id);
    if (!d) return '';
    return en ? enDynasty(d, dynastyEn(id)).name : d.name;
  }, [en]);

  const labels = en ? ECON_METRICS.map((d) => d.shortEn) : ECON_METRICS.map((d) => d.name.zh);

  const setSlot = (index, id) => {
    setSlots((prev) => {
      const next = [...prev];
      next[index] = id;
      if (id && next[1 - index] === id) next[1 - index] = null;
      return next;
    });
  };

  const a = slots[0] ? eraById(slots[0]) : null;
  const b = slots[1] ? eraById(slots[1]) : null;
  const compareSets = [a, b].filter(Boolean).map((e) => e.metrics);
  const gap = (() => {
    if (!a || !b) return null;
    let best = { i: 0, delta: -1 };
    ECON_METRICS.forEach((_, i) => {
      const d = Math.abs(a.metrics[i] - b.metrics[i]);
      if (d > best.delta) best = { i, delta: d };
    });
    return best.delta > 0 ? { name: labels[best.i], delta: best.delta } : null;
  })();

  useEffect(() => {
    if (focusTab === 'science') setFieldFilter('');
  }, [focusTab]);

  return (
    <main className="stage stage--econ">
      <nav className="wartabs" aria-label={t.econ.title}>
        {[
          { key: 'era', label: t.econ.tabEra },
          { key: 'principle', label: t.econ.tabPrinciple },
          { key: 'science', label: t.econ.tabScience },
        ].map((item) => (
          <button
            type="button"
            key={item.key}
            className={focusTab === item.key ? 'is-on' : ''}
            onClick={() => onSelectTab(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="stage__left">
        {focusTab === 'era' && (
          <>
            <section className="warlead econlead">
              <div className="warlead__text">
                <span className="warlead__tag">{t.econ.title}</span>
                <h2>{t.econ.subtitle}</h2>
                <p>{t.econ.intro}</p>
              </div>
            </section>
            <EraList era={era} onSelect={onSelectEra} onSetSlot={setSlot} en={en} t={t} dynastyName={dynastyName} />
            <section className="warcompare econcompare">
              <header className="warcompare__head">
                <span className="warcompare__tag">{t.econ.compare}</span>
                <p>{t.econ.compareHint}</p>
              </header>
              <div className="warslots">
                <Slot era={a} slot={0} t={t} en={en} onSet={setSlot} dynastyName={dynastyName} />
                <Slot era={b} slot={1} t={t} en={en} onSet={setSlot} dynastyName={dynastyName} />
              </div>
              {compareSets.length > 0 && (
                <div className="warcompare__mid">
                  <Radar sets={compareSets} labels={labels} />
                  <div className="warcompare__notes">
                    <div>
                      <b>{t.econ.compareAvg}</b>
                      <p>{a ? average(a.metrics) : '—'} : {b ? average(b.metrics) : '—'}</p>
                    </div>
                    {gap && (
                      <div>
                        <b>{t.war.gap}</b>
                        <p>{gap.name} · {gap.delta}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </section>
          </>
        )}
        {focusTab === 'principle' && (
          <>
            <section className="warlead econlead">
              <div className="warlead__text">
                <span className="warlead__tag">{t.econ.tabPrinciple}</span>
                <h2>{t.econ.principleTitle}</h2>
                <p>{t.econ.principleIntro}</p>
              </div>
            </section>
            <PrincipleList focus={principle} onSelect={(id) => onFocus('principle', id)} en={en} t={t} />
          </>
        )}
        {focusTab === 'science' && (
          <>
            <section className="warlead econlead">
              <div className="warlead__text">
                <span className="warlead__tag">{t.econ.tabScience}</span>
                <h2>{t.econ.scienceTitle}</h2>
                <p>{t.econ.scienceIntro}</p>
              </div>
            </section>
            <ShiftList
              focus={shift}
              onSelect={(id) => onFocus('science', id)}
              filter={fieldFilter}
              onFilter={setFieldFilter}
              en={en}
              t={t}
            />
          </>
        )}
      </div>

      <div className="stage__right war-right">
        {focusTab === 'era' && (
          <EraDetail era={era} en={en} t={t} labels={labels} dynastyName={dynastyName} onJumpChina={onJumpChina} />
        )}
        {focusTab === 'principle' && (
          <PrincipleDetail principle={principle} en={en} t={t} onSelectEra={onSelectEra} dynastyName={dynastyName} />
        )}
        {focusTab === 'science' && (
          <ShiftDetail shift={shift} en={en} t={t} onSelectEra={onSelectEra} dynastyName={dynastyName} />
        )}
      </div>
    </main>
  );
}
