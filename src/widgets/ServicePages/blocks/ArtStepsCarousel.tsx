import type { ReactNode } from 'react'
import Image, { type StaticImageData } from 'next/image'
import clsx from 'clsx'
import { Carousel } from '@/shared/ds'
import styles from './ArtStepsCarousel.module.scss'

export interface ArtStepCard {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  image: StaticImageData
}

interface ArtStepsCarouselProps {
  title: ReactNode
  description?: ReactNode
  items: readonly ArtStepCard[]
  labels: { prev: string; next: string }
  footnote?: ReactNode
}

/** Coloured step-gradient cards with blended 3D illustrations inside the DS Carousel. */
export function ArtStepsCarousel({ title, description, items, labels, footnote }: ArtStepsCarouselProps) {
  return (
    <Carousel
      title={title}
      description={description}
      slideWidth={560}
      sheen={false}
      labels={labels}
      footer={footnote ? <p className={styles.footnote}>{footnote}</p> : undefined}
    >
      {items.map((item, i) => (
        <div key={i} className={clsx(styles.card, styles[`g${(i % 6) + 1}`])}>
          <div className={styles.ill} aria-hidden="true">
            <Image src={item.image} alt="" fill sizes="280px" />
          </div>
          <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>
          <div className={styles.text}>
            {item.eyebrow && <p className={styles.eyebrow}>{item.eyebrow}</p>}
            <h3 className={styles.cardTitle}>{item.title}</h3>
            {item.description && <p className={styles.description}>{item.description}</p>}
          </div>
        </div>
      ))}
    </Carousel>
  )
}
