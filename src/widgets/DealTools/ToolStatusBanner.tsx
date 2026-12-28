import clsx from 'clsx'
import styles from './DealTools.module.scss'

interface Props {
  tone: 'good' | 'warn'
  title: string
  description: string
}

/** Full-width status card under the calculator (green flag / orange compass). */
export function ToolStatusBanner({ tone, title, description }: Props) {
  return (
    <div className={clsx(styles.statusBanner, tone === 'good' ? styles.statusGood : styles.statusWarn)}>
      <div className={styles.statusHead}>
        {tone === 'good' ? (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={styles.statusIcon}>
            <path d="M4 2.5h1.5v15H4zM6.5 3.5h9.5l-2.2 3.6 2.2 3.6H6.5z" fillRule="evenodd" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={styles.statusIcon}>
            <path
              d="M16.8 3.2 12.4 12.4 3.2 16.8 7.6 7.6 16.8 3.2ZM10 11.3a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Z"
              fillRule="evenodd"
            />
          </svg>
        )}
        <span>{title}</span>
      </div>
      <p className={styles.statusDesc}>{description}</p>
    </div>
  )
}
