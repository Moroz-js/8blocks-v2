import Link from 'next/link'
import { Button, ComparisonTable, Cta, Roadmap, Section } from '@/shared/ds'
import { servicePages } from '@/shared/content/servicePages'
import { ServiceHero } from './blocks/ServiceHero'
import { GlyphCards } from './blocks/GlyphCards'
import { ProofMetrics } from './blocks/ProofMetrics'
import { ServiceFaq } from './blocks/ServiceFaq'
import { ServiceIcon, type ServiceGlyphName } from './blocks/ServiceIcons'
import styles from './WhitepaperPage.module.scss'

const { common, whitepaper: page } = servicePages

const WHAT_ICONS: readonly ServiceGlyphName[] = [
  'chat-question',
  'bulb',
  'chip',
  'target',
  'pie',
  'key',
  'database',
  'flag',
  'shield-warn',
]

const DELIVER_GLYPHS = [
  { shape: 'scroll', os: 1.05 },
  { shape: 'piechart', os: 1.05 },
  { shape: 'docsheet', os: 1.05 },
]

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className={styles.checkIcon}>
      <circle cx="9" cy="9" r="9" className={styles.checkBg} />
      <path d="M5.5 9.2l2.3 2.3 4.7-4.9" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={styles.checkStroke} />
    </svg>
  )
}

export function WhitepaperPage() {
  const half = Math.ceil(page.need.items.length / 2)
  const leftItems = page.need.items.slice(0, half)
  const rightItems = page.need.items.slice(half)

  return (
    <>
      <ServiceHero scene="investor" artTop={70} titleSize="md" title={page.hero.title} description={page.hero.description}>
        <Button href={page.hero.cta.href}>{page.hero.cta.label}</Button>
      </ServiceHero>

      <Section className={styles.whatSection}>
        <div className={styles.whatHead}>
          <div className={styles.whatHeadText}>
            <h2 className={styles.sectionTitle}>{page.whatGoesIn.title}</h2>
            <p className={styles.sectionDesc}>{page.whatGoesIn.description}</p>
          </div>
          <Button href={page.hero.cta.href} className={styles.headCta}>
            {page.hero.cta.label}
          </Button>
        </div>
        <ul className={styles.whatGrid}>
          {page.whatGoesIn.items.map((item, i) => (
            <li key={item.title} className={styles.whatCard}>
              <ServiceIcon name={WHAT_ICONS[i]} size={36} />
              <div className={styles.whatCardBody}>
                <h3 className={styles.whatCardTitle}>{item.title}</h3>
                <p className={styles.whatCardText}>{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className={styles.need}>
          <h2 className={styles.needTitle}>{page.need.title}</h2>
          <div className={styles.needRight}>
            <h3 className={styles.needLead}>{page.need.lead}</h3>
            <div className={styles.needCols}>
              <ul className={styles.needList}>
                {leftItems.map((item) => (
                  <li key={item} className={styles.needItem}>
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <ul className={styles.needList}>
                {rightItems.map((item) => (
                  <li key={item} className={styles.needItem}>
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className={styles.needNote}>
              {page.need.note.prefix} <Link href={page.need.note.href}>{page.need.note.link}</Link>
              {page.need.note.suffix}
            </p>
          </div>
        </div>
      </Section>

      <Section title={page.deliverables.title}>
        <GlyphCards
          columns={3}
          height={400}
          glyph={{ top: 10, height: 240 }}
          items={page.deliverables.items.map((item, i) => ({ ...item, glyph: DELIVER_GLYPHS[i] }))}
        />
      </Section>

      <Section title={page.howItWorks.title}>
        <Roadmap steps={page.howItWorks.steps} columns={5} />
      </Section>

      <Section title={page.comparison.title} align="center">
        <ComparisonTable
          caption={page.comparison.caption}
          columns={page.comparison.columns}
          rows={page.comparison.rows}
          highlight={2}
          accent
        />
        <p className={styles.tableNote}>
          {page.comparison.note.prefix} <Link href={page.comparison.note.href}>{page.comparison.note.link}</Link>
          {page.comparison.note.suffix}
        </p>
      </Section>

      <ProofMetrics title={page.proof.title} stats={page.proof.stats} tall />

      <Section>
        <Cta size="sm" image={null} title={page.cta.title} primary={page.hero.cta} />
      </Section>

      <ServiceFaq title={page.faqTitle} items={page.faq} footer={common.faq.footer} />
    </>
  )
}
