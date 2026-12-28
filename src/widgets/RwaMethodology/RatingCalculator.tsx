'use client'

import { useState } from 'react'
import type { RwaMethodologyContent } from '@/shared/content/rwaMethodology'
import { GRADES } from './grades'
import { ScoreRadar } from './Radar'
import styles from './RwaMethodology.module.scss'

/** Fixed block scores of the hypothetical token (total 66.5). */
const SCORES = [12, 10.5, 7.5, 9, 12, 7, 4, 4.5]
/** Effect of each red flag: points off the total, a grade cap (index in GRADES), or no rating at all. */
const EFFECTS = [
  { kind: 'points', value: 5 },
  { kind: 'cap', value: 3 },
  { kind: 'cap', value: 0 },
  { kind: 'cap', value: 0 },
  { kind: 'unrated', value: 0 },
] as const

const oneDecimal = (value: number) => (Math.round(value * 10) / 10).toFixed(1)

export function RatingCalculator({ content }: { content: RwaMethodologyContent['calculator'] }) {
  const [flag, setFlag] = useState<number | null>(0)
  const effect = flag === null ? null : EFFECTS[flag]

  const total = SCORES.reduce((sum, score) => sum + score, 0)
  const after = Math.max(0, total - (effect?.kind === 'points' ? effect.value : 0))
  const rounded = Math.min(100, Math.ceil(after - 1e-9))
  const band = GRADES.reduce((found, grade, i) => (rounded >= grade[2] ? i : found), 0)
  const grade = effect?.kind === 'cap' ? Math.min(band, effect.value) : band
  const unrated = effect?.kind === 'unrated'

  const description = `${content.names.map((name, i) => `${name} ${SCORES[i].toFixed(1)}`).join(', ')}. ${content.total} ${oneDecimal(total)}.`

  return (
    <>
      <div className={styles.calc}>
        <div className={styles.calcRadar}>
          <p className={styles.calcScore}>
            <span>{content.score}</span>
            <output aria-live="polite">{oneDecimal(after)}</output>
          </p>
          <ScoreRadar scores={SCORES} labels={content.labels} description={description} />
        </div>
        <div className={styles.calcFlags}>
          <p className={styles.calcFlagsLabel}>{content.flagsLabel}</p>
          <div className={styles.calcFlagRow}>
            {content.flags.map((name, i) => (
              <button
                key={name}
                type="button"
                className={styles.calcFlag}
                aria-pressed={flag === i}
                onClick={() => setFlag(flag === i ? null : i)}
              >
                {name}
                <span>{content.effects[i]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.grades}>
        {GRADES.map(([key, range], i) => (
          <div key={key} className={styles.grade} data-grade={key} data-on={!unrated && i === grade ? '' : undefined}>
            <b>{key}</b>
            <span>{range}</span>
          </div>
        ))}
      </div>
      <p>{unrated ? content.unrated : content.note}</p>
    </>
  )
}
