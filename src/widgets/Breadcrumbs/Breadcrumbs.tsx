'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useSyncExternalStore } from 'react'
import { breadcrumbTrail } from '@/shared/lib/breadcrumbs'
import styles from './Breadcrumbs.module.scss'

interface BreadcrumbsProps {
  home: string
  /** aria-label of the nav. */
  label: string
  /** Page labels by path (navigation links plus `breadcrumbsContent.pages`). */
  labels: Record<string, string>
}

/**
 * Site-wide crumbs («Home · Audits»), a glass pill over the top of every page.
 * A detail page missing from `labels` (an event, a team member) takes its title from the page h1.
 */
export function Breadcrumbs({ home, label, labels }: BreadcrumbsProps) {
  const pathname = usePathname()
  const trail = breadcrumbTrail(pathname, labels)
  const untitled = trail?.at(-1)?.label === null
  const subscribe = useCallback(
    (onChange: () => void) => {
      const main = untitled ? document.querySelector('main') : null
      if (!main) return () => {}
      const observer = new MutationObserver(onChange)
      observer.observe(main, { childList: true, subtree: true, characterData: true })
      return () => observer.disconnect()
    },
    [untitled],
  )
  const title = useSyncExternalStore(
    subscribe,
    () => (untitled ? document.querySelector('main h1')?.textContent?.trim() || null : null),
    () => null,
  )

  if (!trail) return null
  const items = trail.flatMap((c) => {
    const text = c.label ?? title
    return text ? [{ href: c.href, text }] : []
  })

  return (
    <div className={styles.anchor}>
      <nav aria-label={label} className={styles.crumbs}>
        <ol className={styles.list}>
          <li>
            <Link href="/">{home}</Link>
          </li>
          {items.map((c) => (
            <li key={c.href}>
              {c.href === trail.at(-1)?.href ? <span aria-current="page">{c.text}</span> : <Link href={c.href}>{c.text}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  )
}
