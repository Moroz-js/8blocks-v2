'use client'

import { useId, useRef, useState, type ChangeEvent } from 'react'
import { Hint } from '@/shared/ds'
import { cleanNumberInput, groupThousands } from '@/shared/lib/platform/tools/numberInput'
import styles from './DealTools.module.scss'

export interface ToolNumberFieldProps {
  label: string
  tip: string
  value: number
  /** Upper end of the range slider. */
  sliderMax: number
  step: number
  /** Hard upper cap for manual text input. */
  cap: number
  /** Allowed decimal places (0 for integer fields). */
  decimals?: number
  /** Initial formatted decimals (e.g. `2` renders `0.5` as `0.50`). */
  initialFixed?: number
  onChange: (next: number) => void
}

/** Label + «?» tooltip + synced range slider + space-grouped number input. */
export function ToolNumberField({
  label,
  tip,
  value,
  sliderMax,
  step,
  cap,
  decimals = 0,
  initialFixed,
  onChange,
}: ToolNumberFieldProps) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [text, setText] = useState(() =>
    groupThousands(initialFixed !== undefined ? value.toFixed(initialFixed) : String(value)),
  )

  function handleTextChange(event: ChangeEvent<HTMLInputElement>) {
    const el = event.target
    const before = el.value
    const pos = el.selectionStart ?? before.length
    const leftChars = cleanNumberInput(before.slice(0, pos), decimals).length

    let cleaned = cleanNumberInput(before, decimals)
    let numeric = cleaned === '' || cleaned === '.' ? 0 : Number(cleaned)
    let capped = false
    if (numeric > cap) {
      numeric = cap
      cleaned = String(numeric)
      capped = true
    }

    const formatted = groupThousands(cleaned)
    setText(formatted)
    onChange(numeric)

    // Restore caret after space-grouping inserts or removes thousands separators.
    let caret = formatted.length
    if (!capped) {
      caret = 0
      let seen = 0
      while (caret < formatted.length && seen < leftChars) {
        if (formatted[caret] !== ' ') seen++
        caret++
      }
    }
    requestAnimationFrame(() => {
      try {
        inputRef.current?.setSelectionRange(caret, caret)
      } catch {
        // Ignore on unsupported input types.
      }
    })
  }

  function handleBlur() {
    if (cleanNumberInput(text, decimals) === '' || text === '.') {
      setText('0')
    }
  }

  function handleRangeChange(event: ChangeEvent<HTMLInputElement>) {
    const numeric = Number(event.target.value) || 0
    setText(groupThousands(decimals > 0 ? String(+numeric.toFixed(decimals)) : String(numeric)))
    onChange(numeric)
  }

  return (
    <div className={styles.fieldRow}>
      <div className={styles.fieldLabelWrap}>
        <label htmlFor={inputId} className={styles.fieldLabel}>
          {label}
        </label>
        <Hint text={tip} />
      </div>
      <input
        type="range"
        min={0}
        max={sliderMax}
        step={step}
        value={Math.min(value, sliderMax)}
        onChange={handleRangeChange}
        aria-label={label}
        className={styles.range}
      />
      <input
        ref={inputRef}
        id={inputId}
        type="text"
        inputMode={decimals > 0 ? 'decimal' : 'numeric'}
        autoComplete="off"
        value={text}
        onChange={handleTextChange}
        onBlur={handleBlur}
        aria-label={label}
        className={styles.numInput}
      />
    </div>
  )
}
