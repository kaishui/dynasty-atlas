import React from 'react';

export default function RealmBar({ realms, activeId, onSelect }) {
  return (
    <nav className="realmbar" aria-label="地区选择">
      <span className="realmbar__label">列国志</span>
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
