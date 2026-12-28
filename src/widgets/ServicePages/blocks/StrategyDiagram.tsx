import { Fragment, type ReactNode } from 'react'
import { AccentSurface, Section } from '@/shared/ds'
import styles from './StrategyDiagram.module.scss'

interface StrategyDiagramProps {
  title: ReactNode
  description: ReactNode
  /** Six stages connected left-to-right on the accent banner. */
  stages: readonly string[]
}

/** Heading + full-width accent banner with numbered stages separated by chevrons. */
export function StrategyDiagram({ title, description, stages }: StrategyDiagramProps) {
  return (
    <Section>
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
        </div>
        <div className={styles.banner}>
          <AccentSurface />
          <ol className={styles.stages}>
            {stages.map((stage, i) => (
              <Fragment key={i}>
                <li className={styles.stage}>
                  {i + 1}. {stage}
                </li>
                {i < stages.length - 1 && (
                  <li className={styles.sep} aria-hidden="true">
                    <svg width="9" height="16" viewBox="0 0 9 16" fill="none">
                      <path
                        d="M1.5 1.5L7.5 8L1.5 14.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </li>
                )}
              </Fragment>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
