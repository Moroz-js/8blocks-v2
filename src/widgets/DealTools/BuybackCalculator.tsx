'use client'

import { useRef, useState } from 'react'
import clsx from 'clsx'
import { Hint } from '@/shared/ds'
import type { buybackCoverageContent } from '@/shared/content/en/dealTools'
import { trackPlatformEvent } from '@/shared/lib/platform-analytics'
import { formatGrouped } from '@/shared/lib/platform/tools/numberInput'
import { BUYBACK_DEFAULTS, coverage, type BuybackInput } from '@/shared/lib/platform/tools/buybackCoverage'
import { ToolNumberField } from './ToolNumberField'
import { ToolStatusBanner } from './ToolStatusBanner'
import styles from './DealTools.module.scss'

type Copy = typeof buybackCoverageContent.calculator

function formatUsd(n: number): string {
  const rounded = n > 0 && n < 100 ? Math.round(n * 100) / 100 : Math.round(n)
  return '$' + formatGrouped(rounded)
}

function formatPct(n: number): string {
  return `${Math.round(n * 10) / 10}%`
}

export function BuybackCalculator({ copy }: { copy: Copy }) {
  const [values, setValues] = useState<BuybackInput>(BUYBACK_DEFAULTS)
  const startedRef = useRef(false)

  function update<K extends keyof BuybackInput>(key: K, next: BuybackInput[K]) {
    if (!startedRef.current) {
      startedRef.current = true
      trackPlatformEvent('tool_start', { tool: 'buyback_coverage' })
    }
    setValues((prev) => ({ ...prev, [key]: next }))
  }

  const res = coverage(values)
  const bigPct = res.full ? '100%+' : formatPct(res.coverage)
  const fillWidth = `${Math.min(res.coverage, 100)}%`

  const rows = [
    { id: 'pressure', ...copy.rows.pressure, value: formatUsd(res.pressure) },
    { id: 'budget', ...copy.rows.budget, value: formatUsd(res.budget) },
    { id: 'needed', ...copy.rows.needed, value: res.needed === null ? 'n/a' : formatUsd(res.needed) },
  ]

  let statusDesc: string
  if (res.pressure <= 0) {
    statusDesc = 'With these numbers there is no selling to cover.'
  } else if (res.needed === null) {
    statusDesc =
      'No revenue goes to buybacks, so none of the selling is covered. Set a buyback share to see the revenue you need.'
  } else if (res.full) {
    statusDesc = `Your buyback absorbs all of the expected selling. At the same buyback share, ${formatUsd(res.needed)} in monthly revenue is enough.`
  } else {
    statusDesc = `Your buyback absorbs ${formatPct(res.coverage)} of the expected selling. The remaining ${formatUsd(res.pressure - res.budget)} presses on the price. For full coverage at the same buyback share you need ${formatUsd(res.needed)} in monthly revenue.`
  }

  const statusTitle = res.full ? 'Fully covered' : `Coverage: ${formatPct(res.coverage)}`

  return (
    <div id="calc" className={styles.calcWrap}>
      <div className={styles.calcGrid}>
        <div className={clsx(styles.card, styles.inputsCard)}>
          <h2 className={styles.cardTitle}>{copy.numbersTitle}</h2>
          <div className={styles.fields}>
            <div className={styles.groupHead}>{copy.groups.unlock}</div>
            <ToolNumberField
              label={copy.fields.tokens.label}
              tip={copy.fields.tokens.tip}
              value={values.tokens}
              sliderMax={10_000_000}
              step={50_000}
              cap={999_999_999_999}
              onChange={(n) => update('tokens', n)}
            />
            <ToolNumberField
              label={copy.fields.price.label}
              tip={copy.fields.price.tip}
              value={values.price}
              sliderMax={5}
              step={0.01}
              cap={1_000_000}
              decimals={4}
              initialFixed={2}
              onChange={(n) => update('price', n)}
            />
            <ToolNumberField
              label={copy.fields.sold.label}
              tip={copy.fields.sold.tip}
              value={values.sold}
              sliderMax={100}
              step={1}
              cap={100}
              onChange={(n) => update('sold', n)}
            />

            <div className={styles.groupHead}>{copy.groups.buyback}</div>
            <ToolNumberField
              label={copy.fields.revenue.label}
              tip={copy.fields.revenue.tip}
              value={values.revenue}
              sliderMax={1_000_000}
              step={5_000}
              cap={999_999_999}
              onChange={(n) => update('revenue', n)}
            />
            <ToolNumberField
              label={copy.fields.share.label}
              tip={copy.fields.share.tip}
              value={values.share}
              sliderMax={100}
              step={1}
              cap={100}
              onChange={(n) => update('share', n)}
            />
          </div>
        </div>

        <div className={styles.resultsCol}>
          <div className={styles.resultCard}>
            <h3 className={styles.cardTitle}>{copy.resultTitle}</h3>
            <div className={styles.resultHead}>
              <div className={clsx(styles.resultBig, res.full ? styles.toneGood : styles.toneWarn)}>{bigPct}</div>
              <p className={styles.resultSub}>{copy.resultSub}</p>
              <div className={styles.progressTrack}>
                <div
                  className={clsx(styles.progressFill, res.full ? styles.progressGood : styles.progressWarn)}
                  style={{ width: fillWidth }}
                />
              </div>
            </div>
            <dl className={styles.resultRows}>
              {rows.map((row) => (
                <div key={row.id} className={styles.resultRow}>
                  <dt className={styles.rowLabel}>
                    <Hint text={row.tip} />
                    <span>{row.label}</span>
                  </dt>
                  <dd className={styles.rowValueWrap}>
                    <span className={styles.rowValue}>{row.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <ToolStatusBanner tone={res.full ? 'good' : 'warn'} title={statusTitle} description={statusDesc} />

      <p className={styles.disclaimer}>{copy.disclaimer}</p>
    </div>
  )
}
