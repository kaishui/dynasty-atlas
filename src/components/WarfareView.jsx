import React, { useEffect, useMemo, useState } from 'react';
import { useI18n } from '../i18n/LangContext.jsx';
import { dynasties } from '../data/dynasties.js';
import { enDynasty, dynastyEn } from '../i18n/en/index.js';
import {
  WAR_DIMENSIONS,
  allWarStudies,
  studiesOf,
  studyById,
  winnerScore,
} from '../data/warStudies.js';
import {
  ART_GROUPS,
  ART_PRINCIPLES,
  artById,
  artsOfGroup,
} from '../data/artOfWar.js';

const COLORS = ['#8c2f1f', '#3e6472'];
const R = 56;
const CX = 90;
const CY = 88;

const point = (i, value) => {
  const angle = (Math.PI * 2 * i) / WAR_DIMENSIONS.length - Math.PI / 2;
  const r = (value / 5) * R;
  return [CX + Math.cos(angle) * r, CY + Math.sin(angle) * r];
};
const polygon = (values) => values.map((v, i) => point(i, v).join(',')).join(' ');

function Radar({ sets, labels }) {
  return (
    <svg className="war-radar" viewBox="-26 -10 232 206" role="img" aria-label="Six-dimension comparison">
      {[1, 2, 3, 4, 5].map((ring) => (
        <polygon
          key={ring}
          points={polygon(WAR_DIMENSIONS.map(() => ring))}
          fill="none"
          stroke="var(--line)"
          strokeWidth="0.7"
        />
      ))}
      {WAR_DIMENSIONS.map((_, i) => {
        const [x, y] = point(i, 5);
        return <line key={i} x1={CX} y1={CY} x2={x} y2={y} stroke="var(--line)" strokeWidth="0.7" />;
      })}
      {sets.map((values, s) => (
        <g key={s}>
          <polygon
            points={polygon(values)}
            fill={COLORS[s]}
            fillOpacity="0.16"
            stroke={COLORS[s]}
            strokeWidth="1.8"
          />
          {values.map((v, i) => {
            const [x, y] = point(i, v);
            return <circle key={i} cx={x} cy={y} r="2.1" fill={COLORS[s]} />;
          })}
        </g>
      ))}
      {WAR_DIMENSIONS.map((d, i) => {
        const angle = (Math.PI * 2 * i) / WAR_DIMENSIONS.length - Math.PI / 2;
        const x = CX + Math.cos(angle) * (R + 18);
        const y = CY + Math.sin(angle) * (R + 18) + 3;
        const anchor = Math.abs(Math.cos(angle)) < 0.2 ? 'middle' : Math.cos(angle) > 0 ? 'start' : 'end';
        return (
          <text key={d.key} x={x} y={y} textAnchor={anchor} className="war-radar__label">
            {labels[i]}
          </text>
        );
      })}
    </svg>
  );
}

function ForceBars({ war, en }) {
  const max = Math.max(...war.sides.map((s) => s.troops), 1);
  return (
    <div className="war-forces__bars">
      {war.sides.map((side, i) => (
        <div className="war-forcebar" key={side.nameEn} style={{ '--fc': COLORS[i] }}>
          <span className="war-forcebar__name">{en ? side.nameEn : side.name}</span>
          <span className="war-forcebar__track">
            <i style={{ width: `${(side.troops / max) * 100}%` }} />
          </span>
          <span className="war-forcebar__val">{en ? side.troopsEn : `${side.troops} 万`}</span>
        </div>
      ))}
    </div>
  );
}

