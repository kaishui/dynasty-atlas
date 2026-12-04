import React from 'react';

export default function Timeline({ items, dynasties, activeId, onSelect, label }) {
  const list = items || dynasties;
  return (
    <nav className={`timeline ${items ? 'timeline--periods' : ''}`} aria-label={label || '朝代时间轴'}>
      <div className="timeline__line" aria-hidden="true" />
      {list.map((d, i) => (
        <button
          key={d.id}
          type="button"
          className={`tl-item ${d.id === activeId ? 'is-active' : ''}`}
          onClick={() => onSelect(d.id)}
          aria-current={d.id === activeId}
          style={{ '--c': d.color }}
        >
          <span className="tl-item__dot" />
          <span className="tl-item__name">{d.name}</span>
          <span className="tl-item__years">{d.years}</span>
          <span className="tl-item__idx">{String(i + 1).padStart(2, '0')}</span>
        </button>
      ))}
    </nav>
  );
}
