import Link from 'next/link'
import { Button, Roadmap, Section } from '@/shared/ds'
import { servicePages } from '@/shared/content/servicePages'
import { SimChartCanvas, SimHeroCanvas, type SimChartKind } from './blocks/SimCanvas'
import { ChecklistRows } from './blocks/ChecklistRows'
import { ArtStepsCarousel } from './blocks/ArtStepsCarousel'
import { ProofMetrics } from './blocks/ProofMetrics'
import { ServiceFaq } from './blocks/ServiceFaq'
import illCodewin from './assets/ill-codewin-dk.webp'
import illClock from './assets/ill-clock-dk.webp'
import illSheet from './assets/ill-sheet-dk.webp'
import illChainlink from './assets/ill-chainlink-dk.webp'
import styles from './SimulationPage.module.scss'

const { common, simulation: page } = servicePages

const METHOD_KINDS: readonly SimChartKind[] = ['mc', 'de', 'cad', 'mach']
const DELIVERABLE_IMAGES = [illCodewin, illClock, illSheet, illChainlink]

export function SimulationPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroArt} aria-hidden="true">
          <div className={styles.glow} />
          <div className={styles.artFrame}>
            <SimHeroCanvas className={styles.heroCanvas} ariaLabel={page.hero.artLabel} />
          </div>
          <div className={styles.fade} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroBody}>
            <div className={styles.heroText}>
              <h1 className={styles.heroTitle}>{page.hero.title}</h1>
              <p className={styles.heroDescription}>{page.hero.description}</p>
            </div>
            <div className={styles.heroActions}>
              <Button href={page.hero.cta.href}>{page.hero.cta.label}</Button>
            </div>
          </div>
        </div>
      </section>

      <Section title={page.methods.title} className={styles.methodsSection}>
        <ul className={styles.methodsGrid}>
          {page.methods.items.map((item, i) => (
            <li key={item.title} className={styles.methodCard}>
              <SimChartCanvas
                kind={METHOD_KINDS[i]}
                ariaLabel={item.chartLabel}
                machLabels={METHOD_KINDS[i] === 'mach' ? page.methods.machLabels : undefined}
                className={styles.methodCanvas}
              />
              <div className={styles.methodInner}>
                <div className={styles.methodHead}>
                  <h3 className={styles.methodTitle}>{item.title}</h3>
                  <p className={styles.methodQuestion}>{item.question}</p>
                </div>
                <p className={styles.methodDesc}>{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={styles.methodsNote}>
          {page.methods.calculatorNote.prefix}{' '}
          <Link href={page.methods.calculatorNote.href}>{page.methods.calculatorNote.link}</Link>
          {page.methods.calculatorNote.suffix}
        </p>
      </Section>

      <ChecklistRows title={page.stress.title} items={page.stress.items} />

      <ArtStepsCarousel
        title={page.deliverables.title}
        labels={page.deliverables.labels}
        items={page.deliverables.items.map((item, i) => ({
          title: item.title,
          description: item.description,
          image: DELIVERABLE_IMAGES[i],
        }))}
        footnote={
          <>
            {page.deliverables.note.prefix}{' '}
            <Link href={page.deliverables.note.href}>{page.deliverables.note.link}</Link>
            {page.deliverables.note.suffix}
          </>
        }
      />

      <Section title={page.howItWorks.title}>
        <Roadmap steps={page.howItWorks.steps} columns={5} />
      </Section>

      <ProofMetrics
        title={page.trust.title}
        description={page.trust.description}
        stats={page.trust.stats}
        cta={page.hero.cta}
      />

      <ServiceFaq title={common.faq.title} items={page.faq} footer={common.faq.footer} />
    </>
  )
}
