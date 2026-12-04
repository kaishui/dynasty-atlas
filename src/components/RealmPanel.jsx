import React from 'react';
import { useI18n } from '../i18n/LangContext.jsx';
import Section from './Section.jsx';

function Stat({ label, value, sub }) {
  return (
    <div className="stat">
      <span className="stat__label">{label}</span>
      <span className="stat__value">{value}</span>
      {sub && <span className="stat__sub">{sub}</span>}
    </div>
  );
}

export default function RealmPanel({
  realm,
  period,
  expandAll,
  openMap,
  onToggleSection,
  onExpandAll,
  onJumpChina,
  panelRef,
}) {
  const { lang, t } = useI18n();
  const en = lang === 'en';
  const isOpen = (key) => expandAll || !!openMap[key];
  const figuresShown = isOpen('figures') ? period.figures : period.figures.slice(0, 3);
  const hasQuote = period.quote && period.quote.text && period.quote.text !== '——';

  return (
    <aside className="panel" ref={panelRef}>
      <div className="panel__inner">
        <header className="panel__head" key={`${realm.id}-${period.id}`}>
          <div className="panel__realm">
            <span className="panel__realmName" style={{ color: realm.color }}>
              {realm.name}
            </span>
            <span className="panel__realmYears">{realm.years}</span>
          </div>
          <div className="panel__titleRow">
            <h2 className="panel__name">{period.name}</h2>
            <div className="panel__meta">
              <span className="panel__full">{period.full}</span>
              <span className="panel__pinyin">{t.realmPanelTag}</span>
            </div>
          </div>
          <p className="panel__years">{period.years}</p>
          <p className="panel__tagline">{period.tagline}</p>
        </header>

        {hasQuote && (
          <blockquote className="quote" key={`${period.id}-q`}>
            <p>{period.quote.text}</p>
            <cite>— {period.quote.from}</cite>
          </blockquote>
        )}

        <div className="stats">
          <Stat label={t.statCapital} value={period.capital} />
          <Stat label={t.statArea} value={`${period.area} ${t.areaUnit}`} />
          <Stat label={t.statPop} value={period.pop} />
          <Stat label={t.statSpan} value={t.statSpanValue(period.span)} />
        </div>

        <div className="covered">
          <div className="covered__head">
            <span>{t.lands}</span>
            <em>{en ? t.placeCount(period.lands.length) : `${period.lands.length} 处`}</em>
          </div>
          <div className="covered__chips">
            {period.lands.map((n) => (
              <span key={n} className="chip">{n}</span>
            ))}
          </div>
          <p className="covered__note">{t.landsNote}</p>
        </div>

        <div className="realm-china">
          <div className="realm-china__head">
            <span className="cn-brief__label">{t.chinaSameTime}</span>
            <em>{period.china.label}</em>
          </div>
          <button type="button" className="ghost-btn" onClick={() => onJumpChina(period.china.id)}>
            {t.jumpChina}
          </button>
        </div>

        <div className="panel__actions">
          <button type="button" className="ghost-btn" onClick={onExpandAll}>
            {expandAll ? t.collapseAll : t.expandAll}
          </button>
          <span className="panel__hint">{t.switchPeriod}</span>
        </div>

        <Section
          title={t.sections.features.title}
          en={t.sections.features.en}
          count={t.charCount(period.highlights.length)}
          open={isOpen('features')}
          onToggle={() => onToggleSection('features')}
        >
          <ul className="feature-list">
            {period.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          {isOpen('features') && period.politics.lead && (
            <div className="long-text">
              <p className="long-text__lead">{period.politics.lead}</p>
              {period.politics.long.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}
        </Section>

        {period.figures.length > 0 && (
          <Section
            title={t.sections.figures.title}
            en={t.sections.figures.en}
            count={t.figureCount(period.figures.length)}
            open={isOpen('figures')}
            onToggle={() => onToggleSection('figures')}
          >
            <div className="poet-grid">
              {figuresShown.map((p) => (
                <article className="poet" key={p.name}>
                  <div className="poet__top">
                    <span className="poet__name">{p.name}</span>
                    <span className="poet__work">{p.work}</span>
                  </div>
                  {p.quote && p.quote !== '——' && <p className="poet__quote">「{p.quote}」</p>}
                  {isOpen('figures') && p.note && <p className="poet__note">{p.note}</p>}
                </article>
              ))}
            </div>
            {!isOpen('figures') && period.figures.length > 3 && (
              <p className="sec__hint">{t.figuresMore(period.figures.length - 3)}</p>
            )}
          </Section>
        )}

        {period.business.length > 0 && (
          <Section
            title={t.sections.businessRealm.title}
            en={t.sections.businessRealm.en}
            count={t.bizCount(period.business.length)}
            open={isOpen('business')}
            onToggle={() => onToggleSection('business')}
          >
            <div className="biz-list">
              {period.business.map((b, i) => (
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

        {period.wars.length > 0 && (
          <Section
            title={t.sections.wars.title}
            en={t.sections.wars.en}
            count={t.warCount(period.wars.length)}
            open={isOpen('wars')}
            onToggle={() => onToggleSection('wars')}
          >
            <ol className="war-list">
              {period.wars.map((w, i) => (
                <li className="war" key={`${w.year}-${w.name}`}>
                  <span className="war__year">{w.year}</span>
                  <div className="war__main">
                    <span className="war__name">{w.name}</span>
                    {isOpen('wars') && w.result && <p className="war__result">{w.result}</p>}
                    {!isOpen('wars') && i === period.wars.length - 1 && (
                      <span className="war__more">{t.warsMore}</span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {expandAll && period.deepDive.length > 0 && (
          <section className="sec sec--deep">
            <header className="sec__head">
              <div className="sec__titles">
                <h3>{t.sections.deep.title}</h3>
                <span className="sec__en">{t.sections.deep.en}</span>
              </div>
            </header>
            <div className="long-text">
              {period.deepDive.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        )}
      </div>
    </aside>
  );
}
