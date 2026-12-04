import React from 'react';

export default function PeriodBar({ periods, activeId, onSelect, label, color }) {
  if (!periods || periods.length < 2) return null;
  return (
    <nav className="periodbar" aria-label={label}>
      <span className="periodbar__label">{label}</span>
      <div className="periodbar__list">
        {periods.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`periodbar__item ${p.id === activeId ? 'is-active' : ''}`}
            onClick={() => onSelect(p.id)}
            aria-pressed={p.id === activeId}
            style={{ '--pc': color }}
          >
            <span className="periodbar__dot" />
            <span className="periodbar__name">{p.name}</span>
            <span className="periodbar__years">{p.years}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
