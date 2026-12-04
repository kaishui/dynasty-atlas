import React from 'react';
import { useI18n } from '../i18n/LangContext.jsx';

const MAX = 1400;

export default function CompareStrip({ dynasties, activeId, onSelect }) {
  const { t } = useI18n();
  return (
    <section className="compare">
      <header className="compare__head">
        <h2>{t.compareTitle}</h2>
        <p>{t.compareNote}</p>
      </header>
      <div className="compare__body">
        {dynasties.map((d) => (
          <button
            type="button"
            key={d.id}
            className={`cmp-row ${d.id === activeId ? 'is-active' : ''}`}
            onClick={() => onSelect(d.id)}
            style={{ '--c': d.color }}
          >
            <span className="cmp-row__name">{d.name}</span>
            <span className="cmp-row__track">
              <span className="cmp-row__bar" style={{ width: `${(d.area / MAX) * 100}%` }} />
            </span>
            <span className="cmp-row__val">{t.area(d.area)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
