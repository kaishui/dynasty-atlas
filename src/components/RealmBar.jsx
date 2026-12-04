import React from 'react';
import { useI18n } from '../i18n/LangContext.jsx';

export default function RealmBar({ realms, activeId, onSelect }) {
  const { t } = useI18n();
  return (
    <nav className="realmbar" aria-label={t.realmPicker}>
      <span className="realmbar__label">{t.realmTitle}</span>
      <div className="realmbar__list">
        {realms.map((r) => (
          <button
            key={r.id}
            type="button"
            className={`realmbar__item ${r.id === activeId ? 'is-active' : ''}`}
            onClick={() => onSelect(r.id)}
            aria-pressed={r.id === activeId}
            style={{ '--rc': r.color }}
          >
            <span className="realmbar__dot" />
            <span className="realmbar__name">{r.name}</span>
            <span className="realmbar__years">{r.years}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