function Bullets({ title, hint, items, kind }) {
  return (
    <div className={`war-bullets war-bullets--${kind}`}>
      <div className="war-bullets__head">
        <strong>{title}</strong>
        <span>{hint}</span>
      </div>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Slot({ war, slot, t, en, onSet, dynastyName }) {
  const title = t.war[slot === 0 ? 'emptyA' : 'emptyB'];
  return (
    <div className={`warslot ${war ? 'is-filled' : ''}`} style={{ '--fc': COLORS[slot] }}>
      <div className="warslot__head">
        <span className="warslot__no">{slot === 0 ? 'A' : 'B'}</span>
        <span className="warslot__label">{t.war.slot}</span>
        {war && (
          <button type="button" className="warslot__clear" onClick={() => onSet(slot, null)}>
            {t.war.clear}
          </button>
        )}
      </div>
      {!war ? (
        <p className="warslot__empty">{title}</p>
      ) : (
        <>
          <h4>{en ? war.nameEn : war.name}</h4>
          <p className="warslot__meta">
            {dynastyName(war.dynastyId)} · {en ? war.yearsEn : war.years} · {t.war.score} {winnerScore(war)}
          </p>
          <p className="warslot__verdict">{en ? war.verdictEn : war.verdict}</p>
          <div className="warslot__tags">
            {(en ? war.tagsEn : war.tags).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

const L = (pair, en) => (en ? pair.en : pair.zh);

function ArtIndex({ art, onSelectArt, en, t }) {
  return (
    <section className="artindex">
      <header className="warlead">
        <div className="warlead__text">
          <span className="warlead__tag">{t.war.artIndex}</span>
          <h2>{t.war.artTitle}</h2>
          <p>{t.war.artIntro}</p>
        </div>
        <span className="artindex__count">{t.war.artCount(ART_PRINCIPLES.length)}</span>
      </header>
      <p className="artindex__note">{t.war.artIndexNote}</p>
      <div className="artindex__groups">
        {ART_GROUPS.map((group, gi) => (
          <div className="artgroup" key={group.id} style={{ '--ac': group.color }}>
            <div className="artgroup__head">
              <span>{String(gi + 1).padStart(2, '0')}</span>
              <div>
                <strong>{L(group.name, en)}</strong>
                <em>{L(group.note, en)}</em>
              </div>
            </div>
            <div className="artgroup__items">
              {artsOfGroup(group.id).map((p, i) => (
                <button
                  type="button"
                  key={p.id}
                  className={`artitem ${p.id === art.id ? 'is-active' : ''}`}
                  onClick={() => onSelectArt(p.id)}
                >
                  <span className="artitem__no">{gi + 1}.{i + 1}</span>
                  <span className="artitem__body">
                    <strong>{L(p.title, en)}</strong>
                    <em>{L(p.quote, en)}</em>
                  </span>
                  <span className="artitem__count">{t.war.artCaseCount(p.cases.length)}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ArtDetail({ art, en, t, dimLabels, dynastyId, dynastyName, onSelectWar, onBack }) {
  const dimIndex = WAR_DIMENSIONS.findIndex((d) => d.key === art.dim);
  const hasLocal = art.cases.some((c) => studyById(c.warId)?.dynastyId === dynastyId);

  return (
    <section className="artdetail">
      <header className="artdetail__head">
        <span className="wardetail__tag">{t.war.artTitle}</span>
        <h2>{L(art.title, en)}</h2>
        <p className="artdetail__source">
          <b>{t.war.artSource}</b> {L(art.source, en)}
        </p>
        <blockquote className="artdetail__quote">{L(art.quote, en)}</blockquote>
        <p className="artdetail__plain">{L(art.plain, en)}</p>
      </header>

      <div className="artblocks">
        <div className="artblock">
          <h4>{t.war.artKeys}</h4>
          <ul>{art.keys.map((item, i) => <li key={i}>{L(item, en)}</li>)}</ul>
        </div>
        <div className="artblock">
          <h4>{t.war.artSteps}</h4>
          <ol>{art.steps.map((item, i) => <li key={i}>{L(item, en)}</li>)}</ol>
        </div>
        <div className="artblock artblock--warn">
          <h4>{t.war.artLimits}</h4>
          <ul>{art.limits.map((item, i) => <li key={i}>{L(item, en)}</li>)}</ul>
        </div>
      </div>

      <p className="artdetail__dim">
        <b>{t.war.artDim}</b>
        <span>{dimLabels[dimIndex]}</span>
        {L(art.dimLesson, en)}
      </p>

      <section className="artcases">
        <header className="artcases__head">
          <div>
            <span className="warcompare__tag">{t.war.artCases}</span>
            <p>{t.war.artCaseNote}</p>
          </div>
          <button type="button" className="ghost-btn" onClick={onBack}>{t.war.artBack}</button>
        </header>
        {!hasLocal && <p className="artcases__absent">{t.war.artNoLocal}</p>}
        <div className="artcases__list">
          {art.cases.map((item) => {
            const w = studyById(item.warId);
            if (!w) return null;
            const local = w.dynastyId === dynastyId;
            return (
              <button
                type="button"
                key={item.warId}
                className={`artcase ${local ? 'is-local' : ''}`}
                onClick={() => onSelectWar(w.id)}
              >
                <span className="artcase__top">
                  <strong>{en ? w.nameEn : w.name}</strong>
                  <em>{dynastyName(w.dynastyId)} · {en ? w.yearsEn : w.years}</em>
                </span>
                <span className="artcase__lesson">{L(item.lesson, en)}</span>
                {local && <span className="artcase__flag">{t.war.artInDynasty}</span>}
              </button>
            );
          })}
        </div>
      </section>
    </section>
  );
}

export default function WarfareView({ dynastyId, warId, artId, onSelectWar, onSelectArt, onJumpChina }) {
  const { lang, t } = useI18n();
  const en = lang === 'en';
  const [slots, setSlots] = useState([null, null]);
  const [filter, setFilter] = useState(null);

  const studies = studiesOf(dynastyId);
  const war = studyById(warId);
  const active = war && war.dynastyId === dynastyId ? war : studies[0];
  const art = artId ? artById(artId) : null;

  useEffect(() => {
    if (!active && studies[0]) onSelectWar(studies[0].id);
  }, [active, studies, onSelectWar]);

  const dynasty = dynasties.find((d) => d.id === dynastyId) || dynasties[0];
  const dynastyView = en ? enDynasty(dynasty, dynastyEn(dynasty.id)) : dynasty;
  const dynastyName = (id) => {
    const d = dynasties.find((x) => x.id === id);
    if (!d) return '';
    return en ? enDynasty(d, dynastyEn(id)).name : d.name;
  };

  const dimLabels = en ? WAR_DIMENSIONS.map((d) => d.shortEn) : WAR_DIMENSIONS.map((d) => d.name);

  const tagOptions = useMemo(() => {
    const map = new Map();
    allWarStudies.forEach((w) => {
      w.tags.forEach((zh, i) => {
        if (!map.has(zh)) map.set(zh, w.tagsEn[i]);
      });
    });
    return Array.from(map, ([zh, enName]) => ({ zh, enName }));
  }, []);

  const matrix = useMemo(
    () => (filter ? allWarStudies.filter((w) => w.tags.includes(filter)) : allWarStudies),
    [filter]
  );

  const setSlot = (index, id) => {
    setSlots((prev) => {
      const next = [...prev];
      next[index] = id;
      if (id && next[1 - index] === id) next[1 - index] = null;
      return next;
    });
  };

  const a = slots[0] ? studyById(slots[0]) : null;
  const b = slots[1] ? studyById(slots[1]) : null;
  const shared = a && b ? a.tags.filter((tag) => b.tags.includes(tag)) : [];
  const sharedEn = a && b ? a.tagsEn.filter((tag) => b.tagsEn.includes(tag)) : [];

  const gap = (() => {
    if (!a || !b) return null;
    let best = { i: 0, delta: -1 };
    WAR_DIMENSIONS.forEach((_, i) => {
      const d = Math.abs(a.dims[i][a.winner] - b.dims[i][b.winner]);
      if (d > best.delta) best = { i, delta: d };
    });
    return best.delta > 0 ? { name: dimLabels[best.i], delta: best.delta } : null;
  })();

  if (!active) return null;

  const linkedArt =
    ART_PRINCIPLES.find((p) => p.cases.some((c) => c.warId === active.id)) || ART_PRINCIPLES[0];

  const winner = active.sides[active.winner];
  const dimSets = [
    active.dims.map((d) => d[0]),
    active.dims.map((d) => d[1]),
  ];
  const compareSets = [a, b].filter(Boolean).map((w) => w.dims.map((d) => d[w.winner]));

  const relatedWars = dynasty.wars.map((src, i) => {
    const translated = dynastyView.wars[i] || src;
    const linked = studies.find((w) => w.name === src.name || w.name.includes(src.name) || src.name.includes(w.name));
    return { ...src, translated, linked };
  });

  return (
    <main className="stage stage--war">
      <nav className="wartabs" aria-label={t.war.title}>
        <button
          type="button"
          className={!art ? 'is-on' : ''}
          onClick={() => onSelectArt(null)}
        >
          {t.war.caseTab}
        </button>
        <button
          type="button"
          className={art ? 'is-on' : ''}
          onClick={() => onSelectArt(art ? art.id : ART_PRINCIPLES[0].id)}
        >
          {t.war.artTab}
        </button>
      </nav>

      <div className="stage__left">
        {!art && (
        <>
        <section className="warlead">
          <div className="warlead__text">
            <span className="warlead__tag">{t.war.title}</span>
            <h2>{dynastyView.name} · {dynastyView.years}</h2>
            <p>{t.war.intro}</p>
          </div>
          <button type="button" className="ghost-btn" onClick={() => onJumpChina(dynastyId)}>
            {t.war.viewMap}
          </button>
        </section>

        <section className="warlist">
          <header className="warlist__head">
            <span className="warlist__tag">{t.war.list}</span>
            <p>{t.war.listNote}</p>
          </header>
          <div className="warlist__items">
            {studies.map((w, i) => (
              <article
                key={w.id}
                className={`waritem ${w.id === active.id ? 'is-active' : ''}`}
                style={{ '--wc': dynasty.color }}
              >
                <button type="button" className="waritem__main" onClick={() => onSelectWar(w.id)}>
                  <span className="waritem__no">{String(i + 1).padStart(2, '0')}</span>
                  <span className="waritem__body">
                    <strong>{en ? w.nameEn : w.name}</strong>
                    <em>{en ? w.yearsEn : w.years} · {t.war.winner} {en ? w.sides[w.winner].nameEn : w.sides[w.winner].name}</em>
                  </span>
                  <span className="waritem__score">{winnerScore(w)}</span>
                </button>
                <div className="waritem__foot">
                  <span className="waritem__tags">
                    {(en ? w.tagsEn : w.tags).slice(0, 2).map((tag) => <i key={tag}>{tag}</i>)}
                  </span>
                  <span className="waritem__actions">
                    <button type="button" onClick={() => setSlot(0, w.id)}>{t.war.setA}</button>
                    <button type="button" onClick={() => setSlot(1, w.id)}>{t.war.setB}</button>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="warroster">
          <h3>{t.war.moreWars}</h3>
          <div className="warroster__grid">
            {relatedWars.map((w, i) => (
              <div className="warroster__item" key={`${w.name}-${i}`}>
                <span>{en ? w.translated.year || w.year : w.year}</span>
                {w.linked ? (
                  <button type="button" onClick={() => onSelectWar(w.linked.id)}>
                    {en ? w.linked.nameEn : w.linked.name}
                  </button>
                ) : (
                  <strong>{en ? w.translated.name : w.name}</strong>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="warmatrix">
          <header className="warmatrix__head">
            <div>
              <h3>{t.war.matrix}</h3>
              <p>{t.war.matrixNote}</p>
            </div>
            <div className="warmatrix__filters">
              <span>{t.war.filter}</span>
              <button
                type="button"
                className={!filter ? 'is-on' : ''}
                onClick={() => setFilter(null)}
              >
                {t.war.all}
              </button>
              {tagOptions.map((tag) => (
                <button
                  key={tag.zh}
                  type="button"
                  className={filter === tag.zh ? 'is-on' : ''}
                  onClick={() => setFilter(tag.zh)}
                >
                  {en ? tag.enName : tag.zh}
                </button>
              ))}
            </div>
          </header>
          {matrix.length ? (
            <div className="warmatrix__scroll">
              <table>
                <thead>
                  <tr>
                    <th>{t.war.col.dynasty}</th>
                    <th>{t.war.col.war}</th>
                    <th>{t.war.col.year}</th>
                    <th>{t.war.col.winner}</th>
                    <th>{t.war.col.score}</th>
                    <th>{t.war.col.tags}</th>
                    <th>{t.war.col.actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {matrix.map((w) => (
                    <tr key={w.id} className={w.id === active.id ? 'is-active' : ''}>
                      <td>{dynastyName(w.dynastyId)}</td>
                      <td>
                        <button type="button" className="warmatrix__name" onClick={() => onSelectWar(w.id)}>
                          {en ? w.nameEn : w.name}
                        </button>
                      </td>
                      <td>{en ? w.yearsEn : w.years}</td>
                      <td>{en ? w.sides[w.winner].nameEn : w.sides[w.winner].name}</td>
                      <td className="warmatrix__num">{winnerScore(w)}</td>
                      <td className="warmatrix__tags">{(en ? w.tagsEn : w.tags).join(' · ')}</td>
                      <td className="warmatrix__actions">
                        <button type="button" onClick={() => setSlot(0, w.id)}>A</button>
                        <button type="button" onClick={() => setSlot(1, w.id)}>B</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="warmatrix__empty">{t.war.noWars}</p>
          )}
        </section>
        </>
        )}
        {art && <ArtIndex art={art} onSelectArt={onSelectArt} en={en} t={t} />}
      </div>

      <div className="stage__right war-right">
        {!art && (
        <>
        <section className="wardetail">
          <header className="wardetail__head">
            <span className="wardetail__tag">{t.war.detail}</span>
            <h2>{en ? active.nameEn : active.name}</h2>
            <p className="wardetail__years">{en ? active.yearsEn : active.years}</p>
            <p className="wardetail__verdict">{en ? active.verdictEn : active.verdict}</p>
            <div className="wardetail__actions">
              <button type="button" onClick={() => setSlot(0, active.id)}>{t.war.setA}</button>
              <button type="button" onClick={() => setSlot(1, active.id)}>{t.war.setB}</button>
            </div>
          </header>

          <div className="warforces">
            <div className="warforces__sides">
              {active.sides.map((side, i) => (
                <div className={`warside ${i === active.winner ? 'is-winner' : ''}`} key={side.nameEn} style={{ '--fc': COLORS[i] }}>
                  <span className="warside__top">
                    <strong>{en ? side.nameEn : side.name}</strong>
                    {i === active.winner && <em>{t.war.winner}</em>}
                  </span>
                  <span className="warside__commander">{en ? side.commanderEn : side.commander}</span>
                  <b>{en ? side.troopsEn : `${side.troops} 万`}</b>
                </div>
              ))}
            </div>
            <ForceBars war={active} en={en} />
          </div>

          <blockquote className="warprinciple">
            <p>{en ? active.principle.quoteEn : active.principle.quote}</p>
            <div className="warprinciple__foot">
              <cite>{en ? active.principle.sourceEn : active.principle.source}</cite>
              <button type="button" onClick={() => onSelectArt(linkedArt.id)}>
                {t.war.artLink}
              </button>
            </div>
          </blockquote>

          <div className="warproscons">
            <Bullets
              kind="pro"
              title={t.war.pros}
              hint={t.war.prosHint}
              items={en ? active.prosEn : active.pros}
            />
            <Bullets
              kind="con"
              title={t.war.cons}
              hint={t.war.consHint}
              items={en ? active.consEn : active.cons}
            />
          </div>

          <div className="wardetail__mid">
            <div className="wardetail__radar">
              <Radar sets={dimSets} labels={dimLabels} />
              <div className="war-radar__legend">
                {active.sides.map((side, i) => (
                  <span key={side.nameEn} style={{ '--fc': COLORS[i] }}>
                    <i />{en ? side.nameEn : side.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="wardims">
              <h4>{t.war.dims}</h4>
              {WAR_DIMENSIONS.map((d, i) => (
                <div className="wardim" key={d.key}>
                  <span className="wardim__name">{dimLabels[i]}</span>
                  <span className="wardim__bars">
                    <i style={{ '--fc': COLORS[0], width: `${active.dims[i][0] * 20}%` }} />
                    <i style={{ '--fc': COLORS[1], width: `${active.dims[i][1] * 20}%` }} />
                  </span>
                  <span className="wardim__score">{active.dims[i][0]} : {active.dims[i][1]}</span>
                </div>
              ))}
              <p className="wardims__score">
                <b>{t.war.score}</b> {winnerScore(active)} / 5
              </p>
            </div>
          </div>

          <div className="wardetail__foot">
            <span><b>{t.war.turning}</b>{en ? active.turningEn : active.turning}</span>
            <span><b>{t.war.cost}</b>{en ? active.costEn : active.cost}</span>
          </div>
          <p className="wardetail__estimate">{t.war.estimate}</p>
        </section>

        <section className="warcompare">
          <header className="warcompare__head">
            <div>
              <span className="warcompare__tag">{t.war.compare}</span>
              <p>{t.war.compareHint}</p>
            </div>
          </header>
          <div className="warslots">
            <Slot war={a} slot={0} t={t} en={en} onSet={setSlot} dynastyName={dynastyName} />
            <Slot war={b} slot={1} t={t} en={en} onSet={setSlot} dynastyName={dynastyName} />
          </div>
          {compareSets.length > 0 && (
            <div className="warcompare__mid">
              <Radar sets={compareSets} labels={dimLabels} />
              <div className="warcompare__notes">
                <div>
                  <b>{t.war.commonTags}</b>
                  <p>{shared.length ? (en ? sharedEn : shared).join(' · ') : t.war.noCommon}</p>
                </div>
                {gap && (
                  <div>
                    <b>{t.war.gap}</b>
                    <p>{gap.name} · {gap.delta}</p>
                  </div>
                )}
                {!gap && compareSets.length === 2 && <p>{t.war.gapNone}</p>}
              </div>
            </div>
          )}
        </section>
        </>
        )}
        {art && (
          <ArtDetail
            art={art}
            en={en}
            t={t}
            dimLabels={dimLabels}
            dynastyId={dynastyId}
            dynastyName={dynastyName}
            onSelectWar={onSelectWar}
            onBack={() => onSelectArt(null)}
          />
        )}
      </div>
    </main>
  );
}
