'use client'

import { useRef, useState } from 'react'
import clsx from 'clsx'
import { AccentSurface, Hint } from '@/shared/ds'
import type { rwaDealCompareContent } from '@/shared/content/en/dealTools'
import { trackPlatformEvent } from '@/shared/lib/platform-analytics'
import { formatGrouped } from '@/shared/lib/platform/tools/numberInput'
import { compare, RWA_DEAL_DEFAULTS, type RwaDealInput } from '@/shared/lib/platform/tools/rwaDealCompare'
import { ToolNumberField } from './ToolNumberField'
import { ToolStatusBanner } from './ToolStatusBanner'
import styles from './DealTools.module.scss'

type Copy = typeof rwaDealCompareContent.calculator

const CAP = 999_999_999

function formatEur(value: number): string {
  const rounded = Math.round(value + 1e-9)
  return (rounded < 0 ? 'EUR\u00a0-' : 'EUR\u00a0') + formatGrouped(Math.abs(rounded))
}

function formatMonths(n: number | null, fallback: string): string {
  if (n === null) return fallback
  return `${n} ${n === 1 ? 'month' : 'months'}`
}

interface ResultRow {
  id: string
  label: string
  tip: string
  value: string
  needsReserve: boolean
}

export function RwaDealCalculator({ copy }: { copy: Copy }) {
  const [values, setValues] = useState<RwaDealInput>(RWA_DEAL_DEFAULTS)
  const startedRef = useRef(false)

  function update<K extends keyof RwaDealInput>(key: K, next: RwaDealInput[K]) {
    if (!startedRef.current) {
      startedRef.current = true
      trackPlatformEvent('tool_start', { tool: 'rwa_deal_compare' })
    }
    setValues((prev) => ({ ...prev, [key]: next }))
  }

  const result = compare(values)
  const { fixed, share } = result

  const cost = values.total - values.amount
  const costNote =
    values.amount <= 0
      ? 'Enter the amount you raise to see what the money costs you.'
      : cost < 0
        ? 'You pay back less than you raise. Check the two numbers above.'
        : `The money costs you ${formatEur(cost)}: ${Math.round((cost / values.amount) * 1000) / 10}% on top of what you raise.`

  const fixedSub =
    fixed.months === null
      ? 'Enter a monthly payment to see how long you pay.'
      : `to pay back ${formatEur(values.total)} at ${formatEur(fixed.payNormal)} a month`

  const shareSub =
    share.monthsStress === null
      ? 'Enter the revenue and the share to see how long you pay.'
      : share.monthsNormal === share.monthsStress
        ? `to pay back ${formatEur(values.total)}`
        : `to pay back ${formatEur(values.total)} if every month is weak, ${formatMonths(share.monthsNormal, copy.noRepayment)} if every month is normal`

  const fixedRows: ResultRow[] = [
    { id: 'fixPayN', ...copy.rows.fixPayN, value: formatEur(fixed.payNormal), needsReserve: false },
    { id: 'fixPayS', ...copy.rows.fixPayS, value: formatEur(fixed.payStress), needsReserve: false },
    { id: 'fixCashN', ...copy.rows.cashNormal, value: formatEur(fixed.cashNormal), needsReserve: fixed.cashNormal < 0 },
    { id: 'fixCashS', ...copy.rows.cashWeak, value: formatEur(fixed.cashStress), needsReserve: fixed.cashStress < 0 },
  ]

  const shareRows: ResultRow[] = [
    { id: 'shPayN', ...copy.rows.shPayN, value: formatEur(share.payNormal), needsReserve: false },
    { id: 'shPayS', ...copy.rows.shPayS, value: formatEur(share.payStress), needsReserve: false },
    { id: 'shCashN', ...copy.rows.cashNormal, value: formatEur(share.cashNormal), needsReserve: share.cashNormal < 0 },
    { id: 'shCashS', ...copy.rows.cashWeak, value: formatEur(share.cashStress), needsReserve: share.cashStress < 0 },
  ]

  const fixedShort = fixed.cashStress < 0
  const shareShort = share.cashStress < 0
  const leaves = (x: number) => (x < 0 ? `ends ${formatEur(-x)} short` : `leaves ${formatEur(x)}`)

  let statusTitle: string
  if (fixedShort && shareShort) statusTitle = 'Both offers need a reserve in a weak month'
  else if (fixedShort) statusTitle = 'In a weak month the loan needs a reserve'
  else if (shareShort) statusTitle = 'In a weak month the revenue share needs a reserve'
  else statusTitle = 'Both offers fit a weak month'

  let statusDesc = `In a weak month the loan ${leaves(fixed.cashStress)} and the revenue share ${leaves(share.cashStress)}.`
  if (fixed.months !== null && share.monthsStress !== null) {
    const shareTerm =
      share.monthsNormal === share.monthsStress
        ? formatMonths(share.monthsStress, copy.noRepayment)
        : `${share.monthsNormal} to ${formatMonths(share.monthsStress, copy.noRepayment)}`
    statusDesc += ` The loan is paid back in ${formatMonths(fixed.months, copy.noRepayment)}, the revenue share in ${shareTerm}.`
  }

  return (
    <div id="calc" className={styles.calcWrap}>
      <div className={styles.calcGrid}>
        <div className={clsx(styles.card, styles.inputsCard)}>
          <h2 className={styles.cardTitle}>{copy.numbersTitle}</h2>
          <div className={styles.fields}>
            <div className={styles.groupHead}>{copy.groups.business}</div>
            <ToolNumberField
              label={copy.fields.revN.label}
              tip={copy.fields.revN.tip}
              value={values.revN}
              sliderMax={500_000}
              step={1_000}
              cap={CAP}
              onChange={(n) => update('revN', n)}
            />
            <ToolNumberField
              label={copy.fields.revS.label}
              tip={copy.fields.revS.tip}
              value={values.revS}
              sliderMax={500_000}
              step={1_000}
              cap={CAP}
              onChange={(n) => update('revS', n)}
            />
            <ToolNumberField
              label={copy.fields.costs.label}
              tip={copy.fields.costs.tip}
              value={values.costs}
              sliderMax={500_000}
              step={1_000}
              cap={CAP}
              onChange={(n) => update('costs', n)}
            />

            <div className={styles.groupHead}>{copy.groups.money}</div>
            <ToolNumberField
              label={copy.fields.amount.label}
              tip={copy.fields.amount.tip}
              value={values.amount}
              sliderMax={2_000_000}
              step={10_000}
              cap={CAP}
              onChange={(n) => update('amount', n)}
            />
            <ToolNumberField
              label={copy.fields.total.label}
              tip={copy.fields.total.tip}
              value={values.total}
              sliderMax={3_000_000}
              step={10_000}
              cap={CAP}
              onChange={(n) => update('total', n)}
            />
            <p className={styles.groupNote}>{costNote}</p>

            <div className={styles.groupHead}>{copy.groups.fixed}</div>
            <ToolNumberField
              label={copy.fields.pay.label}
              tip={copy.fields.pay.tip}
              value={values.pay}
              sliderMax={100_000}
              step={500}
              cap={CAP}
              onChange={(n) => update('pay', n)}
            />

            <div className={styles.groupHead}>{copy.groups.share}</div>
            <ToolNumberField
              label={copy.fields.share.label}
              tip={copy.fields.share.tip}
              value={values.share}
              sliderMax={50}
              step={1}
              cap={100}
              onChange={(n) => update('share', n)}
            />
          </div>
        </div>

        <div className={styles.resultsCol}>
          <div className={styles.resultCard}>
            <h3 className={styles.cardTitle}>{copy.fixedCardTitle}</h3>
            <div className={styles.resultHead}>
              <div className={styles.resultBig}>{formatMonths(fixed.months, copy.noRepayment)}</div>
              <p className={styles.resultSub}>{fixedSub}</p>
            </div>
            <dl className={styles.resultRows}>
              {fixedRows.map((row) => (
                <div key={row.id} className={styles.resultRow}>
                  <dt className={styles.rowLabel}>
                    <Hint text={row.tip} />
                    <span>{row.label}</span>
                  </dt>
                  <dd className={styles.rowValueWrap}>
                    {row.needsReserve && <span className={styles.reserveTag}>{copy.needsReserve}</span>}
                    <span className={clsx(styles.rowValue, row.needsReserve && styles.toneBad)}>{row.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={clsx(styles.resultCard, styles.resultCardAccent)}>
            <AccentSurface />
            <h3 className={styles.cardTitle}>{copy.shareCardTitle}</h3>
            <div className={styles.resultHead}>
              <div className={styles.resultBig}>{formatMonths(share.monthsStress, copy.noRepayment)}</div>
              <p className={styles.resultSub}>{shareSub}</p>
            </div>
            <dl className={styles.resultRows}>
              {shareRows.map((row) => (
                <div key={row.id} className={styles.resultRow}>
                  <dt className={styles.rowLabel}>
                    <Hint text={row.tip} />
                    <span>{row.label}</span>
                  </dt>
                  <dd className={styles.rowValueWrap}>
                    {row.needsReserve && <span className={styles.reserveTag}>{copy.needsReserve}</span>}
                    <span className={clsx(styles.rowValue, row.needsReserve && styles.toneBad)}>{row.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <ToolStatusBanner tone={!fixedShort && !shareShort ? 'good' : 'warn'} title={statusTitle} description={statusDesc} />

      <p className={styles.disclaimer}>{copy.disclaimer}</p>
    </div>
  )
}
