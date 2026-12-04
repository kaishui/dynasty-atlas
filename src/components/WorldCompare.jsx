import React from 'react';
import { useI18n } from '../i18n/LangContext.jsx';

export default function WorldCompare({ period }) {
  const { t } = useI18n();
  return (
    <section className="wsection wsection--card">
      <h3 className="wsection__title">
        {t.compareTitleRow}
      </h3>
      <div className="wcompare">
        <div className="wcompare__head">
          <span>{t.compareHead.year}</span>
          <span>{t.compareHead.cn}</span>
          <span>{t.compareHead.world}</span>
        </div>
        {period.compare.map((c) => (
          <div key={c.year + c.cn} className="wcompare__row">
            <span className="wcompare__year">{c.year}</span>
            <span className="wcompare__cn">{c.cn}</span>
            <span className="wcompare__world">{c.world}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
