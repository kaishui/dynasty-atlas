import React from 'react';
import { useI18n } from '../i18n/LangContext.jsx';

export default function CampaignBar({ campaign, stepIndex, playing, onPlay, onStep, onJump, onClose }) {
  const { lang, t } = useI18n();
  if (!campaign) return null;
  const c = t.campaign;
  const en = lang === 'en';
  const step = campaign.steps[stepIndex];
  const last = campaign.steps.length - 1;

  return (
    <div className="campaign-bar">
      <div className="campaign-bar__top">
        <span className="campaign-bar__tag">{c.title}</span>
        <strong className="campaign-bar__name">{en ? campaign.nameEn : campaign.name}</strong>
        <em className="campaign-bar__years">{en ? campaign.yearsEn : campaign.years}</em>
        <button type="button" className="campaign-bar__close" onClick={onClose} aria-label={c.exit}>
          ×
        </button>
      </div>

      <div className="campaign-bar__step">
        <span className="campaign-bar__at">{en ? step.atEn : step.at}</span>
        <span className="campaign-bar__label">{en ? step.labelEn : step.label}</span>
      </div>
      <p className="campaign-bar__note">{en ? step.noteEn : step.note}</p>

      <div className="campaign-bar__controls">
        <button
          type="button"
          className="cam-btn"
          onClick={() => onStep(-1)}
          disabled={stepIndex === 0}
          aria-label={c.prev}
        >
          ‹
        </button>
        <button type="button" className="cam-btn cam-btn--play" onClick={onPlay} aria-label={playing ? c.pause : c.play}>
          {playing ? '❙❙' : '▶'}
        </button>
        <button
          type="button"
          className="cam-btn"
          onClick={() => onStep(1)}
          disabled={stepIndex === last}
          aria-label={c.next}
        >
          ›
        </button>

        <div className="cam-dots" role="tablist" aria-label={c.title}>
          {campaign.steps.map((s, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === stepIndex}
              className={`cam-dot ${i === stepIndex ? 'is-on' : ''} ${i < stepIndex ? 'is-done' : ''}`}
              onClick={() => onJump(i)}
              title={en ? s.labelEn : s.label}
            />
          ))}
        </div>

        <span className="cam-count">
          {stepIndex + 1} / {campaign.steps.length}
        </span>
      </div>
    </div>
  );
}
