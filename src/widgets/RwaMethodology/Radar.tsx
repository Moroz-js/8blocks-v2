import type { CSSProperties } from 'react'
import clsx from 'clsx'
import styles from './RwaMethodology.module.scss'

type Anchor = 'start' | 'middle' | 'end'

/** Octagon vertex i (clockwise from the top) at radius r around (cx, cy). */
const vertex = (cx: number, cy: number, r: number, i: number) => {
  const angle = -Math.PI / 2 + (i * Math.PI) / 4
  return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)] as const
}

const polygon = (cx: number, cy: number, radii: readonly number[]) =>
  radii.map((r, i) => vertex(cx, cy, r, i).map((v) => v.toFixed(1)).join(',')).join(' ')

function Grid({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <>
      {[1 / 3, 2 / 3, 1].map((k) => (
        <polygon key={k} points={polygon(cx, cy, Array(8).fill(r * k))} className={k === 1 ? styles.ringOuter : styles.ring} />
      ))}
      {Array.from({ length: 8 }, (_, i) => {
        const [x, y] = vertex(cx, cy, r, i)
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} className={styles.spoke} data-i={i} />
      })}
    </>
  )
}

/** Block weights as shares of the outer ring (fees and the asset weigh the most). */
const WEIGHTS = [0.82, 0.7, 0.5, 0.6, 0.8, 0.47, 0.3, 0.38]
const BLOCK_LABELS: [x: number, y: number, anchor: Anchor][] = [
  [297.5, 50, 'middle'],
  [424.8, 102.7, 'start'],
  [477.5, 237, 'start'],
  [424.8, 371.3, 'start'],
  [297.5, 424, 'middle'],
  [170.2, 371.3, 'end'],
  [117.5, 237, 'end'],
  [170.2, 102.7, 'end'],
]
const BLOCK_TIPS: [x: number, y: number][] = [
  [190.5, 76],
  [369, 128.7],
  [369, 263],
  [369, 282.3],
  [190.5, 352],
  [12, 299.3],
  [12, 263],
  [12, 128.7],
]

const pct = (x: number, y: number): CSSProperties => ({ left: `${(x / 595) * 100}%`, top: `${(y / 462) * 100}%` })

/** Eight weighted blocks: labels reveal what each block checks on hover or focus. */
export function BlocksRadar({ labels, tips, title }: { labels: string[]; tips: string[]; title: string }) {
  const values = WEIGHTS.map((w) => w * 160)
  return (
    <div className={styles.radar} role="group" aria-label={title}>
      <svg viewBox="0 0 595 462" aria-hidden="true">
        <Grid cx={297.5} cy={232} r={160} />
        <polygon points={polygon(297.5, 232, values)} className={styles.shape} />
        {values.map((r, i) => {
          const [x, y] = vertex(297.5, 232, r, i)
          return <circle key={i} cx={x} cy={y} r={3} className={styles.dot} data-i={i} />
        })}
      </svg>
      {labels.map((label, i) => {
        const [x, y, anchor] = BLOCK_LABELS[i]
        return (
          <button
            key={label}
            type="button"
            className={clsx(styles.radarLabel, styles[anchor])}
            data-i={i}
            style={pct(x, y - 15)}
            aria-describedby={`rwa-block-tip-${i}`}
          >
            {label}
            <svg width="8" height="5" viewBox="0 0 8 5" fill="none" aria-hidden="true">
              <path d="M1 1l3 3 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )
      })}
      {tips.map((tip, i) => (
        <span key={tip} id={`rwa-block-tip-${i}`} role="tooltip" className={styles.radarTip} data-i={i} style={pct(...BLOCK_TIPS[i])}>
          {tip}
        </span>
      ))}
    </div>
  )
}

/** Hypothetical token: block scores out of 14, value labels next to the vertices. */
const SCORE_LABELS: [lx: number, ly: number, vx: number, vy: number, anchor: Anchor][] = [
  [180, 34, 180, 54.7, 'middle'],
  [257.8, 66.2, 243.1, 89.9, 'start'],
  [290, 150.5, 247.4, 150, 'start'],
  [257.8, 234.8, 235.8, 202.8, 'start'],
  [180, 267, 180, 245.3, 'middle'],
  [102.2, 234.8, 133.9, 193.1, 'end'],
  [70, 150.5, 136.6, 150, 'end'],
  [102.2, 66.2, 146, 119, 'end'],
]

export function ScoreRadar({ scores, labels, description }: { scores: readonly number[]; labels: string[]; description: string }) {
  const values = scores.map((score) => (score / 14) * 96)
  return (
    <svg viewBox="0 0 360 290" className={styles.scoreRadar} role="img" aria-label={description}>
      <Grid cx={180} cy={146} r={96} />
      <polygon points={polygon(180, 146, values)} className={styles.shape} />
      {values.map((r, i) => {
        const [x, y] = vertex(180, 146, r, i)
        const [lx, ly, vx, vy, anchor] = SCORE_LABELS[i]
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={2.8} className={styles.dot} />
            <text x={lx} y={ly} textAnchor={anchor} className={styles.scoreLabel}>
              {labels[i]}
            </text>
            <text x={vx} y={vy} textAnchor={anchor} className={styles.scoreValue}>
              {scores[i].toFixed(1)}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
