'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Image, { type StaticImageData } from 'next/image'
import clsx from 'clsx'
import { Button } from '@/shared/ds'
import type { StepsContent } from '@/shared/content/tokenization'
import { external } from './Sourced'
import styles from './StepsRail.module.scss'

/** Page scroll spent on one card while the rail is pinned, px. */
const SCROLL_PER_CARD = 400
const MOBILE = '(max-width: 640px)'

const smooth = (x: number) => {
  const t = Math.max(0, Math.min(1, x))
  return t * t * (3 - 2 * t)
}

interface StepsRailProps {
  content: StepsContent
  /** One illustration per step. */
  images: readonly StaticImageData[]
  id?: string
}

/**
 * Horizontal step cards. Desktop: the block pins in the middle of the screen and vertical scroll pages the
 * cards sideways one at a time (each rests and lights up before the next slides in). Mobile: swipe row.
 */
export function StepsRail({ content, images, id }: StepsRailProps) {
  const pinRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const rowRef = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const count = content.items.length
  const segments = Math.max(1, count - 1)

  useEffect(() => {
    const pin = pinRef.current
    const sticky = stickyRef.current
    const row = rowRef.current
    if (!pin || !sticky || !row) return
    const mobile = window.matchMedia(MOBILE)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const tick = () => {
      frame = requestAnimationFrame(tick)
      const max = row.scrollWidth - row.clientWidth
      if (max <= 0) return
      if (mobile.matches) {
        setActive(Math.round((row.scrollLeft / max) * segments))
        return
      }
      const travel = pin.offsetHeight - sticky.offsetHeight
      if (travel < 10) return
      const top = parseFloat(getComputedStyle(sticky).top) || 0
      const progress = Math.max(0, Math.min(1, ((top - pin.getBoundingClientRect().top) / travel - 0.08) / 0.72))
      // Staircase: within each card's stretch the row first rests on that card, then glides to the next.
      const f = progress * segments
      const k = Math.min(segments - 1, Math.floor(f))
      const position = progress >= 1 ? segments : k + smooth((f - k - 0.4) / 0.6)
      const target = (position / segments) * max
      const delta = target - row.scrollLeft
      if (Math.abs(delta) >= 1) {
        row.scrollLeft = reduced.matches ? target : row.scrollLeft + (Math.abs(delta) * 0.08 < 2 ? Math.sign(delta) * Math.min(2, Math.abs(delta)) : delta * 0.08)
      } else if (delta) {
        row.scrollLeft = target
      }
      setActive(Math.round((row.scrollLeft / max) * segments))
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [segments])

  /** Scrolls the page to where the clicked card rests (desktop) or the row to the card (mobile). */
  const go = (index: number) => {
    const pin = pinRef.current
    const sticky = stickyRef.current
    const row = rowRef.current
    if (!pin || !sticky || !row) return
    if (window.matchMedia(MOBILE).matches) {
      const card = row.children[index] as HTMLElement | undefined
      card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
      return
    }
    const travel = pin.offsetHeight - sticky.offsetHeight
    const top = parseFloat(getComputedStyle(sticky).top) || 0
    const at = index >= segments ? 1 : (index + 0.2) / segments
    const y = pin.getBoundingClientRect().top + window.scrollY - top + (0.08 + 0.72 * at) * travel
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  return (
    <section
      ref={pinRef}
      id={id}
      className={styles.pin}
      style={{ '--travel': `${segments * SCROLL_PER_CARD}px` } as CSSProperties}
    >
      <div ref={stickyRef} className={styles.sticky}>
        <h2 className={styles.title}>{content.title}</h2>
        <ol ref={rowRef} className={styles.row}>
          {content.items.map((item, i) => (
            <li
              key={item.title}
              className={clsx(styles.card, styles[`g${(i % 6) + 1}`], i === active && styles.on)}
              onClick={() => go(i)}
            >
              <div className={styles.ill} aria-hidden="true">
                <Image src={images[i % images.length]} alt="" fill sizes="280px" />
              </div>
              <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>
              <div className={styles.text}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.description}>{item.text}</p>
                {item.result && (
                  <p className={styles.result}>
                    {content.resultLabel && <span className={styles.resultLabel}>{content.resultLabel} </span>}
                    {item.result}
                  </p>
                )}
                {item.action && (
                  <Button
                    variant="tertiary"
                    href={item.action.href}
                    {...external(item.action.href)}
                    className={styles.action}
                    onClick={(event) => event.stopPropagation()}
                  >
                    {item.action.label}
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.travel} aria-hidden="true" />
    </section>
  )
}
