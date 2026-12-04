import React from 'react';
import { useI18n } from '../i18n/LangContext.jsx';

export default function Section({ title, en, count, open, onToggle, children }) {
  const { t } = useI18n();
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
        <span>{open ? t.collapse : t.showMore}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M1 3.2 L5 7.2 L9 3.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
    </section>
  );
}
