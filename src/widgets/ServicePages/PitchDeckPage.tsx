import Link from 'next/link'
import clsx from 'clsx'
import { AccentSurface, Button, ComparisonTable, Cta, Roadmap, Section } from '@/shared/ds'
import { servicePages } from '@/shared/content/servicePages'
import { ServiceHero } from './blocks/ServiceHero'
import { ArtStepsCarousel } from './blocks/ArtStepsCarousel'
import { GlyphCards } from './blocks/GlyphCards'
import { ProofMetrics } from './blocks/ProofMetrics'
import { ServiceFaq } from './blocks/ServiceFaq'
import { ServiceIcon, type ServiceGlyphName } from './blocks/ServiceIcons'
import illTokencase from './assets/ill-pd-tokencase-dk.webp'
import illFundsplit from './assets/ill-pd-fundsplit-dk.webp'
import illProductspeak from './assets/ill-pd-productspeak-dk.webp'
import illTraction from './assets/ill-pd-traction-dk.webp'
import illTeamknight from './assets/ill-pd-teamknight-dk.webp'
import styles from './PitchDeckPage.module.scss'

const { common, pitchDeck: page } = servicePages

const SLIDE_ICONS: readonly ServiceGlyphName[] = ['chat-question', 'bulb', 'target', 'team', 'database', 'coin-dollar']
const SLIDE_WIREFRAMES: readonly [number, number, number][] = [
  [72, 132, 96],
  [56, 120, 84],
  [88, 140, 70],
  [64, 110, 92],
  [80, 128, 76],
  [60, 136, 100],
]

const STORY_IMAGES = [illTokencase, illFundsplit, illProductspeak, illTraction, illTeamknight]

const DELIVER_GLYPHS = [
  { shape: 'pdeck', os: 1.05 },
  { shape: 'ponepager', os: 1.05 },
]

export function PitchDeckPage() {
  return (
    <>
      <ServiceHero scene="briefcase" artTop={70} titleSize="md" title={page.hero.title} description={page.hero.description}>
        <Button href={page.hero.cta.href}>{page.hero.cta.label}</Button>
      </ServiceHero>

      <Section className={styles.slidesSection}>
        <div className={styles.slidesHead}>
          <div className={styles.slidesHeadText}>
            <h2 className={styles.sectionTitle}>{page.slides.title}</h2>
            <p className={styles.sectionDesc}>{page.slides.description}</p>
          </div>
          <Button href={page.hero.cta.href} className={styles.headCta}>
            {page.hero.cta.label}
          </Button>
        </div>
        <ul className={styles.slidesGrid}>
          {page.slides.items.map((item, i) => {
            const featured = i === 1
            const [w1, w2, w3] = SLIDE_WIREFRAMES[i]
            return (
              <li key={item.title} className={clsx(styles.slideCard, featured && styles.slideFeatured)}>
                {featured && <AccentSurface />}
                <div className={styles.slideText}>
                  <h3 className={styles.slideTitle}>{item.title}</h3>
                  <p className={styles.slideDesc}>{item.description}</p>
                </div>
                <div className={styles.wireframe} aria-hidden="true">
                  <span className={styles.wfBar} style={{ width: w1 }} />
                  <span className={styles.wfLine} style={{ width: w2 }} />
                  <span className={styles.wfLine} style={{ width: w3 }} />
                </div>
                <div className={styles.slideIcon}>
                  <ServiceIcon name={SLIDE_ICONS[i]} size={56} tone={featured ? 'light' : 'pink'} />
                </div>
              </li>
            )
          })}
        </ul>
      </Section>

      <ArtStepsCarousel
        title={page.narrative.title}
        description={page.narrative.description}
        labels={page.narrative.labels}
        items={page.narrative.items.map((item, i) => ({
          eyebrow: item.eyebrow,
          title: item.title,
          image: STORY_IMAGES[i],
        }))}
      />

      <Section title={page.deliverables.title}>
        <GlyphCards
          columns={2}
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
          outline={{ start: 0, span: 2 }}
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
