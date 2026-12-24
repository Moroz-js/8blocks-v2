'use client'

import { useId, useState } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { AccentSurface, Button, Section, Tabs } from '@/shared/ds'
import shotAlloc from '../assets/tk-calc-1.webp'
import shotVest from '../assets/tk-calc-2.webp'
import shotScore from '../assets/tk-calc-3.webp'
import shotPdf from '../assets/tk-calc-4.webp'
import iconAlloc from '../assets/ic-calc-alloc.svg'
import iconVest from '../assets/ic-calc-vest.svg'
import iconScore from '../assets/ic-calc-score.svg'
import iconPdf from '../assets/ic-calc-pdf.svg'
import styles from './MiniApp.module.scss'

export type CalcTabKind = 'alloc' | 'vest' | 'score' | 'pdf'

const SHOTS: Record<CalcTabKind, typeof shotAlloc> = {
  alloc: shotAlloc,
  vest: shotVest,
  score: shotScore,
  pdf: shotPdf,
}

const ICONS: Record<CalcTabKind, typeof iconAlloc> = {
  alloc: iconAlloc,
  vest: iconVest,
  score: iconScore,
  pdf: iconPdf,
}

export interface MiniAppCopy {
  title: string
  description: string
  tabsLabel: string
  shotAlt: string
  tabs: readonly { kind: CalcTabKind; label: string; text: string }[]
  cta: { label: string; href: string }
}

/** Tokenomics Calculator promo: tabs switch real calculator screenshots. */
export function MiniApp({ copy }: { copy: MiniAppCopy }) {
  const panelId = useId()
  const [tab, setTab] = useState('0')
  const items = copy.tabs.map((item, i) => ({ value: String(i), label: item.label, icon: ICONS[item.kind] }))
  const active = Number(tab)
  return (
    <Section>
      <div className={styles.card}>
        <AccentSurface />
        <div className={styles.left}>
          <div className={styles.text}>
            <h2 className={styles.title}>{copy.title}</h2>
            <p className={styles.description}>{copy.description}</p>
          </div>
          <div className={styles.controls}>
            <Tabs
              items={items}
              value={tab}
              onChange={setTab}
              label={copy.tabsLabel}
              panelIdPrefix={panelId}
              variant="glass"
            />
            <div className={styles.tabTexts}>
              {copy.tabs.map((item, i) =>
                i === active ? (
                  <p key={i} id={`${panelId}-${tab}`} role="tabpanel" className={styles.tabText}>
                    {item.text}
                  </p>
                ) : (
                  <p key={i} className={clsx(styles.tabText, styles.tabTextHidden)} aria-hidden="true">
                    {item.text}
                  </p>
                ),
              )}
            </div>
          </div>
        </div>
        <div className={styles.stage}>
          {copy.tabs.map((item, i) => (
            <Image
              key={i}
              src={SHOTS[item.kind]}
              alt={i === active ? `${copy.shotAlt}: ${item.label}` : ''}
              sizes="(max-width: 1024px) 100vw, 510px"
              className={clsx(styles.shot, i === active && styles.shotActive)}
            />
          ))}
        </div>
      </div>
      <div className={styles.links}>
        <Button href={copy.cta.href}>{copy.cta.label}</Button>
      </div>
    </Section>
  )
}
