import clsx from 'clsx'
import type { SourceLink, Sourced as SourcedContent } from '@/shared/content/tokenization'
import styles from './Sourced.module.scss'

export const isExternal = (href: string) => /^https?:\/\//.test(href)
export const external = (href: string) => (isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})

/** Reference chip after a statement: «EU 2024/2809 ↗». */
export function SourceChips({ sources }: { sources?: readonly SourceLink[] }) {
  if (!sources?.length) return null
  return sources.map((source) => (
    <a key={source.href + source.label} href={source.href} target="_blank" rel="noopener noreferrer" className={styles.chip}>
      {source.label} ↗
    </a>
  ))
}

/** Statement with its reference chips inline. */
export function Sourced({ value, className }: { value: SourcedContent; className?: string }) {
  return (
    <span className={clsx(className)}>
      {value.text}
      <SourceChips sources={value.sources} />
    </span>
  )
}
