'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { CountryId, DigitalAssetsContent } from '@/shared/content/digitalAssets'
import globe from './assets/globe.webp'
import { FLAGS } from './flags'
import styles from './Jurisdictions.module.scss'

/**
 * Flag centres on the 1280 × 778 globe frame, % — over the country on the photo.
 * The US and the BVI lie off the photo: they sit at its western edge.
 */
const MARKERS: { id: CountryId; x: number; y: number }[] = [
  { id: 'us', x: 4.7, y: 36.2 },
  { id: 'no', x: 19.1, y: 42.4 },
  { id: 'uk', x: 10.5, y: 47.2 },
  { id: 'fr', x: 8.7, y: 58.5 },
  { id: 'de', x: 16.8, y: 58.1 },
  { id: 'eu', x: 24.2, y: 60.4 },
  { id: 'es', x: 3.3, y: 62.3 },
  { id: 'ch', x: 10.2, y: 72.2 },
  { id: 'li', x: 18.4, y: 70.7 },
  { id: 'kz', x: 43.2, y: 70.3 },
  { id: 'jp', x: 82.4, y: 70.3 },
  { id: 'ae', x: 27, y: 87.3 },
  { id: 'sg', x: 63, y: 91.3 },
  { id: 'vg', x: 12.1, y: 93.3 },
]

const Chevron = (
  <svg width="6" height="10" viewBox="0 0 7 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1 1l5 5-5 5" />
  </svg>
)

export function Jurisdictions({ content }: { content: DigitalAssetsContent['jurisdictions'] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<CountryId | null>(null)
  const country = open ? content.countries[open] : null

  const show = (id: CountryId) => {
    setOpen(id)
    dialog.current?.showModal()
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.globe}>
        <Image src={globe} alt="" fill sizes="100vw" className={styles.globeImage} />
      </div>
      <ul className={styles.markers}>
        {MARKERS.map(({ id, x, y }) => {
          const { name, href } = content.countries[id]
          const label = (
            <>
              <span className={styles.flag}>{FLAGS[id]}</span>
              <span className={styles.name}>
                {name}
                {Chevron}
              </span>
            </>
          )
          return (
            <li key={id} className={styles.marker} style={{ left: `${x}%`, top: `${y}%` }}>
              {href ? (
                <Link href={href} className={styles.markerButton}>
                  {label}
                </Link>
              ) : (
                <button type="button" className={styles.markerButton} onClick={() => show(id)} aria-haspopup="dialog">
                  {label}
                </button>
              )}
            </li>
          )
        })}
      </ul>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="jurisdiction-title"
        data-lenis-prevent
        onClose={() => setOpen(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        {country && (
          <div className={styles.panel}>
            <div className={styles.head}>
              <h3 id="jurisdiction-title" className={styles.dialogTitle}>
                {country.name}
              </h3>
              <button type="button" className={styles.close} aria-label={content.close} onClick={() => dialog.current?.close()}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M1 1l12 12M13 1L1 13" />
                </svg>
              </button>
            </div>
            {country.paragraphs?.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
            {country.rows && (
              <>
                <dl className={styles.rows}>
                  {country.rows.map(([label, value]) => (
                    <div key={label} className={styles.row}>
                      <dt className={styles.rowLabel}>{label}</dt>
                      <dd className={styles.paragraph}>{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className={styles.note}>{content.note}</p>
              </>
            )}
          </div>
        )}
      </dialog>
    </div>
  )
}
