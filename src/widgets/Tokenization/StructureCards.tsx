'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import clsx from 'clsx'
import { HintTooltip } from '@/shared/ds'
import type { StructureCell, StructuresContent } from '@/shared/content/tokenization'
import { BinaryGlyph } from '@/widgets/BinaryArt/BinaryGlyph'
import { CheckIcon, ChevronDownIcon, ChevronRightIcon, InfoIcon, WarnIcon } from './icons'
import styles from './StructureCards.module.scss'

/** Debt, revenue share, equity: illustration and card tone, in card order. */
const CARDS = [
  { shape: 'bank', tone: styles.paper },
  { shape: 'revshare', tone: styles.blue },
  { shape: 'equity', tone: styles.dark },
] as const

/** Sticky offset under the site header and the folded card height, px. */
const STICK = 92
const FOLDED = 64
const MOBILE = '(max-width: 640px)'

function Cell({ cell }: { cell: StructureCell }) {
  return (
    <p className={styles.cell}>
      {cell.lead}
      {cell.rest && <span className={styles.rest}>{cell.rest}</span>}
    </p>
  )
}

function Grid({ titles, children }: { titles: readonly string[]; children: ReactNode[] }) {
  return (
    <div className={styles.grid}>
      {children.map((child, i) => (
        <div key={titles[i]} className={styles.column}>
          <span className={styles.columnLabel}>{titles[i]}</span>
          {child}
        </div>
      ))}
    </div>
  )
}

interface StructureCardsProps {
  content: StructuresContent
  /** Flag in the «Best for …» badge. */
  flag?: ReactNode
  id?: string
}

/**
 * Three token structures: cards stick under the header and fold to their titles while the comparison table
 * scrolls under them; a card flips on click. Mobile: plain stacked cards.
 */
export function StructureCards({ content, flag, id }: StructureCardsProps) {
  const cmpRef = useRef<HTMLDivElement>(null)
  const [flipped, setFlipped] = useState<ReadonlySet<number>>(new Set())
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set([content.open]))
  const titles = content.cards.map((card) => card.title)

  useEffect(() => {
    const cmp = cmpRef.current
    if (!cmp) return
    const mobile = window.matchMedia(MOBILE)
    let last = -1
    let frame = 0
    const update = () => {
      frame = 0
      const full = Math.min(480, Math.max(264, (window.innerHeight - 301) * 0.8))
      const span = full - FOLDED
      const x = mobile.matches ? 0 : Math.max(0, Math.min(span, STICK - (cmp.getBoundingClientRect().top + 28)))
      if (x === last) return
      last = x
      const progress = x / span
      cmp.style.setProperty('--rs-x', `${x}px`)
      cmp.style.setProperty('--rsp', progress.toFixed(4))
      // Titles shrink once the subtitles are gone (they fade out by 90% of the fold).
      cmp.style.setProperty('--rst', Math.max(0, Math.min(1, (progress - 0.9) / 0.1)).toFixed(4))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const reset = () => {
      last = -1
      schedule()
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', reset)
    mobile.addEventListener('change', reset)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', reset)
      mobile.removeEventListener('change', reset)
    }
  }, [])

  const toggle = (set: typeof setOpen, i: number) =>
    set((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  const flip = (i: number) => {
    const progress = parseFloat(cmpRef.current?.style.getPropertyValue('--rsp') || '0')
    if (progress === 0) toggle(setFlipped, i)
  }

  return (
    <section id={id} className={styles.root}>
      <div className={styles.header}>
        <h2 className={styles.title}>{content.title}</h2>
        {content.subtitle && <p className={styles.subtitle}>{content.subtitle}</p>}
      </div>

      <div ref={cmpRef} className={styles.cmp}>
        <div className={styles.cards}>
          {content.cards.map((card, i) => {
            const badge = content.badge?.card === i ? content.badge : undefined
            const isFlipped = flipped.has(i)
            return (
              <div
                key={card.title}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={content.flip.replace('{title}', card.title)}
                className={clsx(styles.card, CARDS[i]?.tone, isFlipped && styles.flipped)}
                onClick={() => flip(i)}
                onKeyDown={(event) => {
                  if (event.key !== 'Enter' && event.key !== ' ') return
                  event.preventDefault()
                  flip(i)
                }}
              >
                {badge && (
                  <span className={styles.badge}>
                    {flag && <span className={styles.badgeFlag}>{flag}</span>}
                    {badge.label}
                    <HintTooltip text={badge.tip}>
                      <span className={styles.info} tabIndex={0} role="img" aria-label={badge.tip} onClick={(e) => e.stopPropagation()}>
                        {InfoIcon}
                      </span>
                    </HintTooltip>
                  </span>
                )}
                <div className={styles.flip}>
                  <div className={styles.face} aria-hidden={isFlipped}>
                    <div className={styles.head}>
                      <h3 className={styles.cardTitle}>{card.title}</h3>
                      <p className={styles.description}>{card.description}</p>
                    </div>
                    <div className={styles.art}>
                      <div className={styles.ill}>
                        <BinaryGlyph shape={CARDS[i]?.shape ?? 'bank'} />
                      </div>
                    </div>
                    <span className={styles.arrow}>{ChevronRightIcon}</span>
                  </div>
                  <div className={clsx(styles.face, styles.back)} aria-hidden={!isFlipped}>
                    <div className={styles.head}>
                      <p className={styles.backLabel}>{card.title}</p>
                      <p className={styles.like}>{card.like}</p>
                    </div>
                    <p className={styles.bestFor}>{card.bestFor}</p>
                    <span className={styles.arrow}>{ChevronRightIcon}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <div className={styles.spacer} aria-hidden="true" />

        {content.rows.map((row, r) => (
          <div key={r} className={styles.row}>
            <Grid titles={titles}>
              {row.map((cell, i) => (
                <Cell key={i} cell={cell} />
              ))}
            </Grid>
          </div>
        ))}

        {content.details.map((detail, d) => {
          const isOpen = open.has(d)
          const panelId = `${id ?? 'structures'}-detail-${d}`
          return (
            <div key={detail.title} className={clsx(styles.row, isOpen && styles.open)}>
              <button type="button" className={styles.toggle} aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggle(setOpen, d)}>
                <span className={styles.toggleTitle}>{detail.title}</span>
                <span className={styles.chevron}>{ChevronDownIcon}</span>
              </button>
              <div id={panelId} className={styles.panel} inert={!isOpen}>
                <div className={styles.panelClip}>
                  <Grid titles={titles}>
                    {(detail.lists ?? detail.cells ?? []).map((value, i) =>
                      Array.isArray(value) ? (
                        <ul key={i} className={styles.list}>
                          {value.map((item) => (
                            <li key={item}>
                              {detail.icon === 'warn' ? WarnIcon : CheckIcon}
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <Cell key={i} cell={value} />
                      ),
                    )}
                  </Grid>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
