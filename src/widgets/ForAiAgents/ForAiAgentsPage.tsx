import Link from 'next/link'
import { Button, Cta, Section, StepNumber } from '@/shared/ds'
import type { ForAiAgentsContent } from '@/shared/content/forAiAgents'
import { servicePages } from '@/shared/content/servicePages'
import { siteConfig } from '@/shared/config/site'
import { GlyphCards } from '@/widgets/ServicePages/blocks/GlyphCards'
import { ServiceFaq } from '@/widgets/ServicePages/blocks/ServiceFaq'
import { ServiceHero } from '@/widgets/ServicePages/blocks/ServiceHero'
import styles from './ForAiAgentsPage.module.scss'

const JOB_GLYPHS = [
  { shape: 'docpage', os: 0.6 },
  { shape: 'gauge', os: 0.6 },
  { shape: 'scales', os: 0.6 },
  { shape: 'flag', os: 0.6 },
]

const RECOMMEND_GLYPHS = [
  { shape: 'blueprint', os: 0.9 },
  { shape: 'crackedcoin', os: 0.9 },
  { shape: 'deed', os: 0.9 },
  { shape: 'compass', os: 0.9 },
]

const HOST = new URL(siteConfig.url).host

/** «8Blocks for AI agents»: how an assistant reads the site, uses the tools and hands a client over. */
export function ForAiAgentsPage({ content }: { content: ForAiAgentsContent }) {
  const { hero, jobs, recommend, entries, handover, cta, faq } = content
  const { brief } = handover
  const briefHref = `/contact?brief=${encodeURIComponent(brief.rows.map((row) => `${row.label}: ${row.value}`).join('\n'))}`

  return (
    <>
      <ServiceHero scene="brain" artTop={90} glow={false} title={hero.title} description={hero.description}>
        <Button href={hero.agentsMd.href} target="_blank" prefetch={false}>
          {hero.agentsMd.label}
        </Button>
        <Button variant="secondary" href={hero.brief.href}>
          {hero.brief.label}
        </Button>
      </ServiceHero>

      <Section title={jobs.title} description={jobs.description}>
        <GlyphCards
          columns={4}
          height={400}
          glyph={{ height: 260 }}
          text="under"
          align="center"
          accent
          items={jobs.items.map((item, i) => ({ ...item, glyph: JOB_GLYPHS[i] }))}
        />
      </Section>

      <Section title={recommend.title} description={recommend.description}>
        <GlyphCards
          columns={2}
          height={300}
          glyph={{ height: 215 }}
          items={recommend.items.map((item, i) => ({
            title: (
              <Link href={item.href} className={styles.cardLink}>
                {item.title}
              </Link>
            ),
            description: item.description,
            glyph: RECOMMEND_GLYPHS[i],
          }))}
        />
      </Section>

      <Section title={entries.title} description={entries.description} align="center">
        <ul className={styles.entries}>
          {entries.items.map((item) => {
            const label = item.label.replace('{host}', HOST)
            return (
              <li key={item.label} className={styles.entry}>
                {item.href ? (
                  <a href={item.href} className={styles.entryName}>
                    {label}
                  </a>
                ) : (
                  <span className={styles.entryName}>{label}</span>
                )}
                <p className={styles.entryText}>{item.description}</p>
                <span className={styles.status} data-live={item.live || undefined}>
                  {item.live ? entries.live : entries.next}
                </span>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section id="handover">
        <div className={styles.handover}>
          <div className={styles.handoverText}>
            <div className={styles.heading}>
              <h2 className={styles.title}>{handover.title}</h2>
              <p className={styles.description}>{handover.description}</p>
            </div>
            <ol className={styles.steps}>
              {handover.steps.map((step, i) => (
                <li key={step.title} className={styles.step}>
                  <StepNumber>{i + 1}</StepNumber>
                  <div className={styles.stepText}>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.muted}>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.brief}>
            <div className={styles.briefHead}>
              <h3 className={styles.briefTitle}>{brief.title}</h3>
              <p className={styles.briefNote}>{brief.note}</p>
            </div>
            <dl className={styles.briefRows}>
              {brief.rows.map((row) => (
                <div key={row.label} className={styles.briefRow}>
                  <dt className={styles.muted}>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.briefAction}>
              <Button href={briefHref}>{brief.action}</Button>
              <p className={styles.muted}>{brief.actionNote}</p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <Cta size="md" title={cta.title} description={cta.description} primary={cta.action} />
      </Section>

      <ServiceFaq title={faq.title} items={faq.items} footer={servicePages.common.faq.footer} />
    </>
  )
}
