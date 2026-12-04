import React, { useEffect } from 'react';
import { PROVINCES } from '../data/provinces.js';
import { MODERN_PLACE, MODERN_PLACE_EN, OLD_PLACE_EN } from '../data/placeModern.js';
import { useI18n } from '../i18n/LangContext.jsx';
import { PROVINCE_EN } from '../i18n/en/provinces.js';
import { REGION_EN } from '../i18n/en/regions.js';
import Section from './Section.jsx';

const SHORT = Object.fromEntries(PROVINCES.map((p) => [p.name, p.short]));

// 地图上的战场标记 → 战事条目（按朝代区分同名地点）
const BATTLE_WAR = {
  'pre-qin': { 长平: '长平之战', 郢: '秦灭六国' },
  qin: { 番禺: '南征百越' },
  sanguo: { 官渡: '官渡之战', 赤壁: '赤壁之战', 街亭: '诸葛亮北伐' },
  tang: { 渔阳: '安史之乱', 怛罗斯: '怛罗斯之战' },
  song: { 澶州: '澶渊之盟', 崖山: '崖山海战' },
  ming: { 土木堡: '土木堡之变', 萨尔浒: '萨尔浒之战' },
  qing: { 山海关: '清军入关', 虎门: '鸦片战争', 雅克萨: '雅克萨之战' },
};

function Stat({ label, value, sub }) {
  return (
    <div className="stat">
      <span className="stat__label">{label}</span>
      <span className="stat__value">{value}</span>
      {sub && <span className="stat__sub">{sub}</span>}
    </div>
  );
}

