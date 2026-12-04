import React, { useEffect, useRef } from 'react';
import { useI18n } from '../i18n/LangContext.jsx';

export default function WorldPanel({ dynasty, period, activeRegion, onSelectRegion }) {
  const { t } = useI18n();
  const cardRefs = useRef([]);

  useEffect(() => {
    if (activeRegion == null) return;
    const el = cardRefs.current[activeRegion];
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [activeRegion]);

  return (
    <aside className="panel world-panel">
      <div className="panel__inner">
        <header className="panel__head" key={dynasty.id}>
          <div className="panel__titleRow">
            <h2 className="panel__name">{t.worldTitle}</h2>
            <div className="panel__meta">
              <span className="panel__full">{period.era}</span>
              <span className="panel__pinyin">World</span>
            </div>
          </div>
          <p className="panel__tagline">{period.headline}</p>
          <p className="world-panel__summary">{period.summary}</p>
        </header>

        <div className="world-panel__list">
          {period.regions.map((r, i) => (
            <article
              key={r.name}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={`wcard ${activeRegion === i ? 'is-active' : ''}`}
              style={{ '--mc': r.accent }}
              onClick={() => onSelectRegion(activeRegion === i ? null : i)}
            >
              <div className="wcard__head">
                <span className="wcard__dot" />
                <h3>{r.name}</h3>
                <span className="wcard__entity">{r.entity}</span>
              </div>
              <ul className="wcard__list">
                {r.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="world-panel__note">{t.worldNote}</p>
      </div>
    </aside>
  );
}
