'use client';
import { scrollToTarget } from '@/engine';
import { bundles, type Locale } from '@/data/locales';

export function CourtyardPlan({ locale }: { locale: Locale }) {
  const t = bundles[locale];
  const [dehlizLabel, bahraLabel, eyvanLabel] = t.anatomy.svgLabels;

  const jumpToStage = (idx: number) => {
    const ch = document.querySelectorAll<HTMLElement>('[data-chapter]')[idx];
    if (ch) scrollToTarget(ch);
  };

  return (
    <div className="anatomy__stage-inner" data-stage data-state="0">
      <div className="anatomy__stage-head">
        <span className="mono-meta">{t.anatomy.planHeadLeft}</span>
        <span className="mono-meta">{t.anatomy.planHeadRight}</span>
      </div>

      <div className="anatomy__diagram">
        <svg
          viewBox="0 0 420 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={t.anatomy.planAriaLabel}
        >
          {/* Outer basalt perimeter wall */}
          <rect x="28" y="28" width="364" height="364" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />
          <rect x="44" y="44" width="332" height="332" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />

          {/* Solar azimuth dial */}
          <g data-sun-dial style={{ transformOrigin: '210px 210px' }}>
            <circle cx="210" cy="210" r="154" stroke="currentColor" strokeOpacity="0.18" strokeDasharray="3 6" />
            <line x1="210" y1="36" x2="210" y2="70" stroke="#D9B266" strokeWidth="2" />
            <circle cx="210" cy="52" r="4.5" fill="#D9B266" />
          </g>

          {/* 01 Dehliz */}
          <g className="plan-zone plan-zone--0" data-stage-item>
            <path
              d="M44 336 H132 V376 H44 Z M98 286 H132 V336 H98 Z"
              fill="currentColor"
              fillOpacity="0.1"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M58 356 H115 V300" stroke="#7AD1C6" strokeWidth="1.5" strokeDasharray="4 3" />
            <text
              x={locale === 'ar' ? 214 : 148}
              y="352"
              textAnchor={locale === 'ar' ? 'end' : 'start'}
              fill="currentColor"
              fontSize="12"
              fontFamily="var(--f-mono)"
            >
              {dehlizLabel}
            </text>
          </g>

          {/* 02 Bahra */}
          <g className="plan-zone plan-zone--1" data-stage-item>
            <polygon
              points="210,162 244,176 258,210 244,244 210,258 176,244 162,210 176,176"
              fill="#7AD1C6"
              fillOpacity="0.14"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <circle cx="210" cy="210" r="16" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2" />
            <circle cx="210" cy="210" r="3.5" fill="#7AD1C6" />
            <text x="210" y="280" textAnchor="middle" fill="currentColor" fontSize="12" fontFamily="var(--f-mono)">
              {bahraLabel}
            </text>
          </g>

          {/* 03 Eyvan */}
          <g className="plan-zone plan-zone--2" data-stage-item>
            <path
              d="M150 44 H270 V128 H254 V60 H166 V128 H150 Z"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M166 128 Q210 86 254 128" stroke="#D9B266" strokeWidth="1.75" />
            <text x="210" y="96" textAnchor="middle" fill="currentColor" fontSize="12" fontFamily="var(--f-mono)">
              {eyvanLabel}
            </text>
          </g>
        </svg>
      </div>

      <div className="anatomy__stage-tabs" role="group" aria-label={t.anatomy.title}>
        {t.anatomy.stages.map((st, idx) => (
          <button
            key={st.code}
            type="button"
            className="stage-tab"
            data-stage-tab={idx}
            onClick={() => jumpToStage(idx)}
          >
            <span className="mono-meta">{st.code}</span>
            <span>{st.name}</span>
          </button>
        ))}
      </div>

      <div className="anatomy__stage-foot">
        <span className="mono-meta">{t.anatomy.planFootLeft}</span>
        <span className="mono-meta">{t.anatomy.planFootRight}</span>
      </div>
    </div>
  );
}
