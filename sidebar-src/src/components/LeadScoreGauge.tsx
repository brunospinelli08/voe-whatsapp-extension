// LeadScoreGauge.tsx
// Velocímetro de Lead Score (0–100) — mesmo desenho do LeadScoreGauge da VOE
// (web: src/components/ui/LeadScoreGauge.tsx). Mesmas faixas/cores do
// LeadScoreBadge; só muda a forma de mostrar.

import { useId } from 'react'
import type { ScoreBand } from '../hooks/useLeadScoringConfig'
import { getBandForScore } from './LeadScoreBadge'

interface Props {
  score: number
  bands: ScoreBand[]
}

// Arco de meia-lua: centro (60,58), raio 46 — de 0 (esquerda) a 100 (direita).
const ARC = 'M 14 58 A 46 46 0 0 1 106 58'

export function LeadScoreGauge({ score, bands }: Props) {
  const gradientId = useId()
  const value = Math.max(0, Math.min(100, Math.round(score || 0)))
  const band = getBandForScore(bands, value)
  const color = band?.color ?? '#94a3b8'

  return (
    <div className="lead-score-gauge">
      <div className="lead-score-gauge-temp">
        <span className="lead-score-gauge-caption">Temperatura</span>
        <span className="lead-score-gauge-band" style={{ color }}>{band?.label ?? '—'}</span>
      </div>
      <div
        className="lead-score-gauge-meter"
        title={band ? `${value} pontos — ${band.label}` : `${value} pontos`}
      >
        <span className="lead-score-gauge-caption">Lead score</span>
        <svg width="120" height="66" viewBox="0 0 120 66" role="img" aria-label={`Lead score ${value} de 100`}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={color} stopOpacity={0.45} />
              <stop offset="100%" stopColor={color} />
            </linearGradient>
          </defs>
          <path d={ARC} fill="none" className="lead-score-gauge-track" strokeWidth={10} strokeLinecap="round" />
          {value > 0 && (
            <path
              d={ARC}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth={10}
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray={`${value} 100`}
            />
          )}
          <text x="60" y="56" textAnchor="middle" className="lead-score-gauge-number">{value}</text>
        </svg>
        <div className="lead-score-gauge-ends">
          <span>0</span>
          <span>100</span>
        </div>
      </div>
    </div>
  )
}
