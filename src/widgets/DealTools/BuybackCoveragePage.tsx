import { Fragment } from 'react'
import clsx from 'clsx'
import { Cta, Section } from '@/shared/ds'
import type { buybackCoverageContent } from '@/shared/content/en/dealTools'
import { servicePages } from '@/shared/content/servicePages'
import { ServiceFaq } from '@/widgets/ServicePages/blocks/ServiceFaq'
import { ServiceHero } from '@/widgets/ServicePages/blocks/ServiceHero'
import { BuybackCalculator } from './BuybackCalculator'
import styles from './DealTools.module.scss'

type Content = typeof buybackCoverageContent
type FormulaCardData = Content['scheme']['sellingCard'] | Content['scheme']['budgetCard']

function FormulaCard({ card }: { card: FormulaCardData }) {
  return (
    <div className={clsx(styles.card, styles.formulaCard)}>
      <h3 className={styles.cardTitle}>{card.title}</h3>

      <div className={styles.formulaRow}>
        {card.steps.map((step) => (
          <Fragment key={step.label}>
            {step.op && (
              <span className={styles.formulaOp} aria-hidden="true">
                {step.op}
              </span>
            )}
            <div className={styles.formulaItem}>
              <span className={clsx(styles.formulaNum, step.tone === 'bad' && styles.toneBad)}>{step.value}</span>
              <span className={styles.formulaCap}>{step.label}</span>
            </div>
          </Fragment>
        ))}
      </div>

      <div className={styles.formulaList}>
        {card.steps.map((step, i) => {
          const isLast = i === card.steps.length - 1
          return (
            <div key={step.label} className={styles.formulaListRow}>
              <span className={styles.formulaListLabel}>
                <span className={styles.formulaListOp} aria-hidden="true">
                  {step.op}
                </span>
                <span>{step.mobileLabel}</span>
              </span>
              <span
                className={clsx(
                  isLast ? styles.formulaListTotal : styles.formulaListVal,
                  step.tone === 'bad' && styles.toneBad,
                )}
              >
                {step.value}
              </span>
            </div>
          )
        })}
      </div>

      <p className={styles.cardSub}>{card.note}</p>
    </div>
  )
}

/** «Buyback Coverage»: token unlock sell pressure vs monthly protocol buybacks. */
export function BuybackCoveragePage({ content }: { content: Content }) {
  const { hero, scheme, calculator, cta, faq } = content
  const { coverageCard } = scheme

  return (
    <>
      <ServiceHero
        scene="hand-coin"
        artTop={-30}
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

        <div className={styles.schemeStack}>
          <div className={styles.schemeTwo}>
            <FormulaCard card={scheme.sellingCard} />
            <FormulaCard card={scheme.budgetCard} />
          </div>

          <div className={clsx(styles.card, styles.coverageCard)}>
            <h3 className={styles.cardTitle}>{coverageCard.title}</h3>
            <div className={styles.coverageSplit}>
              <div className={styles.coverageBars}>
                <div className={styles.coverageBarGroup}>
                  <div className={styles.bandHead}>
                    <span className={styles.bandLabel}>{coverageCard.sellingLabel}</span>
                    <span className={clsx(styles.bandValue, styles.toneBad)}>{coverageCard.sellingValue}</span>
                  </div>
                  <div className={styles.barTrack}>
                    <div className={clsx(styles.barSeg, styles.segShort)} style={{ flex: '1 1 0' }} />
                  </div>
                </div>

                <div className={styles.coverageBarGroup}>
                  <div className={styles.bandHead}>
                    <span className={styles.bandLabel}>{coverageCard.budgetLabel}</span>
                    <span className={styles.bandValue}>{coverageCard.budgetValue}</span>
                  </div>
                  <div className={styles.barTrack}>
                    <div className={clsx(styles.barSeg, styles.segPayment)} style={{ flex: '20 1 0' }} />
                    <div className={clsx(styles.barSeg, styles.segGap)} style={{ flex: '80 1 0' }}>
                      {coverageCard.notCovered}
                    </div>
                  </div>
                </div>

                <p className={styles.cardSub}>{coverageCard.scaleNote}</p>
              </div>

              <div className={styles.coverageSummary}>
                <div className={styles.coveragePct}>{coverageCard.bigPct}</div>
                <p className={styles.coverageSub}>{coverageCard.bigSub}</p>
                <p className={styles.coverageNeed}>
                  {coverageCard.fullBefore}
                  <strong>{coverageCard.fullAmount}</strong>
                  {coverageCard.fullAfter}
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className={styles.schemeTakeaway}>{scheme.takeaway}</p>
      </Section>

      <Section>
        <BuybackCalculator copy={calculator} />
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
