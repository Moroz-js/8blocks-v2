import type { StaticImageData } from 'next/image'
import { Section } from '@/shared/ds'
import type { PracticeCaseId, PracticeContent } from '@/shared/content/tokenization'
import { PostCard, PostGrid } from '@/widgets/Posts/PostCard'
import aspd from './assets/case-aspd.webp'
import bb1 from './assets/case-bb1.webp'
import lma1 from './assets/case-lma1.webp'
import wmkt from './assets/case-wmkt.webp'
import { isExternal } from './Sourced'
import styles from './PracticeCases.module.scss'

const COVERS: Record<PracticeCaseId, StaticImageData> = { lma1, bb1, aspd, wmkt }

/** «From our practice»: four audit / research cards with grade and score. */
export function PracticeCases({ content }: { content: PracticeContent }) {
  return (
    <Section titleSize="h4" title={content.title}>
      <PostGrid className={styles.grid}>
        {content.cases.map((item) => (
          <PostCard
            key={item.id}
            href={item.href}
            external={isExternal(item.href)}
            cover={{ url: COVERS[item.id].src, alt: '' }}
            meta={`${item.kind} · ${item.read}`}
            title={item.title}
            excerpt={item.description}
            footer={
              <span className={styles.grade}>
                <span className={styles.rating}>{item.grade}</span>
                {item.score}/100
              </span>
            }
            action={`${content.readMore} →`}
          />
        ))}
      </PostGrid>
    </Section>
  )
}