export default function DetailPanel({
  dynasty,
  covered = [],
  regions = [],
  expandAll,
  openMap,
  onToggleSection,
  onExpandAll,
  panelRef,
  period,
  areaDelta,
  battleFocus,
}) {
  const { lang, t } = useI18n();
  const en = lang === 'en';
  const isOpen = (key) => expandAll || !!openMap[key];

  // 点地图上的战场后，把对应战事滚入视野
  const warTarget = battleFocus
    ? BATTLE_WAR[dynasty.id]?.[battleFocus] || dynasty.wars.find((w) => w.name.includes(battleFocus))?.name
    : null;
  useEffect(() => {
    if (!battleFocus || !warTarget || !panelRef?.current) return;
    const el = panelRef.current.querySelector(`[data-war="${warTarget}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [battleFocus, warTarget, panelRef]);

  const poetsShown = isOpen('poets') ? dynasty.poets : dynasty.poets.slice(0, 3);
  const hasQuote = dynasty.quote && dynasty.quote.text && dynasty.quote.text !== '——';
  const modernPlaces = (dynasty.places || [])
    .map((p) => [
      en ? OLD_PLACE_EN[p.name] || p.name : p.name,
      en ? MODERN_PLACE_EN[p.name] : MODERN_PLACE[p.name],
    ])
    .filter(([, now]) => !!now)
    .slice(0, 8);

  return (
    <aside className="panel" ref={panelRef}>
      <div className="panel__inner">
        <header className="panel__head" key={dynasty.id}>
          <div className="panel__titleRow">
            <h2 className="panel__name">{dynasty.name}</h2>
            <div className="panel__meta">
              <span className="panel__full">{dynasty.full}</span>
              <span className="panel__pinyin">{dynasty.pinyin}</span>
            </div>
          </div>
          {period && (
            <p className="panel__period">
              <span>{t.periods}</span>
              {en ? period.nameEn : period.name}
              <em>{en ? period.yearsEn : period.years}</em>
            </p>
          )}
          <p className="panel__years">{dynasty.years}</p>
          <p className="panel__tagline">{dynasty.tagline}</p>
        </header>

        {hasQuote && (
          <blockquote className="quote" key={`${dynasty.id}-q`}>
            <p>{dynasty.quote.text}</p>
            <cite>— {dynasty.quote.from}</cite>
          </blockquote>
        )}

        <div className="stats">
          <Stat label={t.statCapital} value={dynasty.capital} />
          <Stat
            label={t.statArea}
            value={t.area(dynasty.area)}
            sub={areaDelta ? t.areaDelta(areaDelta) : undefined}
          />
          <Stat label={t.statPop} value={dynasty.pop} />
          <Stat label={t.statSpan} value={t.statSpanValue(dynasty.span)} />
        </div>

        {period && (
          <div className="period-note">
            <div className="period-note__head">
              <span>{t.periodBrief}</span>
              <em>{en ? period.taglineEn : period.tagline}</em>
            </div>
            <p>{en ? period.noteEn : period.note}</p>
          </div>
        )}

        <div className="covered">
          <div className="covered__head">
            <span>{t.covered}</span>
            <em>{en ? t.provCount(covered.length) : `${covered.length} 个`}</em>
          </div>
          <div className="covered__chips">
            {covered.length ? (
              covered.map((n) => (
                <span key={n} className="chip">{en ? PROVINCE_EN[n] || n : SHORT[n] || n}</span>
              ))
            ) : (
              <span className="covered__empty">{t.coveredEmpty}</span>
            )}
          </div>
          {regions.length > 0 && (
            <p className="covered__regions">
              <span>{t.coveredRegions}</span>
              {regions.map((n) => (en ? REGION_EN[n] || n : n)).join(' · ')}
            </p>
          )}
          <p className="covered__note">{t.coveredNote}</p>
        </div>

        {modernPlaces.length > 0 && (
          <div className="then-now">
            <span className="then-now__label">{t.modernPlaces}</span>
            <div className="then-now__list">
              {modernPlaces.map(([oldName, now]) => (
                <span className="then-now__item" key={oldName}>
                  <b>{oldName}</b>
                  <i>→</i>
                  {now}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="panel__actions">
          <button type="button" className="ghost-btn" onClick={onExpandAll}>
            {expandAll ? t.collapseAll : t.expandAll}
          </button>
          <span className="panel__hint">{t.switchDynasty}</span>
        </div>

        <Section
          title={t.sections.features.title}
          en={t.sections.features.en}
          count={t.charCount(dynasty.highlights.length)}
          open={isOpen('features')}
          onToggle={() => onToggleSection('features')}
        >
          <ul className="feature-list">
            {dynasty.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          {isOpen('features') && dynasty.politics.lead && (
            <div className="long-text">
              <p className="long-text__lead">{dynasty.politics.lead}</p>
              {dynasty.politics.long.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}
        </Section>

        {dynasty.poets.length > 0 && (
          <Section
            title={t.sections.poets.title}
            en={t.sections.poets.en}
            count={t.figureCount(dynasty.poets.length)}
            open={isOpen('poets')}
            onToggle={() => onToggleSection('poets')}
          >
            <div className="poet-grid">
              {poetsShown.map((p) => (
                <article className="poet" key={p.name}>
                  <div className="poet__top">
                    <span className="poet__name">{p.name}</span>
                    <span className="poet__work">{p.work}</span>
                  </div>
                  {p.quote && <p className="poet__quote">「{p.quote}」</p>}
                  {isOpen('poets') && p.note && <p className="poet__note">{p.note}</p>}
                </article>
              ))}
            </div>
            {!isOpen('poets') && dynasty.poets.length > 3 && (
              <p className="sec__hint">{t.poetsMore(dynasty.poets.length - 3)}</p>
            )}
          </Section>
        )}

        {dynasty.business.length > 0 && (
          <Section
            title={t.sections.businessCn.title}
            en={t.sections.businessCn.en}
            count={t.bizCount(dynasty.business.length)}
            open={isOpen('business')}
            onToggle={() => onToggleSection('business')}
          >
            <div className="biz-list">
              {dynasty.business.map((b, i) => (
                <article className="biz" key={b.name}>
                  <span className="biz__no">{String(i + 1).padStart(2, '0')}</span>
                  <div className="biz__main">
                    <div className="biz__top">
                      <span className="biz__name">{b.name}</span>
                      <span className="biz__model">{b.model}</span>
                    </div>
                    {isOpen('business') && b.detail && <p className="biz__detail">{b.detail}</p>}
                  </div>
                </article>
              ))}
            </div>
          </Section>
        )}

        {dynasty.wars.length > 0 && (
          <Section
            title={t.sections.wars.title}
            en={t.sections.wars.en}
            count={t.warCount(dynasty.wars.length)}
            open={isOpen('wars')}
            onToggle={() => onToggleSection('wars')}
          >
            <ol className="war-list">
              {dynasty.wars.map((w, i) => (
                <li
                  className={`war ${warTarget === w.name ? 'is-focus' : ''}`}
                  key={`${w.year}-${w.name}`}
                  data-war={w.name}
                >
                  <span className="war__year">{w.year}</span>
                  <div className="war__main">
                    <span className="war__name">{w.name}</span>
                    {isOpen('wars') && w.result && <p className="war__result">{w.result}</p>}
                    {!isOpen('wars') && i === dynasty.wars.length - 1 && (
                      <span className="war__more">{t.warsMore}</span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {expandAll && dynasty.deepDive.length > 0 && (
          <section className="sec sec--deep">
            <header className="sec__head">
              <div className="sec__titles">
                <h3>{t.sections.deep.title}</h3>
                <span className="sec__en">{t.sections.deep.en}</span>
              </div>
            </header>
            <div className="long-text">
              {dynasty.deepDive.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        )}
      </div>
    </aside>
  );
}
