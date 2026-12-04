import React from 'react';

const MAX = 1400;

export default function CompareStrip({ dynasties, activeId, onSelect }) {
  return (
    <section className="compare">
      <header className="compare__head">
        <h2>疆域面积横向对照</h2>
        <p>单位：万平方公里。数值为各时期最大控制范围的教学估算，不同史料差异较大，仅作量级比较。</p>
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
            <span className="cmp-row__val">{d.area}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
