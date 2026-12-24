import type { ReactNode } from 'react'
import Image, { type StaticImageData } from 'next/image'
import clsx from 'clsx'
import { Button, Section } from '@/shared/ds'
import styles from './IconCardGrid.module.scss'

export interface IconCardItem {
  title: ReactNode
  description: ReactNode
  icon: StaticImageData | string
}

export interface IconCardGroup {
  label?: ReactNode
  items: readonly IconCardItem[]
}

interface IconCardGridProps {
  title: ReactNode
  description?: ReactNode
  /** CTA button rendered on the right of the header (used on Whitepaper page). */
  cta?: { label: string; href: string }
  /** Center header and group labels (used on Tokenomics Design "What goes into"). */
  centered?: boolean
  columns?: 3 | 4
  /** Single flat list or labelled groups stacked vertically. */
  groups: readonly IconCardGroup[]
  /** Optional muted note centered under the grid. */
  footnote?: ReactNode
  /** Card layout: 'spread' puts icon top-left, text bottom; 'compact' stacks icon + text at top. */
  density?: 'spread' | 'compact'
}

/** Dark surface cards with a 38px pink icon, title and muted description. */
export function IconCardGrid({
  title,
  description,
  cta,
  centered = false,
  columns = 3,
  groups,
  footnote,
  density = 'spread',
}: IconCardGridProps) {
  return (
    <Section>
      <div className={styles.wrap}>
        <div className={clsx(styles.head, centered && styles.headCentered, cta && styles.headWithCta)}>
          <div className={styles.headText}>
            <h2 className={styles.title}>{title}</h2>
            {description && <p className={styles.description}>{description}</p>}
          </div>
          {cta && (
            <Button href={cta.href} className={styles.cta}>
              {cta.label}
            </Button>
          )}
        </div>
        <div className={styles.groups}>
          {groups.map((group, gi) => (
            <div key={gi} className={styles.group}>
              {group.label && <h3 className={clsx(styles.groupLabel, centered && styles.groupLabelCentered)}>{group.label}</h3>}
              <ul className={clsx(styles.grid, columns === 4 && styles.cols4)}>
                {group.items.map((item, ii) => (
                  <li key={ii} className={clsx(styles.card, density === 'compact' && styles.cardCompact)}>
                    <Image src={item.icon} alt="" width={38} height={38} className={styles.icon} />
                    <div className={styles.body}>
                      <h4 className={styles.cardTitle}>{item.title}</h4>
                      <p className={styles.cardText}>{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {footnote && <p className={styles.footnote}>{footnote}</p>}
      </div>
    </Section>
  )
}
