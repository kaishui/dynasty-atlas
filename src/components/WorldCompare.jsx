import React from 'react';

export default function WorldCompare({ period }) {
  return (
    <section className="wsection wsection--card">
      <h3 className="wsection__title">
        同一时间轴上 <span>中国 ↔ 世界</span>
      </h3>
      <div className="wcompare">
        <div className="wcompare__head">
          <span>年份</span>
          <span>中国</span>
          <span>世界</span>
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
