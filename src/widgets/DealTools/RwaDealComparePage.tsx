import clsx from 'clsx'
import { Cta, Section } from '@/shared/ds'
import type { rwaDealCompareContent } from '@/shared/content/en/dealTools'
import { servicePages } from '@/shared/content/servicePages'
import { ServiceFaq } from '@/widgets/ServicePages/blocks/ServiceFaq'
import { ServiceHero } from '@/widgets/ServicePages/blocks/ServiceHero'
import { RwaDealCalculator } from './RwaDealCalculator'
import styles from './DealTools.module.scss'

type Content = typeof rwaDealCompareContent

const SWATCH = {
  payment: styles.swatchPayment,
  keep: styles.swatchKeep,
  short: styles.swatchShort,
} as const

const SEGMENT = {
  payment: styles.segPayment,
  keep: styles.segKeep,
  short: styles.segShort,
} as const

/** «RWA Deal Compare»: fixed loan vs revenue share, with worked example and interactive calculator. */
export function RwaDealComparePage({ content }: { content: Content }) {
  const { hero, scheme, calculator, cta, faq } = content

  return (
    <>
      <ServiceHero
        scene="skyline"
        artTop={-70}
        glow={false}
        title={hero.title}
        description={hero.description}
        aside={<p className={styles.heroAudience}>{hero.audience}</p>}
        className={styles.hero}
      />

      <Section>
        <div className={styles.schemeLead}>
          <h2 className={styles.schemeTitle}>{scheme.title}</h2>
          <p className={styles.schemeIntro}>{scheme.intro}</p>
        </div>

        <div className={styles.legend}>
          <span>{scheme.legendPrefix}</span>
          {scheme.legend.map((item) => (
            <span key={item.tone} className={styles.legendItem}>
              <span className={clsx(styles.swatch, SWATCH[item.tone])} aria-hidden="true" />
              {item.label}
            </span>
          ))}
        </div>

        <div className={styles.schemeTwo}>
          {scheme.cards.map((card) => (
            <div key={card.id} className={styles.card}>
              <div className={styles.schemeCardHead}>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardSub}>{card.subtitle}</p>
              </div>

              {[card.normal, card.weak].map((band) => (
                <div key={band.label} className={styles.schemeBand}>
                  <div className={styles.bandHead}>
                    <span className={styles.bandLabel}>{band.label}</span>
                    <span
                      className={clsx(
                        styles.bandValue,
                        band.outcomeTone === 'good' ? styles.toneGood : styles.toneBad,
                      )}
                    >
                      {band.outcome}
                    </span>
                  </div>
                  <div className={styles.barTrack} style={{ width: `${band.widthPct}%` }}>
                    {band.segments.map((seg, i) => (
                      <div
                        key={i}
                        className={clsx(styles.barSeg, SEGMENT[seg.tone])}
                        style={{ flex: `${seg.flex} 1 0` }}
                      />
                    ))}
                  </div>
                  <p className={styles.cardSub}>{band.note}</p>
                </div>
              ))}

              <div className={styles.schemeBand}>
                <div className={styles.bandHead}>
                  <span className={styles.bandLabel}>{card.months.label}</span>
                  <span className={styles.bandValue}>{card.months.value}</span>
                </div>
                <div className={styles.monthGrid} aria-hidden="true">
                  {Array.from({ length: card.months.total }, (_, i) => {
                    const tone =
                      i < card.months.solid
                        ? styles.monthSolid
                        : i < card.months.solid + card.months.faint
                          ? styles.monthFaint
                          : styles.monthEmpty
                    return <div key={i} className={clsx(styles.monthBlock, tone)} />
                  })}
                </div>
                <p className={styles.cardSub}>{card.months.note}</p>
              </div>
            </div>
          ))}
        </div>

        <p className={styles.schemeTakeaway}>{scheme.takeaway}</p>
      </Section>

      <Section>
        <RwaDealCalculator copy={calculator} />
      </Section>

      <Section>
        <Cta
          size="md"
          image={null}
          title={cta.title}
          description={cta.description}
          primary={cta.primary}
          secondary={cta.secondary}
        />
      </Section>

      <ServiceFaq title={faq.title} items={faq.items} footer={servicePages.common.faq.footer} />
    </>
  )
}
