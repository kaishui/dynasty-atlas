import React from 'react';
import { PROVINCES } from '../data/provinces.js';

const SHORT = Object.fromEntries(PROVINCES.map((p) => [p.name, p.short]));

function Section({ id, title, en, count, open, onToggle, children }) {
  return (
    <section className={`sec ${open ? 'is-open' : ''}`} style={{ '--c': 'var(--accent)' }}>
      <header className="sec__head">
        <div className="sec__titles">
          <h3>{title}</h3>
          <span className="sec__en">{en}</span>
        </div>
        <span className="sec__count">{count}</span>
      </header>
      <div className="sec__body">{children}</div>
      <button type="button" className="more-btn" onClick={onToggle} aria-expanded={open}>
        <span>{open ? '收起' : 'Show more detail'}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M1 3.2 L5 7.2 L9 3.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
    </section>
  );
}

function Stat({ label, value, sub }) {
  return (
    <div className="stat">
      <span className="stat__label">{label}</span>
      <span className="stat__value">{value}</span>
      {sub && <span className="stat__sub">{sub}</span>}
    </div>
  );
}

export default function DetailPanel({ dynasty, covered = [], regions = [], expandAll, openMap, onToggleSection, onExpandAll, panelRef }) {
  const isOpen = (key) => expandAll || !!openMap[key];
  const poetsShown = isOpen('poets') ? dynasty.poets : dynasty.poets.slice(0, 3);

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
          <p className="panel__years">{dynasty.years}</p>
          <p className="panel__tagline">{dynasty.tagline}</p>
        </header>

        <blockquote className="quote" key={`${dynasty.id}-q`}>
          <p>{dynasty.quote.text}</p>
          <cite>— {dynasty.quote.from}</cite>
        </blockquote>

        <div className="stats">
          <Stat label="都城" value={dynasty.capital} />
          <Stat label="疆域（示意）" value={`${dynasty.area} 万 km²`} />
          <Stat label="人口" value={dynasty.pop} />
          <Stat label="历时" value={`约 ${dynasty.span} 年`} />
        </div>

        <div className="covered">
          <div className="covered__head">
            <span>今日对应省区</span>
            <em>{covered.length} 个</em>
          </div>
          <div className="covered__chips">
            {covered.length ? (
              covered.map((n) => (
                <span key={n} className="chip">{SHORT[n] || n}</span>
              ))
            ) : (
              <span className="covered__empty">该时期政权未覆盖当代省域中心</span>
            )}
          </div>
          {regions.length > 0 && (
            <p className="covered__regions">
              <span>当时建置</span>
              {regions.join(' · ')}
            </p>
          )}
          <p className="covered__note">按省级行政中心是否落在该时期疆域内判断；建置名称为今省域的近似归属，仅作参照。</p>
        </div>

        <div className="panel__actions">
          <button type="button" className="ghost-btn" onClick={onExpandAll}>
            {expandAll ? '收起全部详解' : '展开全部详解'}
          </button>
          <span className="panel__hint">← → 切换朝代</span>
        </div>

        <Section
          id="features"
          title="时代特征"
          en="Character"
          count={`${dynasty.highlights.length} 条`}
          open={isOpen('features')}
          onToggle={() => onToggleSection('features')}
        >
          <ul className="feature-list">
            {dynasty.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          {isOpen('features') && (
            <div className="long-text">
              <p className="long-text__lead">{dynasty.politics.lead}</p>
              {dynasty.politics.long.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}
        </Section>

        <Section
          id="poets"
          title="诗人与文学"
          en="Poets"
          count={`${dynasty.poets.length} 位`}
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
                <p className="poet__quote">「{p.quote}」</p>
                {isOpen('poets') && <p className="poet__note">{p.note}</p>}
              </article>
            ))}
          </div>
          {!isOpen('poets') && dynasty.poets.length > 3 && (
            <p className="sec__hint">另有 {dynasty.poets.length - 3} 位诗人，展开查看全部</p>
          )}
        </Section>

        <Section
          id="business"
          title="经典商业模式"
          en="Business"
          count={`${dynasty.business.length} 例`}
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
                  {isOpen('business') && <p className="biz__detail">{b.detail}</p>}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="wars"
          title="战争与变局"
          en="Wars"
          count={`${dynasty.wars.length} 役`}
          open={isOpen('wars')}
          onToggle={() => onToggleSection('wars')}
        >
          <ol className="war-list">
            {dynasty.wars.map((w, i) => (
              <li className="war" key={`${w.year}-${w.name}`}>
                <span className="war__year">{w.year}</span>
                <div className="war__main">
                  <span className="war__name">{w.name}</span>
                  {isOpen('wars') && <p className="war__result">{w.result}</p>}
                  {!isOpen('wars') && i === dynasty.wars.length - 1 && (
                    <span className="war__more">… 展开可看每役结果</span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {expandAll && (
          <section className="sec sec--deep">
            <header className="sec__head">
              <div className="sec__titles">
                <h3>深度解读</h3>
                <span className="sec__en">Deep Dive</span>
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
