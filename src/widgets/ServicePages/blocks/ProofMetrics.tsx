import type { ReactNode } from 'react'
import { AccentSurface, Button, Section } from '@/shared/ds'
import styles from './ProofMetrics.module.scss'

export interface ProofStat {
  value: ReactNode
  label: ReactNode
}

interface ProofMetricsProps {
  title: ReactNode
  description?: ReactNode
  stats: readonly ProofStat[]
  cta?: { label: string; href: string }
  tall?: boolean
}

/** Three accent stat cards sharing one continuous gradient, optional centered button below. */
export function ProofMetrics({ title, description, stats, cta, tall = false }: ProofMetricsProps) {
  return (
    <Section title={title} description={description} align="center">
      <div className={styles.wrap}>
        <dl className={styles.grid} data-accent-group>
          {stats.map((stat, i) => (
            <div key={i} className={tall ? styles.cardTall : styles.card}>
              <AccentSurface />
              <dt className={styles.value}>{stat.value}</dt>
              <dd className={styles.label}>{stat.label}</dd>
            </div>
          ))}
        </dl>
        {cta && (
          <div className={styles.cta}>
            <Button href={cta.href}>{cta.label}</Button>
          </div>
        )}
      </div>
    </Section>
  )
}
