import React from 'react';

function Section({ title, en, count, open, onToggle, children }) {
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
  const isOpen = (key) => expandAll || !!openMap[key];
  const figuresShown = isOpen('figures') ? period.figures : period.figures.slice(0, 3);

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
              <span className="panel__pinyin">列国别史</span>
            </div>
          </div>
          <p className="panel__years">{period.years}</p>
          <p className="panel__tagline">{period.tagline}</p>
        </header>

        <blockquote className="quote" key={`${period.id}-q`}>
          <p>{period.quote.text}</p>
          <cite>— {period.quote.from}</cite>
        </blockquote>

        <div className="stats">
          <Stat label="都城" value={period.capital} />
          <Stat label="疆域（示意）" value={`${period.area} 万 km²`} />
          <Stat label="人口" value={period.pop} />
          <Stat label="历时" value={`约 ${period.span} 年`} />
        </div>

        <div className="covered">
          <div className="covered__head">
            <span>当时的主要地区</span>
            <em>{period.lands.length} 处</em>
          </div>
          <div className="covered__chips">
            {period.lands.map((n) => (
              <span key={n} className="chip">{n}</span>
            ))}
          </div>
          <p className="covered__note">
            按该时期的政治核心区与影响范围列举，边界为示意；古地名与今地名并非一一对应。
          </p>
        </div>

        <div className="realm-china">
          <div className="realm-china__head">
            <span className="cn-brief__label">同一时代的中国</span>
            <em>{period.china.label}</em>
          </div>
          <button type="button" className="ghost-btn" onClick={() => onJumpChina(period.china.id)}>
            看中国疆域 →
          </button>
        </div>

        <div className="panel__actions">
          <button type="button" className="ghost-btn" onClick={onExpandAll}>
            {expandAll ? '收起全部详解' : '展开全部详解'}
          </button>
          <span className="panel__hint">← → 切换时期</span>
        </div>

        <Section
          title="时代特征"
          en="Character"
          count={`${period.highlights.length} 条`}
          open={isOpen('features')}
          onToggle={() => onToggleSection('features')}
        >
          <ul className="feature-list">
            {period.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          {isOpen('features') && (
            <div className="long-text">
              <p className="long-text__lead">{period.politics.lead}</p>
              {period.politics.long.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}
        </Section>

        <Section
          title="文人与思想"
          en="Letters"
          count={`${period.figures.length} 位`}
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
                {isOpen('figures') && <p className="poet__note">{p.note}</p>}
              </article>
            ))}
          </div>
          {!isOpen('figures') && period.figures.length > 3 && (
            <p className="sec__hint">另有 {period.figures.length - 3} 位，展开查看全部</p>
          )}
        </Section>

        <Section
          title="商业与制度"
          en="Economy"
          count={`${period.business.length} 例`}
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
                  {isOpen('business') && <p className="biz__detail">{b.detail}</p>}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section
          title="战争与变局"
          en="Wars"
          count={`${period.wars.length} 役`}
          open={isOpen('wars')}
          onToggle={() => onToggleSection('wars')}
        >
          <ol className="war-list">
            {period.wars.map((w, i) => (
              <li className="war" key={`${w.year}-${w.name}`}>
                <span className="war__year">{w.year}</span>
                <div className="war__main">
                  <span className="war__name">{w.name}</span>
                  {isOpen('wars') && <p className="war__result">{w.result}</p>}
                  {!isOpen('wars') && i === period.wars.length - 1 && (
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
